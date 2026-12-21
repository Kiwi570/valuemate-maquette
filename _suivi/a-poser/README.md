# ValueMate · maquette

Site vitrine de ValueMate, l'agent IA qui aide les équipes commerciales à fixer le bon prix. Français (par défaut) et anglais.
Adresse prévue : https://valuemate-maquette.vercel.app

| Page | Adresse | Ouverture |
|---|---|---|
| Accueil | `/` · `/en` | Le logo devient une fenêtre sur une scène de vente ; puis le moment « Tenez le micro » |
| Commerciaux | `/commerciaux` | Photo plein cadre, question et réponse en bulles |
| Équipe pricing | `/equipe-pricing` | Écran partagé : mur de tableaux de bord et trois phrases |
| Qui nous sommes | `/qui-nous-sommes` | 7 000 points réunis dans le logo |
| Démo et contact | `/demo` | Le cadran de trente minutes |
| 404 | toute adresse inconnue | La crêpe |

## Modifier
- Textes : `donnees/textes/fr.json` et `en.json`. Devis du moment : `donnees/devis.json`. Liens Calendly et Club : `donnees/liens.json`.
- Puis `node outils/generer.mjs`. Ne jamais modifier à la main les pages `.html`.
- Contrôle : `node _audit/audit.mjs`.

## D'où viennent les contenus
- Textes, chiffres (83 %, +20 à 30 %, +20 à 30 bps, 1 à 2 jours, 7 000 professionnels) et questions : site actuel, versions française et anglaise.
- Questions et réponses de Pricie, total du devis (109 000) et marge (54,86 %) : vidéo de démonstration du client.
- **Exemples à faire valider par le client** : la limite de remise de 6 %, les trois lignes montées de 20 % (la vidéo ne dit pas lesquelles), la ligne « frais annexes » et son montant (2 400), les graphiques d'« Équipe pricing ». Le montant est affiché en euros, la démo est en dollars.
- La voix du bouton « Écouter sa voix » est celle du navigateur, pas celle du produit.

## À fournir par le client
- Mentions légales : raison sociale, adresse, immatriculation, directeur de la publication. Hébergeur : Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis (à vérifier).
- Politique de confidentialité, pour le formulaire et l'agenda Calendly.
- Portraits d'origine de Malik Rajan et Didier Vrignaud. Ceux du site font 85 pixels : ils sont montrés en petit.
- Une vidéo de Pricie en français, si elle existe (celle du site est en anglais).
- La source du chiffre de 83 %.
- Confirmation du mois d'accès gratuit et de la résiliation à tout moment : annoncés sur la page anglaise seulement, retirés de la maquette.
- Le bon chiffre de conformité tarifaire : « 20 à 30 % » ou « +30 % en 3 mois » selon l'endroit. Les deux sont repris, chacun à sa place.

## À corriger sur le site actuel
- Pied de page anglais et conditions générales : restes d'un produit de recrutement (« recruitment workload », « time-to-fill », « HR Pal »).
- Le site est en `noindex` : Google ne l'affiche pas.
- Version anglaise : le lien du Club du Pricing mène à topline-talent.com.
- Fautes : « VauleMate », « implemement », « que nous fait ».

## À la mise en ligne définitive
- Retirer : `noindex` dans les pages et dans `vercel.json`, la mention « Maquette » du pied de page, les mentions « à compléter ».
- Brancher le formulaire (il est simulé : rien n'est envoyé).
- **Garder la mention « Illustration générée »** sur les photos d'ambiance (créées avec Grok). Crédits à reporter : accueil (ouverture, atelier, fauteuils), Commerciaux (hall, téléphone), Qui nous sommes (fauteuils), Démo (bureau).
- L'image d'ouverture de l'accueil a été retouchée : un personnage flou effacé du fond, netteté reprise.
