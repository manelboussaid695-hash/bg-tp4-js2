"use strict";

// Insère une nouvelle ligne à la fin du tableau
function doInsertRowTable(num, nom, prenom, points) {
    // Récupérer le corps du tableau
    const table = document.getElementById("table_body");

    // Créer la ligne et lui affecter la classe "row"
    const row = document.createElement("tr");
    row.setAttribute("class", "row");

    // Créer les 5 colonnes
    const col1 = document.createElement("td");
    const col2 = document.createElement("td");
    const col3 = document.createElement("td");
    const col4 = document.createElement("td");
    const col5 = document.createElement("td");

    // Remplir le contenu des colonnes
    col1.innerText = num;
    col2.innerText = nom;
    col3.innerText = prenom;
    col4.innerText = points;

    // La dernière colonne contient une checkbox
    const chkbox = document.createElement("input");
    chkbox.setAttribute("type", "checkbox");
    col5.append(chkbox);

    // Affecter les classes CSS
    col1.setAttribute("class", "col_number");
    col2.setAttribute("class", "col_text");
    col3.setAttribute("class", "col_text");
    col4.setAttribute("class", "col_number");
    col5.setAttribute("class", "col_chkbox");

    // Ajouter les colonnes à la ligne, puis la ligne au tableau
    row.append(col1, col2, col3, col4, col5);
    table.append(row);
}

/*
  Question : après actualisation, les lignes ajoutées disparaissent.
  Explication : les modifications faites par JavaScript ne touchent que le DOM
  en mémoire du navigateur. Le fichier index.html n'est pas modifié, donc au
  rechargement la page est reconstruite à partir du HTML d'origine.
*/
