import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home,
    },
    {
      path: '/meal/:id',
      name: 'meal-detail',
      component: ()=> import('@/views/MealDetail.vue'),
      props: true,
    }
  ],
})

export default router
