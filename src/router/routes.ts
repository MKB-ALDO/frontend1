import type { RouteRecordRaw } from 'vue-router'


const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    component: () => import('pages/login.vue'),
  },
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '', component: () => import('pages/index.vue') },
      { path: 'changeDetails', component: () => import('pages/changeDetails.vue') },
      { path: 'riskAssessment', component: () => import('pages/RiskAssessment.vue') },
      { path: 'changeImpactEvaluation', component: () => import('pages/changeImpactEvaluation.vue') },
      { path: 'profile', component: () => import('pages/profile.vue') },
      { path: 'approvalRejectionSignOff', component: () => import('pages/approveRejectSignOff.vue') },
      { path: 'implementation', component: () => import('pages/implementation.vue') },
    ],
  },
  {
    path: '/signUp',
    component: () => import('pages/signUp.vue'),
  },
  {
    path: '/forgotPassword',
    component: () => import('pages/forgotPassword.vue'),
  },
  {
    path: '/token',
    component: () => import('pages/token.vue'),
  },
  {
    path: '/resetPassword',
    component: () => import('pages/resetPassword.vue'),
  },
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue'),
  },
  {
    path: '/sample',
    component: () => import('pages/sample.vue'),
  },
]

export default routes
