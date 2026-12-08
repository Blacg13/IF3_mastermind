// Règles du jeu, sans aucun accès au DOM (testables avec Node).

const COULEURS = [
  { id: "rouge", nom: "Rouge", symbole: "●" },
  { id: "bleu", nom: "Bleu", symbole: "■" },
  { id: "vert", nom: "Vert", symbole: "▲" },
  { id: "jaune", nom: "Jaune", symbole: "★" },
  { id: "violet", nom: "Violet", symbole: "◆" },
  { id: "orange", nom: "Orange", symbole: "✚" },
];

const LONGUEUR_CODE = 4;
const ESSAIS_MAX = 10;

/** Tire un code secret au hasard (les couleurs peuvent se répéter). */
function genererCode(hasard = Math.random) {
  const code = [];
  for (let i = 0; i < LONGUEUR_CODE; i++) {
    code.push(COULEURS[Math.floor(hasard() * COULEURS.length)].id);
  }
  return code;
}

/**
 * Compare un essai au code secret.
 * bienPlaces : bonne couleur au bon endroit.
 * malPlaces : bonne couleur au mauvais endroit (chaque pion ne compte qu'une fois).
 */
function evaluer(secret, essai) {
  let bienPlaces = 0;
  const restantsSecret = {};
  const restantsEssai = {};

  for (let i = 0; i < secret.length; i++) {
    if (essai[i] === secret[i]) {
      bienPlaces++;
    } else {
      restantsSecret[secret[i]] = (restantsSecret[secret[i]] || 0) + 1;
      restantsEssai[essai[i]] = (restantsEssai[essai[i]] || 0) + 1;
    }
  }

  let malPlaces = 0;
  for (const couleur in restantsEssai) {
    malPlaces += Math.min(restantsEssai[couleur], restantsSecret[couleur] || 0);
  }

  return { bienPlaces, malPlaces };
}

if (typeof module !== "undefined") {
  module.exports = { COULEURS, LONGUEUR_CODE, ESSAIS_MAX, genererCode, evaluer };
}
