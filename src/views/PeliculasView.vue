<template>
    <h1 class=" text-center my-5 fw-bold display-5">Películas</h1>

    <PeliculaForm 
        v-if="isAdmin"
        :pelicula="peliculaSeleccionada" 
        :actors="actors" 
        :generos="generos" 
        @guardar="guardarPelicula"
        
    />

    <div class="row">
        <div class="col-md-3 mb-5" v-for="pelicula in peliculas" :key="pelicula.id">
            <PeliculaCard :pelicula="pelicula" 
            @edit="editPelicula"
            @delete="removePelicula"/>
        </div>
    </div>

</template>

<script setup>
    import { ref, onMounted, computed } from 'vue'
    import { useStore } from 'vuex';

    import {
        getPeliculas,
        createPelicula,
        updatePelicula,
        deletePelicula
    } from '@/services/peliculaService'

    import PeliculaForm from '@/components/PeliculaForm.vue';
    import { getActors } from '@/services/actorService';
    import { getGeneros } from '@/services/generoService';
    import PeliculaCard from '@/components/PeliculaCard.vue';

    const peliculas = ref([])
    const actors = ref([])
    const generos = ref([])

    const peliculaSeleccionada = ref(null)
    const isEditing = ref(false)
    const store = useStore()
    const isLogged = computed(() => !!store.state.user)
    const isAdmin = computed(() => store.state.rol === 'admin')

    const loadData = async () => {
        peliculas.value = await getPeliculas()
        actors.value = await getActors()
        generos.value = await getGeneros()
        store.commit('setPeliculas', peliculas.value)
    }

    onMounted(loadData)

    const guardarPelicula = async (pelicula) => {
        if (isEditing.value) {
            await updatePelicula(peliculaSeleccionada.value.id, pelicula)
        } else {
            await createPelicula(pelicula)
        }
        peliculaSeleccionada.value = null
        isEditing.value = false

        await loadData()
    }
    
    const editPelicula = (pelicula) => {
        peliculaSeleccionada.value = pelicula
        isEditing.value = true 
    }

    const removePelicula = async (id) => {
        if (confirm('¿Estás seguro de eliminar esta película?')) {
            await deletePelicula(id)
            await loadData()
        }
    }

</script>

<style scoped>
</style>