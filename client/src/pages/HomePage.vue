<template>
  <div class="home-page d-flex flex-column min-vh-100">

    <!-- Sticky Top Navbar -->
    <header class="sticky-top drip-navbar d-flex align-items-center">
      <div class="drip-container w-100 d-flex align-items-center justify-content-between gap-4">
        <router-link to="/" class="text-decoration-none d-inline-flex align-items-center gap-1">
          <span class="font-headline fs-3 text-uppercase text-dark">DRIP</span>
          <span class="drip-dot" aria-hidden="true"></span>
        </router-link>

        <nav aria-label="Primary" class="d-none d-md-flex align-items-center gap-4">
          <router-link to="/" class="drip-nav-link active">Home</router-link>
          <router-link to="/products" class="drip-nav-link">Shop</router-link>
          <router-link to="/new-drops" class="drip-nav-link">New Drops</router-link>
          <router-link to="/about" class="drip-nav-link">About</router-link>
        </nav>

        <div class="d-flex align-items-center gap-2">
          <router-link to="/products" aria-label="Search catalog" class="drip-icon-btn">
            <span class="material-symbols-outlined" aria-hidden="true">search</span>
          </router-link>
          <router-link to="/cart" aria-label="Cart" class="drip-icon-btn position-relative">
            <span class="material-symbols-outlined" aria-hidden="true">shopping_bag</span>
            <span v-if="cartCount > 0" class="drip-cart-badge">{{ cartCount }}</span>
          </router-link>

          <!-- LOGOUT ICON IF LOGGED IN -->
          <router-link v-if="isLoggedIn" to="/logout" aria-label="Logout" class="drip-icon-btn">
            <span class="material-symbols-outlined" aria-hidden="true">logout</span>
          </router-link>
          
          <!-- LOGIN ICON IF NOT LOGGED IN -->
          <router-link v-else to="/login" aria-label="Account" class="drip-icon-btn">
            <span class="material-symbols-outlined" aria-hidden="true">person</span>
          </router-link>
        </div>
      </div>
    </header>

    <main class="flex-grow-1 d-flex flex-column">
      <!-- Hero Section -->
      <section class="drip-hero">
        <!-- Image -->
        <img src="https://images.unsplash.com/photo-1523398002811-999ca8dec234?q=80&w=2070&auto=format&fit=crop" alt="Streetwear" class="drip-hero-img">
        
        <!-- Overlay -->
        <div class="drip-hero-overlay"></div>
        
        <!-- Content -->
        <div class="position-relative w-100 h-100" style="z-index: 2;">
          <div class="drip-container py-5 py-lg-0">
            <div class="row min-vh-lg-100 align-items-center py-5 py-lg-0">
              <div class="col-12 col-lg-7 col-xl-6">
                <div class="d-flex flex-column align-items-start gap-3">
                  <span class="drip-badge-accent drip-label-sm">Drop 04 // Live Now</span>
                  <h1 class="drip-display-lg mb-0 text-white">Concrete Uniform. Zero Compromise.</h1>
                  <p class="mb-0 text-muted-custom" style="max-width: 60ch;">
                    Heavyweight 480gsm French terry, washed ripstop cargos, and architectural footwear built for late-night city blocks.
                  </p>
                  <div class="pt-2">
                    <router-link to="/products" class="btn-drip-accent">
                      <span>Shop Now</span>
                      <span class="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
                    </router-link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Featured Products -->
      <section class="drip-container w-100 py-5 my-2">
        <div class="d-flex align-items-end justify-content-between gap-3 mb-4">
          <div>
            <p class="drip-label mb-1 drip-muted-text">Curated Rotation</p>
            <h2 class="drip-headline-lg mb-0">Trending Pieces</h2>
          </div>
          <router-link to="/products" class="drip-label text-decoration-none pb-1 border-bottom border-dark">
            View All
          </router-link>
        </div>

        <div v-if="loading" class="text-center py-5">
          <div class="spinner-border" role="status"></div>
        </div>

        <div v-else class="row row-cols-2 row-cols-lg-4 g-4">
          <div v-for="product in featuredProducts" :key="product._id" class="col">
            <article class="card drip-product-card h-100">
              <div class="drip-product-media">
                <router-link :to="`/products/${product._id}`">
                  <img :src="product.image || 'https://via.placeholder.com/600x800?text=No+Image'" :alt="product.name" />
                </router-link>
              </div>
              <div class="card-body p-3">
                <span class="badge drip-badge mb-2 text-uppercase">{{ product.category || 'Gear' }}</span>
                <h3 class="drip-product-title">
                  <router-link :to="`/products/${product._id}`">{{ product.name }}</router-link>
                </h3>
                <p class="font-mono-drip mb-0 drip-price">₱{{ formatPrice(product.price) }}</p>
              </div>
            </article>
          </div>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useProductsStore } from '@/stores/products';
import { useCartStore } from '@/stores/cart';

const productsStore = useProductsStore();
const cartStore = useCartStore();

const loading = ref(true);
const featuredProducts = ref([]);

const isLoggedIn = computed(() => !!localStorage.getItem('token'));
const cartCount = computed(() => cartStore.items?.length || 0);

function formatPrice(value) {
  return Number(value || 0).toLocaleString('en-PH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

onMounted(async () => {
  try {
    await productsStore.fetchActiveProducts();
    featuredProducts.value = (productsStore.products || []).slice(0, 4);
  } catch (err) {
    console.error('Failed to load products:', err);
  } finally {
    loading.value = false;
  }
});
</script>