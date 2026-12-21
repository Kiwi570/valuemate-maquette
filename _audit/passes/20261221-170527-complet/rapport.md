# Rapport d’audit

Projet : `valuemate-maquette` · 21/12/2026 17:44:21 · 39 min · 11 page(s) · audit complet

## Résumé

- Statut : **4 échec(s)**
- Passe : `20261221-170527-complet` · version ?v=2
- Échecs : **4**
- À regarder : **13**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (10), intro vers l’objet (1), moment de l’accueil (1), mesures (429), balayage (10), films d’ouverture (20), films de transition (20), bords de l’écran (11), intro accélérable et passable (7), menu (1), clavier (11), liens et boutons (11), liens profonds (14), liens vers la page en cours (10), changements de hauteur (6), parcours du projet (1), fluidité (20), défilement selon l’appareil (5), mouvement (20), effets du plan (27), souris immobile (4), vitesse (10), captures (1)

## Échecs

### premier écran : titre hors de l’écran (2)

- **premier écran : titre hors de l’écran** — `/en/qui-nous-sommes` — section#debut > div.conteneur.points-texte > h1 « Pricing rarely fails on paper. » — haut 442 px, bas 531 px, zone 76–390 px _(844×390 sansJs)_
- **premier écran : titre hors de l’écran** — `/qui-nous-sommes` — section#debut > div.conteneur.points-texte > h1 « Le pricing échoue rarement sur le papier. » — haut 442 px, bas 575 px, zone 76–390 px _(844×390 sansJs)_

### premier écran : bouton principal hors de l’écran (2)

- **premier écran : bouton principal hors de l’écran** — `/en/qui-nous-sommes` — section#debut > div.conteneur.points-texte > div.couv-actions > a.bouton « Meet the team » _(844×390 sansJs)_
- **premier écran : bouton principal hors de l’écran** — `/qui-nous-sommes` — section#debut > div.conteneur.points-texte > div.couv-actions > a.bouton « Rencontrer l’équipe » _(844×390 sansJs)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `demo.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `en/demo.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### premier écran : information clé hors de l’écran (3)

- **premier écran : information clé hors de l’écran** — `/en` — section#debut > div.hero-texte:nth-of-type(1) > div.hero-actions > p.hero-info « 30 minutes, in the next few days » _(844×390 sansJs)_
- **premier écran : information clé hors de l’écran** — `/en/qui-nous-sommes` — section#debut > div.conteneur.points-texte > div.couv-actions > p « More than 7,000 pricing professionals in Europe » _(320×568 sansJs, 844×390 sansJs)_
- **premier écran : information clé hors de l’écran** — `/qui-nous-sommes` — section#debut > div.conteneur.points-texte > div.couv-actions > p « Plus de 7 000 professionnels du pricing en Europe » _(320×568 sansJs, 844×390 sansJs)_

### ouverture : changement brusque (1)

- **ouverture : changement brusque** — `/en/commerciaux` — à 2383 ms (différence 27 %) (films/ouverture-en-commerciaux-1366.png) _(1366×768 film)_

### retour avant : changement brusque (1)

- **retour avant : changement brusque** — `/commerciaux` — à 83 ms (différence 22 %) (films/retour-avant-390.png) _(390×844 retour avant)_

### rechargement au milieu de la page (2)

- **rechargement au milieu de la page** — `/commerciaux` — écran différent à la même position après rechargement (8.0 %), voir comparaisons/rechargement-commerciaux-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/en/commerciaux` — écran différent à la même position après rechargement (8.3 %), voir comparaisons/rechargement-en-commerciaux-*.png _(1366×768)_

### fluidité (2)

- **fluidité** — `/` — 6 % d'images de plus de 50 ms _(1366×768 défilement à la molette, processeur ralenti 4 fois)_
- **fluidité** — `/en` — 4 % d'images de plus de 50 ms _(1366×768 défilement à la molette, processeur ralenti 4 fois)_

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

- Numéro de version des fichiers : ?v=2
- Journal v2 : 2 étape(s) notée(s), 12 min de travail pour 90 min de budget, 0 min d’attente de l’utilisateur.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2695 ms depuis le premier octet
- Ouverture /commerciaux (1366×768) : 2525 ms depuis le premier octet
- Ouverture /demo (1366×768) : 2454 ms depuis le premier octet
- Ouverture /en (1366×768) : 2663 ms depuis le premier octet
- Ouverture /en/commerciaux (1366×768) : 2508 ms depuis le premier octet
- Ouverture /en/demo (1366×768) : 2465 ms depuis le premier octet
- Ouverture /en/equipe-pricing (1366×768) : 2442 ms depuis le premier octet
- Ouverture /en/qui-nous-sommes (1366×768) : 2436 ms depuis le premier octet
- Ouverture /equipe-pricing (1366×768) : 2460 ms depuis le premier octet
- Ouverture /qui-nous-sommes (1366×768) : 2457 ms depuis le premier octet
- Ouverture / (390×844) : 2689 ms depuis le premier octet
- film de l'ouverture / 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /commerciaux (390×844) : 2456 ms depuis le premier octet
- Ouverture /demo (390×844) : 2469 ms depuis le premier octet
- film de l'ouverture /demo 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /en (390×844) : 2673 ms depuis le premier octet
- film de l'ouverture /en 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /en/commerciaux (390×844) : 2471 ms depuis le premier octet
- Ouverture /en/demo (390×844) : 2456 ms depuis le premier octet
- Ouverture /en/equipe-pricing (390×844) : 2412 ms depuis le premier octet
- film de l'ouverture /en/equipe-pricing 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /en/qui-nous-sommes (390×844) : 2422 ms depuis le premier octet
- Ouverture /equipe-pricing (390×844) : 2433 ms depuis le premier octet
- Ouverture /qui-nous-sommes (390×844) : 2439 ms depuis le premier octet
- bords de l’écran /commerciaux 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 864 images d’intro, 67 de voile et 367 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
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
- Fluidité /commerciaux 1366×768 (molette) : 0 % d'images lentes sur 190, tâche la plus longue 0 ms
- Fluidité /demo 1366×768 (molette) : 0 % d'images lentes sur 187, tâche la plus longue 0 ms
- Fluidité /en/commerciaux 1366×768 (molette) : 0 % d'images lentes sur 194, tâche la plus longue 0 ms
- Fluidité /en/demo 1366×768 (molette) : 0 % d'images lentes sur 189, tâche la plus longue 0 ms
- Fluidité /en/equipe-pricing 1366×768 (molette) : 0 % d'images lentes sur 237, tâche la plus longue 0 ms
- Fluidité /en/qui-nous-sommes 1366×768 (molette) : 1 % d'images lentes sur 189, tâche la plus longue 53 ms
- Fluidité /equipe-pricing 1366×768 (molette) : 0 % d'images lentes sur 242, tâche la plus longue 0 ms
- Fluidité /qui-nous-sommes 1366×768 (molette) : 1 % d'images lentes sur 185, tâche la plus longue 57 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1454, tâche la plus longue 0 ms
- Fluidité /commerciaux 390×844 (doigt) : 0 % d'images lentes sur 1374, tâche la plus longue 0 ms
- Fluidité /demo 390×844 (doigt) : 0 % d'images lentes sur 1374, tâche la plus longue 0 ms
- Fluidité /en 390×844 (doigt) : 0 % d'images lentes sur 1449, tâche la plus longue 0 ms
- Fluidité /en/commerciaux 390×844 (doigt) : 0 % d'images lentes sur 1374, tâche la plus longue 0 ms
- Fluidité /en/demo 390×844 (doigt) : 0 % d'images lentes sur 1376, tâche la plus longue 0 ms
- Fluidité /en/equipe-pricing 390×844 (doigt) : 0 % d'images lentes sur 1372, tâche la plus longue 0 ms
- Fluidité /en/qui-nous-sommes 390×844 (doigt) : 0 % d'images lentes sur 1237, tâche la plus longue 0 ms
- Fluidité /equipe-pricing 390×844 (doigt) : 0 % d'images lentes sur 1386, tâche la plus longue 0 ms
- Fluidité /qui-nous-sommes 390×844 (doigt) : 0 % d'images lentes sur 1230, tâche la plus longue 54 ms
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
- Vitesse / : 0.59 s de calcul au chargement (téléphone ralenti).
- Vitesse /commerciaux : 0.33 s de calcul au chargement (téléphone ralenti).
- Vitesse /demo : 0.40 s de calcul au chargement (téléphone ralenti).
- Vitesse /en : 0.50 s de calcul au chargement (téléphone ralenti).
- Vitesse /en/commerciaux : 0.33 s de calcul au chargement (téléphone ralenti).
- Vitesse /en/demo : 0.36 s de calcul au chargement (téléphone ralenti).
- Vitesse /en/equipe-pricing : 0.55 s de calcul au chargement (téléphone ralenti).
- Vitesse /en/qui-nous-sommes : 0.97 s de calcul au chargement (téléphone ralenti).
- Vitesse /equipe-pricing : 0.44 s de calcul au chargement (téléphone ralenti).
- Vitesse /qui-nous-sommes : 0.80 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/,/en/qui-nous-sommes,/qui-nous-sommes --seulement=fichiers,mesures
```
