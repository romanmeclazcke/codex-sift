# Auditoría GEO y SEO de Codex Sift

Usé los criterios de rastreo, SEO técnico, citabilidad, entidades y visibilidad por plataforma de [geo-seo-claude](https://github.com/zubair-trabzada/geo-seo-claude). Contrasté cinco páginas públicas con el HTML generado en el build local. Los hallazgos se basan en observaciones verificables. La presencia efectiva en resultados generativos requiere datos de cada plataforma.

| Prioridad | Hallazgo | Próximo cambio y verificación |
| --- | --- | --- |
| Alta | El sitio público devuelve 404 en las dos rutas de setup. El build local genera HTML en ambas y las incluye en su sitemap. La guía de consumo ampliada también está en el workspace. | Desplegar el conjunto y comprobar HTTP 200, canónicas, alternates recíprocos y enlaces al benchmark. |
| Alta | Search Console sigue devolviendo un error al consultar la propiedad. | Recuperar acceso, registrar una línea base de 28 días y revisar el control de búsqueda generativa. Repetir la medición luego de que se indexen las novedades. |
| Media | El benchmark tiene metodología publicada y ya distingue tokens medidos de cuota estimada. Es la mejor fuente propia para citar. | Darle una tabla resumen visible que muestre resultado, unidad, muestra y comparador de cada prueba. Enlazar los archivos crudos desde cada fila. |
| Media | La home, el benchmark, la comparación y ambas guías públicas tienen metadatos sociales, pero el HTML revisado no contiene `og:image`. | Agregar una imagen social que identifique al producto y comprobar su URL absoluta y respuesta 200. |
| Media | El lanzamiento editado está disponible como MP4 local. Una búsqueda acotada de marca encontró el repositorio y menciones en directorios, entre ellos awesome-jev. | Distribuir la demo desde canales propios y enlazar una página que permita instalar. Medir clics y copias del comando con una campaña etiquetada. |
| Media | Las páginas permiten el rastreo mediante reglas públicas. La inclusión efectiva en los índices y las citas de IA sigue sin medir. | Consultar Google Search Console y Bing Webmaster Tools. Registrar URLs citadas y visitas identificables de ChatGPT a lo largo del tiempo. |

## Controles comprobados

- Las cinco URLs públicas del sitemap devuelven 200 y el HTML inicial contiene un único H1, título y canónica. Las guías incluyen JSON-LD Article y el sitio describe una entidad de software vinculada a GitHub y npm.
- El robots público incluye reglas permisivas para el agente genérico y OAI-SearchBot. Claude-SearchBot está cubierto por la regla genérica. El resultado prueba la política publicada, no el acceso efectivo desde las IP de cada rastreador.
- El endpoint llms.txt devuelve 200 y la versión local apunta a ambas guías nuevas. Google indica que no requiere este archivo para búsqueda generativa. [Guía oficial de Google](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- La muestra confirma el HTML entregado. Queda pendiente medir Core Web Vitals de campo, las citas de las plataformas y el rendimiento por consulta. [Investigación y medición de keywords](search-discovery.md)
