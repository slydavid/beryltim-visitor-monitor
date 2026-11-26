import { auth, db, firebaseConfigured } from "./firebase.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { collection, query, orderBy, limit, onSnapshot } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const $ = s => document.querySelector(s);
$("#year").textContent = new Date().getFullYear();
$("#today-label").textContent = new Intl.DateTimeFormat(undefined,{dateStyle:"medium"}).format(new Date());

onAuthStateChanged(auth, user => {
  if (!user) { location.replace("login.html"); return; }
  if (firebaseConfigured) startDashboard();
  else showSetupState();
});

$("#logout-btn").addEventListener("click", async () => { await signOut(auth); location.replace("login.html"); });

function showSetupState() {
  ["#total-visits","#active-visitors","#total-contacts","#pages-tracked"].forEach(s => $(s).textContent = "—");
  $("#recent-table").innerHTML = '<tr><td colspan="4" class="empty">Connect Firebase to load visitor data.</td></tr>';
}
function startDashboard() {
  onSnapshot(query(collection(db,"visits"),orderBy("lastSeen","desc"),limit(100)), snap => {
    const visits = snap.docs.map(d => ({id:d.id,...d.data()}));
    $("#total-visits").textContent = snap.size;
    const active = visits.filter(v => v.lastSeen?.toDate && Date.now()-v.lastSeen.toDate().getTime()<120000);
    $("#active-visitors").textContent = active.length;
    $("#pages-tracked").textContent = new Set(visits.map(v=>v.page).filter(Boolean)).size;
    renderRows("#recent-table",visits.slice(0,8),"recent");
    renderRows("#live-table",active,"live");
    renderRows("#activity-table",visits,"activity");
  }, err => console.warn("Visits unavailable:",err));
  onSnapshot(query(collection(db,"contacts"),orderBy("createdAt","desc"),limit(100)), snap => {
    $("#total-contacts").textContent = snap.size;
    $("#contact-count").textContent = `${snap.size} contacts`;
    $("#contacts-table").innerHTML = snap.empty ? '<tr><td colspan="3" class="empty">No subscribers yet.</td></tr>' :
      snap.docs.map(d=>{const c=d.data();return `<tr><td>${escapeHtml(c.email||"")}</td><td>Opted in</td><td>${formatDate(c.createdAt)}</td></tr>`}).join("");
  }, err => console.warn("Contacts unavailable:",err));
}
function renderRows(selector, rows, mode) {
  const body=$(selector);
  if(!rows.length){body.innerHTML=`<tr><td colspan="4" class="empty">No ${mode==="live"?"live visitors":"visitor activity"} yet.</td></tr>`;return;}
  body.innerHTML=rows.map(v=>{
    const page=escapeHtml(v.page||"Unknown page"), device=escapeHtml(v.device||"Unknown");
    const loc=escapeHtml(v.location||"Unavailable"), id=escapeHtml((v.visitorId||v.id||"").slice(0,12));
    const time=formatDate(v.lastSeen||v.createdAt);
    if(mode==="recent")return `<tr><td>${page}</td><td>${device}</td><td>${loc}</td><td>${time}</td></tr>`;
    if(mode==="live")return `<tr><td>${id}</td><td>${page}</td><td>${device}</td><td>${time}</td></tr>`;
    return `<tr><td>${page}</td><td>${id}</td><td>${device}</td><td>${time}</td></tr>`;
  }).join("");
}
function formatDate(value){if(!value?.toDate)return "—";return new Intl.DateTimeFormat(undefined,{dateStyle:"medium",timeStyle:"short"}).format(value.toDate())}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}

document.querySelectorAll(".nav-link").forEach(link=>link.addEventListener("click",e=>{e.preventDefault();showView(link.dataset.view)}));
document.querySelectorAll("[data-go]").forEach(btn=>btn.addEventListener("click",()=>showView(btn.dataset.go)));
function showView(name){
  document.querySelectorAll(".view").forEach(v=>v.classList.remove("active"));
  document.querySelectorAll(".nav-link").forEach(v=>v.classList.toggle("active",v.dataset.view===name));
  $(`#view-${name}`).classList.add("active");
  $("#page-title").textContent=({overview:"Overview",live:"Live visitors",activity:"Visit activity",contacts:"Email contacts"})[name];
  $("#sidebar").classList.remove("open");
}
$("#menu-btn").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
