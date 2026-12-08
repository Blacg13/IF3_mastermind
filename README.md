# Mastermind

Jeu de déduction en HTML, CSS et JavaScript vanilla, réalisé pendant la formation Interface3.

**[▶ Jouer en ligne](https://blacg13.github.io/IF3_mastermind/)**

![Une partie en cours sur ordinateur](captures/partie-ordinateur.png)

## Règles

- L'ordinateur cache un code de **4 couleurs** parmi 6. Une couleur peut apparaître plusieurs fois.
- Tu as **10 essais** pour le trouver.
- Après chaque essai, deux types d'indices s'affichent :
  - ⚫ **bien placé** : bonne couleur, bonne position ;
  - ⚪ **mal placé** : bonne couleur, mauvaise position.

## Commandes

| Action | Souris / tactile | Clavier |
| --- | --- | --- |
| Choisir une couleur | Cliquer sur la couleur | <kbd>1</kbd> à <kbd>6</kbd> |
| Effacer la dernière couleur | Bouton « Effacer » | <kbd>Retour arrière</kbd> |
| Valider l'essai | Bouton « Valider » | <kbd>Entrée</kbd> |
| Rejouer | Bouton « Rejouer » | <kbd>Entrée</kbd> ou <kbd>Échap</kbd> |

## Accessibilité

- Chaque couleur porte aussi un symbole (● ■ ▲ ★ ◆ ✚), pour jouer sans distinguer les couleurs.
- Tout se joue au clavier, avec un focus visible.
- Les résultats de chaque essai sont annoncés aux lecteurs d'écran.
- La mise en page s'adapte aux téléphones.

<img src="captures/partie-mobile.png" alt="Le jeu sur un téléphone" width="280">

## Lancer le projet

Aucune installation : ouvrir `index.html` dans un navigateur suffit.

Les règles du jeu (`script/regles.js`) ont des tests automatiques, à lancer avec Node.js 18 ou plus récent :

```sh
node --test
```

## Structure

```
index.html          page du jeu
style/global.css    mise en forme et responsive
script/regles.js    règles : génération du code et calcul des indices
script/main.js      interface : affichage, clics et clavier
tests/              tests des règles
```
