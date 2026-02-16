// js/operator.js

document.addEventListener('DOMContentLoaded', () => {
    loadOperatorView('today'); // Por defecto carga solo lo de hoy
});

let currentFilter = 'today';

function filterReservations(filterType) {
    currentFilter = filterType;
    loadOperatorView(filterType);
    
    // Actualizar visualmente los botones
    const btns = document.querySelectorAll('.btn-group button');
    btns.forEach(b => b.classList.remove('active', 'btn-primary', 'btn-secondary'));
    // (Aquí podrías agregar lógica para cambiar clases visuales de los botones, 
    // pero funcionalmente ya filtra).
}

function loadOperatorView(filter) {
    const allReservations = getReservations();
    const tbody = document.getElementById('operatorTableBody');
    tbody.innerHTML = '';

    // Filtrar lógica
    let filtered = allReservations;
    if (filter === 'today') {
        const todayStr = new Date().toISOString().split('T')[0]; // "YYYY-MM-DD"
        filtered = allReservations.filter(r => r.date.startsWith(todayStr));
    }

    // Ordenar por hora
    filtered.sort((a, b) => new Date(a.date) - new Date(b.date));

    if (filtered.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="text-center">No hay reservas para este filtro.</td></tr>';
        return;
    }

    filtered.forEach(res => {
        const tr = document.createElement('tr');
        
        // Manejo seguro por si es una reserva antigua que no tiene campo description
        const descText = res.description ? res.description : 'Sin detalles';

        tr.innerHTML = `
            <td>
                <strong>${res.date.split(' ')[1]}</strong><br>
                <small class="text-muted">${res.date.split(' ')[0]}</small>
            </td>
            <td>${res.clientName}</td>
            <td>
                <strong>${res.service}</strong><br>
                <small class="text-muted fst-italic">"${descText}"</small>
            </td>
            <td>
                <span class="badge ${getStatusBadge(res.status)}">${res.status}</span>
            </td>
            <td>
                ${res.status !== 'cancelled' ? `
                <button class="btn btn-sm btn-success" onclick="confirmRes(${res.id})">✅</button>
                <button class="btn btn-sm btn-warning" onclick="rescheduleRes(${res.id})">📅</button>
                <button class="btn btn-sm btn-danger" onclick="cancelRes(${res.id})">❌</button>
                ` : '<span class="text-muted">Sin acciones</span>'}
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// Reutilizamos o copiamos getStatusBadge de admin/client... 
// (Idealmente debería estar en storage.js para no repetir código)
function getStatusBadge(status) {
    if (status === 'pending') return 'bg-warning text-dark';
    if (status === 'confirmed') return 'bg-success';
    if (status === 'cancelled') return 'bg-danger';
    return 'bg-secondary';
}

// Acciones
function confirmRes(id) {
    updateReservationStatus(id, 'confirmed');
    loadOperatorView(currentFilter);
}

function cancelRes(id) {
    if(confirm('¿Cancelar esta reserva?')) {
        updateReservationStatus(id, 'cancelled');
        loadOperatorView(currentFilter);
    }
}

function rescheduleRes(id) {
    const newDate = prompt("Ingresa la nueva fecha (YYYY-MM-DD):");
    const newTime = prompt("Ingresa la nueva hora (HH:MM):");
    
    if (newDate && newTime) {
        const fullDate = `${newDate} ${newTime}`;
        // Aquí podrías reutilizar la validación de fechas del cliente
        
        let reservations = getReservations();
        const index = reservations.findIndex(r => r.id === id);
        if (index !== -1) {
            reservations[index].date = fullDate;
            reservations[index].status = 'pending'; // Vuelve a pendiente al cambiar fecha
            saveReservationsList(reservations);
            alert('Reserva reprogramada exitosamente.');
            loadOperatorView(currentFilter);
        }
    }
}

// Helper para actualizar estado (DRY - Don't Repeat Yourself)
function updateReservationStatus(id, status) {
    let reservations = getReservations();
    const index = reservations.findIndex(r => r.id === id);
    if (index !== -1) {
        reservations[index].status = status;
        saveReservationsList(reservations);
    }
}