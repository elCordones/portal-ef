# 🛠️ Centre de Web Apps, Imprimibles i Recursos d'EF

<script setup>
import { ref, computed } from 'vue';
import { SDA_BLOCS } from '../.vitepress/biennal.mjs';

const activeSda = ref('all');
const activeType = ref('all');

const sdaFilters = [
  { id: 'all', label: 'Totes les SdA' },
  { id: 'korfbal', label: `🏀 Korfbal (Bloc ${SDA_BLOCS.korfbal})` },
  { id: 'atletisme', label: `🏃 Atletisme (Bloc ${SDA_BLOCS.atletisme})` },
  { id: 'acrosport', label: `🤸 Acrosport (Bloc ${SDA_BLOCS.acrosport})` },
  { id: 'salut', label: `❤️ Salut i QFB (Bloc ${SDA_BLOCS.salut})` },
  { id: 'colpbol', label: `🏐 Colpbol (Bloc ${SDA_BLOCS.colpbol})` }
];

const typeFilters = [
  { id: 'all', label: 'Tots els tipus' },
  { id: 'webapp', label: '💻 Web Apps i Simuladors' },
  { id: 'imprimible', label: '🖨️ Imprimibles A4' },
  { id: 'idoceo', label: '📊 Paquets iDoceo' },
  { id: 'guia', label: '📋 Guies Google Docs' },
  { id: 'script', label: '⚙️ Apps Script' }
];

const items = [
  // Web Apps i Simuladors (4)
  { sda: 'atletisme', type: 'webapp' },
  { sda: 'atletisme', type: 'webapp' },
  { sda: 'korfbal', type: 'webapp' },
  { sda: 'korfbal', type: 'webapp' },
  // Imprimibles DIN-A4 i Gamificació (9)
  { sda: 'korfbal', type: 'imprimible' },
  { sda: 'korfbal', type: 'imprimible' },
  { sda: 'korfbal', type: 'imprimible' },
  { sda: 'korfbal', type: 'imprimible' },
  { sda: 'korfbal', type: 'imprimible' },
  { sda: 'atletisme', type: 'imprimible' },
  { sda: 'atletisme', type: 'imprimible' },
  { sda: 'atletisme', type: 'imprimible' },
  { sda: 'atletisme', type: 'imprimible' },
  // Paquets iDoceo (8)
  { sda: 'korfbal', type: 'idoceo' },
  { sda: 'korfbal', type: 'idoceo' },
  { sda: 'korfbal', type: 'idoceo' },
  { sda: 'korfbal', type: 'idoceo' },
  { sda: 'atletisme', type: 'idoceo' },
  { sda: 'atletisme', type: 'idoceo' },
  { sda: 'atletisme', type: 'idoceo' },
  { sda: 'atletisme', type: 'idoceo' },
  // Guies Google Docs (5)
  { sda: 'korfbal', type: 'guia' },
  { sda: 'korfbal', type: 'guia' },
  { sda: 'atletisme', type: 'guia' },
  { sda: 'atletisme', type: 'guia' },
  { sda: 'atletisme', type: 'guia' },
  // Apps Script (1)
  { sda: 'atletisme', type: 'script' },
  // Acrosport (7)
  { sda: 'acrosport', type: 'webapp' },
  { sda: 'acrosport', type: 'imprimible' },
  { sda: 'acrosport', type: 'imprimible' },
  { sda: 'acrosport', type: 'idoceo' },
  { sda: 'acrosport', type: 'idoceo' },
  { sda: 'acrosport', type: 'idoceo' },
  { sda: 'acrosport', type: 'guia' },
  // Salut i Energia (6)
  { sda: 'salut', type: 'webapp' },
  { sda: 'salut', type: 'imprimible' },
  { sda: 'salut', type: 'idoceo' },
  { sda: 'salut', type: 'idoceo' },
  { sda: 'salut', type: 'idoceo' },
  { sda: 'salut', type: 'guia' },
  // Colpbol Coeducatiu (8)
  { sda: 'colpbol', type: 'webapp' },
  { sda: 'colpbol', type: 'imprimible' },
  { sda: 'colpbol', type: 'imprimible' },
  { sda: 'colpbol', type: 'idoceo' },
  { sda: 'colpbol', type: 'idoceo' },
  { sda: 'colpbol', type: 'idoceo' },
  { sda: 'colpbol', type: 'idoceo' },
  { sda: 'colpbol', type: 'guia' }
];

const matches = (sda, types) => {
  const sMatch = activeSda.value === 'all' || activeSda.value === sda;
  const tMatch = activeType.value === 'all' || types.includes(activeType.value);
  return sMatch && tMatch;
};

const showWebApps = computed(() =>
  matches('atletisme', ['webapp']) ||
  matches('korfbal', ['webapp']) ||
  matches('acrosport', ['webapp']) ||
  matches('salut', ['webapp']) ||
  matches('colpbol', ['webapp'])
);

const showImprimibles = computed(() =>
  matches('korfbal', ['imprimible']) ||
  matches('atletisme', ['imprimible']) ||
  matches('acrosport', ['imprimible']) ||
  matches('salut', ['imprimible']) ||
  matches('colpbol', ['imprimible'])
);

const showIdoceo = computed(() =>
  matches('korfbal', ['idoceo']) ||
  matches('atletisme', ['idoceo']) ||
  matches('acrosport', ['idoceo']) ||
  matches('salut', ['idoceo']) ||
  matches('colpbol', ['idoceo'])
);

const showGuies = computed(() =>
  matches('korfbal', ['guia']) ||
  matches('atletisme', ['guia', 'script']) ||
  matches('acrosport', ['guia']) ||
  matches('salut', ['guia']) ||
  matches('colpbol', ['guia'])
);

const visibleCount = computed(() =>
  items.filter((it) => matches(it.sda, [it.type])).length
);

const hasActiveFilters = computed(() => activeSda.value !== 'all' || activeType.value !== 'all');

const resetFilters = () => {
  activeSda.value = 'all';
  activeType.value = 'all';
};
</script>

Espai unificat amb totes les **aplicacions web interactives per a Chromebooks i PDI**, les **làmines imprimibles DIN-A4 i materials de gamificació**, els **paquets complets d'importació per a iDoceo (`.xlsx` i `.csv`)**, les **guies preparades per a Google Docs** i les **automatitzacions amb Google Apps Script** de totes les Situacions d'Aprenentatge d'Educació Física.

<div class="catalog-filter-panel" role="region" aria-label="Filtres del Centre de Recursos d'EF">
  <div class="filter-row">
    <span class="filter-group-label">🏅 Situació (SdA):</span>
    <div class="filter-chips">
      <button
        v-for="item in sdaFilters"
        :key="item.id"
        type="button"
        class="filter-chip"
        :class="{ active: activeSda === item.id }"
        @click="activeSda = item.id"
      >
        {{ item.label }}
      </button>
    </div>
  </div>
  <div class="filter-row">
    <span class="filter-group-label">🛠️ Tipus de recurs:</span>
    <div class="filter-chips">
      <button
        v-for="item in typeFilters"
        :key="item.id"
        type="button"
        class="filter-chip"
        :class="{ active: activeType === item.id }"
        @click="activeType = item.id"
      >
        {{ item.label }}
      </button>
    </div>
  </div>
  <div class="filter-status-bar">
    <span class="filter-count">
      Mostrant <strong>{{ visibleCount }}</strong> {{ visibleCount === 1 ? 'recurs' : 'recursos' }}
    </span>
    <button v-if="hasActiveFilters" type="button" class="filter-reset-btn" @click="resetFilters">
      ↺ Restablir filtres
    </button>
  </div>
</div>

<div v-if="visibleCount === 0" class="bento-card bento-empty-state" style="margin-bottom: 1.5rem;">
  <div class="empty-state-icon">🧰</div>
  <h4>No hi ha recursos per a aquesta combinació de filtres</h4>
  <p>Pots restablir els filtres per veure totes les Web Apps, làmines DIN-A4, paquets iDoceo, guies per a Google Docs i scripts disponibles.</p>
  <button type="button" class="bento-btn bento-btn-ghost" @click="resetFilters">
    ↺ Mostrar tots els recursos ({{ items.length }})
  </button>
</div>

<section v-show="showWebApps">

## 💻 Web Apps Interactives, Simuladors i PDI {#web-apps}

<div class="resource-grid">
  <a v-show="matches('atletisme', ['webapp'])" class="resource-card" :href="$withBase('/recursos/atletisme/Diana_Autoavaluacio_Chromebooks.html')" target="_blank" rel="noopener">
    <span class="resource-icon">🎯</span>
    <div>
      <strong>Web App: Diana d'Autoavaluació (Chromebooks) · Atletisme</strong>
      <small>Aplicació interactiva amb gràfic radar SVG dinàmic en 4 eixos i exportació a PDF (Sessió 10)</small>
    </div>
  </a>
  <a v-show="matches('atletisme', ['webapp'])" class="resource-card" :href="$withBase('/recursos/atletisme/Rubrica_Avaluacio_SdA_Atletisme.html')" target="_blank" rel="noopener">
    <span class="resource-icon">🧮</span>
    <div>
      <strong>Simulador de Qualificacions i Rúbrica · Atletisme</strong>
      <small>Calculadora interactiva dels 7 criteris ponderats (Decret 175/2022) i conversió AE/AN/AS/NA</small>
    </div>
  </a>
  <a v-show="matches('korfbal', ['webapp'])" class="resource-card" :href="$withBase('/recursos/korfbal/Infografia_Presentacio_Korfbal_Alumnat.html')" target="_blank" rel="noopener">
    <span class="resource-icon">🎨</span>
    <div>
      <strong>Infografia Interactiva del Korfbal (PDI i A4)</strong>
      <small>Presentació visual de les normes d'or, les 2 zones i la regla del Defensat per projectar o imprimir</small>
    </div>
  </a>
  <a v-show="matches('korfbal', ['webapp'])" class="resource-card" :href="$withBase('/recursos/korfbal/Rubrica_Avaluacio_SdA_Korfbal.html')" target="_blank" rel="noopener">
    <span class="resource-icon">⚖️</span>
    <div>
      <strong>Rúbrica Oficial Competencial · Korfbal (PDI i A4)</strong>
      <small>Els 7 criteris ponderats amb descriptors graduats (Nivells 1–4) i còpia ràpida per a la carpeta de camp</small>
    </div>
  </a>
  <a v-show="matches('acrosport', ['webapp'])" class="resource-card" :href="$withBase('/recursos/acrosport/Diana_Autoavaluacio_Acrosport.html')" target="_blank" rel="noopener">
    <span class="resource-icon">🎯</span>
    <div>
      <strong>Web App: Diana d'Autoavaluació · Acrosport (Chromebooks)</strong>
      <small>Radar interactiu de 4 radis (CE1–CE4, escala 1–4) amb impressió en PDF per a la Sessió 8</small>
    </div>
  </a>
  <a v-show="matches('salut', ['webapp'])" class="resource-card" :href="$withBase('/recursos/salut/Diari_Borg_Pulsacions_Salut.html')" target="_blank" rel="noopener">
    <span class="resource-icon">❤️</span>
    <div>
      <strong>Web App: Diari de Borg i Pulsacions · Salut (Chromebooks)</strong>
      <small>Calculadora automàtica de ppm (15" × 4), Escala de Borg 1–10 i Diana Final</small>
    </div>
  </a>
  <a v-show="matches('colpbol', ['webapp'])" class="resource-card" :href="$withBase('/recursos/colpbol/Diana_Autoavaluacio_Colpbol.html')" target="_blank" rel="noopener">
    <span class="resource-icon">🏐</span>
    <div>
      <strong>Web App: Diana d'Autoavaluació · Colpbol (Chromebooks)</strong>
      <small>Gràfic radar SVG dinàmic en 4 radis (CE1–CE4), mitjana AE/AN/AS/NA i PDF (S8)</small>
    </div>
  </a>
</div>

</section>

<section v-show="showImprimibles">

## 🖨️ Imprimibles DIN-A4, Gamificació i Fitxes d'Alumnat {#imprimibles}

<div class="resource-grid">
  <a v-show="matches('korfbal', ['imprimible'])" class="resource-card" :href="$withBase('/recursos/korfbal/Cartes_Tactiques_Korfbal_Imprimibles.html')" target="_blank" rel="noopener">
    <span class="resource-icon">🃏</span>
    <div>
      <strong>Baralla de 8 Cartes Tàctiques (TCG Korfbal)</strong>
      <small>Làmina DIN-A4 col·leccionable en graella 4×2 amb línies de tall (✂️) i poders de torneig</small>
    </div>
  </a>
  <a v-show="matches('korfbal', ['imprimible'])" class="resource-card" :href="$withBase('/recursos/korfbal/Album_Cartes_Tactiques_Korfbal.html')" target="_blank" rel="noopener">
    <span class="resource-icon">📔</span>
    <div>
      <strong>Àlbum d'Equip de Cartes Tàctiques · Korfbal</strong>
      <small>Caselles de col·lecció S1–S8, pacte coeducatiu i diana final d'equip en format DIN-A4</small>
    </div>
  </a>
  <a v-show="matches('korfbal', ['imprimible'])" class="resource-card" :href="$withBase('/recursos/korfbal/Targetes_Rol_Korfbal.html')" target="_blank" rel="noopener">
    <span class="resource-icon">🏷️</span>
    <div>
      <strong>Targetes Plastificables de Rols Actius · Korfbal</strong>
      <small>Els 5 rols de la Zona Tècnica i del Cos Arbitral amb iconografia clara per retallar</small>
    </div>
  </a>
  <a v-show="matches('korfbal', ['imprimible'])" class="resource-card" :href="$withBase('/recursos/korfbal/Coavaluacio_Korfbal_Alumnat.html')" target="_blank" rel="noopener">
    <span class="resource-icon">📝</span>
    <div>
      <strong>Fitxa de Coavaluació entre Iguals · Korfbal (S5)</strong>
      <small>2 còpies per full DIN-A4 amb pictogrames per avaluar el Poste i l'entrada Doorloopbal</small>
    </div>
  </a>
  <a v-show="matches('korfbal', ['imprimible'])" class="resource-card" :href="$withBase('/recursos/korfbal/Acta_Torneig_Taula_Control_Korfbal.html')" target="_blank" rel="noopener">
    <span class="resource-icon">📋</span>
    <div>
      <strong>Acta del Torneig, Quadre de Rondes i Taula de Control · Korfbal</strong>
      <small>Pack de 3 fulls DIN-A4 (Taula Central + Camp 1 + Camp 2) amb enfrontaments R1–R5, Cartes TCG i marcador ètic</small>
    </div>
  </a>
  <a v-show="matches('atletisme', ['imprimible'])" class="resource-card" :href="$withBase('/recursos/atletisme/Passaport_Athletic_Alumnat.html')" target="_blank" rel="noopener">
    <span class="resource-icon">🛂</span>
    <div>
      <strong>Passaport Atlètic Cooperatiu d'Equip · Atletisme</strong>
      <small>Document DIN-A4 de seguiment dels 5 reptes cooperatius de l'equip mixt 5è–6è (S1–S10)</small>
    </div>
  </a>
  <a v-show="matches('atletisme', ['imprimible'])" class="resource-card" :href="$withBase('/recursos/atletisme/Tancament_Passaport_Sessio_10.html')" target="_blank" rel="noopener">
    <span class="resource-icon">🤝</span>
    <div>
      <strong>Full de Tancament Interedats 5è–6è · Atletisme (S10)</strong>
      <small>Les 4 preguntes de síntesi, pacte de joc net i signatures solemnes de l'equip</small>
    </div>
  </a>
  <a v-show="matches('atletisme', ['imprimible'])" class="resource-card" :href="$withBase('/recursos/atletisme/Coavaluacio_Relleus_Alumnat.html')" target="_blank" rel="noopener">
    <span class="resource-icon">🇫🇷</span>
    <div>
      <strong>Fitxa Bilingüe Coavaluació Relleus · Atletisme (S3)</strong>
      <small>Català / Francès (DUA acollida) amb pictogrames de la mà en «V» · 2 còpies per A4</small>
    </div>
  </a>
  <a v-show="matches('atletisme', ['imprimible'])" class="resource-card" :href="$withBase('/recursos/atletisme/Diana_Autoavaluacio_Paper.html')" target="_blank" rel="noopener">
    <span class="resource-icon">🖍️</span>
    <div>
      <strong>Diana d'Autoavaluació en Paper · Atletisme (Pla B A4)</strong>
      <small>Diana concèntrica imprimible per acolorir a mà amb descriptors visuals 1–4</small>
    </div>
  </a>
  <a v-show="matches('acrosport', ['imprimible'])" class="resource-card" :href="$withBase('/recursos/acrosport/Fitxes_Figures_Acrosport_CS.html')" target="_blank" rel="noopener">
    <span class="resource-icon">🤸</span>
    <div>
      <strong>Làmines de Figures Progressives · Acrosport (6 DIN-A4)</strong>
      <small>Contracte de seguretat (zones verdes/vermelles) i repertori visual de parelles a grups de 6–7</small>
    </div>
  </a>
  <a v-show="matches('acrosport', ['imprimible'])" class="resource-card" :href="$withBase('/recursos/acrosport/Full_Ruta_Coreografia_Acrosport.html')" target="_blank" rel="noopener">
    <span class="resource-icon">📝</span>
    <div>
      <strong>Full de Ruta Coreogràfic i Coavaluació · Acrosport (S2–S8)</strong>
      <small>Fitxa d'equip per anotar figures triades, fotos del Google Forms, enllaços i coavaluació</small>
    </div>
  </a>
  <a v-show="matches('salut', ['imprimible'])" class="resource-card" :href="$withBase('/recursos/salut/Targetes_Reptes_Salut_QFB.html')" target="_blank" rel="noopener">
    <span class="resource-icon">⚡</span>
    <div>
      <strong>Targetes d'Estació: 4 Reptes QFB+Salut (4 DIN-A4)</strong>
      <small>Resistència, Velocitat, Força Segura i Mobilitat sense eliminacions</small>
    </div>
  </a>
  <a v-show="matches('colpbol', ['imprimible'])" class="resource-card" :href="$withBase('/recursos/colpbol/Pissarra_Estrategia_Rols_Colpbol.html')" target="_blank" rel="noopener">
    <span class="resource-icon">📋</span>
    <div>
      <strong>Full d'Estratègia, Coavaluació i 5 Targetes de Rols · Colpbol (2 DIN-A4)</strong>
      <small>Pissarra 1-2-1, graella Anti-Eixam i targetes plastificables de gestos arbitrals</small>
    </div>
  </a>
  <a v-show="matches('colpbol', ['imprimible'])" class="resource-card" :href="$withBase('/recursos/colpbol/Acta_Torneig_Colpbol.html')" target="_blank" rel="noopener">
    <span class="resource-icon">🏆</span>
    <div>
      <strong>Acta Oficial de la Lliga «Viu el Colpbol» (DIN-A4 · S7–S8)</strong>
      <small>Matriu de 5 rondes olímpiques, Gols Cooperatius (x3) i Marcador Ètic</small>
    </div>
  </a>
</div>

</section>

<section v-show="showIdoceo">

## 📊 Paquets d'Importació per a iDoceo (.xlsx i .csv) {#idoceo}

Cada Situació d'Aprenentatge inclou el seu paquet complet d'avaluació preparat per importar directament a **iDoceo** o obrir amb **Excel / Google Sheets** amb els 7 criteris oficials ponderats (`CE1–CE4`, `100%`).

::: tip Com importar els paquets a iDoceo
1. **Llibre de notes complet (`.xlsx`):** Obre l'Excel mestre a l'iPad/Mac per consultar la graella de 25 alumnes amb fórmules ponderades i conversió automàtica a `AE`, `AN`, `AS` i `NA`, o importa'l com a pestanya nova a iDoceo.
2. **Importació directa de columnes, criteris i rúbrica (`.csv`):** Tots els fitxers CSV estan delimitats per punt i coma (`;`) i codificats per carregar amb 1 clic a *Tipus de Nota i Rúbriques*, *Columnes* i *Criteris Curriculars* d'iDoceo.
:::

<div class="idoceo-hub-grid">
  <div v-show="matches('korfbal', ['idoceo'])" class="idoceo-hub-card">
    <div class="idoceo-hub-card-head">
      <h3>🏀 SdA 1 · Korfbal Coeducatiu</h3>
      <a class="idoceo-hub-link" :href="$withBase('/korfbal/avaluacio.html')">Obrir guia d'avaluació i rúbrica →</a>
    </div>
    <div class="resource-grid">
      <a class="resource-card" :href="$withBase('/recursos/korfbal/iDoceo/Avaluacio_iDoceo_SdA_Korfbal.xlsx')" download>
        <span class="resource-icon">📊</span>
        <div>
          <strong>Excel Mestre Unificat · Korfbal (.xlsx)</strong>
          <small>Graella de 25 alumnes amb fórmules ponderades i conversió AE/AN/AS/NA</small>
        </div>
      </a>
      <a class="resource-card" :href="$withBase('/recursos/korfbal/iDoceo/Rubrica_Global_iDoceo.csv')" download>
        <span class="resource-icon">📑</span>
        <div>
          <strong>Rúbrica Global iDoceo · Korfbal (.csv)</strong>
          <small>Delimitada per punt i coma (;) per importar a Tipus de Nota i Rúbriques</small>
        </div>
      </a>
      <a class="resource-card" :href="$withBase('/recursos/korfbal/iDoceo/Columnes_Criteris_iDoceo.csv')" download>
        <span class="resource-icon">📋</span>
        <div>
          <strong>Estructura de Columnes iDoceo · Korfbal (.csv)</strong>
          <small>Crea les 7 columnes ponderades de criteri al quadern amb un sol clic</small>
        </div>
      </a>
      <a class="resource-card" :href="$withBase('/recursos/korfbal/iDoceo/Criteris_Curriculars_iDoceo.csv')" download>
        <span class="resource-icon">🧭</span>
        <div>
          <strong>Criteris Curriculars Decret 175/2022 · Korfbal (.csv)</strong>
          <small>Codis EF.CS.1.1–4.1 vinculats a les 4 Competències Específiques i pesos</small>
        </div>
      </a>
    </div>
  </div>

  <div v-show="matches('atletisme', ['idoceo'])" class="idoceo-hub-card">
    <div class="idoceo-hub-card-head">
      <h3>🏃 SdA 2 · Atletisme Cooperatiu</h3>
      <a class="idoceo-hub-link" :href="$withBase('/atletisme/avaluacio.html')">Obrir guia d'avaluació i rúbrica →</a>
    </div>
    <div class="resource-grid">
      <a class="resource-card" :href="$withBase('/recursos/atletisme/iDoceo/Avaluacio_iDoceo_SdA_Atletisme.xlsx')" download>
        <span class="resource-icon">📊</span>
        <div>
          <strong>Excel Mestre Unificat · Atletisme (.xlsx)</strong>
          <small>4 pestanyes amb criteris, rúbrica completa i graella de 25 alumnes</small>
        </div>
      </a>
      <a class="resource-card" :href="$withBase('/recursos/atletisme/iDoceo/Rubrica_Global_iDoceo.csv')" download>
        <span class="resource-icon">📑</span>
        <div>
          <strong>Rúbrica Global iDoceo · Atletisme (.csv)</strong>
          <small>Delimitada per punt i coma (;) per importar directament a l'iPad o Mac</small>
        </div>
      </a>
      <a class="resource-card" :href="$withBase('/recursos/atletisme/iDoceo/Columnes_Criteris_iDoceo.csv')" download>
        <span class="resource-icon">📋</span>
        <div>
          <strong>Estructura de Columnes iDoceo · Atletisme (.csv)</strong>
          <small>Importa les 7 columnes ponderades (10%–20%) al quadern d'aula</small>
        </div>
      </a>
      <a class="resource-card" :href="$withBase('/recursos/atletisme/iDoceo/Criteris_Curriculars_iDoceo.csv')" download>
        <span class="resource-icon">🧭</span>
        <div>
          <strong>Criteris Curriculars Decret 175/2022 · Atletisme (.csv)</strong>
          <small>Codis EF.CS.1.1–4.1 amb descriptors oficials i percentatges</small>
        </div>
      </a>
    </div>
  </div>

  <!-- BLOC ACROSPORT -->
  <div v-show="matches('acrosport', ['idoceo'])" class="idoceo-hub-card">
    <div class="idoceo-hub-header">
      <span class="idoceo-hub-badge">🤸 SdA 3 · Acrosport Cooperatiu (8 Sessions)</span>
      <h3>Paquet Complet iDoceo · Acrosport</h3>
    </div>
    <div class="resource-grid">
      <a class="resource-card" :href="$withBase('/recursos/acrosport/iDoceo/Avaluacio_iDoceo_SdA_Acrosport.xlsx')" download>
        <span class="resource-icon">📊</span>
        <div>
          <strong>Quadern Excel Mestre · Acrosport (.xlsx)</strong>
          <small>25 alumnes, 7 criteris ponderats i fórmula automàtica AE/AN/AS/NA</small>
        </div>
      </a>
      <a class="resource-card" :href="$withBase('/recursos/acrosport/iDoceo/Rubrica_Global_iDoceo.csv')" download>
        <span class="resource-icon">📥</span>
        <div>
          <strong>Rúbrica Global iDoceo · Acrosport (.csv)</strong>
          <small>Importació directa dels 7 criteris i 4 nivells competencials</small>
        </div>
      </a>
      <a class="resource-card" :href="$withBase('/recursos/acrosport/iDoceo/Columnes_Criteris_iDoceo.csv')" download>
        <span class="resource-icon">📑</span>
        <div>
          <strong>Columnes i Pesos iDoceo · Acrosport (.csv)</strong>
          <small>Plantilla de columnes ponderades (10%–20%) i blocs 60/20/20</small>
        </div>
      </a>
    </div>
  </div>

  <!-- BLOC SALUT -->
  <div v-show="matches('salut', ['idoceo'])" class="idoceo-hub-card">
    <div class="idoceo-hub-header">
      <span class="idoceo-hub-badge">❤️ SdA 4 · Salut i Energia (6 Sessions)</span>
      <h3>Paquet Complet iDoceo · Salut i QFB</h3>
    </div>
    <div class="resource-grid">
      <a class="resource-card" :href="$withBase('/recursos/salut/iDoceo/Avaluacio_iDoceo_SdA_Salut.xlsx')" download>
        <span class="resource-icon">📊</span>
        <div>
          <strong>Quadern Excel Mestre · Salut (.xlsx)</strong>
          <small>25 alumnes, 7 criteris ponderats i fórmula automàtica AE/AN/AS/NA</small>
        </div>
      </a>
      <a class="resource-card" :href="$withBase('/recursos/salut/iDoceo/Rubrica_Global_iDoceo.csv')" download>
        <span class="resource-icon">📥</span>
        <div>
          <strong>Rúbrica Global iDoceo · Salut (.csv)</strong>
          <small>Importació directa dels 7 criteris i 4 nivells competencials</small>
        </div>
      </a>
      <a class="resource-card" :href="$withBase('/recursos/salut/iDoceo/Columnes_Criteris_iDoceo.csv')" download>
        <span class="resource-icon">📑</span>
        <div>
          <strong>Columnes i Pesos iDoceo · Salut (.csv)</strong>
          <small>Plantilla de columnes ponderades (10%–20%) i blocs 60/20/20</small>
        </div>
      </a>
    </div>
  </div>

  <!-- BLOC COLPBOL -->
  <div v-show="matches('colpbol', ['idoceo'])" class="idoceo-hub-card">
    <div class="idoceo-hub-card-head">
      <h3>🏐 SdA 5 · Colpbol Coeducatiu (Bloc {{ SDA_BLOCS.colpbol }})</h3>
      <a class="idoceo-hub-link" :href="$withBase('/colpbol/avaluacio.html')">Obrir guia d'avaluació i rúbrica →</a>
    </div>
    <div class="resource-grid">
      <a class="resource-card" :href="$withBase('/recursos/colpbol/iDoceo/Avaluacio_iDoceo_SdA_Colpbol.xlsx')" download>
        <span class="resource-icon">📊</span>
        <div>
          <strong>Excel Mestre Unificat · Colpbol (.xlsx)</strong>
          <small>4 pestanyes, 25 alumnes, 7 criteris ponderats i conversió AE/AN/AS/NA</small>
        </div>
      </a>
      <a class="resource-card" :href="$withBase('/recursos/colpbol/iDoceo/Rubrica_Global_iDoceo.csv')" download>
        <span class="resource-icon">📑</span>
        <div>
          <strong>Rúbrica Global iDoceo · Colpbol (.csv)</strong>
          <small>Delimitada per punt i coma (;) per importar a Tipus de Nota i Rúbriques</small>
        </div>
      </a>
      <a class="resource-card" :href="$withBase('/recursos/colpbol/iDoceo/Columnes_Criteris_iDoceo.csv')" download>
        <span class="resource-icon">📋</span>
        <div>
          <strong>Estructura de Columnes iDoceo · Colpbol (.csv)</strong>
          <small>Crea les 7 columnes ponderades (10%–20%) i blocs de triangulació</small>
        </div>
      </a>
      <a class="resource-card" :href="$withBase('/recursos/colpbol/iDoceo/Criteris_Curriculars_iDoceo.csv')" download>
        <span class="resource-icon">🧭</span>
        <div>
          <strong>Criteris Curriculars Decret 175/2022 · Colpbol (.csv)</strong>
          <small>Codis EF.CS.1.1–4.1 vinculats a les 4 Competències Específiques</small>
        </div>
      </a>
    </div>
  </div>
</div>

</section>

<section v-show="showGuies">

## 📋 Guies per a Google Docs i Automatitzacions Apps Script {#guies}

<div class="resource-grid">
  <a v-show="matches('korfbal', ['guia'])" class="resource-card" :href="$withBase('/recursos/korfbal/Guia_Docent_SdA_Korfbal_CS.html')" target="_blank" rel="noopener">
    <span class="resource-icon">📖</span>
    <div>
      <strong>Guia Docent Mestra · Korfbal (Google Docs)</strong>
      <small>Les 8 sessions completes amb selector ràpid i botó de còpia nativa amb estils</small>
    </div>
  </a>
  <a v-show="matches('korfbal', ['guia'])" class="resource-card" :href="$withBase('/recursos/korfbal/Guia_Avaluacio_Docent_SdA_Korfbal.html')" target="_blank" rel="noopener">
    <span class="resource-icon">🗂️</span>
    <div>
      <strong>Guia d'Avaluació Docent · Korfbal (Google Docs)</strong>
      <small>Protocol de triangulació 60/20/20, mirada focalitzada i còpia directa a Docs</small>
    </div>
  </a>
  <a v-show="matches('atletisme', ['guia'])" class="resource-card" :href="$withBase('/recursos/atletisme/Guia_Docent_SdA_Atletisme_CS.html')" target="_blank" rel="noopener">
    <span class="resource-icon">📖</span>
    <div>
      <strong>Guia Docent Mestra · Atletisme (Google Docs)</strong>
      <small>Les 10 sessions maquetades amb taules d'estils inline llestes per a Google Docs</small>
    </div>
  </a>
  <a v-show="matches('atletisme', ['guia'])" class="resource-card" :href="$withBase('/recursos/atletisme/Guia_Detallada_Sessio_3_Relleus.html')" target="_blank" rel="noopener">
    <span class="resource-icon">🏃</span>
    <div>
      <strong>Monogràfic Sessió 3: Relleus · Atletisme (Google Docs)</strong>
      <small>Guia quirúrgica de la zona de transferència, crit «HOP!» i rol dels 4 jutges</small>
    </div>
  </a>
  <a v-show="matches('atletisme', ['guia'])" class="resource-card" :href="$withBase('/recursos/atletisme/Guia_Avaluacio_Docent_SdA_Atletisme.html')" target="_blank" rel="noopener">
    <span class="resource-icon">🗂️</span>
    <div>
      <strong>Guia d'Avaluació Docent · Atletisme (Google Docs)</strong>
      <small>Sistema 60/20/10/10, rúbrica i fórmules per a Google Sheets / iDoceo</small>
    </div>
  </a>
  <a v-show="matches('atletisme', ['script'])" class="resource-card" :href="$withBase('/recursos/atletisme/Google_Forms_Diana_Script.js')" target="_blank" rel="noopener">
    <span class="resource-icon">⚙️</span>
    <div>
      <strong>Apps Script: Formulari Diana Google Forms (.js)</strong>
      <small>Codi Google Apps Script per autogenerar a Google Drive el formulari de la Sessió 10</small>
    </div>
  </a>
  <a v-show="matches('acrosport', ['guia'])" class="resource-card" :href="$withBase('/recursos/acrosport/Guia_Docent_SdA_Acrosport_CS.html')" target="_blank" rel="noopener">
    <span class="resource-icon">📖</span>
    <div>
      <strong>Guia Docent Mestra · Acrosport (Google Docs)</strong>
      <small>Concreció curricular, mapa de les 8 sessions i triangulació amb còpia nativa a Docs</small>
    </div>
  </a>
  <a v-show="matches('salut', ['guia'])" class="resource-card" :href="$withBase('/recursos/salut/Guia_Docent_SdA_Salut_CS.html')" target="_blank" rel="noopener">
    <span class="resource-icon">📖</span>
    <div>
      <strong>Guia Docent Mestra · Salut i Energia (Google Docs)</strong>
      <small>Concreció curricular, mapa de les 6 sessions sense eliminació i còpia a Docs</small>
    </div>
  </a>
  <a v-show="matches('colpbol', ['guia'])" class="resource-card" :href="$withBase('/recursos/colpbol/Guia_Docent_SdA_Colpbol_CS.html')" target="_blank" rel="noopener">
    <span class="resource-icon">📖</span>
    <div>
      <strong>Guia Docent Mestra · Colpbol Coeducatiu (Google Docs)</strong>
      <small>Concreció curricular, regles d'or, 8 sessions i Pla B interior amb còpia nativa</small>
    </div>
  </a>
</div>

</section>
