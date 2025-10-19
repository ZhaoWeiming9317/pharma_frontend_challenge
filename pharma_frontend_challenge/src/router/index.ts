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
      component: () => import('@/page/DrugManagement/index.vue'),
      meta: {
        title: '药品管理',
      },
    },
    {
      path: '/pharmacies',
      name: 'PharmacyManagement',
      component: () => import('@/page/PharmacyManagement/index.vue'),
      meta: {
        title: '药房管理',
      },
    },
    {
      path: '/prescriptions',
      name: 'PrescriptionManagement',
      component: () => import('@/page/PrescriptionManagement/index.vue'),
      meta: {
        title: '处方管理',
      },
    },
    {
      path: '/audit-logs',
      name: 'AuditLogs',
      component: () => import('@/page/AuditLogs/index.vue'),
      meta: {
        title: '审计日志',
      },
    },
    {
      path: '/demo',
      name: 'ComponentDemo',
      component: () => import('@/views/ComponentDemo.vue'),
      meta: {
        title: '组件演示',
      },
    },
  ],
})

export default router
