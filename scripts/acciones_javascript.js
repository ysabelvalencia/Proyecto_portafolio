// Mensaje básico en la consola
console.log("Bienvenido al portafolio de Ysabel Valencia");

// Mensaje adicional para practicar
console.log("La página se ha cargado correctamente.");

// Esperar a que el DOM esté listo para ejecutar código
document.addEventListener("DOMContentLoaded", function () {
  console.log("El DOM está listo. Puedes empezar a interactuar con la página.");

  // Ejemplo: mostrar un pequeño mensaje emergente al usuario
  alert("¡Hola! Gracias por visitar mi portafolio 😊");

  // Ejemplo: cambiar el texto del footer desde JavaScript
  const footer = document.querySelector("footer p");
  if (footer) {
    footer.textContent = "© 2025 - Portafolio creado para practicar HTML, CSS y JavaScript";
  }
});
