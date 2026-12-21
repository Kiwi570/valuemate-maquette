/* 404 : la crêpe de la dernière question. Une seule version (langue par défaut). */
import { html } from '../../outils/gabarit.mjs';
import { gourmandise } from './accueil.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false, imagePartage: 'grok/accueil-appel-1280.webp' };

export default (c) => html`
<section class="perdue fond-ciel" id="debut">
  <div class="conteneur perdue-grille">
    <div>
      <h1 data-anime="lignes">${c.t('introuvable.titre')}</h1>
      <p class="chapo" data-anime data-info-cle>${c.t('introuvable.texte')}</p>
      <p class="couv-actions">${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })}<button type="button" class="bouton bouton--contour" data-sauter>${c.t('introuvable.sauter')}</button></p>
    </div>
    <div class="perdue-crepe" data-perdue data-iris-centre data-visuel>${gourmandise(c, 'crepe--grande')}</div>
  </div>
</section>
`;
