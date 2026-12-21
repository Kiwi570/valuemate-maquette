# Rapport d’audit

Projet : `valuemate-maquette` · 18/12/2026 17:36:51 · 2 min · 2 page(s) · audit complet ciblé sur /,/en (étapes : fichiers, mesures)

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261218-173422-complet-cible-partiel` · version ?v=1
- Échecs : **0**
- À regarder : **4**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (78), balayage (2)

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
| **20261218-173422-complet-cible-partiel** (celle-ci) | complet | /,/en | fichiers, mesures | 0 | 4 | 0 | complet |

## Échecs

Aucun.

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `demo.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `en/demo.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### premier écran : information clé hors de l’écran (2)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.hero-texte:nth-of-type(1) > div.hero-actions > p.hero-info « 30 minutes, un de ces prochains jours » _(844×390 sansJs)_
- **premier écran : information clé hors de l’écran** — `/en` — section#debut > div.hero-texte:nth-of-type(1) > div.hero-actions > p.hero-info « 30 minutes, in the next few days » _(844×390 sansJs)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 10 étape(s) notée(s), 73 min de travail pour 95 min de budget, 37 min d’attente de l’utilisateur.
- Journal : « construction : contact et page de catégorie » 19 min pour 5 prévues.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`
