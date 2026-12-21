/* Équipe pricing : écran partagé, un mur de tableaux de bord d'un côté, trois phrases de l'autre. */
import { html, brut, typo } from '../../outils/gabarit.mjs';
import { lienDemo, fleche, barres } from '../gabarits/pieces.mjs';

export const page = { cle: 'equipe-pricing', fichier: 'equipe-pricing', imagePartage: 'grok/accueil-atelier-1168.webp' };

const b = (v, l = 26) => v.map((h, i) => `<rect class="mb" style="--i:${i}" x="${i * (l + 8)}" y="${100 - h}" width="${l}" height="${h}" rx="3"/>`).join('');
const TUILES = [
  ['t-l', 1, `<svg viewBox="0 0 262 100" preserveAspectRatio="none">${b([30, 42, 36, 54, 62, 58, 80, 96])}</svg>`],
  ['t-c', 0, '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="38" fill="none" stroke="#3d6a82" stroke-width="18"/><circle class="mc" cx="50" cy="50" r="38" fill="none" stroke="#023047" stroke-width="18" pathLength="1" stroke-dasharray=".62 1" transform="rotate(-90 50 50)"/></svg>'],
  ['t-c', 0, '<svg viewBox="0 0 200 100" preserveAspectRatio="none"><path class="ml" d="M2 80 30 60 58 70 86 40 114 52 142 30 170 38 198 12" pathLength="1" fill="none" stroke="#023047" stroke-width="5"/></svg>'],
  ['t-c', 0, `<svg viewBox="0 0 200 100" preserveAspectRatio="none"><path d="M0 14h196M0 36h150M0 58h174M0 80h96" stroke="#023047" stroke-width="9"/></svg>`],
  ['t-c', 0, '<svg viewBox="0 0 120 100"><path d="M14 84a46 46 0 1 1 92 0" fill="none" stroke="#3d6a82" stroke-width="15" stroke-linecap="round"/><path class="mc" d="M14 84a46 46 0 0 1 66-41" fill="none" stroke="#ffb703" stroke-width="15" stroke-linecap="round"/></svg>'],
  ['t-l', 2, '<svg viewBox="0 0 262 100" preserveAspectRatio="none"><path d="M0 100V78L44 66 88 70 131 48 175 40 218 22 262 8V100z" fill="#23597a"/><path class="ml" d="M0 78 44 66 88 70 131 48 175 40 218 22 262 8" pathLength="1" fill="none" stroke="#ffb703" stroke-width="5"/></svg>'],
  ['t-c', 0, `<svg viewBox="0 0 194 100" preserveAspectRatio="none">${b([60, 44, 72, 38, 66, 52], 24)}</svg>`],
  ['t-c', 0, '<svg viewBox="0 0 200 100"><g fill="#023047"><circle cx="20" cy="70" r="7"/><circle cx="52" cy="48" r="12"/><circle cx="88" cy="62" r="6"/><circle cx="112" cy="30" r="15"/><circle cx="150" cy="52" r="9"/><circle cx="180" cy="22" r="11"/></g></svg>'],
  ['t-l', 3, '<svg viewBox="0 0 262 100" preserveAspectRatio="none"><path d="M0 8h214v15H0zM0 31h176v15H0zM0 54h236v15H0z" fill="#023047"/><path class="mr" d="M0 77h74v15H0z" fill="#fb8500"/></svg>'],
];

const GAINS = [
  `<svg class="tg" data-visuel data-boucle-css viewBox="0 0 92 72" aria-hidden="true">${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (i === 2 ? '' : `<rect x="${(i % 4) * 22}" y="${Math.floor(i / 4) * 22 + 24}" width="17" height="17" rx="4" fill="#023047"/>`)).join('')}<rect x="45.5" y="25.5" width="14" height="14" rx="4" fill="none" stroke="#fb8500" stroke-width="3"/><rect class="tg-j" x="44" y="24" width="17" height="17" rx="4" fill="#fb8500"/></svg>`,
  `<svg class="tg" data-visuel data-boucle-css viewBox="0 0 92 72" aria-hidden="true">${[22, 34, 44, 66].map((h, i) => `<rect class="tg-b" style="--i:${i}" x="${i * 23}" y="${70 - h}" width="17" height="${h}" rx="4" fill="${i === 3 ? '#fb8500' : '#023047'}"/>`).join('')}</svg>`,
  '<svg class="tg" data-visuel data-boucle-css viewBox="0 0 92 72" aria-hidden="true"><circle cx="46" cy="36" r="31" fill="none" stroke="#023047" stroke-width="7"/><path class="tg-a" d="M46 36V15" stroke="#fb8500" stroke-width="6" stroke-linecap="round"/><path d="M46 36h14" stroke="#023047" stroke-width="6" stroke-linecap="round"/></svg>',
];

export default (c) => html`
<section class="partage" id="debut">
  <div class="partage-texte">
    <h1 data-anime="lignes">${c.t('pri.titre')}</h1>
    <p class="chapo masque-ecran-bas" data-anime style="--delai:.12s">${c.t('pri.texte')}</p>
    <div class="couv-actions" data-anime style="--delai:.2s">${lienDemo(c, c.t('commun.actionEntete'), 'bouton', 'data-action-principale')}<p data-info-cle>${c.t('pri.info')}</p></div>
    <div class="phrases" data-phrases data-effet="trois-phrases">
      <p class="phrases-titre">${c.t('pri.s0')}</p>
      <ol>${[1, 2, 3].map((n) => html`<li data-phrase="${n}" tabindex="0"><span>${c.t(`pri.s${n}`)}</span></li>`)}</ol>
    </div>
  </div>
  <div class="mur fond-nuit" data-mur data-iris-centre role="img" aria-label="${c.s('pri.alt')}" data-visuel>
    <div class="mur-tuiles" aria-hidden="true">${TUILES.map(([cl, n, svg], i) => html`<div class="tuile ${cl}"${n ? brut(` data-tuile="${n}"`) : ''} style="--k:${i}"><span></span>${brut(svg)}</div>`)}</div>
  </div>
</section>

<section class="mois conteneur section" id="chaque-mois">
  <div class="mois-texte"><h2 data-anime="lignes">${c.t('pri.mois.titre')}</h2><p class="chapo" data-anime>${c.t('pri.mois.texte')}</p></div>
  <div class="douze" data-jouer data-effet="douze-mois" data-visuel aria-hidden="true">${c.s('pri.mois.lettres').split(' ').map((m, i) => html`<span style="--i:${i}"><i class="rendu">${i === 4 ? html`<em>${c.t('pri.mois.rendu')}</em>` : ''}</i><i class="passe" style="--hh:${[.86, .98, .8, .92, 1.04, .84, .95, .78, 1, .9, .97, .85][i]}"></i><b>${m}</b></span>`)}</div>
</section>

<section class="fond-ciel modele section" id="votre-modele">
  <div class="conteneur modele-grille">
    <div>
      <h2 data-anime="lignes">${c.t('pri.modele.titre')}</h2>
      <p class="chapo" data-anime>${c.t('pri.modele.texte')}</p>
      <div class="teintes" role="group" aria-label="${c.s('pri.modele.choix')}" data-teintes>${[['#1d4ed8', 1], ['#0f766e', 2], ['#b91c1c', 3], ['#6d28d9', 4], ['#18181b', 5]].map(([h, n]) => html`<button type="button" class="teinte" data-teinte="${h}" aria-pressed="${n === 1 ? 'true' : 'false'}" style="--t:${h}"><i aria-hidden="true"></i><span>${c.t(`pri.modele.c${n}`)}</span></button>`)}</div>
    </div>
    <div class="diapo-cadre">
      <div class="diapo diapo--fond" aria-hidden="true"></div><div class="diapo diapo--fond2" aria-hidden="true"></div>
      <div class="diapo" data-diapo data-effet="modele-a-vos-couleurs" data-visuel style="--t:#1d4ed8">
        <span class="diapo-voile" aria-hidden="true"></span>
        <p class="diapo-tete"><b>${c.t('pri.modele.dtitre')}</b><span>${c.t('pri.modele.logo')}</span></p>
        <div class="diapo-corps"><ul>${[1, 2, 3].map((n) => html`<li>${c.t(`pri.modele.d${n}`)}</li>`)}</ul><div class="diapo-graphe" aria-hidden="true">${[40, 52, 48, 66, 78, 92].map((h, i) => html`<i style="--h:${h}%;--i:${i}"></i>`)}</div></div>
        <p class="diapo-pied">${c.t('commun.exemple')} · ${c.t('pri.modele.page')}</p>
      </div>
    </div>
  </div>
</section>

<section class="creuse conteneur section" id="pourquoi">
  <div class="creuse-texte">
    <h2 data-anime="lignes">${c.t('pri.creuse.titre')}</h2>
    <p class="chapo" data-anime>${c.t('pri.creuse.texte')}</p>
    <p class="creuse-reponse" data-creuse-reponse role="status">${c.t('pri.creuse.r0')}</p>
    <button type="button" class="bouton" data-creuser><span>${c.t('pri.creuse.q1')}</span></button>
  </div>
  <div class="creuse-graphe" data-creuse data-effet="question-qui-creuse" data-visuel aria-hidden="true">
    <ol class="cg-fil" data-creuse-fil aria-label="${c.s('pri.creuse.fil')}">${[0, 1, 2].map((k) => html`<li${k ? brut(' hidden') : brut(' class="ici"')}>${c.t(`pri.creuse.f${k}`)}</li>`)}</ol>
    <div class="cg-barres" data-creuse-barres>${c.s('pri.creuse.n0').split('|').map((n, i) => html`<span style="--h:${[66, 88][i]}%;--i:${i}"${i ? brut(' class="vif"') : ''}><i>${i ? html`<em>${c.t('pri.creuse.t0')}</em>` : ''}</i><b>${n}</b></span>`)}</div>
    <p class="cg-note">${c.t('pri.creuse.note')}</p>
  </div>
  <script type="application/json" data-creuse-textes>${brut(JSON.stringify([0, 1, 2].map((k) => ({ reponse: typo(c.s(`pri.creuse.r${k}`)), question: typo(c.s(`pri.creuse.q${k + 1}`)), noms: c.s(`pri.creuse.n${k}`).split('|'), hauteurs: [[66, 88], [34, 12, 90, 22], [26, 92]][k], vif: [1, 2, 1][k], tag: typo(c.s(`pri.creuse.t${k}`)) }))).replace(/</g, '\\u003c'))}</script>
</section>

<section class="fond-ciel trois section" id="gains">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('pri.gain.titre')}</h2>
    <ul class="trois-liste" data-anime="cascade">${[1, 2, 3].map((n) => html`<li>${brut(GAINS[n - 1])}<strong>${c.t(`pri.gain.g${n}`)}</strong><span>${c.t(`pri.gain.g${n}t`)}</span></li>`)}</ul>
    <p class="trois-fin">${barres(9, 'trois-voix')}<span>${c.t('pri.fin.texte')}</span>${c.lien('demo', { classe: 'bouton', texte: c.t('commun.actionEntete') })}</p>
  </div>
</section>
`;
