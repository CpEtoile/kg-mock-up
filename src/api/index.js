/**
 * ============================================================================
 *  API LAYER — THE INTEGRATION SEAM
 * ============================================================================
 *
 *  DEV TEAM: this module is the ONLY place the UI talks to data. Every view and
 *  component imports from here — never from mockData.js directly. To plug the
 *  real backend:
 *
 *    1. Replace each function body with a real HTTP call (fetch/axios) to the
 *       endpoint noted in its @endpoint tag.
 *    2. Keep the RETURN SHAPE identical to what the mock returns (documented per
 *       function). If a shape must change, update the consuming view too.
 *    3. Delete src/api/mockData.js once nothing here imports it.
 *
 *  All functions are async and return Promises, so swapping in real network
 *  calls requires no change in the views (they already `await`).
 *
 *  A small artificial latency (`delay`) simulates network round-trips so the
 *  loading states in the UI are exercised. Remove it when going live.
 * ============================================================================
 */

import * as mock from './mockData.js'

const LATENCY_MS = 180
const delay = (ms = LATENCY_MS) => new Promise((r) => setTimeout(r, ms))
// Deep clone so views can't mutate the shared mock fixtures by reference.
const clone = (v) => JSON.parse(JSON.stringify(v))

/* ---- Reference data ------------------------------------------------------ */

/** @endpoint GET /api/reference/languages -> string[] */
export async function getLanguages() {
  await delay(40)
  return clone(mock.LANGUAGES)
}

/** @endpoint GET /api/session -> { name, initials, role }, plus environment label */
export async function getSession() {
  await delay(40)
  return { user: clone(mock.CURRENT_USER), environment: mock.ENVIRONMENT }
}

/* ---- Taxonomy tree ------------------------------------------------------- */

/**
 * @endpoint GET /api/taxonomies
 * -> Array<{ id, type:'scheme', prefLabel, classes:string[] }>
 */
export async function getTaxonomies() {
  await delay()
  return clone(mock.TAXONOMIES)
}

/**
 * Children of a node (scheme or concept). Lazy-loaded as the tree expands.
 * @endpoint GET /api/nodes/:nodeId/children
 * -> Array<{ id, label, children:[] }>  (children empty = load on expand)
 */
export async function getChildren(nodeId) {
  await delay()
  return clone(mock.CONCEPT_TREE[nodeId] || [])
}

/* ---- Concept ------------------------------------------------------------- */

/**
 * @endpoint GET /api/concepts/:conceptId
 * -> full concept object (see mockData CONCEPTS['c-bois'] for the shape:
 *    prefLabels, altLabels, hiddenLabels, definitions, scopeNote,
 *    incoming/outgoingRelations, history, classes, uri)
 */
export async function getConcept(conceptId) {
  await delay()
  const c = mock.CONCEPTS[conceptId]
  if (!c) throw new Error(`Concept ${conceptId} not found`)
  return clone(c)
}

/**
 * @endpoint PATCH /api/concepts/:conceptId/labels  { prefLabels, altLabels, hiddenLabels }
 * -> updated concept. Mock: echoes payload back.
 */
export async function saveConceptLabels(conceptId, payload) {
  await delay()
  return { ok: true, conceptId, ...clone(payload) }
}

/**
 * @endpoint PATCH /api/concepts/:conceptId/definitions  { definitions, scopeNote }
 * -> updated concept. Mock: echoes payload back.
 */
export async function saveConceptDefinitions(conceptId, payload) {
  await delay()
  return { ok: true, conceptId, ...clone(payload) }
}

/**
 * @endpoint POST /api/concepts  { parentId, ontologyClass, prefLabels, definition }
 * -> created concept { id, ... }. Mock: returns a fake id.
 */
export async function createConcept(payload) {
  await delay()
  return { ok: true, id: `c-new-${Date.now()}`, ...clone(payload) }
}

/**
 * @endpoint POST /api/concepts/:conceptId/relations
 *   { direction:'incoming'|'outgoing', predicate, targetConceptId }
 * -> created relation. Mock: echoes back.
 */
export async function createRelation(conceptId, payload) {
  await delay()
  return { ok: true, conceptId, ...clone(payload) }
}

/* ---- Concept scheme ------------------------------------------------------ */

/**
 * @endpoint GET /api/schemes/:schemeId
 * -> { id, prefLabel, uri, classes, titles:{ [lang]:string }, definitions }
 */
export async function getScheme(schemeId) {
  await delay()
  const s = mock.SCHEME_DETAIL[schemeId]
  if (!s) throw new Error(`Scheme ${schemeId} not found`)
  return clone(s)
}

/**
 * @endpoint POST /api/schemes  { titleFr, ontologyClass, titles:{[lang]} }
 * -> created scheme { id, ... }
 */
export async function createTaxonomy(payload) {
  await delay()
  return { ok: true, id: `scheme-new-${Date.now()}`, ...clone(payload) }
}

/* ---- History ------------------------------------------------------------- */

/**
 * @endpoint GET /api/history?scope=global|concept:<id>&type=<eventType>
 * -> Array<{ resource, event, datetime, author }>
 */
export async function getHistory({ scope = 'global' } = {}) {
  await delay()
  if (scope.startsWith('concept:')) {
    const id = scope.split(':')[1]
    return clone(mock.CONCEPTS[id]?.history || [])
  }
  return clone(mock.HISTORY)
}

/* ---- Search -------------------------------------------------------------- */

/**
 * Concept-only search (this tool has no product/SKU search — taxonomy & ontology
 * scope only).
 * @endpoint GET /api/search?q=<term> -> { concepts: Array<{id,label,path,class}> }
 */
export async function searchConcepts(term) {
  await delay(120)
  const results = [
    { id: 'c-chaud', label: 'Chaudière', path: 'Nature de produit › Chauffage', class: 'ADEO:NatureOfProduct' },
    { id: 'c-bois', label: 'Chaudière à bois', path: 'Nature de produit › Chauffage › Chaudière', class: 'ADEO:ProductSet' },
    { id: 'c-fioul', label: 'Chaudière à fioul', path: 'Nature de produit › Chauffage › Chaudière', class: 'ADEO:ProductSet' },
    { id: 'c-conn', label: 'Chaudière Connecté', path: 'Nature de produit › Chauffage › Chaudière', class: 'ADEO:NatureOfProduct' },
  ]
  const q = (term || '').toLowerCase()
  return { concepts: q ? results.filter((r) => r.label.toLowerCase().includes(q)) : results }
}

/* ---- Suggestions --------------------------------------------------------- */

/**
 * @endpoint GET /api/suggestions/:queue   queue = relations|suppression|creation|aiProposals
 * -> Array (shape depends on queue; see mockData.SUGGESTIONS)
 */
export async function getSuggestions(queue) {
  await delay()
  return clone(mock.SUGGESTIONS[queue] || [])
}

/** Counts for the tab badges. @endpoint GET /api/suggestions/counts */
export async function getSuggestionCounts() {
  await delay(60)
  return {
    relations: mock.SUGGESTIONS.relations.length,
    suppression: 12,
    creation: 24,
    aiProposals: mock.SUGGESTIONS.aiProposals.length,
  }
}

/**
 * @endpoint POST /api/suggestions/suppression  { conceptId, reason, priority, equivalent, comment }
 * -> created suggestion
 */
export async function suggestSuppression(payload) {
  await delay()
  return { ok: true, id: `ss-new-${Date.now()}`, ...clone(payload) }
}

/**
 * @endpoint POST /api/suggestions/:queue/:id/decision
 *   { language, decision:'approved'|'rejected', comment }
 * Records one BU's vote on a suggestion.
 */
export async function decideSuggestion(queue, id, payload) {
  await delay()
  return { ok: true, queue, id, ...clone(payload) }
}

/**
 * Final taxonomist action once all BUs voted.
 * @endpoint POST /api/suggestions/:queue/:id/:action   action = accept|reject
 */
export async function resolveSuggestion(queue, id, action) {
  await delay()
  return { ok: true, queue, id, action }
}

/**
 * @endpoint POST /api/suggestions/ai/:id/:action  action = accept|reject
 */
export async function resolveAiProposal(id, action) {
  await delay()
  return { ok: true, id, action }
}

/* ---- Ontology ------------------------------------------------------------ */

/** @endpoint GET /api/ontology/classes -> string[] */
export async function getOntologyClasses() {
  await delay()
  return clone(mock.ONTOLOGY_CLASSES)
}

/** @endpoint GET /api/ontology/relations -> string[] */
export async function getOntologyRelations() {
  await delay()
  return clone(mock.ONTOLOGY_RELATIONS)
}

/** @endpoint GET /api/ontology/classes/:name -> { label, definition } */
export async function getOntologyClass(name) {
  await delay()
  return clone(mock.ONTOLOGY_DETAIL.classes[name] || null)
}

/** @endpoint GET /api/ontology/relations/:name -> { label, description, llmDescription, subjectClass, targetClass } */
export async function getOntologyRelation(name) {
  await delay()
  return clone(mock.ONTOLOGY_DETAIL.relations[name] || null)
}

/** @endpoint POST /api/ontology/classes  { name, parentClass, definition, namingConvention } */
export async function createOntologyClass(payload) {
  await delay()
  return { ok: true, ...clone(payload) }
}

/** @endpoint PATCH /api/ontology/relations/:name  { description, llmDescription, subjectClass, targetClass } */
export async function saveOntologyRelation(name, payload) {
  await delay()
  return { ok: true, name, ...clone(payload) }
}

/* ---- AI assist ----------------------------------------------------------- */

/**
 * Generates a definition/label proposal for a concept. Returns text only; the UI
 * always shows AI output in a review state — nothing is applied server-side.
 * @endpoint POST /api/ai/generate  { conceptId, kind:'definition'|'prefLabel', language }
 * -> { text, model, confidence }
 */
export async function aiGenerate({ kind = 'definition', language = 'FR' } = {}) {
  await delay(600)
  const samples = {
    definition: 'Une chaudière à bois est un système de chauffage qui brûle du bois pour produire de l’eau chaude ou de la vapeur destinée au chauffage d’un bâtiment ou à l’eau chaude sanitaire. Elle se compose d’un foyer, d’un échangeur de chaleur et d’un système de régulation de la combustion.',
    prefLabel: 'Chaudière à bois',
  }
  return { text: samples[kind] || '', model: 'gpt', confidence: 0.9, language }
}

/* ---- Publication --------------------------------------------------------- */

/**
 * @endpoint GET /api/publication
 * -> { pendingChanges, workBase, buBases, buError, consumers, lastPublication, runs }
 */
export async function getPublication() {
  await delay()
  return clone(mock.PUBLICATION)
}

/**
 * @endpoint POST /api/publication/publish  { scope? }
 * Triggers a publication run.
 */
export async function publish(payload = {}) {
  await delay(400)
  return { ok: true, startedAt: '02/07/2026 12:00', ...clone(payload) }
}
