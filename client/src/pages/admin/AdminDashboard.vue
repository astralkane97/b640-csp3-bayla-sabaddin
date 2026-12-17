<template>
  <div class="admin-dashboard-page d-flex min-vh-100">

    <!-- Admin Sidebar -->
    <aside class="drip-sidebar d-flex flex-column justify-content-between">
      <div class="p-4 d-flex flex-column gap-4">
        <div class="d-flex align-items-center justify-content-between">
          <router-link to="/" class="text-decoration-none d-inline-flex align-items-center gap-1">
            <span class="font-headline fs-3 text-uppercase text-white">DRIP</span>
            <span class="drip-dot" aria-hidden="true"></span>
          </router-link>
          <span class="drip-badge drip-badge-accent font-mono-drip">Admin</span>
        </div>

        <nav aria-label="Admin navigation" class="d-flex flex-column gap-1">
          <a href="#" class="drip-nav-item" :class="{ active: activeTab === 'dashboard' }" @click.prevent="activeTab = 'dashboard'">
            <span class="material-symbols-outlined" aria-hidden="true">dashboard</span>
            <span>Dashboard</span>
          </a>
          <a href="#" class="drip-nav-item" :class="{ active: activeTab === 'products' }" @click.prevent="activeTab = 'products'">
            <span class="material-symbols-outlined" aria-hidden="true">inventory_2</span>
            <span>Products</span>
          </a>
          <a href="#" class="drip-nav-item" :class="{ active: activeTab === 'orders' }" @click.prevent="activeTab = 'orders'">
            <span class="material-symbols-outlined" aria-hidden="true">receipt_long</span>
            <span>Orders</span>
          </a>
          <a href="#" class="drip-nav-item" :class="{ active: activeTab === 'users' }" @click.prevent="activeTab = 'users'">
            <span class="material-symbols-outlined" aria-hidden="true">group</span>
            <span>Users</span>
          </a>
          <router-link to="/" class="drip-nav-item mt-3 pt-3 sidebar-live-link">
            <span class="material-symbols-outlined" aria-hidden="true">open_in_new</span>
            <span>Live Store</span>
          </router-link>
        </nav>
      </div>

      <div class="p-4 d-flex align-items-center justify-content-between gap-2 sidebar-footer">
        <div class="d-flex align-items-center gap-2">
          <div class="d-flex align-items-center justify-content-center font-headline avatar-circle">
            {{ userInitials }}
          </div>
          <div>
            <p class="mb-0 text-white fw-semibold small">{{ userName }}</p>
            <p class="mb-0 drip-mono-sm text-muted-dark">STORE LEAD</p>
          </div>
        </div>
        <router-link to="/logout" aria-label="Logout" class="drip-icon-btn text-white">
          <span class="material-symbols-outlined">logout</span>
        </router-link>
      </div>
    </aside>

    <!-- Main Content -->
    <main class="flex-grow-1 p-4 p-lg-5 d-flex flex-column gap-4 main-content-area">

      <!-- ============ DASHBOARD TAB ============ -->
      <template v-if="activeTab === 'dashboard'">
        <header class="d-flex flex-wrap align-items-center justify-content-between gap-3">
          <div>
            <p class="drip-mono-sm mb-1 text-muted-custom">DROP 04 TELEMETRY</p>
            <h1 class="drip-headline-lg mb-0">Store Overview</h1>
          </div>
          <span class="drip-card px-3 py-2 drip-mono-sm">LAST 30 DAYS</span>
        </header>

        <div v-if="isLoading" class="text-center py-5">
          <div class="spinner-border" role="status"></div>
        </div>

        <template v-else>
          <!-- 4 Stat Cards -->
          <section class="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-4">
            <div class="col">
              <article class="card drip-card h-100 p-4 d-flex flex-column justify-content-between gap-3">
                <div class="d-flex align-items-center justify-content-between">
                  <span class="drip-label-muted">Total Sales</span>
                  <span class="material-symbols-outlined" aria-hidden="true">payments</span>
                </div>
                <div>
                  <p class="drip-headline-lg mb-1 font-mono-drip">₱{{ formatPrice(totalSales) }}</p>
                  <p class="drip-mono-sm mb-0 text-success-custom">ALL-TIME REVENUE</p>
                </div>
              </article>
            </div>
            <div class="col">
              <article class="card drip-card h-100 p-4 d-flex flex-column justify-content-between gap-3">
                <div class="d-flex align-items-center justify-content-between">
                  <span class="drip-label-muted">Orders</span>
                  <span class="material-symbols-outlined" aria-hidden="true">shopping_bag</span>
                </div>
                <div>
                  <p class="drip-headline-lg mb-1 font-mono-drip">{{ orders.length }}</p>
                  <p class="drip-mono-sm mb-0 text-muted-custom">TOTAL ORDERS</p>
                </div>
              </article>
            </div>
            <div class="col">
              <article class="card drip-card h-100 p-4 d-flex flex-column justify-content-between gap-3">
                <div class="d-flex align-items-center justify-content-between">
                  <span class="drip-label-muted">Products</span>
                  <span class="material-symbols-outlined" aria-hidden="true">inventory_2</span>
                </div>
                <div>
                  <p class="drip-headline-lg mb-1 font-mono-drip">{{ products.length }}</p>
                  <p class="drip-mono-sm mb-0 text-muted-custom">{{ activeProductCount }} ACTIVE</p>
                </div>
              </article>
            </div>
            <div class="col">
              <article class="card drip-card h-100 p-4 d-flex flex-column justify-content-between gap-3">
                <div class="d-flex align-items-center justify-content-between">
                  <span class="drip-label-muted">Customers</span>
                  <span class="material-symbols-outlined" aria-hidden="true">group</span>
                </div>
                <div>
                  <p class="drip-headline-lg mb-1 font-mono-drip">{{ uniqueCustomerCount }}</p>
                  <p class="drip-mono-sm mb-0 text-muted-custom">UNIQUE BUYERS</p>
                </div>
              </article>
            </div>
          </section>

          <!-- Weekly Revenue Chart -->
          <section class="card drip-card p-4 d-flex flex-column gap-3">
            <div class="d-flex align-items-center justify-content-between">
              <h2 class="drip-headline-md mb-0">Weekly Revenue</h2>
              <span class="drip-mono-sm text-muted-custom">MON – SUN</span>
            </div>
            <div class="drip-chart-grid">
              <div v-for="(bar, i) in weeklyRevenue" :key="i" class="drip-chart-col">
                <div class="drip-bar" :class="{ accent: bar.isMax }" :style="{ height: bar.height + '%' }"></div>
                <span class="drip-mono-sm" :class="{ 'fw-bold': bar.isMax, 'text-muted-custom': !bar.isMax }">
                  {{ bar.day }}
                </span>
              </div>
            </div>
          </section>

          <!-- Recent Orders -->
          <section class="card drip-card overflow-hidden">
            <div class="px-4 py-3 d-flex align-items-center justify-content-between section-header-border">
              <h2 class="drip-headline-md mb-0">Recent Orders</h2>
              <a href="#" class="drip-label text-decoration-underline" @click.prevent="activeTab = 'orders'">View All</a>
            </div>
            <div class="table-responsive">
              <table class="table drip-table mb-0">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Status</th>
                    <th class="text-end">Total</th>
                  </tr>
                </thead>
                <tbody>
                  <tr
                    v-for="order in recentOrders"
                    :key="order._id"
                    class="order-row-clickable"
                    @click="openOrderModal(order)"
                  >
                    <td class="font-mono-drip">#{{ order._id.slice(-6).toUpperCase() }}</td>
                    <td>{{ order.userId?.firstName }} {{ order.userId?.lastName }}</td>
                    <td>
                      <span class="drip-badge" :class="statusClass(order.status)">{{ order.status || 'Pending' }}</span>
                    </td>
                    <td class="font-mono-drip text-end">₱{{ formatPrice(order.totalPrice) }}</td>
                  </tr>
                  <tr v-if="recentOrders.length === 0">
                    <td colspan="4" class="text-center py-4 text-muted-custom">No orders yet.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </template>
      </template>

      <!-- ============ PRODUCTS TAB ============ -->
      <template v-if="activeTab === 'products'">
        <header class="d-flex flex-wrap align-items-center justify-content-between gap-3">
          <div>
            <p class="drip-mono-sm mb-1 text-muted-custom">INVENTORY MANAGEMENT</p>
            <h1 class="drip-headline-lg mb-0">All Products</h1>
          </div>
          <button class="btn btn-drip-primary" @click="openCreateModal">
            <span class="material-symbols-outlined" style="font-size: 18px;">add</span>
            Create Product
          </button>
        </header>

        <RetrieveProduct
          :products="products"
          @edit-product="openEditModal"
          @toggle-status="toggleStatus"
        />
      </template>

      <!-- ============ ORDERS TAB ============ -->
      <template v-if="activeTab === 'orders'">
        <header>
          <p class="drip-mono-sm mb-1 text-muted-custom">ORDER HISTORY</p>
          <h1 class="drip-headline-lg mb-0">All Orders</h1>
        </header>

        <section class="card drip-card overflow-hidden">
          <div class="table-responsive">
            <table class="table drip-table mb-0">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Items</th>
                  <th>Status</th>
                  <th class="text-end">Total</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="order in orders"
                  :key="order._id"
                  class="order-row-clickable"
                  @click="openOrderModal(order)"
                >
                  <td class="font-mono-drip">#{{ order._id.slice(-6).toUpperCase() }}</td>
                  <td>
                    <div>{{ order.userId?.firstName }} {{ order.userId?.lastName }}</div>
                    <div v-if="order.shipping?.country" class="drip-mono-sm text-muted-custom">
                      {{ order.shipping.city }}, {{ order.shipping.country }}
                    </div>
                  </td>
                  <td class="font-mono-drip">{{ order.productsOrdered?.length || 0 }}</td>
                  <td>
                    <span class="drip-badge" :class="statusClass(order.status)">{{ order.status || 'Pending' }}</span>
                  </td>
                  <td class="font-mono-drip text-end">₱{{ formatPrice(order.totalPrice) }}</td>
                  <td class="text-end">
                    <span class="material-symbols-outlined text-muted" style="font-size: 20px;">chevron_right</span>
                  </td>
                </tr>
                <tr v-if="orders.length === 0">
                  <td colspan="6" class="text-center py-4 text-muted-custom">No orders found.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </template>

      <!-- ============ USERS TAB ============ -->
      <template v-if="activeTab === 'users'">
        <UserManagement />
      </template>

    </main>

    <!-- Product Modals -->
    <CreateProduct ref="createModalRef" @create-success="fetchProducts" />
    <EditProduct ref="editModalRef" @edit-success="fetchProducts" />

    <!-- Order Detail Modal -->
    <OrderDetailModal
      :show="showOrderModal"
      :order="selectedOrder"
      @close="closeOrderModal"
      @updated="onOrderUpdated"
      @deleted="onOrderDeleted"
    />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { Notyf } from 'notyf';
import api from '@/api/axios';
import { useGlobalStore } from '@/stores/global';

import CreateProduct from '@/components/admin/CreateProduct.vue';
import RetrieveProduct from '@/components/admin/RetrieveProduct.vue';
import EditProduct from '@/components/admin/EditProduct.vue';
import OrderDetailModal from '@/components/admin/OrderDetailModal.vue';
import UserManagement from '@/components/admin/UserManagement.vue';

const router = useRouter();
const notyf = new Notyf();
const globalStore = useGlobalStore();

const activeTab = ref('dashboard');
const isLoading = ref(true);
const togglingId = ref(null);

const products = ref([]);
const orders = ref([]);

const createModalRef = ref(null);
const editModalRef = ref(null);

const showOrderModal = ref(false);
const selectedOrder = ref(null);

const userName = computed(() => {
  const details = globalStore.user?.details;
  if (details?.firstName) return `${details.firstName} ${details.lastName || ''}`.trim();
  return 'Store Lead';
});

const userInitials = computed(() => {
  return userName.value.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
});

const totalSales = computed(() =>
  orders.value.reduce((sum, o) => sum + (Number(o.totalPrice) || 0), 0)
);

const activeProductCount = computed(() =>
  products.value.filter(p => p.isActive).length
);

const uniqueCustomerCount = computed(() => {
  const set = new Set(orders.value.map(o => o.userId?._id || o.userId).filter(Boolean));
  return set.size;
});

const recentOrders = computed(() =>
  [...orders.value]
    .sort((a, b) => new Date(b.orderedOn || b.createdAt || 0) - new Date(a.orderedOn || a.createdAt || 0))
    .slice(0, 5)
);

const weeklyRevenue = computed(() => {
  const days = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
  const buckets = [0, 0, 0, 0, 0, 0, 0];
  orders.value.forEach(o => {
    const date = new Date(o.orderedOn || o.createdAt || Date.now());
    const idx = (date.getDay() + 6) % 7;
    buckets[idx] += Number(o.totalPrice) || 0;
  });
  const max = Math.max(...buckets, 1);
  return days.map((day, i) => ({
    day,
    height: Math.round((buckets[i] / max) * 100),
    isMax: buckets[i] === max && max > 0,
  }));
});

function statusClass(status) {
  const s = (status || 'Pending').toLowerCase();
  if (s === 'delivered' || s === 'completed' || s === 'accepted') return 'drip-badge-success';
  if (s === 'shipped') return 'drip-badge-accent';
  if (s === 'cancelled') return 'drip-badge-muted';
  return 'drip-badge-warning';
}

function formatPrice(val) {
  return Number(val || 0).toLocaleString('en-PH', { minimumFractionDigits: 2 });
}

async function fetchProducts() {
  try {
    const { data } = await api.get('/products/all');
    products.value = Array.isArray(data) ? data : data.products || [];
  } catch (err) {
    console.error('fetchProducts:', err);
    if (err.response?.status === 403) {
      notyf.error('Admin access required.');
      router.push('/login');
    }
  }
}

async function fetchOrders() {
  try {
    const { data } = await api.get('/orders/all-orders');
    orders.value = Array.isArray(data) ? data : data.orders || [];
  } catch (err) {
    if (err.response?.status === 404) {
      orders.value = [];
    } else {
      console.error('fetchOrders:', err);
    }
  }
}

function openCreateModal() {
  createModalRef.value?.openModal();
}

function openEditModal(product) {
  editModalRef.value?.openModal(product);
}

function openOrderModal(order) {
  selectedOrder.value = order;
  showOrderModal.value = true;
}

function closeOrderModal() {
  showOrderModal.value = false;
  selectedOrder.value = null;
}

function onOrderUpdated(updatedOrder) {
  const idx = orders.value.findIndex(o => o._id === updatedOrder._id);
  if (idx !== -1) orders.value[idx] = updatedOrder;
  fetchOrders();
}

function onOrderDeleted(orderId) {
  orders.value = orders.value.filter(o => o._id !== orderId);
}

async function toggleStatus(product) {
  togglingId.value = product._id;
  try {
    const endpoint = product.isActive
      ? `/products/${product._id}/archive`
      : `/products/${product._id}/activate`;
    await api.patch(endpoint);
    notyf.success(product.isActive ? 'Product archived.' : 'Product activated.');
    await fetchProducts();
  } catch (err) {
    notyf.error(err.response?.data?.message || 'Failed to update status.');
  } finally {
    togglingId.value = null;
  }
}

onMounted(async () => {
  try {
    await Promise.all([fetchProducts(), fetchOrders()]);
  } finally {
    isLoading.value = false;
  }
});
</script>