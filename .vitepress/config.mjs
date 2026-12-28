import { defineConfig } from 'vitepress';

// Detecció automàtica de la ruta base per a GitHub Pages (ex: /portal-ef/) i entorn local (/)
const repoName = process.env.GITHUB_REPOSITORY ? process.env.GITHUB_REPOSITORY.split('/')[1] : '';
const isUserOrOrgSite = repoName.endsWith('.github.io');
const base = process.env.VITEPRESS_BASE || (process.env.GITHUB_ACTIONS && repoName && !isUserOrOrgSite ? `/${repoName}/` : '/');

export default defineConfig({
  title: "Portal EF · SdA Hub",
  description: "Hub docent de Situacions d'Aprenentatge d'Educació Física — Primària i Secundària (Decret 175/2022)",
  lang: 'ca',
  base,
  cleanUrls: false,
  srcExclude: ['README.md', 'PROJECT_STATUS.md', 'docs/**', '_privada/**'],
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}favicon.svg` }],
    ['link', { rel: 'icon', type: 'image/png', sizes: '32x32', href: `${base}favicon-32x32.png` }],
    ['link', { rel: 'apple-touch-icon', sizes: '180x180', href: `${base}apple-touch-icon.png` }],
    ['link', { rel: 'apple-touch-icon-precomposed', sizes: '180x180', href: `${base}apple-touch-icon-precomposed.png` }],
    ['link', { rel: 'manifest', href: `${base}manifest.webmanifest` }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    ['link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;600;700&family=Outfit:wght@500;600;700;800&display=swap' }],
    ['meta', { name: 'theme-color', content: '#1e3a8a' }],
    ['meta', { name: 'apple-mobile-web-app-capable', content: 'yes' }],
    ['meta', { name: 'apple-mobile-web-app-title', content: 'Portal EF' }],
    ['meta', { name: 'application-name', content: 'Portal EF' }],
    ['meta', { name: 'apple-mobile-web-app-status-bar-style', content: 'black-translucent' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: "Portal EF · SdA Hub | Educació Física (Decret 175/2022)" }],
    ['meta', { property: 'og:description', content: "Portal docent Mobile-First de Situacions d'Aprenentatge d'Educació Física amb sessions a peu de pista, web apps per a Chromebooks, imprimibles A4 i paquets iDoceo." }],
    ['meta', { property: 'og:url', content: 'https://elcordones.github.io/portal-ef/' }],
    ['meta', { property: 'og:image', content: 'https://elcordones.github.io/portal-ef/docs/screenshots/home-light.png' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }]
  ],

  themeConfig: {
    siteTitle: '🏅 Portal EF · SdA Hub',
    logo: {
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#1e3a8a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><line x1="4.93" y1="4.93" x2="9.17" y2="9.17"/><line x1="14.83" y1="14.83" x2="19.07" y2="19.07"/><line x1="14.83" y1="9.17" x2="19.07" y2="4.93"/><line x1="4.93" y1="19.07" x2="9.17" y2="14.83"/></svg>'
    },

    nav: [
      { text: 'Inici', link: '/' },
      {
        text: '📚 Situacions d\'Aprenentatge',
        items: [
          {
            text: '🟦 Cicle Superior · Bloc Biennal A (5è i 6è)',
            items: [
              { text: '🏀 SdA 1 · Korfbal Coeducatiu (8 Sessions)', link: '/korfbal/' },
              { text: '🏃 SdA 2 · Atletisme Cooperatiu (10 Sessions)', link: '/atletisme/' },
              { text: '🤸 SdA 3 · Acrosport Cooperatiu (8 Sessions)', link: '/acrosport/' },
              { text: '❤️ SdA 4 · Salut i Energia Lúdica (6 Sessions)', link: '/salut/' }
            ]
          },
          {
            text: '🟧 Cicle Superior · Bloc Biennal B (5è i 6è)',
            items: [
              { text: '🏐 SdA 5 · Colpbol Coeducatiu (8 Sessions)', link: '/colpbol/' }
            ]
          },
          {
            text: '🗂️ Navegació Global',
            items: [
              { text: '🔎 Explorar Catàleg i Blocs Biennals', link: '/#cataleg-sda' }
            ]
          }
        ]
      },
      {
        text: '🛠️ Web Apps i Recursos',
        items: [
          { text: '🧭 Centre de Recursos Complet (Amb Filtres)', link: '/recursos/' },
          { text: '💻 Web Apps Interactives i Simuladors', link: '/recursos/#web-apps' },
          { text: '🖨️ Imprimibles DIN-A4 i Gamificació', link: '/recursos/#imprimibles' },
          { text: '📊 Paquets iDoceo (.xlsx / .csv)', link: '/recursos/#idoceo' },
          { text: '📋 Guies Google Docs i Apps Script', link: '/recursos/#guies' }
        ]
      },
      { text: '🚀 Guia del Portal', link: '/ARQUITECTURA_I_GUIA_PORTAL_WEB' }
    ],

    sidebar: {
      '/korfbal/': [
        {
          text: '🏀 SdA 1: Korfbal Coeducatiu',
          collapsed: false,
          items: [
            { text: 'Visió General i Context', link: '/korfbal/' },
            { text: 'Programació i Criteris (175/2022)', link: '/korfbal/programacio' },
            { text: 'Mesures DUA i Inclusió', link: '/korfbal/dua-metodologia' },
            { text: 'Àlbum i Cartes Tàctiques (TCG)', link: '/korfbal/materials' },
            { text: 'Avaluació, Rúbrica i iDoceo', link: '/korfbal/avaluacio' }
          ]
        },
        {
          text: '⏱️ Sessions a Peu de Pista (S1–S8)',
          collapsed: false,
          items: [
            { text: 'S1 (60\'): Pilota torre i 4 quadrants', link: '/korfbal/sessions/sessio-01' },
            { text: 'S2 (45\'): Estrella dinàmica i Borg', link: '/korfbal/sessions/sessio-02' },
            { text: 'S3 (60\'): Tir 360° i Ringo-Korfbal', link: '/korfbal/sessions/sessio-03' },
            { text: 'S4 (45\'): Regla del Defensat i 2x2', link: '/korfbal/sessions/sessio-04' },
            { text: 'S5 (60\'): Doorloopbal i Poste Mestre', link: '/korfbal/sessions/sessio-05' },
            { text: 'S6 (45\'): Les 2 zones i arbitratge', link: '/korfbal/sessions/sessio-06' },
            { text: 'S7 (60\'): Lliga 4x4 i iDoceo', link: '/korfbal/sessions/sessio-07' },
            { text: 'S8 (45\'): Torneig "Tothom Suma!"', link: '/korfbal/sessions/sessio-08' }
          ]
        }
      ],

      '/atletisme/': [
        {
          text: '🏃 SdA 2: Atletisme Cooperatiu',
          collapsed: false,
          items: [
            { text: 'Visió General i Context', link: '/atletisme/' },
            { text: 'Programació i Criteris (175/2022)', link: '/atletisme/programacio' },
            { text: 'Mesures DUA i Seguretat', link: '/atletisme/dua-metodologia' },
            { text: 'Passaport, Web Apps i Imprimibles', link: '/atletisme/materials' },
            { text: 'Avaluació, Rúbrica i iDoceo', link: '/atletisme/avaluacio' }
          ]
        },
        {
          text: '⏱️ Sessions a Peu de Pista (S1–S10)',
          collapsed: false,
          items: [
            { text: 'S1 (60\'): Equips i velocitat de reacció', link: '/atletisme/sessions/sessio-01' },
            { text: 'S2 (45\'): Franqueig rítmic de gomes (3p)', link: '/atletisme/sessions/sessio-02' },
            { text: 'S3 (60\'): Relleus (HOP!) i coavaluació', link: '/atletisme/sessions/sessio-03' },
            { text: 'S4 (45\'): Dosificació aeròbica i Borg', link: '/atletisme/sessions/sessio-04' },
            { text: 'S5 (60\'): Salt de llargada i triple salt', link: '/atletisme/sessions/sessio-05' },
            { text: 'S6 (45\'): Salt en tisora i llevapors', link: '/atletisme/sessions/sessio-06' },
            { text: 'S7 (60\'): Vòrtex xiulador i paràbola 45°', link: '/atletisme/sessions/sessio-07' },
            { text: 'S8 (45\'): Pilota medicinal i Para-Atletisme', link: '/atletisme/sessions/sessio-08' },
            { text: 'S9 (60\'): El Gran Míting Cooperatiu', link: '/atletisme/sessions/sessio-09' },
            { text: 'S10 (45\'): Diana Chromebooks i cloenda', link: '/atletisme/sessions/sessio-10' }
          ]
        }
      ],

      '/recursos/': [
        {
          text: '🛠️ Centre de Web Apps i Recursos',
          collapsed: false,
          items: [
            { text: '🧭 Tots els Recursos (Amb Filtres)', link: '/recursos/' },
            { text: '💻 Web Apps i Simuladors', link: '/recursos/#web-apps' },
            { text: '🖨️ Imprimibles DIN-A4 i Gamificació', link: '/recursos/#imprimibles' },
            { text: '📊 Paquets iDoceo (.xlsx / .csv)', link: '/recursos/#idoceo' },
            { text: '📋 Guies Google Docs i Scripts', link: '/recursos/#guies' }
          ]
        },
        {
          text: '📚 Anar a les Situacions d\'Aprenentatge',
          collapsed: false,
          items: [
            { text: '🏀 SdA 1 · Korfbal Coeducatiu (Bloc A)', link: '/korfbal/' },
            { text: '🏃 SdA 2 · Atletisme Cooperatiu (Bloc A)', link: '/atletisme/' },
            { text: '🤸 SdA 3 · Acrosport Cooperatiu (Bloc A)', link: '/acrosport/' },
            { text: '❤️ SdA 4 · Salut i Energia Lúdica (Bloc A)', link: '/salut/' },
            { text: '🏐 SdA 5 · Colpbol Coeducatiu (Bloc B)', link: '/colpbol/' }
          ]
        }
      ],

      '/salut/': [
        {
          text: '❤️ SdA 4: Reptes de Salut i Energia',
          collapsed: false,
          items: [
            { text: 'Visió General i Context', link: '/salut/' },
            { text: 'Programació i Criteris (175/2022)', link: '/salut/programacio' },
            { text: 'Mesures DUA i Zero Eliminació', link: '/salut/dua-metodologia' },
            { text: 'Targetes d\'Estació i Diari Borg', link: '/salut/materials' },
            { text: 'Avaluació, Rúbrica i iDoceo', link: '/salut/avaluacio' }
          ]
        },
        {
          text: '⏱️ Sessions a Peu de Pista (S1–S6)',
          collapsed: false,
          items: [
            { text: 'S1 (60\'): Borg, Pols i Mocador', link: '/salut/sessions/sessio-01' },
            { text: 'S2 (45\'): Cues, Corda i Cèrcol', link: '/salut/sessions/sessio-02' },
            { text: 'S3 (60\'): Gerres i Arbre de Punxes', link: '/salut/sessions/sessio-03' },
            { text: 'S4 (45\'): Policies, Cara/Creu i Core', link: '/salut/sessions/sessio-04' },
            { text: 'S5 (60\'): Castell i 5 Estacions', link: '/salut/sessions/sessio-05' },
            { text: 'S6 (45\'): Gimcana i Diari Borg', link: '/salut/sessions/sessio-06' }
          ]
        }
      ],

      '/acrosport/': [
        {
          text: '🤸 SdA 3: Acrosport Cooperatiu',
          collapsed: false,
          items: [
            { text: 'Visió General i Context', link: '/acrosport/' },
            { text: 'Programació i Criteris (175/2022)', link: '/acrosport/programacio' },
            { text: 'Mesures DUA i Seguretat', link: '/acrosport/dua-metodologia' },
            { text: 'Làmines, Rols i Google Forms', link: '/acrosport/materials' },
            { text: 'Avaluació, Rúbrica i iDoceo', link: '/acrosport/avaluacio' }
          ]
        },
        {
          text: '⏱️ Sessions a Peu de Pista (S1–S8)',
          collapsed: false,
          items: [
            { text: 'S1 (60\'): Seguretat, preses i parelles 1', link: '/acrosport/sessions/sessio-01' },
            { text: 'S2 (45\'): Exploració parelles i Chromebook', link: '/acrosport/sessions/sessio-02' },
            { text: 'S3 (60\'): Els 3 rols i trios inicials', link: '/acrosport/sessions/sessio-03' },
            { text: 'S4 (45\'): Trios avançats i 1r Forms', link: '/acrosport/sessions/sessio-04' },
            { text: 'S5 (60\'): Piràmides en grups de 4', link: '/acrosport/sessions/sessio-05' },
            { text: 'S6 (45\'): Grans figures de 5 i Forms', link: '/acrosport/sessions/sessio-06' },
            { text: 'S7 (60\'): Enllaços, música i assaig', link: '/acrosport/sessions/sessio-07' },
            { text: 'S8 (45\'): Gala Final i Diana', link: '/acrosport/sessions/sessio-08' }
          ]
        }
      ],

      '/colpbol/': [
        {
          text: '🏐 SdA 5: Colpbol Coeducatiu (Bloc B)',
          collapsed: false,
          items: [
            { text: 'Visió General i Infografia', link: '/colpbol/' },
            { text: 'Programació i Criteris (175/2022)', link: '/colpbol/programacio' },
            { text: 'Mesures DUA i Pla B Interior', link: '/colpbol/dua-metodologia' },
            { text: 'Regles, Rols i Estratègia', link: '/colpbol/materials' },
            { text: 'Avaluació, Rúbrica i iDoceo', link: '/colpbol/avaluacio' }
          ]
        },
        {
          text: '⏱️ Sessions a Peu de Pista (S1–S8)',
          collapsed: false,
          items: [
            { text: 'S1 (60\'): De la mà al peu i palmell obert', link: '/colpbol/sessions/sessio-01' },
            { text: 'S2 (45\'): Ocupació d\'espai «Stop & Go»', link: '/colpbol/sessions/sessio-02' },
            { text: 'S3 (60\'): 1 Sol Toc i Partit de Poders x3', link: '/colpbol/sessions/sessio-03' },
            { text: 'S4 (45\'): Porter/a i serveis explosius', link: '/colpbol/sessions/sessio-04' },
            { text: 'S5 (60\'): Temps Mort, Estratègia i Pla B', link: '/colpbol/sessions/sessio-05' },
            { text: 'S6 (45\'): Mà no dominant i feedback', link: '/colpbol/sessions/sessio-06' },
            { text: 'S7 (60\'): Lliga «Viu el Colpbol» (iDoceo)', link: '/colpbol/sessions/sessio-07' },
            { text: 'S8 (45\'): Gran Final, Túnel i Diana', link: '/colpbol/sessions/sessio-08' }
          ]
        }
      ]
    },

    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: {
                buttonText: 'Cercar a les SdA',
                buttonAriaLabel: 'Cercar a les SdA'
              },
              modal: {
                noResultsText: 'No s\'han trobat resultats per a',
                resetButtonTitle: 'Netejar cerca',
                footer: {
                  selectText: 'per seleccionar',
                  navigateText: 'per navegar',
                  closeText: 'per tancar'
                }
              }
            }
          }
        }
      }
    },

    docFooter: {
      prev: 'Sessió / Pàgina anterior',
      next: 'Següent sessió / pàgina'
    },

    outline: {
      level: [2, 3],
      label: 'En aquesta pàgina'
    },

    returnToTopLabel: 'Tornar a dalt',
    sidebarMenuLabel: 'Menú de la SdA',
    darkModeSwitchLabel: 'Tema visual'
  }
});
