import { createRouter, createWebHistory } from 'vue-router';

const routes = [
  { path: '/', redirect: '/products' },
  { path: '/products', name: 'products', component: () => import('@/pages/ProductsCatalogPage.vue') },
  { path: '/login', name: 'login', component: () => import('@/pages/LoginPage.vue') },
  { path: '/register', name: 'register', component: () => import('@/pages/RegisterPage.vue') },
  
  // Add these placeholders to stop the warnings:
  { path: '/account', redirect: '/login' }, // Will redirect to login for now
  { path: '/cart', component: () => import('@/pages/ProductsCatalogPage.vue') }, // Placeholder
  { path: '/new-drops', redirect: '/products' },
  { path: '/about', redirect: '/products' }
];

export default createRouter({
  history: createWebHistory(),
  routes,
});