<template>
  <div class="orders-page d-flex flex-column min-vh-100">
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
          <router-link to="/account" aria-label="My Account" class="drip-icon-btn">
            <span class="material-symbols-outlined" aria-hidden="true">person</span>
          </router-link>
          <router-link to="/logout" aria-label="Logout" class="drip-icon-btn">
            <span class="material-symbols-outlined" aria-hidden="true">logout</span>
          </router-link>
        </div>
      </div>
    </header>

    <main class="flex-grow-1 drip-container w-100 py-5">
      <!-- Page header -->
      <div class="d-flex flex-wrap align-items-end justify-content-between gap-3 pb-4 mb-4 section-header-border">
        <div>
          <p class="drip-label drip-muted-text mb-2">Member Profile</p>
          <h1 class="font-headline text-uppercase orders-title mb-0">My Orders</h1>
          <p v-if="!loading && !error && orders.length" class="drip-mono-sm orders-count mt-2 mb-0">
            {{ orders.length }} ORDER{{ orders.length === 1 ? '' : 'S' }}
          </p>
        </div>
        <router-link to="/account" class="drip-btn-outline">
          <span class="material-symbols-outlined" aria-hidden="true">arrow_back</span>
          <span>Account</span>
        </router-link>
      </div>

      <!-- Loading -->
      <div v-if="loading" class="text-center py-5">
        <div class="spinner-border" role="status"><span class="visually-hidden">Loading…</span></div>
      </div>

      <!-- Error -->
      <div v-else-if="error" class="drip-card orders-empty">
        <span class="material-symbols-outlined orders-empty-icon d-block mx-auto" aria-hidden="true">error</span>
        <p class="orders-empty-text">{{ error }}</p>
        <button type="button" class="drip-btn-accent" @click="loadOrders">Retry</button>
      </div>

      <!-- Empty -->
      <div v-else-if="orders.length === 0" class="drip-card orders-empty">
        <span class="material-symbols-outlined orders-empty-icon d-block mx-auto" aria-hidden="true">receipt_long</span>
        <p class="orders-empty-text">You haven't placed any orders yet.</p>
        <router-link to="/products" class="drip-btn-accent">
          <span>Start Shopping</span>
          <span class="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
        </router-link>
      </div>

      <!-- Orders list -->
      <div v-else class="d-flex flex-column gap-3">
        <article
          v-for="order in orders"
          :key="order._id"
          class="drip-card order-card"
          :class="{ 'is-open': expanded === order._id }"
        >
          <!-- Summary row -->
          <button
            type="button"
            class="order-summary"
            :aria-expanded="expanded === order._id"
            :aria-controls="`order-${order._id}`"
            @click="toggle(order._id)"
          >
            <div>
              <div class="drip-mono-sm order-id mb-1">ORDER #{{ shortId(order._id) }}</div>
              <div class="order-date">{{ formatDate(order.orderedOn || order.createdAt) }}</div>
            </div>
            <div class="order-items-count">
              {{ itemCount(order) }} item{{ itemCount(order) === 1 ? '' : 's' }}
            </div>
            <span class="status-badge" :class="statusClass(order.status)">{{ order.status || 'Pending' }}</span>
            <span class="order-total">₱{{ formatPrice(order.totalPrice) }}</span>
            <span class="material-symbols-outlined order-chevron" aria-hidden="true">expand_more</span>
          </button>

          <!-- Details -->
          <div v-if="expanded === order._id" :id="`order-${order._id}`" class="order-details">
            <h2 class="detail-heading">Items</h2>
            <ul class="list-unstyled mb-4">
              <li v-for="(item, idx) in order.productsOrdered" :key="idx" class="order-item">
                <img
                  v-if="productOf(item).image"
                  :src="productOf(item).image"
                  :alt="productOf(item).name || 'Product'"
                  class="order-thumb"
                />
                <span v-else class="order-thumb order-thumb-empty" aria-hidden="true">
                  <span class="material-symbols-outlined">checkroom</span>
                </span>

                <div class="flex-grow-1">
                  <router-link
                    v-if="productOf(item)._id"
                    :to="`/products/${productOf(item)._id}`"
                    class="order-item-name"
                  >
                    {{ productOf(item).name || 'View product' }}
                  </router-link>
                  <span v-else class="order-item-name">Product no longer available</span>
                  <div class="order-item-meta drip-mono-sm mt-1">
                    QTY {{ item.quantity }}<span v-if="item.size"> · SIZE {{ item.size }}</span>
                  </div>
                </div>

                <div class="drip-mono-sm">₱{{ formatPrice(item.subtotal) }}</div>
              </li>
            </ul>

            <div class="row g-4">
              <div v-if="hasShipping(order)" class="col-12 col-md-6">
                <h2 class="detail-heading">Ship To</h2>
                <div class="detail-text">
                  <div class="fw-semibold">{{ order.shipping.firstName }} {{ order.shipping.lastName }}</div>
                  <div>{{ order.shipping.street }}</div>
                  <div>
                    {{ [order.shipping.city, order.shipping.region, order.shipping.postalCode].filter(Boolean).join(', ') }}
                  </div>
                  <div>{{ order.shipping.country }}</div>
                </div>
              </div>

              <div class="col-12" :class="{ 'col-md-6': hasShipping(order) }">
                <h2 class="detail-heading">Details</h2>
                <div class="detail-text">
                  <div>Delivery: <span class="text-capitalize">{{ order.deliveryMethod || 'standard' }}</span></div>
                  <div v-if="order.payment?.cardLast4">
                    Paid with card ending <span class="drip-mono-sm">{{ order.payment.cardLast4 }}</span>
                  </div>
                </div>
                <div class="detail-total-row">
                  <span class="drip-label">Total</span>
                  <span class="detail-total-value">₱{{ formatPrice(order.totalPrice) }}</span>
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import api from '@/api/axios';
import { useCartStore } from '@/stores/cart';

const router = useRouter();
const cartStore = useCartStore();

const orders = ref([]);
const loading = ref(true);
const error = ref('');
const expanded = ref(null);

const cartCount = computed(() =>
  cartStore.items?.reduce((sum, item) => sum + (item.quantity || 0), 0) || 0
);

async function loadOrders() {
  loading.value = true;
  error.value = '';
  try {
    const { data } = await api.get('/orders/my-orders');
    // Accept either { orders: [...] } or a bare array
    const list = Array.isArray(data) ? data : (data.orders || []);
    orders.value = [...list].sort(
      (a, b) => new Date(b.orderedOn || b.createdAt) - new Date(a.orderedOn || a.createdAt)
    );
  } catch (err) {
    // Some controllers return 404 when the user has no orders yet — treat as empty
    if (err.response?.status === 404) {
      orders.value = [];
    } else {
      error.value = err.response?.data?.message || 'Failed to load your orders';
    }
  } finally {
    loading.value = false;
  }
}

function toggle(id) {
  expanded.value = expanded.value === id ? null : id;
}

// Works whether productId is populated ({ _id, name, image }) or just an id string
function productOf(item) {
  const p = item.productId;
  if (p && typeof p === 'object') return p;
  return { _id: p || null };
}

function itemCount(order) {
  return (order.productsOrdered || []).reduce((sum, i) => sum + (i.quantity || 0), 0);
}

function hasShipping(order) {
  const s = order.shipping;
  return !!(s && (s.street || s.city || s.firstName));
}

function shortId(id) {
  return String(id).slice(-8).toUpperCase();
}

function formatDate(value) {
  if (!value) return '';
  return new Date(value).toLocaleDateString('en-PH', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function formatPrice(value) {
  return Number(value || 0).toLocaleString('en-PH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function statusClass(status) {
  switch ((status || 'Pending').toLowerCase()) {
    case 'processing':
      return 'status-processing';
    case 'shipped':
      return 'status-shipped';
    case 'delivered':
    case 'completed':
      return 'status-delivered';
    case 'cancelled':
    case 'canceled':
      return 'status-cancelled';
    default:
      return 'status-pending';
  }
}

onMounted(async () => {
  if (!localStorage.getItem('token')) {
    router.push('/login');
    return;
  }
  await cartStore.fetchCart();
  await loadOrders();
});
</script>