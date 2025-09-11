document.addEventListener('DOMContentLoaded', () => {
    const loginSection = document.getElementById('login-section');
    const contentSection = document.getElementById('content-section');
    const form = document.getElementById('registration-form');

    // Arrays y función para la página de contenido
    const datos = [
        "El gol más rápido en un Mundial lo marcó Hakan Şükür en 2002 a los 11 segundos.",
        "Brasil es la única selección que ha jugado todos los Mundiales.",
        "Cristiano Ronaldo y Messi han marcado más de 800 goles en su carrera.",
        "El Estadio Azteca fue el primero en albergar dos finales de la Copa del Mundo.",
        "Pelé es el único jugador en ganar 3 Copas del Mundo."
    ];

    window.mostrarDato = function() {
        const randomIndex = Math.floor(Math.random() * datos.length);
        document.getElementById("dato").innerText = datos[randomIndex];
    };

    // Lógica de validación del formulario
    form.addEventListener('submit', (event) => {
        event.preventDefault(); // Previene el envío por defecto del formulario

        let isValid = true;
        const username = document.getElementById('username');
        const email = document.getElementById('email');
        const password = document.getElementById('password');

        // Limpiar errores previos
        document.querySelectorAll('.error-message').forEach(el => el.textContent = '');

        // Validación de nombre de usuario
        if (username.value.trim() === '') {
            isValid = false;
            document.getElementById('username-error').textContent = 'El nombre de usuario no puede estar vacío.';
        }

        // Validación de correo electrónico
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.value)) {
            isValid = false;
            document.getElementById('email-error').textContent = 'Por favor, introduce un correo electrónico válido.';
        }

        // Validación de contraseña
        if (password.value.length < 8) {
            isValid = false;
            document.getElementById('password-error').textContent = 'La contraseña debe tener al menos 8 caracteres.';
        }

        // Si es válido, ocultar el formulario y mostrar el contenido
        if (isValid) {
            loginSection.style.display = 'none';
            contentSection.style.display = 'block';
        }
    });
});
