# Rapport d’audit

Projet : `valuemate-maquette` · 18/12/2026 16:29:18 · 4 min · 1 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /

## Résumé

- Statut : **4 échec(s)**
- Passe : `20261218-162457-rapide-cible` · version ?v=1
- Échecs : **4**
- À regarder : **7**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (10), intro vers l’objet (1), moment de l’accueil (1), mesures (6), films d’ouverture (2), films de transition (2), bords de l’écran (1), intro accélérable et passable (7), menu (1), clavier (1), liens et boutons (1), liens profonds (4), liens vers la page en cours (1), changements de hauteur (1), fluidité (2), défilement selon l’appareil (5), mouvement (2), effets du plan (26), souris immobile (1), vitesse (1), captures (1)

## Échecs

### photo faible affichée en grand (1)

- **photo faible affichée en grand** — `/` — div.hero-fenetre:nth-of-type(2) > figure.media.hero-photo > picture > img « Un commercial vu de dos, assis à une table claire, » — grok/accueil-ouverture (4/5, faible, 38 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_

### textes qui se chevauchent (1)

- **textes qui se chevauchent** — `/` — div.mo-devis.devis:nth-of-type(2) > ul.devis-lignes > li:nth-of-type(1) > span.dl-nom:nth-of-type(1) « Consultants associés » — avec div.mo-devis.devis:nth-of-type(2) > ul.devis-lignes > li:nth-of-type(2) > span.dl-nom:nth-of-type(1) « Consultants » _(320×568 sansJs)_

### ouverture : élément qui apparaît puis disparaît (1)

- **ouverture : élément qui apparaît puis disparaît** — `/` — div.hero-logo > div.hero-reponse > p.hr-face.hr-face--ecoute « Pricie écoute » _(1366×768 film, 390×844 film)_

### lien profond (1)

- **lien profond** — `/ → /demo#rendez-vous` — section cachée sous l'en-tête (76 px) _(1366×768 lien profond, 390×844 lien profond)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `demo.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `en/demo.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### texte de contenu sous 13 px (ordinateur) (3)

- **texte de contenu sous 13 px (ordinateur)** — `/` — div.hero-logo:nth-of-type(2) > div.hero-fenetre:nth-of-type(2) > figure.media.hero-photo > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.conteneur.demarche-grille > div.demarche-visuel:nth-of-type(2) > figure.media.demarche-photo > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#rendez-vous-accueil > figure.media.appel-photo > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_

### au retour arrière, élément qui réapparaît en s’animant (1)

- **au retour arrière, élément qui réapparaît en s’animant** — `/` — div.hero-logo > div.hero-reponse > p.hr-face.hr-face--conseil « Restez à6 % » _(390×844 retour arrière)_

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
- Journal v1 : 8 étape(s) notée(s), 49 min de travail pour 75 min de budget, 37 min d’attente de l’utilisateur.
- Audit rapide : étapes lourdes sur /.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture / (1366×768) : 2685 ms depuis le premier octet
- Ouverture / (390×844) : 2732 ms depuis le premier octet
- Bords de l’écran : 53 images d’intro, 5 de voile et 32 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 1 % d'images lentes sur 378, tâche la plus longue 100 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1445, tâche la plus longue 0 ms
- mouvement / 1366×768 : 9 section(s) sur 9 bougent au défilement
- mouvement / 390×844 : 9 section(s) sur 9 bougent au défilement
- Vitesse / : 0.55 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --seulement=fichiers,mesures,films,parcours
```
