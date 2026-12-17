<template>
  <div class="products-catalog-page d-flex flex-column min-vh-100">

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
          <button type="button" aria-label="Search catalog" class="drip-icon-btn" @click="focusSearch">
            <span class="material-symbols-outlined" aria-hidden="true">search</span>
          </button>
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
        <span class="drip-black-text">SHOP ALL</span>
      </nav>

      <!-- Header + Sort -->
      <div class="d-flex flex-wrap align-items-end justify-content-between gap-3 pb-4 drip-border-bottom mb-5">
        <div>
          <h1 class="drip-display-md mb-1">All Streetwear</h1>
          <p class="drip-mono-sm mb-0 drip-muted-text">
            SHOWING {{ paginatedProducts.length }} OF {{ filteredProducts.length }} PIECES
          </p>
        </div>
        <label class="d-flex align-items-center gap-2">
          <span class="drip-label-muted">Sort</span>
          <select v-model="sortBy" class="form-select drip-select w-auto">
            <option value="newest">Newest Drops</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name-asc">Name: A–Z</option>
          </select>
        </label>
      </div>

      <div class="row g-5">
        <!-- Filter Sidebar -->
        <aside class="col-12 col-lg-3 d-flex flex-column gap-4">
          <div class="drip-border-bottom pb-4">
            <h2 class="drip-label mb-3">Search</h2>
            <input
              ref="searchInput"
              v-model="searchQuery"
              type="search"
              class="form-control drip-select"
              placeholder="Search products..."
              aria-label="Search products"
            />
          </div>

          <div class="drip-border-bottom pb-4">
            <h2 class="drip-label mb-3">Category</h2>
            <div class="d-flex flex-column gap-2">
              <div class="form-check" v-for="cat in categories" :key="cat">
                <input
                  class="form-check-input drip-checkbox"
                  type="checkbox"
                  :id="`cat-${cat}`"
                  :value="cat"
                  v-model="selectedCategories"
                />
                <label class="form-check-label" :for="`cat-${cat}`">{{ cat }}</label>
              </div>
            </div>
          </div>

          <div class="drip-border-bottom pb-4">
            <h2 class="drip-label mb-3">Size</h2>
            <div class="row g-2">
              <div v-for="size in sizes" :key="size" class="col-3">
                <button
                  type="button"
                  class="drip-size-btn"
                  :class="{ active: selectedSizes.includes(size) }"
                  :aria-pressed="selectedSizes.includes(size)"
                  @click="toggleSize(size)"
                >
                  {{ size }}
                </button>
              </div>
            </div>
          </div>

          <div>
            <h2 class="drip-label mb-3">Price Range</h2>
            <div class="input-group input-group-sm">
              <input v-model.number="priceMin" type="number" min="0" class="form-control" placeholder="Min" aria-label="Minimum price" />
              <span class="input-group-text">—</span>
              <input v-model.number="priceMax" type="number" min="0" class="form-control" placeholder="Max" aria-label="Maximum price" />
            </div>
            <button type="button" class="btn btn-outline-dark w-100 mt-3 drip-btn-outline" @click="resetFilters">
              Clear Filters
            </button>
          </div>
        </aside>

        <!-- Product Grid -->
        <section class="col-12 col-lg-9 d-flex flex-column gap-4">
          <!-- Loading -->
          <div v-if="loading" class="text-center py-5">
            <div class="spinner-border" role="status"></div>
            <p class="mt-3 drip-muted-text mb-0">Loading products...</p>
          </div>

          <!-- Empty -->
          <div v-else-if="filteredProducts.length === 0" class="card border-0 shadow-sm text-center py-5">
            <div class="card-body">
              <h2 class="drip-empty-title">No products found</h2>
              <p class="drip-muted-text">Try adjusting your filters or search.</p>
              <button type="button" class="btn btn-dark" @click="resetFilters">Reset Filters</button>
            </div>
          </div>

          <!-- Grid -->
          <div v-else class="row row-cols-1 row-cols-sm-2 row-cols-lg-3 g-4">
            <div v-for="product in paginatedProducts" :key="product._id" class="col">
              <article class="card drip-product-card h-100">
                <div class="drip-product-media">
                  <router-link :to="`/products/${product._id}`" class="drip-product-media-link">
                    <img
                      :src="product.image || placeholderImg"
                      :alt="product.name"
                      loading="lazy"
                      @error="onImgError"
                    />
                  </router-link>
                  <div class="drip-quick-add">
                    <button
                      type="button"
                      class="btn btn-drip-accent w-100"
                      @click="addToCart(product)"
                      :disabled="addingToCart === product._id"
                    >
                      <span v-if="addingToCart === product._id" class="spinner-border spinner-border-sm" aria-hidden="true"></span>
                      <span v-else>Add to Cart</span>
                    </button>
                  </div>
                </div>
                <div class="card-body p-3">
                  <span class="badge drip-badge mb-2 text-uppercase">{{ product.category }}</span>
                  <h3 class="drip-product-title">
                    <router-link :to="`/products/${product._id}`">{{ product.name }}</router-link>
                  </h3>
                  <p class="font-mono-drip mb-0 drip-price">₱{{ formatPrice(product.price) }}</p>
                </div>
              </article>
            </div>
          </div>

          <!-- Pagination -->
          <nav v-if="totalPages > 1" aria-label="Pagination" class="mt-4 d-flex justify-content-center flex-wrap gap-2">
            <button
              type="button"
              class="drip-page-btn"
              :disabled="currentPage === 1"
              @click="currentPage--"
            >
              Prev
            </button>
            <button
              v-for="page in totalPages"
              :key="page"
              type="button"
              class="drip-page-btn"
              :class="{ active: currentPage === page }"
              :aria-current="currentPage === page ? 'page' : undefined"
              @click="currentPage = page"
            >
              {{ page }}
            </button>
            <button
              type="button"
              class="drip-page-btn"
              :disabled="currentPage === totalPages"
              @click="currentPage++"
            >
              Next
            </button>
          </nav>
        </section>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue';
import { useRouter } from 'vue-router';
import { Notyf } from 'notyf';
import { useProductsStore } from '@/stores/products';
import { useCartStore } from '@/stores/cart';

const router = useRouter();

// Send to login, remembering where to come back to
function goToLogin(target) {
  router.push({ path: '/login', query: { redirect: target || router.currentRoute.value.fullPath } });
}
const notyf = new Notyf();
const productsStore = useProductsStore();
const cartStore = useCartStore();
const searchInput = ref(null);

function focusSearch() {
  searchInput.value?.focus();
  searchInput.value?.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

const products = ref([]);
const loading = ref(true);
const addingToCart = ref(null);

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

const searchQuery = ref('');
const selectedCategories = ref([]);
const selectedSizes = ref([]);
const priceMin = ref(null);
const priceMax = ref(null);
const sortBy = ref('newest');

const currentPage = ref(1);
const perPage = 9;

const isLoggedIn = computed(() => !!localStorage.getItem('token'));

// ✅ Fixed: counts total quantity, not line items
const cartCount = computed(() =>
  cartStore.items?.reduce((sum, item) => sum + (item.quantity || 0), 0) || 0
);

const categories = computed(() => {
  const set = new Set(products.value.map((p) => p.category).filter(Boolean));
  return [...set];
});
const sizes = ['S', 'M', 'L', 'XL'];

const hasValue = (v) => v !== null && v !== '' && !Number.isNaN(v);

const filteredProducts = computed(() => {
  let list = [...products.value];
  if (searchQuery.value.trim()) {
    const q = searchQuery.value.trim().toLowerCase();
    list = list.filter((p) => (p.name || '').toLowerCase().includes(q));
  }
  if (selectedCategories.value.length) {
    list = list.filter((p) => selectedCategories.value.includes(p.category));
  }
  if (selectedSizes.value.length) {
    list = list.filter((p) => (p.sizes || []).some((s) => selectedSizes.value.includes(s)));
  }
  if (hasValue(priceMin.value)) list = list.filter((p) => p.price >= priceMin.value);
  if (hasValue(priceMax.value)) list = list.filter((p) => p.price <= priceMax.value);

  switch (sortBy.value) {
    case 'price-asc': list.sort((a, b) => a.price - b.price); break;
    case 'price-desc': list.sort((a, b) => b.price - a.price); break;
    case 'name-asc': list.sort((a, b) => (a.name || '').localeCompare(b.name || '')); break;
    default: list.sort((a, b) => new Date(b.createdOn || 0) - new Date(a.createdOn || 0));
  }
  return list;
});

const totalPages = computed(() => Math.ceil(filteredProducts.value.length / perPage));
const paginatedProducts = computed(() => {
  const start = (currentPage.value - 1) * perPage;
  return filteredProducts.value.slice(start, start + perPage);
});

watch([searchQuery, selectedCategories, selectedSizes, priceMin, priceMax, sortBy], () => {
  currentPage.value = 1;
}, { deep: true });

function toggleSize(size) {
  const i = selectedSizes.value.indexOf(size);
  if (i === -1) selectedSizes.value.push(size);
  else selectedSizes.value.splice(i, 1);
}

function resetFilters() {
  searchQuery.value = '';
  selectedCategories.value = [];
  selectedSizes.value = [];
  priceMin.value = null;
  priceMax.value = null;
  sortBy.value = 'newest';
  currentPage.value = 1;
}

function formatPrice(value) {
  return Number(value || 0).toLocaleString('en-PH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

async function addToCart(product) {
  if (!isLoggedIn.value) {
    notyf.error('Please log in to add items to your cart.');
    goToLogin(`/products/${product._id}`);
    return;
  }
  // Products with more than one size need a size picked on the product page
  if ((product.sizes?.length || 0) > 1) {
    notyf.success('Choose a size to add this item.');
    router.push(`/products/${product._id}`);
    return;
  }
  addingToCart.value = product._id;
  try {
    const size = product.sizes?.length === 1 ? product.sizes[0] : null;
    await cartStore.addToCart(product._id, 1, size);
    notyf.success('Added to cart');
  } catch (err) {
    const status = err.response?.status;
    if (status === 401) {
      notyf.error('Please log in to add items to your cart.');
      goToLogin(`/products/${product._id}`);
    } else if (status === 403) {
      notyf.error('Admin accounts cannot shop. Log in as a customer.');
    } else {
      notyf.error(err.response?.data?.message || 'Could not add to cart.');
    }
  } finally {
    addingToCart.value = null;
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
  try {
    await productsStore.fetchActiveProducts();
    products.value = productsStore.products || [];
  } catch (err) {
    console.error('Failed to load products:', err);
  } finally {
    loading.value = false;
  }
});
</script>