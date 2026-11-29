// google.html es la ventanita a la que vuelve Google (027): trae el ID token en la dirección (#id_token=…). Se lo pasa
// a la pestaña que lo pidió por un BroadcastChannel de este mismo sitio, borra la dirección y se cierra. La pestaña
// revisa que `state` sea el que mandó. Es un archivo aparte porque la CSP no deja scripts dentro del HTML.
(function () {
  var h = new URLSearchParams(location.hash.slice(1));
  var estado = h.get('state');
  if (!estado || !(h.has('id_token') || h.has('error'))) return;
  history.replaceState(null, '', location.pathname + location.search);
  try {
    var canal = new BroadcastChannel('comunidad:google');
    canal.postMessage({ estado: estado, token: h.get('id_token') || '', error: h.get('error') || '' });
    canal.close();
  } catch (e) {
    // Sin BroadcastChannel, la pestaña que lo pidió sigue esperando y ofrece cancelar.
  }
  window.close();
})();
