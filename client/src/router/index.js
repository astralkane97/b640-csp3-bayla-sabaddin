import { createRouter, createWebHistory } from 'vue-router';

const routes = [
  { path: '/', redirect: '/products' },
  {
    path: '/products',
    name: 'products-catalog',
    component: () => import('@/pages/ProductsCatalogPage.vue'),
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('@/pages/LoginPage.vue'),
  },
  {
    path: '/register',
    name: 'register',
    component: () => import('@/pages/RegisterPage.vue'),
  },
];

export default createRouter({
  history: createWebHistory(),
  routes,
});