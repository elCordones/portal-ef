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
  - `recursos/index.md`: Hub `/recursos/` amb doble filtre interactiu en viu (per SdA i tipus de recurs) que cataloga els 34 recursos del portal en 4 seccions (`#web-apps`, `#imprimibles`, `#idoceo`, `#guies`).
  - `public/`: Icones PWA/iOS (`apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `favicon-32x32.png`, `favicon.svg`, `manifest.webmanifest`) i subcarpeta `public/recursos/` amb els HTML interactius/imprimibles i fitxers iDoceo.
  - `DOCUMENTACIO_PROJECTE.md` i `ARQUITECTURA_I_GUIA_PORTAL_WEB.md`: Documentació tècnica detallada i guia d'arquitectura existents al repositori.

## 2. Estat Actual i Punt de Control (Darrera sessió: 2026-12-16)
- **Estat general**: Funcional amb la **SdA 3 (Acrosport Cooperatiu)** completament desenvolupada i integrada al portal (pendent d'executar `.\desplegar-github.ps1` per publicar a GitHub Pages).
- **Funcionalitats completades**:
  - [x] **SdA 1 (Korfbal Coeducatiu)** i **SdA 2 (Míting d'Atletisme Cooperatiu)** integrades amb pàgines troncals i sessions completes (`S1–S8` i `S1–S10`).
  - [x] **Suport PWA / iOS** (`0b0ae72`): Icona `apple-touch-icon.png` (180×180), icones PWA i `manifest.webmanifest`.
  - [x] **Optimització de build VitePress** (`add50e7`, actualitzat `2026-12-16`): Exclusió de `SdA Atletisme/**`, `SdA Korfbal/**`, `Currículum EF/**` i `SdA antigues/**` a `srcExclude`.
  - [x] **Hub `/recursos/` i Pack d'Actes del Torneig de Korfbal** (`d78f014`).
  - [x] **SdA 3 (Acrosport Cooperatiu: Construïm en Equip!)** (`2026-12-16`): Creada `acrosport/` (5 pàgines troncals + 8 sessions minut a minut amb seguretat postural, Chromebook + Google Forms i Gala Final), extretes les 5 imatges de figures a `public/recursos/acrosport/img/`, creats `Fitxes_Figures_Acrosport_CS.html`, `Full_Ruta_Coreografia_Acrosport.html`, `Diana_Autoavaluacio_Acrosport.html`, `Guia_Docent_SdA_Acrosport_CS.html` i el paquet `iDoceo/` (`.xlsx` i `.csv`), i integrats a `.vitepress/config.mjs`, `theme/index.js`, `theme/custom.css`, `index.md` i `recursos/index.md` (34 recursos totals).
- **Punt exacte on ens hem quedat**:
  - SdA 3 d'Acrosport creada i integrada localment amb verificació de `npm run docs:build`. Pendent de desplegament a GitHub Pages.
- **Decisions tècniques i incidències conegudes**:
  - Les carpetes de treball `SdA Atletisme/` i `SdA Korfbal/` es mantenen al repositori com a font interna, però excloses de la compilació de VitePress mitjançant `srcExclude`.
  - El projecte ja disposa de `DOCUMENTACIO_PROJECTE.md` i `ARQUITECTURA_I_GUIA_PORTAL_WEB.md`; aquest `PROJECT_STATUS.md` actua com a fitxer estàndard de continuïtat a l'arrel.

## 3. Full de Ruta d'Implementació (Roadmap / Propers Passos)
- **Tasques immediates per a la següent sessió**:
  - [ ] Executar `.\desplegar-github.ps1` per validar i publicar la SdA 3 (Acrosport) a GitHub Pages.
  - [ ] Actualitzar la **SdA 4** a partir de `SdA antigues/UD QFB CS.docx` transformant-la en una unitat de **Salut, Escala de Borg i Condició Física Lúdica** (zero eliminació).
- **Millores futures i backlog**:
  - [ ] Afegir les Targetes Plastificables d'Estació (bilingües català-francès) i el Pla B d'Intempèrie per a la SdA d'Atletisme.
  - [ ] Incorporar la Fitxa de Programació Oficial del Departament d'Educació amb descriptors operatius del Perfil Competencial de Sortida.
