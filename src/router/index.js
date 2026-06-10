import { createRouter, createWebHistory } from 'vue-router'

import Home from '@/components/Home.vue'
import Aboutus from '@/components/Aboutus.vue'
import Contactus from '@/components/Contactus.vue'
import Register from '@/components/Register.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/about',
    name: 'Aboutus',
    component: Aboutus
  },
  {
    path: '/contact',
    name: 'Contactus',
    component: Contactus
  },
  {
    path: '/register',
    name: 'Register',
    component: Register
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router