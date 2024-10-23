import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/:version/:code',
      name: 'trace-v2',
      component: () => import('../views/Trace.vue')
    },
    {
      path: '/:code',
      name: 'trace',
      component: () => import('../views/Trace.vue')
    },

  ]
})

export default router
