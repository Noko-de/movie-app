<template>
    <div class=" mt-3 row justify-content-center">
        <div class="col-md-4">
            <h2 class=" mb-5 text-center">Registrar</h2>
            <form @submit.prevent="registrar">
                <div class="form-group mb-2">
                    <label class="form-label mb-2">Username</label>
                    <input type="text" class="form-control mb-2" v-model="nombre" id="username" placeholder="Enter username">
                </div>
                <div class="form-group mb-2">
                    <label class="form-label mb-2">Email</label>
                    <input type="email" class="form-control" id="email" v-model="email" placeholder="Enter email">
                </div>
                <div class="form-group mb-2">
                    <label class="form-label mb-2">Password</label>
                    <input type="password" class="form-control" v-model="password" placeholder="ingresa tu password">
                </div>
                <button type="submit" class="btn btn-primary">Register</button>
            </form>
        </div>
    </div>
</template>

<script setup>
    import { ref } from 'vue'
    import { useStore } from 'vuex';
    import { useRouter } from 'vue-router';
    import { register, getUserRol } from '@/services/authService';

    const store = useStore()
    const router = useRouter()

    const nombre = ref('')
    const email = ref('')
    const password = ref('')

    const registrar = async () => {
        try {
            const user = await register(
                email.value,
                password.value,
                nombre.value
            )

            store.commit('setUser', user)

            const rol = await getUserRol(user.uid)

            store.commit('setRol', rol)

            router.push('/peliculas')
        } catch (error) {
            alert(error.message)
        }

    }
</script>

