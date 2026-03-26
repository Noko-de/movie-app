<template>
    <div v-if="pelicula" class="mb-5">
        <h2 class="text-center my-5"> {{ pelicula.nombre }} </h2>
        <div class="row justify-content-around mb-4">
            <div class="col-3">
                <img :src="pelicula.poster" :alt="pelicula.nombre" class=" w-100 img-fluid mb-4">
            </div>
            <div class="col-5">
                <p class="fs-1"><strong>Estreno:</strong> {{ pelicula.year }}</p>
                <h5 class=" mb-4">Full Cast</h5>
                <span class="capitalize badge fs-6 me-3 mb-3 text-bg-secondary text-white" v-for="genero in getNombresGeneros()" :key="genero">
                    {{ genero }}
                </span>
                <ul class="list-group list-group-flush">
                    <h5 class=" mb-4">Actores</h5>
                    <li v-for="actor in getNombresActors()" :key="actor" class="list-group-item">
                        {{ actor }}

                    </li>

                </ul>
            </div>
        </div>
    </div>
<!--     <div v-else class=" text-center display-3 my-5">No exite película</div> -->

</template>


<script setup>
    import { ref, onMounted } from 'vue'
    import { useRoute } from 'vue-router'
    import { useStore } from 'vuex'
    import { getPeliculas } from '@/services/peliculaService'
    import { getActors } from '@/services/actorService'
    import { getGeneros } from '@/services/generoService'

    const route = useRoute()
    const store = useStore()
    const pelicula = ref(route.state?.pelicula ?? null)
    const actors = ref([])
    const generos = ref([])

    const loadPelicula = async () => {
        if (!pelicula.value) {
            pelicula.value = store.state.peliculas.find(p => p.id === route.params.id)
            if (!pelicula.value) {
                const peliculas = await getPeliculas()
                pelicula.value = peliculas.find(p => p.id === route.params.id)
            }
        }

        if (!pelicula.value) return

        actors.value = await getActors()
        generos.value = await getGeneros()
    }

    onMounted(loadPelicula)

    const getNombresActors = () => {
        if (!pelicula.value.actors) return []

        return actors.value
            .filter(actor => pelicula.value.actors.includes(actor.id))
            .map(actor => actor.nombre)
    }

        const getNombresGeneros = () => {
        if (!pelicula.value.generos) return []
        
        return generos.value
            .filter(genero => pelicula.value.generos.includes(genero.id))
            .map(genero => genero.nombre)
    }


</script>

<style scoped>
.capitalize {
    text-transform: capitalize;
    }
</style>
