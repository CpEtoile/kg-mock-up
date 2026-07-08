/**
 * Mock data fixtures for the OPUS Taxonomy mockup.
 *
 * ⚠️ FOR THE DEV TEAM: this file is throwaway. Everything here is served by
 * src/api/index.js. When you wire the real backend, you delete this file and
 * make the functions in index.js call your endpoints instead. The *shapes*
 * below are the contract the UI relies on — keep them, or update the views.
 */

export const LANGUAGES = ['EN', 'FR', 'ES', 'IT', 'PL', 'PT', 'RO']

export const ONTOLOGY_CLASSES = [
  'ADEO:Brand', 'ADEO:ColorFamily', 'ADEO:Concept', 'ADEO:ConceptScheme',
  'ADEO:DIYActivity', 'ADEO:Effect', 'ADEO:Event', 'ADEO:Feature',
  'ADEO:HomePart', 'ADEO:HomeSpace', 'ADEO:Material', 'ADEO:Occupation',
  'ADEO:Packaging', 'ADEO:Pattern', 'ADEO:ProductFunction', 'ADEO:ProductSerie',
  'ADEO:ProductSet', 'ADEO:Project', 'ADEO:Shape', 'ADEO:Style',
  'ADEO:TargetMarket', 'ADEO:TechnicalDesignation', 'ADEO:Theme',
]

export const ONTOLOGY_RELATIONS = [
  'IS_ACCESSORY_FOR', 'IS_FOR', 'HAS_PART', 'IS_CONSUMABLE_FOR',
  'IS_NEEDED_FOR_INSTALLATION_OF', 'IS_COMPLEMENTARY_PRODUCT_FOR',
  'HAS_FEATURE', 'IS_MAIN_ENTITY_OF', 'BELONGS_TO_BRAND',
]

/* -------- Taxonomy schemes (roots of the tree) -------- */
export const TAXONOMIES = [
  'Designations techniques', 'DIYActivities', 'Elements de la maison',
  'Espace de la maison', 'Les couleurs', 'Les effets', 'Les features',
  'Les formes', 'Les matières', 'Les motifs', 'Les packaging', 'Les styles',
  'Marques', 'Nature de produit', 'ProductFunction', 'ProductSerie',
  'Projets', 'Thème',
].map((name, i) => ({
  id: `scheme-${i}`,
  type: 'scheme',
  prefLabel: `Taxonomie – ${name}`,
  classes: ['ADEO:ConceptScheme'],
}))

/* -------- A concept subtree (Nature de produit → Chauffage → Chaudière) -------- */
export const CONCEPT_TREE = {
  'scheme-13': [
    { id: 'c-acc', label: 'Accessoire', children: [] },
    { id: 'c-ext', label: 'Aménagement extérieur', children: [] },
    { id: 'c-int', label: 'Aménagement intérieur', children: [] },
    { id: 'c-camp', label: 'Camping', children: [] },
    {
      id: 'c-chauf', label: 'Chauffage', children: [
        { id: 'c-bouil', label: 'Bouillote', children: [] },
        {
          id: 'c-chaud', label: 'Chaudière', children: [
            { id: 'c-bois', label: 'Chaudière à bois', children: [] },
            { id: 'c-fioul', label: 'Chaudière à fioul', children: [] },
            { id: 'c-granu', label: 'Chaudière à granulés', children: [] },
            { id: 'c-conn', label: 'Chaudière Connecté', children: [] },
            { id: 'c-elec', label: 'Chaudière électrique', children: [] },
          ],
        },
        { id: 'c-appoint', label: 'Chauffage d’appoint', children: [] },
        { id: 'c-chem', label: 'Cheminée', children: [] },
      ],
    },
  ],
}

/* -------- One fully-detailed concept -------- */
export const CONCEPTS = {
  'c-bois': {
    id: 'c-bois',
    prefLabel: 'Chaudière à bois',
    uri: 'https://opus-adeo.poolparty.biz/COMMONTAXO/16387',
    classes: ['ADEO:NatureOfProduct', 'ADEO:Concept', 'ADEO:ProductSet'],
    schemeId: 'scheme-13',
    definitions: {
      EN: 'A wood-fired boiler is a heating system that burns wood to produce hot water or steam for heating a building or providing domestic hot water. It consists of a firebox where wood is burned, a heat exchanger to transfer heat to the water, and a system for controlling the combustion process. Wood boilers can be used as a primary or supplemental heating source in homes and other buildings, offering a renewable energy alternative.',
    },
    scopeNote: {},
    prefLabels: {
      EN: 'Wood-burning boiler', FR: 'Chaudière à bois', ES: 'Caldera de leña',
      IT: 'Caldaia a legna', PL: 'Kocioł na drewno', PT: 'Caldeira a lenha',
      RO: 'Centrala pe lemne',
    },
    altLabels: {
      PL: ['Bojler opalany drewnem'],
      PT: ['Caldeira a lenha para aquecimento central'],
      RO: ['Cazan pe lemne'],
    },
    hiddenLabels: { PL: ['Boiler'] },
    incomingRelations: [
      {
        predicate: 'IS_ACCESSORY_FOR',
        label: '… is an accessory for Chaudière à bois',
        items: [
          { label: 'Antigel', inherited: true, class: 'ADEO:NatureOfProduct' },
          { label: 'Désembouant', inherited: true, class: 'ADEO:NatureOfProduct' },
          { label: 'Flexible de gaz (3)', inherited: true, class: 'ADEO:NatureOfProduct', group: true },
          { label: 'Flexible eau', inherited: true, class: 'ADEO:NatureOfProduct' },
          { label: 'Flexible fioul', inherited: true, class: 'ADEO:NatureOfProduct' },
          { label: 'Inhibiteur', inherited: true, class: 'ADEO:NatureOfProduct' },
          { label: 'Soupape pour chaudière (2)', inherited: true, class: 'ADEO:NatureOfProduct', group: true },
          { label: 'Thermostat (8)', inherited: true, class: 'ADEO:NatureOfProduct', group: true },
          { label: 'Vase d’expansion de chauffe-eau', inherited: true, class: 'ADEO:NatureOfProduct' },
        ],
      },
      { predicate: 'HAS_PART', label: '… has as part Chaudière à bois', items: [] },
      { predicate: 'IS_CONSUMABLE_FOR', label: '… is a consumable for Chaudière à bois', items: [] },
    ],
    outgoingRelations: [
      { predicate: 'IS_ACCESSORY_FOR', label: 'Chaudière à bois is an accessory for …', items: [] },
      { predicate: 'HAS_DESTINATION', label: 'Chaudière à bois has as destination …', items: [] },
      { predicate: 'HAS_PART', label: 'Chaudière à bois has as part …', items: [] },
      { predicate: 'IS_CONSUMABLE_FOR', label: 'Chaudière à bois is a consumable for …', items: [] },
      { predicate: 'IS_NEEDED_FOR_INSTALLATION_OF', label: 'Chaudière à bois is needed for the installation of …', items: [] },
    ],
    history: [
      { resource: 'Chaudière à bois', event: 'Added “Cazan pe lemne” to alternative labels · RO', datetime: '06/05/2026 14:12', author: 'Gabriela DOBRESCU' },
      { resource: 'Chaudière à bois', event: 'Removed “caldera” from alternative labels · ES', datetime: '03/11/2025 09:41', author: 'JOSE CASTRO' },
    ],
  },
}

/* -------- Home / global history feed -------- */
export const HISTORY = [
  { resource: 'Connecté', event: 'Added “Conectado” to alternative labels · ES', datetime: '02/07/2026 10:50', author: 'JOSE CASTRO' },
  { resource: 'Connecté', event: 'Removed “Conectado” from preferred label · ES — added “Wifi” to preferred label · ES', datetime: '02/07/2026 10:50', author: 'JOSE CASTRO' },
  { resource: 'Plaque bitume pour toiture', event: 'Removed “Tejado caseta” from alternative labels · ES', datetime: '02/07/2026 10:43', author: 'JOSE CASTRO' },
  { resource: 'Tapis de décoration', event: 'Removed “alfombra de interior” from alternative labels · ES', datetime: '02/07/2026 09:53', author: 'JOSE CASTRO' },
  { resource: 'Organiseur de tiroir de cuisine', event: 'Added “Organiseur de tiroir” to alternative labels · FR', datetime: '02/07/2026 09:49', author: 'Camille GUEUX' },
  { resource: 'Parasol de plage', event: 'Deleted custom relation IS_FOR from concept “Beach”', datetime: '02/07/2026 09:49', author: 'Alexandre DELPLACE' },
  { resource: 'Arroseur', event: 'Added “Aspersor gazon” to alternative labels · RO', datetime: '02/07/2026 09:16', author: 'Gabriela DOBRESCU' },
  { resource: 'Parasol de plage', event: 'Added custom relation IS_FOR to concept “Beach”', datetime: '02/07/2026 08:59', author: 'NORBERT KOTOWSKI' },
  { resource: 'Tapis de décoration', event: 'Custom class changed from ADEO:NatureOfProduct to ADEO:ProductSet', datetime: '02/07/2026 08:57', author: 'Laura MOULLA' },
]

/* -------- Concept scheme detail (Nature de produit) -------- */
export const SCHEME_DETAIL = {
  'scheme-13': {
    id: 'scheme-13',
    prefLabel: 'Taxonomie – Nature de produit',
    uri: 'https://opus-adeo.poolparty.biz/COMMONTAXO/0',
    classes: ['ADEO:ConceptScheme'],
    definitions: {},
    titles: {
      EN: 'Taxonomy – Nature of product', FR: 'Taxonomie – Nature de produit',
      ES: 'Taxo – Tipo de producto', IT: 'Taxo – Natura del prodotto',
      PL: 'Taksonomia – Natura produktu', PT: 'Taxonomia – Natureza de produto',
      RO: 'Taxonomie – Natura produsului',
    },
  },
}

/* -------- Suggestions -------- */
const APPROVALS_ALL_OK = { FR: 'approved', ES: 'approved', IT: 'approved', PL: 'approved', PT: 'approved', RO: 'approved' }

export const SUGGESTIONS = {
  relations: [
    {
      id: 'sr-1', subject: 'Parasol de plage', struck: true, predicate: 'IS_FOR',
      target: 'Beach', suggestedBy: 'Alexandre DELPLACE – 20104344', score: '—',
    },
  ],
  suppression: [
    {
      id: 'ss-1', concept: 'Escalier en L', reason: 'contain a shape', equivalent: '—',
      comment: 'use the notion', suggestedBy: 'Hind BOUDLAY (20102621)', requestDate: '17/02/2026',
      approvals: { FR: 'approved', ES: 'approved', IT: 'approved', PL: 'approved', PT: 'rejected', RO: 'approved' },
      eta: 'pending', priority: 'low', finalNote: '-pt att added',
      classes: ['ADEO:Concept', 'ADEO:NatureOfProduct', 'ADEO:ProductSet'],
      comments: [
        { author: 'Camille GUEUX', matricule: '10219571', date: '18/02/2026', reply: true },
        { author: 'JOSE CASTRO', matricule: '30101523', date: '17/02/2026', text: 'Style taxo works fine' },
      ],
    },
    {
      id: 'ss-2', concept: 'Verrière en bois', reason: 'contain materials', equivalent: '—',
      comment: 'use the notions', suggestedBy: 'Hind BOUDLAY (20102621)', requestDate: '17/02/2026',
      approvals: APPROVALS_ALL_OK, eta: 'pending', priority: 'low', classes: ['ADEO:Concept'], comments: [],
    },
    {
      id: 'ss-3', concept: 'Applique murale pour enfant', reason: 'Taxo cleaning', equivalent: '—',
      comment: 'Style taxo works fine', suggestedBy: 'JOSE CASTRO (30101523)', requestDate: '17/02/2026',
      approvals: { FR: 'rejected', ES: 'approved', IT: 'approved', PL: 'rejected', PT: 'approved', RO: 'approved' },
      eta: 'pending', priority: 'low', classes: ['ADEO:Concept'], comments: [],
    },
  ],
  creation: [
    {
      id: 'sc-1', parent: 'Concrete powder', prefLabelEng: 'Stamped Concrete',
      context: 'Necessary to segment products', suggestedBy: 'LAURA GONZALEZ P (50000326)',
      requestDate: '07/04/2026',
      approvals: { FR: 'rejected', ES: 'approved', IT: 'approved', PL: 'approved', PT: 'approved', RO: 'approved' },
      eta: 'pending', priority: 'low', ontologyClass: 'ADEO:NatureOfProduct',
      englishDefinition: '“Stamped concrete is a continuous pavement whose surface is subjected to a stamping, texture and coloring process while the material is still fresh, allowing various natural materials such as stone, slate, tile or wood to be imitated with great realism. It is an ideal decorative and functional solution for outdoor areas, paths, pool perimeters and areas of high pedestrian or vehicle traffic.”',
      reason: 'Necessary to segment products', comment: 'Approved on “concepts request” sheet',
      finalNote: 'If we’re talking about only concrete powder in the pref label, I suggest: “Stamped concrete powder”.',
      comments: [{ author: 'Camille GUEUX', matricule: '10219571', date: '20/04/2026', reply: true }],
    },
    {
      id: 'sc-2', parent: 'Toilet stopcock', prefLabelEng: 'Angle stop valve for a washing machine or dishwasher',
      context: 'Segment products', suggestedBy: 'PAULO CONTENTE (90014843)', requestDate: '06/05/2026',
      approvals: { FR: 'pending', ES: 'approved', IT: 'approved', PL: 'rejected', PT: 'approved', RO: 'approved' },
      eta: 'pending', priority: 'medium', ontologyClass: 'ADEO:NatureOfProduct', comments: [],
    },
    {
      id: 'sc-3', parent: 'Taxonomy – Features', prefLabelEng: 'With real flowers',
      context: 'For choice keys', suggestedBy: 'Lucia Bailo (40043299)', requestDate: '21/05/2026',
      approvals: { FR: 'pending', ES: 'approved', IT: 'approved', PL: 'approved', PT: 'approved', RO: 'approved' },
      eta: 'pending', priority: 'low', ontologyClass: 'ADEO:Feature', comments: [],
    },
  ],
  aiProposals: [
    { id: 'ai-1', type: 'Definition · FR', concept: 'Chaudière hybride', proposal: '“Une chaudière hybride combine une chaudière à condensation et une pompe à chaleur…”', confidence: 'High · 0.92', level: 'success' },
    { id: 'ai-2', type: 'PrefLabel · ES', concept: 'Parasol de plage', proposal: 'Add “Sombrilla de playa” as Spanish preferred label', confidence: 'High · 0.89', level: 'success' },
    { id: 'ai-3', type: 'Label quality', concept: 'Chaudière à bois', proposal: '“Boiler” (EN alt) is too generic — move to hidden labels', confidence: 'Medium · 0.71', level: 'warning' },
  ],
}

/* -------- Ontology detail -------- */
export const ONTOLOGY_DETAIL = {
  classes: {
    'ADEO:Brand': {
      label: 'ADEO:Brand',
      definition: 'A Brand represents a commercial identity, recognized in the market, under which products and services are grouped, marketed and warranted. Brand concepts are used to attach products to their commercial origin and to support brand-level navigation and filtering.',
    },
  },
  relations: {
    HAS_PART: {
      label: 'HAS_PART',
      description: 'The relation HAS_PART expresses a structural composition link between two concepts. It indicates that one concept is composed of, or structurally includes, another concept as an integral component. The part contributes to the physical or logical structure of the whole and is essential in defining its composition. This relation must only be used when the linked concept represents a genuine structural component — not an accessory, enrichment, or usage-related element.',
      llmDescription: 'PRODUCT A is composed of PRODUCT B as an integral and non-optional structural component.',
      subjectClass: 'ADEO:ProductSet',
      targetClass: 'ADEO:ProductSet',
    },
  },
}

/* -------- Publication -------- */
export const PUBLICATION = {
  pendingChanges: 47,
  workBase: { engine: 'Neo4j', pending: 47 },
  buBases: [
    { code: 'FR', status: 'ok' }, { code: 'ES', status: 'ok' }, { code: 'IT', status: 'ok' },
    { code: 'PL', status: 'error' }, { code: 'PT', status: 'ok' }, { code: 'RO', status: 'ok' },
  ],
  buError: 'PL sync failed on 01/07 — 3 concepts pending retry',
  consumers: 10,
  lastPublication: { datetime: '01/07/2026 22:00', duration: '12 min', status: 'warning', statusLabel: 'Partial failure' },
  runs: [
    { date: '01/07/2026 22:00', scope: 'Full — all taxonomies', changes: '128 concepts · 40 rel · 12 suppr', status: 'warning', statusLabel: 'Partial failure', duration: '12 min', triggeredBy: 'Scheduled (nightly)' },
    { date: '30/06/2026 22:00', scope: 'Full — all taxonomies', changes: '96 concepts · 22 relations', status: 'success', statusLabel: 'Success', duration: '9 min', triggeredBy: 'Scheduled (nightly)' },
    { date: '30/06/2026 14:12', scope: 'Taxonomie – Les couleurs', changes: '4 concepts · 1 suppression', status: 'success', statusLabel: 'Success', duration: '2 min', triggeredBy: 'Hind BOUDLAY' },
    { date: '29/06/2026 22:00', scope: 'Full — all taxonomies', changes: '143 concepts · 61 relations', status: 'success', statusLabel: 'Success', duration: '11 min', triggeredBy: 'Scheduled (nightly)' },
  ],
}

export const CURRENT_USER = { name: 'Valentin Lemort', initials: 'VL', role: 'ADEO Taxonomist' }
export const ENVIRONMENT = 'ADS Production'
