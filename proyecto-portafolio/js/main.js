/**
 * ============================================================================
 * ARCHIVO: js/main.js
 * RESPONSABILIDAD: Lógica global de interfaz compartida en las 5 páginas.
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. GESTIÓN DEL MENÚ MÓVIL (HAMBURGUESA)
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      // Alterna la clase 'open' para mostrar u ocultar el menú
      navMenu.classList.toggle('open');
      const isExpanded = navMenu.classList.contains('open');
      menuToggle.setAttribute('aria-expanded', isExpanded);
    });

    // Cierra el menú al hacer clic en cualquier enlace de navegación
    const navLinks = navMenu.querySelectorAll('.nav-link');
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. DETECCIÓN AUTOMÁTICA DEL ENLACE ACTIVO
  // Obtiene el nombre del archivo actual desde la URL (ej: "projects.html" o "" para la raíz)
  const currentPath = window.location.pathname;
  let currentFile = currentPath.substring(currentPath.lastIndexOf('/') + 1);

  // Si la ruta termina en "/" o está vacía, se considera "index.html"
  if (!currentFile || currentFile === '') {
    currentFile = 'index.html';
  }

  const allNavLinks = document.querySelectorAll('.nav-link');
  allNavLinks.forEach((link) => {
    const linkHref = link.getAttribute('href');
    // Si el atributo href coincide con el archivo actual, añadimos la clase active
    if (linkHref === currentFile) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // 3. ACTUALIZACIÓN DINÁMICA DEL AÑO EN EL FOOTER
  const yearElement = document.getElementById('current-year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
});
