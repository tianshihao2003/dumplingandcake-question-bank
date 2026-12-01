import { createRouter, createWebHashHistory } from 'vue-router'

// 用 hash 路由：GitHub Pages 不需要 404 回退，asset 用相对路径即可
const routes = [
  { path: '/', component: () => import('./views/Home.vue') },
  { path: '/c/:category', component: () => import('./views/Category.vue'), props: true },
  {
    path: '/q/:category/:slug',
    component: () => import('./views/Question.vue'),
    props: true,
  },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

export default createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})
