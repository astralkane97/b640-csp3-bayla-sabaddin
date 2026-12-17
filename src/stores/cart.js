import { defineStore } from 'pinia';
import api from '@/api/axios';

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [],
    totalPrice: 0,
    loading: false,
    error: null,
  }),

  getters: {
    itemCount: (state) => state.items.length,

    totalQuantity: (state) =>
      state.items.reduce((sum, item) => sum + (item.quantity || 0), 0),
  },

  actions: {
    async fetchCart() {
      this.loading = true;
      this.error = null;
      try {
        const { data } = await api.get('/cart/get-cart');
        this.items = data.cart?.cartItems || [];
        this.totalPrice = data.cart?.totalPrice || 0;
      } catch (err) {
        if (err.response?.status === 404) {
          // No cart yet — normal for a new user
          this.items = [];
          this.totalPrice = 0;
        } else {
          this.error = err.response?.data?.message || 'Failed to load cart';
          console.error('fetchCart:', err);
        }
      } finally {
        this.loading = false;
      }
    },

    async addToCart(productId, quantity = 1, size = null) {
      this.error = null;
      try {
        const body = { productId, quantity };
        if (size) body.size = size;
        const { data } = await api.post('/cart/add-to-cart', body);
        this.items = data.cart?.cartItems || [];
        this.totalPrice = data.cart?.totalPrice || 0;
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to add to cart';
        throw err;
      }
    },

    async updateQuantity(productId, quantity, size = null) {
      this.error = null;
      try {
        const body = { productId, quantity };
        if (size) body.size = size;
        const { data } = await api.patch('/cart/update-cart-quantity', body);
        this.items = data.cart?.cartItems || [];
        this.totalPrice = data.cart?.totalPrice || 0;
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to update quantity';
        throw err;
      }
    },

    async removeFromCart(productId, size = null) {
      this.error = null;
      try {
        // Normalize size: treat empty string and literal "null" as no size
        const cleanSize =
          size && size !== 'null' ? String(size).trim() : null;
        const query = cleanSize ? `?size=${encodeURIComponent(cleanSize)}` : '';
        const { data } = await api.patch(`/cart/${productId}/remove-from-cart${query}`);
        this.items = data.cart?.cartItems || [];
        this.totalPrice = data.cart?.totalPrice || 0;
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to remove item';
        throw err;
      }
    },

    async clearCart() {
      this.error = null;
      try {
        const { data } = await api.put('/cart/clear-cart');
        this.items = data.cart?.cartItems || [];
        this.totalPrice = data.cart?.totalPrice || 0;
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to clear cart';
        throw err;
      }
    },
  },
});