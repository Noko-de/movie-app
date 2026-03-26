<template>
    <div class="card shadow-sm">
        <img :src="pelicula.poster" :alt="pelicula.nombre" class="card-img-top">
        <div class="card-body">
            <h5 class="card-title">{{ pelicula.nombre }}</h5>
            <p class="text-muted">{{ pelicula.year }}</p>
            <p class="text-muted text-center small">
                <span class="badge   me-3 text-bg-secondary text-white">🎭 Actores {{ pelicula.actors ? pelicula.actors.length : 0 }}</span>
                <span class="badge  text-bg-secondary text-white">🎬 Géneros {{ pelicula.generos ? pelicula.generos.length : 0 }}</span>
            </p>
        </div>
        <div class="card-footer text-center">
            <RouterLink :to="`/peliculas/${pelicula.id}`" class="btn btn-info btn-sm me-2">Detalles </RouterLink>
            <button v-if="isAdmin" @click="emit('edit', pelicula)" class="btn btn-primary btn-sm me-2">Editar</button>
            <button v-if="isAdmin" @click="emit('delete', pelicula.id)" class="btn btn-danger btn-sm">Eliminar</button>
        </div>
    </div>
</template>

<script setup>
    import { computed } from 'vue'
    import { useStore } from 'vuex';
    const store = useStore()
    const isLogged = computed(() => !!store.state.user)
    const isAdmin = computed(() => store.state.rol === 'admin')
    const props = defineProps({
        pelicula: Object
    })

    const emit = defineEmits([
        'edit',
        'delete'
    ])
</script>

<style scoped>
</style>
