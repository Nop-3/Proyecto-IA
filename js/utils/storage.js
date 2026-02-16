// js/utils/storage.js

const USERS_KEY = 'users_db';
const RESERVATIONS_KEY = 'reservations_db';
const SESSION_KEY = 'current_session';

/**
 * Inicializa los datos si no existen (Seed Data)
 */
function initData() {
    if (!localStorage.getItem(USERS_KEY)) {
        const initialUsers = [
            { id: 1, name: "Admin Principal", email: "admin@empresa.com", password: "123", role: "admin" },
            { id: 2, name: "Operador Juan", email: "operador@empresa.com", password: "123", role: "operator" },
            { id: 3, name: "Cliente María", email: "cliente@mail.com", password: "123", role: "client" }
        ];
        localStorage.setItem(USERS_KEY, JSON.stringify(initialUsers));
        console.log('Base de datos de usuarios inicializada.');
    }

    if (!localStorage.getItem(RESERVATIONS_KEY)) {
        localStorage.setItem(RESERVATIONS_KEY, JSON.stringify([]));
        console.log('Base de datos de reservas inicializada.');
    }
}

/**
 * Obtiene todos los usuarios
 */
function getUsers() {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
}

/**
 * Busca un usuario por email y contraseña (Simulación de Backend)
 */
function authenticateUser(email, password) {
    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
        // Retornamos el usuario SIN la contraseña por seguridad (buena práctica)
        const { password, ...userWithoutPassword } = user;
        return userWithoutPassword;
    }
    return null;
}

/**
 * Guarda la sesión actual
 */
function saveSession(user) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(user));
}

/**
 * Obtiene la sesión actual
 */
function getSession() {
    return JSON.parse(localStorage.getItem(SESSION_KEY));
}

/**
 * Cierra la sesión
 */
function clearSession() {
    localStorage.removeItem(SESSION_KEY);
}

// Ejecutamos la inicialización al cargar este script
initData();

// ... (código anterior de initData, getUsers, etc.)

// === NUEVAS FUNCIONES PARA RESERVAS ===

/**
 * Obtener todas las reservas
 */
function getReservations() {
    return JSON.parse(localStorage.getItem(RESERVATIONS_KEY)) || [];
}

/**
 * Guardar/Actualizar la lista completa de reservas
 */
function saveReservationsList(reservations) {
    localStorage.setItem(RESERVATIONS_KEY, JSON.stringify(reservations));
}

/**
 * Crear una reserva de prueba (para que el Admin tenga algo que ver)
 * Ejecuta esto en la consola una vez si quieres datos dummy o espera a la fase de cliente.
 */
function seedDummyReservations() {
    const dummies = [
        { id: 1708123, userId: 3, clientName: "Cliente María", service: "Mantenimiento", date: "2023-12-01", status: "pending" },
        { id: 1708124, userId: 3, clientName: "Cliente María", service: "Instalación", date: "2023-12-05", status: "confirmed" }
    ];
    saveReservationsList(dummies);
    console.log("Reservas de prueba creadas");
}

// Exportar funciones si usáramos módulos (pero aquí es global)