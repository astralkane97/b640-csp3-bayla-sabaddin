<script setup>
    
    import { watch, ref, onBeforeMount } from 'vue';
    import { Notyf } from 'notyf';
    import { useRouter } from 'vue-router';
    import { useGlobalStore } from '../stores/global.js';
    import api from '../api.js';

    const firstName = ref("");
    const lastName = ref("");
    const mobileNo = ref("");
    const email = ref("");
    const password = ref("");
    const confirmPass = ref("");

    const isEnabled = ref(false);

    const notyf = new Notyf();

    const router = useRouter()

    const {user} = useGlobalStore();

    watch([email, password, confirmPass, firstName, lastName, mobileNo], (currentValue, oldValue) => {
        if(currentValue.every(input => input !== "") && currentValue[1] === currentValue[2]) {
            isEnabled.value = true
        } else {
            isEnabled.value = false
        }
    });

     async function handleSubmit(e) {

        e.preventDefault();

        try {

            await api.post('/users/check-email', {
                email: email.value
            })

            let response = await api.post('/users/register', {
                firstName: firstName.value,
                lastName: lastName.value,
                email: email.value,
                mobileNo: mobileNo.value,
                password: password.value
            })

            if(response.status === 201 ) {
                notyf.success("Registration Successful");

                
                firstName.value = "";
                lastName.value = ""; 
                email.value = "";
                mobileNo.value = "";
                password.value = "";
                confirmPass.value = "";

                router.push({path: '/login'})

            } else {

                notyf.error("Registration Failed. Please contact administrator.")
            }
  
        } catch(e) {

            if( e.response.status === 404 || e.response.status === 401 || e.response.status === 400 || e.response.status === 409) {

                notyf.error(e.response.data.message);

            } else {
                notyf.error("Registration Failed. Please contact administrator.");
            }
        }

    }

    onBeforeMount(() => {
        if(user.token){
            router.push({path: '/products'})
        }
    })

</script>