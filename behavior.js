const botonFoto = document.getElementById("boton-foto");

if (botonFoto) {
  botonFoto.addEventListener("click", function () {
    const estabaAmpliada = botonFoto.getAttribute("aria-expanded") === "true";

    botonFoto.setAttribute("aria-expanded", String(!estabaAmpliada));
    botonFoto.setAttribute(
      "aria-label",
      estabaAmpliada ? "Ampliar la foto" : "Reducir la foto"
    );
  });
}