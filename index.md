---
layout: home

hero:
  name: "Portal d'Educació Física"
  text: "Hub de Situacions d'Aprenentatge"
  tagline: "Programacions competencials en 2 blocs biennals (5è i 6è sense repeticions), sessions minut a minut a peu de pista, mesures DUA, web apps i avaluació per a iDoceo (Decret 175/2022)."
  actions:
    - theme: brand
      text: 🔎 Catàleg i Blocs Biennals
      link: /#cataleg-sda
    - theme: brand
      text: 🏐 Novetat · SdA 5 Colpbol (Bloc B)
      link: /colpbol/
    - theme: alt
      text: 🧭 Centre de Recursos (48)
      link: /recursos/
    - theme: alt
      text: 🚀 Guia del Portal
      link: /ARQUITECTURA_I_GUIA_PORTAL_WEB

features:
  - icon: 📱
    title: Disseny 100% Mobile-First (iPhone)
    details: Esquemes tàctics adaptatius, cronogrames minut a minut i cerca instantània offline per consultar directament a peu de pista.
  - icon: 📅
    title: Organització Biennal (Bloc A / Bloc B)
    details: Dues programacions mirall per alternar cada curs a Cicle Superior perquè l'alumnat de 5è no repeteixi cap SdA en passar a 6è.
  - icon: 🧩
    title: DUA i Inclusió Real (> 85% TCM)
    details: Erradicació de files i eliminacions, mesures TEA/TDAH/acollida, Zona Tècnica activa i cotutoria cooperativa entre 5è i 6è.
  - icon: 📊
    title: Avaluació Triangulada i iDoceo
    details: Rúbriques oficials dels 7 criteris ponderats, mirada focalitzada a pista, dianes d'autoavaluació en Chromebooks i quaderns Excel/CSV per a iDoceo.
---

<script setup>
import { ref, computed, onMounted } from 'vue';
import { BLOC_CURS_DEFECTE, SDA_BLOCS, BIENNAL_MAP_ITEMS } from './.vitepress/biennal.mjs';

const STORAGE_BLOC_KEY = 'portal_ef_bloc_actiu';
const STORAGE_CUSTOM_KEY = 'portal_ef_custom_sda_blocs';

const defaultBlocs = Object.fromEntries(
  BIENNAL_MAP_ITEMS.map((item) => [item.id, SDA_BLOCS[item.id] || item.defaultBloc])
);

const activeCycle = ref('all');
const activeFamily = ref('all');
const activeBloc = ref(BLOC_CURS_DEFECTE); // 'all' | 'A' | 'B'
const sdaBlocs = ref({ ...defaultBlocs });
const editBlocsMode = ref(false);

onMounted(() => {
  if (typeof window !== 'undefined' && window.localStorage) {
    const savedBloc = window.localStorage.getItem(STORAGE_BLOC_KEY);
    if (savedBloc === 'all' || savedBloc === 'A' || savedBloc === 'B') {
      activeBloc.value = savedBloc;
    }
    try {
      const savedCustom = window.localStorage.getItem(STORAGE_CUSTOM_KEY);
      if (savedCustom) {
        const parsed = JSON.parse(savedCustom);
        if (parsed && typeof parsed === 'object') {
          const merged = { ...defaultBlocs };
          for (const key of Object.keys(defaultBlocs)) {
            if (parsed[key] === 'A' || parsed[key] === 'B') {
              merged[key] = parsed[key];
            }
          }
          sdaBlocs.value = merged;
        }
      }
    } catch {
      // Ignore malformed localStorage
    }
  }
});

const selectBloc = (bloc) => {
  activeBloc.value = bloc;
  if (typeof window !== 'undefined' && window.localStorage) {
    window.localStorage.setItem(STORAGE_BLOC_KEY, bloc);
  }
};

const getBloc = (id) => sdaBlocs.value[id] || defaultBlocs[id] || 'A';

const toggleSdaBloc = (id) => {
  const next = getBloc(id) === 'A' ? 'B' : 'A';
  sdaBlocs.value = { ...sdaBlocs.value, [id]: next };
  if (typeof window !== 'undefined' && window.localStorage) {
    window.localStorage.setItem(STORAGE_CUSTOM_KEY, JSON.stringify(sdaBlocs.value));
  }
};

const hasCustomBlocs = computed(() =>
  Object.keys(defaultBlocs).some((k) => sdaBlocs.value[k] !== defaultBlocs[k])
);

const resetCustomBlocs = () => {
  sdaBlocs.value = { ...defaultBlocs };
  if (typeof window !== 'undefined' && window.localStorage) {
    window.localStorage.removeItem(STORAGE_CUSTOM_KEY);
  }
};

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

const catalogSdas = [
  { id: 'korfbal', cycle: 'cs', family: 'equip' },
  { id: 'atletisme', cycle: 'cs', family: 'atletics' },
  { id: 'acrosport', cycle: 'cs', family: 'expressio' },
  { id: 'salut', cycle: 'cs', family: 'atletics' },
  { id: 'colpbol', cycle: 'cs', family: 'equip' }
];

const countBlocOperational = (bloc) =>
  catalogSdas.filter((s) => getBloc(s.id) === bloc).length;

const blocFilters = computed(() => [
  { id: 'all', label: `👁️ Tots dos blocs (${catalogSdas.length})` },
  { id: 'A', label: `🟦 Curs Bloc A (${countBlocOperational('A')})` },
  { id: 'B', label: `🟧 Curs Bloc B (${countBlocOperational('B')})` }
]);

const matchesSda = (id, cycle, family) => {
  const cMatch = activeCycle.value === 'all' || activeCycle.value === cycle;
  const fMatch = activeFamily.value === 'all' || activeFamily.value === family;
  const bMatch = activeBloc.value === 'all' || activeBloc.value === getBloc(id);
  return cMatch && fMatch && bMatch;
};

const isActiveYearBloc = (id) => activeBloc.value === getBloc(id);

const blocBadgeClass = (id) => [
  getBloc(id) === 'A' ? 'bloc-a' : 'bloc-b',
  { 'is-vigent': isActiveYearBloc(id) }
];

const blocLabel = (id) => {
  const b = getBloc(id);
  if (activeBloc.value === b) return `⭐ Bloc ${b} · Curs actiu`;
  return b === 'A' ? '🟦 Bloc A' : '🟧 Bloc B';
};

const mapBlocA = computed(() => BIENNAL_MAP_ITEMS.filter((it) => getBloc(it.id) === 'A'));
const mapBlocB = computed(() => BIENNAL_MAP_ITEMS.filter((it) => getBloc(it.id) === 'B'));

const visibleSdaCount = computed(() =>
  catalogSdas.filter((s) => matchesSda(s.id, s.cycle, s.family)).length
);

const hasActiveFilters = computed(
  () => activeCycle.value !== 'all' || activeFamily.value !== 'all' || activeBloc.value !== 'all'
);

const resetFilters = () => {
  activeCycle.value = 'all';
  activeFamily.value = 'all';
  selectBloc('all');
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
  <div class="filter-row">
    <span class="filter-group-label">📅 Curs / Bloc:</span>
    <div class="filter-chips">
      <button
        v-for="item in blocFilters"
        :key="item.id"
        type="button"
        class="filter-chip"
        :class="{ active: activeBloc === item.id }"
        @click="selectBloc(item.id)"
      >
        {{ item.label }}
      </button>
    </div>
  </div>
  <div class="filter-status-bar">
    <span class="filter-count">
      Mostrant <strong>{{ visibleSdaCount }}</strong> de {{ catalogSdas.length }} {{ visibleSdaCount === 1 ? "Situació d'Aprenentatge" : "Situacions d'Aprenentatge" }}
      <span v-if="activeBloc !== 'all'"> · <strong>⭐ Bloc {{ activeBloc }} desat com a curs actiu</strong></span>
    </span>
    <div class="biennial-active-selector">
      <button
        type="button"
        class="biennial-toggle-btn"
        :class="{ active: editBlocsMode }"
        @click="editBlocsMode = !editBlocsMode"
      >
        {{ editBlocsMode ? '✅ Tancar edició de blocs' : '⚙️ Moure SdA de bloc (A ⇄ B)' }}
      </button>
      <button
        v-if="hasCustomBlocs"
        type="button"
        class="filter-reset-btn"
        @click="resetCustomBlocs"
      >
        ↺ Restaurar blocs oficials
      </button>
      <button v-if="hasActiveFilters" type="button" class="filter-reset-btn" @click="resetFilters">
        ↺ Veure tot
      </button>
    </div>
  </div>
</div>

<div class="sda-bento-grid">
  <!-- BENTO CARD 1: KORFBAL -->
  <article v-show="matchesSda('korfbal', 'cs', 'equip')" class="bento-card bento-korfbal" :class="{ 'is-vigent-card': isActiveYearBloc('korfbal') }">
    <div class="bento-glow"></div>
    <div class="bento-header">
      <span class="bento-status-pill">🏀 SdA 01 · Cicle Superior (5è i 6è)</span>
      <div class="bento-badges-right">
        <span class="bento-bloc-badge" :class="blocBadgeClass('korfbal')">{{ blocLabel('korfbal') }}</span>
        <button v-if="editBlocsMode" type="button" class="swap-bloc-btn" @click="toggleSdaBloc('korfbal')">
          ⇄ Passar a Bloc {{ getBloc('korfbal') === 'A' ? 'B' : 'A' }}
        </button>
        <span v-else class="bento-live-badge"><span class="pulse-dot"></span> Operativa</span>
      </div>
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
  <article v-show="matchesSda('atletisme', 'cs', 'atletics')" class="bento-card bento-atletisme" :class="{ 'is-vigent-card': isActiveYearBloc('atletisme') }">
    <div class="bento-glow"></div>
    <div class="bento-header">
      <span class="bento-status-pill">🏃 SdA 02 · Cicle Superior (5è i 6è)</span>
      <div class="bento-badges-right">
        <span class="bento-bloc-badge" :class="blocBadgeClass('atletisme')">{{ blocLabel('atletisme') }}</span>
        <button v-if="editBlocsMode" type="button" class="swap-bloc-btn" @click="toggleSdaBloc('atletisme')">
          ⇄ Passar a Bloc {{ getBloc('atletisme') === 'A' ? 'B' : 'A' }}
        </button>
        <span v-else class="bento-live-badge"><span class="pulse-dot"></span> Operativa</span>
      </div>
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
  <article v-show="matchesSda('acrosport', 'cs', 'expressio')" class="bento-card bento-acrosport" :class="{ 'is-vigent-card': isActiveYearBloc('acrosport') }">
    <div class="bento-glow"></div>
    <div class="bento-header">
      <span class="bento-status-pill">🤸 SdA 03 · Cicle Superior (5è i 6è)</span>
      <div class="bento-badges-right">
        <span class="bento-bloc-badge" :class="blocBadgeClass('acrosport')">{{ blocLabel('acrosport') }}</span>
        <button v-if="editBlocsMode" type="button" class="swap-bloc-btn" @click="toggleSdaBloc('acrosport')">
          ⇄ Passar a Bloc {{ getBloc('acrosport') === 'A' ? 'B' : 'A' }}
        </button>
        <span v-else class="bento-live-badge"><span class="pulse-dot"></span> Operativa</span>
      </div>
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

  <!-- BENTO CARD 4: SALUT I ENERGIA -->
  <article v-show="matchesSda('salut', 'cs', 'atletics')" class="bento-card bento-salut" :class="{ 'is-vigent-card': isActiveYearBloc('salut') }">
    <div class="bento-glow"></div>
    <div class="bento-header">
      <span class="bento-status-pill">❤️ SdA 04 · Cicle Superior (5è i 6è)</span>
      <div class="bento-badges-right">
        <span class="bento-bloc-badge" :class="blocBadgeClass('salut')">{{ blocLabel('salut') }}</span>
        <button v-if="editBlocsMode" type="button" class="swap-bloc-btn" @click="toggleSdaBloc('salut')">
          ⇄ Passar a Bloc {{ getBloc('salut') === 'A' ? 'B' : 'A' }}
        </button>
        <span v-else class="bento-live-badge"><span class="pulse-dot"></span> Operativa</span>
      </div>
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

  <!-- BENTO CARD 5: COLPBOL COEDUCATIU -->
  <article v-show="matchesSda('colpbol', 'cs', 'equip')" class="bento-card bento-colpbol" :class="{ 'is-vigent-card': isActiveYearBloc('colpbol') }">
    <div class="bento-glow"></div>
    <div class="bento-header">
      <span class="bento-status-pill">🏐 SdA 05 · Cicle Superior (5è i 6è)</span>
      <div class="bento-badges-right">
        <span class="bento-bloc-badge" :class="blocBadgeClass('colpbol')">{{ blocLabel('colpbol') }}</span>
        <button v-if="editBlocsMode" type="button" class="swap-bloc-btn" @click="toggleSdaBloc('colpbol')">
          ⇄ Passar a Bloc {{ getBloc('colpbol') === 'A' ? 'B' : 'A' }}
        </button>
        <span v-else class="bento-live-badge"><span class="pulse-dot"></span> Operativa</span>
      </div>
    </div>
    <h3 class="bento-title">
      <a :href="$withBase('/colpbol/')">Colpbol Coeducatiu: L'Esport d'1 Sol Toc!</a>
    </h3>
    <p class="bento-desc">
      Esport mixt d'invasió (Juanjo Bendicho, 1997) basat en la pilota valenciana. Palmell obert a 1 sol toc, tàctica <em>Anti-Eixam</em> (&gt; 2 m), <strong>Gols Cooperatius x3</strong>, 2 minipistes + Zona Tècnica i Pla B de sostre baix.
    </p>
    <div class="bento-metrics">
      <div class="bento-metric">
        <strong>8 Sessions</strong>
        <span>4 setmanes · 60'/45'</span>
      </div>
      <div class="bento-metric">
        <strong>&gt; 85% TCM</strong>
        <span>2 minipistes + ZT</span>
      </div>
      <div class="bento-metric">
        <strong>Pla B Pluja</strong>
        <span>Mans Baixes + Diana</span>
      </div>
    </div>
    <div class="bento-sessions-box">
      <span class="bento-sessions-label">⏱️ Accés directe a pista (S1–S8):</span>
      <div class="bento-session-pills">
        <a :href="$withBase('/colpbol/sessions/sessio-01.html')" title="S1: De la mà al peu i palmell obert">S1</a>
        <a :href="$withBase('/colpbol/sessions/sessio-02.html')" title="S2: Ocupació d'espai Stop & Go">S2</a>
        <a :href="$withBase('/colpbol/sessions/sessio-03.html')" title="S3: 1 Sol Toc i Partit de Poders x3">S3</a>
        <a :href="$withBase('/colpbol/sessions/sessio-04.html')" title="S4: Porter/a i serveis explosius">S4</a>
        <a :href="$withBase('/colpbol/sessions/sessio-05.html')" title="S5: Temps Mort, Estratègia i Pla B">S5</a>
        <a :href="$withBase('/colpbol/sessions/sessio-06.html')" title="S6: Mà no dominant i feedback">S6</a>
        <a :href="$withBase('/colpbol/sessions/sessio-07.html')" title="S7: Lliga Viu el Colpbol (iDoceo)">S7</a>
        <a :href="$withBase('/colpbol/sessions/sessio-08.html')" title="S8: Gran Final, Túnel i Diana">S8</a>
      </div>
    </div>
    <div class="bento-actions">
      <a class="bento-btn bento-btn-primary" :href="$withBase('/colpbol/')">Obrir SdA Colpbol <span>→</span></a>
      <a class="bento-btn bento-btn-ghost" :href="$withBase('/colpbol/materials.html')">📋 Estratègia</a>
      <a class="bento-btn bento-btn-ghost" :href="$withBase('/colpbol/avaluacio.html')">📊 Rúbrica</a>
    </div>
  </article>

  <!-- ESTAT BUIT QUAN EL FILTRE ENCARA NO TÉ SDA PUBLICADA -->
  <div v-if="visibleSdaCount === 0" class="bento-card bento-empty-state">
    <div class="empty-state-icon">🚧</div>
    <h4>Properament noves Situacions d'Aprenentatge en aquesta categoria</h4>
    <p>Actualment les 5 SdA publicades corresponen a <strong>Cicle Superior (5è i 6è)</strong> repartides entre el <strong>Bloc Biennal A</strong> i el <strong>Bloc Biennal B</strong>.</p>
    <button type="button" class="bento-btn bento-btn-ghost" @click="resetFilters">
      ↺ Mostrar totes les SdA disponibles ({{ catalogSdas.length }})
    </button>
  </div>

  <!-- BENTO WIDE: MAPA BIENNAL CICLE SUPERIOR (5È I 6È SENSE REPETICIONS) -->
  <div class="bento-card bento-wide">
    <div class="bento-wide-content">
      <div class="biennial-map-head-row">
        <div class="bento-wide-info">
          <span class="bento-kicker">📅 PLANIFICACIÓ BIENNAL DE CICLE SUPERIOR (5È I 6È) · ZERO REPETICIONS</span>
          <h4>Estructura Mirall en 2 Blocs Alterns (Bloc A ↔ Bloc B)</h4>
          <p>Selecciona <strong>🟦 Curs Bloc A</strong> o <strong>🟧 Curs Bloc B</strong> al filtre superior per veure només les SdA del curs vigent. Si vols intercanviar alguna SdA entre blocs, prem <strong>⚙️ Moure SdA de bloc</strong> (desat al navegador) o edita <code>.vitepress/biennal.mjs</code> per fer-ho permanent a tot el portal.</p>
        </div>
        <button
          type="button"
          class="biennial-toggle-btn"
          :class="{ active: editBlocsMode }"
          @click="editBlocsMode = !editBlocsMode"
        >
          {{ editBlocsMode ? '✅ Fet' : '⚙️ Moure SdA (A ⇄ B)' }}
        </button>
      </div>
      <div class="biennial-map-grid">
        <div class="biennial-col col-a">
          <div class="biennial-col-head">
            <strong>🟦 Bloc Biennal A (Curs 1 · {{ mapBlocA.length }} SdA)</strong>
            <span v-if="activeBloc === 'A'" class="bento-bloc-badge is-vigent">⭐ Curs actiu</span>
          </div>
          <ul>
            <li v-for="item in mapBlocA" :key="item.id">
              <a v-if="item.link" :href="$withBase(item.link)">{{ item.title }}</a>
              <span v-else>{{ item.title }}</span>
              <span class="biennial-item-right">
                <button v-if="editBlocsMode" type="button" class="swap-bloc-btn" @click="toggleSdaBloc(item.id)">⇄ Bloc B</button>
                <span v-else-if="item.operational" class="biennial-tag-ok">✅ Operativa</span>
                <span v-else class="biennial-tag-soon">🛠️ En adaptació</span>
              </span>
            </li>
          </ul>
        </div>
        <div class="biennial-col col-b">
          <div class="biennial-col-head">
            <strong>🟧 Bloc Biennal B (Curs 2 · {{ mapBlocB.length }} SdA)</strong>
            <span v-if="activeBloc === 'B'" class="bento-bloc-badge is-vigent">⭐ Curs actiu</span>
          </div>
          <ul>
            <li v-for="item in mapBlocB" :key="item.id">
              <a v-if="item.link" :href="$withBase(item.link)">{{ item.title }}</a>
              <span v-else>{{ item.title }}</span>
              <span class="biennial-item-right">
                <button v-if="editBlocsMode" type="button" class="swap-bloc-btn" @click="toggleSdaBloc(item.id)">⇄ Bloc A</button>
                <span v-else-if="item.operational" class="biennial-tag-ok">✅ Operativa</span>
                <span v-else class="biennial-tag-soon">🛠️ En adaptació</span>
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>

  <!-- BENTO WIDE: ARQUITECTURA CURRICULAR -->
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
        <div class="ce-chip ce-4"><strong>CE4 · 15%</strong><span>Cultura motriu, esports alternatius i expressió</span></div>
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
      <small>Filtra tots els 48 recursos per SdA i tipus: Web Apps, làmines DIN-A4, iDoceo i Google Docs</small>
    </div>
  </a>
  <a class="resource-card" :href="$withBase('/recursos/#idoceo')">
    <span class="resource-icon">📊</span>
    <div>
      <strong>Paquets iDoceo (.xlsx i .csv)</strong>
      <small>Accés directe als quaderns mestres, columnes, criteris i rúbriques de les 5 SdA</small>
    </div>
  </a>
  <a class="resource-card" :href="$withBase('/recursos/colpbol/Diana_Autoavaluacio_Colpbol.html')" target="_blank" rel="noopener">
    <span class="resource-icon">🏐</span>
    <div>
      <strong>Web App: Diana Interactiva de Colpbol</strong>
      <small>Autoavaluació amb radar SVG dinàmic en 4 radis (CE1–CE4) i exportació PDF</small>
    </div>
  </a>
  <a class="resource-card" :href="$withBase('/recursos/atletisme/Diana_Autoavaluacio_Chromebooks.html')" target="_blank" rel="noopener">
    <span class="resource-icon">💻</span>
    <div>
      <strong>Web App: Diana Interactiva (Atletisme)</strong>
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
  <a class="resource-card" :href="$withBase('/recursos/colpbol/Pissarra_Estrategia_Rols_Colpbol.html')" target="_blank" rel="noopener">
    <span class="resource-icon">📋</span>
    <div>
      <strong>Pissarra d'Estratègia i Rols de Colpbol (A4)</strong>
      <small>Formació 1-2-1, coavaluació Anti-Eixam i 5 targetes plastificables de gestos</small>
    </div>
  </a>
</div>
