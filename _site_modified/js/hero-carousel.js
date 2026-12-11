/* Carrousel autonome de la grande photo d'accueil — MEUBLE LA GRÂCE */
(() => {
  const images = ["matelas-complast-lot.webp", "matelas-complast-premium.webp", "matelas-complast-tailles.webp", "matelas-kin-mousse-2.webp", "matelas-kin-mousse-3.webp", "matelas-kin-mousse-ambiance.webp", "matelas-kin-mousse-hero.webp", "matelas-kin-mousse-principal.webp", "matelas-orthopedique-ressort.webp", "lit-coffre-gris.webp", "lit-coffre-ouverture-client.webp", "lit-coffre-rangement.webp", "lit-coffre-tiroirs-client.webp", "lit-double-tete-grise.webp", "lit-metal-bois.webp", "lit-metalique-classique-bois.webp", "lit-metalique-photo-reelle.webp", "lit-superpose-classique-client.webp", "lit-superpose-classique.webp", "lit-superpose-design-client.webp", "lit-superpose-design.webp", "abat-jour-01.webp", "abat-jour-02.webp", "abat-jour-03.webp", "coiffeuse-01.webp", "coiffeuse-02.webp", "coiffeuse-grand-modele.webp", "coiffeuse-petit-modele.webp", "ensemble-repas-brun-01.webp", "ensemble-repas-brun-02.webp", "ensemble-repas-dore.webp", "ensemble-repas-noir.webp", "ensemble-tv-beige.webp", "ensemble-tv-mural.webp", "ensemble-tv-noir-01.webp", "ensemble-tv-noir-02.webp", "four-electrique-blanc.webp", "four-electrique-marron.webp", "garde-robe-feuilles.webp", "garde-robe-geometrique.webp", "garde-robe-interieur.webp", "garde-robe-marbre.webp", "salle-a-manger-beige.webp", "salon-01.webp", "salon-02.webp", "salon-03.webp", "salon-04.webp", "salon-amenage-bois.webp", "salon-amenage-noir.webp", "table-a-manger-classique.webp", "table-a-manger-noir-or.webp", "table-buffet-18m-beige.webp", "table-buffet-18m-noire.webp", "table-salon-01.webp", "table-salon-02.webp", "table-salon-03.webp", "vitrine-blanc-dore.webp", "vitrine-blanc-noir.webp", "vitrine-blanche.webp", "vitrine-brune.webp", "vitrine-verre-blanche.webp"];
  const imageEl = document.getElementById('heroProductImage');
  if (!imageEl || !images.length) return;
  const indexEl = document.getElementById('heroProductIndex');
  const nameEl = document.getElementById('heroProductName');
  const priceEl = document.getElementById('heroProductPrice');
  const prev = document.getElementById('heroPrev');
  const next = document.getElementById('heroNext');
  let index = 0;
  let timer = null;
  const title = filename => filename.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').replace(/\b\w/g, c => c.toLocaleUpperCase('fr'));
  function show(n) {
    index = (n + images.length) % images.length;
    const filename = images[index];
    const src = 'assets/images/' + filename;
    // Changement direct de la grande image, sans pause liée au survol.
    imageEl.src = src;
    imageEl.alt = title(filename);
    if (indexEl) indexEl.textContent = String(index + 1).padStart(2, '0') + ' / ' + String(images.length).padStart(2, '0') + ' PHOTOS';
    if (nameEl) nameEl.textContent = title(filename);
    if (priceEl) priceEl.textContent = 'MEUBLE LA GRÂCE';
  }
  function start() {
    if (timer !== null) window.clearInterval(timer);
    show(index);
    timer = window.setInterval(() => show(index + 1), 2000);
  }
  if (prev) prev.addEventListener('click', () => show(index - 1));
  if (next) next.addEventListener('click', () => show(index + 1));
  // Ne jamais suspendre le défilement au survol, au focus ou au changement d'onglet.
  start();
  document.addEventListener('visibilitychange', () => { if (!document.hidden && timer === null) start(); });
})();
