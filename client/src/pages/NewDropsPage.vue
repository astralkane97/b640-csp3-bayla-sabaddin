<template>
  <div class="new-drops-page d-flex flex-column min-vh-100">

    <!-- Sticky Top Navbar -->
    <header class="sticky-top drip-navbar d-flex align-items-center">
      <div class="drip-container w-100 d-flex align-items-center justify-content-between gap-4">
        <router-link to="/" class="text-decoration-none d-inline-flex align-items-center gap-1">
          <span class="font-headline fs-3 text-uppercase text-dark">DRIP</span>
          <span class="drip-dot" aria-hidden="true"></span>
        </router-link>

        <nav aria-label="Primary" class="d-none d-md-flex align-items-center gap-4">
          <router-link to="/" class="drip-nav-link">Home</router-link>
          <router-link to="/products" class="drip-nav-link">Shop</router-link>
          <router-link to="/new-drops" class="drip-nav-link active">New Drops</router-link>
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
          <router-link v-if="isLoggedIn" to="/logout" aria-label="Logout" class="drip-icon-btn">
            <span class="material-symbols-outlined" aria-hidden="true">logout</span>
          </router-link>
          <router-link v-else to="/login" aria-label="Account" class="drip-icon-btn">
            <span class="material-symbols-outlined" aria-hidden="true">person</span>
          </router-link>
        </div>
      </div>
    </header>

    <main class="flex-grow-1">

      <!-- Drop 04 Hero Banner -->
      <section class="drip-drop-hero d-flex align-items-center">
        <img
          src="https://images.unsplash.com/photo-1523398002811-999ca8dec234?q=80&w=2070&auto=format&fit=crop"
          alt="DRIP Drop 04 Concrete Archive editorial"
          class="drip-drop-hero-img"
        />
        <div class="drip-drop-hero-scrim"></div>
        <div class="drip-container position-relative py-5 w-100">
          <div class="col-12 col-lg-7 d-flex flex-column gap-3">
            <div class="d-flex align-items-center gap-2 flex-wrap">
              <span class="drip-badge-lime">DROP 04 // LIVE NOW</span>
              <span class="drip-mono-sm text-uppercase hero-meta-text">
                300 PIECES TOTAL • NO RESTOCKS
              </span>
            </div>
            <h1 class="font-headline text-uppercase mb-0 drip-drop-title">
              Concrete Archive
            </h1>
            <p class="mb-1 hero-subtitle">
              Heavyweight 400 GSM fleece, technical ripstop cargos, and vulcanized high-tops
              engineered for late-night city wear.
            </p>
            <div class="d-flex flex-wrap align-items-center gap-3 pt-2">
              <a href="#drop-grid" class="drip-btn-accent">
                <span>Shop Drop 04</span>
                <span class="material-symbols-outlined icon-sm" aria-hidden="true">arrow_downward</span>
              </a>
              <span class="drip-mono-sm hero-release-pill">
                RELEASED DEC 15 • 11:00 AM PST
              </span>
            </div>
          </div>
        </div>
      </section>

      <!-- Release Schedule Strip -->
      <section class="release-strip py-4">
        <div class="drip-container">
          <div class="row g-3">
            <div class="col-12 col-md-4">
              <div class="release-card release-card--past">
                <div>
                  <p class="drip-mono-sm mb-0 release-meta">DROP 03 • NOV 18</p>
                  <p class="fw-semibold mb-0 release-name">Night Shift Utility</p>
                </div>
                <span class="drip-badge-dark">Sold Out</span>
              </div>
            </div>
            <div class="col-12 col-md-4">
              <div class="release-card release-card--current">
                <div>
                  <p class="drip-mono-sm mb-0 release-meta">DROP 04 • DEC 15</p>
                  <p class="fw-semibold mb-0 release-name">Concrete Archive</p>
                </div>
                <span class="drip-badge-lime">Live Now</span>
              </div>
            </div>
            <div class="col-12 col-md-4">
              <div class="release-card release-card--upcoming">
                <div>
                  <p class="drip-mono-sm mb-0 release-meta">DROP 05 • DEC 28</p>
                  <p class="fw-semibold mb-0 release-name">Subzero Outerwear</p>
                </div>
                <button type="button" class="drip-btn-outline">Notify Me</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Drop 04 Capsule Grid (live products) -->
      <section id="drop-grid" class="drip-container py-5">
        <div class="d-flex flex-wrap align-items-end justify-content-between gap-3 pb-3 mb-4 grid-header-border">
          <div>
            <p class="drip-mono-sm mb-1 release-meta">
              CAPSULE 04 // {{ latestProducts.length }} PIECES
            </p>
            <h2 class="font-headline text-uppercase mb-0 drip-capsule-title">
              Drop 04 Releases
            </h2>
          </div>
          <router-link to="/products" class="drip-label text-decoration-underline text-dark">
            View Full Catalog
          </router-link>
        </div>

        <!-- Loading -->
        <div v-if="loading" class="text-center py-5">
          <div class="spinner-border" role="status"></div>
        </div>

        <!-- Empty -->
        <div v-else-if="latestProducts.length === 0" class="drip-card text-center py-5">
          <div class="p-4">
            <h2 class="drip-empty-title">No drops available</h2>
            <p class="release-meta mb-3">Check back soon for the next release.</p>
            <router-link to="/products" class="drip-btn-outline">Browse Full Catalog</router-link>
          </div>
        </div>

        <!-- Grid -->
        <div v-else class="row g-4">
          <div
            v-for="(product, index) in latestProducts"
            :key="product._id"
            class="col-6 col-lg-3"
          >
            <article class="drip-card h-100 d-flex flex-column">
              <div class="position-relative">
                <router-link :to="`/products/${product._id}`">
                  <img
                    :src="product.image || placeholderImg"
                    :alt="product.name"
                    class="drip-product-thumb"
                    loading="lazy"
                    @error="onImgError"
                  />
                </router-link>
                <!-- Badge: first two are "Drop 04", last one low-stock style -->
                <span
                  v-if="index < 2"
                  class="drip-badge-lime position-absolute product-badge"
                >
                  Drop 04
                </span>
                <span
                  v-else
                  class="drip-badge-warn position-absolute product-badge"
                >
                  Limited
                </span>
              </div>
              <div class="p-3 d-flex flex-column flex-grow-1 gap-2">
                <div class="d-flex justify-content-between align-items-start gap-2">
                  <h3 class="fw-semibold mb-0 product-name">{{ product.name }}</h3>
                  <span class="drip-mono-md">₱{{ formatPrice(product.price) }}</span>
                </div>
                <p class="drip-mono-sm mb-0 release-meta">
                  {{ (product.category || 'STREETWEAR').toUpperCase() }}
                  <template v-if="product.sizes?.length">
                    • {{ product.sizes.join(' / ') }}
                  </template>
                </p>
                <div class="mt-auto pt-2">
                  <button
                    type="button"
                    class="drip-btn-dark"
                    @click="addToCart(product)"
                    :disabled="addingToCart === product._id"
                  >
                    <span v-if="addingToCart === product._id" class="spinner-border spinner-border-sm"></span>
                    <span v-else>Add to Cart</span>
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
    </main>

    <!-- Footer -->
    <footer class="drip-footer mt-auto py-5">
      <div class="drip-container">
        <div class="row g-4">
          <div class="col-12 col-md-3 d-flex flex-column gap-2">
            <div class="d-flex align-items-center gap-2">
              <span class="font-headline fs-3 text-uppercase">DRIP</span>
              <span class="drip-dot" aria-hidden="true"></span>
            </div>
            <p class="mb-0 footer-muted">
              Small-batch urban streetwear. Designed in Los Angeles.
            </p>
          </div>
          <div class="col-12 col-md-3 d-flex flex-column gap-2">
            <h3 class="drip-label mb-1">Shop</h3>
            <router-link to="/products" class="footer-link">All Products</router-link>
            <router-link to="/new-drops" class="footer-link">Drop 04</router-link>
          </div>
          <div class="col-12 col-md-3 d-flex flex-column gap-2">
            <h3 class="drip-label mb-1">Support</h3>
            <router-link to="/products" class="footer-link">Track Order</router-link>
            <router-link to="/products" class="footer-link">Size Guide</router-link>
          </div>
          <div class="col-12 col-md-3 d-flex flex-column gap-2">
            <h3 class="drip-label mb-1">Drop Alerts</h3>
            <div class="d-flex gap-2">
              <input
                type="email"
                placeholder="you@domain.com"
                aria-label="Email for drop alerts"
                class="form-control drip-footer-input"
              />
              <button type="button" class="drip-btn-accent join-btn">Join</button>
            </div>
          </div>
        </div>
      </div>
    </footer>

  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { Notyf } from 'notyf';
import { useProductsStore } from '@/stores/products';
import { useCartStore } from '@/stores/cart';

const productsStore = useProductsStore();
const cartStore = useCartStore();
const notyf = new Notyf();

const loading = ref(true);
const latestProducts = ref([]);
const addingToCart = ref(null);

const isLoggedIn = computed(() => !!localStorage.getItem('token'));
const cartCount = computed(() =>
  cartStore.items?.reduce((sum, item) => sum + (item.quantity || 0), 0) || 0
);

const placeholderImg =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800" viewBox="0 0 600 800">' +
      '<rect width="600" height="800" fill="#f3f0ef"/>' +
      '<text x="300" y="410" text-anchor="middle" font-family="monospace" font-size="28" fill="#8a8a8a">NO IMAGE</text>' +
    '</svg>'
  );

function onImgError(e) {
  if (e.target.src !== placeholderImg) e.target.src = placeholderImg;
}

function formatPrice(val) {
  return Number(val || 0).toLocaleString('en-PH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

async function addToCart(product) {
  addingToCart.value = product._id;
  try {
    // Quick-add has no size selector — use first size if product has sizes
    const size = product.sizes?.length ? product.sizes[0] : null;
    await cartStore.addToCart(product._id, 1, size);
    notyf.success('Added to cart');
  } catch (err) {
    if (err.response?.status === 401) {
      notyf.error('Please log in to add items to your cart.');
    } else {
      notyf.error(err.response?.data?.message || 'Could not add to cart.');
    }
  } finally {
    addingToCart.value = null;
  }
}

onMounted(async () => {
  if (isLoggedIn.value) {
    await cartStore.fetchCart();
  }
  try {
    await productsStore.fetchActiveProducts();
    // Newest 4: sort by createdOn desc, then take top 4
    latestProducts.value = [...(productsStore.products || [])]
      .sort((a, b) => new Date(b.createdOn || 0) - new Date(a.createdOn || 0))
      .slice(0, 4);
  } catch (err) {
    console.error('Failed to load products:', err);
  } finally {
    loading.value = false;
  }
});
</script>