<template>

<main class="login-page">
    <!-- Login card -->
    <div class="login-card">
      <header class="login-header">
        <router-link to="/" class="login-logo">
          <span class="login-logo-text">DRIP</span>
          <span class="login-logo-dot" aria-hidden="true"></span>
        </router-link>
        <h1 class="login-title">Member Sign In</h1>
        <p class="login-subtitle">Access early drops and track your orders.</p>
      </header>

      <form class="login-form" @submit="handleSubmit">
        <!-- Email -->
        <label class="login-field">
          <span class="login-label">Email</span>
          <div class="login-input-wrap">
            <span class="material-symbols-outlined login-input-icon" aria-hidden="true">mail</span>
            <input
              v-model="email"
              type="email"
              placeholder="you@drip.store"
              inputmode="email"
              required
              class="login-input login-input--icon"
            />
          </div>
        </label>

        <!-- Password -->
        <label class="login-field">
          <div class="login-label-row">
            <span class="login-label">Password</span>
            <a href="#forgot" class="login-link">Forgot password?</a>
          </div>
          <input
            v-model="password"
            type="password"
            placeholder="••••••••••••"
            autocomplete="current-password"
            required
            class="login-input"
          />
        </label>

        <!-- Submit -->
        <button
          type="submit"
          class="login-submit"
          :disabled="!isEnabled"
        >
          Sign In
        </button>
      </form>

      <footer class="login-footer">
        <p>
          New to DRIP?
          <router-link to="/register" class="login-link login-link--bold">
            Create an account
          </router-link>
        </p>
      </footer>
    </div>
  </main>
</template> 
<script setup>

    import { watch, ref, onBeforeMount  } from 'vue';
    import { Notyf } from 'notyf';
    import api from '../api.js';
    import { useGlobalStore } from '../stores/global.js';
    import { useRouter } from 'vue-router';


    const router = useRouter();

    const { getUserDetails } = useGlobalStore();

    const {user} = useGlobalStore();
    
    const email = ref("");
    const password = ref("");
    const isEnabled = ref(false);

    const notyf = new Notyf();

    watch([email,password], (currentValue, oldValue) => {

        if(currentValue.every(input => input !== "")){
            isEnabled.value = true
        } else {
            isEnabled.value = false
        }
    });

    async function handleSubmit(e){

        e.preventDefault();

        try {

            /*
            let res = await axios.post('http://localhost:4000/users/login', {
                email: email.value,
                password: password.value
            })
            */
            let res = await api.post('/users/login', {
                email: email.value,
                password: password.value
            })

            if(res.data) {

                notyf.success("Login Successful");

                
                
                localStorage.setItem("token", res.data.access);

             
                getUserDetails(res.data.access);

                email.value = "";
                password.value = "";

                router.push({ path: '/courses'})
            }

        } catch(e) {

            if(e.response.status === 404 || e.response.status === 401 || e.response.status === 400) {
                notyf.error(e.response.data.message);
            } else {
                notyf.error("Login Failed. Please contact administrator.")
            }
        }
    }

  
    onBeforeMount(()=>{
        if(user.token){
            router.push({path: "/products"})
        }
    })
</script>