import { createStore } from 'vuex'


export default createStore({
    state: {
        user: null,
        rol: null,
        userProfile: null,
        peliculas: []
    },
    mutations: {
        setUser(state, user) {
            state.user = user
        },
        setPeliculas(state, peliculas) {
            state.peliculas = peliculas
        },

        setRol(state, rol) {
            state.rol = rol
        },

        setUserProfile(state, profile) {
            state.userProfile = profile
        },

        logout(state) {
            state.user = null
            state.rol = null
            state.userProfile = null
        }
    }
})