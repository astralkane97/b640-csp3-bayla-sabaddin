<template>
  <section class="card drip-card overflow-hidden">
    <div class="table-responsive">
      <table class="table drip-table mb-0">
        <thead>
          <tr>
            <th style="width: 70px;">Image</th>
            <th>Product</th>
            <th>Category</th>
            <th>Price</th>
            <th>Status</th>
            <th class="text-end">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="product in products" :key="product._id">
            <td>
              <img
                :src="product.image || placeholderImg"
                :alt="product.name"
                class="admin-product-thumb"
              />
            </td>
            <td>
              <div class="fw-bold">{{ product.name }}</div>
              <div class="small text-muted-custom text-truncate product-desc-cell">
                {{ product.description }}
              </div>
            </td>
            <td>{{ product.category || '—' }}</td>
            <td class="font-mono-drip text-nowrap">₱{{ formatPrice(product.price) }}</td>
            <td>
              <span class="drip-badge" :class="product.isActive ? 'drip-badge-success' : 'drip-badge-muted'">
                {{ product.isActive ? 'Active' : 'Archived' }}
              </span>
            </td>
            <td class="text-end">
              <div class="drip-actions">
                <button
                  type="button"
                  class="drip-action-btn"
                  @click="$emit('edit-product', product)"
                >
                  <span class="material-symbols-outlined" aria-hidden="true">edit</span>
                  Edit
                </button>

                <button
                  type="button"
                  class="drip-action-btn"
                  :class="product.isActive ? 'is-danger' : 'is-success'"
                  @click="$emit('toggle-status', product)"
                >
                  <span class="material-symbols-outlined" aria-hidden="true">
                    {{ product.isActive ? 'archive' : 'unarchive' }}
                  </span>
                  {{ product.isActive ? 'Archive' : 'Activate' }}
                </button>
              </div>
            </td>
          </tr>
          <tr v-if="products.length === 0">
            <td colspan="6" class="text-center py-4 text-muted-custom">No products found.</td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<script setup>
defineProps({
  products: {
    type: Array,
    required: true,
  },
});

defineEmits(['edit-product', 'toggle-status']);

const placeholderImg = 'https://placehold.co/150x150?text=No+Image';

function formatPrice(val) {
  return Number(val || 0).toLocaleString('en-PH', { minimumFractionDigits: 2 });
}
</script>