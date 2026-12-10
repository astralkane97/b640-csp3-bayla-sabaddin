<template>
  <div class="products-catalog-page">
    <!-- Page header -->
    <section class="catalog-header py-4 py-lg-5">
      <div class="container">
        <nav aria-label="breadcrumb">
          <ol class="breadcrumb mb-2">
            <li class="breadcrumb-item"><router-link to="/">Home</router-link></li>
            <li class="breadcrumb-item active" aria-current="page">Shop</li>
          </ol>
        </nav>
        <h1 class="display-5 fw-bold mb-1">All Products</h1>
        <p class="catalog-count mb-0">{{ filteredProducts.length }} items available</p>
      </div>
    </section>

    <div class="container py-4 py-lg-5">
      <div class="row g-4">
        <!-- Sidebar filters -->
        <aside class="col-lg-3">
          <div class="card border-0 shadow-sm catalog-filter-card">
            <div class="card-body">
              <h6 class="text-uppercase fw-bold mb-3">Search</h6>
              <input
                v-model="searchQuery"
                type="search"
                class="form-control mb-4"
                placeholder="Search products..."
              />

              <h6 class="text-uppercase fw-bold mb-3">Category</h6>
              <div class="mb-4">
                <div class="form-check mb-1" v-for="cat in categories" :key="cat">
                  <input
                    class="form-check-input"
                    type="checkbox"
                    :id="`cat-${cat}`"
                    :value="cat"
                    v-model="selectedCategories"
                  />
                  <label class="form-check-label" :for="`cat-${cat}`">{{ cat }}</label>
                </div>
              </div>

              <h6 class="text-uppercase fw-bold mb-3">Size</h6>
              <div class="d-flex flex-wrap gap-2 mb-4">
                <button
                  v-for="size in sizes"
                  :key="size"
                  type="button"
                  class="btn btn-sm size-toggle"
                  :class="selectedSizes.includes(size) ? 'btn-dark' : 'btn-outline-secondary'"
                  @click="toggleSize(size)"
                >
                  {{ size }}
                </button>
              </div>

              <h6 class="text-uppercase fw-bold mb-3">Price Range</h6>
              <div class="input-group input-group-sm mb-2">
                <input v-model.number="priceMin" type="number" class="form-control" placeholder="Min" />
                <span class="input-group-text">—</span>
                <input v-model.number="priceMax" type="number" class="form-control" placeholder="Max" />
              </div>

              <button class="btn btn-outline-dark w-100 mt-3" @click="resetFilters">
                Clear Filters
              </button>
            </div>
          </div>
        </aside>

        <!-- Product grid -->
        <main class="col-lg-9">
          <!-- Sort bar -->
          <div class="d-flex justify-content-between align-items-center mb-3">
            <small class="catalog-count">
              Showing {{ paginatedProducts.length }} of {{ filteredProducts.length }}
            </small>
            <select v-model="sortBy" class="form-select form-select-sm catalog-sort">
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A–Z</option>
            </select>
          </div>

          <!-- Loading -->
          <div v-if="loading" class="text-center py-5">
            <div class="spinner-border" role="status"></div>
            <p class="mt-3 catalog-count mb-0">Loading products...</p>
          </div>

          <!-- Empty -->
          <div v-else-if="filteredProducts.length === 0" class="card border-0 shadow-sm text-center py-5">
            <div class="card-body">
              <h4 class="fw-bold">No products found</h4>
              <p class="catalog-count">Try adjusting your filters or search.</p>
              <button class="btn btn-dark" @click="resetFilters">Reset Filters</button>
            </div>
          </div>

          <!-- Grid -->
          <div v-else class="row g-3 g-md-4">
            <div v-for="product in paginatedProducts" :key="product._id" class="col-6 col-md-4">
              <div class="card border-0 shadow-sm h-100 catalog-product-card">
                <router-link :to="`/products/${product._id}`" class="ratio ratio-1x1 catalog-img-wrap">
                  <img
                    :src="product.image || placeholderImg"
                    :alt="product.name"
                    class="catalog-img"
                    loading="lazy"
                  />
                </router-link>
                <div class="card-body d-flex flex-column p-3">
                  <span class="badge catalog-badge mb-2 align-self-start text-uppercase">
                    {{ product.category }}
                  </span>
                  <router-link
                    :to="`/products/${product._id}`"
                    class="text-decoration-none fw-semibold catalog-product-name"
                  >
                    {{ product.name }}
                  </router-link>
                  <div class="mt-auto d-flex justify-content-between align-items-center pt-2">
                    <span class="fw-bold">₱{{ formatPrice(product.price) }}</span>
                    <button
                      class="btn btn-sm btn-dark"
                      @click="addToCart(product)"
                      :disabled="addingToCart === product._id"
                    >
                      <span v-if="addingToCart === product._id" class="spinner-border spinner-border-sm"></span>
                      <span v-else>Add</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Pagination -->
          <nav v-if="totalPages > 1" class="mt-5">
            <ul class="pagination justify-content-center catalog-pagination">
              <li class="page-item" :class="{ disabled: currentPage === 1 }">
                <button class="page-link" @click="currentPage--">Previous</button>
              </li>
              <li
                v-for="page in totalPages"
                :key="page"
                class="page-item"
                :class="{ active: currentPage === page }"
              >
                <button class="page-link" @click="currentPage = page">{{ page }}</button>
              </li>
              <li class="page-item" :class="{ disabled: currentPage === totalPages }">
                <button class="page-link" @click="currentPage++">Next</button>
              </li>
            </ul>
          </nav>
        </main>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue';
import { useProductsStore } from '@/stores/products';
import { useCartStore } from '@/stores/cart';

const productsStore = useProductsStore();
const cartStore = useCartStore();

const products = ref([]);
const loading = ref(true);
const addingToCart = ref(null);
const placeholderImg = 'https://via.placeholder.com/600x600?text=No+Image';

const searchQuery = ref('');
const selectedCategories = ref([]);
const selectedSizes = ref([]);
const priceMin = ref(null);
const priceMax = ref(null);
const sortBy = ref('newest');

const currentPage = ref(1);
const perPage = 9;

const categories = computed(() => {
  const set = new Set(products.value.map((p) => p.category).filter(Boolean));
  return [...set];
});
const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

const filteredProducts = computed(() => {
  let list = [...products.value];
  if (searchQuery.value.trim()) {
    const q = searchQuery.value.toLowerCase();
    list = list.filter((p) => p.name.toLowerCase().includes(q));
  }
  if (selectedCategories.value.length) {
    list = list.filter((p) => selectedCategories.value.includes(p.category));
  }
  if (selectedSizes.value.length) {
    list = list.filter((p) => (p.sizes || []).some((s) => selectedSizes.value.includes(s)));
  }
  if (priceMin.value != null) list = list.filter((p) => p.price >= priceMin.value);
  if (priceMax.value != null) list = list.filter((p) => p.price <= priceMax.value);

  switch (sortBy.value) {
    case 'price-asc': list.sort((a, b) => a.price - b.price); break;
    case 'price-desc': list.sort((a, b) => b.price - a.price); break;
    case 'name-asc': list.sort((a, b) => a.name.localeCompare(b.name)); break;
    default: list.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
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
});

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
  return Number(value || 0).toLocaleString('en-PH', { minimumFractionDigits: 2 });
}

async function addToCart(product) {
  addingToCart.value = product._id;
  try {
    await cartStore.addToCart(product._id, 1);
  } catch (err) {
    console.error('Failed to add to cart:', err);
  } finally {
    addingToCart.value = null;
  }
}

onMounted(async () => {
  try {
    await productsStore.fetchActiveProducts();
    products.value = productsStore.products;
  } catch (err) {
    console.error('Failed to load products:', err);
  } finally {
    loading.value = false;
  }
});
</script>