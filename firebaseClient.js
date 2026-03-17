// UCL, Bartlett, RC5
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  signInAnonymously,
} from "https://www.gstatic.com/firebasejs/12.8.0/firebase-auth.js";

const firebaseConfig = {
   apiKey: "AIzaSyCUq7aiGZQjb11srxDJ78RDsvPEckYINz4",
  authDomain: "configurator-12b4c.firebaseapp.com",
  projectId: "configurator-12b4c",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export const AuthApi = {
  onAuthStateChanged,
  signInWithGoogle: () => signInWithPopup(auth, googleProvider),
  signInAnonymously: () => signInAnonymously(auth),
  signOut: () => signOut(auth),
};