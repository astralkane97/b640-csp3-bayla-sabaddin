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