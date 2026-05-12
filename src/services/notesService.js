import { 
  collection, 
  addDoc, 
  getDocs, 
  deleteDoc, 
  doc, 
  query, 
  where, 
  orderBy,
  serverTimestamp 
} from "firebase/firestore";
import { db } from "../firebase";

const getNotesRef = (userId) => {
  return collection(db, "users", userId, "notes");
};

export const obtenirNotesDia = async (userId, dataString) => {
  try {
    const notesRef = getNotesRef(userId);
    const q = query(
      notesRef, 
      where("data_dia", "==", dataString)
    );
    const querySnapshot = await getDocs(q);
    const notes = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    
    // Ordenem manualment per data de creació si existeix el camp
    return notes.sort((a, b) => {
      const dateA = a.data_creacio?.seconds || 0;
      const dateB = b.data_creacio?.seconds || 0;
      return dateA - dateB;
    });
  } catch (error) {
    console.error("Error al carregar notes:", error);
    throw error;
  }
};

export const afegirNota = async (userId, contingut, dataString) => {
  try {
    const notesRef = getNotesRef(userId);
    const novaNota = {
      contingut_text: contingut,
      data_creacio: serverTimestamp(),
      data_dia: dataString,
      etiquetes: []
    };
    const docRef = await addDoc(notesRef, novaNota);
    return { id: docRef.id, ...novaNota };
  } catch (error) {
    console.error("Error al afegir nota:", error);
    throw error;
  }
};

export const eliminarNota = async (userId, notaId) => {
  try {
    const notaRef = doc(db, "users", userId, "notes", notaId);
    await deleteDoc(notaRef);
  } catch (error) {
    console.error("Error al eliminar nota:", error);
    throw error;
  }
};

export const obtenirDiesAmbNotes = async (userId) => {
  try {
    const notesRef = getNotesRef(userId);
    const querySnapshot = await getDocs(notesRef);
    const dies = new Set();
    querySnapshot.forEach((doc) => {
      dies.add(doc.data().data_dia);
    });
    return Array.from(dies);
  } catch (error) {
    console.error("Error al carregar dies amb notes:", error);
    return [];
  }
};
