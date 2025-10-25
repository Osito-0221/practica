// ======== SCRIPT PRINCIPAL ========
// Este archivo controla el comportamiento de los formularios de login y registro

document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');

  // Evento para el formulario de LOGIN
  if (loginForm) {
    loginForm.addEventListener('submit', e => {
      e.preventDefault();
      alert('Inicio de sesión exitoso (simulado)');
    });
  }

  // Evento para el formulario de REGISTRO
  if (registerForm) {
    registerForm.addEventListener('submit', e => {
      e.preventDefault();
      alert('Registro completado (simulado)');
    });
  }
});
