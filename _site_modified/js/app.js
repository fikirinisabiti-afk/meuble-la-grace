'use strict';

// Configuration à personnaliser avant la mise en production.
const CONFIG = {
  // Laisser vide tant que le numéro WhatsApp officiel n'est pas renseigné.
  whatsappNumber: '243995702833', // Numéro WhatsApp professionnel : +243 995 702 833
  currency: 'USD',
  apiUrl: 'https://meuble-la-grace-backend.onrender.com'
};

// Les prix non communiqués sont volontairement affichés « Sur demande ».
// Les tarifs des lits métalliques reprennent les prix de référence déjà communiqués.
const PRODUCTS = [
{id:'kin-orthopedique',name:'Matelas orthopédique KIN MOUSSE',category:'orthopedic',categoryLabel:'Matelas orthopédique',image:'assets/images/matelas-kin-mousse-principal.webp',price:200,description:'Matelas KIN MOUSSE au tissu floral gris et beige, avec bandes bleues portant le logo KIN MOUSSE. Choisissez la dimension et l’épaisseur souhaitées.',material:'Mousse',finish:'Tissu floral gris et beige',dimensions:'190 × 90 à 190 × 180 cm',badge:'KIN MOUSSE',featured:1,options:['190 × 90 cm — 20 cm — 200 $','190 × 90 cm — 22 cm — 220 $','190 × 140 cm — 20 cm — 280 $','190 × 140 cm — 22 cm — 290 $','190 × 140 cm — 25 cm — 320 $','190 × 160 cm — 20 cm — 340 $','190 × 160 cm — 22 cm — 360 $','190 × 160 cm — 25 cm — 380 $','190 × 180 cm — 20 cm — 360 $','190 × 180 cm — 22 cm — 380 $','190 × 180 cm — 25 cm — 400 $']},
{id:'kin-ressort',name:'Matelas orthopédique en ressort',category:'spring',categoryLabel:'Matelas orthopédique en ressort',image:'assets/images/matelas-orthopedique-ressort.webp',price:370,description:'Matelas orthopédique en ressort. Les deux dimensions et épaisseurs tarifées sont présentées dans les options.',material:'Ressorts',finish:'Finition matelassée bleue',dimensions:'190 × 140 ou 190 × 180 cm',badge:'En ressort',featured:2,options:['190 × 140 cm — 25 cm — 370 $','190 × 180 cm — 25 cm — 450 $']},
{id:'complast-semi',name:'Matelas Complast semi-orthopédique',category:'semi',categoryLabel:'Complast semi-orthopédique',image:'assets/images/matelas-complast-tailles.webp',price:130,description:'Matelas Complast semi-orthopédique. Sélectionnez la taille et l’épaisseur disponibles.',material:'Mousse',finish:'Housse Complast',dimensions:'190 × 90 à 190 × 180 cm',badge:'Complast',featured:3,options:['190 × 90 cm — 20 cm — 130 $','190 × 90 cm — 22 cm — 150 $','190 × 140 cm — 20 cm — 160 $','190 × 140 cm — 22 cm — 180 $','190 × 140 cm — 25 cm — 200 $','190 × 160 cm — 20 cm — 200 $','190 × 160 cm — 22 cm — 220 $','190 × 90 cm — 25 cm — 210 $','190 × 160 cm — 25 cm — 250 $','190 × 180 cm — 20 cm — 180 $','190 × 180 cm — 22 cm — 200 $','190 × 180 cm — 25 cm — 220 $']},
{id:'lit-metal-01',name:'Lit métallique classique',category:'beds',categoryLabel:'Lits métalliques',image:'assets/images/lit-metalique-photo-reelle.webp',price:160,description:'Lit métallique classique. Choisissez la dimension et indiquez si vous souhaitez le lit seul ou avec matelas.',material:'Métal',finish:'Noir et finition bois',dimensions:'190 × 90 à 190 × 180 cm',badge:'Lit métallique',featured:4,options:['190 × 90 cm — lit seul : 160 $','190 × 90 cm — avec matelas : 250 $','190 × 140 cm — lit seul : 190 $','190 × 140 cm — avec matelas : 335 $','190 × 160 cm — lit seul : 200 $','190 × 160 cm — avec matelas : 360 $','190 × 180 cm — lit seul : 220 $','190 × 180 cm — avec matelas : 400 $']},
{id:'lit-superpose-01',name:'Lit superposé classique',category:'beds',categoryLabel:'Lits superposés',image:'assets/images/lit-superpose-classique-client.webp',price:250,description:'Lit superposé classique de dimension 190 × 90 cm. Choisissez le lit seul ou avec matelas.',material:'Métal',finish:'Noir',dimensions:'190 × 90 cm',badge:'Gain de place',featured:5,options:['190 × 90 cm — sans matelas : 250 $','190 × 90 cm — avec matelas : 380 $']},
{id:'lit-superpose-02',name:'Lit superposé design',category:'beds',categoryLabel:'Lits superposés',image:'assets/images/lit-superpose-design-client.webp',price:290,description:'Lit superposé design de dimension 190 × 140 cm. Choisissez le lit seul ou avec matelas.',material:'Métal',finish:'Noir',dimensions:'190 × 140 cm',badge:'Design',featured:6,options:['190 × 140 cm — sans matelas : 290 $','190 × 140 cm — avec matelas : 400 $']},
{id:'salon-01',name:'Salon 1 — Ensemble complet',category:'sofas',categoryLabel:'Salons',image:'assets/images/salon-01.webp',price:1350,description:'Ensemble salon présenté sur la photo. Prix communiqué pour le salon complet.',material:'Revêtement et structure à confirmer',finish:'Noir',dimensions:'Ensemble complet',badge:'Salon complet',featured:7,options:['Ensemble salon complet — 1 350 $']},
{id:'salon-02',name:'Salon 2 — Ensemble complet',category:'sofas',categoryLabel:'Salons',image:'assets/images/salon-02.webp',price:1350,description:'Ensemble salon présenté sur la photo. Prix communiqué pour le salon complet.',material:'Revêtement et structure à confirmer',finish:'Brun foncé',dimensions:'Ensemble complet',badge:'Salon complet',featured:8,options:['Ensemble salon complet — 1 350 $']},
{id:'salon-03',name:'Salon 3 — Ensemble complet',category:'sofas',categoryLabel:'Salons',image:'assets/images/salon-03.webp',price:1350,description:'Ensemble salon présenté sur la photo. Prix communiqué pour le salon complet.',material:'Revêtement et structure à confirmer',finish:'Gris clair',dimensions:'Ensemble complet',badge:'Salon complet',featured:9,options:['Ensemble salon complet — 1 350 $']},
{id:'salon-04',name:'Salon 4 — Ensemble complet',category:'sofas',categoryLabel:'Salons',image:'assets/images/salon-04.webp',price:1350,description:'Ensemble salon présenté sur la photo. Prix communiqué pour le salon complet.',material:'Revêtement et structure à confirmer',finish:'Gris',dimensions:'Ensemble complet',badge:'Salon complet',featured:10,options:['Ensemble salon complet — 1 350 $']},
{id:'buffet-18m-01',name:'Table buffet 1,8 m — Beige et doré',category:'buffet',categoryLabel:'Tables buffet 1,8 m',image:'assets/images/table-buffet-18m-beige.webp',price:850,description:'Table buffet de 1,8 m avec miroir assorti. Modèle beige et doré présenté sur la photo.',material:'À confirmer',finish:'Beige et doré',dimensions:'Longueur 1,8 m',badge:'Buffet 1,8 m',featured:11,options:['Table buffet 1,8 m — 850 $']},
{id:'buffet-18m-02',name:'Table buffet 1,8 m — Noire',category:'buffet',categoryLabel:'Tables buffet 1,8 m',image:'assets/images/table-buffet-18m-noire.webp',price:850,description:'Table buffet de 1,8 m avec miroir assorti. Modèle noir présenté sur la photo.',material:'À confirmer',finish:'Noir',dimensions:'Longueur 1,8 m',badge:'Buffet 1,8 m',featured:12,options:['Table buffet 1,8 m — 850 $']},
{id:'salon-complet-bois-2550',name:'Salon complet — Modèle bois',category:'buffet',categoryLabel:'Salons complets',image:'assets/images/salon-amenage-bois.webp',price:2550,description:'Salon complet présenté sur la photo : meuble TV, meuble de rangement, table basse et éléments assortis.',material:'Ensemble complet',finish:'Bois',dimensions:'Ensemble complet',badge:'Salon complet',featured:13,options:['Salon complet modèle bois — 2 550 $']},
{id:'salon-complet-noir-2550',name:'Salon complet — Modèle noir',category:'buffet',categoryLabel:'Salons complets',image:'assets/images/salon-amenage-noir.webp',price:2550,description:'Salon complet présenté sur la photo : meuble TV, meuble de rangement, table basse et éléments assortis.',material:'Ensemble complet',finish:'Noir',dimensions:'Ensemble complet',badge:'Salon complet',featured:14,options:['Salon complet modèle noir — 2 550 $']},
{id:'four-electrique-marron',name:'Four électrique — Marron',category:'buffet',categoryLabel:'Électroménager et coiffeuses',image:'assets/images/four-electrique-marron.webp',price:100,description:'Four électrique avec deux plaques chauffantes.',material:'À confirmer',finish:'Marron',dimensions:'À confirmer',badge:'Four électrique',featured:15,options:['Four électrique — 100 $']},
{id:'four-electrique-blanc',name:'Four électrique — Blanc',category:'buffet',categoryLabel:'Électroménager et coiffeuses',image:'assets/images/four-electrique-blanc.webp',price:100,description:'Four électrique avec deux plaques chauffantes.',material:'À confirmer',finish:'Blanc',dimensions:'À confirmer',badge:'Four électrique',featured:16,options:['Four électrique — 100 $']},
{id:'coiffeuse-petit-modele',name:'Petite coiffeuse',category:'buffet',categoryLabel:'Électroménager et coiffeuses',image:'assets/images/coiffeuse-petit-modele.webp',price:180,description:'Petite coiffeuse en bois avec miroir et tabouret.',material:'Bois',finish:'Bois brun',dimensions:'À confirmer',badge:'Petite coiffeuse',featured:17,options:['Petite coiffeuse — 180 $']},
{id:'coiffeuse-grand-modele',name:'Grande coiffeuse',category:'buffet',categoryLabel:'Électroménager et coiffeuses',image:'assets/images/coiffeuse-grand-modele.webp',price:220,description:'Grande coiffeuse en bois avec miroir et rangements.',material:'Bois',finish:'Bois brun',dimensions:'À confirmer',badge:'Grande coiffeuse',featured:18,options:['Grande coiffeuse — 220 $']},

{id:'lit-double-gris-01',name:'Lit double moderne avec tête de lit grise',category:'beds',categoryLabel:'Lits en bois',image:'assets/images/lit-double-tete-grise.webp',price:650,description:'Lit double moderne avec tête de lit rembourrée grise. Choisissez la dimension 1,50 m ou 1,80 m.',material:'Structure et revêtement à confirmer',finish:'Gris',dimensions:'190 × 150 cm ou 190 × 180 cm',badge:'Style contemporain',featured:7,options:['190 × 150 cm — 650 $','190 × 180 cm — 700 $']},
{id:'lit-coffre-01',name:'Lit coffre avec rangement',category:'beds',categoryLabel:'Lits en bois',image:'assets/images/lit-coffre-ouverture-client.webp',price:650,description:'Lit avec espace de rangement intégré sous le sommier. Choisissez la dimension 1,50 m ou 1,80 m.',material:'Structure à confirmer',finish:'Gris',dimensions:'190 × 150 cm ou 190 × 180 cm',badge:'Rangement intégré',featured:8,options:['190 × 150 cm — 650 $','190 × 180 cm — 700 $']},
{id:'lit-coffre-02',name:'Lit avec tiroirs',category:'beds',categoryLabel:'Lits en bois',image:'assets/images/lit-coffre-tiroirs-client.webp',price:650,description:'Lit avec tiroirs de rangement. Choisissez la dimension 1,50 m ou 1,80 m.',material:'Structure à confirmer',finish:'Gris',dimensions:'190 × 150 cm ou 190 × 180 cm',badge:'Pratique',featured:9,options:['190 × 150 cm — 650 $','190 × 180 cm — 700 $']},
{id:'table-01',name:'Ensemble repas marbré — Modèle brun',category:'dining',categoryLabel:'Tables & chaises',image:'assets/images/ensemble-repas-brun-01.webp',price:600,description:'Ensemble de salle à manger avec plateau effet marbre et chaises rembourrées brun et beige. Choisissez la configuration 4+1 ou 6+1.',material:'Plateau effet marbre, chaises rembourrées',finish:'Brun, beige et détails dorés',dimensions:'Configuration 4+1 ou 6+1',badge:'Ensemble repas',featured:10,options:['4+1 places — 600 $','6+1 places — 750 $']},
{id:'table-02',name:'Ensemble repas marbré — Deuxième vue',category:'dining',categoryLabel:'Tables & chaises',image:'assets/images/ensemble-repas-brun-02.webp',price:600,description:'Deuxième vue du modèle de salle à manger brun et beige avec plateau effet marbre. Choisissez la configuration 4+1 ou 6+1.',material:'Plateau effet marbre, chaises rembourrées',finish:'Brun et beige',dimensions:'Configuration 4+1 ou 6+1',badge:'Ensemble repas',featured:11,options:['4+1 places — 600 $','6+1 places — 750 $']},
{id:'table-03',name:'Ensemble repas marbré — Modèle doré',category:'dining',categoryLabel:'Tables & chaises',image:'assets/images/ensemble-repas-dore.webp',price:600,description:'Ensemble de salle à manger avec plateau effet marbre, structure et détails dorés, chaises assorties. Choisissez la configuration 4+1 ou 6+1.',material:'Plateau effet marbre, structure dorée',finish:'Blanc et doré',dimensions:'Configuration 4+1 ou 6+1',badge:'Finition dorée',featured:12,options:['4+1 places — 600 $','6+1 places — 750 $']},
{id:'table-04',name:'Ensemble repas marbré — Modèle noir',category:'dining',categoryLabel:'Tables & chaises',image:'assets/images/ensemble-repas-noir.webp',price:600,description:'Ensemble de salle à manger contemporain avec plateau effet marbre et chaises noires avec détails dorés. Choisissez la configuration 4+1 ou 6+1.',material:'Plateau effet marbre, chaises rembourrées',finish:'Noir et doré',dimensions:'Configuration 4+1 ou 6+1',badge:'Modèle contemporain',featured:13,options:['4+1 places — 600 $','6+1 places — 750 $']},
{id:'table-salon-01',name:'Table de salle à manger — Brun',category:'buffet',categoryLabel:'Tables de salle à manger',image:'assets/images/table-salon-01.webp',price:550,description:'Table de salle à manger avec six chaises, modèle brun.',material:'Plateau à confirmer',finish:'Brun',dimensions:'1,50 m × 90 cm',badge:'Table de salle à manger',featured:30,options:['Table de salle à manger — 550 $ · 1,50 m × 90 cm']},
{id:'table-salon-02',name:'Table de salle à manger — Gris',category:'buffet',categoryLabel:'Tables de salle à manger',image:'assets/images/table-salon-02.webp',price:550,description:'Table de salle à manger avec six chaises, modèle gris.',material:'Plateau à confirmer',finish:'Gris',dimensions:'1,50 m × 90 cm',badge:'Table de salle à manger',featured:31,options:['Table de salle à manger — 550 $ · 1,50 m × 90 cm']},
{id:'table-salon-03',name:'Table de salle à manger — Noir',category:'buffet',categoryLabel:'Tables de salle à manger',image:'assets/images/table-salon-03.webp',price:550,description:'Table de salle à manger avec six chaises, modèle noir.',material:'Plateau à confirmer',finish:'Noir',dimensions:'1,50 m × 90 cm',badge:'Table de salle à manger',featured:32,options:['Table de salle à manger — 550 $ · 1,50 m × 90 cm']},

{id:'abat-jour-01',name:'Abat-jour — Modèle sculpté blanc',category:'buffet',categoryLabel:'Abat-jour',image:'assets/images/abat-jour-01.webp',price:35,description:'Lampe de table avec abat-jour clair et pied décoratif sculpté.',material:'À confirmer',finish:'Blanc',dimensions:'À confirmer',badge:'Abat-jour',featured:33,options:['Abat-jour — 35 $']},
{id:'abat-jour-02',name:'Abat-jour — Modèle bleu',category:'buffet',categoryLabel:'Abat-jour',image:'assets/images/abat-jour-02.webp',price:35,description:'Lampe de table avec abat-jour clair et pied décoratif bleu.',material:'À confirmer',finish:'Bleu',dimensions:'Hauteur 33,5 cm',badge:'Abat-jour',featured:34,options:['Abat-jour — 35 $']},
{id:'abat-jour-03',name:'Abat-jour — Modèle marbré',category:'buffet',categoryLabel:'Abat-jour',image:'assets/images/abat-jour-03.webp',price:35,description:'Lampe de table avec abat-jour blanc et pied effet marbre.',material:'À confirmer',finish:'Effet marbre',dimensions:'Hauteur 41,5 cm',badge:'Abat-jour',featured:35,options:['Abat-jour — 35 $']},
{id:'vitrine-01',name:'Vitrine — Modèle brun',category:'storage',categoryLabel:'Vitrines',image:'assets/images/vitrine-brune.webp',price:350,description:'Vitrine en verre avec structure brun foncé.',material:'Verre et bois',finish:'Brun',dimensions:'Vitrine',badge:'Vitrine',featured:1,options:['Vitrine — 350 $']},
{id:'vitrine-02',name:'Vitrine — Modèle blanc',category:'storage',categoryLabel:'Vitrines',image:'assets/images/vitrine-blanche.webp',price:350,description:'Vitrine en verre avec structure blanche.',material:'Verre et structure blanche',finish:'Blanc',dimensions:'Vitrine',badge:'Vitrine',featured:2,options:['Vitrine — 350 $']},
{id:'vitrine-03',name:'Vitrine — Modèle blanc et doré',category:'storage',categoryLabel:'Vitrines',image:'assets/images/vitrine-blanc-dore.webp',price:350,description:'Vitrine en verre avec finition blanche et détails dorés.',material:'Verre et structure blanche',finish:'Blanc et doré',dimensions:'Vitrine',badge:'Vitrine',featured:3,options:['Vitrine — 350 $']},
{id:'vitrine-04',name:'Vitrine — Modèle blanc et noir',category:'storage',categoryLabel:'Vitrines',image:'assets/images/vitrine-blanc-noir.webp',price:350,description:'Vitrine en verre avec structure blanche et détails foncés.',material:'Verre et structure blanche',finish:'Blanc et noir',dimensions:'Vitrine',badge:'Vitrine',featured:4,options:['Vitrine — 350 $']},
{id:'garde-robe-01',name:'Garde-robe — Modèle intérieur',category:'storage',categoryLabel:'Garde-robes',image:'assets/images/garde-robe-interieur.webp',price:270,description:'Garde-robe ouvert avec penderies, étagères et tiroirs pour présenter les espaces de rangement.',material:'À confirmer',finish:'Blanc',dimensions:'2 ou 3 portes',badge:'Garde-robe',featured:5,options:['2 portes — 270 $','3 portes — 300 $']},
{id:'garde-robe-02',name:'Garde-robe — Marbré gris',category:'storage',categoryLabel:'Garde-robes',image:'assets/images/garde-robe-marbre.webp',price:270,description:'Garde-robe avec finition effet marbre gris et miroir.',material:'À confirmer',finish:'Blanc et gris',dimensions:'2 ou 3 portes',badge:'Garde-robe',featured:6,options:['2 portes — 270 $','3 portes — 300 $']},
{id:'garde-robe-03',name:'Garde-robe — Géométrique',category:'storage',categoryLabel:'Garde-robes',image:'assets/images/garde-robe-geometrique.webp',price:270,description:'Garde-robe avec motifs géométriques et miroir.',material:'À confirmer',finish:'Blanc, gris et orange',dimensions:'2 ou 3 portes',badge:'Garde-robe',featured:7,options:['2 portes — 270 $','3 portes — 300 $']},
{id:'garde-robe-04',name:'Garde-robe — Motifs feuilles',category:'storage',categoryLabel:'Garde-robes',image:'assets/images/garde-robe-feuilles.webp',price:270,description:'Garde-robe décoré de motifs feuilles et miroir.',material:'À confirmer',finish:'Blanc et motifs colorés',dimensions:'2 ou 3 portes',badge:'Garde-robe',featured:8,options:['2 portes — 270 $','3 portes — 300 $']}
,{id:'tv-ensemble-01',name:'Ensemble meuble TV et table basse — Beige',category:'tv',categoryLabel:'Meubles TV',image:'assets/images/ensemble-tv-beige.webp',price:450,description:'Ensemble beige et doré comprenant un meuble TV et une table basse assortie.',material:'Bois et finition à confirmer',finish:'Beige et doré',dimensions:'Ensemble complet ou éléments séparés',badge:'Ensemble TV',featured:30,options:['Meuble TV seul — 450 $','Table basse seule — 450 $','Ensemble complet meuble TV + table basse — 850 $']},
{id:'tv-ensemble-02',name:'Ensemble meuble TV et table basse — Noir et blanc',category:'tv',categoryLabel:'Meubles TV',image:'assets/images/ensemble-tv-noir-01.webp',price:450,description:'Ensemble contemporain noir et blanc avec meuble TV et table basse assortie.',material:'Bois et finition à confirmer',finish:'Noir et blanc',dimensions:'Ensemble complet ou éléments séparés',badge:'Ensemble TV',featured:31,options:['Meuble TV seul — 450 $','Table basse seule — 450 $','Ensemble complet meuble TV + table basse — 850 $']},
{id:'tv-ensemble-03',name:'Ensemble meuble TV et table basse — Modèle moderne',category:'tv',categoryLabel:'Meubles TV',image:'assets/images/ensemble-tv-noir-02.webp',price:450,description:'Modèle moderne avec meuble TV et table basse assortie.',material:'Bois et finition à confirmer',finish:'Noir et blanc',dimensions:'Ensemble complet ou éléments séparés',badge:'Ensemble TV',featured:32,options:['Meuble TV seul — 450 $','Table basse seule — 450 $','Ensemble complet meuble TV + table basse — 850 $']},
{id:'tv-ensemble-04',name:'Ensemble meuble TV mural et table basse',category:'tv',categoryLabel:'Meubles TV',image:'assets/images/ensemble-tv-mural.webp',price:450,description:'Modèle mural avec meuble TV et table basse assortie.',material:'Bois et finition à confirmer',finish:'Blanc et brun',dimensions:'Ensemble complet ou éléments séparés',badge:'Ensemble TV',featured:33,options:['Meuble TV seul — 450 $','Table basse seule — 450 $','Ensemble complet meuble TV + table basse — 850 $']}

];

const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
const money = value => new Intl.NumberFormat('fr-FR',{style:'currency',currency:CONFIG.currency,maximumFractionDigits:0}).format(value).replace('USD','$');
const safeText = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
let activeCategory='all';
let activeProduct=null;
let lastFocused=null;
let toastTimer=null;
let cart=loadCart();

function loadCart(){try{const saved=JSON.parse(localStorage.getItem('mlg-cart')||'[]');return Array.isArray(saved)?saved.filter(x=>PRODUCTS.some(p=>p.id===x.id)&&Number.isInteger(x.quantity)&&x.quantity>0).map(x=>({id:x.id,quantity:Math.min(x.quantity,50),option:typeof x.option==='string'?x.option:''})):[]}catch{return []}}
function saveCart(){try{localStorage.setItem('mlg-cart',JSON.stringify(cart))}catch{showToast('Le panier ne peut pas être sauvegardé sur ce navigateur.')}}
function priceLabel(product){return product.price===null?'Sur demande':`Dès ${money(product.price)}`}
function lineUnitPrice(line){const product=PRODUCTS.find(p=>p.id===line.id);if(!product)return null;const variantMatches=[...line.option.matchAll(/(\d+)\s*\$/g)];return variantMatches.length?Number(variantMatches[variantMatches.length-1][1]):product.price}
const CATEGORY_ORDER = [
 {id:'primary',categories:['orthopedic','spring','semi','beds'],title:'Notre collection',intro:'Matelas KIN MOUSSE, matelas à ressorts, Complast et lits métalliques. Cliquez sur un produit pour choisir sa dimension et son prix.'},
 {id:'sofas',categories:['sofas','buffet'],title:'Nos salons et tables buffet',intro:'Découvrez nos salons complets et nos tables buffet.'},
 {id:'dining',categories:['dining'],title:'Tables et chaises',intro:'Quatre modèles de salle à manger. Configuration 4+1 à 600 $ ou 6+1 à 750 $. Choisissez votre modèle et le nombre de places.'},
 {id:'storage',categories:['storage'],title:'Vitrines et garde-robes',intro:'Découvrez nos quatre vitrines à 350 $ chacune et nos garde-robes : 2 portes à 270 $ ou 3 portes à 300 $.'}
];
function productCard(p){return `<article class="product-card"><div class="product-image"><img src="${p.image}" alt="Voir les détails de ${safeText(p.name)}" loading="lazy" decoding="async" data-details="${p.id}" role="button" tabindex="0" aria-label="Voir les informations de ${safeText(p.name)}">${p.badge?`<span class="product-badge">${safeText(p.badge)}</span>`:''}<button class="quick-view" data-details="${p.id}">Commander ↗</button></div><div class="product-info"><span class="product-category">${safeText(p.categoryLabel)}</span><div class="product-title-row"><h3 class="product-title">${safeText(p.name)}</h3><span class="product-price">${priceLabel(p)}</span></div><p class="product-meta">${safeText(p.material)} · ${safeText(p.dimensions)}</p><button class="add-button" data-details="${p.id}">Commander <span aria-hidden="true">＋</span></button><a class="product-whatsapp-link" href="${searchWhatsAppUrl(p)}" target="_blank" rel="noopener noreferrer">Renseignement WhatsApp</a></div></article>`}
const SEARCH_SYNONYMS = {
  matelas: ['matelas','mousse','orthopedique','ressort','complast','kin'],
  lit: ['lit','lits','metal','bois','superpose','coffre','sommier'],
  salon: ['salon','canape','canapé','sofa','table basse'],
  salle: ['salle','manger','repas','chaise','chaises','dining'],
  rangement: ['rangement','vitrine','garde robe','garde-robe','armoire','buffet'],
  tv: ['tv','tele','télé','television','télévision','meuble tv','table basse'],
  eclairage: ['abat jour','abat-jour','lampe','lampadaire','eclairage','éclairage']
};
function normalizeSearch(value){return String(value||'').toLocaleLowerCase('fr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/×/g,' x ').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim()}
function searchScore(product, query){
 const q=normalizeSearch(query); if(!q)return 0;
 const fields=normalizeSearch([product.name,product.categoryLabel,product.category,product.description,product.material,product.finish,product.dimensions,...(product.options||[])].join(' '));
 const terms=q.split(' ').filter(Boolean); let score=0;
 if(fields.includes(q))score+=12;
 for(const term of terms){const singular=term.length>4&&term.endsWith('s')?term.slice(0,-1):term;if(fields.includes(term)||fields.includes(singular))score+=4;}
 for(const [key,words] of Object.entries(SEARCH_SYNONYMS)){
   if(terms.some(t=>[key,...words].some(w=>normalizeSearch(w)===t)) && words.some(w=>fields.includes(normalizeSearch(w))))score+=3;
 }
 if(product.price!==null && /prix|pas cher|moins cher/.test(q))score+=1;
 return score;
}
function findSearchMatches(query){
 const scored=PRODUCTS.map(p=>({product:p,score:searchScore(p,query)})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score||a.product.featured-b.product.featured);
 return scored;
}
function searchWhatsAppUrl(product){
 const message=`Bonjour MEUBLE LA GRÂCE, je souhaite des renseignements sur : ${product.name}. Prix affiché : ${priceLabel(product)}. Pouvez-vous me confirmer la disponibilité et les détails ?`;
 return `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
function renderSearchResults(){
 const panel=$('#searchPage'); if(!panel)return;
 const query=$('#searchInput').value.trim();
 if(!query){panel.hidden=true;panel.innerHTML='';document.body.classList.remove('search-mode');return;}
 document.body.classList.add('search-mode');
 const matches=findSearchMatches(query);
 const exact=matches.filter(x=>normalizeSearch(x.product.name).includes(normalizeSearch(query))||normalizeSearch(query).split(' ').some(t=>normalizeSearch(x.product.name).includes(t)));
 const primary=(exact.length?exact:matches).slice(0,6);
 const chosenIds=new Set(primary.map(x=>x.product.id));
 const similar=matches.filter(x=>!chosenIds.has(x.product.id)).slice(0,4);
 const renderItem=({product})=>`<article class="search-page-card"><button type="button" class="search-page-image" data-search-open="${product.id}" aria-label="Voir ${safeText(product.name)}"><img src="${product.image}" alt="Voir les détails de ${safeText(product.name)}" loading="lazy" decoding="async" data-details="${product.id}" role="button" tabindex="0" aria-label="Voir les informations de ${safeText(product.name)}"></button><div class="search-page-info"><span class="search-page-category">${safeText(product.categoryLabel)}</span><h2>${safeText(product.name)}</h2><p>${priceLabel(product)} <span>·</span> ${safeText(product.dimensions)}</p><div class="search-result-actions"><button type="button" class="button button-dark" data-search-order="${product.id}">Voir l’article / Commander</button><a class="search-whatsapp" href="${searchWhatsAppUrl(product)}" target="_blank" rel="noopener noreferrer">WhatsApp</a></div></div></article>`;
 panel.innerHTML=`<div class="search-page-top"><div><p class="eyebrow">RECHERCHE MEUBLE LA GRÂCE</p><h1>Résultats pour « ${safeText(query)} »</h1><p>${matches.length?`${matches.length} article(s) trouvé(s)`: 'Aucun article ne correspond à votre recherche.'}</p></div><button type="button" class="search-back-button" id="closeSearchResults">← Retour à la boutique</button></div>${matches.length?`<h2 class="search-page-section-title">Articles correspondant à votre recherche</h2><div class="search-page-grid">${primary.map(renderItem).join('')}</div>${similar.length?`<h2 class="search-page-section-title">Autres articles à découvrir</h2><div class="search-page-grid">${similar.map(renderItem).join('')}</div>`:''}`:`<div class="search-page-empty"><p>Vérifiez l’orthographe ou essayez un autre mot-clé : matelas, lit, salon, armoire…</p><a class="search-whatsapp" href="https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent('Bonjour MEUBLE LA GRÂCE, je cherche : '+query+'. Pouvez-vous m’aider ?')}" target="_blank" rel="noopener noreferrer">Demander de l’aide sur WhatsApp</a></div>`}`;
 panel.hidden=false;
}

function adaptHeroToSearch(query){
 if(!query.trim())return;
 const match=findSearchMatches(query)[0];
 if(match){const slides=getHeroSlides();const index=slides.findIndex(p=>p.id===match.product.id);if(index>=0)showHeroSlide(index);}
}
function renderProducts(){
 const query=$('#searchInput').value.trim().toLocaleLowerCase('fr');
 let list=PRODUCTS.filter(p=>(activeCategory==='all'||p.category===activeCategory)&&(!query||searchScore(p,query)>0));
 const sort=$('#sortSelect').value;
 const sorter={name:(a,b)=>a.name.localeCompare(b.name,'fr'),'price-asc':(a,b)=>(a.price??Infinity)-(b.price??Infinity),'price-desc':(a,b)=>(b.price??-Infinity)-(a.price??-Infinity),featured:(a,b)=>a.featured-b.featured}[sort]||((a,b)=>a.featured-b.featured);
 const sections=CATEGORY_ORDER.map((category,index)=>{const items=list.filter(p=>category.categories.includes(p.category)).sort(sorter);if(!items.length)return '';const cards=category.id==='dining'?(()=>{const dining=items.filter(p=>p.category==='dining').sort((a,b)=>a.featured-b.featured);const vitrines=PRODUCTS.filter(p=>p.id.startsWith('vitrine-')).sort((a,b)=>a.featured-b.featured);const wardrobes=PRODUCTS.filter(p=>p.id.startsWith('garde-robe-')).sort((a,b)=>a.featured-b.featured);const tvItems=PRODUCTS.filter(p=>p.category==='tv').sort((a,b)=>a.featured-b.featured);const card=(label,title,price,action,products,aria)=>`<button class="sofas-collection-card dining-collection-card" type="button" ${action} aria-label="${aria}"><span class="sofas-mosaic">${products.map(p=>`<img src="${p.image}" alt="Voir les détails de ${safeText(p.name)}" loading="lazy" data-details="${p.id}" role="button" tabindex="0" aria-label="Voir les informations de ${safeText(p.name)}">`).join('')}</span><span class="sofas-collection-copy"><span class="eyebrow">${label}</span><strong>${title}</strong><span>${price}</span><b>Découvrir la collection ↗</b></span></button>`;return [dining.length?card('COLLECTION SALLES À MANGER','Nos 4 salles à manger','4+1 places : 600 $ · 6+1 places : 750 $','data-show-dining',dining,'Découvrir les quatre salles à manger'):'',vitrines.length?card('COLLECTION VITRINES','Nos 4 vitrines','350 $ chacune','data-show-vitrines',vitrines,'Découvrir les quatre vitrines'):'',wardrobes.length?card('COLLECTION GARDE-ROBES','Nos garde-robes','2 portes : 270 $ · 3 portes : 300 $','data-show-wardrobes',wardrobes,'Découvrir les garde-robes'):'',tvItems.length?card('COLLECTION MEUBLES TV','Nos 4 ensembles TV','Meuble TV : 450 $ · table basse : 450 $ · ensemble complet : 850 $','data-show-tv',tvItems,'Découvrir les quatre ensembles TV'):''].filter(Boolean).join('')})():category.id==='sofas'?[
  (()=>{const salons=items.filter(p=>p.category==='sofas');return salons.length?`<button class="sofas-collection-card" type="button" data-show-salons aria-label="Découvrir les quatre salons"><span class="sofas-mosaic">${salons.map(p=>`<img src="${p.image}" alt="Voir les détails de ${safeText(p.name)}" loading="lazy" data-details="${p.id}" role="button" tabindex="0" aria-label="Voir les informations de ${safeText(p.name)}">`).join('')}</span><span class="sofas-collection-copy"><span class="eyebrow">COLLECTION EXCLUSIVE</span><strong>Nos 4 salons</strong><span>Quatre modèles disponibles · 1 350 $ chacun</span><b>Découvrir les quatre salons ↗</b></span></button>`:''})(),
  (()=>{const buffets=items.filter(p=>p.id.startsWith('buffet-18m-')||p.id.startsWith('salon-complet-'));return buffets.length?`<button class="sofas-collection-card" type="button" data-show-buffets aria-label="Découvrir les tables buffet et salons complets"><span class="sofas-mosaic">${buffets.map(p=>`<img src="${p.image}" alt="Voir les détails de ${safeText(p.name)}" loading="lazy" data-details="${p.id}" role="button" tabindex="0" aria-label="Voir les informations de ${safeText(p.name)}">`).join('')}</span><span class="sofas-collection-copy"><span class="eyebrow">COLLECTION BUFFETS</span><strong>Tables buffet et salons complets</strong><span>Buffets 1,8 m · salons complets</span><b>Découvrir cette collection ↗</b></span></button>`:''})(),
  (()=>{const appareils=items.filter(p=>p.id.startsWith('four-electrique-')||p.id.startsWith('coiffeuse-'));return appareils.length?`<button class="sofas-collection-card" type="button" data-show-appliances aria-label="Découvrir les fours électriques et coiffeuses"><span class="sofas-mosaic">${appareils.map(p=>`<img src="${p.image}" alt="Voir les détails de ${safeText(p.name)}" loading="lazy" data-details="${p.id}" role="button" tabindex="0" aria-label="Voir les informations de ${safeText(p.name)}">`).join('')}</span><span class="sofas-collection-copy"><span class="eyebrow">NOUVEAUTÉS</span><strong>Fours électriques et coiffeuses</strong><span>Fours à 100 $ · coiffeuses à 180 $ et 220 $</span><b>Découvrir les nouveautés ↗</b></span></button>`:''})(),
  (()=>{const tables=items.filter(p=>p.id.startsWith('table-salon-')).sort((a,b)=>a.featured-b.featured);const lamps=PRODUCTS.filter(p=>p.id.startsWith('abat-jour-')).sort((a,b)=>a.featured-b.featured);return tables.length?`<button class="sofas-collection-card" type="button" data-show-salon-tables aria-label="Découvrir les trois tables de salle à manger et les trois abat-jour"><span class="sofas-mosaic">${tables.map(p=>`<img src="${p.image}" alt="Voir les détails de ${safeText(p.name)}" loading="lazy" data-details="${p.id}" role="button" tabindex="0" aria-label="Voir les informations de ${safeText(p.name)}">`).join('')}<span class="lamp-mini-mosaic" aria-label="Trois abat-jour à 35 dollars chacun">${lamps.map(p=>`<img src="${p.image}" alt="Voir les détails de ${safeText(p.name)}" loading="lazy" data-details="${p.id}" role="button" tabindex="0" aria-label="Voir les informations de ${safeText(p.name)}">`).join('')}</span></span><span class="sofas-collection-copy"><span class="eyebrow">COLLECTION TABLES & ÉCLAIRAGE</span><strong>Nos 3 tables de salle à manger</strong><span>Tables : 550 $ chacune · 1,50 m × 90 cm<br>3 abat-jour : 35 $ chacun</span><b>Découvrir les tables et les abat-jour ↗</b></span></button>`:''})()
].filter(Boolean).join(''):category.id==='storage'?'':items.map(productCard).join('');return `<section class="catalogue-category category-${category.id}" id="collection-${category.id}" aria-labelledby="heading-${category.id}"><div class="category-heading"><div><p class="eyebrow">COLLECTION ${String(index+1).padStart(2,'0')}</p><h3 id="heading-${category.id}">${category.title}</h3></div><p>${category.intro}</p></div><div class="product-grid ${category.id==='sofas'?'sofas-single-grid':category.id==='dining'?'dining-single-grid':category.id==='storage'?'storage-single-grid':''}">${cards}</div></section>`}).join('');
 $('#productGrid').innerHTML=sections;
 const resultCount = $('#resultCount');
if (resultCount) {
  resultCount.textContent = `${list.length} article${list.length > 1 ? 's' : ''} dans la collection`;
}`${list.length} article${list.length>1?'s':''} dans la collection`;
 $('#emptyState').hidden=list.length!==0;
}
function setCategory(category){activeCategory=category;$$('[data-filter]').forEach(b=>b.classList.toggle('active',b.dataset.filter===category));renderProducts()}
function showToast(message){const el=$('#toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2400)}
function trackMetaEvent(eventName, params={}){if(typeof window.fbq==='function')window.fbq('track',eventName,params)}
function addToCart(id,option=''){const p=PRODUCTS.find(x=>x.id===id);if(!p)return;trackMetaEvent('AddToCart',{content_ids:[p.id],content_name:p.name,content_type:'product'});const found=cart.find(x=>x.id===id&&x.option===option);if(found)found.quantity=Math.min(found.quantity+1,50);else cart.push({id,quantity:1,option});saveCart();renderCart();showToast(`${p.name} ajouté à votre sélection`)}
function updateQuantity(id,option,delta){const line=cart.find(x=>x.id===id&&x.option===option);if(!line)return;line.quantity=Math.max(0,Math.min(50,line.quantity+delta));if(!line.quantity)cart=cart.filter(x=>x!==line);saveCart();renderCart()}
function removeLine(id,option){cart=cart.filter(x=>!(x.id===id&&x.option===option));saveCart();renderCart();showToast('Article retiré du panier')}
function renderCart(){
 const count=cart.reduce((sum,line)=>sum+line.quantity,0);$('#cartCount').textContent=count;$('#cartTitleCount').textContent=`(${count})`;
 const knownTotal=cart.reduce((sum,line)=>{const p=PRODUCTS.find(x=>x.id===line.id);return sum+(lineUnitPrice(line)??0)*line.quantity},0);
 const hasQuote=cart.some(line=>PRODUCTS.find(p=>p.id===line.id)?.price===null);
 $('#cartSubtotal').textContent=knownTotal?money(knownTotal):'À confirmer';
 $('#cartDisclaimer').textContent=hasQuote?'Certains articles sont sur demande : leur prix sera confirmé par notre équipe. Les prix connus restent à confirmer avant achat.':'Les prix et disponibilités sont confirmés par notre équipe avant validation.';
 $('#cartItems').innerHTML=cart.length?cart.map(line=>{const p=PRODUCTS.find(x=>x.id===line.id);return `<article class="cart-line"><img src="${p.image}" alt="" loading="lazy"><div><h3>${safeText(p.name)}</h3><small>${safeText(line.option||p.dimensions)}</small><div class="quantity-control"><button data-qty="-1" data-id="${p.id}" data-option="${safeText(line.option)}" aria-label="Diminuer la quantité">−</button><span>${line.quantity}</span><button data-qty="1" data-id="${p.id}" data-option="${safeText(line.option)}" aria-label="Augmenter la quantité">＋</button></div><button class="remove-item" data-remove="${p.id}" data-option="${safeText(line.option)}">Supprimer</button></div><span class="cart-line-price">${lineUnitPrice(line)===null?'Sur demande':money(lineUnitPrice(line)*line.quantity)}</span></article>`}).join(''):`<div class="cart-empty"><strong>Votre sélection est vide.</strong><p>Ajoutez les pièces qui vous plaisent pour préparer votre demande.</p></div>`;
 $('#checkoutButton').disabled=!cart.length;
}
function openDialog(element){lastFocused=document.activeElement;$('#overlay').hidden=false;element.hidden=false;element.setAttribute('aria-hidden','false');document.body.classList.add('locked');requestAnimationFrame(()=>{if(element=== $('#cartDrawer'))element.classList.add('open');const target=$('button, input, select, textarea',element);target?.focus()})}
function closeDialogs(){const drawer=$('#cartDrawer');drawer.classList.remove('open');[drawer,$('#productModal'),$('#orderModal')].forEach(el=>{el.setAttribute('aria-hidden','true');if(el!==drawer)el.hidden=true});$('#overlay').hidden=true;document.body.classList.remove('locked');if(lastFocused?.focus)lastFocused.focus()}
function showProduct(id){
 const p=PRODUCTS.find(x=>x.id===id);if(!p)return;window.location.href=`product.html?id=${encodeURIComponent(id)}`;return;
 /* ancienne fenêtre de détails conservée en secours */
 activeProduct=p;
 const kinGallery=p.id==='kin-orthopedique';
 const kinImages=[
  {cm:20,src:'assets/images/kin-mousse-20cm.webp',label:'20 cm'},
  {cm:22,src:'assets/images/kin-mousse-22cm.webp',label:'22 cm'},
  {cm:25,src:'assets/images/kin-mousse-25cm.webp',label:'25 cm'}
 ];
 const dims=['190 × 90 cm','190 × 140 cm','190 × 160 cm','190 × 180 cm'];
 const imageBlock=kinGallery
  ? `<div class="kin-thickness-picker"><p class="eyebrow">PHOTOS DU MATELAS — CLIQUEZ POUR AGRANDIR</p><div class="kin-thickness-cards">${kinImages.map((im,i)=>`<button type="button" class="kin-thickness-card ${i===0?'active':''}" data-kin-thickness="${im.cm}" aria-label="Agrandir la photo du matelas ${im.label}"><img src="${im.src}" alt="Matelas KIN MOUSSE épaisseur ${im.label}"><strong>${im.label}</strong><small>Cliquer pour agrandir</small></button>`).join('')}</div><p class="kin-photo-hint">Les trois photos présentent le même matelas en 20 cm, 22 cm et 25 cm.</p></div>`
  : `<div class="detail-image"><img src="${p.image}" alt="Voir les détails de ${safeText(p.name)}" loading="lazy" decoding="async" data-details="${p.id}" role="button" tabindex="0" aria-label="Voir les informations de ${safeText(p.name)}"></div>`;
 const dimensionOptions=kinGallery?dims.map(d=>`<option value="${d}">${d}</option>`).join(''):p.options.map(o=>`<option value="${safeText(o)}">${safeText(o)}</option>`).join('');
 $('#modalContent').innerHTML=`<div class="product-detail">${imageBlock}<div class="detail-copy"><p class="eyebrow">${safeText(p.categoryLabel)}</p><h2 id="modalTitle">${safeText(p.name)}</h2><div class="detail-price">${priceLabel(p)}</div><p class="detail-description">${safeText(p.description)}</p><div class="detail-specs"><p><span>Matière</span><b>${safeText(p.material)}</b></p><p><span>Finition</span><b>${safeText(p.finish)}</b></p><p><span>Dimensions</span><b>${safeText(p.dimensions)}</b></p></div>${kinGallery?`<div class="kin-dimension-block"><p class="kin-dimension-title">1. Choisissez la dimension de votre matelas</p><div id="kinDimensionButtons" class="kin-dimension-buttons">${dims.map((d,i)=>`<button type="button" class="kin-dimension-button ${i===0?'active':''}" data-kin-dimension="${d}">${d}</button>`).join('')}</div><select id="kinDimension" class="visually-hidden" aria-hidden="true" tabindex="-1">${dimensionOptions}</select></div><p class="kin-step-label">2. Choisissez l’épaisseur et cliquez sur une photo pour l’agrandir</p><div id="kinThicknessChoices" class="kin-thickness-choices"></div><p id="kinSelectedPrice" class="kin-selected-price" aria-live="polite"></p><select id="productOption" class="visually-hidden" aria-hidden="true" tabindex="-1"></select>`:`<label>Choisir une dimension / option<select id="productOption">${dimensionOptions}</select></label>`}<button class="button button-dark full-width" id="modalAdd" disabled>Commander <span>＋</span></button><a class="button button-light full-width" href="${searchWhatsAppUrl(p)}" target="_blank" rel="noopener noreferrer">Se renseigner sur WhatsApp</a><a class="detail-call-link" href="tel:+243995702833">Appeler le 0995702833</a></div></div>`;
 if(kinGallery){
  const dimension=$('#kinDimension'),choices=$('#kinThicknessChoices'),option=$('#productOption'),price=$('#kinSelectedPrice'),add=$('#modalAdd');
  const dimensionButtons=$('#kinDimensionButtons');
  dimensionButtons?.addEventListener('click',event=>{const btn=event.target.closest('[data-kin-dimension]');if(!btn)return;dimension.value=btn.dataset.kinDimension;dimensionButtons.querySelectorAll('.kin-dimension-button').forEach(b=>b.classList.toggle('active',b===btn));refreshThickness();});
  function showKinZoom(src,alt){const layer=document.createElement('div');layer.className='kin-zoom-layer';layer.innerHTML=`<button type="button" class="kin-zoom-close" aria-label="Fermer">×</button><img src="${src}" alt="${safeText(alt)}"><p>${safeText(alt)} — Cliquez à l’extérieur pour fermer</p>`;document.body.appendChild(layer);const close=()=>layer.remove();layer.addEventListener('click',e=>{if(e.target===layer||e.target.closest('.kin-zoom-close'))close();});}
  $('#modalContent').addEventListener('click',event=>{const image=event.target.closest('.kin-thickness-card img, .kin-thickness-choice img');if(image){event.preventDefault();event.stopPropagation();showKinZoom(image.src,image.alt);}});
  function refreshThickness(){
   const selectedDimension=dimension.value;
   const available=p.options.map(o=>{const m=o.match(/^(.*?) — (\d+) cm — (.+)$/);return m?{dimension:m[1],cm:Number(m[2]),full:o,price:m[3]}:null}).filter(Boolean);
   choices.innerHTML=kinImages.map((im,i)=>{const found=available.find(x=>x.dimension===selectedDimension&&x.cm===im.cm);return `<button type="button" class="kin-thickness-choice ${i===0?'':' ' }" data-kin-choice="${im.cm}" ${found?'':'disabled'}><img src="${im.src}" alt="Épaisseur ${im.label}"><span><strong>${im.label}</strong><small>${found?found.price:'Prix sur demande'}</small></span></button>`}).join('');
   const first=available.find(x=>x.dimension===selectedDimension&&x.cm===20)||available.find(x=>x.dimension===selectedDimension);
   if(first){option.innerHTML=`<option value="${safeText(first.full)}">${safeText(first.full)}</option>`;option.value=first.full;price.textContent=`Prix : ${first.price}`;add.disabled=false;choices.querySelector(`[data-kin-choice="${first.cm}"]`)?.classList.add('active');}
   else{option.innerHTML='';price.textContent='Prix sur demande';add.disabled=true;}
  }
  dimension.addEventListener('change',refreshThickness);
  choices.addEventListener('click',event=>{const btn=event.target.closest('[data-kin-choice]');if(!btn||btn.disabled)return;const cm=Number(btn.dataset.kinChoice);const prefix=dimension.value;const found=p.options.map(o=>{const m=o.match(/^(.*?) — (\d+) cm — (.+)$/);return m?{dimension:m[1],cm:Number(m[2]),full:o,price:m[3]}:null}).find(x=>x&&x.dimension===prefix&&x.cm===cm);if(!found)return;option.innerHTML=`<option value="${safeText(found.full)}">${safeText(found.full)}</option>`;option.value=found.full;price.textContent=`Prix : ${found.price}`;add.disabled=false;choices.querySelectorAll('.kin-thickness-choice').forEach(b=>b.classList.toggle('active',b===btn));});
  refreshThickness();
 }
 openDialog($('#productModal'));$('#modalAdd').addEventListener('click',()=>{if($('#modalAdd').disabled)return;addToCart(p.id,$('#productOption').value);closeDialogs();openCart()});
}
function showDiningGallery(){const dining=PRODUCTS.filter(p=>p.category==='dining').sort((a,b)=>a.featured-b.featured);$('#modalContent').innerHTML=`<div class="salon-gallery-modal"><p class="eyebrow">COLLECTION SALLES À MANGER</p><h2 id="modalTitle">Nos quatre salles à manger</h2><p class="salon-gallery-intro">Choisissez votre modèle et votre configuration : <strong>4+1 places à 600 $</strong> ou <strong>6+1 places à 750 $</strong>.</p><div class="salon-gallery-grid">${dining.map(p=>`<article class="salon-gallery-item"><img src="${p.image}" alt="Voir les détails de ${safeText(p.name)}" loading="lazy" decoding="async" data-details="${p.id}" role="button" tabindex="0" aria-label="Voir les informations de ${safeText(p.name)}"><div class="salon-gallery-info"><h3>${safeText(p.name)}</h3><label class="dining-option-label" for="dining-option-${p.id}">Configuration et prix</label><select id="dining-option-${p.id}" class="dining-option-select"><option value="4+1 places — 600 $">4+1 places — 600 $</option><option value="6+1 places — 750 $">6+1 places — 750 $</option></select><button class="button button-dark full-width" data-dining-add="${p.id}">Commander</button></div></article>`).join('')}</div></div>`;openDialog($('#productModal'))}
function showTVGallery(){const tvItems=PRODUCTS.filter(p=>p.category==='tv').sort((a,b)=>a.featured-b.featured);$('#modalContent').innerHTML=`<div class="salon-gallery-modal"><p class="eyebrow">COLLECTION MEUBLES TV</p><h2 id="modalTitle">Nos quatre ensembles TV</h2><p class="salon-gallery-intro">Meuble TV seul : <strong>450 $</strong> · Table basse seule : <strong>450 $</strong> · Ensemble complet meuble TV + table basse : <strong>850 $</strong>.</p><div class="salon-gallery-grid">${tvItems.map(p=>`<article class="salon-gallery-item"><img src="${p.image}" alt="Voir les détails de ${safeText(p.name)}" loading="lazy" decoding="async" data-details="${p.id}" role="button" tabindex="0" aria-label="Voir les informations de ${safeText(p.name)}"><div class="salon-gallery-info"><h3>${safeText(p.name)}</h3><label class="dining-option-label" for="tv-option-${p.id}">Choisissez votre achat</label><select id="tv-option-${p.id}" class="dining-option-select">${p.options.map(o=>`<option value="${safeText(o)}">${safeText(o)}</option>`).join('')}</select><button class="button button-dark full-width" data-tv-add="${p.id}">Commander</button></div></article>`).join('')}</div></div>`;openDialog($('#productModal'))}
function showSalonGallery(){const salons=PRODUCTS.filter(p=>p.category==='sofas').sort((a,b)=>a.featured-b.featured);$('#modalContent').innerHTML=`<div class="salon-gallery-modal"><p class="eyebrow">COLLECTION SALONS</p><h2 id="modalTitle">Nos quatre salons</h2><p class="salon-gallery-intro">Choisissez le modèle qui vous plaît. Chaque salon complet est proposé à <strong>1 350 $</strong>.</p><div class="salon-gallery-grid">${salons.map(p=>`<article class="salon-gallery-item"><img src="${p.image}" alt="Voir les détails de ${safeText(p.name)}" loading="lazy" decoding="async" data-details="${p.id}" role="button" tabindex="0" aria-label="Voir les informations de ${safeText(p.name)}"><div class="salon-gallery-info"><h3>${safeText(p.name)}</h3><strong>1 350 $</strong><button class="button button-dark full-width" data-salon-add="${p.id}">Ajouter ce salon au panier</button></div></article>`).join('')}</div></div>`;openDialog($('#productModal'))}
function showBuffetGallery(){const buffets=PRODUCTS.filter(p=>p.id.startsWith('buffet-18m-')||p.id.startsWith('salon-complet-')).sort((a,b)=>a.featured-b.featured);$('#modalContent').innerHTML=`<div class="salon-gallery-modal"><p class="eyebrow">COLLECTION BUFFETS ET SALONS COMPLETS</p><h2 id="modalTitle">Tables buffet et salons complets</h2><p class="salon-gallery-intro">Deux tables buffet de 1,8 m à <strong>850 $ chacune</strong> et deux salons complets à <strong>2 550 $ chacun</strong>.</p><div class="salon-gallery-grid">${buffets.map(p=>`<article class="salon-gallery-item"><img src="${p.image}" alt="Voir les détails de ${safeText(p.name)}" loading="lazy" decoding="async" data-details="${p.id}" role="button" tabindex="0" aria-label="Voir les informations de ${safeText(p.name)}"><div class="salon-gallery-info"><h3>${safeText(p.name)} : ${money(p.price)}</h3><button class="button button-dark full-width" data-buffet-add="${p.id}">Commander</button></div></article>`).join('')}</div></div>`;openDialog($('#productModal'))}
function showApplianceGallery(){const appareils=PRODUCTS.filter(p=>p.id.startsWith('four-electrique-')||p.id.startsWith('coiffeuse-')).sort((a,b)=>a.featured-b.featured);$('#modalContent').innerHTML=`<div class="salon-gallery-modal"><p class="eyebrow">NOUVEAUTÉS</p><h2 id="modalTitle">Fours électriques et coiffeuses</h2><p class="salon-gallery-intro">Fours électriques à <strong>100 $ chacun</strong>, petite coiffeuse à <strong>180 $</strong> et grande coiffeuse à <strong>220 $</strong>.</p><div class="salon-gallery-grid">${appareils.map(p=>`<article class="salon-gallery-item"><img src="${p.image}" alt="Voir les détails de ${safeText(p.name)}" loading="lazy" decoding="async" data-details="${p.id}" role="button" tabindex="0" aria-label="Voir les informations de ${safeText(p.name)}"><div class="salon-gallery-info"><h3>${safeText(p.name)} : ${money(p.price)}</h3><button class="button button-dark full-width" data-buffet-add="${p.id}">Commander</button></div></article>`).join('')}</div></div>`;openDialog($('#productModal'))}

function showSalonTablesGallery(){const tables=PRODUCTS.filter(p=>p.id.startsWith('table-salon-')).sort((a,b)=>a.featured-b.featured);const lamps=PRODUCTS.filter(p=>p.id.startsWith('abat-jour-')).sort((a,b)=>a.featured-b.featured);$('#modalContent').innerHTML=`<div class="salon-gallery-modal"><p class="eyebrow">COLLECTION TABLES ET ÉCLAIRAGE</p><h2 id="modalTitle">Tables de salle à manger et abat-jour</h2><p class="salon-gallery-intro">Tables : <strong>550 $ chacune</strong>, dimensions <strong>1,50 m × 90 cm</strong>. Abat-jour : <strong>35 $ chacun</strong>.</p><h3>Nos 3 tables de salle à manger</h3><div class="salon-gallery-grid">${tables.map(p=>`<article class="salon-gallery-item"><img src="${p.image}" alt="Voir les détails de ${safeText(p.name)}" loading="lazy" decoding="async" data-details="${p.id}" role="button" tabindex="0" aria-label="Voir les informations de ${safeText(p.name)}"><div class="salon-gallery-info"><h3>${safeText(p.name)}</h3><strong>550 $ · 1,50 m × 90 cm</strong><button class="button button-dark full-width" data-buffet-add="${p.id}">Commander</button></div></article>`).join('')}</div><h3 class="lamp-gallery-heading">Nos 3 abat-jour — 35 $ chacun</h3><div class="salon-gallery-grid">${lamps.map(p=>`<article class="salon-gallery-item"><img src="${p.image}" alt="Voir les détails de ${safeText(p.name)}" loading="lazy" decoding="async" data-details="${p.id}" role="button" tabindex="0" aria-label="Voir les informations de ${safeText(p.name)}"><div class="salon-gallery-info"><h3>${safeText(p.name)}</h3><strong>35 $</strong><button class="button button-dark full-width" data-storage-add="${p.id}">Commander</button></div></article>`).join('')}</div></div>`;openDialog($('#productModal'))}

function showLampGallery(){const products=PRODUCTS.filter(p=>p.id.startsWith('abat-jour-')).sort((a,b)=>a.featured-b.featured);$('#modalContent').innerHTML=`<div class="salon-gallery-modal"><p class="eyebrow">COLLECTION ÉCLAIRAGE</p><h2 id="modalTitle">Nos trois abat-jour</h2><p class="salon-gallery-intro">Chaque abat-jour est proposé à <strong>35 $</strong>.</p><div class="salon-gallery-grid">${products.map(p=>`<article class="salon-gallery-item"><img src="${p.image}" alt="Voir les détails de ${safeText(p.name)}" loading="lazy" decoding="async" data-details="${p.id}" role="button" tabindex="0" aria-label="Voir les informations de ${safeText(p.name)}"><div class="salon-gallery-info"><h3>${safeText(p.name)}</h3><strong>35 $</strong><button class="button button-dark full-width" data-storage-add="${p.id}">Commander</button></div></article>`).join('')}</div></div>`;openDialog($('#productModal'))}
function showVitrineGallery(){const products=PRODUCTS.filter(p=>p.id.startsWith('vitrine-')).sort((a,b)=>a.featured-b.featured);$('#modalContent').innerHTML=`<div class="salon-gallery-modal"><p class="eyebrow">COLLECTION VITRINES</p><h2 id="modalTitle">Nos quatre vitrines</h2><p class="salon-gallery-intro">Chaque vitrine est proposée à <strong>350 $</strong>.</p><div class="salon-gallery-grid">${products.map(p=>`<article class="salon-gallery-item"><img src="${p.image}" alt="Voir les détails de ${safeText(p.name)}" loading="lazy" decoding="async" data-details="${p.id}" role="button" tabindex="0" aria-label="Voir les informations de ${safeText(p.name)}"><div class="salon-gallery-info"><h3>${safeText(p.name)}</h3><strong>350 $</strong><button class="button button-dark full-width" data-storage-add="${p.id}">Commander</button></div></article>`).join('')}</div></div>`;openDialog($('#productModal'))}
function showWardrobeGallery(){const products=PRODUCTS.filter(p=>p.id.startsWith('garde-robe-')).sort((a,b)=>a.featured-b.featured);$('#modalContent').innerHTML=`<div class="salon-gallery-modal"><p class="eyebrow">COLLECTION GARDE-ROBES</p><h2 id="modalTitle">Nos garde-robes</h2><p class="salon-gallery-intro">Choisissez le nombre de portes : <strong>2 portes à 270 $</strong> ou <strong>3 portes à 300 $</strong>.</p><div class="salon-gallery-grid">${products.map(p=>`<article class="salon-gallery-item"><img src="${p.image}" alt="Voir les détails de ${safeText(p.name)}" loading="lazy" decoding="async" data-details="${p.id}" role="button" tabindex="0" aria-label="Voir les informations de ${safeText(p.name)}"><div class="salon-gallery-info"><h3>${safeText(p.name)}</h3><label for="wardrobe-option-${p.id}">Choisir le modèle</label><select id="wardrobe-option-${p.id}"><option value="2 portes — 270 $">2 portes — 270 $</option><option value="3 portes — 300 $">3 portes — 300 $</option></select><button class="button button-dark full-width" data-wardrobe-add="${p.id}">Commander</button></div></article>`).join('')}</div></div>`;openDialog($('#productModal'))}
// Ordre d’accueil demandé : matelas, lits, lits superposés, puis les autres meubles.
const HERO_EXTRA_IMAGES = ["abat-jour-01.webp", "abat-jour-02.webp", "abat-jour-03.webp", "coiffeuse-01.webp", "coiffeuse-02.webp", "coiffeuse-grand-modele.webp", "coiffeuse-petit-modele.webp", "ensemble-repas-brun-01.webp", "ensemble-repas-brun-02.webp", "ensemble-repas-dore.webp", "ensemble-repas-noir.webp", "ensemble-tv-beige.webp", "ensemble-tv-mural.webp", "ensemble-tv-noir-01.webp", "ensemble-tv-noir-02.webp", "four-electrique-blanc.webp", "four-electrique-marron.webp", "garde-robe-feuilles.webp", "garde-robe-geometrique.webp", "garde-robe-interieur.webp", "garde-robe-marbre.webp", "lit-coffre-gris.webp", "lit-coffre-ouverture-client.webp", "lit-coffre-rangement.webp", "lit-coffre-tiroirs-client.webp", "lit-double-tete-grise.webp", "lit-metal-bois.webp", "lit-metalique-classique-bois.webp", "lit-metalique-photo-reelle.webp", "lit-superpose-classique-client.webp", "lit-superpose-classique.webp", "lit-superpose-design-client.webp", "lit-superpose-design.webp", "matelas-complast-lot.webp", "matelas-complast-premium.webp", "matelas-complast-tailles.webp", "matelas-kin-mousse-2.webp", "matelas-kin-mousse-3.webp", "matelas-kin-mousse-ambiance.webp", "matelas-kin-mousse-hero.webp", "matelas-kin-mousse-principal.webp", "matelas-orthopedique-ressort.webp", "salle-a-manger-beige.webp", "salon-01.webp", "salon-02.webp", "salon-03.webp", "salon-04.webp", "salon-amenage-bois.webp", "salon-amenage-noir.webp", "table-a-manger-classique.webp", "table-a-manger-noir-or.webp", "table-buffet-18m-beige.webp", "table-buffet-18m-noire.webp", "table-salon-01.webp", "table-salon-02.webp", "table-salon-03.webp", "vitrine-blanc-dore.webp", "vitrine-blanc-noir.webp", "vitrine-blanche.webp", "vitrine-brune.webp", "vitrine-verre-blanche.webp"];
function getHeroSlides(){
 // Le carrousel reprend tous les produits du catalogue, puis les autres photos
 // présentes dans assets/images qui ne sont pas déjà associées à une fiche produit.
 const priority = product => {
   if (['orthopedic','spring','semi'].includes(product.category)) return 0;
   if (product.category === 'beds') return 1;
   return 2;
 };
 const products = PRODUCTS.slice().sort((a,b) => priority(a)-priority(b) || (a.featured ?? 999)-(b.featured ?? 999));
 const usedImages = new Set(products.map(product => product.image));
 const extraSlides = HERO_EXTRA_IMAGES
   .filter(filename => !usedImages.has(`assets/images/${filename}`))
   .map((filename,index) => ({
     id:`hero-extra-${index+1}`,
     name:filename.replace(/\.[^.]+$/,'').replace(/[-_]+/g,' ').replace(/\b\w/g,letter=>letter.toLocaleUpperCase('fr')),
     image:`assets/images/${filename}`,
     price:null
   }));
 return [...products,...extraSlides];
}
// Carrousel d’accueil : tous les articles défilent dans l’ordre commercial demandé.
let heroSlideIndex=0;
let heroSlideTimer=null;
function showHeroSlide(index){
 const image=$('#heroProductImage');
 if(!image)return;
 const slides=getHeroSlides();
 if(!slides.length)return;
 heroSlideIndex=((index%slides.length)+slides.length)%slides.length;
 const product=slides[heroSlideIndex];
 const heroVisual=image.closest('.hero-visual');
 if(heroVisual)heroVisual.style.setProperty('--hero-bg-image',`url("${product.image}")`);
 image.dataset.details=product.id;
 image.setAttribute('role','button');
 image.tabIndex=0;
 image.setAttribute('aria-label',`Voir les informations de ${product.name}`);
 image.alt=product.name;
 image.classList.add('is-changing');
 // Affichage direct : la photo change dès l'appel, sans attendre le préchargement.
 // Le navigateur charge ensuite l'image suivante normalement.
 image.src=product.image;
 image.classList.remove('is-changing');
 const indexLabel=$('#heroProductIndex');
 const nameLabel=$('#heroProductName');
 const priceLabelElement=$('#heroProductPrice');
 if(indexLabel)indexLabel.textContent=`${String(heroSlideIndex+1).padStart(2,'0')} / ${String(slides.length).padStart(2,'0')} ARTICLES`;
 if(nameLabel)nameLabel.textContent=product.name;
 if(priceLabelElement)priceLabelElement.textContent=priceLabel(product);
}
function startHeroCarousel(){
 const image=$('#heroProductImage');
 if(!image)return;
 const prev=$('#heroPrev'),next=$('#heroNext');
 if(heroSlideTimer)window.clearInterval(heroSlideTimer);
 if(prev)prev.onclick=()=>showHeroSlide(heroSlideIndex-1);
 if(next)next.onclick=()=>showHeroSlide(heroSlideIndex+1);
 // Démarre immédiatement puis change la photo toutes les 2 secondes.
 showHeroSlide(0);
 heroSlideTimer=window.setInterval(()=>showHeroSlide(heroSlideIndex+1),2000);
}

function openCart(){openDialog($('#cartDrawer'))}
function prepareOrder(){if(!cart.length)return;trackMetaEvent('InitiateCheckout',{content_ids:cart.map(line=>line.id),content_type:'product',num_items:cart.reduce((n,line)=>n+line.quantity,0)});$('#orderModal').hidden=false;$('#orderModal').setAttribute('aria-hidden','false');$('#cartDrawer').classList.remove('open');requestAnimationFrame(()=>$('#orderModal input')?.focus())}
function orderSummary(data){const lines=cart.map(line=>{const p=PRODUCTS.find(x=>x.id===line.id);const unitPrice=lineUnitPrice(line);const linePrice=unitPrice===null?'prix à confirmer':money(unitPrice*line.quantity);return `- ${p.name} | ${line.option||p.dimensions} | Qté : ${line.quantity} | ${linePrice}`});const total=cart.reduce((sum,line)=>sum+(PRODUCTS.find(p=>p.id===line.id)?.price??0)*line.quantity,0);return [`DEMANDE DE COMMANDE — MEUBLE LA GRÂCE`,`Nom : ${data.name}`,`Téléphone : ${data.phone}`,`Commune / quartier : ${data.area||'Non précisé'}`,``,`ARTICLES :`,...lines,``,`Sous-total des articles tarifés : ${total?money(total):'À confirmer'}`,`Note : ${data.note||'Aucune'}`,`Merci de confirmer les prix, stocks et modalités de livraison.`].join('\n')}
async function handleOrder(event){
 event.preventDefault();
 if(!cart.length)return;
 const form=event.currentTarget;
 const data=Object.fromEntries(new FormData(form).entries());
 const whatsappWindow=CONFIG.whatsappNumber?window.open('about:blank','_blank'):null;
 const articles=cart.map(line=>({code_produit:line.id,option_label:line.option||'',quantite:Number(line.quantity)}));
 const adresse=[data.area,data.note?`Note : ${data.note}`:''].filter(Boolean).join(' — ')||'Kinshasa';
 const submit=form.querySelector('[type="submit"]');
 if(submit)submit.disabled=true;
 try{
  const response=await fetch(`${CONFIG.apiUrl}/api/commandes`,{
   method:'POST',headers:{'Content-Type':'application/json'},
   body:JSON.stringify({nom:data.name,telephone:data.phone,adresse,articles})
  });
  const result=await response.json().catch(()=>({}));
  if(!response.ok||result.status!=='OK')throw new Error(result.message||'La commande n’a pas pu être enregistrée.');
  const c=result.commande;
  const lignes=(c.articles||[]).map(a=>`- ${a.nom_produit} | ${a.option_label} | Qté : ${a.quantite} | ${money(Number(a.prix_unitaire)*Number(a.quantite))}`);
  const message=[`COMMANDE N° ${c.id} — MEUBLE LA GRÂCE`,`Nom : ${data.name}`,`Téléphone : ${data.phone}`,`Commune / quartier : ${data.area||'Non précisé'}`,'','ARTICLES :',...lignes,'',`TOTAL : ${money(Number(c.montant_total))}`,'Paiement à la livraison — en attente de confirmation.'].join('\n');
  if(whatsappWindow){whatsappWindow.location.href=`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;}
  showToast(`Commande n° ${c.id} enregistrée avec succès.`);
  cart=[];renderCart();form.reset();closeDialogs();
 }catch(error){if(whatsappWindow)whatsappWindow.close();showToast(error.message||'Erreur de connexion. Réessayez.');}
 finally{if(submit)submit.disabled=false;}
}

// Événements délégués : les cartes sont recréées après chaque filtre.
document.addEventListener('click',event=>{const link=event.target.closest('a[href*="wa.me/"]');if(link)trackMetaEvent('Contact',{content_name:'Contact WhatsApp MEUBLE LA GRÂCE',content_category:'WhatsApp'});});


document.addEventListener('keydown',event=>{if((event.key==='Enter'||event.key===' ')&&event.target.matches('img[data-details]')){event.preventDefault();showProduct(event.target.dataset.details)}});
document.addEventListener('click',event=>{
 const photoDetails=event.target.closest('img[data-details]');if(photoDetails){event.preventDefault();event.stopPropagation();showProduct(photoDetails.dataset.details);return}
 const filter=event.target.closest('[data-filter]');if(filter){setCategory(filter.dataset.filter);return}
 const categoryLink=event.target.closest('[data-category-link]');if(categoryLink){setCategory(categoryLink.dataset.categoryLink);$('#mainNav').classList.remove('open');$('#menuToggle').setAttribute('aria-expanded','false');return}
 const diningGroup=event.target.closest('[data-show-dining]');if(diningGroup){showDiningGallery();return}
 const tvGroup=event.target.closest('[data-show-tv]');if(tvGroup){showTVGallery();return}
 const salonGroup=event.target.closest('[data-show-salons]');if(salonGroup){showSalonGallery();return}
 const buffetGroup=event.target.closest('[data-show-buffets]');if(buffetGroup){showBuffetGallery();return}
 const applianceGroup=event.target.closest('[data-show-appliances]');if(applianceGroup){showApplianceGallery();return}
 const salonTablesGroup=event.target.closest('[data-show-salon-tables]');if(salonTablesGroup){showSalonTablesGallery();return}
  const lampsGroup=event.target.closest('[data-show-lamps]');if(lampsGroup){showLampGallery();return}
 const vitrineGroup=event.target.closest('[data-show-vitrines]');if(vitrineGroup){showVitrineGallery();return}
 const wardrobeGroup=event.target.closest('[data-show-wardrobes]');if(wardrobeGroup){showWardrobeGallery();return}
 const diningAdd=event.target.closest('[data-dining-add]');if(diningAdd){const p=PRODUCTS.find(x=>x.id===diningAdd.dataset.diningAdd);const option=$(`#dining-option-${diningAdd.dataset.diningAdd}`).value;if(p){addToCart(p.id,option);showToast(`${p.name} ajouté au panier`)}return}
 const tvAdd=event.target.closest('[data-tv-add]');if(tvAdd){const p=PRODUCTS.find(x=>x.id===tvAdd.dataset.tvAdd);const option=$(`#tv-option-${tvAdd.dataset.tvAdd}`).value;if(p){addToCart(p.id,option);showToast(`${p.name} ajouté au panier`)}return}
 const salonAdd=event.target.closest('[data-salon-add]');if(salonAdd){const p=PRODUCTS.find(x=>x.id===salonAdd.dataset.salonAdd);if(p){addToCart(p.id,p.options[0]);showToast(`${p.name} ajouté au panier`)}return}
 const buffetAdd=event.target.closest('[data-buffet-add]');if(buffetAdd){const p=PRODUCTS.find(x=>x.id===buffetAdd.dataset.buffetAdd);if(p){addToCart(p.id,p.options[0]);showToast(`${p.name} ajouté au panier`)}return}
 const storageAdd=event.target.closest('[data-storage-add]');if(storageAdd){const p=PRODUCTS.find(x=>x.id===storageAdd.dataset.storageAdd);if(p){addToCart(p.id,p.options[0]);showToast(`${p.name} ajouté au panier`)}return}
 const wardrobeAdd=event.target.closest('[data-wardrobe-add]');if(wardrobeAdd){const p=PRODUCTS.find(x=>x.id===wardrobeAdd.dataset.wardrobeAdd);const option=$(`#wardrobe-option-${wardrobeAdd.dataset.wardrobeAdd}`).value;if(p){addToCart(p.id,option);showToast(`${p.name} ajouté au panier`)}return}
 const details=event.target.closest('[data-details]');if(details){showProduct(details.dataset.details);return}
 const add=event.target.closest('[data-add]');if(add){addToCart(add.dataset.add);return}
 const qty=event.target.closest('[data-qty]');if(qty){updateQuantity(qty.dataset.id,qty.dataset.option,Number(qty.dataset.qty));return}
 const remove=event.target.closest('[data-remove]');if(remove){removeLine(remove.dataset.remove,remove.dataset.option);return}
 if(event.target.closest('#cartOpen')){openCart();return}
 if(event.target.closest('[data-close]')){closeDialogs();return}
 if(event.target===$('#overlay')){closeDialogs();return}
 if(event.target.closest('#checkoutButton')){prepareOrder();return}
 if(event.target.closest('#resetFilters')){$('#searchInput').value='';$('#sortSelect').value='featured';setCategory('all');return}
});
$('#searchInput').addEventListener('input',()=>{renderSearchResults();if(!$('#searchInput').value.trim())renderProducts()});
$('#searchInput').addEventListener('focus',()=>{if($('#searchInput').value.trim())renderSearchResults()});
document.addEventListener('click',event=>{if(event.target.closest('#closeSearchResults')){$('#searchInput').value='';renderSearchResults();renderProducts();$('#searchInput').focus();return}const searchOrder=event.target.closest('[data-search-order]');if(searchOrder){showProduct(searchOrder.dataset.searchOrder);return}const searchOpen=event.target.closest('[data-search-open]');if(searchOpen){showProduct(searchOpen.dataset.searchOpen);return}});
$('#sortSelect').addEventListener('change',renderProducts);
$('#orderForm').addEventListener('submit',handleOrder);
document.addEventListener('keydown',event=>{if(event.key==='Escape'){if($('#searchInput').value.trim()){$('#searchInput').value='';renderSearchResults();renderProducts()}if(!$('#overlay').hidden)closeDialogs();}if(event.key==='Tab'&&!$('#overlay').hidden){const active=$('#cartDrawer').classList.contains('open')?$('#cartDrawer'):!$('#orderModal').hidden?$('#orderModal'):$('#productModal');const focusables=$$('button:not(:disabled),input,select,textarea,a[href]',active).filter(el=>el.offsetParent!==null);if(!focusables.length)return;const first=focusables[0],last=focusables[focusables.length-1];if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus()}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus()}}});
$('#year').textContent=new Date().getFullYear();
renderProducts();renderCart();
