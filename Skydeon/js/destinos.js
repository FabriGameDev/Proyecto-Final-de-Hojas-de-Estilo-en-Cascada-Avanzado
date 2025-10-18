const botones = document.querySelectorAll(".boton-filtro");
const destinos = document.querySelectorAll(".destino");

botones.forEach(boton => {
  boton.addEventListener("click", () => {
    botones.forEach(b => b.classList.remove("activo"));
    boton.classList.add("activo");
    
    const paisSeleccionado = boton.getAttribute("data-pais");

    destinos.forEach(destino => {
      destino.style.display = paisSeleccionado === "todos" || destino.classList.contains(paisSeleccionado)
      ? ""
      : "none";
    });
  });
});



