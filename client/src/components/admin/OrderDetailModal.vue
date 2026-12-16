<template>
  <div v-if="show" class="modal fade show d-block order-detail-modal" tabindex="-1" @click.self="close">
    <div class="modal-dialog modal-xl modal-dialog-centered modal-dialog-scrollable">
      <div class="modal-content border-0 shadow">

        <!-- Header -->
        <div class="modal-header bg-dark text-white border-0">
          <div>
            <p class="drip-mono-sm mb-0 modal-order-id">
              ORDER #{{ order?._id?.slice(-6).toUpperCase() }}
            </p>
            <h5 class="modal-title font-headline mb-0">Order Details</h5>
          </div>
          <button type="button" class="btn-close btn-close-white" @click="close"></button>
        </div>

        <!-- Body -->
        <div v-if="order" class="modal-body p-4">
          <div class="row g-4">

            <!-- Left: Items Ordered -->
            <div class="col-12 col-lg-7">
              <h6 class="drip-label mb-3">Items Ordered</h6>
              <div class="order-items-list">
                <div
                  v-for="(item, i) in order.productsOrdered"
                  :key="i"
                  class="order-item-row d-flex align-items-center gap-3 py-3"
                >
                  <img
                    :src="item.productId?.image || placeholderImg"
                    :alt="item.productId?.name || 'Product'"
                    class="order-item-thumb"
                    @error="onImgError"
                  />
                  <div class="flex-grow-1">
                    <div class="fw-semibold">{{ item.productId?.name || 'Product' }}</div>
                    <div class="drip-mono-sm text-muted">
                      QTY: {{ item.quantity }}
                      <template v-if="item.size"> • SIZE: {{ item.size }}</template>
                    </div>
                    <div class="drip-mono-sm text-muted">
                      ₱{{ formatPrice(item.productId?.price) }} each
                    </div>
                  </div>
                  <div class="drip-mono-md fw-bold">₱{{ formatPrice(item.subtotal) }}</div>
                </div>
              </div>

              <hr />

              <div class="d-flex justify-content-between">
                <span class="drip-label">Subtotal</span>
                <span class="drip-mono-md">₱{{ formatPrice(itemsSubtotal) }}</span>
              </div>
              <div class="d-flex justify-content-between mt-1">
                <span class="drip-label">Shipping ({{ order.deliveryMethod || 'standard' }})</span>
                <span class="drip-mono-md">
                  {{ order.deliveryMethod === 'express' ? '₱480.00' : 'Free' }}
                </span>
              </div>
              <div class="d-flex justify-content-between mt-2 pt-2 border-top">
                <strong class="drip-label-lg">Total</strong>
                <strong class="drip-mono-md">₱{{ formatPrice(order.totalPrice) }}</strong>
              </div>
            </div>

            <!-- Right: Customer, Shipping, Payment, Status, Notes -->
            <div class="col-12 col-lg-5">

              <h6 class="drip-label mb-2">Customer</h6>
              <div class="mb-3">
                <div class="fw-semibold">
                  {{ order.userId?.firstName }} {{ order.userId?.lastName }}
                </div>
                <div class="drip-mono-sm text-muted">{{ order.userId?.email }}</div>
              </div>

              <h6 class="drip-label mb-2">Shipping Address</h6>
              <div class="mb-3 small">
                <template v-if="order.shipping">
                  <div>{{ order.shipping.firstName }} {{ order.shipping.lastName }}</div>
                  <div>{{ order.shipping.street }}</div>
                  <div>
                    {{ order.shipping.city }}, {{ order.shipping.region }}
                    {{ order.shipping.postalCode }}
                  </div>
                  <div>{{ order.shipping.country }}</div>
                </template>
                <div v-else class="text-muted">No shipping address provided</div>
              </div>

              <h6 class="drip-label mb-2">Payment</h6>
              <div class="mb-3 small drip-mono-sm">
                <template v-if="order.payment?.cardLast4">
                  Card ending in ••••{{ order.payment.cardLast4 }}
                  <template v-if="order.payment.expiry"> — exp {{ order.payment.expiry }}</template>
                </template>
                <span v-else class="text-muted">No payment info</span>
              </div>

              <h6 class="drip-label mb-2">Status</h6>
              <select
                v-model="localStatus"
                class="form-select form-select-sm mb-3"
                @change="onStatusChange"
              >
                <option value="Pending">Pending</option>
                <option value="Accepted">Accepted</option>
                <option value="Shipped">Shipped</option>
                <option value="Delivered">Delivered</option>
                <option value="Cancelled">Cancelled</option>
              </select>

              <h6 class="drip-label mb-2">Admin Notes</h6>
              <textarea
                v-model="localNotes"
                class="form-control form-control-sm mb-2"
                rows="3"
                placeholder="Internal notes about this order..."
              ></textarea>
              <button
                type="button"
                class="btn btn-sm btn-outline-dark w-100"
                @click="saveNotes"
                :disabled="savingNotes"
              >
                <span v-if="savingNotes" class="spinner-border spinner-border-sm me-2"></span>
                Save Notes
              </button>
            </div>
          </div>
        </div>

        <!-- Footer -->
        <div class="modal-footer border-0 d-flex justify-content-between">
          <button
            type="button"
            class="btn btn-outline-danger"
            @click="deleteOrder"
            :disabled="isDeleting"
          >
            <span v-if="isDeleting" class="spinner-border spinner-border-sm me-2"></span>
            Delete Order
          </button>
          <div class="d-flex gap-2">
            <button type="button" class="btn btn-light" @click="close">Cancel</button>
            <button
              type="button"
              class="btn btn-dark"
              @click="acceptOrder"
              :disabled="isAccepting || order.status === 'Accepted'"
            >
              <span v-if="isAccepting" class="spinner-border spinner-border-sm me-2"></span>
              {{ order.status === 'Accepted' ? 'Already Accepted' : 'Accept Order' }}
            </button>
          </div>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue';
import { Notyf } from 'notyf';
import api from '@/api/axios';

const props = defineProps({
  show: { type: Boolean, default: false },
  order: { type: Object, default: null },
});

const emit = defineEmits(['close', 'updated', 'deleted']);

const notyf = new Notyf();

const localStatus = ref('Pending');
const localNotes = ref('');
const savingNotes = ref(false);
const isAccepting = ref(false);
const isDeleting = ref(false);

const placeholderImg = 'https://via.placeholder.com/150?text=No+Image';

function onImgError(e) {
  e.target.src = placeholderImg;
}

function formatPrice(val) {
  return Number(val || 0).toLocaleString('en-PH', { minimumFractionDigits: 2 });
}

const itemsSubtotal = computed(() => {
  if (!props.order) return 0;
  const shippingFee = props.order.deliveryMethod === 'express' ? 480 : 0;
  return Number(props.order.totalPrice || 0) - shippingFee;
});

watch(() => props.order, (val) => {
  if (val) {
    localStatus.value = val.status || 'Pending';
    localNotes.value = val.adminNotes || '';
  }
}, { immediate: true });

function close() {
  emit('close');
}

async function onStatusChange() {
  if (!props.order) return;
  try {
    const { data } = await api.patch(`/orders/${props.order._id}/status`, {
      status: localStatus.value,
    });
    notyf.success(`Status updated to ${localStatus.value}`);
    emit('updated', data.order);
  } catch (err) {
    notyf.error(err.response?.data?.message || 'Failed to update status');
  }
}

async function acceptOrder() {
  if (!props.order) return;
  isAccepting.value = true;
  try {
    const { data } = await api.patch(`/orders/${props.order._id}/status`, {
      status: 'Accepted',
    });
    localStatus.value = 'Accepted';
    notyf.success('Order accepted');
    emit('updated', data.order);
  } catch (err) {
    notyf.error(err.response?.data?.message || 'Failed to accept order');
  } finally {
    isAccepting.value = false;
  }
}

async function saveNotes() {
  if (!props.order) return;
  savingNotes.value = true;
  try {
    const { data } = await api.patch(`/orders/${props.order._id}/notes`, {
      adminNotes: localNotes.value,
    });
    notyf.success('Notes saved');
    emit('updated', data.order);
  } catch (err) {
    notyf.error(err.response?.data?.message || 'Failed to save notes');
  } finally {
    savingNotes.value = false;
  }
}

async function deleteOrder() {
  if (!props.order) return;
  if (!confirm('Delete this order permanently? This cannot be undone.')) return;
  isDeleting.value = true;
  try {
    await api.delete(`/orders/${props.order._id}`);
    notyf.success('Order deleted');
    emit('deleted', props.order._id);
    close();
  } catch (err) {
    notyf.error(err.response?.data?.message || 'Failed to delete order');
  } finally {
    isDeleting.value = false;
  }
}
</script>