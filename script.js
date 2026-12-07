// la boticaria 1.2.0: página de descarga.
// Las direcciones de descarga están en index.html (atributo href de cada botón, con data-descarga).
// Este archivo solo oculta las capturas que todavía no existen, para que no queden huecos.
(function () {
  function ocultarCaptura(li) {
    li.hidden = true;
    var galeria = document.getElementById('galeria');
    var seccion = galeria && galeria.closest('section');
    if (!seccion) return;
    var quedan = galeria.querySelectorAll('.captura:not([hidden])');
    if (quedan.length === 0) seccion.hidden = true;
    var enlace = document.querySelector('a[href="#capturas"]');
    if (enlace && enlace.parentElement) enlace.parentElement.hidden = quedan.length === 0;
  }

  var capturas = document.querySelectorAll('.captura');
  capturas.forEach(function (li) {
    var img = li.querySelector('img');
    if (!img) return;
    img.addEventListener('error', function () { ocultarCaptura(li); });
    // Si la imagen ya falló antes de que corriera este script:
    if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) ocultarCaptura(li);
  });
})();
