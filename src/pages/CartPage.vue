<template>
  <div class="cart-page d-flex flex-column min-vh-100">

    <AppHeader />

    <main class="flex-grow-1 drip-container w-100 py-5">

      <!-- Header -->
      <div class="d-flex flex-wrap align-items-end justify-content-between gap-3 pb-4 mb-4 drip-border-bottom">
        <div>
          <h1 class="drip-display-md mb-1">Your Bag</h1>
          <p class="drip-mono-sm mb-0 drip-muted-text">
            {{ cartCount }} {{ cartCount === 1 ? 'ITEM' : 'ITEMS' }}
          </p>
        </div>
        <button
          v-if="cartStore.items.length > 0"
          type="button"
          class="btn btn-link p-0 drip-label text-decoration-underline clear-cart-link"
          @click="clearCart"
        >
          Clear Cart
        </button>
      </div>

      <!-- Loading -->
      <div v-if="cartStore.loading" class="text-center py-5">
        <div class="spinner-border" role="status"></div>
        <p class="mt-3 drip-muted-text">Loading cart...</p>
      </div>

      <!-- Empty Cart -->
      <div v-else-if="cartStore.items.length === 0" class="drip-card text-center py-5">
        <div class="p-4">
          <h2 class="drip-empty-title">Your cart is empty</h2>
          <p class="drip-muted-text">Looks like you haven't added anything yet.</p>
          <router-link to="/products" class="btn btn-dark">Start Shopping</router-link>
        </div>
      </div>

      <!-- Active Cart -->
      <div v-else class="row g-4 align-items-start">
        <!-- Left: Cart Items -->
        <div class="col-12 col-lg-8">
          <div class="drip-card">
            <div
              v-for="(item, index) in cartStore.items"
              :key="lineKey(item)"
              class="p-4 d-flex flex-column flex-sm-row align-items-start align-items-sm-center justify-content-between gap-3 cart-item-row"
              :class="{ 'border-bottom': index < cartStore.items.length - 1 }"
            >
              <!-- Thumbnail + Info -->
              <div class="d-flex align-items-center gap-3">
                <img
                  :src="getProductImage(item)"
                  :alt="getProductName(item)"
                  class="drip-item-thumb"
                  @error="onImgError"
                />
                <div class="d-flex flex-column gap-1">
                  <h2 class="fw-semibold mb-0 cart-item-title">{{ getProductName(item) }}</h2>
                  <p v-if="item.size" class="drip-mono-sm mb-0 drip-muted-text">
                    SIZE: {{ item.size }}
                  </p>
                  <p class="drip-mono-md mb-0">₱{{ formatPrice(getProductPrice(item)) }}</p>
                </div>
              </div>

              <!-- Quantity + Remove -->
              <div class="d-flex align-items-center gap-4 align-self-end align-self-sm-center">
                <div class="drip-qty-box">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    class="drip-qty-btn"
                    :disabled="item.quantity <= 1"
                    @click="updateQty(item, item.quantity - 1)"
                  >
                    −
                  </button>
                  <span class="drip-mono-md text-center qty-display">{{ item.quantity }}</span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    class="drip-qty-btn"
                    @click="updateQty(item, item.quantity + 1)"
                  >
                    +
                  </button>
                </div>
                <div class="text-end">
                  <div class="drip-mono-md fw-bold mb-1">₱{{ formatPrice(getSubtotal(item)) }}</div>
                  <button
                    type="button"
                    aria-label="Remove item"
                    class="drip-remove-btn"
                    @click="removeItem(item)"
                  >
                    <span class="material-symbols-outlined" aria-hidden="true">delete</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div class="d-flex justify-content-between mt-3">
            <router-link to="/products" class="btn btn-outline-dark drip-btn-outline">
              Continue Shopping
            </router-link>
          </div>
        </div>

        <!-- Right: Order Summary -->
        <div class="col-12 col-lg-4">
          <div class="drip-card p-4">
            <h2 class="drip-headline-md mb-4">Order Summary</h2>

            <div class="d-flex justify-content-between mb-2">
              <span class="drip-label">Subtotal</span>
              <span class="drip-mono-md">₱{{ formatPrice(computedSubtotal) }}</span>
            </div>
            <div class="d-flex justify-content-between mb-2 drip-muted-text">
              <span class="drip-label">Shipping</span>
              <span class="drip-mono-md">Free</span>
            </div>

            <hr />

            <div class="d-flex justify-content-between align-items-center mb-4">
              <strong class="drip-label-lg">Total</strong>
              <strong class="drip-headline-md font-mono-drip">₱{{ formatPrice(computedSubtotal) }}</strong>
            </div>

            <router-link to="/checkout" class="drip-btn-accent w-100">
              Proceed to Checkout
              <span class="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
            </router-link>
          </div>
        </div>
      </div>

    </main>
  </div>
</template>

<script setup>
import AppHeader from '@/components/AppHeader.vue';
import { computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { Notyf } from 'notyf';
import { useCartStore } from '@/stores/cart';

const cartStore = useCartStore();
const router = useRouter();

// Send to login, remembering where to come back to
function goToLogin(target) {
  router.push({ path: '/login', query: { redirect: target || router.currentRoute.value.fullPath } });
}
const notyf = new Notyf();

const isLoggedIn = computed(() => !!localStorage.getItem('token'));

// ✅ Fixed: counts total quantity, not line items
const cartCount = computed(() =>
  cartStore.items?.reduce((sum, item) => sum + (item.quantity || 0), 0) || 0
);

// Helpers — handle both populated productId objects and raw string IDs
const getProductObj = (item) => {
  if (item.productId && typeof item.productId === 'object') return item.productId;
  if (item.product && typeof item.product === 'object') return item.product;
  return {};
};
const getProductId = (item) => getProductObj(item)._id || item.productId || item._id;
const getProductName = (item) => getProductObj(item).name || 'Product';
const getProductPrice = (item) => Number(getProductObj(item).price || 0);
const getProductImage = (item) => getProductObj(item).image || 'https://via.placeholder.com/150?text=No+Image';
// Same product in two sizes = two lines, so the key must include the size
const lineKey = (item) => `${getProductId(item)}-${item.size || 'nosize'}`;

// Use the server's subtotal: it's exactly what checkout will charge
const getSubtotal = (item) => {
  const stored = Number(item.subtotal);
  return stored > 0 ? stored : getProductPrice(item) * item.quantity;
};

const computedSubtotal = computed(() =>
  cartStore.items.reduce((sum, item) => sum + getSubtotal(item), 0)
);

function formatPrice(val) {
  return Number(val || 0).toLocaleString('en-PH', { minimumFractionDigits: 2 });
}

function onImgError(e) {
  e.target.src = 'https://via.placeholder.com/150?text=No+Image';
}

async function updateQty(item, newQty) {
  if (newQty < 1) return;
  const id = getProductId(item);
  try {
    await cartStore.updateQuantity(id, newQty, item.size || null);
  } catch (err) {
    notyf.error(err.response?.data?.message || 'Failed to update quantity.');
  }
}

async function removeItem(item) {
  const id = getProductId(item);
  try {
    await cartStore.removeFromCart(id, item.size || null);
    notyf.success('Item removed.');
  } catch (err) {
    notyf.error(err.response?.data?.message || 'Failed to remove item.');
  }
}

async function clearCart() {
  try {
    await cartStore.clearCart();
    notyf.success('Cart cleared.');
  } catch (err) {
    notyf.error(err.response?.data?.message || 'Failed to clear cart.');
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
  if (!isLoggedIn.value) {
    goToLogin();
    return;
  }
  await safeFetchCart();
});
</script>