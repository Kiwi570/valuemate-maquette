/* Qui nous sommes : ouverture typographique sur 7 000 points qui se rassemblent en logo. */
import { html, brut } from '../../outils/gabarit.mjs';
import { marque, fleche, barres, lienDemo } from '../gabarits/pieces.mjs';

/* La table du Club, vue de dessus : huit places autour d'une table ronde ; votre équipe (bleu nuit) à gauche, les experts du Club
   (orange) à droite, ValueMate au milieu. Les personnes prennent place quand la section arrive à l'écran. */
function tableDuClub() {
  const R = 182, cx = 300, cy = 230;
  const qui = ['', 'expert', 'expert', 'expert', '', 'equipe', 'equipe', 'equipe'];
  const places = qui.map((q, k) => {
    const a = -90 + k * 45, r = (a * Math.PI) / 180, x = (cx + R * Math.cos(r)).toFixed(1), y = (cy + R * Math.sin(r)).toFixed(1);
    const ordre = q === 'equipe' ? k - 5 : q === 'expert' ? k + 2 : 0;
    const personne = q ? `<g class="ct-p ct-p--${q}" style="--k:${ordre}"><ellipse cx="0" cy="-4" rx="31" ry="19"/><circle cx="0" cy="12" r="15"/></g>` : '';
    return `<g class="ct-place" transform="translate(${x} ${y}) rotate(${a + 90})"><rect class="ct-dos" x="-31" y="-38" width="62" height="13" rx="6.5"/><rect class="ct-siege" x="-29" y="-27" width="58" height="52" rx="17"/>${personne}</g>`;
  }).join('');
  const feuilles = [[-62, -40, -14], [44, 34, 12], [-30, 58, 6]].map(([x, y, t]) => `<g class="ct-feuille" transform="translate(${cx + x} ${cy + y}) rotate(${t})"><rect x="-22" y="-28" width="44" height="56" rx="6"/><path d="M-13 -14h26M-13 -3h18M-13 8h22"/></g>`).join('');
  return `<svg class="ct-dessin" viewBox="0 0 600 460" aria-hidden="true" focusable="false"><circle class="ct-table" cx="${cx}" cy="${cy}" r="124"/>${feuilles}${places}</svg>`;
}

export const page = { cle: 'qui-nous-sommes', fichier: 'qui-nous-sommes', imagePartage: 'grok/accueil-appel-1280.webp' };

export default (c) => html`
<section class="fond-nuit points-s" id="debut">
  <canvas class="points" data-points data-effet="sept-mille-points" data-iris-centre data-visuel role="img" aria-label="${c.s('qui.points')}"></canvas>
  ${marque('points-repli', 9, 'data-visuel')}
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
  <div class="table-club" data-jouer data-effet="table-du-club" data-visuel role="img" aria-label="${c.s('qui.club.alt')}">${brut(tableDuClub())}
    <div class="ct-centre" aria-hidden="true">${marque('ct-marque', 12)}${barres(5, 'ct-voix')}</div>
    <span class="ct-chip ct-chip--equipe" aria-hidden="true">${c.t('qui.club.equipe')}</span>
    <span class="ct-chip ct-chip--experts" aria-hidden="true">${c.t('qui.club.experts')}</span>
  </div>
  <div class="club-texte">
    <h2 data-anime="lignes">${c.t('qui.club.titre')}</h2>
    <p class="chapo" data-anime>${c.t('qui.club.texte')}</p>
    <p><a class="bouton bouton--nuit" href="${c.donnees.liens.club}" target="_blank" rel="noopener"><span>${c.t('qui.club.lien')}</span>${fleche()}</a></p>
  </div>
</section>
`;
