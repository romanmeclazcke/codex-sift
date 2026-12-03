import { TOKEN_RESULT, TOKEN_RESULT_ES, CLI_COMPARISON, ROUTING_BENCHMARK } from "@/lib/benchmark-data";

const [fixed, , sift] = CLI_COMPARISON.strategies;
const en = new Intl.NumberFormat("en-US");
const es = new Intl.NumberFormat("es-AR");
const completeInput = fixed.input.total !== null && sift.input.total !== null
  && fixed.input.attempts_reported === fixed.count && sift.input.attempts_reported === sift.count;

export const guides = {
  en: {
    title: "How to reduce token usage in Codex CLI",
    description: "Check Codex CLI token usage and limits, reduce context and reasoning effort where it makes sense, and compare manual model selection with Codex Sift.",
    intro: "Start by matching the model and reasoning effort to the task. A file explanation, a small rename, and a cross-repo migration have different requirements. Keep the stronger model for tasks where additional reasoning is worth the usage.",
    sections: [
      ["How to check token usage and limits in Codex CLI", "In an interactive session, run /status to inspect the session. For counters while you work, use /statusline and choose the token and context fields your CLI offers. For remaining allowance and reset times, check Settings → Usage in ChatGPT or the limit message for your plan."],
      ["Tokens, usage limits, credits and API costs", "A token count describes model input and output. A usage limit is the allowance associated with your plan. Credits, where offered, are another way to pay for eligible usage. API charges depend on model pricing, token categories and applicable tool charges. Use your actual usage screen or billing report when measuring money or plan allowance."],
      ["Choose a model by task", "For a lookup or a small edit, try a lighter model first. For routine implementation, use a model that can finish the change and run its tests. For difficult debugging or a migration with production risk, choose a stronger model. In a native Codex CLI session, use /model to choose among the available options."],
      ["Keep the request focused", "Point Codex to the files and acceptance criteria that matter. Use /compact when you need to summarize a long conversation and keep working on it. Start a fresh session when the task changes substantially, and carry over a short summary of decisions and relevant paths. Check your usage in Codex before and after comparable tasks. Track subscription quota separately from API charges."],
      ["Measure before you change the defaults", "Pick a small set of tasks you repeat: a file explanation, a bounded edit, and a harder debugging task. Run each in a fresh session against the same starting state. Record the model, reasoning effort, reported usage, elapsed time, and whether the answer or diff passed your check. Repeat runs when you can, because cached input and model responses can vary."],
      ["Choose automatically with Codex Sift", "Sift classifies each turn with TypeSafe Jev, then maps it to a model and reasoning effort using a YAML policy. You keep the native Codex CLI. Install Node.js 20+ and the Codex CLI, have your TypeSafe API key ready, then run setup. Use npx codex-sift to start a routed session. Run a lookup and a routine edit, then use npx codex-sift explain to inspect a routing decision."],
    ],
    result: `${TOKEN_RESULT ? TOKEN_RESULT + " " : ""}In a ${ROUTING_BENCHMARK.turns}-request routing test, the policy estimated ${en.format(ROUTING_BENCHMARK.saved)}% less relative Codex quota than always using forge. Across ${CLI_COMPARISON.tasks} short questions, the Sift strategy answered ${sift.correct}/${sift.count} correctly and the fixed model answered ${fixed.correct}/${fixed.count} correctly.${completeInput ? ` They reported ${en.format(sift.input.total!)} and ${en.format(fixed.input.total!)} input tokens, respectively.` : ""}`,
    benchmark: "See the benchmarks and methodology",
  },
  es: {
    title: "Cómo reducir el consumo de tokens en Codex CLI",
    description: "Consultá el consumo de tokens y los límites de Codex CLI, ajustá el contexto y el modelo, y compará la selección manual con Codex Sift.",
    intro: "Empezá por ajustar el modelo y el esfuerzo de razonamiento a la tarea. Explicar un archivo, renombrar una función y migrar varios repos requieren distintos niveles de razonamiento. Reservá el modelo más potente para las tareas que lo justifican.",
    sections: [
      ["Cómo ver los tokens y límites de Codex CLI", "En una sesión interactiva, ejecutá /status para ver el estado de la sesión. Con /statusline podés mostrar los contadores de tokens y contexto disponibles en tu versión. Para ver cuánto cupo te queda y cuándo se restablece, consultá Configuración → Uso en ChatGPT o el aviso de límite de tu plan."],
      ["Tokens, cupo, créditos y costos de API", "El conteo de tokens mide entrada y salida del modelo. El límite de uso corresponde al cupo de tu plan. Los créditos, cuando están disponibles, permiten pagar uso elegible. Los cargos de API dependen del precio del modelo, las categorías de tokens y los cargos de herramientas aplicables. Para medir plata o cupo, consultá tu pantalla de uso o el reporte de facturación."],
      ["Elegí el modelo según la tarea", "Para una consulta o un cambio chico, probá primero un modelo liviano. Para una implementación habitual, elegí uno que pueda completar el cambio y correr las pruebas. Para un diagnóstico difícil o una migración con riesgo en producción, elegí un modelo más potente. En la CLI nativa, usá /model para ver las opciones disponibles."],
      ["Acotá el contexto", "Pasale a Codex los archivos relevantes y definí cómo comprobar que terminó la tarea. Usá /compact para resumir una conversación larga si vas a seguir trabajando en ella. Cuando cambies de tema, iniciá una sesión nueva con un resumen corto de decisiones y rutas relevantes. Revisá el consumo antes y después de tareas comparables. Medí por separado el cupo del plan y los cargos de API."],
      ["Medí antes de cambiar tus valores por defecto", "Elegí tareas que repetís, como explicar un archivo, hacer un cambio acotado y diagnosticar un problema difícil. Corré cada una en una sesión nueva y desde el mismo estado inicial. Anotá el modelo, esfuerzo, consumo, tiempo y si la respuesta o el cambio pasó tu verificación. Repetí las pruebas cuando puedas, porque la caché y las respuestas pueden variar."],
      ["Automatizá la elección con Codex Sift", "Sift clasifica cada turno con TypeSafe Jev y elige el modelo y el esfuerzo según una política YAML. Seguís usando la CLI nativa de Codex. Instalá Node.js 20+ y Codex CLI, tené a mano tu clave de TypeSafe y ejecutá la configuración. Usá npx codex-sift para iniciar la sesión. Después de una consulta o un cambio chico, probá npx codex-sift explain para ver por qué eligió ese modelo."],
    ],
    result: `${TOKEN_RESULT_ES ? TOKEN_RESULT_ES + " " : ""}En una prueba de routing con ${ROUTING_BENCHMARK.turns} solicitudes, la política estimó un ${es.format(ROUTING_BENCHMARK.saved)}% menos de cuota relativa de Codex frente a usar siempre forge. En ${CLI_COMPARISON.tasks} preguntas cortas, la estrategia de Sift acertó ${sift.correct}/${sift.count} y el modelo fijo acertó ${fixed.correct}/${fixed.count}.${completeInput ? ` Registraron ${es.format(sift.input.total!)} y ${es.format(fixed.input.total!)} tokens de entrada, respectivamente.` : ""}`,
    benchmark: "Ver los benchmarks y la metodología",
  },
} as const;
