import { db } from '../firebase/firebase'
import {
    collection,
    getDocs,
    addDoc,
    updateDoc,
    deleteDoc,
    doc
} from 'firebase/firestore'

const actorsCollection = collection(db, 'actors')

export const getActors = async () => {
    const snapshot = await getDocs(actorsCollection)

    return snapshot.docs.map( doc => ({
        id: doc.id,
        ...doc.data()
    }))
}

export const createActor = async (actor) => {
    return await addDoc(actorsCollection, actor)
}

export const updateActor = async (id, actor) => {
    const actorRef = doc(db, 'actors', id)
    return await updateDoc(actorRef, actor)
}

export const deleteActor = async (id) => {
    const actorRef = doc(db, 'actors', id)
    return await deleteDoc(actorRef)
}