<template>
    <h2 class="text-center my-5">Actores</h2>
    <!-- Aqui irá despues el formulario para crear y editar actores -->
    <ActorForm 
        :actor="actorSeleccioando"
        @crear="guardarActor"
    />
    <table class="table table-striped mb-5">
        <thead>
            <tr>
                <th>Nombre</th>
                <th>Acciones</th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="actor in actors" :key="actor.id">
                <td>{{ actor.nombre }}</td>
                <td>
                    <button class="btn btn-primary btn-sm me-2" @click="editarActor(actor)">Editar</button>
                    <button class="btn btn-danger btn-sm" @click="eliminarActor(actor.id)">Eliminar</button>
                </td>
            </tr>
        </tbody>
    </table>
</template>

<script setup>
    import ActorForm from '../components/ActorForm.vue'
    import { ref, onMounted } from 'vue'
    //aqui deberiamos importar despues el formulario para crear y editar actores
    import {
        getActors,
        createActor,
        updateActor,
        deleteActor,
    } from '../services/actorService'

    const actors = ref([])
    const actorSeleccioando = ref(null)
    const isEditing = ref(false)

    const loadActors = async () => {
        actors.value = await getActors()
    }

    onMounted(loadActors)

    const guardarActor = async (actor) => {
        if (isEditing.value) {
            await updateActor(actorSeleccioando.value.id, actor)
        } else {
            await createActor(actor)
        }
        actorSeleccioando.value = null
        isEditing.value = false

        await loadActors()
    }

    const editarActor = (actor) => {
        actorSeleccioando.value = actor
        isEditing.value = true
    }
    const eliminarActor = async (id) => {
        if (!confirm('¿Estás seguro de que quieres eliminar este actor?')) return
        await deleteActor(id)
        await loadActors()
    }

</script>

<style scoped></style>