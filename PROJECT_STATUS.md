# Portal d'Educació Física (SdA Hub) - Estat i Documentació

## 1. Descripció i Especificacions del Projecte
- **Objectiu principal**: Portal docent centralitzat de Situacions d'Aprenentatge (SdA) d'Educació Física (Decret 175/2022 / LOMLOE) amb disseny *Mobile-First* per a consulta a peu de pista des d'iPhone o tauleta, aplicacions web interactives per a Chromebooks, imprimibles DIN-A4 i quaderns d'avaluació per a iDoceo.
- **Públic destinatari / Usuaris**: Docents d'Educació Física i alumnat de Cicle Superior d'Educació Primària (5è i 6è).
- **Stack tecnològic**: VitePress `^1.6.4` (Vue 3, Markdown, CSS Grid/Flexbox), HTML5/CSS3/JavaScript client-side per als recursos interactius de `public/recursos/`, desplegament a GitHub Pages mitjançant GitHub Actions (`.github/workflows/deploy.yml`) i script `desplegar-github.ps1`.
- **Arquitectura i fitxers clau**:
  - `package.json`: Scripts `docs:dev`, `docs:build` i `docs:preview` amb dependència `vitepress` `^1.6.4`.
  - `.vitepress/config.mjs`: Configuració general de VitePress, desplegables superiors (`Situacions d'Aprenentatge` i `Web Apps i Recursos`), sidebar per a `'/recursos/'` i les SdA, cercador local i exclusió de carpetes font (`SdA Atletisme/**`, `SdA Korfbal/**`) i docs interns via `srcExclude`.
  - `.vitepress/theme/index.js` i `.vitepress/theme/custom.css`: Extensió del tema amb tematització per esport (`.theme-korfbal`, `.theme-atletisme`), barra ràpida de sessions (`.sda-quickbar`), pissarres tàctiques (`.court-grid`), targetes `.resource-card` i peu de llicenciament (`© David Cordones · 2026`, GNU AGPL v3 per a codi i CC BY-SA 4.0 per a contingut pedagògic).
  - `index.md`: Portada amb graella Bento i doble filtre combinable en viu per Etapa/Cicle i Família Motriu.
  - `atletisme/`: SdA 2 (*Míting d'Atletisme Cooperatiu*), 5 pàgines troncals i 10 sessions (`sessio-01.md` a `sessio-10.md`).
  - `acrosport/`: SdA 3 (*Acrosport Cooperatiu: Construïm en Equip!*), 5 pàgines troncals i 8 sessions (`sessio-01.md` a `sessio-08.md`).
  - `salut/`: SdA 4 (*Reptes de Salut i Energia: Condició Física Lúdica!*), 5 pàgines troncals i 6 sessions (`sessio-01.md` a `sessio-06.md`).
  - `recursos/index.md`: Hub `/recursos/` amb doble filtre interactiu en viu (per SdA i tipus de recurs) que cataloga els 40 recursos del portal en 4 seccions (`#web-apps`, `#imprimibles`, `#idoceo`, `#guies`).
  - `public/`: Icones PWA/iOS (`apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `favicon-32x32.png`, `favicon.svg`, `manifest.webmanifest`) i subcarpeta `public/recursos/` amb els HTML interactius/imprimibles i fitxers iDoceo.
  - `ARQUITECTURA_I_GUIA_PORTAL_WEB.md`: Guia tècnica i d'arquitectura integrada al portal.
  - `_privada/` (ignorada per Git): Arxiu local organitzat amb `Curriculum_EF/` (5 PDFs oficials del Decret 175/2022), `Fonts_SdA_Integrades/` (`SdA_Korfbal/`, `SdA_Atletisme/`, `SdA_antigues/`), `SdA_Antigues/` (materials pendents d'adaptar) i `Historic/` (`DOCUMENTACIO_PROJECTE.md`).

## 2. Estat Actual i Punt de Control (Darrera sessió: 2026-12-24)
- **Estat general**: Funcional i desplegat en producció a GitHub Pages (`https://elcordones.github.io/portal-ef/`), amb 4 Situacions d'Aprenentatge operatives (Korfbal, Atletisme, Acrosport i Salut/QFB).
- **Funcionalitats completades**:
  - [x] **SdA 1 (Korfbal Coeducatiu)** i **SdA 2 (Míting d'Atletisme Cooperatiu)** integrades amb pàgines troncals i sessions completes (`S1–S8` i `S1–S10`).
  - [x] **Suport PWA / iOS** (`0b0ae72`): Icona `apple-touch-icon.png` (180×180), icones PWA i `manifest.webmanifest`.
  - [x] **Optimització de build VitePress** (`add50e7`, actualitzat `2026-12-16`): Exclusió de `SdA Atletisme/**`, `SdA Korfbal/**`, `Currículum EF/**` i `SdA antigues/**` a `srcExclude`.
  - [x] **Hub `/recursos/` i Pack d'Actes del Torneig de Korfbal** (`d78f014`).
  - [x] **SdA 3 (Acrosport Cooperatiu: Construïm en Equip!)** (`2026-12-16`): Creada `acrosport/` (5 pàgines troncals + 8 sessions minut a minut amb seguretat postural, Chromebook + Google Forms i Gala Final), extretes les 5 imatges de figures a `public/recursos/acrosport/img/`, creats `Fitxes_Figures_Acrosport_CS.html`, `Full_Ruta_Coreografia_Acrosport.html`, `Diana_Autoavaluacio_Acrosport.html`, `Guia_Docent_SdA_Acrosport_CS.html` i el paquet `iDoceo/` (`.xlsx` i `.csv`), i integrats al portal (`f58958c`).
  - [x] **SdA 4 (Reptes de Salut i Energia: Condició Física Lúdica!)** (`2026-12-16`): Transformada l'antiga `UD QFB CS.docx` a `salut/` (5 pàgines troncals + 6 sessions sense eliminacions amb Escala de Borg, pols 15"×4 i Gimcana Final), creats `Diari_Borg_Pulsacions_Salut.html`, `Targetes_Reptes_Salut_QFB.html`, `Guia_Docent_SdA_Salut_CS.html` i paquet `iDoceo/`, i integrats a `.vitepress/config.mjs`, `theme/index.js`, `theme/custom.css`, `index.md` i `recursos/index.md` (40 recursos totals).
- **Punt exacte on ens hem quedat**:
  - SdA 1, 2, 3 i 4 completament integrades, compilades i publicades a GitHub Pages (`origin/main`).
  - [x] **Neteja i reorganització del workspace (`_privada/`)** (`2026-12-16`): Moguts els esborranys font (`SdA Atletisme`, `SdA Korfbal`, `SdA antigues`), els 5 PDFs oficials (`Curriculum_EF/`) i l'històric `DOCUMENTACIO_PROJECTE.md` dins `_privada/` (eliminats 3 PDFs duplicats), deixant neta l'arrel i el repositori públic de GitHub.
  - [x] **Moure `SdA Antigues/` a `_privada/SdA_Antigues/`** (`2026-12-24`): Moguts els 22 fitxers font (materials d'altres cursos: `COLPBOL`, `EXPRESSIÓ CORPORAL`, `MALABARS`, `UD BÀDMINTON.docx`, `UD ESQUEMA CORPORAL, ESPAI I TEMPS.docx`, `UD EXPRESSIÓ CORPORAL.docx`, `UD HANDBOL.docx`) fora del repositori públic de GitHub i retirats del seguiment de Git per mantenir l'arrel neta. Objectiu: organitzar el catàleg en **2 blocs biennals** perquè l'alumnat que fa 5è no repeteixi SdA en passar a 6è.
- **Decisions tècniques i incidències conegudes**:
  - La carpeta `_privada/` està inclosa a `.gitignore` i `srcExclude` per mantenir el repositori públic lleuger i només amb els actius vius del portal.

## 3. Full de Ruta d'Implementació (Roadmap / Propers Passos)
- **Tasques immediates per a la següent sessió**:
  - [ ] **Revisar i actualitzar les noves SdA (`_privada/SdA_Antigues/`)**: Analitzar i adaptar els materials existents (Colpbol, Expressió Corporal, Malabars, Bàdminton, Handbol, Esquema Corporal) al format del portal i planificar l'estructura en **2 blocs biennals** (per alternar cada 2 cursos entre 5è i 6è sense repeticions).
  - [ ] **Marcar / desmarcar les SdA biennals**: Explorar com implementar un mecanisme per activar/desactivar o marcar/desmarcar fàcilment les SdA segons el bloc biennal vigent (p. ex. Bloc A / Bloc B o visibilitat al portal).
  - [ ] **Buscar propostes de noves SdA (currículum + cerca web)**: Analitzar els blocs del currículum oficial (`_privada/Curriculum_EF/`) i cercar propostes per internet per dissenyar noves SdA que donin resposta a tots els blocs curriculars.
  - [ ] Dissenyar noves Situacions d'Aprenentatge per ampliar les etapes/famílies del catàleg (CI, CM, ESO o Medi Natural).
- **Millores futures i backlog**:
  - [ ] Afegir les Targetes Plastificables d'Estació (bilingües català-francès) i el Pla B d'Intempèrie per a la SdA d'Atletisme.
  - [ ] Incorporar la Fitxa de Programació Oficial del Departament d'Educació amb descriptors operatius del Perfil Competencial de Sortida.
