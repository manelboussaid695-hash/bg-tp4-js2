"use strict";

// Compteur du nombre de lignes et total des points
let lignes = 0;
let total_points = 0;

// Tableau d'objets contenant les personnes
const persons = [
    { nom: "nom-1", prenom: "prenom-1", points: 5 },
    { nom: "nom-2", prenom: "prenom-2", points: 10 },
    { nom: "nom-3", prenom: "prenom-3", points: 15 }
];

init();

// Parcourt le tableau persons et insère chaque personne
function init() {
    for (const person of persons) {
        doInsert(person.nom, person.prenom, person.points);
    }
}

// Lit le formulaire, vérifie la saisie puis ajoute la personne
function doNewData() {
    const elt_nom = document.getElementById("form_nom");
    const elt_prenom = document.getElementById("form_prenom");
    const elt_points = document.getElementById("form_points");

    const nom = elt_nom.value.trim();
    const prenom = elt_prenom.value.trim();
    // parseInt convertit le texte saisi en entier
    const points = parseInt(elt_points.value);

    // Saisie contrôlée : aucun champ ne doit être vide
    if (nom === "" || prenom === "" || Number.isNaN(points)) {
        window.alert("Formulaire incomplet !");
    } else {
        doInsert(nom, prenom, points);
        persons.push({ nom: nom, prenom: prenom, points: points });

        // Vider les champs pour une nouvelle saisie
        elt_nom.value = "";
        elt_prenom.value = "";
        elt_points.value = "";
    }
}

// Met à jour les compteurs, insère la ligne puis rafraîchit le résumé
function doInsert(nom, prenom, points) {
    total_points += points;
    lignes++;
    const num = lignes;
    doInsertRowTable(num, nom, prenom, points);
    update_summary();
}

// Insère une nouvelle ligne à la fin du tableau
function doInsertRowTable(num, nom, prenom, points) {
    const table = document.getElementById("table_body");

    const row = document.createElement("tr");
    row.setAttribute("class", "row");

    const col1 = document.createElement("td");
    const col2 = document.createElement("td");
    const col3 = document.createElement("td");
    const col4 = document.createElement("td");
    const col5 = document.createElement("td");

    col1.innerText = num;
    col2.innerText = nom;
    col3.innerText = prenom;
    col4.innerText = points;

    const chkbox = document.createElement("input");
    chkbox.setAttribute("type", "checkbox");
    col5.append(chkbox);

    col1.setAttribute("class", "col_number");
    col2.setAttribute("class", "col_text");
    col3.setAttribute("class", "col_text");
    col4.setAttribute("class", "col_number");
    col5.setAttribute("class", "col_chkbox");

    row.append(col1, col2, col3, col4, col5);
    table.append(row);
}

// Met à jour l'espace résumé (nombre de lignes et total des points)
function update_summary() {
    const element_lignes = document.getElementById("p1");
    const element_points = document.getElementById("p3");

    element_lignes.innerText = lignes + " ligne(s)";
    element_points.innerText = "Total point(s)= " + total_points;
}

// Affiche le contenu du tableau persons dans la console
function consoleTableau() {
    console.log(persons);
}
