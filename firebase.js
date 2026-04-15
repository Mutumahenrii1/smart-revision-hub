import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyCkSqHyFHqW6LaycZV0ZXzii5W8spmQ0Zg",
  authDomain: "smartrevisionhub-ba31b.firebaseapp.com",
  projectId: "smartrevisionhub-ba31b",
  storageBucket: "smartrevisionhub-ba31b.firebasestorage.app",
  messagingSenderId: "603708183897",
  appId: "1:603708183897:web:107176f6d502908a37e848"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);