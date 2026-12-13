/* ==========================================================
   quiz.js : logique du quiz (page pages/quiz.html)
   - Chaque question a une bonne réponse (index 0 à 3 de l'option)
   - Au clic sur "Valider", on calcule la note et on affiche
     la liste des réponses correctes.
   ========================================================== */

// Tableau des questions : id = nom des boutons radio dans le HTML,
// bonne = valeur (0 à 3) de la bonne option, reponse = texte affiché dans la correction
const questions = [
  { id: "q1",  bonne: 1, texte: "Quel langage structure le contenu d'une page web ?", reponse: "HTML" },
  { id: "q2",  bonne: 2, texte: "Symbole d'une classe en CSS", reponse: ". (point)" },
  { id: "q3",  bonne: 2, texte: "Balise sémantique du menu de navigation", reponse: "<nav>" },
  { id: "q4",  bonne: 0, texte: "Balise du contenu principal", reponse: "<main>" },
  { id: "q5",  bonne: 0, texte: "Propriété CSS de la couleur du texte", reponse: "color" },
  { id: "q6",  bonne: 1, texte: "Mot-clé d'une variable modifiable en JavaScript", reponse: "let" },
  { id: "q7",  bonne: 0, texte: "Méthode de sélection par id", reponse: "getElementById()" },
  { id: "q8",  bonne: 1, texte: "Balise pour insérer une image", reponse: "<img>" },
  { id: "q9",  bonne: 1, texte: "Attribut de <link> pour le fichier CSS", reponse: "href" },
  { id: "q10", bonne: 2, texte: "Classe Bootstrap du conteneur centré", reponse: ".container" }
];

const POINTS = 2; // points par bonne réponse (10 questions x 2 = note sur 20)

// Récupération des éléments de la page par leur id
const form = document.getElementById("quizForm");
const resultat = document.getElementById("resultat");

// ----- Validation du quiz -----
form.addEventListener("submit", function (e) {
  e.preventDefault(); // empêche le rechargement de la page

  let note = 0;
  let corrections = "<ul class='list-group mt-3'>";

  // On parcourt chaque question pour vérifier la réponse du visiteur
  questions.forEach(function (q, i) {
    // Option cochée pour cette question (null si aucune)
    const choix = form.querySelector('input[name="' + q.id + '"]:checked');
    const juste = choix !== null && Number(choix.value) === q.bonne;

    if (juste) note += POINTS; // bonne réponse : on ajoute les points

    // Les symboles < et > sont remplacés pour s'afficher comme texte (ex. <nav>)
    const rep = q.reponse.replace(/</g, "&lt;").replace(/>/g, "&gt;");

    // Une ligne verte (juste) ou rouge (fausse) avec la bonne réponse
    corrections += "<li class='list-group-item " + (juste ? "list-group-item-success" : "list-group-item-danger") + "'>" +
      (juste ? "✔ " : "✘ ") + "<strong>Q" + (i + 1) + " :</strong> " + q.texte + " → <strong>" + rep + "</strong></li>";
  });

  corrections += "</ul>";

  // Affichage de la note + de la liste des réponses correctes
  resultat.innerHTML = "<h3 class='text-center'>Votre note : " + note + " / " + questions.length * POINTS + "</h3>" +
    "<h5 class='mt-3'>Réponses correctes :</h5>" + corrections;

  resultat.scrollIntoView({ behavior: "smooth" }); // défile jusqu'au résultat
});

// ----- Bouton "Recommencer" : vide le formulaire et le résultat -----
document.getElementById("btnRecommencer").addEventListener("click", function () {
  form.reset();
  resultat.innerHTML = "";
  window.scrollTo({ top: 0, behavior: "smooth" });
});
