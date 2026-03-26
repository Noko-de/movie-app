import { db } from '../firebase/firebase'
import {
    collection,
    getDocs,
    addDoc,
    updateDoc,
    deleteDoc,
    doc
} from 'firebase/firestore'

const peliculaCollection = collection(db, 'movies')

export const getPeliculas = async () => {
    const snapshot = await getDocs(peliculaCollection)

    return snapshot.docs.map( doc => ({
        id: doc.id,
        ...doc.data()
    }))
}

export const createPelicula = async (pelicula) => {
    return await addDoc(peliculaCollection, pelicula)
}

export const updatePelicula = async (id, pelicula) => {
    const peliculaRef = doc(db, 'movies', id)
    return await updateDoc(peliculaRef, pelicula)
}

export const deletePelicula = async (id) => {
    const peliculaRef = doc(db, 'movies', id)
    return await deleteDoc(peliculaRef)
}