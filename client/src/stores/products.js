import { defineStore } from 'pinia';
import api from '@/api/axios';

export const useProductsStore = defineStore('products', {
  state: () => ({
    products: [],
    loading: false,
    error: null,
  }),

  actions: {
    async fetchActiveProducts() {
      this.loading = true;
      this.error = null;
      try {
        const { data } = await api.get('/products/active');
        // Server returns a bare array for /products/active
        this.products = Array.isArray(data) ? data : data.products || [];
      } catch (err) {
        // 404 = "No products found" — treat as empty, not an error
        if (err.response?.status === 404) {
          this.products = [];
        } else {
          this.error = err.response?.data?.message || 'Failed to load products';
          console.error('fetchActiveProducts:', err);
        }
      } finally {
        this.loading = false;
      }
    },
  },
});