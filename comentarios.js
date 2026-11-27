const foro = document.getElementById("disqus_thread");

if (foro && window.location.protocol === "https:") {
  const pagina = window.location.pathname.split("/").pop() || "index.html";

  window.disqus_config = function () {
    this.page.identifier = pagina;
    this.page.url = "https://diegogallardovasquez.github.io/tenis-web/" + pagina;
    this.language = "es";
  };

  const scriptDisqus = document.createElement("script");
  scriptDisqus.src = "https://guia-de-tenis-de-diego-gallardo.disqus.com/embed.js";
  scriptDisqus.setAttribute("data-timestamp", String(Date.now()));
  document.body.appendChild(scriptDisqus);
} else if (foro) {
  foro.textContent = "Los comentarios se muestran en la versión publicada en GitHub Pages.";
}