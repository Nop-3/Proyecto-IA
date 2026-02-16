// js/utils/auth.js

// Verificar si hay sesión al cargar la página
const user = JSON.parse(localStorage.getItem('current_session'));

if (!user) {
    // Si no hay usuario, mandar al login
    window.location.href = '../index.html';
} else {
    // Verificación de ROL (Seguridad básica frontend)
    const path = window.location.pathname;
    
    // Si estamos en dashboard de admin y el usuario NO es admin
    if (path.includes('admin-dashboard') && user.role !== 'admin') {
        alert('Acceso denegado: Se requieren permisos de Administrador.');
        window.location.href = '../index.html';
    }
    
    // Si estamos en dashboard de operador y el usuario NO es operador (ni admin)
    if (path.includes('operator-dashboard') && user.role !== 'operator' && user.role !== 'admin') {
        alert('Acceso denegado.');
        window.location.href = '../index.html';
    }
}

function logout() {
    localStorage.removeItem('current_session');
    window.location.href = '../index.html';
}