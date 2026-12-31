const events = [
 {id:1,title:"Udaan",category:"Cultural",date:"",venue:"To Be Announced",description:"Annual cultural festival featuring student performances and activities.",color:"linear-gradient(135deg,#5146e5,#958cfb)",status:"Approved"},
 {id:2,title:"Ranangan",category:"Sports",date:"",venue:"To Be Announced",description:"Intercollegiate and campus sports competitions.",color:"linear-gradient(135deg,#e45b83,#f6a36e)",status:"Approved"},
 {id:3,title:"Nirmaan",category:"Technical",date:"",venue:"To Be Announced",description:"Student innovation, technical projects and engineering activities.",color:"linear-gradient(135deg,#148b83,#72c9a2)",status:"Approved"},
 {id:4,title:"Talentron",category:"Cultural",date:"",venue:"To Be Announced",description:"Student talent showcase across creative disciplines.",color:"linear-gradient(135deg,#e08c36,#f4c66d)",status:"Approved"},
 {id:5,title:"Zeal Tech Carnival",category:"Technical",date:"",venue:"To Be Announced",description:"Technical exhibits, competitions and demonstrations.",color:"linear-gradient(135deg,#5146e5,#958cfb)",status:"Approved"},
 {id:6,title:"Freshers’ Welcome",category:"Cultural",date:"",venue:"To Be Announced",description:"Welcome event for first-year students.",color:"linear-gradient(135deg,#e45b83,#f6a36e)",status:"Approved"},
 {id:7,title:"Farewell Celebration",category:"Cultural",date:"",venue:"To Be Announced",description:"A celebration for graduating students.",color:"linear-gradient(135deg,#148b83,#72c9a2)",status:"Approved"},
 {id:8,title:"Hackathon",category:"Technical",date:"",venue:"To Be Announced",description:"Team-based problem solving and software prototyping.",color:"linear-gradient(135deg,#e08c36,#f4c66d)",status:"Approved"},
 {id:9,title:"Coding Competition",category:"Technical",date:"",venue:"To Be Announced",description:"Programming challenges for student participants.",color:"linear-gradient(135deg,#5146e5,#958cfb)",status:"Approved"},
 {id:10,title:"Robotics Workshop",category:"Workshop",date:"",venue:"To Be Announced",description:"Hands-on introduction to robotics and automation.",color:"linear-gradient(135deg,#e45b83,#f6a36e)",status:"Approved"},
 {id:11,title:"AI and Machine Learning Workshop",category:"Workshop",date:"",venue:"To Be Announced",description:"Introductory session on AI and machine learning.",color:"linear-gradient(135deg,#148b83,#72c9a2)",status:"Approved"},
 {id:12,title:"Cyber Security Awareness Workshop",category:"Workshop",date:"",venue:"To Be Announced",description:"Learning session on digital safety and cybersecurity.",color:"linear-gradient(135deg,#e08c36,#f4c66d)",status:"Approved"},
 {id:13,title:"Web Development Workshop",category:"Workshop",date:"",venue:"To Be Announced",description:"Practical introduction to building websites.",color:"linear-gradient(135deg,#5146e5,#958cfb)",status:"Approved"},
 {id:14,title:"IoT Workshop",category:"Workshop",date:"",venue:"To Be Announced",description:"Introduction to connected devices and IoT applications.",color:"linear-gradient(135deg,#e45b83,#f6a36e)",status:"Approved"},
 {id:15,title:"Project Exhibition",category:"Technical",date:"",venue:"To Be Announced",description:"Showcase of student projects and prototypes.",color:"linear-gradient(135deg,#148b83,#72c9a2)",status:"Approved"},
 {id:16,title:"Poster Presentation",category:"Technical",date:"",venue:"To Be Announced",description:"Student presentations on engineering and technology topics.",color:"linear-gradient(135deg,#e08c36,#f4c66d)",status:"Approved"},
 {id:17,title:"Paper Presentation",category:"Technical",date:"",venue:"To Be Announced",description:"Research and technical paper presentations.",color:"linear-gradient(135deg,#5146e5,#958cfb)",status:"Approved"},
 {id:18,title:"Quiz Competition",category:"Academic",date:"",venue:"To Be Announced",description:"General knowledge and technical quiz.",color:"linear-gradient(135deg,#e45b83,#f6a36e)",status:"Approved"},
 {id:19,title:"Debate Competition",category:"Cultural",date:"",venue:"To Be Announced",description:"Debate and public-speaking competition.",color:"linear-gradient(135deg,#148b83,#72c9a2)",status:"Approved"},
 {id:20,title:"Photography Competition",category:"Cultural",date:"",venue:"To Be Announced",description:"Campus photography and creative storytelling.",color:"linear-gradient(135deg,#e08c36,#f4c66d)",status:"Approved"},
 {id:21,title:"Dance Competition",category:"Cultural",date:"",venue:"To Be Announced",description:"Solo and group dance performances.",color:"linear-gradient(135deg,#5146e5,#958cfb)",status:"Approved"},
 {id:22,title:"Singing Competition",category:"Cultural",date:"",venue:"To Be Announced",description:"Solo and group singing performances.",color:"linear-gradient(135deg,#e45b83,#f6a36e)",status:"Approved"},
 {id:23,title:"Drama and Theatre",category:"Cultural",date:"",venue:"To Be Announced",description:"Student theatre and stage performances.",color:"linear-gradient(135deg,#148b83,#72c9a2)",status:"Approved"},
 {id:24,title:"Sports Day",category:"Sports",date:"",venue:"To Be Announced",description:"Annual athletics and team sports activities.",color:"linear-gradient(135deg,#e08c36,#f4c66d)",status:"Approved"},
 {id:25,title:"Cricket Tournament",category:"Sports",date:"",venue:"To Be Announced",description:"Campus cricket tournament.",color:"linear-gradient(135deg,#5146e5,#958cfb)",status:"Approved"},
 {id:26,title:"Football Tournament",category:"Sports",date:"",venue:"To Be Announced",description:"Campus football tournament.",color:"linear-gradient(135deg,#e45b83,#f6a36e)",status:"Approved"},
 {id:27,title:"Blood Donation Awareness Camp",category:"Social",date:"",venue:"To Be Announced",description:"Student awareness and community-service activity.",color:"linear-gradient(135deg,#148b83,#72c9a2)",status:"Approved"},
 {id:28,title:"Environment and Cleanliness Drive",category:"Social",date:"",venue:"To Be Announced",description:"Campus sustainability and community initiative.",color:"linear-gradient(135deg,#e08c36,#f4c66d)",status:"Approved"},
];
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
let registrations = load("cemsRegistrations", []);
let proposals = load("cemsProposals", []);
let users = load("cemsUsers", []);
let user = load("cemsSession", null);
let signup = false;
let currentPass = null;
let pending = null;
const feeOf = e => Number(e.fee ?? (e.category === "Workshop" ? 100 : 0)); // sample fees
const payText = r => r.fee ? `₹${r.fee} · ${r.method} · ${r.method === "Cash at venue" ? "Payment pending" : "Paid (demo)"}` : "Free";
const demo = ["Organizer","Faculty","HOD","Principal","Chairman"].map(role => ({name: role, email: role.toLowerCase() + "@cems.demo", password: "demo123", role}));
const $ = s => document.querySelector(s);
const store = (k, v) => localStorage.setItem(k, JSON.stringify(v));
const save = () => { store("cemsRegistrations", registrations); store("cemsProposals", proposals); };
const role = () => user ? user.role : "Guest";
const allEvents = () => [...events, ...proposals.filter(p => p.status === "Approved")];
const escapeHTML = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const formatDate = d => d ? new Date(d + "T00:00:00").toLocaleDateString("en-IN", {day:"numeric",month:"short",year:"numeric"}) : "Date to be announced";

function renderEvents() {
  const q = $("#searchInput").value.toLowerCase(), cat = $("#categoryFilter").value;
  const list = allEvents().filter(e => (cat === "All" || e.category === cat) && `${e.title} ${e.description}`.toLowerCase().includes(q));
  $("#eventGrid").innerHTML = list.length ? list.map(e => `<article class="event-card"><div class="event-banner" style="background:${e.color}">${escapeHTML(e.category)}</div><div class="event-body"><span class="pill">${escapeHTML(e.category)}</span><h3>${escapeHTML(e.title)}</h3><p>${escapeHTML(e.description)}</p><div class="event-meta"><span>◷ ${formatDate(e.date)}</span><span>⌖ ${escapeHTML(e.venue)}</span></div><p>${feeOf(e) ? "Fee: ₹" + feeOf(e) : "Free entry"}</p><button onclick="openRegistration(${e.id})">Register now →</button></div></article>`).join("") : '<p class="empty">No events match your search.</p>';
}

function updateStats() {
  $("#eventCount").textContent = allEvents().length;
  $("#registrationCount").textContent = registrations.length;
  $("#pendingCount").textContent = proposals.filter(p => p.status === "Pending").length;
}

function renderManagement() {
  const host = $("#managementContent"), title = $("#managementTitle");
  const row = (p, extra) => `<div class="row-item"><div><strong>${escapeHTML(p.title)}</strong><small>${escapeHTML(p.category)} · ${formatDate(p.date)} · ${escapeHTML(p.venue)}<br>${escapeHTML(p.description)}</small></div>${extra}</div>`;
  $("#roleLabel").textContent = role() + " Portal";
  $("#loginBtn").classList.toggle("hidden", !!user);
  $("#logoutBtn").classList.toggle("hidden", !user);
  if (!user) {
    title.textContent = "My registrations";
    host.innerHTML = '<p class="empty">Log in to see your workspace.</p>';
  } else if (user.role === "Student") {
    title.textContent = "My registrations";
    const mine = registrations.filter(r => r.owner === user.email);
    host.innerHTML = mine.length ? mine.map(r => `<div class="row-item"><div><strong>${escapeHTML(allEvents().find(e => e.id === r.eventId)?.title || "Campus event")}</strong><small>${escapeHTML(r.name)} · ${escapeHTML(r.collegeId)} · ${r.code}<br>${payText(r)}</small></div><div class="actions"><button onclick="showPass('${r.code}')">View pass</button></div></div>`).join("") : '<p class="empty">No registrations yet. Choose an event above.</p>';
  } else if (user.role === "Organizer") {
    title.textContent = "Organizer workspace";
    host.innerHTML = `<button class="primary-btn" onclick="$('#proposalDialog').showModal()">＋ Propose an event</button>` + (proposals.map(p => row(p, `<span class="status ${p.status}">${p.status}</span>`)).join("") || '<p class="empty">No proposals submitted yet.</p>');
  } else {
    title.textContent = user.role + " approval panel";
    host.innerHTML = proposals.filter(p => p.status === "Pending").map(p => row(p, `<div class="actions"><button onclick="reviewProposal(${p.id},'Approved')">Approve</button><button class="reject" onclick="reviewProposal(${p.id},'Rejected')">Reject</button></div>`)).join("") || '<p class="empty">No proposals are waiting for review.</p>';
  }
  updateStats();
}

function setMode(isSignup) {
  signup = isSignup;
  $("#authNameWrap").classList.toggle("hidden", !signup);
  $("#authRoleWrap").classList.toggle("hidden", signup);
  $("#showSignup").classList.toggle("active", signup);
  $("#showLogin").classList.toggle("active", !signup);
  $("#authTitle").textContent = signup ? "Create student account" : "Login to CEMS";
  $("#authSubmit").textContent = signup ? "Create account" : "Login";
  $("#authError").textContent = "";
}

function openRegistration(id) {
  if (!user) { setMode(false); $("#authDialog").showModal(); return; }
  if (user.role !== "Student") { alert("Only student accounts can register."); return; }
  const form = $("#registrationForm");
  form.reset();
  form.elements.eventId.value = id;
  form.elements.name.value = user.name;
  form.elements.email.value = user.email;
  $("#registrationError").textContent = "";
  $("#dialogTitle").textContent = "Register for " + allEvents().find(e => e.id === id).title;
  $("#registerDialog").showModal();
}

function showPass(code) {
  const r = registrations.find(x => x.code === code);
  const title = allEvents().find(e => e.id === r.eventId)?.title || "Campus event";
  currentPass = r;
  $("#passTitle").textContent = title;
  $("#passDetails").textContent = `${r.name} · ${r.collegeId} · ${payText(r)}`;
  $("#passCode").textContent = r.code;
  $("#qrCode").innerHTML = "";
  if (window.QRCode) new QRCode($("#qrCode"), {text: `${r.code}|${r.eventId}|${r.collegeId}`, width: 220, height: 220});
  else $("#qrCode").textContent = "QR needs an internet connection.";
  $("#passDialog").showModal();
}

function reviewProposal(id, status) {
  const p = proposals.find(x => x.id === id);
  if (!p) return;
  p.status = status;
  save(); renderEvents(); renderManagement();
}

$("#authForm").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target), email = f.get("email").trim().toLowerCase(), password = f.get("password");
  const accounts = [...demo, ...users];
  let found;
  if (signup) {
    const name = f.get("name").trim();
    if (!name) return $("#authError").textContent = "Enter your full name.";
    if (accounts.some(u => u.email === email)) return $("#authError").textContent = "That email already has an account.";
    found = {name, email, password, role: "Student"};
    users.push(found); store("cemsUsers", users);
  } else {
    found = accounts.find(u => u.email === email && u.password === password && u.role === f.get("role"));
    if (!found) return $("#authError").textContent = "Wrong email, password or role.";
  }
  user = {name: found.name, email: found.email, role: found.role};
  store("cemsSession", user);
  e.target.reset(); $("#authDialog").close(); renderManagement();
});

$("#registrationForm").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target), id = Number(f.get("eventId")), collegeId = f.get("collegeId").trim();
  if (registrations.some(r => r.eventId === id && r.collegeId.toLowerCase() === collegeId.toLowerCase())) return $("#registrationError").textContent = "This college ID is already registered for this event.";
  pending = {name: f.get("name"), collegeId, email: f.get("email"), eventId: id, owner: user.email, fee: feeOf(allEvents().find(x => x.id === id))};
  $("#registerDialog").close();
  if (!pending.fee) return finish();
  $("#payTitle").textContent = "Pay ₹" + pending.fee;
  $("#payDialog").showModal();
});

function finish(method) {
  if (!pending) return;
  const code = "CEMS-" + Date.now().toString(36).toUpperCase();
  registrations.push({...pending, method, code});
  pending = null;
  save(); renderManagement(); showPass(code);
}

$("#payForm").addEventListener("submit", e => {
  e.preventDefault();
  const method = e.target.elements.method.value;
  $("#payDialog").close();
  finish(method);
});

$("#proposalForm").addEventListener("submit", e => {
  e.preventDefault();
  proposals.push({...Object.fromEntries(new FormData(e.target)), id: Date.now(), status: "Pending", color: "linear-gradient(135deg,#5146e5,#958cfb)"});
  save(); e.target.reset(); $("#proposalDialog").close(); renderManagement();
});

$("#downloadPass").addEventListener("click", () => {
  const canvas = $("#qrCode canvas");
  if (!canvas) return;
  const a = document.createElement("a");
  a.href = canvas.toDataURL("image/png");
  a.download = currentPass.code + ".png";
  a.click();
});

document.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click", () => document.getElementById(b.dataset.close).close()));
$("#loginBtn").addEventListener("click", () => { setMode(false); $("#authDialog").showModal(); });
$("#logoutBtn").addEventListener("click", () => { user = null; localStorage.removeItem("cemsSession"); renderManagement(); });
$("#showLogin").addEventListener("click", () => setMode(false));
$("#showSignup").addEventListener("click", () => setMode(true));
$("#searchInput").addEventListener("input", renderEvents);
$("#categoryFilter").addEventListener("change", renderEvents);
setMode(false); renderEvents(); renderManagement();
