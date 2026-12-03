/* Carrousel autonome de la grande photo d'accueil — MEUBLE LA GRÂCE */
(() => {
  const images = ["matelas-complast-lot.jpeg", "matelas-complast-premium.jpg", "matelas-complast-tailles.jpeg", "matelas-kin-mousse-2.png", "matelas-kin-mousse-3.png", "matelas-kin-mousse-ambiance.jpeg", "matelas-kin-mousse-hero.jpeg", "matelas-kin-mousse-principal.jpeg", "matelas-orthopedique-ressort.jpeg", "lit-coffre-gris.jpeg", "lit-coffre-ouverture-client.jpeg", "lit-coffre-rangement.jpeg", "lit-coffre-tiroirs-client.jpeg", "lit-double-tete-grise.jpeg", "lit-metal-bois.jpeg", "lit-metalique-classique-bois.jpeg", "lit-metalique-photo-reelle.jpeg", "lit-superpose-classique-client.jpeg", "lit-superpose-classique.jpeg", "lit-superpose-design-client.jpeg", "lit-superpose-design.jpeg", "abat-jour-01.jpeg", "abat-jour-02.jpeg", "abat-jour-03.jpeg", "coiffeuse-01.jpeg", "coiffeuse-02.jpeg", "coiffeuse-grand-modele.jpeg", "coiffeuse-petit-modele.jpeg", "ensemble-repas-brun-01.jpeg", "ensemble-repas-brun-02.jpeg", "ensemble-repas-dore.jpeg", "ensemble-repas-noir.jpeg", "ensemble-tv-beige.jpeg", "ensemble-tv-mural.jpeg", "ensemble-tv-noir-01.jpeg", "ensemble-tv-noir-02.jpeg", "four-electrique-blanc.jpeg", "four-electrique-marron.jpeg", "garde-robe-feuilles.jpeg", "garde-robe-geometrique.jpeg", "garde-robe-interieur.jpeg", "garde-robe-marbre.jpeg", "salle-a-manger-beige.jpeg", "salon-01.jpeg", "salon-02.jpeg", "salon-03.jpeg", "salon-04.jpeg", "salon-amenage-bois.jpeg", "salon-amenage-noir.jpeg", "table-a-manger-classique.jpeg", "table-a-manger-noir-or.jpeg", "table-buffet-18m-beige.jpeg", "table-buffet-18m-noire.jpeg", "table-salon-01.jpeg", "table-salon-02.jpeg", "table-salon-03.jpeg", "vitrine-blanc-dore.jpeg", "vitrine-blanc-noir.jpeg", "vitrine-blanche.jpeg", "vitrine-brune.jpeg", "vitrine-verre-blanche.jpeg"];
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
