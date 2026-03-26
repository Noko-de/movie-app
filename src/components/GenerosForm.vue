<template>
    <form @submit.prevent="submitForm" class="mb-5">
        <div class="mb-3">
            <label class="form-label">Nombre</label>
            <input type="text" class="form-control" v-model="nombre" required>

        </div>
        <button type="submit" class="btn btn-primary">Crear</button>
    </form>
</template>


<script setup>
    import { ref, watch } from 'vue'

    const nombre = ref('')

    const props = defineProps({
        genero: {
            type: Object,
        }
    })

    const emit = defineEmits(['crear'])
    
    watch(() => props.genero, (newGenero) => {
        if (newGenero) {
            nombre.value = newGenero.nombre
        }
    }, )

    const resetForm = () => {nombre.value = ''}

    const submitForm = () => {
        emit('crear', { nombre: nombre.value })
        resetForm()
    }
</script>

<style scoped></style>
