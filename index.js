import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'
import DrinkDetail from '../views/DrinkDetail.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/drink/:id', name: 'DrinkDetail', component: DrinkDetail, props: true }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
