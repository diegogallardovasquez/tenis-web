const botonFoto = document.getElementById("boton-foto");
const foto = document.getElementById("smart_thumbnail");

if (botonFoto && foto) {
  botonFoto.addEventListener("click", function () {
    const esPequena = foto.classList.toggle("small");

    botonFoto.setAttribute("aria-expanded", String(!esPequena));
    botonFoto.setAttribute(
      "aria-label",
      esPequena ? "Ampliar foto de Rafael Nadal" : "Reducir foto de Rafael Nadal"
    );
  });
}