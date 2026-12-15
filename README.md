# hub-tsei 🧠

Interactive technical study hub for **CFGS Educación Infantil (TSEI)** covering 7 core modules with structured notes, inline SVG diagrams and timelines, active recall mode, real-time search, progress tracking, quick verification tests, and an integrated AI syllabus tutor (**La Tutora**).

This repository contains an original study workbench and curated syllabus notes created by the repository owner with AI-assisted structuring, validation, and refinement workflows.

---

## 📚 Subjects & Topics Covered

- **DSA** (*Desarrollo Psicoafectivo*): Affective development (0–6 years) and social development (0–6 years), including Piaget, Wallon, Freud, Bowlby, Ainsworth, Vygotsky, Erikson, Bronfenbrenner, attachment, emotional/social conflicts, and school adaptation.
- **DASP** (*Digitalización en los Sectores Productivos*): Digitalization milestones, organizational impact, IT vs. OT environments and convergence, DigComp, and Enabling Digital Technologies (Blockchain, IoT, AI/ML, Big Data, Cloud Computing, and Cybersecurity).
- **ECO** (*Expresión y Comunicación*): Regulatory framework (LOE/LOMLOE, RD 95/2022, Decreto 36/2022), language acquisition and stages, oral language, bilingualism/diglossia, communication/language disorders, AAC/SAC (aided and unaided), children's literature, body expression, and dramatic play.
- **HHSS** (*Habilidades Sociales*): Social skills, behavioral styles, verbal/non-verbal/paralinguistic communication, Hall's distance zones, social skills training, group dynamics, leadership styles, and sociograms.
- **IFAM** (*Intervención con Familias y Menores en Riesgo*): Child rights milestones and legislation (including LOPJM, LOPIVI, LORPM, and EU KIDS ACT), care/residential centers, parenting styles, TSEI reporting protocol and urgency criteria (plus explicit notes on sections marked *NO ENTRA*), center governing bodies, documentation, and Individualized Educational Plans (PEI).
- **IPE II** (*Itinerario Personal para la Empleabilidad II*): Job search channels, AI in recruitment, personal branding, Europass documents, personal/social/emotional competencies, assertiveness, Eisenhower matrix, team development stages, Design Thinking, Lean Startup, ESG, and Agenda 2030.
- **SASP** (*Sostenibilidad Aplicada al Sistema Productivo*): Brundtland Report, 17 SDGs and 5 pillars, circular economy and Ellen MacArthur butterfly diagram, biodiversity/pollution/social challenges, greenwashing and EU Directive, ecosystem health, and conservation policies.

---

## 🛠️ Architecture & Core Web Features

- **`index.html`** *(or `hub_de_estudio_cfgs_educaci_n_infantil_7_asignaturas.html`)*: Self-contained single-page application (SPA) built with Tailwind CSS via CDN, inline SVG diagrams, collapsible study blocks, and embedded syllabus/quiz data.
- **Active Recall Mode (*Modo Autoevaluación*)**: Masks `.recall` key terms so they can be clicked individually to test memory retention.
- **Real-Time Global Search**: Filters study blocks within the active module and displays cross-module match counts across the remaining subjects.
- **Persistent Progress Tracking**: Saves reviewed topics in `localStorage` (`tsei_lab_completed_topics_v1`) and computes both global and per-subject completion rates.
- **Quick Verification Quiz (*Test Rápido*)**: Interactive modal quiz per subject with instant feedback and syllabus-grounded explanations.

---

## ⌨️ Quick Controls & Web Shortcuts

To streamline study sessions, the interface provides quick-action controls and response-depth commands:

| Action / Quick Command | Function in the Web App |
| :--- | :--- |
| **Global Search Bar** | Filters sections in the active subject in real time and shows match badges for the other 6 modules. |
| **Collapse / Expand All** | Toggles all theoretical study blocks in the active subject with a single click. |
| **Active Recall Mode** | Conceals key terms (`.recall`) so you can click each item individually to reveal the answer. |
| **Quick Test (*Test Rápido*)** | Launches the modal self-assessment quiz for the active subject with immediate grading and explanations. |

---

## 💬 La Tutora · Embedded Syllabus Chat

### Overview
**Tutora** is an embedded chat assistant integrated directly into the study hub that answers questions about the active syllabus text via `fetch` (`POST`) requests, allowing students to clarify doubts, contrast concepts, and adjust explanation depth without leaving their notes.

### Behavioral Rules
- **Analytical Rigor:** Responds as a subject-matter expert with critical precision, grounding answers in verified facts and distinguishing between explicit syllabus text and broader disciplinary context.
- **Zero Fabrication:** If a specific figure, author, criterion, or explanation is neither present in the active text nor empirically verified, it states so openly instead of guessing or filling in gaps.
- **No Essential Omissions:** Preserves relevant conditions, exceptions, and regulatory limits so concepts are never distorted.
- **Concise by Default:** Delivers brief, direct, fluff-free responses unless adjusted via the quick depth buttons or prompt commands (*«Dime más»*, *«Dime menos»*, *«Más simple»*, *«Más complejo»*).

### Limitations & Security
- Relies on the active syllabus context passed in each query and requires a properly configured, operational `POST` endpoint.
- **Security Best Practice:** Never expose secret API keys in public client-side files; when hosting on GitHub Pages, route requests through a secure backend or serverless proxy.

---

## 🚀 Live Demo

🔗 https://raquelgpesqueira.github.io/hub-tsei/
