<template>
  <section class="user-management">
    <!-- Header -->
    <div class="d-flex flex-wrap align-items-end justify-content-between gap-3 pb-3 mb-4 um-header-border">
      <div>
        <p class="um-label um-muted mb-1">Admin</p>
        <h2 class="um-title mb-0">User Management</h2>
        <p v-if="!loading && !error" class="um-mono um-muted mt-2 mb-0">
          {{ users.length }} USERS · {{ adminCount }} ADMIN{{ adminCount === 1 ? '' : 'S' }}
        </p>
      </div>
      <button type="button" class="um-btn-outline" :disabled="loading" @click="loadUsers">
        <span class="material-symbols-outlined" aria-hidden="true">refresh</span>
        <span>Refresh</span>
      </button>
    </div>

    <!-- Filters -->
    <div class="d-flex flex-wrap align-items-center gap-3 mb-4">
      <input
        v-model="search"
        type="search"
        class="form-control um-input"
        placeholder="Search name or email..."
        aria-label="Search users"
      />
      <div class="um-tabs" role="tablist" aria-label="Filter by role">
        <button
          v-for="tab in tabs"
          :key="tab.value"
          type="button"
          role="tab"
          class="um-tab"
          :class="{ active: roleFilter === tab.value }"
          :aria-selected="roleFilter === tab.value"
          @click="roleFilter = tab.value"
        >
          {{ tab.label }}
        </button>
      </div>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="text-center py-5">
      <div class="spinner-border" role="status"><span class="visually-hidden">Loading…</span></div>
    </div>

    <!-- Error -->
    <div v-else-if="error" class="um-card um-empty">
      <p class="mb-3">{{ error }}</p>
      <button type="button" class="um-btn-accent" @click="loadUsers">Retry</button>
    </div>

    <!-- Empty (after filters) -->
    <div v-else-if="filteredUsers.length === 0" class="um-card um-empty">
      <p class="mb-0">No users match your search.</p>
    </div>

    <!-- Table -->
    <div v-else class="um-card">
      <div class="table-responsive">
        <table class="table um-table mb-0 align-middle">
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col">Email</th>
              <th scope="col" class="d-none d-md-table-cell">Mobile</th>
              <th scope="col" class="d-none d-lg-table-cell">Joined</th>
              <th scope="col">Role</th>
              <th scope="col" class="text-end">Action</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="user in filteredUsers" :key="user._id">
              <td>
                <div class="fw-semibold">{{ user.firstName }} {{ user.lastName }}</div>
                <div v-if="user.googleId" class="um-mono um-muted">GOOGLE</div>
              </td>
              <td class="um-mono">{{ user.email }}</td>
              <td class="um-mono d-none d-md-table-cell">{{ user.mobileNo || '—' }}</td>
              <td class="um-mono d-none d-lg-table-cell">{{ formatDate(user.createdAt) }}</td>
              <td>
                <span class="um-badge" :class="user.isAdmin ? 'um-badge-admin' : 'um-badge-member'">
                  {{ user.isAdmin ? 'Admin' : 'Member' }}
                </span>
              </td>
              <td class="text-end">
                <button
                  v-if="!user.isAdmin"
                  type="button"
                  class="um-btn-dark"
                  :disabled="promotingId === user._id"
                  @click="makeAdmin(user)"
                >
                  <span v-if="promotingId === user._id" class="spinner-border spinner-border-sm" aria-hidden="true"></span>
                  <span v-else>Make Admin</span>
                </button>
                <span v-else class="um-mono um-muted">—</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { Notyf } from 'notyf';
import api from '@/api/axios';

const notyf = new Notyf();

const users = ref([]);
const loading = ref(true);
const error = ref('');
const promotingId = ref(null);

const search = ref('');
const roleFilter = ref('all');
const tabs = [
  { label: 'All', value: 'all' },
  { label: 'Admins', value: 'admin' },
  { label: 'Members', value: 'member' },
];

const adminCount = computed(() => users.value.filter((u) => u.isAdmin).length);

const filteredUsers = computed(() => {
  const q = search.value.trim().toLowerCase();
  return users.value.filter((u) => {
    if (roleFilter.value === 'admin' && !u.isAdmin) return false;
    if (roleFilter.value === 'member' && u.isAdmin) return false;
    if (!q) return true;
    const name = `${u.firstName || ''} ${u.lastName || ''}`.toLowerCase();
    return name.includes(q) || (u.email || '').toLowerCase().includes(q);
  });
});

async function loadUsers() {
  loading.value = true;
  error.value = '';
  try {
    const { data } = await api.get('/users/all');
    users.value = Array.isArray(data) ? data : (data.users || []);
  } catch (err) {
    error.value =
      err.response?.status === 403
        ? 'Only admins can view users.'
        : err.response?.data?.message || 'Failed to load users';
  } finally {
    loading.value = false;
  }
}

async function makeAdmin(user) {
  const name = `${user.firstName} ${user.lastName}`.trim() || user.email;
  if (!window.confirm(`Make ${name} (${user.email}) an admin?\n\nAdmins can manage products, orders and other users.`)) {
    return;
  }

  promotingId.value = user._id;
  try {
    const { data } = await api.patch(`/users/${user._id}/set-as-admin`);
    const updated = data.user || { ...user, isAdmin: true };
    users.value = users.value.map((u) => (u._id === user._id ? { ...u, ...updated, isAdmin: true } : u));
    notyf.success(`${name} is now an admin`);
  } catch (err) {
    notyf.error(err.response?.data?.message || 'Failed to update user');
  } finally {
    promotingId.value = null;
  }
}

function formatDate(value) {
  if (!value) return '—';
  return new Date(value).toLocaleDateString('en-PH', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

onMounted(loadUsers);
</script>