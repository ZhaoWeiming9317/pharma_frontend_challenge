import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/demo',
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
