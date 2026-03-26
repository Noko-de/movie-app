<template>
    <div class=" mt-3 row justify-content-center">
        <div class="col-md-4">
            <h2 class=" mb-5 text-center">Iniciar Sesión</h2>
            <form @submit.prevent="iniciarSesion">
                <div class="form-group mb-2">
                    <label class="form-label mb-2">Email</label>
                    <input type="email" class="form-control" id="email" v-model="email" placeholder="Enter email">
                </div>
                <div class="form-group mb-2">
                    <label class="form-label mb-2">Password</label>
                    <input type="password" class="form-control" v-model="password" placeholder="ingresa tu password">
                </div>
                <button type="submit" class="btn btn-primary">Iniciar sesión</button>
            </form>
        </div>
    </div>
</template>

<script setup>
    import { ref } from 'vue';
    import { useStore } from 'vuex';
    import { useRouter } from 'vue-router';
    import { login, getUserRol, getUserProfile } from '@/services/authService';

    const store = useStore()
    const router = useRouter()

    const email = ref('')
    const password = ref('')

    const iniciarSesion= async () => {
        try {
            const user =  await login(email.value, password.value)

            store.commit('setUser', user)

            const rol = await getUserRol(user.uid)

            store.commit('setRol', rol)

            const profile = await getUserProfile(user.uid)

            store.commit('setUserProfile', profile)

            router.push('/peliculas')
        } catch (error) {
            alert(error.message)
        }
    }
    

</script>

