const urlPagina = new URL(window.location.href);
urlPagina.hash = "";
urlPagina.search = "";

if (urlPagina.pathname.endsWith("/index.html")) {
  urlPagina.pathname = urlPagina.pathname.replace(/index\.html$/, "");
}

window.disqus_config = function () {
  this.page.url = urlPagina.href;
};

if (
  window.location.protocol === "https:" &&
  document.getElementById("disqus_thread")
) {
  const scriptDisqus = document.createElement("script");
  scriptDisqus.src = "https://guia-de-tenis-de-diego-gallardo.disqus.com/embed.js";
  scriptDisqus.async = true;
  scriptDisqus.setAttribute("data-timestamp", String(Date.now()));
  document.body.appendChild(scriptDisqus);
}