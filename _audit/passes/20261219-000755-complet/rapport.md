# Rapport d’audit

Projet : `valuemate-maquette` · 19/12/2026 00:45:58 · 38 min · 11 page(s) · audit complet

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261219-000755-complet` · version ?v=1
- Échecs : **0**
- À regarder : **14**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (10), intro vers l’objet (1), moment de l’accueil (1), mesures (429), balayage (10), films d’ouverture (20), films de transition (20), bords de l’écran (11), intro accélérable et passable (7), menu (1), clavier (11), liens et boutons (11), liens profonds (14), liens vers la page en cours (10), changements de hauteur (6), parcours du projet (1), fluidité (20), défilement selon l’appareil (5), mouvement (20), effets du plan (26), souris immobile (4), vitesse (10), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261218-162457-rapide-cible | rapide | / | toutes | 4 | 7 | 1 | échecs |
| 20261218-162918-rapide-cible | rapide | /commerciaux | toutes | 6 | 7 | 1 | échecs |
| 20261218-163308-rapide-cible | rapide | /equipe-pricing | toutes | 1 | 5 | 1 | échecs |
| 20261218-163642-rapide-cible | rapide | /qui-nous-sommes | toutes | 7 | 6 | 1 | échecs |
| 20261218-164026-rapide-cible | rapide | /demo | toutes | 0 | 3 | 1 | complet |
| 20261218-164902-standard | standard | toutes | toutes | 11 | 12 | 1 | échecs |
| 20261218-171240-complet-partiel | complet | toutes | fichiers, mesures, ecran | 3 | 10 | 0 | échecs |
| 20261218-172505-complet-cible-partiel | complet | /,/en,/qui-nous-sommes,/en/qui-nous-sommes | fichiers, mesures | 1 | 8 | 0 | échecs |
| 20261218-172947-complet-cible-partiel | complet | /,/en | fichiers, mesures | 4 | 4 | 0 | échecs |
| 20261218-173422-complet-cible-partiel | complet | /,/en | fichiers, mesures | 0 | 4 | 0 | complet |
| 20261218-173651-standard | standard | toutes | toutes | 0 | 8 | 1 | complet |
| **20261219-000755-complet** (celle-ci) | complet | toutes | toutes | 0 | 14 | 1 | complet |

## Échecs

Aucun.

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `demo.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `en/demo.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### numéro de version (1)

- **numéro de version** — ?v=1 est celui de la dernière livraison : à changer avant de livrer

### premier écran : information clé hors de l’écran (2)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.hero-texte:nth-of-type(1) > div.hero-actions > p.hero-info « 30 minutes, un de ces prochains jours » _(844×390 sansJs)_
- **premier écran : information clé hors de l’écran** — `/en` — section#debut > div.hero-texte:nth-of-type(1) > div.hero-actions > p.hero-info « 30 minutes, in the next few days » _(844×390 sansJs)_

### section sans visuel (4)

- **section sans visuel** — `/en/qui-nous-sommes` — section#debut « Pricing rarely fails on paper. Meet the team More  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 sansJs, 375×667 sansJs, 844×390 sansJs, 1024×768 sansJs, 1000×560 sansJs, 1280×720 sansJs, +1)_
- **section sans visuel** — `/en/qui-nous-sommes` — section#debut « Pricing rarely fails on paper. It fails at impleme » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansJs, 768×1024 sansJs, 1440×900 sansJs, 1728×1000 sansJs, 1920×1080 sansJs, 2560×1440 sansJs)_
- **section sans visuel** — `/qui-nous-sommes` — section#debut « Le pricing échoue rarement sur le papier. Rencontr » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 sansJs, 375×667 sansJs, 844×390 sansJs, 1024×768 sansJs, 1000×560 sansJs, 1280×720 sansJs, +1)_
- **section sans visuel** — `/qui-nous-sommes` — section#debut « Le pricing échoue rarement sur le papier. Il échou » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansJs, 768×1024 sansJs, 1440×900 sansJs, 1728×1000 sansJs, 1920×1080 sansJs, 2560×1440 sansJs)_

### retour avant : changement brusque (1)

- **retour avant : changement brusque** — `/commerciaux` — à 62 ms (différence 22 %) (films/retour-avant-390.png) _(390×844 retour avant)_

### rechargement au milieu de la page (2)

- **rechargement au milieu de la page** — `/commerciaux` — écran différent à la même position après rechargement (8.0 %), voir comparaisons/rechargement-commerciaux-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/en/commerciaux` — écran différent à la même position après rechargement (8.9 %), voir comparaisons/rechargement-en-commerciaux-*.png _(1366×768)_

### effet qui ne bouge pas au défilement (2)

- **effet qui ne bouge pas au défilement** — `/` — svg — crepe-qui-saute : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_
- **effet qui ne bouge pas au défilement** — `/en` — svg — crepe-qui-saute : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_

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
- Journal v1 : 12 étape(s) notée(s), 145 min de travail pour 140 min de budget, 37 min d’attente de l’utilisateur.
- Journal : « construction : contact et page de catégorie » 19 min pour 5 prévues.
- Journal : « audit standard et corrections » 70 min pour 40 prévues.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2631 ms depuis le premier octet
- Ouverture /commerciaux (1366×768) : 2530 ms depuis le premier octet
- Ouverture /demo (1366×768) : 2425 ms depuis le premier octet
- Ouverture /en (1366×768) : 2670 ms depuis le premier octet
- Ouverture /en/commerciaux (1366×768) : 2480 ms depuis le premier octet
- Ouverture /en/demo (1366×768) : 2433 ms depuis le premier octet
- Ouverture /en/equipe-pricing (1366×768) : 2404 ms depuis le premier octet
- film de l'ouverture /en/equipe-pricing 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /en/qui-nous-sommes (1366×768) : 2396 ms depuis le premier octet
- Ouverture /equipe-pricing (1366×768) : 2410 ms depuis le premier octet
- Ouverture /qui-nous-sommes (1366×768) : 2403 ms depuis le premier octet
- Ouverture / (390×844) : 2635 ms depuis le premier octet
- Ouverture /commerciaux (390×844) : 2418 ms depuis le premier octet
- Ouverture /demo (390×844) : 2444 ms depuis le premier octet
- Ouverture /en (390×844) : 2628 ms depuis le premier octet
- Ouverture /en/commerciaux (390×844) : 2445 ms depuis le premier octet
- Ouverture /en/demo (390×844) : 2440 ms depuis le premier octet
- Ouverture /en/equipe-pricing (390×844) : 2413 ms depuis le premier octet
- Ouverture /en/qui-nous-sommes (390×844) : 2394 ms depuis le premier octet
- Ouverture /equipe-pricing (390×844) : 2397 ms depuis le premier octet
- Ouverture /qui-nous-sommes (390×844) : 2428 ms depuis le premier octet
- bords de l’écran /en/equipe-pricing 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 935 images d’intro, 65 de voile et 370 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Changements de hauteur /demo : aucun effet ScrollTrigger, rien à recalculer.
- Changements de hauteur /en/demo : aucun effet ScrollTrigger, rien à recalculer.
- Changements de hauteur /en/equipe-pricing : aucun effet ScrollTrigger, rien à recalculer.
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
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 378, tâche la plus longue 87 ms
- Fluidité /commerciaux 1366×768 (molette) : 0 % d'images lentes sur 235, tâche la plus longue 0 ms
- Fluidité /demo 1366×768 (molette) : 0 % d'images lentes sur 185, tâche la plus longue 0 ms
- Fluidité /en 1366×768 (molette) : 1 % d'images lentes sur 370, tâche la plus longue 108 ms
- Fluidité /en/commerciaux 1366×768 (molette) : 0 % d'images lentes sur 227, tâche la plus longue 0 ms
- Fluidité /en/demo 1366×768 (molette) : 0 % d'images lentes sur 179, tâche la plus longue 0 ms
- Fluidité /en/equipe-pricing 1366×768 (molette) : 0 % d'images lentes sur 234, tâche la plus longue 0 ms
- Fluidité /en/qui-nous-sommes 1366×768 (molette) : 0 % d'images lentes sur 192, tâche la plus longue 0 ms
- Fluidité /equipe-pricing 1366×768 (molette) : 0 % d'images lentes sur 237, tâche la plus longue 0 ms
- Fluidité /qui-nous-sommes 1366×768 (molette) : 1 % d'images lentes sur 189, tâche la plus longue 60 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1430, tâche la plus longue 0 ms
- Fluidité /commerciaux 390×844 (doigt) : 0 % d'images lentes sur 1357, tâche la plus longue 0 ms
- Fluidité /demo 390×844 (doigt) : 0 % d'images lentes sur 1368, tâche la plus longue 0 ms
- Fluidité /en 390×844 (doigt) : 0 % d'images lentes sur 1434, tâche la plus longue 0 ms
- Fluidité /en/commerciaux 390×844 (doigt) : 0 % d'images lentes sur 1365, tâche la plus longue 0 ms
- Fluidité /en/demo 390×844 (doigt) : 0 % d'images lentes sur 1366, tâche la plus longue 0 ms
- Fluidité /en/equipe-pricing 390×844 (doigt) : 0 % d'images lentes sur 1372, tâche la plus longue 0 ms
- Fluidité /en/qui-nous-sommes 390×844 (doigt) : 0 % d'images lentes sur 1462, tâche la plus longue 0 ms
- Fluidité /equipe-pricing 390×844 (doigt) : 0 % d'images lentes sur 1381, tâche la plus longue 0 ms
- Fluidité /qui-nous-sommes 390×844 (doigt) : 0 % d'images lentes sur 1431, tâche la plus longue 0 ms
- mouvement / 1366×768 : 9 section(s) sur 9 bougent au défilement
- mouvement /commerciaux 1366×768 : 5 section(s) sur 5 bougent au défilement
- mouvement /demo 1366×768 : 3 section(s) sur 3 bougent au défilement
- mouvement /en 1366×768 : 9 section(s) sur 9 bougent au défilement
- mouvement /en/commerciaux 1366×768 : 5 section(s) sur 5 bougent au défilement
- mouvement /en/demo 1366×768 : 3 section(s) sur 3 bougent au défilement
- mouvement /en/equipe-pricing 1366×768 : 5 section(s) sur 5 bougent au défilement
- mouvement /en/qui-nous-sommes 1366×768 : 4 section(s) sur 4 bougent au défilement
- mouvement /equipe-pricing 1366×768 : 5 section(s) sur 5 bougent au défilement
- mouvement /qui-nous-sommes 1366×768 : 4 section(s) sur 4 bougent au défilement
- mouvement / 390×844 : 9 section(s) sur 9 bougent au défilement
- mouvement /commerciaux 390×844 : 5 section(s) sur 5 bougent au défilement
- mouvement /demo 390×844 : 3 section(s) sur 3 bougent au défilement
- mouvement /en 390×844 : 9 section(s) sur 9 bougent au défilement
- mouvement /en/commerciaux 390×844 : 5 section(s) sur 5 bougent au défilement
- mouvement /en/demo 390×844 : 3 section(s) sur 3 bougent au défilement
- mouvement /en/equipe-pricing 390×844 : 5 section(s) sur 5 bougent au défilement
- mouvement /en/qui-nous-sommes 390×844 : 4 section(s) sur 4 bougent au défilement
- mouvement /equipe-pricing 390×844 : 5 section(s) sur 5 bougent au défilement
- mouvement /qui-nous-sommes 390×844 : 4 section(s) sur 4 bougent au défilement
- Vitesse / : 0.44 s de calcul au chargement (téléphone ralenti).
- Vitesse /commerciaux : 0.28 s de calcul au chargement (téléphone ralenti).
- Vitesse /demo : 0.29 s de calcul au chargement (téléphone ralenti).
- Vitesse /en : 0.41 s de calcul au chargement (téléphone ralenti).
- Vitesse /en/commerciaux : 0.24 s de calcul au chargement (téléphone ralenti).
- Vitesse /en/demo : 0.25 s de calcul au chargement (téléphone ralenti).
- Vitesse /en/equipe-pricing : 0.37 s de calcul au chargement (téléphone ralenti).
- Vitesse /en/qui-nous-sommes : 0.71 s de calcul au chargement (téléphone ralenti).
- Vitesse /equipe-pricing : 0.36 s de calcul au chargement (téléphone ralenti).
- Vitesse /qui-nous-sommes : 0.69 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`
