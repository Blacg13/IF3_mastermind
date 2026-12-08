// Interface du jeu : affichage, clics et clavier. Les règles sont dans regles.js.

const PALETTE = document.querySelector("#palette");
const ESSAI_COURANT = document.querySelector("#essai-courant");
const NUMERO_ESSAI = document.querySelector("#numero-essai");
const BOUTON_EFFACER = document.querySelector("#effacer");
const BOUTON_VALIDER = document.querySelector("#valider");
const STATUT = document.querySelector("#statut");
const LISTE_ESSAIS = document.querySelector("#liste-essais");
const AUCUN_ESSAI = document.querySelector("#aucun-essai");
const DIALOGUE_FIN = document.querySelector("#fin");
const TITRE_FIN = document.querySelector("#titre-fin");
const MESSAGE_FIN = document.querySelector("#message-fin");
const SOLUTION = document.querySelector("#solution");
const BOUTON_REJOUER = document.querySelector("#rejouer");

let secret = [];
let essai = [];
let essaisJoues = 0;
let partieFinie = false;

// Symbole de chaque couleur, dessiné en SVG pour être parfaitement centré
// dans le pion (les caractères ● ■ ▲… ne le sont pas, selon la police).
const FORMES = {
  rouge: '<circle r="6" />',
  bleu: '<rect x="-5.5" y="-5.5" width="11" height="11" />',
  vert: '<polygon points="0,-6.5 7,5.5 -7,5.5" />',
  jaune: '<polygon points="0.00,-6.90 1.82,-1.91 7.13,-1.72 2.95,1.56 4.41,6.67 0.00,3.70 -4.41,6.67 -2.95,1.56 -7.13,-1.72 -1.82,-1.91" />',
  violet: '<polygon points="0,-7.5 7.5,0 0,7.5 -7.5,0" />',
  orange: '<path d="M-2,-7H2V-2H7V2H2V7H-2V2H-7V-2H-2Z" />',
};

function symbole(id) {
  return `<svg class="symbole" viewBox="-9 -9 18 18" aria-hidden="true" focusable="false">${FORMES[id]}</svg>`;
}

const couleurParId = (id) => COULEURS.find((c) => c.id === id);

/** Crée un pion coloré (élément de liste) pour une couleur, ou un emplacement vide. */
function creerPion(id) {
  const li = document.createElement("li");
  li.className = "pion";
  if (id) {
    const couleur = couleurParId(id);
    li.classList.add(`couleur-${id}`);
    li.innerHTML = `${symbole(id)}<span class="sr-only">${couleur.nom}</span>`;
  } else {
    li.classList.add("vide");
    li.innerHTML = `<span class="sr-only">Vide</span>`;
  }
  return li;
}

function remplirRangee(liste, couleurs) {
  liste.replaceChildren(...couleurs.map(creerPion));
}

function texteIndices({ bienPlaces, malPlaces }) {
  const pluriel = (n, mot) => `${n} ${mot}${n > 1 ? "s" : ""}`;
  return `${pluriel(bienPlaces, "bien placé")}, ${pluriel(malPlaces, "mal placé")}`;
}

function afficherEssaiCourant() {
  const cases = [];
  for (let i = 0; i < LONGUEUR_CODE; i++) cases.push(essai[i] || null);
  remplirRangee(ESSAI_COURANT, cases);
  BOUTON_VALIDER.disabled = partieFinie || essai.length < LONGUEUR_CODE;
  BOUTON_EFFACER.disabled = partieFinie || essai.length === 0;
  NUMERO_ESSAI.textContent = partieFinie ? essaisJoues : essaisJoues + 1;
}

function ajouterCouleur(id) {
  if (partieFinie || essai.length >= LONGUEUR_CODE) return;
  essai.push(id);
  STATUT.textContent = "";
  afficherEssaiCourant();
}

function effacerCouleur() {
  if (partieFinie || essai.length === 0) return;
  essai.pop();
  afficherEssaiCourant();
}

function ajouterAHistorique(couleurs, resultat) {
  const ligne = document.createElement("li");
  ligne.className = "ligne-essai";

  const numero = document.createElement("span");
  numero.className = "numero";
  numero.textContent = essaisJoues;

  const rangee = document.createElement("ol");
  rangee.className = "rangee petite";
  remplirRangee(rangee, couleurs);

  const indices = document.createElement("div");
  indices.className = "indices";
  indices.setAttribute("aria-label", texteIndices(resultat));
  indices.setAttribute("role", "img");
  for (let i = 0; i < LONGUEUR_CODE; i++) {
    const pion = document.createElement("span");
    pion.className = "pion-indice";
    if (i < resultat.bienPlaces) pion.classList.add("bien");
    else if (i < resultat.bienPlaces + resultat.malPlaces) pion.classList.add("mal");
    indices.append(pion);
  }

  ligne.append(numero, rangee, indices);
  LISTE_ESSAIS.prepend(ligne);
  AUCUN_ESSAI.hidden = true;
}

function valider() {
  if (partieFinie || essai.length < LONGUEUR_CODE) return;

  essaisJoues++;
  const resultat = evaluer(secret, essai);
  ajouterAHistorique(essai, resultat);
  STATUT.textContent = `Essai ${essaisJoues} : ${texteIndices(resultat)}.`;
  essai = [];

  if (resultat.bienPlaces === LONGUEUR_CODE) {
    terminer(true);
  } else if (essaisJoues >= ESSAIS_MAX) {
    terminer(false);
  }
  afficherEssaiCourant();
}

function terminer(gagne) {
  partieFinie = true;
  TITRE_FIN.textContent = gagne ? "Bravo, tu as gagné !" : "Perdu…";
  MESSAGE_FIN.textContent = gagne
    ? `Tu as trouvé le code en ${essaisJoues} essai${essaisJoues > 1 ? "s" : ""}.`
    : `Tu as utilisé tes ${ESSAIS_MAX} essais.`;
  remplirRangee(SOLUTION, secret);
  DIALOGUE_FIN.showModal();
  BOUTON_REJOUER.focus();
}

function nouvellePartie() {
  secret = genererCode();
  essai = [];
  essaisJoues = 0;
  partieFinie = false;
  LISTE_ESSAIS.replaceChildren();
  AUCUN_ESSAI.hidden = false;
  STATUT.textContent = "Nouvelle partie : à toi de jouer !";
  if (DIALOGUE_FIN.open) DIALOGUE_FIN.close();
  afficherEssaiCourant();
}

// Boutons de la palette (un par couleur, avec son raccourci clavier).
COULEURS.forEach((couleur, index) => {
  const bouton = document.createElement("button");
  bouton.type = "button";
  bouton.className = `bouton-couleur couleur-${couleur.id}`;
  bouton.innerHTML = `${symbole(couleur.id)}<span class="raccourci" aria-hidden="true">${index + 1}</span>`;
  bouton.setAttribute("aria-label", `${couleur.nom} (touche ${index + 1})`);
  bouton.addEventListener("click", () => ajouterCouleur(couleur.id));
  PALETTE.append(bouton);
});

BOUTON_EFFACER.addEventListener("click", effacerCouleur);
BOUTON_VALIDER.addEventListener("click", valider);
function rejouer() {
  nouvellePartie();
  // Le focus revient sur le titre de la saisie : Tab mène à la palette,
  // et Entrée reste disponible pour valider.
  document.querySelector("#titre-saisie").focus();
}

BOUTON_REJOUER.addEventListener("click", rejouer);
// Fermer la fenêtre de fin avec Échap relance aussi une partie.
DIALOGUE_FIN.addEventListener("cancel", (e) => {
  e.preventDefault();
  rejouer();
});

document.addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey || DIALOGUE_FIN.open) return;
  const chiffre = Number(e.key);
  if (chiffre >= 1 && chiffre <= COULEURS.length) {
    ajouterCouleur(COULEURS[chiffre - 1].id);
  } else if (e.key === "Backspace") {
    e.preventDefault();
    effacerCouleur();
  } else if (e.key === "Enter" && !e.target.closest("button, summary")) {
    // Sur un bouton, Entrée garde son comportement normal (cliquer ce bouton).
    // preventDefault évite que la même touche « clique » aussi sur Rejouer,
    // qui reçoit le focus quand la partie se termine.
    e.preventDefault();
    valider();
  }
});

nouvellePartie();
