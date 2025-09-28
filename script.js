// recuperation du form et du tableau
const form = document.getElementById('noteForm');
const resultTable = document.getElementById('resultTable');

// creation de l'evenement avec la manipulation des inputs
form.addEventListener("submit" , function(event) {
    event.preventDefault();

const matiere = document.getElementById('matiere').value;
const devoir = parseFloat(document.getElementById('devoir').value);
const examen = parseFloat(document.getElementById('examen').value);

const final = (devoir + 2 * examen) / 3;
let appreciation = '';
    if (final >= 16) {
        appreciation = "Très Bien";
    } else if (final >= 14) {
        appreciation = "Bien";
    } else if (final >= 12) {
        appreciation = "Assez Bien";
    } else if (final >= 10) {
        appreciation = "Passable";
    } else {
        appreciation = "Insuffisant";
    }
// ajouter des informations dans le tableau
const newRow = document.createElement('tr');
newRow.innerHTML = `
    <td>${matiere}</td>
    <td>${devoir.toFixed(2)}</td>
    <td>${examen.toFixed(2)}</td>
    <td>${final.toFixed(2)}</td>
    <td>${appreciation}</td>
`;
resultTable.querySelector('tbody').appendChild(newRow);
// reinitialiser le form
form.reset();

})
