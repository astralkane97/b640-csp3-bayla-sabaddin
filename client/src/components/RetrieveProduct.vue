<script setup>
    import { ref, onMounted } from "vue";
    import { Notyf } from "notyf";
    import api from "../api";

    const notyf = new Notyf();

    // States for storing data fetched from the API
    const products = ref([]);
    const isLoading = ref(false);
    
    const retrieveAllProducts = async () => {
        try {
            isLoading.value = true;

            const response = await api.get("/products");
            products.value = response.data;
        } catch (err) {
            notyf.error("Failed to retrieve products.");
        } finally {
            isLoading.value = false;
        }
    };

    onMounted(() => {
        retrieveAllProducts();
    });
</script>
