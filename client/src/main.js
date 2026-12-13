import { createApp } from 'vue';
import { createPinia } from 'pinia';

import App from './App.vue';
import router from './router';

// Bootstrap (global)
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

// Global theme
import './assets/css/main.css';

// Page-specific styles
import './assets/css/pages/products-catalog.css';
import './assets/css/pages/login.css';
import './assets/css/pages/register.css';

const app = createApp(App);
app.use(createPinia());
app.use(router);
app.mount('#app');