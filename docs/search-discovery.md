# Descubrimiento de Codex Sift

Investigación del 3 de diciembre de 2026. Se usó el MCP de búsqueda web para contrastar los comandos con OpenAI y se revisaron resultados de búsqueda en inglés y español. Search Console devolvió un error al listar propiedades y al consultar rendimiento. Las consultas de abajo son hipótesis respaldadas por resultados y preguntas públicas. No hay volúmenes mensuales ni posiciones propias validadas en esta revisión.

| Prioridad | Intención | Consultas en inglés | Consultas en español | Página |
| --- | --- | --- | --- | --- |
| Alta | Reducir el consumo | how to reduce Codex CLI token usage, save Codex tokens, reduce Codex usage | cómo reducir el consumo de tokens en Codex CLI, ahorrar tokens en Codex | `/guides/en` y `/guides/es` |
| Alta | Verificar consumo y límites | how to check Codex token usage, Codex CLI usage limits, Codex credits vs tokens | cómo ver el consumo de tokens de Codex, límite de uso de Codex, créditos vs tokens | Secciones de consulta y medición en las mismas guías |
| Alta | Instalar y configurar | install Codex Sift, Codex CLI model router setup, how to configure Codex Sift | instalar Codex Sift, configurar el router de modelos de Codex CLI | `/guides/en/setup` y `/guides/es/setup` |
| Media | Elegir modelo y esfuerzo | Codex CLI model selection, Codex reasoning effort, Codex manual model switching | cambiar modelo de Codex CLI, nivel de razonamiento en Codex | Guía y `/compare` |
| Media | Evaluar el resultado | Codex CLI token usage benchmark, model routing benchmark | benchmark de consumo de tokens de Codex | `/benchmark` |

La guía responde primero cómo mirar el consumo y luego cómo reducirlo. Mantiene separados el conteo medido de tokens, la estimación de cuota relativa y el cargo real. La guía de instalación orienta al primer uso y reutiliza los eventos de copia del comando y clic a npm.

## Medición después del despliegue

1. Tomar 28 días de Search Console por página y consulta. Separar términos de marca de términos genéricos y dividir por idioma. Registrar el período y el total de la propiedad junto a las filas disponibles.
2. Comparar ventanas equivalentes después de que se indexen las páginas. Revisar impresiones y clics junto con `install_command_copied` y `npm_package_clicked`, segmentados por página. Una copia o un clic describe intención de instalación.
3. En la propiedad verificada, revisar la inclusión y el reporte de búsqueda generativa. Si hay acceso a Bing Webmaster Tools, usar AI Performance para identificar páginas citadas. Comprobar de forma puntual si las respuestas describen correctamente el producto y atribuyen los resultados al benchmark.
4. Para distribuir el film, usar una URL etiquetada hacia la guía de instalación. Comparar visitas y clics de esa publicación con la distribución del benchmark.

## Fuentes

- [Comandos oficiales de Codex CLI](https://learn.chatgpt.com/docs/developer-commands?surface=cli)
- [Uso de Codex con ChatGPT](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan)
- [Google Search y búsqueda generativa](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- [Bing AI Performance](https://www.bing.com/webmasters/help/ai-performance-9f8e7d6c)

## Distribución del launch film

- Video: `video/Codex-Sift-Launch-Film-v3.mp4` (29 segundos).
- Destino para X: [guía de instalación con UTM](https://codex-sift.vercel.app/guides/en/setup?utm_source=x&utm_medium=organic_social&utm_campaign=codex_sift_launch&utm_content=launch_film).
- Copy propuesto: “Fixing a typo and planning a production migration should not use the same model. Codex Sift routes each task inside Codex CLI. In our repository benchmark, it used 51.7% fewer total input and output tokens across 9 runs per strategy compared with a fixed model.”
- Medí visitas de la campaña y, por separado, los eventos de copia y clic a npm de la guía. Confirmá en el panel si es posible atribuir cada evento a la campaña antes de calcular una tasa por publicación.
