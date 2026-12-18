"use strict";

// Compteur du nombre de lignes et total des points
let lignes = 0;
let total_points = 0;

// Indice de la personne en cours de modification (-1 = aucune)
let editIndex = -1;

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

// Lit le formulaire, vérifie la saisie puis ajoute (ou modifie) la personne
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
        return;
    }

    if (editIndex === -1) {
        // Ajout normal
        doInsert(nom, prenom, points);
        persons.push({ nom: nom, prenom: prenom, points: points });
    } else {
        // Mode modification
        saveEdit(nom, prenom, points);
    }

    // Vider les champs pour une nouvelle saisie
    elt_nom.value = "";
    elt_prenom.value = "";
    elt_points.value = "";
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

// Supprime les lignes cochées du tableau et de persons
function deleteRow() {
    // 1. Tableau vide
    if (lignes === 0) {
        window.alert("Le tableau est vide !");
        return;
    }

    // 2. Récupérer le tableau et les checkbox cochées
    const table = document.querySelector("#table_body");
    const checked = table.querySelectorAll(".col_chkbox input:checked");

    // 3. Aucune ligne sélectionnée
    if (checked.length === 0) {
        window.alert("Sélectionnez au moins une ligne !");
        return;
    }

    // 4. Confirmation
    if (!window.confirm("Voulez-vous vraiment supprimer " + checked.length + " ligne(s) ?")) {
        return;
    }

    // 5. Récupérer toutes les lignes
    const rows = table.querySelectorAll("tr");

    // 6. Parcours à l'envers pour que les indices de persons restent valides
    for (let i = rows.length - 1; i >= 0; i--) {
        const chkbox = rows[i].querySelector(".col_chkbox input");
        if (chkbox.checked) {
            const points = parseInt(rows[i].cells[3].innerText);
            total_points -= points;
            lignes--;
            rows[i].remove();
            persons.splice(i, 1);
        }
    }

    // On annule une éventuelle modification en cours
    cancelEdit();

    // 7. Message de succès et mise à jour du résumé
    renumberRows();
    document.getElementById("select_all").checked = false;
    window.alert("Suppression effectuée avec succès !");
    update_summary();
}

// Renumérote la colonne N° après une suppression
function renumberRows() {
    const rows = document.querySelectorAll("#table_body tr");
    rows.forEach(function (row, index) {
        row.cells[0].innerText = index + 1;
    });
}

/* ===================== Fonctionnalités supplémentaires ===================== */

// 1) Tout sélectionner / tout désélectionner (lignes visibles uniquement)
function selectAll() {
    const state = document.getElementById("select_all").checked;
    const rows = document.querySelectorAll("#table_body tr");
    for (const row of rows) {
        if (row.style.display !== "none") {
            row.querySelector(".col_chkbox input").checked = state;
        }
    }
}

// 2) Recherche : n'affiche que les lignes dont le nom ou le prénom contient le texte saisi
function doSearch() {
    const text = document.getElementById("search").value.trim().toLowerCase();
    const rows = document.querySelectorAll("#table_body tr");
    for (const row of rows) {
        const nom = row.cells[1].innerText.toLowerCase();
        const prenom = row.cells[2].innerText.toLowerCase();
        if (nom.includes(text) || prenom.includes(text)) {
            row.style.display = "";
        } else {
            row.style.display = "none";
        }
    }
}

// 3) Modification : charge la ligne cochée dans le formulaire
function editRow() {
    const rows = document.querySelectorAll("#table_body tr");
    const selected = [];
    rows.forEach(function (row, index) {
        if (row.querySelector(".col_chkbox input").checked) {
            selected.push(index);
        }
    });

    if (selected.length !== 1) {
        window.alert("Sélectionnez exactement une ligne à modifier !");
        return;
    }

    editIndex = selected[0];
    const person = persons[editIndex];
    document.getElementById("form_nom").value = person.nom;
    document.getElementById("form_prenom").value = person.prenom;
    document.getElementById("form_points").value = person.points;

    // Le bouton Ajouter devient Enregistrer
    document.getElementById("btn_add").innerText = "Enregistrer";
}

// Enregistre la modification dans persons et dans le DOM
function saveEdit(nom, prenom, points) {
    const row = document.querySelectorAll("#table_body tr")[editIndex];

    // Ajuster le total avec la différence de points
    total_points += points - persons[editIndex].points;

    persons[editIndex] = { nom: nom, prenom: prenom, points: points };
    row.cells[1].innerText = nom;
    row.cells[2].innerText = prenom;
    row.cells[3].innerText = points;
    row.querySelector(".col_chkbox input").checked = false;

    cancelEdit();
    update_summary();
}

// Quitte le mode modification
function cancelEdit() {
    editIndex = -1;
    document.getElementById("btn_add").innerText = "Ajouter";
}

/*
  Question (étape 6) : après actualisation, les lignes supprimées réapparaissent.
  Le tableau persons est déclaré dans script.js et vit uniquement en mémoire :
  au rechargement, le script est réexécuté et persons retrouve ses valeurs
  initiales. Pour conserver les données il faudrait un stockage
  (localStorage, base de données côté serveur...).

  Question (étape 7) : dans l'onglet Network, le fichier script.js est visible
  en entier. Tout code JavaScript côté client est envoyé au navigateur, donc
  lisible par n'importe qui. Il ne faut jamais y mettre d'informations
  sensibles (mots de passe, clés d'API...) : elles doivent rester côté serveur.
*/
