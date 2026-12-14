<script setup>
    import { Modal } from "bootstrap";
    import { ref } from "vue";
    import { Notyf } from "notyf";
    import api from "../api";

    const emit = defineEmits(["create-success"]);

    const modalRef = ref(null);
    const modalId = "createProductModal";
    let modalInstance = null;
    
    const notyf = new Notyf();

    const name = ref("");
    const description = ref("");
    const price = ref(0);
    const isLoading = ref(false);
    
    const openModal = () => {
        if (!modalInstance) {
            modalInstance = new Modal(modalRef.value);
        }
        modalInstance.show();
    };

    const hideModal = () => {
        if (modalInstance) modalInstance.hide();
    };

    const resetForm = () => {
        name.value = "";
        description.value = "";
        price.value = 0;
    };

    const createProduct = async () => {
        try {
            isLoading.value = true;

            await api.post("/products", {
                name: name.value,
                description: description.value,
                price: price.value,
            });

            notyf.success("Product created successfully!");

            emit("create-success");
            resetForm();
            hideModal();
        } catch (err) {
            notyf.error("Failed to create product.");
        } finally {
            isLoading.value = false;
        }
    };
</script>
