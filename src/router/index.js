import { defineRouter } from '#q-app'
import {
  createMemoryHistory,
  createRouter,
  createWebHashHistory,
  createWebHistory,
} from 'vue-router'

export default defineRouter((/* { store, ssrContext } */) => {
  const createHistory = import.meta.env.QUASAR_SERVER
    ? createMemoryHistory
    : import.meta.env.QUASAR_VUE_ROUTER_MODE === 'history'
      ? createWebHistory
      : createWebHashHistory

  const Router = createRouter({
    scrollBehavior: () => ({ left: 0, top: 0 }),
    routes: [
      {
        path: '/',
        component: () => import('@/views/HomeView.vue'),
        meta: { title: 'Home' },
      },
      {
        path: '/profile',
        component: () => import('@/views/ProfileView.vue'),
        meta: { title: 'Profile' },
      },
      {
        path: '/projects',
        component: () => import('@/views/ProjectsView.vue'),
        meta: { title: 'Projects' },
      },
      {
        path: '/projects/:slug',
        component: () => import('@/views/ProjectDetailView.vue'),
        meta: { title: 'Project Details' },
      },
      {
        path: '/:all(.*)',
        redirect: '/',
      },
    ],
    history: createHistory(import.meta.env.QUASAR_VUE_ROUTER_BASE),
  })

  Router.beforeEach((to, from, next) => {
    const baseTitle = 'Cliford Millan — Portfolio'
    const pageTitle = to.meta.title ? `${to.meta.title} | ${baseTitle}` : baseTitle
    document.title = pageTitle
    next()
  })

  return Router
})
