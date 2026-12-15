# tsei-study-hub 🧠

Interactive technical study hub for **CFGS Educación Infantil (TSEI)** covering 7 core modules with structured notes, SVG diagrams/timelines, active recall mode, real-time search, progress tracking, and quick verification tests.

This repository contains an original study workbench and curated syllabus notes created by the repository owner with AI-assisted structuring, validation and refinement workflows.

## 📚 Subjects & Topics Covered

* **DSA** (*Desarrollo Psicoafectivo*): Affective development (0–6 years) and social development (0–6 years), including Piaget, Wallon, Freud, Bowlby, Ainsworth, Vygotsky, Erikson, Bronfenbrenner, attachment, emotional/social conflicts, and school adaptation.
* **DASP** (*Digitalización en los Sectores Productivos*): Digitalization milestones, organizational impact, IT vs. OT environments and convergence, DigComp, and Enabling Digital Technologies (Blockchain, IoT, AI/ML, Big Data, Cloud Computing, and Cybersecurity).
* **ECO** (*Expresión y Comunicación*): Regulatory framework (LOE/LOMLOE, RD 95/2022, Decreto 36/2022), language acquisition and stages, oral language, bilingualism/diglossia, communication/language disorders, SAC (with and without aid), children's literature, body expression, and dramatic play.
* **HHSS** (*Habilidades Sociales*): Social skills, behavioral styles, verbal/non-verbal/paralinguistic communication, Hall's distance zones, social skills training, group dynamics, leadership styles, and sociograms.
* **IFAM** (*Intervención con Familias y Menores en Riesgo*): Child rights milestones and legislation (including LOPJM, LOPIVI, LORPM, and EU KIDS ACT), care/residential centers, parenting styles, TSEI reporting protocol and urgency criteria (plus explicit notes on sections marked *NO ENTRA*), center organs, documentation, and PEI.
* **IPE II** (*Itinerario Personal para la Empleabilidad II*): Job search channels, AI in recruitment, personal branding, Europass documents, personal/social/emotional competencies, assertiveness, Eisenhower matrix, team stages, Design Thinking, Lean Startup, ESG, and Agenda 2030.
* **SASP** (*Sostenibilidad Aplicada al Sistema Productivo*): Brundtland report, 17 SDGs and 5 pillars, circular economy and Ellen MacArthur butterfly diagram, biodiversity/pollution/social challenges, greenwashing and EU directive, ecosystem health, and conservation policies.

## 🛠️ Architecture & Features

* `index.html` (or `hub_de_estudio_cfgs_educaci_n_infantil_7_asignaturas.html`): Self-contained single-page application (SPA) with Tailwind CSS via CDN, inline SVG diagrams, collapsible study blocks, and embedded syllabus/quiz data.
* **Modo Autoevaluación**: Masks `.recall` key terms so they can be clicked individually to reveal answers.
* **Buscador en tiempo real**: Filters sections in the active subject and shows match counts across the other subjects.
* **Progreso persistente**: Saves reviewed topics in `localStorage` (`tsei_lab_completed_topics_v1`) and calculates global and per-subject progress.
* **Test Rápido**: Modal self-assessment quiz per subject with immediate feedback and syllabus explanations.

## 🚀 Live Demo

🔗 https://<tu-usuario-o-org>.github.io/<nombre-del-repo>/
