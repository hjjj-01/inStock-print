import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
        // {
        //     path: '/',
        //     name: 'print-th',
        //     component: () => import('@/views/print-th.vue')
        // },
        // {
        //     path: '/th-add',
        //     name: 'th-add',
        //     component: () => import('@/views/th/add.vue')
        // }
  ],
})

export default router
