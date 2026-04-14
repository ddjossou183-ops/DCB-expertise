let slots = JSON.parse(localStorage.getItem('dcb_slots')) || { "Installation Électrique": 15, "Domotique Pro": 10, "Développement Web": 12 };
const IA_RESPONSES = {
    "electricite": "Formation certifiée sur les normes NFC 15-100.",
    "domotique": "Rendez les maisons intelligentes avec l'IoT.",
    "code": "Maîtrisez le Full-Stack (JS, PHP, Python).",
    "bonjour": "Bonjour ! Prêt à lancer votre carrière avec DCB ?",
    "prix": "Contactez-nous sur WhatsApp pour la grille tarifaire."
};

function updateSlotUI() {
    document.getElementById('slots-elec').innerText = slots["Installation Électrique"];
    document.getElementById('slots-domo').innerText = slots["Domotique Pro"];
    document.getElementById('slots-web').innerText = slots["Développement Web"];
    localStorage.setItem('dcb_slots', JSON.stringify(slots));
}
updateSlotUI();

function toggleChat() {
    document.getElementById('chat-container').classList.toggle('collapsed');
}

function processChat() {
    const input = document.getElementById('chatInput');
    const body = document.getElementById('chatBody');
    if (!input.value) return;
    body.innerHTML += `<div class="user-msg">${input.value}</div>`;
    let reply = "Parlons-en sur WhatsApp pour plus de détails !";
    for (let key in IA_RESPONSES) { if (input.value.toLowerCase().includes(key)) reply = IA_RESPONSES[key]; }
    input.value = '';
    setTimeout(() => { body.innerHTML += `<div class="bot-msg">${reply}</div>`; body.scrollTop = body.scrollHeight; }, 500);
}
document.getElementById('sendChat').onclick = processChat;

document.getElementById('registrationForm').onsubmit = (e) => {
    e.preventDefault();
    const name = document.getElementById('regName').value;
    const course = document.getElementById('regCourse').value;
    if (slots[course] <= 0) return alert("Complet !");

    const students = JSON.parse(localStorage.getItem('dcb_students') || '[]');
    students.push({ name, course, date: new Date().toLocaleDateString() });
    slots[course]--;
    localStorage.setItem('dcb_students', JSON.stringify(students));
    updateSlotUI();

    const message = `Bonjour DJOSSOU ! Je suis ${name}. Je m'inscris pour : ${course}.`;
    const waUrl = `https://wa.me{encodeURIComponent(message)}`;
    
    document.getElementById('thanksModal').classList.remove('hidden');
    setTimeout(() => { window.open(waUrl, '_blank'); }, 2000);
};

// Admin Login
document.getElementById('loginForm').onsubmit = (e) => {
    e.preventDefault();
    if(document.getElementById('username').value === 'DJOSSOU' && document.getElementById('password').value === 'Admindjoss') {
        document.getElementById('dashboard').classList.remove('hidden');
        e.target.classList.add('hidden');
        renderTable();
    }
};

function renderTable() {
    const students = JSON.parse(localStorage.getItem('dcb_students') || '[]');
    document.getElementById('enrollmentTable').querySelector('tbody').innerHTML = students.map(s => 
        `<tr><td>${s.name}</td><td>${s.course}</td><td>${s.date}</td></tr>`).join('');
}

function resetSlots() { slots = { "Installation Électrique": 15, "Domotique Pro": 10, "Développement Web": 12 }; updateSlotUI(); }
function logout() { location.reload(); }
function closeModal() { document.getElementById('thanksModal').classList.add('hidden'); }
function selectCourse(n) { document.getElementById('regCourse').value = n; document.getElementById('inscription-section').scrollIntoView(); }
// Fonction pour afficher la liste des élèves dans l'admin
function renderTable() {
    const students = JSON.parse(localStorage.getItem('dcb_students') || '[]');
    const body = document.getElementById('admin-list-body');
    body.innerHTML = students.map(s => `
        <tr>
            <td style="padding:15px; border-bottom:1px solid #eee;">${s.matricule || 'N/A'}</td>
            <td style="padding:15px; border-bottom:1px solid #eee;">${s.name}</td>
            <td style="padding:15px; border-bottom:1px solid #eee;">${s.course}</td>
            <td style="padding:15px; border-bottom:1px solid #eee;">${s.date}</td>
        </tr>
    `).join('');
}

// Login Logic
document.getElementById('loginForm').onsubmit = (e) => {
    e.preventDefault();
    if(document.getElementById('username').value === 'DJOSSOU' && document.getElementById('password').value === 'Admindjoss') {
        document.getElementById('dashboard').classList.remove('hidden');
        e.target.classList.add('hidden'); // Cache le formulaire de login
        renderTable();
    } else {
        alert('Accès refusé !');
    }
};
