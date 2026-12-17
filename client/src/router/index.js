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
  { path: '/logout', name: 'logout', component: () => import('@/pages/LogoutPage.vue') },
  { path: '/cart', name: 'cart', component: () => import('@/pages/CartPage.vue') },
  { path: '/checkout', name: 'checkout', component: () => import('@/pages/CheckoutPage.vue') },
  {
    path: '/admin',
    name: 'admin-dashboard',
    component: () => import('@/pages/admin/AdminDashboard.vue'),
  },
  { path: '/account', name: 'account', component: () => import('@/pages/AccountPage.vue') },
  { path: '/orders', name: 'orders', component: () => import('@/pages/OrdersPage.vue') },
  { path: '/new-drops', name: 'new-drops', component: () => import('@/pages/NewDropsPage.vue') },
  { path: '/about', name: 'about', component: () => import('@/pages/AboutPage.vue') },
];

export default createRouter({
  history: createWebHistory(),
  routes,
});