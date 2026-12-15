# tsei-study-hub 🧠

Interactive technical study hub for **CFGS Educación Infantil (TSEI)** covering 7 core modules with structured notes, SVG diagrams/timelines, active recall mode, real-time search, progress tracking, quick verification tests, and an integrated AI syllabus tutor (**La Tutora**).

This repository contains an original study workbench and curated syllabus notes created by the repository owner with AI-assisted structuring, validation and refinement workflows.

---

## 📚 Subjects & Topics Covered

- **DSA** (*Desarrollo Psicoafectivo*): Affective development (0–6 years) and social development (0–6 years), including Piaget, Wallon, Freud, Bowlby, Ainsworth, Vygotsky, Erikson, Bronfenbrenner, attachment, emotional/social conflicts, and school adaptation.
- **DASP** (*Digitalización en los Sectores Productivos*): Digitalization milestones, organizational impact, IT vs. OT environments and convergence, DigComp, and Enabling Digital Technologies (Blockchain, IoT, AI/ML, Big Data, Cloud Computing, and Cybersecurity).
- **ECO** (*Expresión y Comunicación*): Regulatory framework (LOE/LOMLOE, RD 95/2022, Decreto 36/2022), language acquisition and stages, oral language, bilingualism/diglossia, communication/language disorders, SAC (with and without aid), children's literature, body expression, and dramatic play.
- **HHSS** (*Habilidades Sociales*): Social skills, behavioral styles, verbal/non-verbal/paralinguistic communication, Hall's distance zones, social skills training, group dynamics, leadership styles, and sociograms.
- **IFAM** (*Intervención con Familias y Menores en Riesgo*): Child rights milestones and legislation (including LOPJM, LOPIVI, LORPM, and EU KIDS ACT), care/residential centers, parenting styles, TSEI reporting protocol and urgency criteria (plus explicit notes on sections marked *NO ENTRA*), center organs, documentation, and PEI.
- **IPE II** (*Itinerario Personal para la Empleabilidad II*): Job search channels, AI in recruitment, personal branding, Europass documents, personal/social/emotional competencies, assertiveness, Eisenhower matrix, team stages, Design Thinking, Lean Startup, ESG, and Agenda 2030.
- **SASP** (*Sostenibilidad Aplicada al Sistema Productivo*): Brundtland report, 17 SDGs and 5 pillars, circular economy and Ellen MacArthur butterfly diagram, biodiversity/pollution/social challenges, greenwashing and EU directive, ecosystem health, and conservation policies.

---

## 🛠️ Architecture & Core Web Features

- `index.html` (or `hub_de_estudio_cfgs_educaci_n_infantil_7_asignaturas.html`): Self-contained single-page application (SPA) with Tailwind CSS via CDN, inline SVG diagrams, collapsible study blocks, and embedded syllabus/quiz data.
- **Modo Autoevaluación**: Masks `.recall` key terms so they can be clicked individually to reveal answers.
- **Buscador en tiempo real**: Filters sections in the active subject and shows match counts across the other subjects.
- **Progreso persistente**: Saves reviewed topics in `localStorage` (`tsei_lab_completed_topics_v1`) and calculates global and per-subject progress.
- **Test Rápido**: Modal self-assessment quiz per subject with immediate feedback and syllabus explanations.

---

## ⌨️ Controles y Teclas / Acciones Rápidas de la Web

Para agilizar el repaso durante las sesiones de estudio, la interfaz incorpora accesos directos y botones rápidos de control y modulación de respuesta:

| Acción / Comando rápido | Qué hace en la web |
| :--- | :--- |
| **Buscador global** | Filtra al instante los bloques del tema activo y muestra coincidencias cruzadas en el resto de asignaturas. |
| **Contraer / Expandir todo** | Pliega o despliega todos los bloques teóricos de la asignatura actual en un clic. |
| **Modo Autoevaluación** | Oculta los conceptos clave (`.recall`) para practicar recuerdo activo pulsando sobre cada término. |
| **Test Rápido** | Abre el cuestionario modal de verificación del módulo activo con corrección inmediata y explicación del temario. |
| **«Dime más»** *(La Tutora)* | Amplía la explicación de la tutora con más detalle y matices del contenido sin inventar nada. |
| **«Dime menos»** *(La Tutora)* | Reduce la respuesta de la tutora al mínimo imprescindible. |
| **«Más simple»** *(La Tutora)* | Reformula la respuesta de forma directa y llana, fácil de entender a la primera. |
| **«Más complejo»** *(La Tutora)* | Eleva el nivel técnico, analítico y estructural con mayor precisión conceptual. |

---

## 💬 La Tutora · Chat Web del Temario

### Qué es y qué hace
**La Tutora** es un chat integrado directamente en la página que responde a preguntas sobre el texto de estudio activo mediante peticiones `fetch` (`POST`), permitiendo resolver dudas, contrastar conceptos y ajustar la profundidad de las explicaciones sin salir del temario.

### Reglas de comportamiento
- **Criterio y rigor:** Responde como experta con análisis crítico, apoyándose en datos reales y contrastados y diferenciando lo que dice el texto de lo que es criterio o marco de la materia.
- **Sin inventar ni confabular:** Si un dato, autor, cifra, criterio o explicación no está en el texto ni está contrastado, lo indica abiertamente en lugar de inventarlo o rellenar huecos.
- **Sin omitir lo esencial:** Conserva condiciones, excepciones o límites relevantes para no distorsionar el concepto.
- **Concisa por defecto:** Contesta de forma breve y escueta, sin rodeos ni relleno (salvo que se le pida otro nivel mediante los botones superiores o escribiendo *«Dime más»*, *«Dime menos»*, *«Más simple»* o *«Más complejo»*).

### Limitaciones y seguridad
- Depende del texto activo que se le pase en cada consulta y de que el endpoint `POST` esté configurado y operativo.
- **Seguridad:** No incluyas claves secretas (API keys) en archivos públicos del navegador; si publicas la web en GitHub Pages, enruta las peticiones a través de un backend o función de servidor (*serverless proxy*).

---

## 🚀 Live Demo

🔗 https://<tu-usuario-o-org>.github.io/<nombre-del-repo>/
