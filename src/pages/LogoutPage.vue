<template>
  <main class="logout-page d-flex align-items-center justify-content-center min-vh-100">
    <div class="logout-card text-center">

      <div class="logout-icon-wrap mb-4">
        <span class="material-symbols-outlined logout-icon" aria-hidden="true">logout</span>
      </div>

      <h1 class="logout-title mb-2">Signed Out</h1>
      <p class="logout-subtitle mb-4">
        You have been successfully logged out. See you at the next drop.
      </p>

      <div class="d-flex flex-column gap-2">
        <router-link to="/login" class="btn btn-drip-primary w-100">
          Sign In Again
        </router-link>
        <router-link to="/" class="btn btn-drip-secondary w-100">
          Back to Home
        </router-link>
      </div>

    </div>
  </main>
</template>

<script setup>
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useGlobalStore } from '@/stores/global';
import { useCartStore } from '@/stores/cart';
import { Notyf } from 'notyf';

const router = useRouter();
const globalStore = useGlobalStore();
const cartStore = useCartStore();
const notyf = new Notyf();

onMounted(() => {
	
  localStorage.removeItem('token');

  if (typeof globalStore.$reset === 'function') {
    globalStore.$reset();
  } else {
    globalStore.user.token = null;
    globalStore.user.details = null;
  }
  if (cartStore.items) {
    cartStore.items = [];
    cartStore.totalPrice = 0;
  }

  notyf.success('You have been logged out.');
});
</script>