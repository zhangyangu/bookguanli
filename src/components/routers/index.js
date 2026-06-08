import { createRouter, createWebHistory } from "vue-router";
import home from './home.vue'
import books from './books.vue'
import readers from './readers.vue'
import loans from './loans.vue'
import settings from './settings.vue'
import login from './login.vue'
import pathMath from './pathMath.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: home
  },
  {
    path: '/books',
    name: 'books',
    component: books
  },
  {
    path: '/readers',
    name: 'readers',
    component: readers
  },
  {
    path: '/loans',
    name: 'loans',
    component: loans
  },
  {
    path: '/settings',
    name: 'settings',
    component: settings
  },
  {
    path: '/login',
    name: 'login',
    component: login
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'notFound',
    component: pathMath
  }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router
