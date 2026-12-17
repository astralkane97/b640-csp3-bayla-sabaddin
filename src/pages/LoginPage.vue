<template>
  <main class="login-page">
    <div class="login-card">
      <header class="login-header">
        <router-link to="/" class="login-logo">
          <span class="login-logo-text">DRIP</span>
          <span class="login-logo-dot" aria-hidden="true"></span>
        </router-link>
        <h1 class="login-title">Member Sign In</h1>
        <p class="login-subtitle">Access early drops and track your orders.</p>
      </header>

      <form class="login-form" @submit.prevent="handleSubmit">
        <!-- Email -->
        <div class="login-field">
          <label for="loginEmail" class="login-label">Email</label>
          <div class="login-input-wrap">
            <span class="material-symbols-outlined login-input-icon" aria-hidden="true">mail</span>
            <input
              id="loginEmail"
              v-model="email"
              type="email"
              placeholder="you@drip.store"
              inputmode="email"
              autocomplete="email"
              required
              class="login-input login-input--icon"
            />
          </div>
        </div>

        <!-- Password -->
        <div class="login-field">
          <div class="login-label-row">
            <label for="loginPassword" class="login-label">Password</label>
            <a href="#forgot" class="login-link">Forgot password?</a>
          </div>
          <input
            id="loginPassword"
            v-model="password"
            type="password"
            placeholder="••••••••••••"
            autocomplete="current-password"
            required
            class="login-input"
          />
        </div>

        <!-- Submit -->
        <button
          type="submit"
          class="login-submit"
          :disabled="!isEnabled || submitting"
        >
          <span v-if="submitting" class="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>
          {{ submitting ? 'Signing in...' : 'Sign In' }}
        </button>
      </form>

      <!-- Divider -->
      <div class="login-divider">
        <span>OR</span>
      </div>

      <!-- Google Login Button -->
      <div class="google-login-wrap">
        <GoogleLogin :callback="handleGoogleResponse" />
      </div>

      <footer class="login-footer">
        <p>
          New to DRIP?
          <router-link :to="{ path: '/register', query: route.query }" class="login-link login-link--bold">
            Create an account
          </router-link>
        </p>
      </footer>
    </div>
  </main>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { Notyf } from 'notyf';
import { GoogleLogin } from 'vue3-google-login';
import api from '@/api/axios';
import { useGlobalStore } from '@/stores/global';

const route = useRoute();
const router = useRouter();

// Where to go after signing in: admins → dashboard; members → the page they came from
function afterLoginPath(isAdmin) {
  if (isAdmin) return '/admin';
  const target = route.query.redirect;
  // Only allow internal paths (blocks redirects to other sites)
  if (typeof target === 'string' && target.startsWith('/') && !target.startsWith('//') && !target.startsWith('/login')) {
    return target;
  }
  return '/products';
}
const notyf = new Notyf();
const globalStore = useGlobalStore();

const email = ref('');
const password = ref('');
const submitting = ref(false);

const isEnabled = computed(() => email.value !== '' && password.value !== '');

async function handleSubmit() {
  if (!isEnabled.value || submitting.value) return;
  submitting.value = true;
  try {
    const res = await api.post('/users/login', {
      email: email.value,
      password: password.value,
    });
    if (res.data?.access) {
      notyf.success('Login Successful');
      localStorage.setItem('token', res.data.access);
      if (typeof globalStore.getUserDetails === 'function') {
        await globalStore.getUserDetails(res.data.access);
      }
      email.value = '';
      password.value = '';
      const isAdmin = globalStore.user?.details?.isAdmin === true;
      router.push(afterLoginPath(isAdmin));
    } else {
      notyf.error('Login failed — no token returned.');
    }
  } catch (err) {
    const status = err.response?.status;
    const message = err.response?.data?.message;
    if (status === 400 || status === 401 || status === 404) {
      notyf.error(message || 'Invalid email or password.');
    } else if (!err.response) {
      notyf.error('Cannot reach server. Is it running on port 4000?');
    } else {
      notyf.error('Login Failed. Please contact administrator.');
    }
  } finally {
    submitting.value = false;
  }
}

async function handleGoogleResponse(response) {
  try {
    const res = await api.post('/users/google-login', {
      credential: response.credential,
    });
    if (res.data?.access) {
      notyf.success('Logged in with Google');
      localStorage.setItem('token', res.data.access);
      if (typeof globalStore.getUserDetails === 'function') {
        await globalStore.getUserDetails(res.data.access);
      }
      const isAdmin = globalStore.user?.details?.isAdmin === true;
      router.push(afterLoginPath(isAdmin));
    }
  } catch (err) {
    notyf.error(err.response?.data?.message || 'Google login failed.');
  }
}
</script>