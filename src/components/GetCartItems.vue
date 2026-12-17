<script setup>
    import { ref, onMounted, computed } from "vue";
    import { Notyf } from "notyf";
    import api from "../api"; 

    const notyf = new Notyf();

    const cartItems = ref([]);
    const isLoading = ref(false);
    
    // Get All Cart
    const getAllCart = async () => {
        try {
            isLoading.value = true;
            const response = await api.get("/cart");
            cartItems.value = response.data; 
        } catch (err) {
            notyf.error("Failed to fetch cart items.");
        } finally {
            isLoading.value = false;
        }
    };

    // Update quantity
    const updateQuantity = async (productId, newQuantity) => {
        if (newQuantity < 1) return;
        try {
            await api.patch(`/cart/update-quantity`, {
                productId: productId,
                quantity: newQuantity
            });
            await getAllCart();
            notyf.success("Quantity updated!");
        } catch (err) {
            notyf.error("Failed to update quantity.");
        }
    };

    // Remove Item from cart
    const removeItem = async (productId) => {
        try {
            await api.delete(`/cart/remove/${productId}`);
            cartItems.value = cartItems.value.filter(item => item.product._id !== productId);
            notyf.success("Item removed from cart.");
        } catch (err) {
            notyf.error("Failed to remove item.");
        }
    };

    // Clear all items from cart
    const clearCart = async () => {
        try {
            isLoading.value = true;
            await api.delete("/cart/clear");
            cartItems.value = [];
            notyf.success("Cart cleared completely.");
        } catch (err) {
            notyf.error("Failed to clear cart.");
        } finally {
            isLoading.value = false;
        }
    };

    // Total price calculation
    const totalCartPrice = computed(() => {
        return cartItems.value.reduce((total, item) => {
            return total + (item.quantity * item.product.price);
        }, 0);
    });

    onMounted(() => {
        getAllCart();
    });
</script>
