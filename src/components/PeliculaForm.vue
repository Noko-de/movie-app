<template>
    <form  @submit.prevent="submitForm" class="mb-5 row">
        <div class="mb-3 col-md-4">
            <label class="form-label">Nombre</label>
            <input type="text" class="form-control" v-model="nombre" required>
        </div>
        <div class="mb-3 col-md-2">
            <label class="form-label">Año</label>
            <input type="number" class="form-control" v-model.number="year" required>
        </div>
        <div class="mb-3 col-md-6">
            <label class="form-label">Poster</label>
            <input type="text" class="form-control" v-model="poster" required>
        </div>
        <div class="mb-3 col-md-6">
            <label class="form-label">Actores</label>
            <select class="form-control" size="10" multiple v-model="actorsSeleccionados">
                <option v-for="actor in actors" :key="actor.id" :value="actor.id">
                    {{ actor.nombre }}
                </option>
            </select>
        </div>
        <div class="mb-3 col-md-6">
            <label class="form-label">Generos</label>
            <select class="form-control" size="10" multiple v-model="generosSeleccionados">
                <option v-for="genero in generos" :key="genero.id" :value="genero.id">
                    {{ genero.nombre }}
                </option>
            </select>
        </div>
        <button class="btn btn-primary">Guardar</button>
    </form>
</template>

<script setup>
    import { ref, watch } from 'vue'

    const props = defineProps({
        pelicula: Object,
        actors: Array,
        generos: Array
    })

    const emit = defineEmits(['guardar'])

    const nombre = ref('')
    const poster = ref('')
    const year = ref(null)
    const actorsSeleccionados = ref([])
    const generosSeleccionados = ref([])

    watch(() => props.pelicula, (nuevaPelicula) => {
        if(nuevaPelicula) {
            nombre.value = nuevaPelicula.nombre
            poster.value = nuevaPelicula.poster
            year.value = nuevaPelicula.year
            actorsSeleccionados.value = nuevaPelicula.actors || []
            generosSeleccionados.value = nuevaPelicula.generos || []
        } else {
            nombre.value = ''
            poster.value = ''
            year.value = null
            actorsSeleccionados.value = []
            generosSeleccionados.value = []
        }
    })

    const resetForm = () => {
        nombre.value = ''
        poster.value = ''
        year.value = null
        actorsSeleccionados.value = []
        generosSeleccionados.value = []
    }

    const submitForm = () => {
        emit('guardar', {
            nombre: nombre.value,
            poster: poster.value,
            year: year.value,
            actors: actorsSeleccionados.value,
            generos: generosSeleccionados.value
        })

        resetForm()
    }
</script>

<style scoped>
</style>