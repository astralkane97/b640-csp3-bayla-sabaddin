<template>
  <main class="register-page min-vh-100 d-flex align-items-center justify-content-center py-4 px-3">
    <div class="card drip-card">
      <div class="card-body p-4 p-sm-5 d-flex flex-column gap-4">

        <header class="text-center d-flex flex-column align-items-center gap-2">
          <router-link to="/" class="text-decoration-none d-inline-flex align-items-center gap-1">
            <span class="font-headline fs-1 text-uppercase text-dark">DRIP</span>
            <span class="drip-dot" aria-hidden="true"></span>
          </router-link>
          <h1 class="font-headline fs-3 text-uppercase mb-0">Join The Drop List</h1>
          <p class="drip-muted mb-0">Create your member profile for priority access.</p>
        </header>

        <form class="d-flex flex-column gap-3" @submit.prevent="handleSubmit">
          <!-- Name row -->
          <div class="row g-3">
            <div class="col-6">
              <label for="registerFirstName" class="form-label drip-label mb-1">First name</label>
              <input
                id="registerFirstName"
                v-model="firstName"
                type="text"
                class="form-control"
                placeholder="Maya"
                autocomplete="given-name"
                required
              />
            </div>
            <div class="col-6">
              <label for="registerLastName" class="form-label drip-label mb-1">Last name</label>
              <input
                id="registerLastName"
                v-model="lastName"
                type="text"
                class="form-control"
                placeholder="Chen"
                autocomplete="family-name"
                required
              />
            </div>
          </div>

          <!-- Mobile number -->
          <div>
            <label for="registerMobile" class="form-label drip-label mb-1">Mobile number</label>
            <input
              id="registerMobile"
              v-model="mobileNo"
              type="tel"
              class="form-control"
              placeholder="+63 9XX XXX XXXX"
              inputmode="tel"
              autocomplete="tel"
              required
            />
          </div>

          <!-- Email -->
          <div>
            <label for="registerEmail" class="form-label drip-label mb-1">Email</label>
            <div class="input-group">
              <span class="input-group-text" aria-hidden="true">
                <span class="material-symbols-outlined">mail</span>
              </span>
              <input
                id="registerEmail"
                v-model="email"
                type="email"
                class="form-control"
                placeholder="maya@drip.store"
                inputmode="email"
                autocomplete="email"
                required
              />
            </div>
          </div>

          <!-- Password -->
          <div>
            <label for="registerPassword" class="form-label drip-label mb-1">Password</label>
            <input
              id="registerPassword"
              v-model="password"
              type="password"
              class="form-control"
              placeholder="Min. 8 characters"
              autocomplete="new-password"
              minlength="8"
              required
            />
          </div>

          <!-- Confirm password -->
          <div>
            <label for="registerConfirmPassword" class="form-label drip-label mb-1">Confirm password</label>
            <input
              id="registerConfirmPassword"
              v-model="confirmPass"
              type="password"
              class="form-control"
              placeholder="Re-enter password"
              autocomplete="new-password"
              required
            />
            <div v-if="confirmPass && password !== confirmPass" class="text-danger small mt-1">
              Passwords do not match.
            </div>
          </div>

          <!-- Submit -->
          <button type="submit" class="btn btn-drip-primary w-100 mt-1" :disabled="!isEnabled || submitting">
            <span v-if="submitting" class="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>
            {{ submitting ? 'Creating...' : 'Create Account' }}
          </button>
        </form>

        <footer class="pt-3 drip-footer-border text-center">
          <p class="drip-muted mb-0">
            Already have an account?
            <router-link to="/login" class="drip-link fw-semibold text-uppercase register-link">
              Sign in
            </router-link>
          </p>
        </footer>

      </div>
    </div>
  </main>
</template>

<script setup>
import { ref, computed, onBeforeMount } from 'vue';
import { useRouter } from 'vue-router';
import { Notyf } from 'notyf';
import 'notyf/notyf.min.css';
import '@/assets/register.css'; // adjust path if your CSS lives elsewhere
import api from '@/api/axios';
import { useGlobalStore } from '@/stores/global';

const router = useRouter();
const notyf = new Notyf();
const globalStore = useGlobalStore();

const firstName = ref('');
const lastName = ref('');
const mobileNo = ref('');
const email = ref('');
const password = ref('');
const confirmPass = ref('');

const submitting = ref(false);

const isEnabled = computed(() => {
  const allFilled = [email, password, confirmPass, firstName, lastName, mobileNo]
    .every((field) => field.value !== '');
  return allFilled && password.value === confirmPass.value;
});

async function handleSubmit() {
  if (!isEnabled.value || submitting.value) return;

  submitting.value = true;

  try {
    await api.post('/users/check-email', { email: email.value });

    const response = await api.post('/users/register', {
      firstName: firstName.value,
      lastName: lastName.value,
      email: email.value,
      mobileNo: mobileNo.value,
      password: password.value,
    });

    if (response.status === 201) {
      notyf.success('Registration Successful');

      firstName.value = '';
      lastName.value = '';
      email.value = '';
      mobileNo.value = '';
      password.value = '';
      confirmPass.value = '';

      router.push({ path: '/login' });
    } else {
      notyf.error('Registration Failed. Please contact administrator.');
    }
  } catch (err) {
    const status = err.response?.status;
    if ([400, 401, 404, 409].includes(status)) {
      notyf.error(err.response.data?.message || 'Registration failed.');
    } else if (!err.response) {
      notyf.error('Cannot reach server. Is it running on port 4000?');
    } else {
      notyf.error('Registration Failed. Please contact administrator.');
    }
  } finally {
    submitting.value = false;
  }
}

onBeforeMount(() => {
  // Same check as LoginPage so both pages behave consistently
  if (globalStore.user?.token || localStorage.getItem('token')) {
    router.push({ path: '/products' });
  }
});
</script>