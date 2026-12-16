---
layout: home

hero:
  name: "Portal d'Educació Física"
  text: "Hub de Situacions d'Aprenentatge"
  tagline: "Programacions competencials, sessions minut a minut a peu de pista, mesures DUA, aplicacions interactives i avaluació per a iDoceo (Decret 175/2022 · LOMLOE)."
  actions:
    - theme: brand
      text: 🏀 SdA 1 · Korfbal Coeducatiu
      link: /korfbal/
    - theme: brand
      text: 🏃 SdA 2 · Atletisme Cooperatiu
      link: /atletisme/
    - theme: brand
      text: 🤸 SdA 3 · Acrosport Cooperatiu
      link: /acrosport/
    - theme: alt
      text: 🚀 Guia i GitHub Pages
      link: /ARQUITECTURA_I_GUIA_PORTAL_WEB

features:
  - icon: 📱
    title: Disseny 100% Mobile-First (iPhone)
    details: Esquemes tàctics adaptatius, cronogrames minut a minut i cerca instantània offline per consultar directament a peu de pista.
  - icon: ⚡
    title: Compromís Motor > 80–85% (OMS)
    details: Erradicació total de files índies i jocs eliminatoris mitjançant estacions simultànies, matrius de rotació olímpica i Zona Tècnica activa.
  - icon: 🧩
    title: DUA i Inclusió Real
    details: Mesures específiques per a alumnat amb TEA, TDAH, nouvinguts francòfons i grups multinivell (cotutoria positiva entre 5è i 6è).
  - icon: 📊
    title: Avaluació Triangulada i iDoceo
    details: Rúbriques oficials dels 7 criteris ponderats, mirada focalitzada a pista, dianes d'autoavaluació en Chromebooks i quaderns Excel/CSV per a iDoceo.
---

<script setup>
import { ref, computed } from 'vue';

const activeCycle = ref('all');
const activeFamily = ref('all');

const cycleFilters = [
  { id: 'all', label: 'Totes les etapes' },
  { id: 'ci', label: 'Cicle Inicial (1r i 2n)' },
  { id: 'cm', label: 'Cicle Mitjà (3r i 4t)' },
  { id: 'cs', label: 'Cicle Superior (5è i 6è)' },
  { id: 'eso', label: 'Secundària (ESO)' }
];

const familyFilters = [
  { id: 'all', label: 'Tots els àmbits' },
  { id: 'equip', label: '🏀 Coeducatius d\'Equip' },
  { id: 'atletics', label: '🏃 Atlètics i Salut' },
  { id: 'expressio', label: '🤸 Expressió i Acrosport' },
  { id: 'natura', label: '🧭 Medi Natural' }
];

const matchesSda = (cycle, family) => {
  const cMatch = activeCycle.value === 'all' || activeCycle.value === cycle;
  const fMatch = activeFamily.value === 'all' || activeFamily.value === family;
  return cMatch && fMatch;
};

const visibleSdaCount = computed(() => {
  let count = 0;
  if (matchesSda('cs', 'equip')) count++;
  if (matchesSda('cs', 'atletics')) count += 2;
  if (matchesSda('cs', 'expressio')) count++;
  return count;
});

const hasActiveFilters = computed(() => activeCycle.value !== 'all' || activeFamily.value !== 'all');

const resetFilters = () => {
  activeCycle.value = 'all';
  activeFamily.value = 'all';
};
</script>

## 📚 Catàleg Oficial de Situacions d'Aprenentatge Publicades {#cataleg-sda}

<div class="catalog-filter-panel" role="region" aria-label="Filtres del catàleg de Situacions d'Aprenentatge">
  <div class="filter-row">
    <span class="filter-group-label">🎓 Etapa / Cicle:</span>
    <div class="filter-chips">
      <button
        v-for="item in cycleFilters"
        :key="item.id"
        type="button"
        class="filter-chip"
        :class="{ active: activeCycle === item.id }"
        @click="activeCycle = item.id"
      >
        {{ item.label }}
      </button>
    </div>
  </div>
  <div class="filter-row">
    <span class="filter-group-label">🏅 Família Motriu:</span>
    <div class="filter-chips">
      <button
        v-for="item in familyFilters"
        :key="item.id"
        type="button"
        class="filter-chip"
        :class="{ active: activeFamily === item.id }"
        @click="activeFamily = item.id"
      >
        {{ item.label }}
      </button>
    </div>
  </div>
  <div class="filter-status-bar">
    <span class="filter-count">
      Mostrant <strong>{{ visibleSdaCount }}</strong> {{ visibleSdaCount === 1 ? "Situació d'Aprenentatge" : "Situacions d'Aprenentatge" }}
    </span>
    <button v-if="hasActiveFilters" type="button" class="filter-reset-btn" @click="resetFilters">
      ↺ Restablir filtres
    </button>
  </div>
</div>

<div class="sda-bento-grid">
  <!-- BENTO CARD 1: KORFBAL -->
  <article v-show="matchesSda('cs', 'equip')" class="bento-card bento-korfbal">
    <div class="bento-glow"></div>
    <div class="bento-header">
      <span class="bento-status-pill">🏀 SdA 01 · Cicle Superior (5è i 6è)</span>
      <span class="bento-live-badge"><span class="pulse-dot"></span> 100% Operativa</span>
    </div>
    <h3 class="bento-title">
      <a :href="$withBase('/korfbal/')">Korfbal Coeducatiu: Tothom Suma!</a>
    </h3>
    <p class="bento-desc">
      L'únic esport d'equip mixt per naturalesa (Nico Broekhuysen, 1902). Erradicació del bot per fomentar la passada cooperativa, desmarcatge 360°, regla del <em>Defensat</em> i gamificació amb l'Àlbum de 8 Cartes Tàctiques (TCG).
    </p>
    <div class="bento-metrics">
      <div class="bento-metric">
        <strong>8 Sessions</strong>
        <span>4 setmanes · 60'</span>
      </div>
      <div class="bento-metric">
        <strong>&gt; 85% TCM</strong>
        <span>5 equips estables</span>
      </div>
      <div class="bento-metric">
        <strong>8 Cartes TCG</strong>
        <span>Àlbum + Rols</span>
      </div>
    </div>
    <div class="bento-sessions-box">
      <span class="bento-sessions-label">⏱️ Accés directe a pista (S1–S8):</span>
      <div class="bento-session-pills">
        <a :href="$withBase('/korfbal/sessions/sessio-01.html')" title="S1: Pilota torre i 4 quadrants">S1</a>
        <a :href="$withBase('/korfbal/sessions/sessio-02.html')" title="S2: Estrella dinàmica i Borg">S2</a>
        <a :href="$withBase('/korfbal/sessions/sessio-03.html')" title="S3: Tir 360° i Ringo-Korfbal">S3</a>
        <a :href="$withBase('/korfbal/sessions/sessio-04.html')" title="S4: Regla del Defensat i 2x2">S4</a>
        <a :href="$withBase('/korfbal/sessions/sessio-05.html')" title="S5: Doorloopbal i Poste Mestre">S5</a>
        <a :href="$withBase('/korfbal/sessions/sessio-06.html')" title="S6: Les 2 zones i arbitratge">S6</a>
        <a :href="$withBase('/korfbal/sessions/sessio-07.html')" title="S7: Lliga 4x4 i iDoceo">S7</a>
        <a :href="$withBase('/korfbal/sessions/sessio-08.html')" title="S8: Torneig Tothom Suma!">S8</a>
      </div>
    </div>
    <div class="bento-actions">
      <a class="bento-btn bento-btn-primary" :href="$withBase('/korfbal/')">Obrir SdA Korfbal <span>→</span></a>
      <a class="bento-btn bento-btn-ghost" :href="$withBase('/korfbal/materials.html')">🃏 Cartes TCG</a>
      <a class="bento-btn bento-btn-ghost" :href="$withBase('/korfbal/avaluacio.html')">📊 Rúbrica</a>
    </div>
  </article>

  <!-- BENTO CARD 2: ATLETISME -->
  <article v-show="matchesSda('cs', 'atletics')" class="bento-card bento-atletisme">
    <div class="bento-glow"></div>
    <div class="bento-header">
      <span class="bento-status-pill">🏃 SdA 02 · Cicle Superior (5è i 6è)</span>
      <span class="bento-live-badge"><span class="pulse-dot"></span> 100% Operativa</span>
    </div>
    <h3 class="bento-title">
      <a :href="$withBase('/atletisme/')">Míting d'Atletisme Cooperatiu</a>
    </h3>
    <p class="bento-desc">
      Curses, salts i llançaments sense files ni marques excloents. Gomes elàstiques segures a 3 passes, relleus (<em>HOP!</em> i mà en V), tisora al llevapors, vòrtex 45°, para-atletisme en cadira i Passaport d'Equip 5è-6è.
    </p>
    <div class="bento-metrics">
      <div class="bento-metric">
        <strong>10 Sessions</strong>
        <span>5 setmanes · 60'</span>
      </div>
      <div class="bento-metric">
        <strong>DUA + FR</strong>
        <span>TEA · TDAH · Acollida</span>
      </div>
      <div class="bento-metric">
        <strong>Web App</strong>
        <span>Diana Chromebooks</span>
      </div>
    </div>
    <div class="bento-sessions-box">
      <span class="bento-sessions-label">⏱️ Accés directe a pista (S1–S10):</span>
      <div class="bento-session-pills">
        <a :href="$withBase('/atletisme/sessions/sessio-01.html')" title="S1: Equips i velocitat de reacció">S1</a>
        <a :href="$withBase('/atletisme/sessions/sessio-02.html')" title="S2: Franqueig rítmic de gomes (3p)">S2</a>
        <a :href="$withBase('/atletisme/sessions/sessio-03.html')" title="S3: Relleus (HOP!) i coavaluació">S3</a>
        <a :href="$withBase('/atletisme/sessions/sessio-04.html')" title="S4: Dosificació aeròbica i Borg">S4</a>
        <a :href="$withBase('/atletisme/sessions/sessio-05.html')" title="S5: Salt de llargada i triple salt">S5</a>
        <a :href="$withBase('/atletisme/sessions/sessio-06.html')" title="S6: Salt en tisora i llevapors">S6</a>
        <a :href="$withBase('/atletisme/sessions/sessio-07.html')" title="S7: Vòrtex xiulador i paràbola 45°">S7</a>
        <a :href="$withBase('/atletisme/sessions/sessio-08.html')" title="S8: Pilota medicinal i Para-Atletisme">S8</a>
        <a :href="$withBase('/atletisme/sessions/sessio-09.html')" title="S9: El Gran Míting Cooperatiu">S9</a>
        <a :href="$withBase('/atletisme/sessions/sessio-10.html')" title="S10: Diana Chromebooks i cloenda">S10</a>
      </div>
    </div>
    <div class="bento-actions">
      <a class="bento-btn bento-btn-primary" :href="$withBase('/atletisme/')">Obrir SdA Atletisme <span>→</span></a>
      <a class="bento-btn bento-btn-ghost" :href="$withBase('/atletisme/materials.html')">🛂 Passaport</a>
      <a class="bento-btn bento-btn-ghost" :href="$withBase('/atletisme/avaluacio.html')">📊 Rúbrica</a>
    </div>
  </article>

  <!-- BENTO CARD 3: ACROSPORT -->
  <article v-show="matchesSda('cs', 'expressio')" class="bento-card bento-acrosport">
    <div class="bento-glow"></div>
    <div class="bento-header">
      <span class="bento-status-pill">🤸 SdA 03 · Cicle Superior (5è i 6è)</span>
      <span class="bento-live-badge"><span class="pulse-dot"></span> 100% Operativa</span>
    </div>
    <h3 class="bento-title">
      <a :href="$withBase('/acrosport/')">Acrosport Cooperatiu: Construïm en Equip!</a>
    </h3>
    <p class="bento-desc">
      Progressió segura de parelles, trios i piràmides de 4–5 amb zones verdes/vermelles, rols rotatius (<em>Portor, Àgil, Ajuda</em>), dossier fotogràfic amb Chromebook + Google Forms i Gala Coreogràfica Final.
    </p>
    <div class="bento-metrics">
      <div class="bento-metric">
        <strong>8 Sessions</strong>
        <span>4 setmanes · 60'/45'</span>
      </div>
      <div class="bento-metric">
        <strong>&gt; 85% TCM</strong>
        <span>5 zones de màrfegues</span>
      </div>
      <div class="bento-metric">
        <strong>Forms + Gala</strong>
        <span>Chromebook + Diana</span>
      </div>
    </div>
    <div class="bento-sessions-box">
      <span class="bento-sessions-label">⏱️ Accés directe a pista (S1–S8):</span>
      <div class="bento-session-pills">
        <a :href="$withBase('/acrosport/sessions/sessio-01.html')" title="S1: Seguretat, preses i parelles 1">S1</a>
        <a :href="$withBase('/acrosport/sessions/sessio-02.html')" title="S2: Exploració parelles i Chromebook">S2</a>
        <a :href="$withBase('/acrosport/sessions/sessio-03.html')" title="S3: Els 3 rols i trios inicials">S3</a>
        <a :href="$withBase('/acrosport/sessions/sessio-04.html')" title="S4: Trios avançats i 1r Forms">S4</a>
        <a :href="$withBase('/acrosport/sessions/sessio-05.html')" title="S5: Piràmides en grups de 4">S5</a>
        <a :href="$withBase('/acrosport/sessions/sessio-06.html')" title="S6: Grans figures de 5 i Forms">S6</a>
        <a :href="$withBase('/acrosport/sessions/sessio-07.html')" title="S7: Enllaços, música i assaig">S7</a>
        <a :href="$withBase('/acrosport/sessions/sessio-08.html')" title="S8: Gala Final i Diana">S8</a>
      </div>
    </div>
    <div class="bento-actions">
      <a class="bento-btn bento-btn-primary" :href="$withBase('/acrosport/')">Obrir SdA Acrosport <span>→</span></a>
      <a class="bento-btn bento-btn-ghost" :href="$withBase('/acrosport/materials.html')">🤸 Figures</a>
      <a class="bento-btn bento-btn-ghost" :href="$withBase('/acrosport/avaluacio.html')">📊 Rúbrica</a>
    </div>
  </article>

  <!-- BENTO CARD 4: SALUT I ENERGIA (QFB) -->
  <article v-show="matchesSda('cs', 'atletics')" class="bento-card bento-salut">
    <div class="bento-glow"></div>
    <div class="bento-header">
      <span class="bento-status-pill">❤️ SdA 04 · Cicle Superior (5è i 6è)</span>
      <span class="bento-live-badge"><span class="pulse-dot"></span> 100% Operativa</span>
    </div>
    <h3 class="bento-title">
      <a :href="$withBase('/salut/')">Reptes de Salut i Energia (QFB)</a>
    </h3>
    <p class="bento-desc">
      Resistència, velocitat, força segura i mobilitat mitjançant jocs tradicionals adaptats sense eliminacions, control de pulsacions (15" × 4), Escala de Borg (5–7) i Gimcana Cooperativa Final.
    </p>
    <div class="bento-metrics">
      <div class="bento-metric">
        <strong>6 Sessions</strong>
        <span>3 setmanes · 60'/45'</span>
      </div>
      <div class="bento-metric">
        <strong>0 Eliminats</strong>
        <span>5 estacions actives</span>
      </div>
      <div class="bento-metric">
        <strong>Diari Borg</strong>
        <span>Web App + A4</span>
      </div>
    </div>
    <div class="bento-sessions-box">
      <span class="bento-sessions-label">⏱️ Accés directe a pista (S1–S6):</span>
      <div class="bento-session-pills">
        <a :href="$withBase('/salut/sessions/sessio-01.html')" title="S1: Borg, Pols i Mocador">S1</a>
        <a :href="$withBase('/salut/sessions/sessio-02.html')" title="S2: Cues, Corda i Cèrcol">S2</a>
        <a :href="$withBase('/salut/sessions/sessio-03.html')" title="S3: Gerres i Arbre de Punxes">S3</a>
        <a :href="$withBase('/salut/sessions/sessio-04.html')" title="S4: Policies, Cara/Creu i Core">S4</a>
        <a :href="$withBase('/salut/sessions/sessio-05.html')" title="S5: Castell i 5 Estacions">S5</a>
        <a :href="$withBase('/salut/sessions/sessio-06.html')" title="S6: Gimcana i Diari Borg">S6</a>
      </div>
    </div>
    <div class="bento-actions">
      <a class="bento-btn bento-btn-primary" :href="$withBase('/salut/')">Obrir SdA Salut <span>→</span></a>
      <a class="bento-btn bento-btn-ghost" :href="$withBase('/salut/materials.html')">❤️ Diari Borg</a>
      <a class="bento-btn bento-btn-ghost" :href="$withBase('/salut/avaluacio.html')">📊 Rúbrica</a>
    </div>
  </article>

  <!-- ESTAT BUIT QUAN EL FILTRE ENCARA NO TÉ SDA PUBLICADA -->
  <div v-if="visibleSdaCount === 0" class="bento-card bento-empty-state">
    <div class="empty-state-icon">🚧</div>
    <h4>Properament noves Situacions d'Aprenentatge en aquesta categoria</h4>
    <p>Actualment les SdA publicades corresponen a <strong>Cicle Superior (5è i 6è)</strong> en els àmbits de <strong>Coeducatius d'Equip (Korfbal)</strong> i <strong>Atlètics i Salut (Atletisme)</strong>. Noves unitats en preparació!</p>
    <button type="button" class="bento-btn bento-btn-ghost" @click="resetFilters">
      ↺ Mostrar totes les SdA disponibles (4)
    </button>
  </div>

  <!-- BENTO CARD 3: SPAN 2 ARQUITECTURA CURRICULAR -->
  <div class="bento-card bento-wide">
    <div class="bento-wide-content">
      <div class="bento-wide-info">
        <span class="bento-kicker">⚖️ ARQUITECTURA CURRICULAR UNIFICADA · DECRET 175/2022</span>
        <h4>Avaluació Formativa Triangulada i Quaderns Mestres per a iDoceo</h4>
        <p>Totes les Situacions d'Aprenentatge comparteixen una mateixa estructura de <strong>7 criteris ponderats (100%)</strong> vinculats a les 4 Competències Específiques d'Educació Física, amb conversió directa a nivells oficials (<code>AE</code>, <code>AN</code>, <code>AS</code>, <code>NA</code>).</p>
      </div>
      <div class="bento-ce-pills">
        <div class="ce-chip ce-1"><strong>CE1 · 25%</strong><span>Vida activa, escalfament i Escala de Borg</span></div>
        <div class="ce-chip ce-2"><strong>CE2 · 35%</strong><span>Resolució motriu, tàctica i biomecànica</span></div>
        <div class="ce-chip ce-3"><strong>CE3 · 25%</strong><span>Coeducació, joc net, arbitratge i emocions</span></div>
        <div class="ce-chip ce-4"><strong>CE4 · 15%</strong><span>Cultura motriu, Selecció Catalana i Para-Esport</span></div>
      </div>
    </div>
  </div>
</div>

---

## 🛠️ Accés Directe a les Eines Interactives, Imprimibles i Quaderns iDoceo

<div class="resource-grid">
  <a class="resource-card" :href="$withBase('/recursos/')">
    <span class="resource-icon">🧭</span>
    <div>
      <strong>Centre de Recursos Complet (Amb Filtres)</strong>
      <small>Filtra tots els 27 recursos per SdA i tipus: Web Apps, làmines DIN-A4, iDoceo i Google Docs</small>
    </div>
  </a>
  <a class="resource-card" :href="$withBase('/recursos/#idoceo')">
    <span class="resource-icon">📊</span>
    <div>
      <strong>Paquets iDoceo (.xlsx i .csv)</strong>
      <small>Accés directe als quaderns mestres, columnes, criteris i rúbriques de Korfbal i Atletisme</small>
    </div>
  </a>
  <a class="resource-card" :href="$withBase('/recursos/atletisme/Diana_Autoavaluacio_Chromebooks.html')" target="_blank" rel="noopener">
    <span class="resource-icon">💻</span>
    <div>
      <strong>Web App: Diana Interactiva (Chromebooks)</strong>
      <small>Autoavaluació amb gràfic radar SVG dinàmic i exportació PDF</small>
    </div>
  </a>
  <a class="resource-card" :href="$withBase('/recursos/korfbal/Cartes_Tactiques_Korfbal_Imprimibles.html')" target="_blank" rel="noopener">
    <span class="resource-icon">🃏</span>
    <div>
      <strong>8 Cartes Tàctiques de Korfbal (TCG A4)</strong>
      <small>Làmina col·leccionable a tot color llesta per imprimir i retallar</small>
    </div>
  </a>
  <a class="resource-card" :href="$withBase('/recursos/atletisme/Passaport_Athletic_Alumnat.html')" target="_blank" rel="noopener">
    <span class="resource-icon">🛂</span>
    <div>
      <strong>Passaport Atlètic Cooperatiu (A4)</strong>
      <small>Seguiment dels reptes d'equip 5è-6è durant les 10 sessions</small>
    </div>
  </a>
  <a class="resource-card" :href="$withBase('/recursos/atletisme/Rubrica_Avaluacio_SdA_Atletisme.html')" target="_blank" rel="noopener">
    <span class="resource-icon">🧮</span>
    <div>
      <strong>Simulador de Qualificacions (Decret 175/2022)</strong>
      <small>Calculadora interactiva dels 7 criteris (AE, AN, AS, NA)</small>
    </div>
  </a>
</div>
