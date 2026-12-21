/* Commerciaux : ouverture photo plein cadre, la conversation de la démo, les gains dans le temps. */
import { html, brut } from '../../outils/gabarit.mjs';
import { fleche, barres, lienDemo } from '../gabarits/pieces.mjs';

export const page = { cle: 'commerciaux', fichier: 'commerciaux', imagePartage: 'grok/commerciaux-ouverture-1280.webp' };

const echange = (c, n, carte = '') => html`<div class="tour" data-tour><p class="bulle bulle--moi"><span>${c.t(`com.dial.m${n}`)}</span></p><div class="tour-elle"><img src="/assets/images/pricie/pricie.webp" alt="" width="240" height="240" loading="lazy"><div class="bulle bulle--elle"><p>${c.t(`com.dial.p${n}`)}</p>${carte}</div></div></div>`;

export default (c) => html`
<section class="couv" id="debut" data-iris-centre>
  ${c.media({ nom: 'grok/commerciaux-ouverture', alt: c.s('com.alt'), priorite: true, classe: 'couv-photo', sizes: '100vw', cadrage: '70% 50%', attrs: 'data-boucle-css' })}
  <div class="couv-texte">
    <h1 data-anime="lignes">${c.t('com.titre')}</h1>
    <p class="chapo masque-ecran-bas" data-anime style="--delai:.15s">${c.t('com.texte')}</p>
    <div class="couv-actions" data-anime style="--delai:.25s">${lienDemo(c, c.t('commun.actionEntete'), 'bouton', 'data-action-principale')}<p data-info-cle>${c.t('com.info')}</p></div>
  </div>
  <div class="couv-bulles" data-effet="bulles-en-marche" data-jouer data-visuel aria-hidden="true"><em class="ps-moi">${c.t('com.bq')}</em><em class="ps-elle">${c.t('com.br')}</em></div>
</section>

<section class="pile-s conteneur section" id="une-phrase">
  <div class="pile-texte">
    <h2 data-anime="lignes">${c.t('com.pile.titre')}</h2>
    <p class="chapo" data-anime>${c.t('com.pile.texte')}</p>
  </div>
  <div class="rapports" data-rapports data-effet="rapports-en-une-phrase" data-visuel aria-hidden="true">
    ${[1, 2, 3, 4, 5].map((n) => html`<div class="rapport" data-superpose style="--i:${n - 1}"><b>${c.t(`com.pile.r${n}`)}</b><svg viewBox="0 0 200 90" preserveAspectRatio="none">${brut([
      '<path d="M4 84V50h24v34zM36 84V30h24v54zM68 84V58h24v26zM100 84V18h24v66zM132 84V40h24v44zM164 84V10h24v74z" fill="currentColor"/>',
      '<path d="M4 70 40 52 76 60 112 30 148 44 196 12" fill="none" stroke="currentColor" stroke-width="5"/>',
      '<path d="M4 10c60 4 70 66 192 70" fill="none" stroke="currentColor" stroke-width="5"/><path d="M4 84h192" stroke="currentColor" stroke-width="3"/>',
      '<path d="M0 20h190v10H0zM0 42h130v10H0zM0 64h160v10H0z" fill="currentColor"/>',
      '<path d="M0 12h200M0 32h180M0 52h196M0 72h120" stroke="currentColor" stroke-width="5"/>'][n - 1])}</svg></div>`)}
    <p class="rapport-phrase">${c.t('com.pile.phrase')}</p>
  </div>
</section>

<section class="fond-nuit dial section" id="conversation">
  <div class="conteneur dial-grille">
    <div class="dial-cote">
      <h2 data-anime="lignes">${c.t('com.dial.titre')}</h2>
      <p data-anime>${c.t('com.dial.texte')}</p>
      <p data-anime>${c.lien('demo', { ancre: 'video', classe: 'bouton', texte: c.t('com.dial.lien') })}</p>
      ${c.media({ nom: 'grok/commerciaux-voix', alt: c.s('com.dial.alt'), classe: 'dial-photo', sizes: '(max-width: 900px) 100vw, 40vw', attrs: 'data-fx="parallaxe"' })}
    </div>
    <div class="fil" data-fil data-effet="fil-de-conversation">
      ${echange(c, 1)}
      ${echange(c, 2)}
      ${echange(c, 3, html`<div class="place" data-place data-effet="place-du-devis" aria-hidden="true"><div class="place-piste">${Array.from({ length: 24 }, (_, i) => html`<i style="--x:${(26 + ((i * 37) % 71)).toFixed(0)}%;--y:${(i * 29) % 46}px"></i>`)}<b><span>${c.t('com.dial.ici')}</span></b></div><p><span>${c.t('com.dial.bas')}</span><span>${c.t('com.dial.haut')}</span></p></div>`)}
    </div>
  </div>
</section>

<section class="axe section" id="dans-le-temps">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('com.axe.titre')}</h2>
    <div class="axe-ligne" data-axe data-effet="calendrier-des-gains" data-visuel>
      <span class="axe-trait" aria-hidden="true"><i></i></span>
      <ol>${[0, 3, 12].map((m) => html`<li class="axe-point axe-${m}"><span class="axe-quand">${c.t(`com.axe.a${m}`)}</span><strong>${c.t(`com.axe.a${m}t`)}</strong></li>`)}</ol>
      <span class="axe-mois" aria-hidden="true">${Array.from({ length: 13 }, () => html`<i></i>`)}</span>
    </div>
  </div>
</section>

<section class="relais fond-ciel" id="suite">
  <a class="conteneur relais-lien" href="${c.url('equipe-pricing')}" data-libelle="${c.libelle('equipe-pricing')}">
    <span class="relais-texte"><strong data-anime="lignes">${c.t('com.fin.titre')}</strong><span>${c.t('com.fin.texte')}</span></span>
    <span class="relais-barres" data-jouer data-effet="barres-qui-montent" data-visuel aria-hidden="true">${[28, 46, 38, 64, 52, 78, 70, 100].map((h, i) => html`<i style="--h:${h}%;--i:${i}"></i>`)}</span>
    <span class="relais-suite">${c.t('com.fin.lien')} ${fleche()}</span>
  </a>
</section>
`;
