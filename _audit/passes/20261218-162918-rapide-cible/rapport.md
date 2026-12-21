# Rapport d’audit

Projet : `valuemate-maquette` · 18/12/2026 16:33:03 · 4 min · 1 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /commerciaux

## Résumé

- Statut : **6 échec(s)**
- Passe : `20261218-162918-rapide-cible` · version ?v=1
- Échecs : **6**
- À regarder : **7**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (10), intro vers l’objet (1), moment de l’accueil (1), mesures (6), films d’ouverture (2), films de transition (2), bords de l’écran (1), intro accélérable et passable (7), menu (1), clavier (1), liens et boutons (1), liens profonds (6), liens vers la page en cours (1), changements de hauteur (1), fluidité (2), défilement selon l’appareil (5), mouvement (2), effets du plan (26), vitesse (1), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261218-162457-rapide-cible | rapide | / | toutes | 4 | 7 | 1 | échecs |
| **20261218-162918-rapide-cible** (celle-ci) | rapide | /commerciaux | toutes | 6 | 7 | 1 | échecs |

## Échecs

### texte coupé (2)

- **texte coupé** — `/commerciaux` — section#une-phrase > div.rapports:nth-of-type(2) > div.rapport:nth-of-type(5) > b « Politique tarifaire » — coupé par main#contenu « Illustration générée Votre client attend un prix.  » _(1366×768 normal, 390×844 normal, 390×844 sansWebgl)_
- **texte coupé** — `/commerciaux` — section#une-phrase > div.rapports:nth-of-type(2) > div.rapport:nth-of-type(1) > b « Marges par segment » — coupé par main#contenu « Illustration générée Votre client attend un prix.  » _(390×844 normal, 390×844 sansWebgl, 320×568 sansJs)_

### textes qui se chevauchent (3)

- **textes qui se chevauchent** — `/commerciaux` — section#une-phrase > div.rapports:nth-of-type(2) > div.rapport:nth-of-type(2) > b « Remises du mois » — avec section#une-phrase > div.rapports:nth-of-type(2) > div.rapport:nth-of-type(3) > b « Sensibilité au prix » _(390×844 sansJs, 320×568 sansJs)_
- **textes qui se chevauchent** — `/commerciaux` — section#une-phrase > div.rapports:nth-of-type(2) > div.rapport:nth-of-type(3) > b « Sensibilité au prix » — avec section#une-phrase > div.rapports:nth-of-type(2) > div.rapport:nth-of-type(4) > b « Devis gagnés » _(390×844 sansJs, 320×568 sansJs)_
- **textes qui se chevauchent** — `/commerciaux` — section#une-phrase > div.rapports:nth-of-type(2) > div.rapport:nth-of-type(4) > b « Devis gagnés » — avec section#une-phrase > div.rapports:nth-of-type(2) > div.rapport:nth-of-type(5) > b « Politique tarifaire » _(390×844 sansJs, 320×568 sansJs)_

### lien profond (1)

- **lien profond** — `/commerciaux → /demo#rendez-vous` — section cachée sous l'en-tête (76 px) _(1366×768 lien profond, 390×844 lien profond)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `demo.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `en/demo.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### texte de contenu sous 13 px (ordinateur) (2)

- **texte de contenu sous 13 px (ordinateur)** — `/commerciaux` — section#debut > figure.media.couv-photo > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/commerciaux` — div.conteneur.dial-grille > div.dial-cote:nth-of-type(1) > figure.media.dial-photo > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_

### retour arrière : changement brusque (1)

- **retour arrière : changement brusque** — `/commerciaux` — à 83 ms (différence 21 %) (films/retour-arrière-390.png) _(390×844 retour arrière)_

### retour avant : changement brusque (1)

- **retour avant : changement brusque** — `/equipe-pricing` — à 87 ms (différence 22 %) (films/retour-avant-390.png) _(390×844 retour avant)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/commerciaux` — écran différent à la même position après rechargement (8.5 %), voir comparaisons/rechargement-commerciaux-*.png _(1366×768)_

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
- Audit rapide : étapes lourdes sur /commerciaux.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture /commerciaux (1366×768) : 2496 ms depuis le premier octet
- Ouverture /commerciaux (390×844) : 2473 ms depuis le premier octet
- Bords de l’écran : 64 images d’intro, 13 de voile et 33 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran /commerciaux : aucune section épinglée ou plein écran.
- Fluidité /commerciaux 1366×768 (molette) : 0 % d'images lentes sur 250, tâche la plus longue 0 ms
- Fluidité /commerciaux 390×844 (doigt) : 0 % d'images lentes sur 1376, tâche la plus longue 0 ms
- mouvement /commerciaux 1366×768 : 5 section(s) sur 5 bougent au défilement
- mouvement /commerciaux 390×844 : 5 section(s) sur 5 bougent au défilement
- Vitesse /commerciaux : 0.29 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --seulement=fichiers,mesures,parcours
```
