// Lancer avec : node --test
const test = require("node:test");
const assert = require("node:assert");
const { evaluer, genererCode, COULEURS, LONGUEUR_CODE } = require("../script/regles.js");

test("code trouvé : 4 bien placés", () => {
  assert.deepStrictEqual(evaluer(["rouge", "bleu", "vert", "jaune"], ["rouge", "bleu", "vert", "jaune"]), { bienPlaces: 4, malPlaces: 0 });
});

test("bonnes couleurs, toutes mal placées", () => {
  assert.deepStrictEqual(evaluer(["rouge", "bleu", "vert", "jaune"], ["jaune", "vert", "bleu", "rouge"]), { bienPlaces: 0, malPlaces: 4 });
});

test("aucune couleur commune", () => {
  assert.deepStrictEqual(evaluer(["rouge", "bleu", "vert", "jaune"], ["orange", "orange", "violet", "violet"]), { bienPlaces: 0, malPlaces: 0 });
});

test("couleurs répétées : chaque pion ne compte qu'une fois", () => {
  assert.deepStrictEqual(evaluer(["rouge", "rouge", "bleu", "bleu"], ["rouge", "bleu", "rouge", "vert"]), { bienPlaces: 1, malPlaces: 2 });
  assert.deepStrictEqual(evaluer(["rouge", "bleu", "bleu", "bleu"], ["bleu", "rouge", "rouge", "rouge"]), { bienPlaces: 0, malPlaces: 2 });
  assert.deepStrictEqual(evaluer(["vert", "vert", "vert", "vert"], ["vert", "rouge", "rouge", "rouge"]), { bienPlaces: 1, malPlaces: 0 });
});

test("le code généré a la bonne longueur et des couleurs valides", () => {
  const ids = COULEURS.map((c) => c.id);
  for (let i = 0; i < 200; i++) {
    const code = genererCode();
    assert.strictEqual(code.length, LONGUEUR_CODE);
    code.forEach((id) => assert.ok(ids.includes(id)));
  }
});
