/* Qui nous sommes : ouverture typographique sur 7 000 points qui se rassemblent en logo. */
import { html } from '../../outils/gabarit.mjs';
import { marque, fleche, barres, lienDemo } from '../gabarits/pieces.mjs';

export const page = { cle: 'qui-nous-sommes', fichier: 'qui-nous-sommes', imagePartage: 'grok/accueil-appel-1280.webp' };

export default (c) => html`
<section class="fond-nuit points-s" id="debut">
  <canvas class="points" data-points data-effet="sept-mille-points" data-iris-centre data-visuel role="img" aria-label="${c.s('qui.points')}"></canvas>
  <div class="conteneur points-texte">
    <h1 data-anime="lignes">${c.t('qui.titre')}</h1>
    <p class="chapo masque-ecran-bas" data-anime style="--delai:.12s">${c.t("qui.texte")}</p>
    <div class="couv-actions" data-anime style="--delai:.2s"><a class="bouton" href="#equipe" data-action-principale>${c.t('qui.action')}</a><p data-info-cle>${c.t('qui.info')}</p></div>
  </div>
</section>

<section class="alliance conteneur section" id="alliance">
  <h2 data-anime="lignes">${c.t('qui.alliance.titre')}</h2>
  <div class="deux-bulles" data-deux-bulles data-effet="deux-bulles" data-visuel>
    <div class="db db-a"><h3>${c.t('qui.alliance.a')}</h3><p>${c.t('qui.alliance.at')}</p></div>
    <div class="db db-b"><h3>${c.t('qui.alliance.b')}</h3><p>${c.t('qui.alliance.bt')}</p></div>
    <div class="db-centre" data-superpose aria-hidden="true">${barres(7)}<b>${c.t('qui.alliance.ab')}</b></div>
  </div>
</section>

<section class="fond-ciel gens section" id="equipe">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('qui.equipe.titre')}</h2>
    <ul class="gens-liste" data-anime="cascade">
      <li><img src="/assets/images/malik-rajan.webp" alt="Malik Rajan" width="170" height="170" loading="lazy"><span class="gens-nom">Malik Rajan</span><span class="gens-role">${c.t('qui.equipe.malik')}</span><span class="gens-lien">${lienDemo(c, c.t('qui.equipe.rdv'), 'lien-fleche')}</span></li>
      <li><img src="/assets/images/didier-vrignaud.webp" alt="Didier Vrignaud" width="170" height="170" loading="lazy"><span class="gens-nom">Didier Vrignaud</span><span class="gens-role">${c.t('qui.equipe.didier')}</span><span class="gens-lien">${c.lien('demo', { ancre: 'ecrire', classe: 'lien-fleche', texte: html`<span>${c.t('qui.equipe.ecrire')}</span>${fleche()}` })}</span></li>
      <li><img src="/assets/images/pricie/pricie.webp" alt="Pricie" width="240" height="240" loading="lazy"><span class="gens-nom">Pricie</span><span class="gens-role">${c.t('qui.equipe.pricie')}</span><span class="gens-lien">${c.lien('accueil', { ancre: 'tenez-le-micro', classe: 'lien-fleche', texte: html`<span>${c.t('qui.equipe.essayer')}</span>${fleche()}` })}</span></li>
    </ul>
  </div>
</section>

<section class="club conteneur section" id="club">
  ${c.media({ nom: 'grok/accueil-appel', alt: c.s('appel.alt'), classe: 'club-photo', sizes: '(max-width: 900px) 100vw, 56vw', cadrage: '80% 50%', attrs: 'data-fx="parallaxe"' })}
  <div class="club-texte">
    <h2 data-anime="lignes">${c.t('qui.club.titre')}</h2>
    <p class="chapo" data-anime>${c.t('qui.club.texte')}</p>
    <p><a class="bouton bouton--nuit" href="${c.donnees.liens.club}" target="_blank" rel="noopener"><span>${c.t('qui.club.lien')}</span>${fleche()}</a></p>
  </div>
</section>
`;
