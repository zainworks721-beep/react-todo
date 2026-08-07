import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyABl700wzI4sfKCHv2NOWVyFZh2zEJjJuI",
    authDomain: "todo-list-47080.firebaseapp.com",
    projectId: "todo-list-47080",
    storageBucket: "todo-list-47080.firebasestorage.app",
    messagingSenderId: "946290401655",
    appId: "1:946290401655:web:31ed5f71d705f24bec0172",
    measurementId: "G-LYJM18KKXH"
};

const app = initializeApp(firebaseConfig);

const db = getFirestore(app);
const auth = getAuth(app);

export {
    auth,
    db
}