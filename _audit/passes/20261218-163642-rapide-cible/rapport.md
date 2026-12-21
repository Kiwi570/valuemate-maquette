# Rapport d’audit

Projet : `valuemate-maquette` · 18/12/2026 16:40:26 · 4 min · 1 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /qui-nous-sommes

## Résumé

- Statut : **7 échec(s)**
- Passe : `20261218-163642-rapide-cible` · version ?v=1
- Échecs : **7**
- À regarder : **6**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (10), intro vers l’objet (1), moment de l’accueil (1), mesures (6), films d’ouverture (2), films de transition (2), bords de l’écran (1), intro accélérable et passable (7), menu (1), clavier (1), liens et boutons (1), liens profonds (6), liens vers la page en cours (1), changements de hauteur (1), fluidité (2), défilement selon l’appareil (5), mouvement (2), effets du plan (26), vitesse (1), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261218-162457-rapide-cible | rapide | / | toutes | 4 | 7 | 1 | échecs |
| 20261218-162918-rapide-cible | rapide | /commerciaux | toutes | 6 | 7 | 1 | échecs |
| 20261218-163308-rapide-cible | rapide | /equipe-pricing | toutes | 1 | 5 | 1 | échecs |
| **20261218-163642-rapide-cible** (celle-ci) | rapide | /qui-nous-sommes | toutes | 7 | 6 | 1 | échecs |

## Échecs

### texte coupé (4)

- **texte coupé** — `/qui-nous-sommes` — section#alliance > div.deux-bulles > div.db.db-a:nth-of-type(1) > h3 « Le pricing » — coupé par main#contenu « Le pricing échoue rarement sur le papier. Il échou » _(390×844 sansWebgl, 390×844 normal, 1366×768 normal)_
- **texte coupé** — `/qui-nous-sommes` — section#alliance > div.deux-bulles > div.db.db-a:nth-of-type(1) > p « Des méthodologies de tarification de pointe, une e » — coupé par main#contenu « Le pricing échoue rarement sur le papier. Il échou » _(390×844 sansWebgl, 390×844 normal, 1366×768 normal)_
- **texte coupé** — `/qui-nous-sommes` — section#alliance > div.deux-bulles > div.db.db-a:nth-of-type(1) > h3 « Le pricing » — coupé par main#contenu « Le pricing échoue rarement sur le papier. Rencontr » _(844×390 normal)_
- **texte coupé** — `/qui-nous-sommes` — section#alliance > div.deux-bulles > div.db.db-a:nth-of-type(1) > p « Des méthodologies de tarification de pointe, une e » — coupé par main#contenu « Le pricing échoue rarement sur le papier. Rencontr » _(844×390 normal)_

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/qui-nous-sommes` — section#debut > div.conteneur.points-texte > div.couv-actions > a.bouton « Rencontrer l’équipe » _(390×844 sansJs, 320×568 sansJs)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/qui-nous-sommes` — section#debut > div.conteneur.points-texte > div.couv-actions > p « Plus de 7 000 professionnels du pricing en Europe » _(390×844 sansJs)_

### lien profond (1)

- **lien profond** — `/qui-nous-sommes → /demo#rendez-vous` — section cachée sous l'en-tête (76 px) _(1366×768 lien profond, 390×844 lien profond)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `demo.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `en/demo.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### texte de contenu sous 13 px (ordinateur) (1)

- **texte de contenu sous 13 px (ordinateur)** — `/qui-nous-sommes` — section#club > figure.media.club-photo > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/qui-nous-sommes` — section#debut > div.conteneur.points-texte > div.couv-actions > p « Plus de 7 000 professionnels du pricing en Europe » _(320×568 sansJs)_

### retour arrière : changement brusque (2)

- **retour arrière : changement brusque** — `/qui-nous-sommes` — à 72 ms (différence 52 %) (films/retour-arrière-1366.png) _(1366×768 retour arrière)_
- **retour arrière : changement brusque** — `/qui-nous-sommes` — à 69 ms (différence 46 %) (films/retour-arrière-390.png) _(390×844 retour arrière)_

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
- Audit rapide : étapes lourdes sur /qui-nous-sommes.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture /qui-nous-sommes (1366×768) : 2438 ms depuis le premier octet
- Ouverture /qui-nous-sommes (390×844) : 2433 ms depuis le premier octet
- Bords de l’écran : 79 images d’intro, 8 de voile et 35 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran /qui-nous-sommes : aucune section épinglée ou plein écran.
- Fluidité /qui-nous-sommes 1366×768 (molette) : 3 % d'images lentes sur 175, tâche la plus longue 95 ms
- Fluidité /qui-nous-sommes 390×844 (doigt) : 0 % d'images lentes sur 1212, tâche la plus longue 58 ms
- mouvement /qui-nous-sommes 1366×768 : 4 section(s) sur 4 bougent au défilement
- mouvement /qui-nous-sommes 390×844 : 4 section(s) sur 4 bougent au défilement
- Vitesse /qui-nous-sommes : 0.96 s de calcul au chargement (téléphone ralenti).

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
