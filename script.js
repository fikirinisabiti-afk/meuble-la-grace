// ========================================
// PANIER - MEUBLE LA GRÂCE
// ========================================


// Sélectionner les éléments du panier

const boutonsPanier = document.querySelectorAll(".btn-panier");

const nombrePanier = document.getElementById("nombre-panier");

const ouvrirPanier = document.getElementById("ouvrir-panier");

const panierModal = document.getElementById("panier-modal");

const fermerPanier = document.getElementById("fermer-panier");

const listePanier = document.getElementById("liste-panier");

const totalPanier = document.getElementById("total-panier");


// Tableau qui va contenir les produits

let panier = [];


// ========================================
// AJOUTER UN PRODUIT AU PANIER
// ========================================

boutonsPanier.forEach(function(bouton) {

    bouton.addEventListener("click", function() {

        // Récupérer les informations du produit

        const nomProduit = bouton.dataset.nom;

        const prixProduit = Number(bouton.dataset.prix);


        // Ajouter le produit dans le tableau

        panier.push({
            nom: nomProduit,
            prix: prixProduit
        });


        // Mettre à jour le panier

        afficherPanier();


        // Afficher le nombre de produits

        nombrePanier.textContent = panier.length;


        // Message de confirmation

        alert(
            nomProduit +
            " a été ajouté au panier !\nPrix : " +
            prixProduit +
            " $"
        );

    });

});


// ========================================
// OUVRIR LE PANIER
// ========================================

ouvrirPanier.addEventListener("click", function() {

    panierModal.style.display = "flex";

});


// ========================================
// FERMER LE PANIER
// ========================================

fermerPanier.addEventListener("click", function() {

    panierModal.style.display = "none";

});


// ========================================
// AFFICHER LES PRODUITS DU PANIER
// ========================================

function afficherPanier() {

    // Vider la liste actuelle

    listePanier.innerHTML = "";


    // Vérifier si le panier est vide

    if (panier.length === 0) {

        listePanier.innerHTML =
            '<p class="panier-vide">Votre panier est vide.</p>';

        totalPanier.textContent = "0 $";

        return;
    }


    // Variable pour calculer le total

    let total = 0;


    // Parcourir les produits

    panier.forEach(function(produit, index) {

        total += produit.prix;


        const element = document.createElement("div");

        element.classList.add("article-panier");


        element.innerHTML = `
            <div>
                <strong>${produit.nom}</strong>
                <p>${produit.prix} $</p>
            </div>

            <button class="supprimer-produit" data-index="${index}">
                Supprimer
            </button>
        `;


        listePanier.appendChild(element);

    });


    // Afficher le total

    totalPanier.textContent = total + " $";


    // Boutons supprimer

    const boutonsSupprimer =
        document.querySelectorAll(".supprimer-produit");


    boutonsSupprimer.forEach(function(bouton) {

        bouton.addEventListener("click", function() {

            const index = bouton.dataset.index;


            // Supprimer le produit

            panier.splice(index, 1);


            // Mettre à jour

            nombrePanier.textContent = panier.length;

            afficherPanier();

        });

    });

}