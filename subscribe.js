// Optional email sign-up form handler for the public website.
// Expected form: <form id="beryltim-subscribe"><input type="email" name="email" required><button>Subscribe</button></form>
// The visitor must actively submit the form. Add a clear privacy notice beside it.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
const config = {
  apiKey: "PASTE_YOUR_FIREBASE_WEB_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  appId: "YOUR_FIREBASE_APP_ID"
};
const app = initializeApp(config, "beryltim-public-subscribe");
const db = getFirestore(app);
const form = document.querySelector("#beryltim-subscribe");
if (form) form.addEventListener("submit", async e => {
  e.preventDefault();
  const email = new FormData(form).get("email")?.toString().trim().toLowerCase();
  if (!email) return;
  try {
    await addDoc(collection(db,"contacts"), {email, consent:true, createdAt:serverTimestamp(), source:location.hostname});
    form.reset();
    alert("Thank you for subscribing.");
  } catch (err) { alert("We couldn't save your subscription. Please try again."); }
});
