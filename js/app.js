// js/app.js

document.addEventListener('DOMContentLoaded', () => {
    
    // Verificar si ya hay sesión activa y redirigir
    const session = getSession(); // Función de storage.js
    if (session) {
        redirectToDashboard(session.role);
    }

    const loginForm = document.getElementById('loginForm');
    const errorMsg = document.getElementById('errorMsg');

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            // Usamos la función de nuestro "backend simulado"
            const user = authenticateUser(email, password);

            if (user) {
                saveSession(user);
                redirectToDashboard(user.role);
            } else {
                errorMsg.textContent = "Credenciales inválidas. Intenta de nuevo.";
                errorMsg.classList.remove('d-none');
            }
        });
    }
});

function redirectToDashboard(role) {
    switch (role) {
        case 'admin':
            window.location.href = 'pages/admin-dashboard.html';
            break;
        case 'operator':
            window.location.href = 'pages/operator-dashboard.html';
            break;
        case 'client':
            window.location.href = 'pages/client-dashboard.html';
            break;
        default:
            console.error('Rol desconocido');
    }
}