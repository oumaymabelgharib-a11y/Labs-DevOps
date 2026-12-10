# Lab 1 — Git

## Dépôt `sandwich`

Git 2.52.0.windows.1 a servi à réaliser le lab sous PowerShell. Les commits utilisent l’identité fictive `Participant TP Git <tp-git@example.com>`, configurée dans chaque dépôt de travail.

| Commit | Modification |
| --- | --- |
| `e527857` | Création de `burger.txt` |
| `594a294` | Ajout de l’oignon au burger |
| `f107167` | Création de `hot_dog.txt` |
| `919a4a2` | Création de `jambon_beurre.txt` |
| `a341410` | Ajout du ketchup au hot-dog |
| `d9e7f98` | Ajout de la sauce au burger |

`git status` a affiché `burger.txt` comme fichier non suivi, puis comme fichier indexé après `git add`. L’ajout de l’oignon est apparu dans `git diff` avant indexation, puis dans `git diff --cached` après indexation. Pour l’ajout temporaire de `pickles`, le statut court est passé de `M ` à ` M` après `git reset burger.txt`. La restauration avec `git checkout -- burger.txt` a remis le dépôt dans un état propre.

Le checkout de `e527857` a détaché HEAD et ramené le dossier à son état initial, avec le seul fichier `burger.txt`. Le retour sur `master` a retrouvé les trois recettes et le commit `d9e7f98`.

## Synchronisation de `TP_GiT`

Le dépôt nu `remotes/TP_GiT.git` a servi à une première exécution locale. Le premier commit (`8ebef2a`) a été créé sans `-m`, avec un script temporaire fourni à Git comme éditeur de message. Il a été poussé avant le clonage de `tmp/TP_GiT`.

Après le second push, la copie `tmp/TP_GiT` était encore sur `8ebef2a`. `git pull --ff-only` l’a avancée jusqu’à `7ea99a8`. La suppression de `description.txt` a été détectée par Git, puis le fichier a été restauré avec `git checkout -- description.txt`. Les deux copies ont retrouvé le même commit et un état propre.

Le dépôt GitHub `TP_GiT` existait déjà avec un commit sur `master`. L’exercice a donc été rejoué sur la branche dédiée `lab1-synchronisation`. Après publication de `8ebef2a`, un clone GitHub a été créé dans `tmp/GitHub/TP_GiT`. Le second push a publié `7ea99a8`. Le `pull --ff-only` a récupéré ce commit, puis `git restore description.txt` a rétabli le fichier supprimé dans ce clone. [Branche GitHub](https://github.com/oumaymabelgharib-a11y/TP_GiT/tree/lab1-synchronisation)

Les sorties des commandes sont consignées dans [preuves-git.txt](preuves-git.txt) et [preuves-github.txt](preuves-github.txt).

## Branches et fusion dans `lachgar/cc`

Le commit amont `8b61ae5` contenait déjà la méthode `main` et ses trois affichages. La branche locale `master` du lab a donc été créée au commit précédent `153eaee`, où la classe `Test` existait sans cette méthode. `master-amont` conserve le sommet d’origine. Le clone filtré dans `cc-lab` matérialise le fichier Java nécessaire à l’exercice.

| Commit sur `fr-main` | Modification |
| --- | --- |
| `4eb2735` | Ajout de la méthode `main` |
| `7b3ccf7` | Ajout de `System.out.println("1");` |
| `eb79376` | Ajout de `System.out.println("2");` |
| `3008b8d` | Ajout de `System.out.println("3");` |

Le retour sur `master` a retrouvé la classe sans les ajouts. `git merge --no-ff fr-main` a ensuite créé le commit `0daa30c`, dont les deux parents sont `153eaee` et `3008b8d`. La compilation et l’exécution de `test.Test` ont produit `1`, `2` et `3` sur trois lignes, avant et après la fusion. La fusion a été effectuée localement. [Sorties des commandes et graphe](preuves-cc.txt)

## Réponses aux exercices

1. **Copie de travail** — fichiers édités sur disque, visibles avec `git status`. **Index** — contenu sélectionné via `git add` pour le prochain commit. **Dépôt** — historique enregistré, consultable avec `git log`.
2. `burger.txt` est nouveau et Git ne l’a encore ni indexé ni enregistré dans un commit.
3. `git diff` compare la copie de travail à l’index. `git diff --cached` compare l’index à HEAD. Si un fichier de configuration a été ajouté par erreur à l’index, la seconde commande révèle son contenu avant le commit.
4. La modification entre dans l’historique quand `git commit` réussit. Le commit enregistre le contenu de l’index.
5. Chaque commit crée ou modifie un seul fichier pour une action ciblée. Cela simplifie la revue et permet d’annuler une action précise.
6. Sous PowerShell, exécuter `@('saucisse','pain','moutarde') | Set-Content -Encoding UTF8 hot_dog.txt`, puis `git add hot_dog.txt`, `git commit -m "Ajout hot_dog.txt"` et `git log -1 --stat`.
7. Le fichier indexé entrera dans le prochain commit. La modification de l’autre fichier reste dans la copie de travail jusqu’à son indexation.
8. Cela permet de relire les modifications suivies avant de décider lesquelles indexer. Les nouveaux fichiers sont repérables avec `git status`.
9. `git log --graph --pretty=short` affiche les relations entre commits sous forme de graphe ASCII avec des informations de commit abrégées.
10. `git reset burger.txt` remet l’entrée de l’index à la version de HEAD et conserve la modification sur disque.
11. `git checkout -- burger.txt` recopie la version de l’index sur disque. La modification locale non indexée est écrasée.
12. Après `git add burger.txt`, exécuter `git reset -- burger.txt`, puis `git status --short` et `git diff -- burger.txt` pour vérifier que la modification existe toujours.
13. Pour remettre l’index puis la copie de travail à la version du dernier commit, exécuter `git reset -- burger.txt`, puis `git checkout -- burger.txt`.
14. `git checkout <COMMIT_ID>` charge l’état d’un commit et fait pointer HEAD directement vers lui. `git log` ne parcourt alors que ses ancêtres.
15. `git log --all` parcourt aussi les commits accessibles depuis les autres références, dont le sommet de `master`.
16. En HEAD détachée, HEAD pointe directement vers un commit. Les nouveaux commits restent sans branche et deviennent difficiles à retrouver après un retour sur une branche.
17. Exécuter `git checkout master` puis vérifier la branche et l’état des fichiers avec `git status`.
18. `git clone` configure en général le distant `origin`, les références de suivi distantes et la branche locale qui suit la branche par défaut du distant.
19. Le commit est d’abord enregistré dans le dépôt local. GitHub le reçoit quand un push transmet les objets et met à jour une branche distante.
20. `git push origin master` envoie les commits nécessaires et demande la mise à jour de la branche `master` sur `origin`.
21. `git pull` récupère les nouveautés du distant et les intègre dans la branche de la seconde copie. Dans ce lab, l’intégration s’est faite par avance rapide.
22. Avec l’index intact, exécuter `git checkout -- description.txt` ou `git restore --source=HEAD -- description.txt`.
23. Le clone récupère les commits publiés au moment de l’opération. Les commits publiés par la suite arrivent après une synchronisation.
24. `git branch` marque la branche courante avec `*`. `git status` l’indique aussi dans la première ligne.
25. `git branch fr-main` crée la référence `fr-main` au commit courant. Le changement de branche se fait ensuite avec `git checkout fr-main`.
26. `git checkout fr-main` charge l’état de cette branche et y rattache HEAD. Un checkout par identifiant de commit détache HEAD.
27. Un commit par ligne permet de relire ou d’annuler chaque ajout séparément. Messages proposés `Affiche 1`, `Affiche 2` et `Affiche 3`.
28. La fusion intègre la branche donnée dans la branche courante. Depuis `master`, `git merge fr-main` avance `master`. Depuis `fr-main`, `git merge master` peut avancer `fr-main` si elle ne contient pas déjà `master`.
29. Un commit de fusion a au moins deux parents. On le repère avec `git log --merges --oneline` et on vérifie ses parents avec `git show -s --format=%P <commit>`.
