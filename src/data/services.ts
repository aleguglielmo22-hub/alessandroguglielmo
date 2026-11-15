import type { L10n } from '../i18n'

export type Service = {
  id: string
  /** Numero grande mostrato nella card */
  number: string
  title: L10n
  description: L10n
  /**
   * PREZZO — oggi `null` per tutti: la card non mostra nulla.
   * Per attivare la vendita basta valorizzarlo, es. `price: { it: 'da 250 €', en: 'from €250' }`.
   * Nessuna modifica al JSX è necessaria.
   */
  price: L10n | null
  /** CTA specifica della card, mostrata solo se presente (es. { it: 'Richiedi', en: 'Request' }) */
  cta: L10n | null
}

export const services: Service[] = [
  {
    id: 'team-studio',
    number: '01',
    title: { it: 'Team Studio', en: 'Team Studio' },
    description: {
      it: 'Studio completo dei prossimi avversari attraverso la visione di 3-6 partite. Report testuale e/o video con focus su fase offensiva, difensiva, transizioni e palle inattive. Pensato per staff tecnici che vogliono preparare le partite con un vantaggio informativo.',
      en: 'A complete study of upcoming opponents based on 3-6 matches. Written and/or video report focused on the attacking phase, defensive phase, transitions and set pieces. Built for coaching staff who want to prepare matches with an informational edge.',
    },
    price: null,
    cta: null,
  },
  {
    id: 'player-analysis',
    number: '02',
    title: { it: 'Player Analysis', en: 'Player Analysis' },
    description: {
      it: 'Analisi approfondita di singoli calciatori con report che evidenzia caratteristiche fisiche, tecniche e tattiche, punti di forza e aree di miglioramento. Il servizio è disponibile sia per club, società e agenzie — a supporto di decisioni di mercato e preparazione tattica — sia direttamente con il calciatore, attraverso consulenze one-to-one mirate a lavorare sugli aspetti specifici del suo gioco.',
      en: "An in-depth analysis of individual players, with a report covering physical, technical and tactical attributes, strengths and areas to improve. Available both to clubs and agencies — supporting recruitment decisions and tactical preparation — and directly to players, through one-to-one consultancy targeting specific aspects of their game.",
    },
    price: null,
    cta: null,
  },
  {
    id: 'match-studio',
    number: '03',
    title: { it: 'Match Studio', en: 'Match Studio' },
    description: {
      it: 'Analisi video e scritte di singole partite o situazioni di gioco specifiche. Dallo studio della prestazione della propria squadra all\'analisi di fasi di gioco particolari, con report dettagliati e montaggi video con clip tagliate, annotazioni e grafica. Uno strumento concreto per lo staff tecnico per valutare ciò che ha funzionato e ciò che va migliorato.',
      en: 'Video and written analysis of individual matches or specific game situations. From studying your own team\'s performance to breaking down particular phases of play, with detailed reports and video edits featuring cut clips, annotations and graphics. A practical tool for coaching staff to assess what worked and what needs improving.',
    },
    price: null,
    cta: null,
  },
  {
    id: 'football-writing',
    number: '04',
    title: { it: 'Football Writing', en: 'Football Writing' },
    description: {
      it: 'Contenuti scritti di approfondimento tattico per testate giornalistiche, blog sportivi o comunicazione interna di club. Approccio professionale e dati a supporto.',
      en: 'In-depth written tactical content for media outlets, sports blogs or a club\'s internal communications. A professional approach, backed by data.',
    },
    price: null,
    cta: null,
  },
  {
    id: 'scouting-set-pieces',
    number: '05',
    title: { it: 'Scouting & Set Pieces DB', en: 'Scouting & Set Pieces DB' },
    description: {
      it: 'Consulenze personalizzate per l\'individuazione di profili di calciatori in linea con le esigenze del club e proposte mirate per il mercato. Database di soluzioni su calci piazzati — corner, punizioni e rimesse laterali — da studiare, adattare e implementare nel proprio sistema di gioco.',
      en: 'Tailored consultancy to identify player profiles that match the club\'s needs, with targeted recruitment proposals. Plus a database of set-piece solutions — corners, free kicks and throw-ins — ready to be studied, adapted and implemented within your own system of play.',
    },
    price: null,
    cta: null,
  },
]

/**
 * I MIEI PROGETTI — gli strumenti software costruiti per il lavoro quotidiano di analyst e staff.
 * Per aggiungerne uno: copia un oggetto. `link` è opzionale: se valorizzato compare «Scopri di più».
 */
export type Product = {
  id: string
  name: string
  /** Etichetta sopra il nome (es. «Web app») */
  kind: L10n
  tagline: L10n
  description: L10n
  features: L10n[]
  audience: L10n
  link: string | null
}

export const products: Product[] = [
  {
    id: 'ag-workspace',
    name: 'AG Workspace',
    kind: { it: 'Web app · Hub personale', en: 'Web app · Personal hub' },
    tagline: {
      it: "L'archivio di lavoro dell'analyst, in un unico posto.",
      en: "The analyst's working archive, all in one place.",
    },
    description: {
      it: 'Tutto il materiale che si accumula in una stagione — giocatori osservati, calci piazzati, esercitazioni, partite e clip — raccolto in un hub collegato e sempre consultabile, dal computer come dal telefono.',
      en: 'Everything that builds up over a season — players scouted, set pieces, drills, matches and clips — gathered into one connected hub you can search anytime, from desktop or phone.',
    },
    features: [
      {
        it: 'Scouting con storico: ogni osservazione è datata, così si legge l’evoluzione di un profilo e non solo una fotografia.',
        en: 'Scouting with history: every observation is dated, so you see how a profile evolves, not just a snapshot.',
      },
      {
        it: 'Database dei calci piazzati e catalogo delle esercitazioni, collegati ai giocatori e alle partite.',
        en: 'Set-piece database and drill catalogue, linked to players and matches.',
      },
      {
        it: 'Cloud che cataloga partite, clip e documenti tramite link: i video pesanti restano dove sono.',
        en: 'A cloud that catalogues matches, clips and documents through links: heavy videos stay where they are.',
      },
      {
        it: 'Ricerca globale (⌘K) e installazione sul telefono come una vera app.',
        en: 'Global search (⌘K) and installable on your phone like a real app.',
      },
    ],
    audience: {
      it: 'Match analyst e scout che vogliono smettere di cercare materiali sparsi tra cartelle, fogli e chat.',
      en: 'Match analysts and scouts who are tired of hunting for material scattered across folders, spreadsheets and chats.',
    },
    link: null,
  },
  {
    id: 'ag-studio',
    name: 'AG Studio',
    kind: { it: 'App per Mac · Codifica video', en: 'Mac app · Video coding' },
    tagline: {
      it: 'Codificare, rivedere e analizzare le partite, su Mac.',
      en: 'Code, review and analyse matches, on Mac.',
    },
    description: {
      it: 'Il programma con cui codifico le partite, pensato come alternativa a LiveTag Pro, VideoMatch e Hudl Sportscode e costruito attorno al modo in cui lavora davvero un match analyst.',
      en: 'The program I use to code matches, designed as an alternative to LiveTag Pro, VideoMatch and Hudl Sportscode and built around how a match analyst really works.',
    },
    features: [
      {
        it: 'Codifica manuale: decide l’analyst, nessun tracciamento automatico. Gli eventi chiave si mettono in rilievo con le stelle.',
        en: 'Manual coding: the analyst decides, no automatic tracking. Key events are highlighted with stars.',
      },
      {
        it: 'Archivio, partita, codifica, ricerca ed export, analisi, video e disegno, pannello personalizzabile.',
        en: 'Archive, match, coding, search and export, analysis, video and drawing, customisable panel.',
      },
      {
        it: 'Importa il lavoro già fatto con altri software di tagging.',
        en: 'Imports work already done in other tagging software.',
      },
      {
        it: 'Dati sì, video no: i video restano sul tuo Mac, nell’archivio solo i dati della partita. Stesso account di AG Workspace.',
        en: 'Data yes, video no: videos stay on your Mac, the archive keeps only match data. Same account as AG Workspace.',
      },
    ],
    audience: {
      it: 'Analyst che oggi codificano con altri software e vogliono uno strumento unico, collegato al proprio archivio.',
      en: 'Analysts who code with other software today and want a single tool connected to their own archive.',
    },
    link: null,
  },
  {
    id: 'club-hub',
    name: 'Club Hub',
    kind: { it: 'Web app · Per i club', en: 'Web app · For clubs' },
    tagline: {
      it: 'Il lavoro della settimana, consegnato allo staff.',
      en: "The week's work, delivered to the staff.",
    },
    description: {
      it: 'La web app con cui l’analyst del club organizza la settimana e la consegna a staff tecnico e giocatori, seguendo il calendario di gara: dalla preparazione all’analisi post partita.',
      en: "The web app a club's analyst uses to organise the week and deliver it to coaching staff and players, following the match calendar: from preparation to post-match analysis.",
    },
    features: [
      {
        it: 'Preparazione della gara, analisi post gara, clip, piazzati e materiali per i giocatori in un unico ambiente.',
        en: 'Match preparation, post-match analysis, clips, set pieces and player materials in a single place.',
      },
      {
        it: 'Consegne scandite sui giorni di gara (da MD-4 a MD+1), con scadenze visibili.',
        en: 'Deliveries paced on matchdays (MD-4 to MD+1), with visible deadlines.',
      },
      {
        it: 'Link personali per i giocatori e link di condivisione per lo staff.',
        en: 'Personal links for players and sharing links for the staff.',
      },
      {
        it: 'Accessi con ruoli distinti e dati separati per ogni club.',
        en: 'Role-based access and data kept separate for each club.',
      },
    ],
    audience: {
      it: 'Club che vogliono un canale ordinato e riservato tra analyst e staff, per tutta la stagione.',
      en: 'Clubs that want an organised, private channel between analyst and staff, all season long.',
    },
    link: null,
  },
]
