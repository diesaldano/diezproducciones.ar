# DIEZ Editorial — Prototipo UX/UI y acta de decisiones

**Iteración:** 02  
**Fecha:** 2026-12-29  
**Estado:** prototipo en rama; no publicado; requiere revisión del Founder.

## Decisiones confirmadas

- Editorial vive dentro de `diezproducciones.ar/editorial`.
- El piloto combina la historia de apertura **“La escena se construye”** y una crónica/archivo visual del recorrido de DIEZ.
- Conversión contempla dos recorridos separados:
  - Audiencia, artistas y comunidad: historias, agenda y acceso a eventos.
  - Marcas, espacios y productores: consultas de producción, proyectos y colaboraciones.
- Próximo paso: prototipo UX/UI antes de producción de contenido y antes de integrar Management.

## Cronología incorporada al archivo

| Fecha | Artista / producción | Sede |
|---|---|---|
| 24/04/2026 | Autos Robados | Diva Rock, Tucumán |
| 29/08/2026 | Eslavos | La Gesta Cultural, Tucumán |
| 04/09/2026 | La Grecia | La Gesta Cultural, Tucumán |
| 16/10/2026 | Autos Robados | Diva Rock, Tucumán |

Las fechas de Eslavos y La Grecia se apoyan en registros públicos consultados y la confirmación del Founder sobre La Gesta para La Grecia. La sede de Autos Robados en abril está documentada en el archivo histórico del sitio DIEZ y la cobertura de octubre en La Gaceta. Antes de publicar, el equipo debe revisar cada ficha y confirmar créditos, grilla completa, horarios y material fotográfico.

## Entregable implementado

Ruta: `src/app/(landing)/editorial/page.tsx`

Incluye:
- Navegación entre Inicio, Editorial, Agenda y Archivo.
- Portada editorial con titular principal y bajada.
- Módulo de historia principal que contextualiza las cuatro fechas de 2026 sin atribuir testimonios no recogidos.
- Archivo visual con cuatro fichas: dos fechas de Autos Robados, Eslavos y La Grecia.
- Fecha, sede y enlace de referencia en cada ficha.
- Agenda curada sin eventos futuros inventados.
- Dos llamadas a la acción diferenciadas para audiencia/comunidad y consultas comerciales.
- Metadatos básicos por página y canonical de `/editorial`.
- Aviso visible de prototipo y de material pendiente de verificación.

## Fuentes de referencia consultadas

- DIEZ Producciones: archivo de Autos Robados del 24 de abril de 2026.
- La Gaceta: previa de Eslavos en La Gesta, 29 de agosto de 2026.
- Registro público setlist.fm: La Grecia en La Gesta, 4 de septiembre de 2026.
- La Gaceta: cobertura del regreso de Autos Robados, 16 de octubre de 2026.

Las publicaciones externas se usan como referencias y se enlazan con atribución. No se copian sus artículos ni se presentan como contenido original de DIEZ.

## Límites intencionales del prototipo

- Se incorporó una primera selección de fotografías y afiches originales del archivo DIEZ. Las tomas no identificadas se mantienen en archivo general y no se atribuyen a La Grecia ni a una fecha sin confirmación.
- Los créditos, grilla completa, horarios y datos de producción requieren revisión interna.
- No se cargan entrevistas, testimonios, agenda futura, cifras ni declaraciones ficticias.
- Los enlaces comerciales apuntan al correo institucional existente con asuntos diferenciados. No se crea un CRM ni se guardan datos.
- No se modifica la home institucional ni la aplicación Management.
- No se modifican bases de datos, dominios, configuración de Vercel ni producción.

## Revisión UX/UI y QA requerida

1. Validar continuidad de tipografía, contraste, paleta y tono con la landing institucional.
2. Revisar navegación en móvil, tablet y desktop.
3. Completar el etiquetado de las fotografías de La Grecia y de las tomas generales de escenario/público; revisar recortes y pertinencia.
4. Confirmar nombres, fechas, sedes, grilla completa, horarios y créditos.
5. Aprobar los dos recorridos de conversión y los destinatarios reales de contacto.
6. Validar accesibilidad, foco de teclado, enlaces, metadatos, sitemap y rendimiento.
7. Comprobar que la navegación no interfiere con Lenis/GSAP del layout existente.
8. Ejecutar build y lint en entorno seguro.

## Criterios de aceptación antes de publicar

- Diseño validado por Founder.
- Fotografías originales, créditos y permisos confirmados.
- Contenido original investigado y revisado.
- Agenda con fuente oficial y fecha de verificación.
- Contactos y CTAs confirmados.
- QA responsive y accesibilidad completados.
- SEO técnico revisado (canonical, sitemap, robots, Open Graph, datos estructurados por tipo de contenido).
- Pull request aprobado y merge autorizado explícitamente.

## Actualización de activos fotográficos

El Founder confirmó que el material fotográfico es propio de DIEZ y autorizó su uso. Se creó `docs/platform/EDITORIAL-PHOTO-CATALOG.md` con clasificación preliminar, rutas y pendientes de etiquetado. Se renombraron los archivos con categorías de trabajo; una captura de historia/red social fue retirada del directorio público y las referencias de prensa/afiche ajenas al archivo confirmado se movieron fuera de `public/`.

La portada y parte del archivo ya utilizan `next/image`, con tamaños responsivos y calidad configurada. La ficha de La Grecia conserva el placeholder hasta identificar sin dudas las fotografías correspondientes. Los originales se conservan sin recomprimir en esta iteración; Next.js entrega variantes optimizadas bajo demanda.

## Próxima iteración

Completar el etiquetado de las tomas de La Grecia, producir la crónica con testimonios del equipo y completar las fichas. La integración a `main` fue solicitada expresamente por el Founder; cualquier publicación/despliegue de producción debe revisarse como consecuencia separada.
