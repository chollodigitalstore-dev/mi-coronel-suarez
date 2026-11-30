const hero = document.querySelector('main > .hero');
if (hero && !document.querySelector('#natyBanner')) {
  const style = document.createElement('style');
  style.textContent = `
    #natyBanner{order:2;position:relative;margin:24px clamp(16px,4vw,64px);overflow:hidden;border-radius:20px;background:#102c3b;color:white}
    #natyBanner .naty-photo{display:block;width:100%;height:auto}
    #natyBanner .naty-copy{display:none}
    #natyBanner .naty-actions a{position:absolute;top:78.5%;height:14%;border-radius:16px;color:transparent}
    #natyBanner .naty-call{left:3.6%;width:17.5%}
    #natyBanner .naty-map{left:22.5%;width:18.6%}
    #natyBanner .naty-actions a:hover{box-shadow:inset 0 0 0 3px #fff}
    #natyBanner .naty-actions a:focus-visible{outline:3px solid #fff;outline-offset:3px}
    body.listing-route-page #natyBanner{display:none}
    @media(max-width:760px){
      #natyBanner{margin:16px;border-radius:16px}
      #natyBanner .naty-photo{height:250px;object-fit:cover;object-position:right top}
      #natyBanner .naty-copy{display:block;padding:20px 20px 0}
      #natyBanner small{color:#b9dcea;font-size:10px;letter-spacing:1px}
      #natyBanner h2{font-size:30px;color:white;margin:10px 0 4px}
      #natyBanner p{color:#e0ecf2;font-size:15px;margin:8px 0}
      #natyBanner .naty-actions{display:flex;gap:10px;padding:16px 20px 20px}
      #natyBanner .naty-actions a{position:static;display:flex;align-items:center;justify-content:center;min-height:48px;height:auto;width:auto;flex:1;padding:10px 8px;color:#102c3b;background:#96d8f4;text-decoration:none;font-size:14px;font-weight:700;border:1px solid #96d8f4;border-radius:12px}
      #natyBanner .naty-actions .naty-map{color:#e0ecf2;background:transparent}
    }`;
  document.head.append(style);
  const section = document.createElement('section');
  section.id = 'natyBanner';
  section.setAttribute('aria-label', 'Publicidad: gabinete de masajes Naty Walter');
  section.innerHTML = `
    <img class="naty-photo" src="/assets/ads/naty-walter.png" width="2060" height="763" loading="lazy" alt="Gabinete de masajes Naty Walter. Un momento para vos. Brandsen 393, Coronel Suárez. Teléfono 2923 48-5124. Imagen ilustrativa.">
    <div class="naty-copy"><small>ESPACIO PUBLICITARIO · IMAGEN ILUSTRATIVA</small><h2>Naty Walter</h2><p>Gabinete de masajes · Un momento para vos.</p><p>Brandsen 393 · Coronel Suárez</p><p>2923 48-5124</p></div>
    <div class="naty-actions"><a class="naty-call" href="tel:+542923485124" aria-label="Llamar a Naty Walter al 2923 48-5124">Llamar</a><a class="naty-map" href="https://www.google.com/maps/search/?api=1&query=Brandsen%20393%2C%20Coronel%20Su%C3%A1rez%2C%20Buenos%20Aires" target="_blank" rel="noopener noreferrer" aria-label="Cómo llegar a Brandsen 393, Coronel Suárez; abre el mapa">Cómo llegar</a></div>`;
  hero.after(section);
}
