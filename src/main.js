import { createApp } from 'vue';
import { createPinia } from 'pinia';

import App from './App.vue';
import router from './router';


import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import vue3GoogleLogin from 'vue3-google-login';


import './assets/css/main.css';
import './assets/css/pages/products-catalog.css';
import './assets/css/pages/login.css';
import './assets/css/pages/register.css';
import './assets/css/pages/home.css';
import './assets/css/pages/product-detail.css';
import './assets/css/pages/admin-dashboard.css';
import './assets/css/pages/logout.css';
import './assets/css/pages/cart.css';
import './assets/css/pages/checkout.css';
import './assets/css/pages/new-drops.css';
import './assets/css/pages/about.css';
import './assets/css/pages/account.css';
import './assets/css/pages/orderspage.css';
import './assets/css/pages/footer.css';
import './assets/css/pages/user-management.css';
import './assets/css/responsive.css';


const app = createApp(App);
app.use(createPinia());
app.use(router);
app.use(vue3GoogleLogin, {
  clientId: import.meta.env.VITE_GOOGLE_CLIENT_ID,
});
app.mount('#app');