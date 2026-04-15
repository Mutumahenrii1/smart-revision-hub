import { auth } from "./firebase.js";
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

function login(email, password) {
  signInWithEmailAndPassword(auth, email, password)
    .then(user => {
      window.location.href = "dashboard.html";
    })
    .catch(err => {
      alert(err.message);
    });
}