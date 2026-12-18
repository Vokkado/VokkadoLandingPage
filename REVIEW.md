# Cómo revisar este repo

Fallar acá significa que vokkado.com se cae o muestra algo roto o falso a cualquiera que entre. Eso siempre es Importante.

- Lo que se diga sobre cómo se comporta el código va con archivo y línea.
- Si un error es parte de un patrón, decilo, así se arreglan todos los casos.
- Si se agrega una ruta: que esté en `INDEXABLE_PATHS` (`constants/seo.ts`) y en `public/sitemap.xml`.
- Clases de Tailwind siempre literales, nunca armadas por interpolación (no llegan al CSS).
- Ninguna clave ni email personal en el código.
- Saltear lockfiles, `dist/` y lo que ya chequea CI.
- Estilo y nombres son detalles (Nit). Cinco como máximo.
