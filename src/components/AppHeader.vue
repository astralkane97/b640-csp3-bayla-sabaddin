<template>
  <header class="sticky-top drip-navbar app-header d-flex align-items-center" @keydown.esc="menuOpen = false">
    <div class="drip-container w-100 d-flex align-items-center justify-content-between gap-3">
      <!-- Logo -->
      <router-link to="/" class="text-decoration-none d-inline-flex align-items-center gap-1">
        <span class="font-headline fs-3 text-uppercase text-dark">DRIP</span>
        <span class="drip-dot" aria-hidden="true"></span>
      </router-link>

      <!-- Desktop nav -->
      <nav aria-label="Primary" class="d-none d-md-flex align-items-center gap-4">
        <router-link
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="drip-nav-link"
          :class="{ active: isActive(link.to) }"
        >
          {{ link.label }}
        </router-link>
      </nav>

      <!-- Icons -->
      <div class="d-flex align-items-center gap-1 gap-sm-2">
        <router-link to="/products" aria-label="Search catalog" class="drip-icon-btn d-none d-sm-inline-flex">
          <span class="material-symbols-outlined" aria-hidden="true">search</span>
        </router-link>

        <router-link to="/cart" aria-label="Cart" class="drip-icon-btn position-relative">
          <span class="material-symbols-outlined" aria-hidden="true">shopping_bag</span>
          <span v-if="cartCount > 0" class="drip-cart-badge">{{ cartCount }}</span>
        </router-link>

        <template v-if="isLoggedIn">
          <router-link to="/account" aria-label="My Account" class="drip-icon-btn">
            <span class="material-symbols-outlined" aria-hidden="true">person</span>
          </router-link>
          <router-link to="/logout" aria-label="Logout" class="drip-icon-btn d-none d-md-inline-flex">
            <span class="material-symbols-outlined" aria-hidden="true">logout</span>
          </router-link>
        </template>
        <router-link v-else to="/login" aria-label="Login" class="drip-icon-btn">
          <span class="material-symbols-outlined" aria-hidden="true">person</span>
        </router-link>

        <!-- Mobile menu toggle -->
        <button
          type="button"
          class="drip-icon-btn app-header-toggle d-md-none"
          :aria-expanded="menuOpen"
          aria-controls="app-mobile-menu"
          :aria-label="menuOpen ? 'Close menu' : 'Open menu'"
          @click="menuOpen = !menuOpen"
        >
          <span class="material-symbols-outlined" aria-hidden="true">{{ menuOpen ? 'close' : 'menu' }}</span>
        </button>
      </div>
    </div>

    <!-- Mobile menu panel -->
    <transition name="app-menu">
      <nav
        v-if="menuOpen"
        id="app-mobile-menu"
        class="app-mobile-menu d-md-none"
        aria-label="Mobile"
      >
        <router-link
          v-for="link in links"
          :key="link.to"
          :to="link.to"
          class="app-mobile-link"
          :class="{ active: isActive(link.to) }"
        >
          {{ link.label }}
        </router-link>

        <div class="app-mobile-divider"></div>

        <template v-if="isLoggedIn">
          <router-link to="/account" class="app-mobile-link app-mobile-link--sub">
            <span class="material-symbols-outlined" aria-hidden="true">person</span> My Account
          </router-link>
          <router-link v-if="!isAdmin" to="/orders" class="app-mobile-link app-mobile-link--sub">
            <span class="material-symbols-outlined" aria-hidden="true">receipt_long</span> My Orders
          </router-link>
          <router-link v-if="isAdmin" to="/admin" class="app-mobile-link app-mobile-link--sub">
            <span class="material-symbols-outlined" aria-hidden="true">dashboard</span> Admin Dashboard
          </router-link>
          <router-link to="/logout" class="app-mobile-link app-mobile-link--sub">
            <span class="material-symbols-outlined" aria-hidden="true">logout</span> Logout
          </router-link>
        </template>
        <template v-else>
          <router-link to="/login" class="app-mobile-link app-mobile-link--sub">
            <span class="material-symbols-outlined" aria-hidden="true">login</span> Sign In
          </router-link>
          <router-link to="/register" class="app-mobile-link app-mobile-link--sub">
            <span class="material-symbols-outlined" aria-hidden="true">person_add</span> Create Account
          </router-link>
        </template>
      </nav>
    </transition>
  </header>
</template>

<script setup>
import { ref, computed, watch } from 'vue';
import { useRoute } from 'vue-router';
import { useCartStore } from '@/stores/cart';

const route = useRoute();
const cartStore = useCartStore();

const menuOpen = ref(false);

const links = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/products' },
  { label: 'New Drops', to: '/new-drops' },
  { label: 'About', to: '/about' },
];

const isLoggedIn = computed(() => !!localStorage.getItem('token'));

// Read isAdmin from the JWT payload (display only; the API enforces access)
const isAdmin = computed(() => {
  const token = localStorage.getItem('token');
  if (!token) return false;
  try {
    const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
    return payload.isAdmin === true;
  } catch {
    return false;
  }
});

const cartCount = computed(() =>
  cartStore.items?.reduce((sum, item) => sum + (item.quantity || 0), 0) || 0
);

function isActive(to) {
  if (to === '/') return route.path === '/';
  return route.path === to || route.path.startsWith(`${to}/`);
}

// Close the mobile menu whenever the page changes
watch(() => route.fullPath, () => {
  menuOpen.value = false;
});
</script>

<style scoped>
.app-header {
  --ah-black: #0a0a0a;
  --ah-white: #ffffff;
  --ah-accent: #c6ff00;
  --ah-muted: #5e5e5e;
  --ah-outline: #e3e2e2;
  --ah-surface: #f3f0ef;

  position: sticky;
  z-index: 1030;
  background-color: var(--ah-white);
  border-bottom: 1px solid var(--ah-outline);
  min-height: 64px;
  overflow: visible !important;
}

/* Base header styles so the header looks right on every page */
.app-header .drip-container { max-width: 1280px; margin: 0 auto; padding: 0 24px; }
.app-header .font-headline { font-family: 'Anton', sans-serif; letter-spacing: 0.03em; font-weight: 400; }
.app-header .drip-dot { width: 8px; height: 8px; background-color: var(--ah-accent); display: inline-block; }
.app-header .drip-nav-link { font-size: 12px; font-weight: 600; letter-spacing: 0.5px; text-transform: uppercase; color: var(--ah-muted); text-decoration: none; padding: 4px 0; border-bottom: 2px solid transparent; }
.app-header .drip-nav-link:hover { color: var(--ah-black); }
.app-header .drip-nav-link.active { color: var(--ah-black); border-bottom-color: var(--ah-black); }
.app-header .drip-icon-btn { width: 40px; height: 40px; border: 1px solid transparent; border-radius: 2px; color: var(--ah-black); background: transparent; display: inline-flex; align-items: center; justify-content: center; text-decoration: none; cursor: pointer; padding: 0; }
.app-header .drip-icon-btn:hover { border-color: var(--ah-outline); }
.app-header .drip-cart-badge { position: absolute; top: -2px; right: -2px; min-width: 20px; height: 20px; padding: 0 4px; border-radius: 999px; background-color: var(--ah-accent); color: var(--ah-black); font-family: 'Reddit Mono', monospace; font-size: 11px; font-weight: 600; display: inline-flex; align-items: center; justify-content: center; }
.app-header .material-symbols-outlined { font-size: 22px; line-height: 1; width: 1em; height: 1em; overflow: hidden; display: inline-block; flex-shrink: 0; }

/* Bootstrap's d-none on links needs display back when shown */
.app-header .drip-icon-btn.d-none { display: none !important; }
@media (min-width: 576px) { .app-header .drip-icon-btn.d-sm-inline-flex { display: inline-flex !important; } }
@media (min-width: 768px) { .app-header .drip-icon-btn.d-md-inline-flex { display: inline-flex !important; } }

/* ---------- Mobile menu panel ---------- */
.app-mobile-menu {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background-color: var(--ah-white);
  border-bottom: 1px solid var(--ah-outline);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.08);
  padding: 8px 24px 16px;
  display: flex !important;
  flex-direction: column !important;
  align-items: stretch;
  gap: 0;
  z-index: 1031;
  max-height: calc(100vh - 64px);
  overflow-y: auto;
}

.app-mobile-link,
.app-mobile-link:link,
.app-mobile-link:visited {
  display: flex !important;
  width: 100%;
  background: transparent;
  margin: 0;
  line-height: 1.2;
  align-items: center;
  gap: 10px;
  padding: 14px 0;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  color: var(--ah-black) !important;
  text-decoration: none !important;
  border-bottom: 1px solid var(--ah-outline);
}
.app-mobile-link:hover { color: var(--ah-black) !important; background-color: var(--ah-surface); }
.app-mobile-link:last-child { border-bottom: 0; }
.app-mobile-link.active { box-shadow: inset 3px 0 0 var(--ah-accent); padding-left: 12px; }
.app-mobile-link.app-mobile-link--sub { font-size: 13px; font-weight: 600; color: var(--ah-muted) !important; }
.app-mobile-link--sub .material-symbols-outlined { font-size: 20px !important; color: inherit; }
.app-mobile-divider { height: 8px; background-color: var(--ah-surface); margin: 8px -24px; }

/* Slide-down animation */
.app-menu-enter-active, .app-menu-leave-active { transition: opacity 0.15s ease, transform 0.15s ease; }
.app-menu-enter-from, .app-menu-leave-to { opacity: 0; transform: translateY(-6px); }

/* Tighter side padding on small phones */
@media (max-width: 575.98px) {
  .app-header .drip-container { padding: 0 16px; }
  .app-mobile-menu { padding: 8px 16px 16px; }
  .app-mobile-divider { margin: 8px -16px; }
}
</style>