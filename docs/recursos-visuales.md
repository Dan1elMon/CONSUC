# Recursos visuales de la primera propuesta

Los logos corporativos se importan de `imgs/Logos`. La variante utilizada es `LOGO CONSUC PNG.png`, sin modificar el original. El pie usa una presentación monocromática mediante CSS. Los siete logos de clientes se importan de `imgs/Clientes`, por solicitud del usuario del 22 de noviembre de 2026. Se conservan los originales y se generan derivados WebP.

Las fotografías descargadas se conservan en `src/assets/references/` y Astro genera versiones WebP optimizadas. Son referencias visuales y no representan proyectos, instalaciones ni personal de CONSUC. Por solicitud del usuario del 20 de noviembre de 2026, se retiraron de la web las etiquetas y los textos «imagen referencial», incluidos los textos alternativos. Se conserva aquí el registro de procedencia.

La sección Nosotros utiliza `imgs/QuienesSomos/Base.png` y `Oficinas.png`, proporcionadas y solicitadas por el usuario el 24 de noviembre de 2026. Sustituyen la imagen de soldadura de esa sección y se presentan en un carrusel manual, en el orden Base y Oficinas. Los originales se conservan sin modificación; Astro genera versiones WebP. Las imágenes se muestran completas, con proporción 4:3 y sin recorte. El carrusel permite flechas, selección directa, teclado y desplazamiento táctil, sin reproducción automática. Misión, visión y texto empresarial permanecen disponibles.

| Archivo | Autor y fuente | Condiciones |
| --- | --- | --- |
| `mineria.jpg` | Volker Braun, [Pexels](https://www.pexels.com/photo/aerial-view-of-industrial-open-pit-mining-operation-33122148/) | [Licencia Pexels](https://www.pexels.com/license/), descarga gratuita. |
| `soldadura.jpg` | Kiefer Likens, [Unsplash](https://unsplash.com/photos/man-in-blue-and-black-jacket-smoking-cigarette-sUPiWeqqLt4) | [Licencia Unsplash](https://unsplash.com/license), imagen gratuita. La descripción de la fuente identifica una operación de soldadura industrial. |
| `construccion.jpg` | Jan Huber, [Unsplash](https://unsplash.com/photos/a-construction-site-with-a-crane-in-the-background-kO8f82u73Es) | [Licencia Unsplash](https://unsplash.com/license), imagen gratuita. |
| `ingenieria.jpg` | Yaroslav Shuraev, [Pexels](https://www.pexels.com/photo/person-holding-a-pencil-6282085/) | [Licencia Pexels](https://www.pexels.com/license), descarga gratuita. |
| `electricidad.jpg` | Toolmash Expo, [Unsplash](https://unsplash.com/photos/electrician-testing-electrical-panel-with-multimeter-PkHf7BUWbtk) | [Licencia Unsplash](https://unsplash.com/license), imagen gratuita. |
| `almacen.jpg` | Maor Attias, [Pexels](https://www.pexels.com/photo/boxes-on-shelves-inside-a-warehouse-5156696/) | [Licencia Pexels](https://www.pexels.com/license), descarga gratuita. |
| `transporte.jpg` | Boris Hamer, [Pexels](https://www.pexels.com/photo/a-truck-on-an-expressway-15595843/) | [Licencia Pexels](https://www.pexels.com/license), descarga gratuita. |
| `topografia.jpg` | Khoiru Ummah Kendari 24, [Pexels](https://www.pexels.com/photo/high-precision-construction-surveying-equipment-outdoors-36930873/) | Licencia Pexels, descarga gratuita. |
| `drywall.jpg` | Antoni Shkraba, [Pexels](https://www.pexels.com/photo/a-man-fixing-the-wall-4981812/) | Licencia Pexels, descarga gratuita. |
| `baldosas.jpg` | Sergei Starostin, [Pexels](https://www.pexels.com/photo/construction-worker-laying-tile-in-renovation-project-29181494/) | Licencia Pexels, descarga gratuita. |
| `parquet.jpg` | Ivan Babydov, [Pexels](https://www.pexels.com/photo/wooden-floor-tiles-7789867/) | Licencia Pexels, descarga gratuita. |
| `pintura.jpg` | Miguel Cuenca, [Pexels](https://www.pexels.com/photo/man-painting-building-wall-21327832/) | Licencia Pexels, descarga gratuita. |
| `excavaciones.jpg` | Robert So, [Pexels](https://www.pexels.com/photo/excavator-at-construction-site-20296265/) | Licencia Pexels, descarga gratuita. |
| `senalizacion.jpg` | Connor Scott McManus, [Pexels](https://www.pexels.com/photo/construction-site-warning-with-traffic-cones-34806519/) | Licencia Pexels, descarga gratuita. |
| `cableado.jpg` | Jonathan Cooper, [Pexels](https://www.pexels.com/photo/close-up-of-wires-in-machine-10290624/) | Licencia Pexels, descarga gratuita. |
| `nave-industrial.jpg` | Wenxin Dong, [Pexels](https://www.pexels.com/photo/interior-of-an-empty-warehouse-16924265/) | Licencia Pexels, descarga gratuita. |

Fuentes tipográficas: paquetes `@fontsource-variable/inter` y `@fontsource-variable/montserrat`, servidos localmente, con sus licencias incluidas en los paquetes. No se hacen solicitudes a Google Fonts al visitar la página.

Para reemplazar las referencias, añadir los originales aprobados y actualizar los imports de Hero, About, Gallery y Services y sus textos alternativos. No convertir la galería en casos de éxito sin información verificable.

El 24 de noviembre de 2026 el usuario sustituyó las vistas al pasar el puntero por un carrusel de seis módulos. Sus 29 subservicios tienen imagen, título y descripción siempre visibles dentro de su módulo. La navegación permite elegir categoría, usar anterior/siguiente, flechas del teclado o deslizar en móvil; no cambia automáticamente. Las fotografías se sirven localmente y no muestran etiquetas referenciales, conforme a la solicitud previa del usuario. Algunas fotos ilustran el ámbito general de actividades relacionadas y se reutilizan; no documentan la ejecución del subservicio por CONSUC.

El brochure sigue excluido de los archivos públicos y de los enlaces de la landing.

## Vehículos de Transporte · 24 de noviembre de 2026

Por solicitud del usuario, se generaron con la herramienta integrada `image_gen.imagegen` tres imágenes: `src/assets/references/hilux-minera-blanca.png`, `bus-blanco.png` y `custer-blanco.png`. Representan una Toyota Hilux equipada para minería, un bus y un cúster tipo Coaster, todos blancos. No son fotografías de unidades existentes ni prueban año, disponibilidad, homologación o acreditación de una flota. Se usan para ilustrar los servicios solicitados; los originales generados se conservan y Astro optimiza la salida. Los prompts completos están en `docs/prompts-transporte.json`. No se agregan etiquetas referenciales en la interfaz, conforme a la instrucción previa del usuario.

Tras el ajuste posterior solicitado por el usuario, Transporte queda con cuatro tarjetas: Transporte de personal (bus blanco), Transporte de carga (camión), Soporte logístico (Hilux blanca) y Servicio de almacenamiento. Personal y carga se presentan por separado; Soporte logístico menciona vehículos homologados y acreditados. La cifra total del catálogo es de 30 subservicios. Las imágenes generadas se conservan aunque alguna no se utilice en esta versión.

## Sustitución selectiva de imágenes · 2 de diciembre de 2026

Por solicitud del usuario, se revisaron exclusivamente Mantenimiento, Trabajos eléctricos, Servicios misceláneos y Construcción y reparación. Se generaron 11 imágenes con la herramienta integrada `image_gen.imagegen` para sustituir 12 asignaciones cuyo contenido no representaba el subservicio. Solo cambian `image` y `alt` de las tarjetas indicadas; los títulos, descripciones, orden y contactos permanecen iguales.

| Categoría | Subservicio | Nuevo archivo en `src/assets/references/` |
| --- | --- | --- |
| Mantenimiento | Equipos mecánicos | `equipos-mecanicos-generada.png` |
| Trabajos eléctricos | Obras eléctricas; Instalaciones eléctricas industriales | `instalaciones-electricas-generada.png` |
| Trabajos eléctricos | Puesta a tierra | `puesta-tierra-generada.png` |
| Trabajos eléctricos | Cableados mineros | `cableados-mineros-generada.png` |
| Servicios misceláneos | Trabajos variados y otros | `trabajos-varios-generada.png` |
| Servicios misceláneos | Obras civiles menores | `obras-civiles-menores-generada.png` |
| Servicios misceláneos | Techos parabólicos | `techos-parabolicos-generada.png` |
| Servicios misceláneos | Control de polvo | `control-polvo-generada.png` |
| Servicios misceláneos | Soporte con pañoles | `soporte-panoles-generada.png` |
| Servicios misceláneos | Soporte con vigías | `soporte-vigias-generada.png` |
| Construcción y reparación | Módulos de albergue tipo iglú | `modulos-albergue-generada.png` |

Se conservan las imágenes de Estructuras metálicas, Pruebas de continuidad, Tableros eléctricos, Sistemas de iluminación, Reparaciones menores, Pintura y acabados, Excavaciones y movimiento de tierras, Señalización de seguridad, Almacenes y suministros, Drywall, Baldosas y Parquet, que ya ilustran su servicio. Ingeniería, Transporte, Nosotros y Galería no cambian. Los archivos originales tampoco se sobrescriben.

Las nuevas imágenes son ilustraciones generadas, no fotografías de trabajos ejecutados ni evidencia de certificaciones. No se añaden etiquetas referenciales a la interfaz, conforme a la instrucción previa del usuario. Los prompts completos, motivos de sustitución y rutas de los archivos están en [imagenes-servicios-generadas.json](imagenes-servicios-generadas.json). Astro genera sus derivados optimizados para publicación.


## Revisión de realismo · 7 de diciembre de 2026

Por solicitud del usuario, se regeneraron las mismas 11 imágenes de servicios con la herramienta integrada `image_gen.imagegen`, manteniendo las 12 asignaciones de tarjetas. Se eligió un estilo de fotografía industrial documental, con luz disponible, colores sobrios, materiales usados y escenas de trabajo menos posadas. Se revisaron individualmente las imágenes y se actualizaron los textos alternativos que describían varios técnicos o una entrega de herramientas cuando la nueva escena muestra una sola persona organizando o revisando equipos. Los textos comerciales, el orden y las imágenes coincidentes se conservan.

Los archivos finales permanecen en las rutas de la tabla anterior. El manifiesto registra la fecha, el prompt final, su versión anterior y el SHA-256 de cada archivo. Estas imágenes siguen siendo generadas y no se atribuyen a proyectos, instalaciones o personal reales de CONSUC.

## Ajustes de seis tarjetas · 7 de diciembre de 2026

Por solicitud posterior del usuario, se crearon seis imágenes nuevas para Tableros eléctricos, Obras eléctricas, Sistemas de iluminación, Obras civiles menores, Soporte con pañoles y Trabajos de drywall. Esta revisión sustituye las asignaciones anteriores de esas seis tarjetas; Instalaciones eléctricas industriales conserva su imagen independiente. Los títulos, descripciones y el resto del catálogo no cambian.

| Subservicio | Archivo en `src/assets/references/` |
| --- | --- |
| Tableros eléctricos | `tableros-electricos-generada.png` |
| Obras eléctricas | `obras-electricas-generada.png` |
| Sistemas de iluminación | `iluminacion-industrial-generada.png` |
| Obras civiles menores | `obras-civiles-menores-alternativa.png` |
| Soporte con pañoles | `soporte-panoles-modular.png` |
| Trabajos de drywall | `drywall-instalacion-generada.png` |

El pañol toma como referencia conceptual la imagen adjuntada por el usuario: un módulo con mostrador, estantes e insumos dentro de un taller. No se reproducen sus rótulos ni su composición exacta. Se mantienen los originales y las versiones anteriores. El registro vigente de estos seis ajustes, incluidos prompts, referencias, sustituciones y SHA-256, está en [imagenes-servicios-ajustes.json](imagenes-servicios-ajustes.json); el manifiesto previo se conserva como historial.

## Clientes · 22 de noviembre de 2026

El usuario solicitó mostrar los logos de imgs/Clientes en este orden: Ferreyros, Unimaq, SNC-Lavalin, Mota-Engil, Marco, SINAR y FH Ingenieros, seguidos de «Entre otros». Esta solicitud sustituye la exclusión anterior de clientes. Los enlaces oficiales se registran en src/content/clients.json; Por solicitud posterior del usuario, SNC-Lavalin se muestra sin enlace ni acción al pulsar su tarjeta. La sección aparece antes de Contacto, con acceso desde el menú. No se crean fichas de proyectos ni se añaden acreditaciones. Avisar al usuario antes de hacer commits o push.


## Material de Servicios entregado por el usuario · 8 de diciembre de 2026

Se usan Mantenimiento.jpg como portada de Mantenimiento; Driwall.jpg, Pintura y acabados.JPG, trabajosVariados.jpg y Soporte logistico.jpg en sus tarjetas correspondientes. Se conservan los originales en imgs/Servicios y copias normalizadas en src/assets/references. Casco y saludmental quedan reservadas sin publicar por no existir tarjetas equivalentes.

TransportePersonal.mp4 se publica como public/media/transporte-personal.mp4 (H.264, 720 × 1280, sin audio, faststart), conservando sus 9,24 segundos. Se reduce de 28,65 MB a 3,90 MB. Un fotograma sirve de respaldo. El video se carga y reproduce en bucle al entrar en pantalla, se pausa al salir o cambiar de pestaña, tiene controles y respeta movimiento reducido. Los textos comerciales se conservan.


## Baldosas con identidad CONSUC · 8 de diciembre de 2026

Por solicitud del usuario, se sustituye únicamente la imagen de Instalación de baldosas por baldosas-consuc-generada.png, generada con image_gen.imagegen usando imgs/Logos/LOGO CONSUC PNG.png como referencia de marca. El trabajador lleva el logo en el polo y casco. Se conserva el texto comercial y el archivo anterior. La escena es generada y no documenta un proyecto ni trabajador real. Prompt, referencia y hash en [imagen-baldosas-consuc.json](imagen-baldosas-consuc.json).


## Organización del catálogo · 8 de diciembre de 2026

La categoría antes titulada Mantenimiento se renombra Fabricación y montaje. Mantiene sus imágenes de estructuras metálicas y equipos mecánicos. La foto mantenimiento-cliente.jpg se traslada de su portada a la nueva tarjeta Mantenimiento dentro de Servicios misceláneos, con la descripción exacta solicitada: «Servicio integral de mantenimientos y reparaciones según la necesidad del cliente». El catálogo conserva seis categorías y pasa a 31 subservicios. Los IDs y slugs técnicos permanecen para conservar anclas y contratos.
