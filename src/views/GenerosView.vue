<template>
    <h2 class="my-5 text-center">Generos</h2>
    <GenerosForm 
        :genero="generoSeleccionado" 
        @crear="guardarGenero" 
        />

    <table class=" table table-striped mb-5">
        <thead>
            <tr>
                <th>Nombre</th>
                <th>Acciones</th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="genero in generos" :key="genero.id">
                <td>{{ genero.nombre }}</td>
                <td>
                    <button class="btn btn-primary btn-sm me-2" @click="editGenero(genero)">Editar</button>
                    <button class="btn btn-danger btn-sm" @click="eliminarGenero(genero.id)">Eliminar</button>
                </td>
            </tr>
        </tbody>
    </table>
</template>

<script setup>
    import GenerosForm from '../components/GenerosForm.vue'
    import { ref, onMounted } from 'vue'

    import {
        getGeneros,
        createGenero,
        updateGenero,
        deleteGenero,
    } from '../services/generoService'

    const generos = ref([])
    const generoSeleccionado = ref(null)
    const isEditing = ref(false)

    const loadGeneros = async () => {
        try {
            generos.value = await getGeneros()
        } catch (error) {
            console.error('Error al cargar géneros:', error)
        }
    }

    onMounted(() => {
        loadGeneros()
    })

    const guardarGenero = async (genero) => {
        if (isEditing.value) {
            await updateGenero(generoSeleccionado.value.id, genero)
        } else {
            await createGenero(genero)
        }

        generoSeleccionado.value = null
        isEditing.value = false

        await loadGeneros()
    }

    const editGenero = (genero) => {
        generoSeleccionado.value = genero
        isEditing.value = true
    }

    const eliminarGenero = async (id) => {
        if (!confirm('¿Estás seguro de que deseas eliminar este género?')) {
            await deleteGenero(id)
            await loadGeneros()
        }
    }


</script>

<style scoped></style>