function toggleTexto(element) {
    const reseñaCorta = element.closest('section').querySelector('.reseña-corta');
    const reseñaCompleta = element.closest('section').querySelector('.reseña-completa');

    reseñaCorta.classList.toggle('d-none');
    reseñaCompleta.classList.toggle('d-none');
  }

  function actualizarVisibilidadOverlay() {
    const overlays = document.querySelectorAll('.carrusel-overlay');

    overlays.forEach(overlay => {
      if (window.innerWidth <= 798) {
        overlay.style.display = 'none';
      } else {
        overlay.style.display = 'block';
      }
    });
  }

window.addEventListener('load', actualizarVisibilidadOverlay);
window.addEventListener('resize', actualizarVisibilidadOverlay);