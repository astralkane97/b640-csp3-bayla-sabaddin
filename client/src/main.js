import { createApp } from 'vue';
import { createPinia } from 'pinia';

import App from './App.vue';
import router from './router';

// Framework & Plugin Styles
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';


// Global & Page Styles
import './assets/css/main.css';
import './assets/css/pages/products-catalog.css';
import './assets/css/pages/login.css';
import './assets/css/pages/register.css';
import './assets/css/pages/home.css';

const app = createApp(App);
app.use(createPinia());
app.use(router);
app.mount('#app');