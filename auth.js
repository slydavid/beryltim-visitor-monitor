import { auth, firebaseConfigured } from "./firebase.js";
import { signInWithEmailAndPassword, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const form = document.querySelector("#login-form");
const message = document.querySelector("#login-message");

onAuthStateChanged(auth, user => {
  if (user) location.replace("dashboard.html");
});

form.addEventListener("submit", async event => {
  event.preventDefault();
  message.textContent = "";
  if (!firebaseConfigured) {
    message.textContent = "Firebase is not configured yet. Follow the setup guide in README.md.";
    return;
  }
  const button = form.querySelector("button");
  button.disabled = true; button.textContent = "Signing in…";
  try {
    await signInWithEmailAndPassword(auth, form.email.value.trim(), form.password.value);
    location.replace("dashboard.html");
  } catch (error) {
    message.textContent = error.code === "auth/invalid-credential"
      ? "Email or password is incorrect." : "Sign-in failed. Check your details and Firebase setup.";
  } finally {
    button.disabled = false; button.textContent = "Sign in";
  }
});
