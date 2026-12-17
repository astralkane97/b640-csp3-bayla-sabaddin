<template>
  <div class="account-page d-flex flex-column min-vh-100">

    <!-- Navbar -->
    <header class="sticky-top drip-navbar d-flex align-items-center">
      <div class="drip-container w-100 d-flex align-items-center justify-content-between gap-4">
        <router-link to="/" class="text-decoration-none d-inline-flex align-items-center gap-1">
          <span class="font-headline fs-3 text-uppercase text-dark">DRIP</span>
          <span class="drip-dot" aria-hidden="true"></span>
        </router-link>

        <nav aria-label="Primary" class="d-none d-md-flex align-items-center gap-4">
          <router-link to="/" class="drip-nav-link">Home</router-link>
          <router-link to="/products" class="drip-nav-link">Shop</router-link>
          <router-link to="/new-drops" class="drip-nav-link">New Drops</router-link>
          <router-link to="/about" class="drip-nav-link">About</router-link>
        </nav>

        <div class="d-flex align-items-center gap-2">
          <router-link to="/products" aria-label="Search catalog" class="drip-icon-btn">
            <span class="material-symbols-outlined" aria-hidden="true">search</span>
          </router-link>
          <router-link to="/cart" aria-label="Cart" class="drip-icon-btn position-relative">
            <span class="material-symbols-outlined" aria-hidden="true">shopping_bag</span>
            <span v-if="cartCount > 0" class="drip-cart-badge">{{ cartCount }}</span>
          </router-link>
          <router-link to="/logout" aria-label="Logout" class="drip-icon-btn">
            <span class="material-symbols-outlined" aria-hidden="true">logout</span>
          </router-link>
        </div>
      </div>
    </header>

    <main class="flex-grow-1 drip-container w-100 py-5">
      <div class="d-flex flex-wrap align-items-end justify-content-between gap-3 pb-4 mb-4 border-bottom">
        <div>
          <p class="drip-mono-sm mb-1 text-muted-custom">MEMBER PROFILE</p>
          <h1 class="drip-display-md mb-0">Account</h1>
        </div>
        <div class="d-flex gap-2">
          <router-link to="/orders" class="btn btn-outline-dark">My Orders</router-link>
          <router-link v-if="profile?.isAdmin" to="/admin" class="btn btn-outline-dark">Admin Dashboard</router-link>
        </div>
      </div>

      <div v-if="loading" class="text-center py-5">
        <div class="spinner-border" role="status"></div>
      </div>

      <div v-else-if="!profile" class="drip-card text-center py-5">
        <div class="p-4">
          <p class="text-muted-custom">Could not load your profile.</p>
          <button class="btn btn-dark" @click="loadProfile">Retry</button>
        </div>
      </div>

      <div v-else class="row g-4">
        <!-- Profile info (editable) -->
        <div class="col-12 col-lg-6">
          <div class="drip-card p-4">
            <h2 class="drip-headline-md mb-3">Your Details</h2>

            <form @submit.prevent="saveProfile">
              <div class="row g-2 mb-3">
                <div class="col-12 col-sm-6">
                  <label class="form-label">First Name</label>
                  <input v-model="form.firstName" type="text" class="form-control" required />
                </div>
                <div class="col-12 col-sm-6">
                  <label class="form-label">Last Name</label>
                  <input v-model="form.lastName" type="text" class="form-control" required />
                </div>
              </div>

              <div class="mb-3">
                <label class="form-label">Email</label>
                <div class="drip-mono-sm">{{ profile.email }}</div>
                <div class="small text-muted-custom mt-1">Email cannot be changed</div>
              </div>

              <div class="mb-3">
                <label class="form-label">Mobile</label>
                <input v-model="form.mobileNo" type="tel" class="form-control" placeholder="11 digits" maxlength="11" />
              </div>

              <div class="mb-3">
                <label class="form-label">Member Since</label>
                <div class="drip-mono-sm">{{ formatDate(profile.createdAt) }}</div>
              </div>

              <div class="mb-3">
                <label class="form-label">Role</label>
                <span class="badge" :class="profile.isAdmin ? 'bg-dark' : 'bg-secondary'">
                  {{ profile.isAdmin ? 'Admin' : 'Member' }}
                </span>
              </div>

              <button
                type="submit"
                class="btn btn-dark w-100"
                :disabled="!profileDirty || savingProfile"
              >
                <span v-if="savingProfile" class="spinner-border spinner-border-sm me-2"></span>
                {{ savingProfile ? 'Saving...' : 'Save Changes' }}
              </button>
            </form>
          </div>
        </div>

        <!-- Change password -->
        <div class="col-12 col-lg-6">
          <div class="drip-card p-4">
            <h2 class="drip-headline-md mb-3">{{ isGoogleAccount ? 'Set a Password' : 'Change Password' }}</h2>

            <p v-if="isGoogleAccount" class="small text-muted-custom mb-3">
              You signed up with Google. Set a password if you'd also like to log in with your email.
            </p>

            <form @submit.prevent="changePassword">
              <div v-if="!isGoogleAccount" class="mb-3">
                <label class="form-label">Current Password</label>
                <input v-model="currentPassword" type="password" class="form-control" autocomplete="current-password" required />
              </div>
              <div class="mb-3">
                <label class="form-label">New Password</label>
                <input v-model="newPassword" type="password" class="form-control" minlength="8" autocomplete="new-password" required />
              </div>
              <div class="mb-3">
                <label class="form-label">Confirm New Password</label>
                <input v-model="confirmPassword" type="password" class="form-control" minlength="8" autocomplete="new-password" required />
                <div v-if="confirmPassword && newPassword !== confirmPassword" class="text-danger small mt-1">
                  Passwords do not match
                </div>
              </div>
              <button type="submit" class="btn btn-dark w-100" :disabled="!canChange || changing">
                <span v-if="changing" class="spinner-border spinner-border-sm me-2"></span>
                {{ changing ? 'Updating...' : (isGoogleAccount ? 'Set Password' : 'Update Password') }}
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { Notyf } from 'notyf';
import api from '@/api/axios';
import { useCartStore } from '@/stores/cart';

const router = useRouter();
const cartStore = useCartStore();
const notyf = new Notyf();

const profile = ref(null);
const loading = ref(true);

// Profile form state
const form = ref({ firstName: '', lastName: '', mobileNo: '' });
const savingProfile = ref(false);

// Password form state
const currentPassword = ref('');
const newPassword = ref('');
const confirmPassword = ref('');
const changing = ref(false);

const cartCount = computed(() =>
  cartStore.items?.reduce((sum, item) => sum + (item.quantity || 0), 0) || 0
);

const isGoogleAccount = computed(() => profile.value?.hasPassword === false);

const profileDirty = computed(() => {
  if (!profile.value) return false;
  return (
    form.value.firstName.trim() !== (profile.value.firstName || '') ||
    form.value.lastName.trim() !== (profile.value.lastName || '') ||
    form.value.mobileNo !== (profile.value.mobileNo || '')
  );
});

const canChange = computed(() => {
  return (
    (isGoogleAccount.value || currentPassword.value.length > 0) &&
    newPassword.value.length >= 8 &&
    newPassword.value === confirmPassword.value
  );
});

function formatDate(date) {
  if (!date) return '—';
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function syncForm() {
  if (!profile.value) return;
  form.value = {
    firstName: profile.value.firstName || '',
    lastName: profile.value.lastName || '',
    mobileNo: profile.value.mobileNo || '',
  };
}

async function loadProfile() {
  loading.value = true;
  try {
    const { data } = await api.get('/users/details');
    profile.value = data.user || data;
    syncForm();
  } catch (err) {
    notyf.error(err.response?.data?.message || 'Failed to load profile');
    profile.value = null;
  } finally {
    loading.value = false;
  }
}

async function saveProfile() {
  if (!profileDirty.value || savingProfile.value) return;
  savingProfile.value = true;
  try {
    const payload = {
      firstName: form.value.firstName.trim(),
      lastName: form.value.lastName.trim(),
    };
    if (form.value.mobileNo) payload.mobileNo = form.value.mobileNo.trim();

    const { data } = await api.patch('/users/update-profile', payload);
    profile.value = data.user || profile.value;
    syncForm();
    notyf.success('Profile updated successfully');
  } catch (err) {
    notyf.error(err.response?.data?.message || 'Failed to update profile');
  } finally {
    savingProfile.value = false;
  }
}

async function changePassword() {
  if (!canChange.value) return;
  changing.value = true;
  try {
    const { data } = await api.patch('/users/update-password', {
      ...(isGoogleAccount.value ? {} : { currentPassword: currentPassword.value }),
      newPassword: newPassword.value,
    });
    notyf.success(data?.message || 'Password updated successfully');
    if (profile.value) profile.value.hasPassword = true;
    currentPassword.value = '';
    newPassword.value = '';
    confirmPassword.value = '';
  } catch (err) {
    notyf.error(err.response?.data?.message || 'Failed to update password');
  } finally {
    changing.value = false;
  }
}

onMounted(async () => {
  if (!localStorage.getItem('token')) {
    router.push('/login');
    return;
  }
  await cartStore.fetchCart();
  await loadProfile();
});
</script>