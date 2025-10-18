  document.getElementById('formulario-contacto').addEventListener('submit', function(e) {
    e.preventDefault();

    const nombre = document.getElementById('nombre').value.trim();
    const correo = document.getElementById('correo').value.trim();
    const mensaje = document.getElementById('mensaje').value.trim();

    if (nombre && correo && mensaje) {
      alert("✅ Mensaje recibido. Nuestro personal le responderá lo más pronto posible.");
      this.reset();
    } else {
      alert("❌ Por favor completa todos los campos antes de enviar.");
    }
  });