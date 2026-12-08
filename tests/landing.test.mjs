import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir, access } from 'node:fs/promises';
import { whatsappUrl, formatPhone } from '../src/lib/whatsapp.mjs';

const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8');
const base = `/${(process.env.PUBLIC_BASE_PATH || '').replace(/^\/+|\/+$/g, '')}`.replace(/\/$/, '');
const services = JSON.parse(await readFile(new URL('../src/content/services.json', import.meta.url), 'utf8'));

test('WhatsApp usa el contacto confirmado y conserva acentos y caracteres del mensaje', () => {
  const message = 'Cotización: ingeniería & diseño, Apurímac + planos';
  const url = new URL(whatsappUrl(message));
  assert.equal(url.origin, 'https://wa.me');
  assert.equal(url.pathname, '/51989522797');
  assert.equal(url.searchParams.get('text'), message);
  assert.equal(formatPhone('+51989522797'), '989 522 797');
});

test('el carrusel conserva seis módulos ordenados, subservicios ilustrados y consultas específicas', () => {
  assert.deepEqual(services.map(service => service.title), ['Ingeniería', 'Fabricación y montaje', 'Trabajos eléctricos', 'Servicios misceláneos', 'Construcción y reparación', 'Transporte']);
  assert.deepEqual(services.map(service => service.subservices.length), [2, 2, 7, 12, 4, 4]);
  assert.ok(html.includes('aria-roledescription="carrusel"'));
  assert.ok(html.includes('aria-label="Servicio anterior"'));
  assert.ok(html.includes('aria-label="Servicio siguiente"'));
  assert.equal([...html.matchAll(/data-service-index="\d+"/g)].length, 6);
  for (const service of services) {
    assert.ok(html.includes(`id="servicio-${service.slug}"`), service.title);
    assert.ok(html.includes(whatsappUrl(service.whatsappMessage)), `Falta el contacto de ${service.title}`);
    const article = html.split(`id="servicio-${service.slug}"`)[1]?.split('</article>')[0];
    assert.ok(article, service.title);
    assert.equal([...article.matchAll(/<img\b/g)].length, service.subservices.length, service.title);
    for (const subservice of service.subservices) {
      assert.ok(article.includes(subservice.title), subservice.title);
      assert.ok(article.includes(subservice.description), subservice.title);
      assert.ok(article.includes(`alt="${subservice.alt}"`), subservice.title);
    }
  }
});

test('Transporte separa personal y carga y muestra camionetas en Soporte logístico', () => {
  const transport = services.find(service => service.id === 'logistics');
  assert.ok(transport);
  assert.deepEqual(transport.subservices.map(item => item.title), ['Transporte de personal', 'Transporte de carga', 'Soporte logístico', 'Servicio de almacenamiento']);
  assert.equal(transport.subservices[0].image, 'transporte-personal-cliente.jpg');
  assert.equal(transport.subservices[1].description, 'Traslado de materiales y carga según las necesidades del cliente.');
  assert.equal(transport.subservices[2].image, 'soporte-logistico-cliente.jpg');
  assert.equal(transport.subservices[2].description, 'Apoyo logístico para coordinar las necesidades de transporte y abastecimiento con vehículos homologados y acreditados.');
});

test('las anclas internas apuntan a elementos existentes y los IDs son únicos', () => {
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(ids.length, new Set(ids).size);
  for (const [, anchor] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(anchor), anchor);
  assert.equal((html.match(/<h1\b/g) || []).length, 1);
});

test('Nosotros muestra Base y Oficinas en un carrusel con controles independientes', () => {
  const section = html.match(/<section\b[^>]*id="nosotros"[^>]*>([\s\S]*?)<\/section>/)?.[1];
  assert.ok(section);
  assert.ok(section.includes('aria-label="Base y oficinas de CONSUC"'));
  assert.equal([...section.matchAll(/<img\b/g)].length, 2);
  const captions = [...section.matchAll(/<figcaption\b[^>]*>([^<]+)<\/figcaption>/g)].map(match => match[1]);
  assert.deepEqual(captions, ['Base', 'Oficinas']);
  assert.ok(section.includes('aria-label="Imagen anterior de Nosotros"'));
  assert.ok(section.includes('aria-label="Imagen siguiente de Nosotros"'));
  assert.ok(section.includes('NUESTRA MISIÓN') && section.includes('NUESTRA VISIÓN'));
});

test('la propuesta no publica brochure ni formularios', async () => {
  assert.doesNotMatch(html, /<form\b|href="[^"]*\.pdf|<iframe\b/i);
  assert.doesNotMatch(html, /brochure/i);
  const files = await readdir(new URL('../dist/', import.meta.url), { recursive: true });
  assert.ok(!files.some(file => /\.pdf$/i.test(file)));
  assert.ok(html.includes('noindex,nofollow'), 'La propuesta no debe indexarse por defecto');
});

test('imágenes locales disponibles, con texto alternativo y sin etiquetas referenciales', async () => {
  const images = [...html.matchAll(/<img\b[^>]*>/g)].map(match => match[0]);
  assert.ok(images.length >= 5);
  for (const image of images) {
    assert.match(image, /\balt="[^"]+"/);
    const path = image.match(/\bsrc="([^"?]+)(?:\?[^"]*)?"/)?.[1];
    assert.ok(path?.startsWith(`${base}/_astro/`), 'Las imágenes deben respetar la ruta base del alojamiento');
    await access(new URL(`../dist${path.slice(base.length)}`, import.meta.url));
    assert.match(image, /\bwidth="\d+"/);
    assert.match(image, /\bheight="\d+"/);
  }
  assert.doesNotMatch(html, /referencial/i);
});

test('clientes autorizados aparecen en el orden solicitado y enlazan sus sitios oficiales', () => {
  const section = html.match(/<section\b[^>]*id="clientes"[^>]*>([\s\S]*?)<\/section>/)?.[1];
  assert.ok(section, 'Falta la sección de clientes');
  const cards = [...section.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/g)];
  const expected = [
    ['Ferreyros', 'https://www.ferreyros.com.pe/'],
    ['Unimaq', 'https://www.unimaq.com.pe/'],
    ['SNC-Lavalin', null],
    ['Mota-Engil', 'https://www.mota-engil.pe/'],
    ['Marco', 'https://www.marco.com.pe/'],
    ['SINAR', 'https://sinar.com.pe/'],
    ['FH Ingenieros', 'https://fhingenieros.com.pe/'],
  ];
  assert.equal(cards.length, expected.length);
  cards.forEach(([, content], index) => {
    const [name, url] = expected[index];
    assert.ok(content.includes(`alt="${name}"`), name);
    if (!url) {
      assert.doesNotMatch(content, /<a\b|\bhref=|\btarget=|↗/);
      return;
    }
    const attributes = content.match(/<a\b([^>]*)>/)?.[1];
    assert.ok(attributes, name);
    assert.ok(attributes.includes(`href="${url}"`), name);
    assert.match(attributes, /target="_blank"/);
    assert.match(attributes, /rel="noopener noreferrer"/);
  });
  assert.ok(section.includes('Entre otros.'));
  assert.ok(html.includes('href="#clientes"'));
});

test('favicon, recursos y regreso desde 404 respetan la ruta base', async () => {
  const notFound = await readFile(new URL('../dist/404.html', import.meta.url), 'utf8');
  assert.ok(html.includes(`href="${base}/favicon.svg"`));
  assert.ok(notFound.includes(`href="${base}/">Ir al inicio</a>`));
  for (const [, asset] of html.matchAll(/(?:src|href)="([^"#]+\.(?:css|js|svg))"/g)) {
    assert.ok(asset.startsWith(`${base}/`), `Ruta incorrecta: ${asset}`);
    await access(new URL(`../dist${asset.slice(base.length)}`, import.meta.url));
  }
  if (process.env.PUBLIC_SITE_URL) {
    const expected = new URL(`${base}/`, process.env.PUBLIC_SITE_URL).href;
    assert.ok(html.includes(`rel="canonical" href="${expected}"`));
  }
});


test('el video de personal usa la ruta base, bucle, silencio y controles sin descargar antes de verse', async () => {
  const video = html.match(/<video\b[^>]*>/)?.[0];
  assert.ok(video);
  assert.ok(video.includes(`data-src="${base}/media/transporte-personal.mp4"`));
  for (const attribute of ['loop', 'muted', 'playsinline', 'controls', 'preload="none"']) assert.ok(video.includes(attribute), attribute);
  assert.ok(!/\ssrc=/.test(video));
  await access(new URL('../dist/media/transporte-personal.mp4', import.meta.url));
});


test('Mantenimiento pertenece a Misceláneos con la foto del local y su descripción solicitada', () => {
  const fabrication = services.find(service => service.id === 'fabrication');
  assert.equal(fabrication.title, 'Fabricación y montaje');
  assert.ok(!fabrication.cover);
  assert.ok(!fabrication.subservices.some(item => item.title === 'Mantenimiento'));
  const maintenance = services.find(service => service.id === 'operations').subservices.find(item => item.title === 'Mantenimiento');
  assert.equal(maintenance.description, 'Servicio integral de mantenimientos y reparaciones según la necesidad del cliente');
  assert.equal(maintenance.image, 'mantenimiento-cliente.jpg');
});
