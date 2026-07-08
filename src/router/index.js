import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', redirect: '/taxonomies' },
  {
    path: '/taxonomies',
    name: 'taxonomies',
    component: () => import('../views/TaxonomiesView.vue'),
    children: [
      { path: '', name: 'taxonomies-home', component: () => import('../views/panels/HistoryHome.vue') },
      { path: 'scheme/:schemeId', name: 'scheme', component: () => import('../views/panels/SchemeDetail.vue'), props: true },
      {
        path: 'concept/:conceptId',
        name: 'concept',
        component: () => import('../views/panels/ConceptDetail.vue'),
        props: true,
        children: [
          { path: '', name: 'concept-details', component: () => import('../views/panels/concept/DetailsTab.vue'), props: true },
          { path: 'relationships', name: 'concept-relationships', component: () => import('../views/panels/concept/RelationshipsTab.vue'), props: true },
          { path: 'history', name: 'concept-history', component: () => import('../views/panels/concept/HistoryTab.vue'), props: true },
        ],
      },
    ],
  },
  { path: '/suggestions', name: 'suggestions', component: () => import('../views/SuggestionsView.vue') },
  { path: '/ontology', name: 'ontology', component: () => import('../views/OntologyView.vue') },
  { path: '/publication', name: 'publication', component: () => import('../views/PublicationView.vue') },
]

export default createRouter({
  history: createWebHistory(),
  routes,
})
