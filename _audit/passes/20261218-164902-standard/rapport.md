# Rapport d’audit

Projet : `valuemate-maquette` · 18/12/2026 17:10:56 · 22 min · 11 page(s) · audit standard

## Résumé

- Statut : **11 échec(s)**
- Passe : `20261218-164902-standard` · version ?v=1
- Échecs : **11**
- À regarder : **12**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (10), intro vers l’objet (1), moment de l’accueil (1), mesures (121), balayage (10), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (11), liens et boutons (11), liens profonds (14), liens vers la page en cours (10), changements de hauteur (3), parcours du projet (1), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (26), souris immobile (2), vitesse (10), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261218-162457-rapide-cible | rapide | / | toutes | 4 | 7 | 1 | échecs |
| 20261218-162918-rapide-cible | rapide | /commerciaux | toutes | 6 | 7 | 1 | échecs |
| 20261218-163308-rapide-cible | rapide | /equipe-pricing | toutes | 1 | 5 | 1 | échecs |
| 20261218-163642-rapide-cible | rapide | /qui-nous-sommes | toutes | 7 | 6 | 1 | échecs |
| 20261218-164026-rapide-cible | rapide | /demo | toutes | 0 | 3 | 1 | complet |
| **20261218-164902-standard** (celle-ci) | standard | toutes | toutes | 11 | 12 | 1 | échecs |

## Échecs

### texte coupé (6)

- **texte coupé** — `/` — div.hero-logo:nth-of-type(2) > div.hero-reponse.conseil:nth-of-type(3) > p.hr-face.hr-face--ecoute:nth-of-type(1) > span:nth-of-type(1) « Pricie écoute » — coupé par section#debut > div.hero-logo:nth-of-type(2) > div.hero-reponse.conseil:nth-of-type(3) « Pricie écoute Restez à 6 % » _(320×568 normal)_
- **texte coupé** — `/` — div.hero-logo:nth-of-type(2) > div.hero-reponse.conseil:nth-of-type(3) > p.hr-face.hr-face--conseil:nth-of-type(2) > b « 6 % » — coupé par section#debut > div.hero-logo:nth-of-type(2) > div.hero-reponse.conseil:nth-of-type(3) « Pricie écoute Restez à 6 % » _(320×568 normal)_
- **texte coupé** — `/commerciaux` — section#une-phrase > div.rapports:nth-of-type(2) > div.rapport:nth-of-type(1) > b « Marges par segment » — coupé par main#contenu « Illustration générée Votre client attend un prix.  » _(320×568 normal)_
- **texte coupé** — `/en` — div.hero-logo:nth-of-type(2) > div.hero-reponse.conseil:nth-of-type(3) > p.hr-face.hr-face--ecoute:nth-of-type(1) > span:nth-of-type(1) « Pricie is listening » — coupé par section#debut > div.hero-logo:nth-of-type(2) > div.hero-reponse.conseil:nth-of-type(3) « Pricie is listening Stay at 6% » _(320×568 normal)_
- **texte coupé** — `/en` — div.hero-logo:nth-of-type(2) > div.hero-reponse.conseil:nth-of-type(3) > p.hr-face.hr-face--conseil:nth-of-type(2) > b « 6% » — coupé par section#debut > div.hero-logo:nth-of-type(2) > div.hero-reponse.conseil:nth-of-type(3) « Pricie is listening Stay at 6% » _(320×568 normal)_
- **texte coupé** — `/en/commerciaux` — section#une-phrase > div.rapports:nth-of-type(2) > div.rapport:nth-of-type(1) > b « Margin by segment » — coupé par main#contenu « Generated image Your client wants a price. Your sa » _(320×568 normal)_

### premier écran : bouton principal hors de l’écran (2)

- **premier écran : bouton principal hors de l’écran** — `/404` — div.conteneur.perdue-grille > div:nth-of-type(1) > p.couv-actions:nth-of-type(2) > a.bouton « Revenir à l’accueil » _(320×568 normal, 320×568 sansJs)_
- **premier écran : bouton principal hors de l’écran** — `/en/qui-nous-sommes` — section#debut > div.conteneur.points-texte > div.couv-actions > a.bouton « Meet the team » _(768×1024 normal)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/en/qui-nous-sommes` — section#debut > div.conteneur.points-texte > div.couv-actions > p « More than 7,000 pricing professionals in Europe » _(768×1024 normal)_

### textes qui se chevauchent (2)

- **textes qui se chevauchent** — `/en/qui-nous-sommes` — section#alliance > div.deux-bulles > div.db.db-b:nth-of-type(2) > p « Experts who bring the latest advances in AI. » — avec section#equipe > div.conteneur > h2 « The people who answer you. » _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/qui-nous-sommes` — section#alliance > div.deux-bulles > div.db.db-b:nth-of-type(2) > p « Des experts qui apportent les derniers avancements » — avec section#equipe > div.conteneur > h2 « Ceux qui vous répondent. » _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansWebgl)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `demo.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `en/demo.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (6)

- **section sans visuel** — `/en/equipe-pricing` — section#gains « Less analysis, more action. 1 day per month saved  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/en/qui-nous-sommes` — section#debut « Pricing rarely fails on paper. It fails at impleme » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansJs)_
- **section sans visuel** — `/en/qui-nous-sommes` — section#debut « Pricing rarely fails on paper. Meet the team More  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/equipe-pricing` — section#gains « Moins d’analyse, plus d’action. 1 jour par mois éc » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/qui-nous-sommes` — section#debut « Le pricing échoue rarement sur le papier. Il échou » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansJs)_
- **section sans visuel** — `/qui-nous-sommes` — section#debut « Le pricing échoue rarement sur le papier. Rencontr » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 sansJs, 320×568 sansJs)_

### retour avant : changement brusque (1)

- **retour avant : changement brusque** — `/commerciaux` — à 75 ms (différence 22 %) (films/retour-avant-390.png) _(390×844 retour avant)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/commerciaux` — écran différent à la même position après rechargement (8.0 %), voir comparaisons/rechargement-commerciaux-*.png _(1366×768)_

### fluidité (1)

- **fluidité** — `/` — 4 % d'images de plus de 50 ms _(1366×768 défilement à la molette, processeur ralenti 4 fois)_

### effet qui ne bouge pas au défilement (1)

- **effet qui ne bouge pas au défilement** — `/` — svg — crepe-qui-saute : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 10 étape(s) notée(s), 73 min de travail pour 95 min de budget, 37 min d’attente de l’utilisateur.
- Journal : « construction : contact et page de catégorie » 19 min pour 5 prévues.
- Audit standard : étapes lourdes sur /, /commerciaux, /demo, /equipe-pricing, /qui-nous-sommes.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2649 ms depuis le premier octet
- Ouverture /commerciaux (1366×768) : 2452 ms depuis le premier octet
- Ouverture /demo (1366×768) : 2439 ms depuis le premier octet
- Ouverture /equipe-pricing (1366×768) : 2485 ms depuis le premier octet
- film de l'ouverture /equipe-pricing 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /qui-nous-sommes (1366×768) : 2446 ms depuis le premier octet
- Ouverture / (390×844) : 2689 ms depuis le premier octet
- Ouverture /commerciaux (390×844) : 2439 ms depuis le premier octet
- Ouverture /demo (390×844) : 2433 ms depuis le premier octet
- Ouverture /equipe-pricing (390×844) : 2431 ms depuis le premier octet
- Ouverture /qui-nous-sommes (390×844) : 2402 ms depuis le premier octet
- bords de l’écran /commerciaux 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 454 images d’intro, 41 de voile et 196 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Changements de hauteur /demo : aucun effet ScrollTrigger, rien à recalculer.
- Changements de hauteur /equipe-pricing : aucun effet ScrollTrigger, rien à recalculer.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /commerciaux : aucune section épinglée ou plein écran.
- Tient dans l'écran /demo : aucune section épinglée ou plein écran.
- Tient dans l'écran /en : aucune section épinglée ou plein écran.
- Tient dans l'écran /en/commerciaux : aucune section épinglée ou plein écran.
- Tient dans l'écran /en/demo : aucune section épinglée ou plein écran.
- Tient dans l'écran /en/equipe-pricing : aucune section épinglée ou plein écran.
- Tient dans l'écran /en/qui-nous-sommes : aucune section épinglée ou plein écran.
- Tient dans l'écran /equipe-pricing : aucune section épinglée ou plein écran.
- Tient dans l'écran /qui-nous-sommes : aucune section épinglée ou plein écran.
- Fluidité /commerciaux 1366×768 (molette) : 0 % d'images lentes sur 247, tâche la plus longue 0 ms
- Fluidité /demo 1366×768 (molette) : 0 % d'images lentes sur 188, tâche la plus longue 0 ms
- Fluidité /equipe-pricing 1366×768 (molette) : 0 % d'images lentes sur 219, tâche la plus longue 0 ms
- Fluidité /qui-nous-sommes 1366×768 (molette) : 2 % d'images lentes sur 194, tâche la plus longue 83 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1399, tâche la plus longue 0 ms
- Fluidité /commerciaux 390×844 (doigt) : 0 % d'images lentes sur 1377, tâche la plus longue 0 ms
- Fluidité /demo 390×844 (doigt) : 0 % d'images lentes sur 1381, tâche la plus longue 0 ms
- Fluidité /equipe-pricing 390×844 (doigt) : 0 % d'images lentes sur 1389, tâche la plus longue 0 ms
- Fluidité /qui-nous-sommes 390×844 (doigt) : 0 % d'images lentes sur 1114, tâche la plus longue 0 ms
- mouvement / 1366×768 : 9 section(s) sur 9 bougent au défilement
- mouvement /commerciaux 1366×768 : 5 section(s) sur 5 bougent au défilement
- mouvement /demo 1366×768 : 3 section(s) sur 3 bougent au défilement
- mouvement /equipe-pricing 1366×768 : 5 section(s) sur 5 bougent au défilement
- mouvement /qui-nous-sommes 1366×768 : 4 section(s) sur 4 bougent au défilement
- mouvement / 390×844 : 9 section(s) sur 9 bougent au défilement
- mouvement /commerciaux 390×844 : 5 section(s) sur 5 bougent au défilement
- mouvement /demo 390×844 : 3 section(s) sur 3 bougent au défilement
- mouvement /equipe-pricing 390×844 : 5 section(s) sur 5 bougent au défilement
- mouvement /qui-nous-sommes 390×844 : 4 section(s) sur 4 bougent au défilement
- Vitesse / : 0.55 s de calcul au chargement (téléphone ralenti).
- Vitesse /commerciaux : 0.35 s de calcul au chargement (téléphone ralenti).
- Vitesse /demo : 0.37 s de calcul au chargement (téléphone ralenti).
- Vitesse /en : 0.55 s de calcul au chargement (téléphone ralenti).
- Vitesse /en/commerciaux : 0.26 s de calcul au chargement (téléphone ralenti).
- Vitesse /en/demo : 0.34 s de calcul au chargement (téléphone ralenti).
- Vitesse /en/equipe-pricing : 0.50 s de calcul au chargement (téléphone ralenti).
- Vitesse /en/qui-nous-sommes : 1.04 s de calcul au chargement (téléphone ralenti).
- Vitesse /equipe-pricing : 0.41 s de calcul au chargement (téléphone ralenti).
- Vitesse /qui-nous-sommes : 0.85 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/404,/commerciaux,/en,/en/commerciaux,/en/qui-nous-sommes,/qui-nous-sommes --seulement=fichiers,mesures
```
