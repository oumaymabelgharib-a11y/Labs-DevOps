# Lab 1 — Git

## Résultats vérifiés

- Git 2.52.0.windows.1. Les commits du lab utilisent une identité pédagogique limitée aux commandes exécutées, `Participant Lab 1 <lab1@example.invalid>`. L'identité Git globale reste à renseigner avec le nom et l'adresse choisis par le participant.
- `sandwich` sur `master` contient six commits qui touchent chacun un seul fichier. Le premier est `f1e7196` et le dernier `51ad089`. Avant le premier ajout, `git status` signalait `burger.txt` comme non suivi. Pour l'ajout d'oignon, `git diff` affichait la ligne avant `git add`. Après l'ajout, la ligne était visible dans `git diff --cached`.
- Pour l'annulation, `git status --short` est passé de `M  burger.txt` à ` M burger.txt` après `git reset burger.txt`, puis à une sortie vide après `git checkout -- burger.txt`. Au checkout du premier commit, HEAD était détachée et seul `burger.txt` était présent. Le retour sur `master` a rétabli les trois fichiers.
- [TP_GiT sur GitHub](https://github.com/oumaymabelgharib-a11y/TP_GiT) est privé. Le premier commit, `320ca55`, a utilisé un éditeur de message scripté sans l'option `-m`. Après le deuxième commit, `3ce9371`, le dépôt a été poussé et cloné dans `tmp/TP_GiT-GitHub`. Un nouveau push a permis de vérifier que `git pull --ff-only` avançait la seconde copie jusqu'à `22bf9ec`. Après suppression locale, `git checkout -- description.txt` a restauré le fichier et le statut est redevenu propre. Le dépôt nu `TP_GiT-distant.git` et la copie `tmp/TP_GiT` ont servi à la répétition locale de la synchronisation.
- Dans `cc`, le sommet de la branche amont (`8b61ae5`) contenait déjà les trois affichages. La branche locale `master` du TP est partie de `153eaee`, où la classe était vide. Le sommet amont reste accessible sur `master-amont` et `origin/master`. Les quatre commits de `fr-main` sont `116038b`, `8d320a3`, `9ca4acd` et `7806877`. La fusion locale avec `--no-ff` a produit `e329f83`, dont les parents sont `153eaee` et `7806877`. Le graphe a été vérifié en CLI. La classe `test.Test` a été compilée avec le JDK d'Android Studio et a affiché `1`, `2`, `3` sur trois lignes.

## Exercices

1. La copie de travail contient les fichiers sur disque (`git diff` inspecte les changements suivis hors index). L'index contient ce que Git prépare pour le prochain commit (`git add`). Le dépôt conserve l'historique (`git log`).
2. `burger.txt` vient d'être créé. Git ne connaît encore aucune version de ce fichier dans l'index ni dans un commit.
3. `git diff` compare la copie de travail à l'index. `git diff --cached` compare l'index à HEAD. Si un autre fichier a été ajouté à l'index par mégarde, le second diff permet de le repérer avant le commit.
4. La modification entre dans l'historique lorsque `git commit` enregistre le contenu préparé dans l'index.
5. Chaque commit ordinaire du TP effectue une création ou une modification ciblée sur un seul fichier. Cette granularité facilite la relecture, la recherche de régressions et l'annulation ciblée.
6. En PowerShell, exécuter `Set-Content -Encoding utf8 hot_dog.txt @('saucisse','pain','moutarde')`, puis `git add hot_dog.txt`, `git commit -m "Ajout hot_dog.txt"` et `git log -1 --stat`.
7. La version indexée du premier fichier entrera dans le prochain commit. La modification hors index du second restera dans la copie de travail.
8. Le diff permet de contrôler les changements suivis avant de les sélectionner. Pour les nouveaux fichiers, consulter aussi `git status`, car le diff standard ne les affiche pas.
9. `git log --graph --pretty=short` dessine les relations entre les commits et affiche leur sujet. Les bifurcations et les fusions sont ainsi visibles.
10. `git reset burger.txt` remet l'entrée d'index à l'état de HEAD et conserve les modifications sur disque.
11. `git checkout -- burger.txt` réécrit le fichier depuis l'index. Les modifications locales hors index sont perdues. Après le reset de la Q10, la version restaurée correspond à HEAD.
12. Exécuter `git add burger.txt`, `git reset burger.txt`, puis `git diff -- burger.txt` pour constater que la modification locale est toujours présente.
13. Pour restaurer la version committée même après un ajout à l'index, exécuter `git reset burger.txt`, puis `git checkout -- burger.txt`.
14. `git checkout <COMMIT_ID>` détache HEAD et matérialise les fichiers du commit choisi. `git log` part de ce commit et parcourt ses ancêtres.
15. `git log --all` ajoute les références locales au parcours. Il montre donc les commits plus récents accessibles depuis `master` pendant que HEAD est détachée.
16. HEAD pointe directement vers un commit. Les nouveaux commits ne font alors avancer aucune branche. Une branche créée avant ou après ces commits leur donne une référence durable.
17. Exécuter `git checkout master`, puis `git status` pour vérifier le retour.
18. `git clone` configure généralement `origin` avec l'URL source et crée les références distantes correspondantes.
19. `git commit` écrit dans le dépôt local. GitHub reçoit le commit lors d'un push.
20. `git push origin master` transmet les objets nécessaires et met à jour la branche `master` du dépôt `origin` si le serveur accepte l'opération.
21. Dans la seconde copie, `git pull` récupère les nouveaux commits et les intègre à la branche courante. Ici, le pull a avancé directement la branche avec `--ff-only`.
22. Après une suppression locale hors index, utiliser `git checkout -- description.txt` ou `git restore -- description.txt`. Les deux restaurent le fichier depuis l'index.
23. Le clone reçoit l'état publié au moment de son exécution. Les commits poussés plus tard deviennent disponibles à la récupération suivante.
24. `git branch` affiche un astérisque devant la branche courante. `git status` indique également son nom.
25. `git branch fr-main` crée la référence `fr-main` au commit courant et conserve la branche de travail.
26. `git checkout fr-main` rattache HEAD à la branche et charge ses fichiers. Avec un identifiant de commit, la même commande détache HEAD.
27. Chaque ligne peut être examinée ou annulée indépendamment. Les messages utilisés sont `Affiche 1`, `Affiche 2` et `Affiche 3`.
28. La branche courante reçoit le résultat. Sur `master`, `git merge fr-main` avance `master`. Sur `fr-main`, la fusion inverse avancerait `fr-main` si une intégration était nécessaire.
29. Un commit de fusion a au moins deux parents. On peut le repérer avec `git log --graph --oneline --all`, le lister avec `git log --merges` et vérifier ses parents avec `git rev-list --parents -n 1 e329f83`.
