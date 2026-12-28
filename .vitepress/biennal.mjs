// ============================================================================
// 📌 CONFIGURACIÓ CENTRAL DE BLOCS BIENNALS (Cicle Superior: 5è i 6è)
// Per canviar qualsevol SdA de bloc a tot el portal, canvia 'A' per 'B' (o viceversa).
// Perquè el portal s'obri per defecte filtrat en un bloc concret, canvia BLOC_CURS_DEFECTE a 'A' o 'B'.
// ============================================================================

export const BLOC_CURS_DEFECTE = 'all'; // 'all' | 'A' | 'B'

export const SDA_BLOCS = {
  korfbal: 'A',
  atletisme: 'A',
  acrosport: 'A',
  salut: 'A',
  colpbol: 'B'
};

export const SDA_NAV_ITEMS = [
  { id: 'korfbal', text: '🏀 SdA 1 · Korfbal Coeducatiu (8 Sessions)', shortText: '🏀 SdA 1 · Korfbal Coeducatiu', link: '/korfbal/' },
  { id: 'atletisme', text: '🏃 SdA 2 · Atletisme Cooperatiu (10 Sessions)', shortText: '🏃 SdA 2 · Atletisme Cooperatiu', link: '/atletisme/' },
  { id: 'acrosport', text: '🤸 SdA 3 · Acrosport Cooperatiu (8 Sessions)', shortText: '🤸 SdA 3 · Acrosport Cooperatiu', link: '/acrosport/' },
  { id: 'salut', text: '❤️ SdA 4 · Salut i Energia Lúdica (6 Sessions)', shortText: '❤️ SdA 4 · Salut i Energia Lúdica', link: '/salut/' },
  { id: 'colpbol', text: '🏐 SdA 5 · Colpbol Coeducatiu (8 Sessions)', shortText: '🏐 SdA 5 · Colpbol Coeducatiu', link: '/colpbol/' }
];

export const BIENNAL_MAP_ITEMS = [
  { id: 'salut', title: '❤️ SdA 4 · Salut i Energia (6 s.)', link: '/salut/', operational: true, defaultBloc: 'A' },
  { id: 'korfbal', title: '🏀 SdA 1 · Korfbal Coeducatiu (8 s.)', link: '/korfbal/', operational: true, defaultBloc: 'A' },
  { id: 'acrosport', title: '🤸 SdA 3 · Acrosport Cooperatiu (8 s.)', link: '/acrosport/', operational: true, defaultBloc: 'A' },
  { id: 'badminton', title: '🏸 Bàdminton Cooperatiu (8 s.)', link: null, operational: false, defaultBloc: 'A' },
  { id: 'atletisme', title: '🏃 SdA 2 · Atletisme Cooperatiu (10 s.)', link: '/atletisme/', operational: true, defaultBloc: 'A' },
  { id: 'esquema', title: '🧭 Esquema Corporal, Espai-Temps i Cohesió CS (6 s.)', link: null, operational: false, defaultBloc: 'B' },
  { id: 'colpbol', title: '🏐 SdA 5 · Colpbol Coeducatiu (8 s.)', link: '/colpbol/', operational: true, defaultBloc: 'B' },
  { id: 'malabars', title: '🎪 Malabars en Acció i Circ Sostenible (8 s.)', link: null, operational: false, defaultBloc: 'B' },
  { id: 'expressio', title: '🎭 El Cos Parla: Teatre de Gestos (8 s.)', link: null, operational: false, defaultBloc: 'B' },
  { id: 'handbol', title: '🤾 Mini-Handbol Inclusiu 4x4 (8 s.)', link: null, operational: false, defaultBloc: 'B' }
];
