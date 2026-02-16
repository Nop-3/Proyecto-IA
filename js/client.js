// js/client.js

document.addEventListener('DOMContentLoaded', () => {
    // 1. Mostrar nombre del usuario
    const user = getSession();
    document.getElementById('userNameDisplay').textContent = `Hola, ${user.name}`;

    // 2. Cargar historial inicial
    loadClientReservations();

    // 3. Manejar el formulario
    const form = document.getElementById('reservationForm');
    form.addEventListener('submit', handleNewReservation);
});


function handleNewReservation(e) {
    e.preventDefault();

    const service = document.getElementById('serviceSelect').value;
    const date = document.getElementById('resDate').value;
    const time = document.getElementById('resTime').value;
    
    // 1. CAPTURAR LA DESCRIPCIÓN
    const description = document.getElementById('resDesc').value.trim(); 

    // ... validaciones existentes ...

    const user = getSession();
    const allReservations = getReservations();

    const newReservation = {
        id: Date.now(),
        userId: user.id,
        clientName: user.name,
        service: service,
        // 2. GUARDAR LA DESCRIPCIÓN (Si está vacía, ponemos un texto por defecto)
        description: description || "Sin detalles adicionales", 
        date: `${date} ${time}`,
        status: 'pending',
        createdAt: new Date().toISOString()
    };

    // Guardar
    allReservations.push(newReservation);
    saveReservationsList(allReservations);

    // Limpiar y recargar
    e.target.reset();
    alert('¡Reserva creada con éxito!');
    loadClientReservations();
}

function validateReservationRules(dateStr, timeStr) {
    const selectedDate = new Date(`${dateStr}T${timeStr}`);
    const now = new Date();

    // Regla 1: No fechas pasadas
    if (selectedDate < now) {
        alert('Error: No puedes viajar al pasado. Elige una fecha futura.');
        return false;
    }

    // Regla 2: Horario laboral (08:00 a 18:00)
    const hour = parseInt(timeStr.split(':')[0]);
    if (hour < 8 || hour >= 18) {
        alert('Error: El horario de atención es de 8:00 AM a 6:00 PM.');
        return false;
    }

    // Regla 3: No fines de semana (Opcional, domingo=0, sábado=6)
    const day = selectedDate.getDay();
    if (day === 0 || day === 6) {
        alert('Error: Solo atendemos de Lunes a Viernes.');
        return false;
    }

    return true;
}

function loadClientReservations() {
    const user = getSession();
    const allReservations = getReservations();
    
    // FILTRO IMPORTANTE: Solo mostrar las reservas de ESTE usuario
    const myReservations = allReservations.filter(r => r.userId === user.id);
    
    const tbody = document.getElementById('clientHistoryBody');
    const msg = document.getElementById('noReservationsMsg');
    
    tbody.innerHTML = '';

    if (myReservations.length === 0) {
        msg.classList.remove('d-none');
        return;
    }
    
    msg.classList.add('d-none');

    // Ordenar por fecha más reciente primero
    myReservations.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    myReservations.forEach(res => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><small class="text-muted">#${res.id}</small></td>
            <td>${res.service}</td>
            <td>${res.date}</td>
            <td><span class="badge ${getStatusBadge(res.status)}">${res.status}</span></td>
            <td>
                ${res.status === 'pending' ? 
                    `<button class="btn btn-sm btn-outline-danger" onclick="cancelMyReservation(${res.id})">Cancelar</button>` : 
                    '-'}
            </td>
        `;
        tbody.appendChild(tr);
    });
}

// Necesitamos duplicar getStatusBadge o hacerla global en storage.js.
// Por ahora la defino aquí rápido para que funcione:
function getStatusBadge(status) {
    const map = {
        'pending': 'bg-warning text-dark',
        'confirmed': 'bg-success',
        'cancelled': 'bg-danger',
        'completed': 'bg-secondary'
    };
    return map[status] || 'bg-secondary';
}

function cancelMyReservation(id) {
    if(!confirm('¿Deseas cancelar esta reserva?')) return;

    const allReservations = getReservations();
    const index = allReservations.findIndex(r => r.id === id);
    
    if (index !== -1) {
        // En lugar de borrar, cambiamos estado a 'cancelled' (Mejor práctica)
        allReservations[index].status = 'cancelled';
        saveReservationsList(allReservations);
        loadClientReservations();
    }
}