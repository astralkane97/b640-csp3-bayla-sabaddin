<template>
  <div class="product-detail-page d-flex flex-column min-vh-100">

    <!-- Sticky Top Navbar -->
    <header class="sticky-top drip-navbar d-flex align-items-center">
      <div class="drip-container w-100 d-flex align-items-center justify-content-between gap-4">
        <router-link to="/" class="text-decoration-none d-inline-flex align-items-center gap-1">
          <span class="font-headline fs-3 text-uppercase text-dark">DRIP</span>
          <span class="drip-dot" aria-hidden="true"></span>
        </router-link>

        <nav aria-label="Primary" class="d-none d-md-flex align-items-center gap-4">
          <router-link to="/" class="drip-nav-link">Home</router-link>
          <router-link to="/products" class="drip-nav-link active">Shop</router-link>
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

          <template v-if="isLoggedIn">
            <router-link to="/account" aria-label="My Account" class="drip-icon-btn">
              <span class="material-symbols-outlined" aria-hidden="true">person</span>
            </router-link>
            <router-link to="/logout" aria-label="Logout" class="drip-icon-btn">
              <span class="material-symbols-outlined" aria-hidden="true">logout</span>
            </router-link>
          </template>
          <router-link v-else to="/login" aria-label="Login" class="drip-icon-btn">
            <span class="material-symbols-outlined" aria-hidden="true">person</span>
          </router-link>
        </div>
      </div>
    </header>

    <main class="flex-grow-1 drip-container w-100 py-5">

      <!-- Breadcrumb -->
      <nav aria-label="Breadcrumb" class="d-flex align-items-center gap-2 drip-mono-sm mb-4 drip-muted-text">
        <router-link to="/" class="text-decoration-none drip-muted-text">HOME</router-link>
        <span aria-hidden="true">/</span>
        <router-link to="/products" class="text-decoration-none drip-muted-text">SHOP</router-link>
        <span aria-hidden="true">/</span>
        <span class="drip-black-text text-uppercase">{{ product?.name || 'LOADING' }}</span>
      </nav>

      <!-- Loading -->
      <div v-if="loading" class="text-center py-5">
        <div class="spinner-border" role="status"></div>
        <p class="mt-3 drip-muted-text">Loading product...</p>
      </div>

      <!-- Not found -->
      <div v-else-if="error || !product" class="card border-0 shadow-sm text-center py-5">
        <div class="card-body">
          <h2 class="drip-empty-title">Product not found</h2>
          <p class="drip-muted-text">{{ error || 'This item may have been archived or removed.' }}</p>
          <router-link to="/products" class="btn btn-dark">Back to Shop</router-link>
        </div>
      </div>

      <!-- Product -->
      <div v-else class="row g-5 align-items-start">
        <!-- Left: Gallery -->
        <div class="col-12 col-lg-7 d-flex flex-column gap-3">
          <div class="drip-gallery-main">
            <img
              :src="product.image || placeholderImg"
              :alt="product.name"
              @error="onImgError"
            />
          </div>
        </div>

        <!-- Right: Info -->
        <div class="col-12 col-lg-5">
          <div class="d-flex flex-column gap-3">

            <span v-if="product.category" class="drip-badge-accent drip-label-sm align-self-start">
              {{ product.category }}
            </span>

            <h1 class="drip-display-md mb-0">{{ product.name }}</h1>

            <p class="detail-price mb-0">₱{{ formatPrice(product.price) }}</p>

            <p class="detail-description mb-0">{{ product.description }}</p>

            <!-- Size selector -->
            <div v-if="product.sizes && product.sizes.length" class="mt-2">
              <div class="d-flex justify-content-between align-items-center mb-2">
                <span class="drip-label">Size</span>
                <span class="drip-mono-sm drip-muted-text">Select one</span>
              </div>
              <div class="row g-2">
                <div v-for="size in product.sizes" :key="size" class="col-3">
                  <button
                    type="button"
                    class="drip-size-btn"
                    :class="{ active: selectedSize === size }"
                    @click="selectedSize = size"
                  >
                    {{ size }}
                  </button>
                </div>
              </div>
              <p v-if="sizeError" class="text-danger small mt-2 mb-0">
                Please select a size before adding to cart.
              </p>
            </div>

            <!-- Quantity -->
            <div class="mt-2">
              <div class="drip-label mb-2">Quantity</div>
              <div class="drip-qty-box">
                <button type="button" class="drip-qty-btn" @click="decreaseQty" :disabled="quantity <= 1">−</button>
                <span class="qty-value">{{ quantity }}</span>
                <button type="button" class="drip-qty-btn" @click="increaseQty">+</button>
              </div>
            </div>

            <!-- Actions -->
            <div class="d-flex flex-column flex-sm-row gap-2 mt-3">
              <button
                type="button"
                class="btn btn-drip-primary flex-grow-1"
                @click="addToCart"
                :disabled="addingToCart"
              >
                <span v-if="addingToCart" class="spinner-border spinner-border-sm me-2"></span>
                {{ addingToCart ? 'Adding...' : 'Add to Cart' }}
              </button>
              <router-link to="/products" class="btn btn-drip-secondary">
                Continue Shopping
              </router-link>
            </div>

            <!-- Accordion -->
            <div class="drip-accordion mt-4">
              <details>
                <summary>
                  <span class="drip-label">Product Details</span>
                  <span class="material-symbols-outlined" aria-hidden="true">expand_more</span>
                </summary>
                <p class="drip-muted-text small mt-2 mb-0">{{ product.description }}</p>
              </details>
              <details>
                <summary>
                  <span class="drip-label">Shipping &amp; Returns</span>
                  <span class="material-symbols-outlined" aria-hidden="true">expand_more</span>
                </summary>
                <p class="drip-muted-text small mt-2 mb-0">
                  Free shipping on orders over ₱3,000. Returns accepted within 7 days if unused and in original packaging.
                </p>
              </details>
            </div>

          </div>
        </div>
      </div>
    </main>

    <!-- Footer -->
    <footer class="drip-footer mt-auto py-5">
      <div class="drip-container">
        <div class="row g-4">
          <div class="col-12 col-md-6 d-flex flex-column gap-2">
            <div class="d-flex align-items-center gap-2">
              <span class="font-headline fs-3 text-uppercase">DRIP</span>
              <span class="drip-dot" aria-hidden="true"></span>
            </div>
            <p class="mb-0 footer-muted">
              Small-batch urban streetwear. Designed in Los Angeles.
            </p>
          </div>
          <div class="col-12 col-md-6 d-flex flex-column gap-2 align-items-md-end">
            <h3 class="drip-label mb-1">Quick Links</h3>
            <router-link to="/account" class="footer-link">My Account</router-link>
            <router-link to="/orders" class="footer-link">My Orders</router-link>
            <router-link to="/products" class="footer-link">Products</router-link>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { Notyf } from 'notyf';
import api from '@/api/axios';
import { useCartStore } from '@/stores/cart';

const route = useRoute();
const router = useRouter();

// Send to login, remembering where to come back to
function goToLogin(target) {
  router.push({ path: '/login', query: { redirect: target || router.currentRoute.value.fullPath } });
}
const cartStore = useCartStore();
const notyf = new Notyf();

const product = ref(null);
const loading = ref(true);
const error = ref(null);
const selectedSize = ref(null);
const quantity = ref(1);
const addingToCart = ref(false);
const sizeError = ref(false);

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

function formatPrice(value) {
  return Number(value || 0).toLocaleString('en-PH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function decreaseQty() { if (quantity.value > 1) quantity.value--; }
function increaseQty() { quantity.value++; }

async function fetchProduct(id) {
  loading.value = true;
  error.value = null;
  selectedSize.value = null;
  quantity.value = 1;
  sizeError.value = false;

  try {
    const { data } = await api.get(`/products/${id}`);
    product.value = data;
  } catch (err) {
    error.value = err.response?.data?.message || 'Could not load product.';
    product.value = null;
  } finally {
    loading.value = false;
  }
}

async function addToCart() {
  if (!product.value) return;

  if (!isLoggedIn.value) {
    notyf.error('Please log in to add items to your cart.');
    goToLogin();
    return;
  }

  if (product.value.sizes?.length && !selectedSize.value) {
    sizeError.value = true;
    return;
  }

  addingToCart.value = true;
  sizeError.value = false;

  try {
    await cartStore.addToCart(product.value._id, quantity.value, selectedSize.value);
    notyf.success('Added to cart');
  } catch (err) {
    if (err.response?.status === 401) {
      notyf.error('Please log in to add items to your cart.');
      goToLogin();
    } else if (err.response?.status === 403) {
      notyf.error('Admin accounts cannot shop. Log in as a customer.');
    } else {
      notyf.error(err.response?.data?.message || 'Could not add to cart.');
    }
  } finally {
    addingToCart.value = false;
  }
}

// Never let the cart block the page: 404 = no cart yet, 403 = admin account
async function safeFetchCart() {
  try {
    await cartStore.fetchCart();
  } catch (err) {
    if (![403, 404].includes(err?.response?.status)) console.error('fetchCart:', err);
  }
}

onMounted(async () => {
  if (isLoggedIn.value) safeFetchCart();
  await fetchProduct(route.params.productId);
});

watch(
  () => route.params.productId,
  (newId) => { if (newId) fetchProduct(newId); }
);
</script>