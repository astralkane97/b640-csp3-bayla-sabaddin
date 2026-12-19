import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:4000',
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Pages that only make sense when logged in.
// Everything else (home, shop, product pages, new drops, about) stays open to visitors.
const PROTECTED_PATHS = ['/cart', '/checkout', '/account', '/orders', '/admin'];

function isProtectedPage(pathname) {
  return PROTECTED_PATHS.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const hadToken = !!error.config?.headers?.Authorization;
    const isLoginCall = /\/users\/(login|google-login)$/.test(error.config?.url || '');


    if (status === 401 && hadToken && !isLoginCall) {
      localStorage.removeItem('token');

      const path = window.location.pathname;
      if (isProtectedPage(path)) {
        const back = encodeURIComponent(path + window.location.search);
        window.location.href = `/login?redirect=${back}`;
      }
    }

    return Promise.reject(error);
  }
);

export default api;