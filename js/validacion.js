/**
 * Función para validar el formulario antes de enviarlo.
 * @returns {boolean} Retorna true si la validación es exitosa, false en caso contrario.
 */
function validarFormulario() {
    // Obtener los valores de los campos
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const mensajeError = document.getElementById('mensaje-error');
    
    // Resetear el mensaje de error
    mensajeError.textContent = '';

    // --- Validación de Correo Electrónico ---
    if (email === "") {
        mensajeError.textContent = "El correo electrónico es obligatorio.";
        return false;
    }
    
    // Validación básica de formato de email (regex simple)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        mensajeError.textContent = "Por favor, introduce un correo electrónico válido.";
        return false;
    }

    // --- Validación de Contraseña ---
    if (password === "") {
        mensajeError.textContent = "La contraseña es obligatoria.";
        return false;
    }

    // Validación de longitud mínima para la contraseña
    const MIN_LENGTH = 6;
    if (password.length < MIN_LENGTH) {
        mensajeError.textContent = `La contraseña debe tener al menos ${MIN_LENGTH} caracteres.`;
        return false;
    }

    // Si todas las validaciones pasan
    // NOTA: Aquí es donde normalmente se enviaría el formulario a un servidor (mediante fetch o AJAX)
    // Para este ejemplo, simplemente mostraremos un mensaje de éxito.
    
    alert(`Intentando iniciar sesión con: \nCorreo: ${email}`);
    
    // Retornar false para EVITAR el envío real del formulario (recarga de página) 
    // en este entorno de ejemplo estático. 
    // En un entorno real, si usas AJAX/Fetch, también podrías retornar false aquí 
    // después de ejecutar la lógica de envío.
    return false; 
}