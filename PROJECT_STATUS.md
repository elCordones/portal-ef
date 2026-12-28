# Portal d'Educació Física (SdA Hub) - Estat i Documentació

## 1. Descripció i Especificacions del Projecte
- **Objectiu principal**: Portal docent centralitzat de Situacions d'Aprenentatge (SdA) d'Educació Física (Decret 175/2022 / LOMLOE) organitzat en **2 blocs biennals (Bloc A i Bloc B)** perquè l'alumnat de 5è no repeteixi SdA en passar a 6è, amb disseny *Mobile-First* per a consulta a peu de pista, web apps interactives per a Chromebooks, imprimibles DIN-A4 i quaderns d'avaluació per a iDoceo.
- **Públic destinatari / Usuaris**: Docents d'Educació Física i alumnat de Cicle Superior d'Educació Primària (5è i 6è), escalable a CI, CM i ESO.
- **Stack tecnològic**: VitePress `^1.6.4` (Vue 3, Markdown, CSS Grid/Flexbox), HTML5/CSS3/JavaScript client-side per als recursos interactius de `public/recursos/`, desplegament a GitHub Pages mitjançant GitHub Actions (`.github/workflows/deploy.yml`) i script `desplegar-github.ps1`.
- **Arquitectura i fitxers clau**:
  - `.vitepress/biennal.mjs`: **Única font de veritat de la planificació biennal** (`BLOC_CURS_DEFECTE`, `SDA_BLOCS`, `SDA_NAV_ITEMS` i `BIENNAL_MAP_ITEMS`). Canviant `'A'`/`'B'` en aquest fitxer s'actualitzen automàticament menú, quickbar, portada, mapa mirall i `/recursos/`.
  - `.vitepress/config.mjs`: Menú superior amb **Cicle Superior agrupat dinàmicament en Bloc Biennal A i Bloc Biennal B** des de `biennal.mjs`, sidebars per a `/recursos/` i les 5 SdA, cercador local i `srcExclude` (`_privada/**`, `README.md`, `PROJECT_STATUS.md`, `docs/**`).
  - `.vitepress/theme/index.js` i `.vitepress/theme/custom.css`: Tematització dinàmica per esport (`.theme-korfbal`, `.theme-atletisme`, `.theme-acrosport`, `.theme-salut`, `.theme-colpbol`), barra ràpida de sessions (`.sda-quickbar`) amb etiqueta de bloc biennal, pissarres tàctiques (`.court-grid`), targetes `.resource-card`, badges biennals i peu legal (`© David Cordones · 2026`, GNU AGPL v3 + CC BY-SA 4.0).
  - `index.md`: Portada amb graella Bento, **triple filtre combinable en viu amb filtre biennal unificat d'1 sol clic** (`Tots dos blocs` / `Curs Bloc A` / `Curs Bloc B`, persistent en `localStorage`), **mode visual `⚙️ Moure SdA de bloc (A ⇄ B)`** i Mapa Biennal Mirall.
  - **Bloc Biennal A (Curs 1)**: `korfbal/` (SdA 1 · 8 s.), `atletisme/` (SdA 2 · 10 s.), `acrosport/` (SdA 3 · 8 s.), `salut/` (SdA 4 · 6 s.). *(Pendent per completar Bloc A: Bàdminton · 8 s.)*
  - **Bloc Biennal B (Curs 2)**: `colpbol/` (SdA 5 · 8 s. + Pla B interior sostre baix). *(Pendents per completar Bloc B, totes a CS: Malabars, Expressió Corporal, Mini-Handbol 4x4 i Esquema Corporal/Espai-Temps reorientada a CS).*
  - `recursos/index.md`: Hub `/recursos/` amb doble filtre en viu que cataloga **48 recursos** en 4 seccions (`#web-apps`, `#imprimibles`, `#idoceo`, `#guies`).
  - `_privada/` (ignorada per Git): `Curriculum_EF/` (5 PDFs oficials), `Fonts_SdA_Integrades/`, `SdA_Antigues/` (materials pendents d'adaptar) i `Historic/`.

## 2. Estat Actual i Punt de Control (Darrera sessió: 2026-12-28)
- **Estat general**: Operatiu i desplegat en producció a GitHub Pages (`https://elcordones.github.io/portal-ef/`) amb **5 Situacions d'Aprenentatge (40 sessions)**, **48 recursos** i sistema interactiu unificat de **Planificació Biennal (Bloc A / Bloc B)** centralitzat a `.vitepress/biennal.mjs`.
- **Funcionalitats completades**:
  - [x] **SdA 1 (Korfbal)**, **SdA 2 (Atletisme)**, **SdA 3 (Acrosport)** i **SdA 4 (Salut i Energia / QFB)** integrades i publicades (Bloc Biennal A).
  - [x] **Suport PWA/iOS**, optimització `srcExclude`, Hub `/recursos/` i neteja del repositori cap a `_privada/` (`2026-12-16` i `2026-12-24`).
  - [x] **Arquitectura Biennal Unificada i Configuració Central (`.vitepress/biennal.mjs`, `2026-12-28`)**: Organitzat Cicle Superior en **Bloc Biennal A** i **Bloc Biennal B** des d'una única font de veritat (`.vitepress/biennal.mjs`), amb filtre d'1 clic a `index.md` (`Tots dos blocs` / `Curs Bloc A` / `Curs Bloc B`, persistent en `localStorage`), mode visual `⚙️ Moure SdA de bloc (A ⇄ B)` i desplegament verificat a GitHub Pages.
  - [x] **SdA 5: Colpbol Coeducatiu — L'Esport d'1 Sol Toc! (`colpbol/`, Bloc Biennal B, `2026-12-28`)**: Creades les 5 pàgines troncals (`index.md`, `programacio.md`, `dua-metodologia.md` amb Pla B d'interior de sostre baix «Mans Baixes», `materials.md`, `avaluacio.md`), les 8 sessions minut a minut (`sessio-01.md` a `sessio-08.md`), la infografia optimitzada (`public/recursos/colpbol/img/infografia-colpbol.png`), les 4 eines HTML (`Diana_Autoavaluacio_Colpbol.html`, `Pissarra_Estrategia_Rols_Colpbol.html`, `Acta_Torneig_Colpbol.html`, `Guia_Docent_SdA_Colpbol_CS.html`) i el paquet complet iDoceo (`Avaluacio_iDoceo_SdA_Colpbol.xlsx` + 3 `.csv`). Integrat al Hub `/recursos/` (48 recursos) i sincronitzat `README.md`.
- **Punt exacte on ens hem quedat**:
  - Sistema de Blocs Biennals d'1 clic (`.vitepress/biennal.mjs` + mode visual `⚙️ Moure SdA (A ⇄ B)`) i **SdA 5 (Colpbol Coeducatiu)** completament integrats, verificats visualment i publicats a GitHub Pages (`origin/main`, commits `b69a105` i `2b1b9a0`, workflows `52319230142` i `52320772065` en verd).
  - Portal operatiu amb **5 SdA (40 sessions)** i **48 recursos** al hub `/recursos/`. Llest per reprendre a la propera sessió amb la **SdA 6: Malabars en Acció i Circ Sostenible** (`_privada/SdA_Antigues/MALABARS/`).
- **Decisions tècniques i incidències conegudes**:
  - Per moure qualsevol SdA de bloc permanentment a tot el portal (menú, quickbar, portada, mapa mirall i `/recursos/`), només cal canviar `'A'`/`'B'` a `.vitepress/biennal.mjs` (o usar `BLOC_CURS_DEFECTE` per obrir la web pública filtrada en un bloc); al navegador també es pot provar a l'instant amb `⚙️ Moure SdA de bloc (A ⇄ B)` (`localStorage` protegit amb `onMounted` per a SSR).
  - `UD ESQUEMA CORPORAL, ESPAI I TEMPS.docx` s'ha acordat reorientar-la a **Cicle Superior (6 sessions · Bloc B)** elevant la complexitat motriu i perceptiva.

## 3. Full de Ruta d'Implementació (Roadmap / Propers Passos)
- **Tasques immediates per a les properes sessions (5 SdA pendents de `_privada/SdA_Antigues/`)**:
  - [ ] **Integrar SdA 6: Malabars en Acció i Circ Sostenible** (`_privada/SdA_Antigues/MALABARS/` · CS · Bloc B · 8 sessions amb autoconstrucció ODS 12 i espectacle final).
  - [ ] **Integrar SdA 7: El Cos Parla — Teatre de Gestos** (`_privada/SdA_Antigues/EXPRESSIÓ CORPORAL/` · CS · Bloc B · 8 sessions + 6 Targetes de Conflicte + Diana Expressió).
  - [ ] **Integrar SdA 8: Bàdminton Cooperatiu** (`_privada/SdA_Antigues/UD BÀDMINTON.docx` · CS · **Bloc A** · condensar a 8 sessions sense files — completa el Bloc Biennal A!).
  - [ ] **Integrar SdA 9: Mini-Handbol Inclusiu 4x4** (`_privada/SdA_Antigues/UD HANDBOL.docx` · CS · Bloc B · redissenyar 8 sessions sense eliminacions + Zona Tècnica).
  - [ ] **Integrar SdA 10: Esquema Corporal, Espai-Temps i Cohesió CS** (`_privada/SdA_Antigues/UD ESQUEMA CORPORAL, ESPAI I TEMPS.docx` · reorientada a **CS** · Bloc B · 6 sessions).
- **Millores futures i backlog**:
  - [ ] **Buscar propostes de noves SdA de Medi Natural / Orientació** (cobrint el bloc *Interacció amb l'entorn en el temps de lleure* del currículum oficial per afegir una parella mirall A/B com *Orientació* ↔ *Ultimate Frisbee / Jocs del Món*).
  - [ ] Ampliar el catàleg a noves etapes (CI, CM, ESO) i actualitzar captures de pantalla de `docs/screenshots/`.
  - [ ] Afegir les Targetes Plastificables d'Estació bilingües i el Pla B d'Intempèrie per a la SdA d'Atletisme.
  - [ ] Incorporar la Fitxa de Programació Oficial del Departament d'Educació amb descriptors operatius del Perfil Competencial de Sortida.
