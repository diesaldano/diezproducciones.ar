# DIEZ Editorial — Prototipo UX/UI y acta de decisiones

**Iteración:** 01  
**Fecha:** 2026-12-29  
**Estado:** prototipo en rama; no publicado; requiere revisión del Founder.

## Decisiones confirmadas

- Editorial vive dentro de `diezproducciones.ar/editorial`.
- El piloto combina la historia de apertura **“La escena se construye”** y una crónica/archivo visual del recorrido de DIEZ.
- Conversión contempla dos recorridos separados:
  - Audiencia, artistas y comunidad: historias, agenda y acceso a eventos.
  - Marcas, espacios y productores: consultas de producción, proyectos y colaboraciones.
- Próximo paso: prototipo UX/UI antes de producción de contenido y antes de integrar Management.

## Entregable implementado

Ruta propuesta: `src/app/(landing)/editorial/page.tsx`

Incluye:
- Navegación entre Inicio, Editorial, Agenda y Archivo.
- Portada editorial con titular principal y bajada.
- Módulo de historia principal con estado de investigación visible.
- Archivo visual con cuatro referencias: Lago, La Grecia y dos ediciones de Autos Robados.
- Agenda curada sin eventos ficticios.
- Dos llamadas a la acción diferenciadas para audiencia/comunidad y consultas comerciales.
- Metadatos básicos por página y canonical de `/editorial`.
- Aviso visible de prototipo y de material pendiente de verificación.

## Límites intencionales del prototipo

- Las fotografías usan temporalmente rutas de la galería actual. No se presume que correspondan a los eventos indicados ni que sus derechos estén autorizados.
- Los eventos del archivo no incluyen fechas porque deben verificarse.
- No se cargan artistas, entrevistas, agenda futura, testimonios, cifras ni declaraciones ficticias.
- Los enlaces comerciales apuntan al correo institucional existente con asuntos diferenciados. No se crea un CRM ni se guardan datos.
- No se modifica la home institucional ni la aplicación Management.
- No se modifican bases de datos, dominios, configuración de Vercel ni producción.

## Revisión UX/UI requerida

1. Validar continuidad de tipografía, contraste, paleta y tono con la landing institucional.
2. Revisar navegación en móvil, tablet y desktop.
3. Revisar recorte y pertinencia de cada fotografía; reemplazar por material original autorizado.
4. Confirmar nombre exacto y fechas de Lago, La Grecia y las dos ediciones de Autos Robados.
5. Aprobar los dos recorridos de conversión y los destinatarios reales de contacto.
6. Validar accesibilidad, foco de teclado, enlaces, metadatos, sitemap y rendimiento.
7. Comprobar que la navegación no interfiere con Lenis/GSAP del layout existente.

## Criterios de aceptación antes de publicar

- Diseño validado por Founder.
- Fotografías, créditos y permisos confirmados.
- Contenido original investigado y revisado.
- Agenda con fuente oficial y fecha de verificación.
- Contactos y CTAs confirmados.
- QA responsive y accesibilidad completados.
- SEO técnico revisado (canonical, sitemap, robots, Open Graph, datos estructurados por tipo de contenido).
- Pull request aprobado y merge autorizado explícitamente.

## Próxima iteración

Presentar el prototipo para revisión visual y recoger cambios. Después producir los contenidos piloto y la matriz de conversión. No desplegar ni fusionar hasta aprobación expresa.
