document.getElementById('registerForm').addEventListener('submit', (e) => {
    e.preventDefault();

    // 1. Obtener valores
    const nameInput = document.getElementById('regName');
    const phoneInput = document.getElementById('regPhone');
    const emailInput = document.getElementById('regEmail');
    const passInput = document.getElementById('regPass');

    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    const email = emailInput.value.trim();
    const password = passInput.value.trim();

    // 2. Reiniciar estados de error (Visual)
    resetValidation([nameInput, phoneInput, emailInput, passInput]);

    let isValid = true;

    // --- VALIDACIONES ---

    // Nombre: Mínimo 3 caracteres
    if (name.length < 10) {
        showError(nameInput);
        isValid = false;
    }

    // Teléfono: Solo números, 10 dígitos (Regex)
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(phone)) {
        showError(phoneInput);
        isValid = false;
    }

    // Email: Formato estándar (Regex complejo)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showError(emailInput);
        isValid = false;
    }

    // Contraseña: Mínimo 6 caracteres
    if (password.length < 6) {
        showError(passInput);
        isValid = false;
    }

    // Si hay algún error, detenemos aquí
    if (!isValid) return;

    // 3. Verificar si el usuario ya existe en localStorage
    const users = getUsers(); // Función de storage.js
    if (users.find(u => u.email === email)) {
        alert('❌ Error: Este correo ya está registrado.');
        emailInput.classList.add('is-invalid');
        return;
    }

    // 4. Crear y Guardar Usuario
    const newUser = {
        id: Date.now(),
        name: name,
        phone: phone, // Guardamos el nuevo dato
        email: email,
        password: password,
        role: 'client'
    };

    users.push(newUser);
    localStorage.setItem('users_db', JSON.stringify(users));

    alert('✅ ¡Registro exitoso! Bienvenido al sistema.');
    window.location.href = 'index.html';
});

// Funciones auxiliares para manipular el DOM (Bootstrap classes)
function showError(inputElement) {
    inputElement.classList.add('is-invalid');
    inputElement.classList.remove('is-valid');
}

function resetValidation(inputs) {
    inputs.forEach(input => {
        input.classList.remove('is-invalid');
        input.classList.add('is-valid'); // Feedback positivo opcional
    });
}