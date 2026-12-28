# ARQUITECTURA I GUIA D'ÚS I DESPLEGAMENT DEL PORTAL WEB D'EDUCACIÓ FÍSICA

<span class="pe-badge pe-badge-time">VitePress 1.6 · Mobile-First</span>
<span class="pe-badge pe-badge-team">GitHub Pages + GitHub Actions</span>
<span class="pe-badge pe-badge-dua">40 Sessions Desenvolupades (5 SdA · Blocs Biennals A i B)</span>
<span class="pe-badge pe-badge-curric">Decret 175/2022 · iDoceo Ready</span>

---

## 1. Visió i Avantatges del Portal

Aquest portal transforma la documentació de les Situacions d'Aprenentatge (SdA) d'Educació Física en una **aplicació web docent moderna, ultraràpida i 100% responsiva** (*Mobile-First*), concebuda per ser consultada a peu de pista des d'un **iPhone**, tauleta o Chromebook:

1. **Consulta immediata a pista:** Cronogrames minut a minut, targetes tàctiques adaptatives (`.court-grid`), taules biomecàniques i matrius de rotació olímpica sense temps morts.
2. **Cercador instantani offline:** Permet cercar qualsevol criteri d'avaluació, consigna docent, mesura DUA (TEA, TDAH, nouvinguts) o activitat en mil·lisegons.
3. **Recursos interactius i imprimibles integrats:** Totes les aplicacions web (com la *Diana d'Autoavaluació amb Radar SVG per a Chromebooks* o el *Simulador de Qualificacions*), les làmines A4 (Cartes Tàctiques TCG, Passaport Atlètic, Fitxes de Coavaluació) i els paquets d'importació per a **iDoceo (`.xlsx` i `.csv`)** estan allotjats a `/public/recursos/` i accessibles amb un sol clic.
4. **Detecció automàtica de ruta per a GitHub Pages:** L'arxiu `.vitepress/config.mjs` detecta automàticament la variable `GITHUB_REPOSITORY` a GitHub Actions per configurar la ruta `base` (`/nom-del-repo/`) sense trencar mai el funcionament local (`/`).

---

## 2. Mapa Complet d'Arquitectura del Projecte

```txt
Portal EF/
│
├── .github/workflows/
│   └── deploy.yml                    (Workflow oficial d'autoconstrucció i publicació a GitHub Pages)
│
├── .vitepress/
│   ├── config.mjs                    (Configuració, menús desplegables, cercador català i base dinàmica)
│   └── theme/
│       ├── index.js                  (Layout amb peu de pàgina legal CC BY-SA 4.0 / AGPL v3 i $withBase)
│       └── custom.css                (Sistema de disseny: .court-grid, .pe-badge, .resource-grid, mode fosc)
│
├── public/recursos/                  (Actius estàtics, Web Apps, imprimibles A4 i paquets iDoceo)
│   ├── korfbal/                      (Guia Docs, 8 Cartes TCG, Àlbum, Rols, Coavaluació i iDoceo XLSX/CSV)
│   └── atletisme/                    (Web App Diana Chromebooks, Passaport, Relleus FR, Simulador i iDoceo)
│
├── recursos/
│   └── index.md                      (Centre de Recursos /recursos/ amb doble filtre en viu per SdA i tipus)
│
├── korfbal/                          (🏀 SdA 1: Korfbal Coeducatiu: Tothom Suma! — 8 Sessions)
│   ├── index.md                      (Visió global, pilars coeducatius i recursos directes)
│   ├── programacio.md                (4 CE, 7 Criteris ponderats Decret 175/2022 i mapa setmanal)
│   ├── dua-metodologia.md            (TEA, TDAH, grup 5è/6è i seguretat a 360°)
│   ├── materials.md                  (Baralla de 8 Cartes Tàctiques TCG i 5 rols actius)
│   ├── avaluacio.md                  (Triangulació 60/20/20, Rúbrica dels 7 criteris i descàrrega iDoceo)
│   └── sessions/
│       └── sessio-01.md a sessio-08.md (8 sessions completes minut a minut amb els 8 components)
│
├── atletisme/                        (🏃 SdA 2: Míting d'Atletisme Cooperatiu — 10 Sessions)
│   ├── index.md                      (Visió global, espais i accés a Web Apps)
│   ├── programacio.md                (4 CE, 7 Criteris ponderats Decret 175/2022 i mapa de 5 setmanes)
│   ├── dua-metodologia.md            (TEA, TDAH, nouvinguts francòfons, 5è/6è i protocols de seguretat)
│   ├── materials.md                  (Passaport Atlètic, Tancament 5è-6è i Web App Diana Chromebooks)
│   ├── avaluacio.md                  (Triangulació 60/20/10/10, Rúbrica, fórmula Sheets i paquet iDoceo)
│   └── sessions/
│       └── sessio-01.md a sessio-10.md (10 sessions completes minut a minut amb els 8 components)
│
├── index.md                          (Portada del Portal amb catàleg i accés directe a eines)
├── desplegar-github.ps1              (Script automatitzat en PowerShell per pujar a GitHub)
├── ARQUITECTURA_I_GUIA_PORTAL_WEB.md (Aquesta guia operativa i de desplegament)
├── DOCUMENTACIO_PROJECTE.md          (Quadern de bitàcola i estat del projecte)
├── .gitignore                        (Exclusió de node_modules, dist i cache)
└── package.json                      (Scripts: docs:dev, docs:build, docs:preview)
```

---

## 3. Estat i Flux de Publicació a GitHub Pages

El projecte ja està vinculat al repositori oficial **[github.com/elCordones/portal-ef](https://github.com/elCordones/portal-ef)** (branca `main`) i publicat en producció a **[https://elcordones.github.io/portal-ef/](https://elcordones.github.io/portal-ef/)** mitjançant el workflow `.github/workflows/deploy.yml`.

### Com publicar noves actualitzacions (1 sol pas)
Obre una terminal PowerShell a la carpeta `C:\Users\dcordone\Desktop\AGY\Portal EF` i executa l'script inclòs:

```powershell
.\desplegar-github.ps1 -MissatgeCommit "Descripció dels canvis"
```

*(O bé executa directament les comandes estàndard de Git)*:
```powershell
git add -A
git commit -m "Descripció dels canvis"
git push origin main
```

En menys de 45 segons, l'acció **Desplegar Portal EF a GitHub Pages** compilarà el portal i actualitzarà automàticament:
👉 `https://elcordones.github.io/portal-ef/`

::: tip Actualitzacions futures automàtiques
Cada vegada que afegeixis una nova SdA o modifiquis una sessió i executis `.\desplegar-github.ps1`, la web pública s'actualitzarà automàticament sense fer cap altre pas manual.
:::

---

## 4. Comandes d'Ús en Entorn Local i des de l'iPhone (Wi-Fi)

* **Servidor de desenvolupament en viu (ordinador):**
  ```powershell
  npm run docs:dev
  ```
* **Servidor accessible des de l'iPhone / iPad a la mateixa xarxa Wi-Fi:**
  ```powershell
  npx vitepress dev --host 0.0.0.0
  ```
* **Compilació i verificació de producció:**
  ```powershell
  npm run docs:build
  npm run docs:preview
  ```

---

## 5. Com Incorporar una Nova Situació d'Aprenentatge al Portal (Arquitectura Escalable v2.1)

El portal està dissenyat amb una arquitectura escalable capaç d'allotjar **10, 15 o 20 Situacions d'Aprenentatge** sense saturar la barra superior de navegació:

1. **Crear la carpeta de la nova SdA** (ex: `acrosport/`) amb l'estructura modular: `index.md`, `programacio.md`, `dua-metodologia.md`, `materials.md`, `avaluacio.md` i `sessions/sessio-01.md`...
2. **Desar els imprimibles, Web Apps i quaderns d'iDoceo** a `public/recursos/acrosport/` i registrar-los a `recursos/index.md` dins el filtre corresponent.
3. **Registrar l'SdA als desplegables i sidebar de `.vitepress/config.mjs`**:
   * Dins de `themeConfig.nav`, afegir l'entrada sota el grup del seu cicle educatiu dins del desplegable **`📚 Situacions d'Aprenentatge`** (mantenint **`🛠️ Web Apps i Recursos`** com a accés directe a les seccions del Hub `/recursos/`).
   * Dins de `themeConfig.sidebar`, afegir l'arbre lateral per a `/acrosport/` i l'accés directe dins la secció de `'/recursos/'`.
4. **Activar la barra píndola superior (`.sda-quickbar`) a `.vitepress/theme/index.js`**:
   * Afegir la detecció de la nova ruta a `currentSda` i `renderQuickBar` perquè totes les pàgines de la nova SdA mostrin automàticament les píndoles d'accés ràpid (`S1`, `S2`...).
5. **Registrar el bloc biennal a `.vitepress/biennal.mjs` i afegir la targeta al Bento Grid de `index.md`**:
   * Assignar la nova SdA a `'A'` o `'B'` dins `SDA_BLOCS` (i afegir-la a `SDA_NAV_ITEMS` i `BIENNAL_MAP_ITEMS`) dins de `.vitepress/biennal.mjs`: automàticament s'actualitzen el menú desplegable, la barra ràpida de sessions, el Centre de Recursos i el Mapa Biennal. Per canviar qualsevol SdA de bloc en el futur, només cal editar `'A'` o `'B'` en aquest únic fitxer!
   * Incorporar la targeta `<article v-show="matchesSda('<id>', '<cicle>', '<familia>')" class="bento-card ...">` a `index.md` i afegir-la a `catalogSdas`.
6. **Executar `.\desplegar-github.ps1`** per compilar, validar enllaços i publicar a GitHub Pages.

---

## 6. Gestió de Versions i Còpia de Seguretat (`v1.0-original`)

El repositori disposa d'un punt de control i còpia de seguretat de la primera versió d'estil documental a GitHub:
* **Branca de seguretat:** `backup-v1-original`
* **Etiqueta (Tag) fixa:** `v1.0-original`
* **Comanda de restauració (si mai calgués tornar al disseny v1.0):**
  ```powershell
  git reset --hard v1.0-original
  git push -f origin main
  ```
