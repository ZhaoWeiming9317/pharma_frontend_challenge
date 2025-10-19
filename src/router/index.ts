import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/drugs',
    },
    {
      path: '/drugs',
      name: 'DrugManagement',
      component: () => import('@/pages/DrugManagement/index.vue'),
      meta: {
        title: '药品管理',
      },
    },
    {
      path: '/pharmacies',
      name: 'PharmacyManagement',
      component: () => import('@/pages/PharmacyManagement/index.vue'),
      meta: {
        title: '药房管理',
      },
    },
    {
      path: '/prescriptions',
      name: 'PrescriptionManagement',
      component: () => import('@/pages/PrescriptionManagement/index.vue'),
      meta: {
        title: '处方管理',
      },
    },
    {
      path: '/audit-logs',
      name: 'AuditLogs',
      component: () => import('@/pages/AuditLogs/index.vue'),
      meta: {
        title: '审计日志',
      },
    },
  ],
})

export default router
