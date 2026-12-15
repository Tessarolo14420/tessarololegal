/* Aviso de cookies y Google Analytics: GA solo se carga si el visitante acepta. */
(function () {
  var GA_ID = 'G-H2PXR5XSNG';
  if (!GA_ID || GA_ID.indexOf('__') === 0) return;
  var KEY = 'tl_cookies';
  var en = (document.documentElement.lang || '').indexOf('en') === 0;
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function cargarGA() {
    if (window.__ga) return; window.__ga = 1;
    var s = document.createElement('script'); s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID; document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date()); gtag('config', GA_ID, { anonymize_ip: true });
    document.addEventListener('click', function (e) { // clics en botones clave
      var a = e.target.closest && e.target.closest('a,button'); if (!a) return;
      var t = (a.textContent || '').trim().slice(0, 60);
      if (/Suscribirme|Agendar|Cotizar|Pedir cotizaci|Enviar|Subscribe|Book|Quote|Send|WhatsApp/i.test(t)) gtag('event', 'clic_boton', { texto: t, pagina: location.pathname });
    });
  }
  var v = get();
  if (v === 'si') { cargarGA(); return; }
  if (v === 'no') return;
  var priv = (location.pathname.indexOf('/en/') === 0 ? '../' : '') + 'privacidad.html#cookies';
  var b = document.createElement('div');
  b.setAttribute('role', 'dialog');
  b.style.cssText = 'position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:560px;margin:0 auto;background:#0F1B2D;color:#fff;border:1px solid #2A3A52;border-radius:12px;padding:18px 20px;font:15px/1.5 Inter,system-ui,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.25);display:flex;flex-direction:column;gap:12px';
  b.innerHTML = '<span>' + (en
    ? 'We use Google Analytics cookies to understand how visitors use this site. <a style="color:#D9B26A" href="' + priv + '">Learn more</a>.'
    : 'Usamos cookies de Google Analytics para saber cómo se usa esta página. <a style="color:#D9B26A" href="' + priv + '">Más información</a>.') + '</span>' +
    '<div style="display:flex;gap:10px;flex-wrap:wrap"><button type="button" data-c="si" style="border:0;border-radius:6px;background:#D9B26A;color:#0F1B2D;font-weight:600;padding:10px 18px;font-size:15px;cursor:pointer">' +
    (en ? 'Accept' : 'Aceptar') + '</button><button type="button" data-c="no" style="border:1px solid #5A6678;border-radius:6px;background:transparent;color:#fff;padding:10px 18px;font-size:15px;cursor:pointer">' +
    (en ? 'Reject' : 'Rechazar') + '</button></div>';
  b.addEventListener('click', function (e) {
    var c = e.target.getAttribute && e.target.getAttribute('data-c'); if (!c) return;
    set(c); b.remove(); if (c === 'si') cargarGA();
  });
  document.body.appendChild(b);
})();
