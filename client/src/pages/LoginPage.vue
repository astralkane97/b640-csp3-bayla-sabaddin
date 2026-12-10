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