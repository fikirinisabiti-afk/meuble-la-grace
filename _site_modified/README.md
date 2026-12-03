# MEUBLE LA GRÂCE — prototype e-commerce

Prototype front-end responsive en HTML, CSS et JavaScript vanilla. Les photos fournies sont rangées dans `assets/images/`.

## Démarrer

Depuis le dossier du projet dans VS Code, ouvrez le terminal et lancez :

```bash
python -m http.server 5500
```

Puis ouvrez http://localhost:5500 dans votre navigateur. Arrêtez le serveur avec `Ctrl + C`.

## Personnalisation indispensable avant publication

- Ouvrir `js/app.js` et renseigner `CONFIG.whatsappNumber` avec le numéro WhatsApp professionnel au format international, sans `+`, espaces ni tirets.
- Vérifier chaque prix, dimension, finition, disponibilité et modalité de livraison dans `PRODUCTS`. Les prix non communiqués sont volontairement indiqués « Sur demande ».
- Remplacer/compléter les photos dans `assets/images/` et les chemins correspondants dans `PRODUCTS`.
- Ajouter une politique de confidentialité, conditions générales de vente, mentions légales et coordonnées officielles avant mise en ligne.

## Organisation du catalogue

Le catalogue est affiché dans cet ordre : matelas orthopédiques, matelas Complast semi-orthopédiques, lits métalliques et en bois, tables et chaises, puis rangements et autres meubles. Les liens Facebook et Instagram s’ouvrent dans un nouvel onglet uniquement après un clic : aucune redirection automatique ne quitte la boutique. Remplacez les deux URL génériques du pied de page dans `index.html` par les adresses officielles de vos pages.

## Fonctionnalités du prototype

- Navigation responsive, recherche, filtres et tri.
- Fiche produit avec choix d'option.
- Panier persistant dans le navigateur, quantités, suppression et sous-total des articles dont le prix est connu.
- Formulaire de demande et génération d'un récapitulatif WhatsApp lorsque le numéro est configuré.

## Limites de sécurité et de production

Ce prototype est un front-end : il ne traite aucun paiement et ne possède ni compte client, ni base de données, ni gestion de stock côté serveur. `localStorage` n'est pas un stockage sécurisé pour des données sensibles. Ne collectez pas de données de paiement dans ce site. Pour une vraie boutique, connecter un backend avec validation serveur, HTTPS, protections CSRF/XSS adaptées, contrôle d'accès administrateur, sauvegardes, journalisation et fournisseur de paiement agréé.


Modification de la collection : les quatre articles détaillés (miroir, meuble à vin, table basse et table TV) ont été regroupés en deux salons complets : modèle bois à 2 550 $ et modèle noir à 2 550 $. Les deux buffets à 850 $ sont conservés.
