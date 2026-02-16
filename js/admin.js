// js/admin.js

document.addEventListener('DOMContentLoaded', () => {
    renderTable();
    renderStats();
    renderUserList();

    // Listener para crear usuario
    document.getElementById('createUserForm').addEventListener('submit', (e) => {
        e.preventDefault();
        createNewUser();
    });
});

// --- LÓGICA DE ESTADÍSTICAS (Requisito IA) ---
function renderStats() {
    const reservations = getReservations();
    
    // Usamos reduce para contar eficientemente en una sola pasada
    const stats = reservations.reduce((acc, curr) => {
        acc.total++;
        if (curr.status === 'confirmed') acc.confirmed++;
        if (curr.status === 'pending') acc.pending++;
        if (curr.status === 'cancelled') acc.cancelled++;
        return acc;
    }, { total: 0, confirmed: 0, pending: 0, cancelled: 0 });

    document.getElementById('statTotal').textContent = stats.total;
    document.getElementById('statConfirmed').textContent = stats.confirmed;
    document.getElementById('statPending').textContent = stats.pending;
    document.getElementById('statCancelled').textContent = stats.cancelled;
}

// --- LÓGICA DE USUARIOS ---
function createNewUser() {
    const name = document.getElementById('newUserName').value;
    const email = document.getElementById('newUserEmail').value;
    const pass = document.getElementById('newUserPass').value;
    const role = document.getElementById('newUserRole').value;

    const users = getUsers(); // De storage.js
    if (users.find(u => u.email === email)) {
        alert('El email ya existe');
        return;
    }

    users.push({ id: Date.now(), name, email, password: pass, role });
    localStorage.setItem('users_db', JSON.stringify(users)); // Actualizamos storage
    
    alert('Usuario creado');
    document.getElementById('createUserForm').reset();
    renderUserList();
}

function renderUserList() {
    const users = getUsers();
    const list = document.getElementById('userList');
    list.innerHTML = '';
    
    users.forEach(u => {
        const li = document.createElement('li');
        li.className = 'list-group-item d-flex justify-content-between align-items-center';
        li.innerHTML = `
            <span>${u.name} (${u.role}) - ${u.email}</span>
            ${u.role !== 'admin' ? `<button class="btn btn-sm btn-outline-danger" onclick="deleteUser(${u.id})">Eliminar</button>` : ''}
        `;
        list.appendChild(li);
    });
}

function deleteUser(id) {
    if(!confirm('¿Eliminar usuario?')) return;
    let users = getUsers();
    users = users.filter(u => u.id !== id);
    localStorage.setItem('users_db', JSON.stringify(users));
    renderUserList();
}

// --- LÓGICA DE TABLA (La que ya tenías, pégala aquí abajo...) ---
// function renderTable() { ... }
// function updateStatus() { ... }
// ...
// Agrega esto al final de js/admin.js si no te aparece la tabla:

function renderTable() {
    const reservations = getReservations();
    const tbody = document.getElementById('reservationsTableBody');
    tbody.innerHTML = '';

    if (reservations.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center">No hay reservas registradas.</td></tr>';
        return;
    }

    reservations.forEach(res => {
        const tr = document.createElement('tr');
        const descText = res.description ? res.description : 'Sin detalles'; // Fallback

        tr.innerHTML = `
            <td>${res.id}</td>
            <td>${res.clientName}</td>
            <td>
                ${res.service}
                <br><small class="text-muted">${descText}</small>
            </td>
            <td>${res.date}</td>
            <td>
                <span class="badge ${getStatusBadge(res.status)}">${res.status}</span>
            </td>
            <td>
                <div class="btn-group" role="group">
                    <button class="btn btn-sm btn-outline-success" onclick="updateStatus(${res.id}, 'confirmed')">Confirmar</button>
                    <button class="btn btn-sm btn-outline-danger" onclick="deleteRes(${res.id})">Eliminar</button>
                </div>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function getStatusBadge(status) {
    if (status === 'pending') return 'bg-warning text-dark';
    if (status === 'confirmed') return 'bg-success';
    if (status === 'cancelled') return 'bg-danger';
    return 'bg-secondary';
}

function updateStatus(id, newStatus) {
    let reservations = getReservations();
    const index = reservations.findIndex(r => r.id === id);
    if (index !== -1) {
        reservations[index].status = newStatus;
        saveReservationsList(reservations);
        renderTable();
        renderStats(); // ¡Importante! Actualizar las tarjetas también
    }
}

function deleteRes(id) {
    if(confirm('¿Seguro que deseas eliminar esta reserva?')) {
        let reservations = getReservations();
        reservations = reservations.filter(r => r.id !== id);
        saveReservationsList(reservations);
        renderTable();
        renderStats();
    }
}