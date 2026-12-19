# Lab 2 — Collaborer avec Git et GitHub

La branche `Lab2` joue le rôle de branche principale pour cet exercice. Les fichiers du projet sont regroupés dans le dossier `Lab2/`. La branche `main` du dépôt reste inchangée.

## Exécuter et vérifier le projet

Depuis la racine du dépôt, avec Node.js installé, lancer les commandes suivantes.

```sh
git switch Lab2
git pull --ff-only origin Lab2
node Lab2/app.js
node Lab2/verifier.cjs
git log --oneline --graph -- Lab2/
```

Résultat obtenu avec Node.js 24.14.1

```text
Bonjour, Alice !
Bonjour, Bob !
Nombre de mots : 3
Lab2 7/7 OK
```

## Déroulement

1. Deux copies locales ont servi à simuler deux développeurs avec un dépôt Git partagé en local. Dans la première copie, `git fetch origin` a fait apparaître `origin/feature/compteur` sans déplacer la branche active. Son commit est resté `391eede` avant et après la commande. Ce numéro appartient à la simulation locale.
2. Sur GitHub, les deux branches sont parties du commit `1c2a3da`. Chacune a remplacé la même ligne de `app.js`. La [PR nº 1](https://github.com/oumaymabelgharib-a11y/Labs-DevOps/pull/1) a ajouté les salutations. Après auto-revue, un commentaire a été ajouté à la fonction avant la fusion `aeb2336`.
3. Sur la branche `Lab2`, `git pull --ff-only` a récupéré et intégré cette fusion par avance rapide. Sur `feature/compteur`, la commande `git merge Lab2` a ensuite provoqué un conflit. Avant la première PR, les deux fonctionnalités étaient encore isolées et cette commande n’aurait produit aucun conflit.
4. Git a indiqué `UU Lab2/app.js`. La partie sous `<<<<<<< HEAD` contenait le compteur et celle après `=======` contenait les salutations. La résolution a conservé les deux fonctions et leurs appels, puis supprimé les marqueurs. Après `git add Lab2/app.js` et `git diff --cached --check`, le commit `134f880` a enregistré la résolution.
5. La [PR nº 2](https://github.com/oumaymabelgharib-a11y/Labs-DevOps/pull/2) a intégré le compteur et les tests par le commit de fusion `0fd606f`. Le compteur initial séparait le texte sur chaque espace et comptait donc des mots vides. La version corrigée ignore les espaces superflus et accepte aussi les tabulations et retours à la ligne.
6. Après vérification des deux fusions et des sept tests, les branches de fonctionnalité ont été supprimées. Les deux PR ont fait l’objet d’une auto-revue sur un seul compte GitHub, sans approbation indépendante.
