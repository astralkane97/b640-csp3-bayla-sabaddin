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

    async addToCart(productId, quantity = 1) {
      this.error = null;
      try {
        const { data } = await api.post('/cart/add-to-cart', {
          productId,
          quantity,
        });
        this.items = data.cart?.cartItems || [];
        this.totalPrice = data.cart?.totalPrice || 0;
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to add to cart';
        throw err;  // re-throw so the page can show a toast
      }
    },

    async updateQuantity(productId, quantity) {
      this.error = null;
      try {
        const { data } = await api.patch('/cart/update-cart-quantity', {
          productId,
          quantity,
        });
        this.items = data.cart?.cartItems || [];
        this.totalPrice = data.cart?.totalPrice || 0;
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to update quantity';
        throw err;
      }
    },

    async removeItem(productId) {
      this.error = null;
      try {
        const { data } = await api.patch(`/cart/${productId}/remove-from-cart`);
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