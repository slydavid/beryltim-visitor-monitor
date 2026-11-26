// Add this file to your public site and include it with type="module".
// Replace the Firebase config values with the SAME web-app config as js/firebase.js.
// This tracker records pseudonymous visitor IDs, page paths, device category and timestamps.
// It does NOT identify a person by name or reveal their private email address.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, doc, setDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const config = {
  apiKey: "AIzaSyDA1LsLtdK994-xgv5LUnTDnSn0a4Wz-Ms",
  authDomain: "beryltimconsult.firebaseapp.com",
  projectId: "beryltimconsult",
  appId: "1:488185847193:web:401606c2075631ef118708"
};

const app = initializeApp(config, "beryltim-public-tracker");
const db = getFirestore(app);
const KEY = "beryltim_visitor_id";
let visitorId = localStorage.getItem(KEY);
if (!visitorId) {
  visitorId = crypto.randomUUID();
  localStorage.setItem(KEY, visitorId);
}
const ua = navigator.userAgent;
const device = /Android|iPhone|iPad|Mobile/i.test(ua) ? "Mobile" : /Tablet/i.test(ua) ? "Tablet" : "Desktop";
const page = location.pathname + location.search;
const visitRef = doc(db, "visits", visitorId);
async function recordVisit() {
  try {
    await setDoc(visitRef, {
      visitorId, page, device,
      browser: /Edg\//.test(ua) ? "Edge" : /Firefox\//.test(ua) ? "Firefox" : /Chrome\//.test(ua) ? "Chrome" : /Safari\//.test(ua) ? "Safari" : "Other",
      lastSeen: serverTimestamp(),
      site: location.hostname
    }, { merge: true });
  } catch (e) { console.warn("Visitor tracking could not be recorded.", e); }
}
recordVisit();
const heartbeat = setInterval(recordVisit, 30000);
window.addEventListener("pagehide", () => clearInterval(heartbeat), {once:true});
