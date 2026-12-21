# Rapport d’audit

Projet : `valuemate-maquette` · 18/12/2026 17:23:11 · 11 min · 11 page(s) · audit complet (étapes : fichiers, mesures, ecran)

## Résumé

- Statut : **3 échec(s)**
- Passe : `20261218-171240-complet-partiel` · version ?v=1
- Échecs : **3**
- À regarder : **10**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (429), balayage (10)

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
| **20261218-171240-complet-partiel** (celle-ci) | complet | toutes | fichiers, mesures, ecran | 3 | 10 | 0 | échecs |

## Échecs

### texte coupé (1)

- **texte coupé** — `/en` — div.hero-logo:nth-of-type(2) > div.hero-reponse.conseil:nth-of-type(3) > p.hr-face.hr-face--ecoute:nth-of-type(1) > span:nth-of-type(1) « Pricie is listening » — coupé par section#debut > div.hero-logo:nth-of-type(2) > div.hero-reponse.conseil:nth-of-type(3) « Pricie is listening Stay at 6% » _(320×568 normal, 320×568 sansWebgl)_

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/en/qui-nous-sommes` — section#debut > div.conteneur.points-texte > div.couv-actions > a.bouton « Meet the team » _(768×1024 normal, 768×1024 sansWebgl)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/en/qui-nous-sommes` — section#debut > div.conteneur.points-texte > div.couv-actions > p « More than 7,000 pricing professionals in Europe » _(768×1024 normal, 768×1024 sansWebgl)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `demo.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `en/demo.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### texte de contenu sous 13 px (ordinateur) (2)

- **texte de contenu sous 13 px (ordinateur)** — `/` — div.hero-logo:nth-of-type(2) > div.hero-reponse:nth-of-type(3) > p.hr-face.hr-face--ecoute:nth-of-type(1) > span:nth-of-type(1) « Pricie écoute » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1024×768 sansJs, 1024×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/en` — div.hero-logo:nth-of-type(2) > div.hero-reponse:nth-of-type(3) > p.hr-face.hr-face--ecoute:nth-of-type(1) > span:nth-of-type(1) « Pricie is listening » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1024×768 sansJs, 1024×768 sansWebgl)_

### premier écran : information clé hors de l’écran (2)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.hero-texte:nth-of-type(1) > div.hero-actions > p.hero-info « 30 minutes, un de ces prochains jours » _(844×390 sansJs)_
- **premier écran : information clé hors de l’écran** — `/en` — section#debut > div.hero-texte:nth-of-type(1) > div.hero-actions > p.hero-info « 30 minutes, in the next few days » _(844×390 sansJs)_

### section sans visuel (4)

- **section sans visuel** — `/en/qui-nous-sommes` — section#debut « Pricing rarely fails on paper. Meet the team More  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 sansJs, 375×667 sansJs, 844×390 sansJs, 1024×768 sansJs, 1000×560 sansJs, 1280×720 sansJs, +1)_
- **section sans visuel** — `/en/qui-nous-sommes` — section#debut « Pricing rarely fails on paper. It fails at impleme » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansJs, 768×1024 sansJs, 1440×900 sansJs, 1728×1000 sansJs, 1920×1080 sansJs, 2560×1440 sansJs)_
- **section sans visuel** — `/qui-nous-sommes` — section#debut « Le pricing échoue rarement sur le papier. Rencontr » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 sansJs, 375×667 sansJs, 844×390 sansJs, 1024×768 sansJs, 1000×560 sansJs, 1280×720 sansJs, +1)_
- **section sans visuel** — `/qui-nous-sommes` — section#debut « Le pricing échoue rarement sur le papier. Il échou » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansJs, 768×1024 sansJs, 1440×900 sansJs, 1728×1000 sansJs, 1920×1080 sansJs, 2560×1440 sansJs)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 10 étape(s) notée(s), 73 min de travail pour 95 min de budget, 37 min d’attente de l’utilisateur.
- Journal : « construction : contact et page de catégorie » 19 min pour 5 prévues.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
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

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/,/en,/en/qui-nous-sommes --seulement=fichiers,mesures
```
