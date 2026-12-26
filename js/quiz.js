const questions = [
    { id: "q1", bonne: 1, texte: "Langage pour structurer une page web", reponse: "HTML" },
    { id: "q2", bonne: 2, texte: "Symbole d'une classe CSS", reponse: ". (point)" },
    { id: "q3", bonne: 2, texte: "Balise du menu de navigation", reponse: "&lt;nav&gt;" },
    { id: "q4", bonne: 0, texte: "Balise du contenu principal", reponse: "&lt;main&gt;" },
    { id: "q5", bonne: 0, texte: "Couleur du texte en CSS", reponse: "color" },
    { id: "q6", bonne: 1, texte: "Variable modifiable en JavaScript", reponse: "let" },
    { id: "q7", bonne: 0, texte: "Sélectionner un élément par id", reponse: "getElementById()" },
    { id: "q8", bonne: 1, texte: "Balise pour une image", reponse: "&lt;img&gt;" },
    { id: "q9", bonne: 1, texte: "Attribut du lien CSS", reponse: "href" },
    { id: "q10", bonne: 2, texte: "Conteneur Bootstrap", reponse: ".container" }
];

let form = document.getElementById("quizForm");
let resultat = document.getElementById("resultat");

form.onsubmit = function(e) {
    e.preventDefault();

    let note = 0;
    let correction = "";

    for (let i = 0; i < questions.length; i++) {
        let q = questions[i];

        let choix = form.querySelector(
            'input[name="' + q.id + '"]:checked'
        );

        if (choix != null && choix.value == q.bonne) {
            note = note + 2;
            correction += "<p class='text-success'>✔ Q" + (i + 1) + " : " + q.texte + " - " + q.reponse + "</p>";
        } else {
            correction += "<p class='text-danger'>✘ Q" + (i + 1) + " : " + q.texte + " - Réponse : " + q.reponse + "</p>";
        }
    }

    resultat.innerHTML = "<h3>Votre note : " + note + " / 20</h3>" + correction;
};

document.getElementById("btnRecommencer").onclick = function() {
    form.reset();
    resultat.innerHTML = "";
};