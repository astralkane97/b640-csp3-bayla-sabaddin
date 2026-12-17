<template>
  <div ref="modalRef" class="modal fade" :id="modalId" tabindex="-1" aria-hidden="true">
    <div class="modal-dialog modal-lg modal-dialog-centered">
      <div class="modal-content border-0 shadow">
        <div class="modal-header bg-dark text-white border-0">
          <h5 class="modal-title font-headline">Edit Product</h5>
          <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal"></button>
        </div>
        <div class="modal-body p-4">
          <div class="row g-3">
            <div class="col-md-8">
              <label class="form-label small text-uppercase fw-bold">Name</label>
              <input v-model="name" type="text" class="form-control" required />
            </div>
            <div class="col-md-4">
              <label class="form-label small text-uppercase fw-bold">Price (₱)</label>
              <input v-model.number="price" type="number" class="form-control" min="0" required />
            </div>
            <div class="col-md-6">
              <label class="form-label small text-uppercase fw-bold">Category</label>
              <input v-model="category" type="text" class="form-control" />
            </div>
            <div class="col-md-6">
              <label class="form-label small text-uppercase fw-bold">Image URL</label>
              <input v-model="image" type="url" class="form-control" />
            </div>
            <div class="col-12">
              <label class="form-label small text-uppercase fw-bold">Description</label>
              <textarea v-model="description" class="form-control" rows="3" required></textarea>
            </div>
            <div class="col-12">
              <label class="form-label small text-uppercase fw-bold">Sizes (comma separated)</label>
              <input v-model="sizesString" type="text" class="form-control" placeholder="S, M, L, XL" />
            </div>
          </div>
        </div>
        <div class="modal-footer border-0 pt-0">
          <button type="button" class="btn btn-light" data-bs-dismiss="modal">Cancel</button>
          <button type="button" class="btn btn-dark" @click="saveChanges" :disabled="isLoading">
            <span v-if="isLoading" class="spinner-border spinner-border-sm me-2"></span>
            {{ isLoading ? 'Saving...' : 'Save Changes' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Modal } from 'bootstrap';
import { ref } from 'vue';
import { Notyf } from 'notyf';
import api from '@/api/axios';

const emit = defineEmits(['edit-success']);

const modalRef = ref(null);
const modalId = 'editProductModal';
let modalInstance = null;

const notyf = new Notyf();

const productId = ref('');
const name = ref('');
const description = ref('');
const price = ref(0);
const category = ref('');
const image = ref('');
const sizesString = ref('');
const isLoading = ref(false);

function openModal(product) {
  productId.value = product._id;
  name.value = product.name;
  description.value = product.description;
  price.value = product.price;
  category.value = product.category || '';
  image.value = product.image || '';
  sizesString.value = (product.sizes || []).join(', ');

  if (!modalInstance) {
    modalInstance = new Modal(modalRef.value);
  }
  modalInstance.show();
}

function hideModal() {
  if (modalInstance) modalInstance.hide();
}

async function saveChanges() {
  if (!name.value || !description.value || !price.value) {
    notyf.error('Please fill in all required fields.');
    return;
  }

  try {
    isLoading.value = true;

    await api.patch(`/products/${productId.value}/update`, {
      name: name.value,
      description: description.value,
      price: price.value,
      category: category.value,
      image: image.value,
      sizes: sizesString.value.split(',').map(s => s.trim()).filter(Boolean),
    });

    notyf.success('Product updated successfully!');
    emit('edit-success');
    hideModal();
  } catch (err) {
    notyf.error(err.response?.data?.message || 'Failed to update product.');
  } finally {
    isLoading.value = false;
  }
}

defineExpose({ openModal });
</script>