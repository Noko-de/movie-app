<template>
    <nav class="navbar navbar-expand-lg bg-dark" data-bs-theme="dark">
        <div class="container">
            <router-link class="navbar-brand" to="/peliculas">MiPeli!</router-link>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNavAltMarkup">
                <div class="navbar-nav">
                    <router-link v-if="isAdmin" class="nav-link" to="/actors">Actores</router-link>
                    <router-link v-if="isAdmin" class="nav-link" to="/genres">Géneros</router-link>
                </div>
                <div class="navbar-nav ms-auto">
                    <template v-if="!user">
                        <router-link class="nav-link" to="/login">Login</router-link>
                        <router-link class="nav-link" to="/register">Register</router-link>
                    </template>
                    <template v-else>
                        <span class=" capitalize nav-link me-3 "><strong>Bienvenido: </strong>{{ nombre }}</span>
                        <button @click="cerrarSesion" class="btn btn-outline-light">Logout</button>
                    </template>
                </div>
            </div>
        </div>
    </nav>
</template>

<script setup>
    import { computed } from 'vue';
    import { useRouter } from 'vue-router';
    import { useStore } from 'vuex';
    import { logout } from '@/services/authService';

    const store = useStore()
    const router = useRouter()

    const user = computed(() => store.state.user)
    const isAdmin = computed(() => store.state.rol === 'admin')

    const nombre = computed(() => store.state.userProfile?.nombre || '')

    const cerrarSesion = async () => {
        await logout()
        store.commit('logout')
        router.push('/login')
    }
</script>

<style scoped>
    .capitalize {
        text-transform: capitalize;
    }
</style>