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
        actor: {
            type: Object,
        }
    })

    const emit = defineEmits(['crear'])
    
    watch(() => props.actor, (newActor) => {
        if (newActor) {
            nombre.value = newActor.nombre
        }
    }, )

    const resetForm = () => {nombre.value = ''}

    const submitForm = () => {
        emit('crear', { nombre: nombre.value })
        resetForm()
    }
</script>

<style scoped></style>
