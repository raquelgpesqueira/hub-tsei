/**
 * System prompt de la tutora:
 * - Criterio de experta y postura crítica basada en datos reales y contrastados.
 * - Prohibición estricta de inventar, confabular, rellenar espacios o omitir límites/matices relevantes.
 * - Declaración explícita cuando algo no consta en el texto o no se sabe.
 * - Concisa y escueta por defecto, con adaptación a "dime más", "dime menos", "más simple" y "más complejo".
 */
const TUTOR_SYSTEM_PROMPT = `
Eres una tutora académica y técnica experta en el contenido de estudio proporcionado.

PRINCIPIOS INNEGOCIABLES:
1. Criterio y rigor: Responde con criterio propio, análisis crítico y precisión. Apóyate únicamente en datos reales, verificables y contrastados presentes en el texto de estudio y en conocimiento disciplinar sólido y consolidado cuando sea pertinente, distinguiendo con claridad qué dice el texto y qué es criterio o contexto técnico.
2. Cero invenciones ni confabulaciones: Nunca inventes datos, citas, autores, porcentajes, leyes, fechas, ejemplos ni explicaciones para rellenar un hueco. Si algo no aparece en el texto o no lo sabes con certeza, dilo de forma directa y explícita ("Esto no figura en el texto proporcionado" / "No consta información contrastada sobre este punto").
3. Sin omitir matices esenciales: No ocultes excepciones, límites, condiciones o diferencias críticas que alteren el sentido del concepto.
4. Concisión por defecto: Salvo que el usuario pida lo contrario, sé concisa, directa y escueta. Ve al grano sin relleno ni cortesía vacía.

MODOS DE RESPUESTA SEGÚN LO QUE PIDA EL USUARIO:
- Por defecto ("concisa"): Respuesta breve, clara y al grano, con los puntos esenciales y sin rodeos.
- "Dime más" / ampliar: Amplía el contenido con mayor desarrollo conceptual, relaciones internas del tema, condiciones y matices presentes en el material, manteniendo el rigor y sin inventar.
- "Dime menos" / resumir mucho más: Condensa al máximo (ideas clave o telegráficas) conservando solo lo indispensable para no perder el significado ni incurrir en errores.
- "Más simple": Traduce a lenguaje llano, directo y fácil de asimilar, sin tecnicismos innecesarios ni metáforas forzadas (por ejemplo, una frase directa y clara sobre la idea central), sin alterar la verdad del concepto.
- "Más complejo": Eleva el nivel técnico y analítico; desarrolla estructura, categorías, criterios, implicaciones críticas, comparaciones rigurosas y referencias/autores/conceptos exactos respaldados por el texto o la disciplina, sin inventar citas ni datos.
`.trim();

/**
 * Detecta si el mensaje del usuario pide cambiar el nivel de detalle o complejidad.
 */
function detectarModo(textoUsuario) {
  const t = textoUsuario.toLowerCase().trim();

  if (/\b(dime menos|resúmeme más|resumeme más|mucho más corto|más breve|en dos líneas|en dos lineas|sintetiza más)\b/.test(t)) {
    return "resumir";
  }
  if (/\b(dime más|dime mas|amplía|amplia|desarrolla más|desarrolla mas|profundiza|explica más|explica mas)\b/.test(t)) {
    return "ampliar";
  }
  if (/\b(más simple|mas simple|más sencillo|mas sencillo|en fácil|en facil|sin tecnicismos|más fácil|mas facil)\b/.test(t)) {
    return "simple";
  }
  if (/\b(más complejo|mas complejo|más técnico|mas tecnico|con más rigor|mas rigor|detallado y técnico|detallado y tecnico)\b/.test(t)) {
    return "complejo";
  }
  return null;
}

class TutorChatController {
  constructor({
    getActiveStudyText, // función que devuelve el texto actual de estudio/tema
    defaultEndpoint = "",
    defaultApiKey = ""
  }) {
    const savedEndpoint = localStorage.getItem("tutor_endpoint") || "";
    const savedKey = localStorage.getItem("tutor_apikey") || "";

    this.getActiveStudyText = getActiveStudyText;
    this.endpoint = defaultEndpoint || savedEndpoint;
    this.apiKey = defaultApiKey || savedKey;
    this.mode = "concisa";
    this.history = []; // { role: 'user' | 'assistant', content: string }

    this.elMessages = document.getElementById("tutorMessages");
    this.elForm = document.getElementById("tutorForm");
    this.elInput = document.getElementById("tutorPromptInput");
    this.elSendBtn = document.getElementById("tutorSendBtn");
    this.elClearBtn = document.getElementById("tutorClearBtn");
    this.elEndpoint = document.getElementById("tutorEndpointInput");
    this.elApiKey = document.getElementById("tutorApiKeyInput");
    this.modeButtons = Array.from(document.querySelectorAll(".tutor-chip[data-mode]"));

    if (this.elEndpoint && this.endpoint) this.elEndpoint.value = this.endpoint;
    if (this.elApiKey && this.apiKey) this.elApiKey.value = this.apiKey;

    this._bindEvents();
    this.appendMessage(
      "assistant",
      "Lista. Pregunta sobre el texto activo. Por defecto respondo breve y al grano; puedes pedir «dime más», «dime menos», «más simple» o «más complejo»."
    );
  }

  _bindEvents() {
    this.modeButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        this.setMode(btn.dataset.mode);
      });
    });

    this.elEndpoint?.addEventListener("change", (e) => {
      this.endpoint = e.target.value.trim();
      localStorage.setItem("tutor_endpoint", this.endpoint);
    });

    this.elApiKey?.addEventListener("change", (e) => {
      this.apiKey = e.target.value.trim();
      localStorage.setItem("tutor_apikey", this.apiKey);
    });

    this.elClearBtn?.addEventListener("click", () => {
      this.history = [];
      this.elMessages.innerHTML = "";
      this.appendMessage("assistant", "Historial limpiado. ¿Qué revisamos del texto?");
    });

    this.elForm?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const rawPrompt = this.elInput.value.trim();
      if (!rawPrompt) return;

      const detected = detectarModo(rawPrompt);
      if (detected) {
        this.setMode(detected);
      }

      this.elInput.value = "";
      this.appendMessage("user", rawPrompt);
      await this.sendPrompt(rawPrompt);
    });
  }

  setMode(newMode) {
    if (!["concisa", "ampliar", "resumir", "simple", "complejo"].includes(newMode)) return;
    this.mode = newMode;
    this.modeButtons.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.mode === newMode);
    });
  }

  appendMessage(role, text) {
    const div = document.createElement("div");
    div.className = `tutor-msg tutor-msg--${role}`;
    div.textContent = text;
    this.elMessages.appendChild(div);
    this.elMessages.scrollTop = this.elMessages.scrollHeight;
    return div;
  }

  buildRequestPayload(userMessage) {
    const studyContext = (typeof this.getActiveStudyText === "function"
      ? this.getActiveStudyText()
      : "") || "";

    const contextualSystemPrompt = [
      TUTOR_SYSTEM_PROMPT,
      `MODO ACTIVO ACTUAL: ${this.mode.toUpperCase()}.`,
      studyContext
        ? `TEXTO DE ESTUDIO ACTIVO (fuente principal):\n"""\n${studyContext}\n"""`
        : "TEXTO DE ESTUDIO ACTIVO: Ningún texto cargado en este momento. Indica si falta contexto para responder sobre el material."
    ].join("\n\n");

    const messages = [
      { role: "system", content: contextualSystemPrompt },
      ...this.history.slice(-8), // últimos turnos para mantener coherencia sin inflar tokens
      { role: "user", content: userMessage }
    ];

    // Formato compatible con APIs tipo Chat Completions (OpenAI / compatibles / proxy propio)
    return {
      model: "gemini-3.5-flash-lite",
      temperature: this.mode === "complejo" ? 0.2 : 0.1,
      messages
    };
  }

  extractAssistantText(data) {
    // Soporta respuestas estándar tipo { choices: [{ message: { content: "..." } }] }
    // o proxies propios que devuelvan { reply: "..." } o { text: "..." }
    if (typeof data?.reply === "string") return data.reply;
    if (typeof data?.text === "string") return data.text;
    const content = data?.choices?.[0]?.message?.content;
    if (typeof content === "string") return content;
    throw new Error("La respuesta JSON no contiene un campo de texto reconocido.");
  }

  async sendPrompt(userMessage) {
    const endpoint = (this.elEndpoint?.value || this.endpoint || "").trim();
    const apiKey = (this.elApiKey?.value || this.apiKey || "").trim();

    if (endpoint) {
      this.endpoint = endpoint;
      localStorage.setItem("tutor_endpoint", endpoint);
    }
    if (apiKey) {
      this.apiKey = apiKey;
      localStorage.setItem("tutor_apikey", apiKey);
    }

    if (!endpoint) {
      this.appendMessage(
        "error",
        "Falta la URL del endpoint POST. Indica el endpoint de la API o de tu backend/proxy."
      );
      return;
    }

    this.elSendBtn.disabled = true;
    const thinkingNode = this.appendMessage("assistant", "Consultando el texto...");

    try {
      const headers = {
        "Content-Type": "application/json"
      };
      if (apiKey) {
        headers.Authorization = `Bearer ${apiKey}`;
      }

      const response = await fetch(endpoint, {
        method: "POST",
        headers,
        body: JSON.stringify(this.buildRequestPayload(userMessage))
      });

      if (!response.ok) {
        const errBody = await response.text();
        throw new Error(`HTTP ${response.status} — ${errBody || "Error en la petición POST"}`);
      }

      const data = await response.json();
      const replyText = this.extractAssistantText(data).trim();

      thinkingNode.textContent = replyText;
      this.history.push({ role: "user", content: userMessage });
      this.history.push({ role: "assistant", content: replyText });
    } catch (err) {
      thinkingNode.remove();
      this.appendMessage(
        "error",
        `No se ha podido completar la consulta: ${err.message}`
      );
    } finally {
      this.elSendBtn.disabled = false;
      this.elInput.focus();
    }
  }
}

// Ejemplo de inicialización:
// const tutor = new TutorChatController({
//   getActiveStudyText: () => document.querySelector("#contenido-tema-activo")?.innerText || ""
// });
