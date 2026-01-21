import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import Login from '../pages/Login.vue'
import Products from '../pages/Products.vue'
import Cart from '../pages/Cart.vue'
import {useAuthStore} from '../stores/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home,
    },
    {
      path: '/login',
      name: 'login',
      component: Login,
    },
    {
      path: '/products',
      name: 'products',
      component: Products,
      meta: { requiresAuth: true }
    },
    {
      path: '/cart',
      name: 'cart',
      component: Cart,
      meta: { requiresAuth: true }
    },
  ],
  history: createWebHistory()
})

router.beforeEach((to)=>{
  const auth = useAuthStore()
  if(to.meta.requiresAuth && !auth.isAuthenticated)
  {
    return '/login'
  }
})

export default router
