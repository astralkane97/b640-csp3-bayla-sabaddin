import { defineStore } from 'pinia';
import api from '@/api/axios';

export const useGlobalStore = defineStore('global', {
  state: () => ({
    user: {
      token: localStorage.getItem('token') || null,
      details: null
    }
  }),
  actions: {
    async getUserDetails(token) {
      try {
        const { data } = await api.get('/users/details', {
          headers: { Authorization: `Bearer ${token}` }
        });
        this.user.token = token;
        this.user.details = data.user || data;
      } catch (err) {
        console.error("Failed to get user details", err);
      }
    }
  }
});