/**
 * Carga el navbar dinámicamente y ajusta las rutas según la ubicación de la vista.
 * @param {string} rutaNavbar - Ruta hacia el archivo navbar.html (ej. 'navbar.html' o '../navbar.html')
 * @param {string} rutaRaiz - Prefijo para ajustar enlaces (ej. './' si estás en la raíz, o '../' si estás en una subcarpeta)
 */
function cargarNavbar(rutaNavbar, rutaRaiz = '../') {
  const contenedor = document.getElementById('navbar-placeholder');
  if (!contenedor) return;

  fetch(rutaNavbar)
    .then(response => {
      if (!response.ok) throw new Error(`No se pudo cargar el navbar: ${response.status}`);
      return response.text();
    })
    .then(html => {
      // Si la vista está en la raíz (rutaRaiz === './'), reemplazamos '../' por './'
      if (rutaRaiz !== '../') {
        html = html.replace(/\.\.\//g, rutaRaiz);
      }

      contenedor.innerHTML = html;

      // IMPORTANTE: Si tu plantilla (ej. Bootstrap / Vesperr / BizPage) genera el menú móvil 
      // clonando ".nav-menu" al cargar la página, despachamos un evento para avisar que ya existe.
      document.dispatchEvent(new Event('navbarCargado'));
    })
    .catch(error => console.error('Error cargando el navbar:', error));
}