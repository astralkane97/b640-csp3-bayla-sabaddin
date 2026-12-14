<script setup>
    import { ref } from "vue";
    import { Notyf } from "notyf";
    import api from "../api";

    const props = defineProps({
        productId: {
            type: String,
            required: true,
        },
    });

    const emit = defineEmits(["add-to-cart-success"]);
    
    const notyf = new Notyf();

    const quantity = ref(1);
    const isLoading = ref(false);

    const addToCart = async () => {
        try {
            isLoading.value = true;

            await api.post("/cart/add", {
                productId: props.productId,
                quantity: quantity.value,
            });

            notyf.success("Item added to cart successfully!");
            emit("add-to-cart-success");
        } catch (err) {
            notyf.error("Failed to add item to cart.");
        } finally {
            isLoading.value = false;
        }
    };
</script>
