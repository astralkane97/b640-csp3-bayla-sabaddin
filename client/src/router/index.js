import { createRouter, createWebHistory } from 'vue-router';

const routes = [
  { path: '/', name: 'home', component: () => import('@/pages/HomePage.vue') },
  { path: '/products', name: 'products', component: () => import('@/pages/ProductsCatalogPage.vue') },
  {
    path: '/products/:productId',
    name: 'product-detail',
    component: () => import('@/pages/ProductDetailPage.vue'),
  },
  { path: '/login', name: 'login', component: () => import('@/pages/LoginPage.vue') },
  { path: '/register', name: 'register', component: () => import('@/pages/RegisterPage.vue') },
  { path: '/account', redirect: '/login' },
  { path: '/cart', redirect: '/products' },
  { path: '/new-drops', redirect: '/products' },
  { path: '/about', redirect: '/products' },
];

export default createRouter({
  history: createWebHistory(),
  routes,
});