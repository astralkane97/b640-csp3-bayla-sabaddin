<template>
  <div class="checkout-page d-flex flex-column min-vh-100">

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

      <!-- Progress Indicator -->
      <nav aria-label="Checkout steps" class="d-flex flex-wrap align-items-center gap-2 pb-4 mb-4 checkout-steps-border">
        <span class="drip-step-pill step-done">1. CART</span>
        <span aria-hidden="true" class="drip-step-arrow">→</span>
        <span class="drip-step-pill step-active">2. SHIPPING</span>
        <span aria-hidden="true" class="drip-step-arrow">→</span>
        <span class="drip-step-pill step-pending">3. PAYMENT</span>
        <span aria-hidden="true" class="drip-step-arrow">→</span>
        <span class="drip-step-pill step-pending">4. CONFIRM</span>
      </nav>

      <!-- Loading -->
      <div v-if="cartStore.loading" class="text-center py-5">
        <div class="spinner-border" role="status"></div>
        <p class="mt-3 drip-muted-text">Loading your cart...</p>
      </div>

      <!-- Empty cart -->
      <div v-else-if="cartStore.items.length === 0" class="drip-card text-center py-5">
        <div class="p-4">
          <h2 class="drip-empty-title">Nothing to check out</h2>
          <p class="drip-muted-text">Your cart is empty.</p>
          <router-link to="/products" class="btn btn-dark">Back to Shop</router-link>
        </div>
      </div>

      <!-- Active Checkout -->
      <div v-else class="row g-4 align-items-start">

        <!-- Left: Shipping, Delivery, Payment -->
        <form class="col-12 col-lg-7 d-flex flex-column gap-4" @submit.prevent="placeOrder">

          <!-- Shipping Address (International) -->
          <section class="drip-card p-4 d-flex flex-column gap-3">
            <h1 class="drip-headline-md mb-0">Shipping Address</h1>

            <div class="row g-3">
              <div class="col-12 col-sm-6">
                <label class="d-flex flex-column gap-1">
                  <span class="drip-label">First name</span>
                  <input v-model="shipping.firstName" type="text" class="form-control drip-input" required />
                </label>
              </div>
              <div class="col-12 col-sm-6">
                <label class="d-flex flex-column gap-1">
                  <span class="drip-label">Last name</span>
                  <input v-model="shipping.lastName" type="text" class="form-control drip-input" required />
                </label>
              </div>
            </div>

            <label class="d-flex flex-column gap-1">
              <span class="drip-label">Street address</span>
              <input v-model="shipping.street" type="text" class="form-control drip-input" placeholder="House number, street, apartment" required />
            </label>

            <div class="row g-3">
              <div class="col-12 col-sm-5">
                <label class="d-flex flex-column gap-1">
                  <span class="drip-label">City</span>
                  <input v-model="shipping.city" type="text" class="form-control drip-input" required />
                </label>
              </div>

              <div class="col-12 col-sm-4">
                <label class="d-flex flex-column gap-1">
                  <span class="drip-label">Region / Province</span>
                  <input v-model="shipping.region" type="text" class="form-control drip-input" required />
                </label>
              </div>

              <div class="col-12 col-sm-3">
                <label class="d-flex flex-column gap-1">
                  <span class="drip-label">Postal code</span>
                  <input v-model="shipping.postalCode" type="text" class="form-control drip-input font-mono-drip" required />
                </label>
              </div>
            </div>

            <!-- Country -->
            <label class="d-flex flex-column gap-1">
              <span class="drip-label">Country</span>
              <select v-model="shipping.country" class="form-control drip-input" required>
                <option value="" disabled>Select country</option>
                <option v-for="country in countries" :key="country" :value="country">{{ country }}</option>
              </select>
            </label>
          </section>

          <!-- Delivery Method -->
          <section class="drip-card p-4 d-flex flex-column gap-3">
            <h2 class="drip-headline-md mb-0">Delivery Method</h2>

            <label
              class="drip-delivery-option d-flex align-items-center justify-content-between gap-3"
              :class="{ active: deliveryMethod === 'standard' }"
              @click="deliveryMethod = 'standard'"
            >
              <div class="d-flex align-items-center gap-3">
                <input type="radio" name="delivery" value="standard" v-model="deliveryMethod" class="form-check-input mt-0" />
                <div>
                  <p class="fw-semibold mb-0 delivery-title">International Standard</p>
                  <p class="mb-0 drip-muted-text delivery-sub">5–10 business days with tracking</p>
                </div>
              </div>
              <span class="drip-mono-md text-uppercase delivery-free">Free</span>
            </label>

            <label
              class="drip-delivery-option d-flex align-items-center justify-content-between gap-3"
              :class="{ active: deliveryMethod === 'express' }"
              @click="deliveryMethod = 'express'"
            >
              <div class="d-flex align-items-center gap-3">
                <input type="radio" name="delivery" value="express" v-model="deliveryMethod" class="form-check-input mt-0" />
                <div>
                  <p class="fw-semibold mb-0 delivery-title">International Express</p>
                  <p class="mb-0 drip-muted-text delivery-sub">2–4 business days with tracking</p>
                </div>
              </div>
              <span class="drip-mono-md">₱480.00</span>
            </label>
          </section>

          <!-- Payment Method -->
          <section class="drip-card p-4 d-flex flex-column gap-3">
            <h2 class="drip-headline-md mb-0">Payment Method</h2>
            <label class="d-flex flex-column gap-1">
              <span class="drip-label">Card Number</span>
              <input v-model="payment.card" type="text" class="form-control drip-input font-mono-drip" placeholder="4532 •••• •••• 8841" required />
            </label>
            <div class="row g-3">
              <div class="col-6">
                <label class="d-flex flex-column gap-1">
                  <span class="drip-label">Expiry</span>
                  <input v-model="payment.expiry" type="text" class="form-control drip-input font-mono-drip" placeholder="09 / 29" required />
                </label>
              </div>
              <div class="col-6">
                <label class="d-flex flex-column gap-1">
                  <span class="drip-label">CVC</span>
                  <input v-model="payment.cvc" type="text" class="form-control drip-input font-mono-drip" placeholder="842" required />
                </label>
              </div>
            </div>
          </section>
        </form>

        <!-- Right: Sticky Order Summary -->
        <aside class="col-12 col-lg-5">
          <div class="drip-card p-4 d-flex flex-column gap-3 checkout-summary">
            <h2 class="drip-headline-md mb-0">Order Summary</h2>

            <div>
              <div
                v-for="item in cartStore.items"
                :key="getProductId(item)"
                class="py-2 d-flex align-items-center justify-content-between gap-3 summary-item-row"
              >
                <div class="d-flex align-items-center gap-3">
                  <img
                    :src="getProductImage(item)"
                    :alt="getProductName(item)"
                    class="drip-summary-thumb"
                    @error="onImgError"
                  />
                  <div>
                    <p class="fw-semibold mb-0 summary-item-name">{{ getProductName(item) }}</p>
                    <p class="drip-mono-sm mb-0 drip-muted-text">QTY: {{ item.quantity }}</p>
                  </div>
                </div>
                <span class="drip-mono-md">₱{{ formatPrice(getSubtotal(item)) }}</span>
              </div>
            </div>

            <div class="d-flex justify-content-between pt-2">
              <span class="drip-label">Subtotal</span>
              <span class="drip-mono-md">₱{{ formatPrice(computedSubtotal) }}</span>
            </div>
            <div class="d-flex justify-content-between">
              <span class="drip-label">Shipping</span>
              <span class="drip-mono-md">{{ deliveryMethod === 'express' ? '₱480.00' : 'Free' }}</span>
            </div>

            <hr class="my-2" />

            <div class="d-flex justify-content-between align-items-center">
              <strong class="drip-label-lg">Total</strong>
              <strong class="drip-headline-md font-mono-drip">₱{{ formatPrice(grandTotal) }}</strong>
            </div>

            <button
              type="button"
              class="drip-btn-accent w-100 mt-2"
              @click="placeOrder"
              :disabled="isPlacingOrder"
            >
              <span v-if="isPlacingOrder" class="spinner-border spinner-border-sm me-2"></span>
              {{ isPlacingOrder ? 'Processing...' : 'Place Order' }}
            </button>
          </div>
        </aside>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { Notyf } from 'notyf';
import api from '@/api/axios';
import { useCartStore } from '@/stores/cart';

const router = useRouter();
const notyf = new Notyf();
const cartStore = useCartStore();

const isPlacingOrder = ref(false);
const deliveryMethod = ref('standard');

const shipping = ref({
  firstName: '',
  lastName: '',
  street: '',
  city: '',
  region: '',
  postalCode: '',
  country: '',
});

const payment = ref({ card: '', expiry: '', cvc: '' });

const countries = [
  'Australia', 'Austria', 'Belgium', 'Brazil', 'Canada', 'China', 'Denmark',
  'Finland', 'France', 'Germany', 'Hong Kong', 'India', 'Indonesia', 'Ireland',
  'Italy', 'Japan', 'Malaysia', 'Mexico', 'Netherlands', 'New Zealand',
  'Norway', 'Philippines', 'Poland', 'Portugal', 'Saudi Arabia', 'Singapore',
  'South Korea', 'Spain', 'Sweden', 'Switzerland', 'Taiwan', 'Thailand',
  'Turkey', 'United Arab Emirates', 'United Kingdom', 'United States', 'Vietnam',
];

const isLoggedIn = computed(() => !!localStorage.getItem('token'));

const cartCount = computed(() =>
  cartStore.items?.reduce((sum, item) => sum + (item.quantity || 0), 0) || 0
);

const getProductObj = (item) => {
  if (item.productId && typeof item.productId === 'object') return item.productId;
  if (item.product && typeof item.product === 'object') return item.product;
  return {};
};
const getProductId = (item) => getProductObj(item)._id || item.productId || item._id;
const getProductName = (item) => getProductObj(item).name || 'Product';
const getProductPrice = (item) => Number(getProductObj(item).price || 0);
const getProductImage = (item) => getProductObj(item).image || 'https://via.placeholder.com/150?text=No+Image';
const getSubtotal = (item) => {
  const price = getProductPrice(item);
  return price > 0 ? price * item.quantity : Number(item.subtotal || 0);
};

const computedSubtotal = computed(() =>
  cartStore.items.reduce((sum, item) => sum + getSubtotal(item), 0)
);

const grandTotal = computed(() => {
  const shippingFee = deliveryMethod.value === 'express' ? 480 : 0;
  return computedSubtotal.value + shippingFee;
});

function formatPrice(val) {
  return Number(val || 0).toLocaleString('en-PH', { minimumFractionDigits: 2 });
}
function onImgError(e) {
  e.target.src = 'https://via.placeholder.com/150?text=No+Image';
}

async function placeOrder() {
  if (cartStore.items.length === 0) return;

  if (
    !shipping.value.firstName ||
    !shipping.value.lastName ||
    !shipping.value.street ||
    !shipping.value.city ||
    !shipping.value.region ||
    !shipping.value.postalCode ||
    !shipping.value.country
  ) {
    notyf.error('Please complete your shipping address.');
    return;
  }

  const cardDigits = (payment.value.card || '').replace(/\D/g, '');
  if (cardDigits.length < 12) {
    notyf.error('Please enter a valid card number.');
    return;
  }
  if (!payment.value.expiry || !payment.value.cvc) {
    notyf.error('Please complete your payment details.');
    return;
  }

  isPlacingOrder.value = true;

  try {
    const payload = {
      shipping: {
        firstName: shipping.value.firstName.trim(),
        lastName: shipping.value.lastName.trim(),
        street: shipping.value.street.trim(),
        city: shipping.value.city.trim(),
        region: shipping.value.region.trim(),
        postalCode: shipping.value.postalCode.trim(),
        country: shipping.value.country,
      },
      payment: {
        cardLast4: cardDigits.slice(-4),
        expiry: payment.value.expiry,
      },
      deliveryMethod: deliveryMethod.value,
    };

    await api.post('/orders/checkout', payload);
    notyf.success('Order placed successfully!');
    await cartStore.fetchCart();
    router.push('/products');
  } catch (err) {
    notyf.error(err.response?.data?.message || 'Failed to place order.');
  } finally {
    isPlacingOrder.value = false;
  }
}

onMounted(async () => {
  if (!isLoggedIn.value) {
    router.push('/login');
    return;
  }
  await cartStore.fetchCart();
});
</script>