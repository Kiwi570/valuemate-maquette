/* Accueil. Ouverture : le logo en fenêtre sur la scène de vente. Puis le moment, « Tenez le micro ». */
import { html, brut, typo } from '../../outils/gabarit.mjs';
import { marque, micro, barres, fleche, euros, lienDemo } from '../gabarits/pieces.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'grok/accueil-ouverture-1168.webp' };

const pct = (c, n, d = 1) => new Intl.NumberFormat(c.l === 'fr' ? 'fr-FR' : 'en-GB', { minimumFractionDigits: d, maximumFractionDigits: d }).format(n);
export const pourcent = (c, n, d = 0) => (c.l === 'fr' ? `${pct(c, n, d)} %` : `${pct(c, n, d)}%`);

function ouverture(c) {
  return html`<section class="hero" id="debut">
  <div class="hero-texte">
    <h1 class="hero-titre" data-anime="gsap"><span class="hero-ligne">${c.t('accueil.hero.titre')}</span></h1>
    <p class="hero-intro masque-ecran-bas">${c.t('accueil.hero.texte')}</p>
    <div class="hero-actions">
      ${c.lien('demo', { classe: 'bouton', texte: c.t('commun.actionEntete'), attrs: 'data-action-principale data-survol="magnetique"' })}
      <a class="bouton bouton--contour" href="#tenez-le-micro">${micro()}<span>${c.t('accueil.hero.essayer')}</span></a>
      <p class="hero-info" data-info-cle>${c.t('accueil.hero.info')}</p>
    </div>
  </div>
  <div class="hero-logo" data-iris-centre data-hero-logo>
    <div class="hero-ondes" data-boucle-css data-effet="voix-qui-porte" data-audit-ignorer aria-hidden="true"><i style="--i:0"></i><i style="--i:1"></i><i style="--i:2"></i></div>
    <div class="hero-fenetre" data-boucle-css>${c.media({ nom: 'grok/accueil-ouverture', alt: c.s('accueil.hero.alt'), priorite: true, sizes: '(max-width: 760px) 80vw, 46vw', classe: 'hero-photo' })}</div>
    ${marque('hero-traits', 9)}
    <p class="hero-question">${c.t('accueil.hero.question')}</p>
    <div class="hero-reponse" data-hero-reponse data-effet="reponse-dans-le-logo" aria-hidden="true">
      <p class="hr-face hr-face--ecoute" data-ephemere><span>${c.t('accueil.hero.ecoute')}</span>${barres(7, 'hr-barres')}</p>
      <p class="hr-face hr-face--conseil" data-ephemere><span>${c.t('accueil.hero.conseillee')}</span><b>${c.l === 'fr' ? '6 %' : '6%'}</b></p>
    </div>
  </div>
</section>`;
}

function moment(c) {
  const d = c.donnees.devis;
  const base = d.lignes.reduce((s, l) => s + l.montant, 0);
  const total = Math.round(base * (1 - d.depart / 100));
  const textes = {};
  for (const k of ['r1non', 'r1oui', 'r2', 'r3', 'bonjour', 'micro', 'ecoute', 'relachez', 'pense', 'parle', 'encore', 'reprendre', 'finTitre', 'voixOn', 'voixOff', 'q1', 'q2', 'q3']) textes[k] = typo(c.s(`moment.${k}`));
  const reponses = [c.s('moment.r1non', { d: d.depart, l: d.limite, g: euros(c, Math.round(base * (d.depart - d.limite) / 100)) }), c.s('moment.r2'), c.s('moment.r3')];
  return html`<section class="fond-nuit mo" id="tenez-le-micro" data-moment data-effet="tenez-le-micro" data-masque-barre data-etat="repos">
  <canvas class="mo-onde" data-mo-onde aria-hidden="true" data-audit-ignorer></canvas>
  <div class="conteneur mo-cadre">
    <div class="mo-tete">
      <h2 data-anime="lignes">${c.t('moment.titre')}</h2>
      <p class="mo-intro masque-ecran-bas">${c.t('moment.intro')}</p>
    </div>
    <div class="mo-devis devis" data-devis data-visuel>
      <div class="devis-haut">
        <p class="devis-nom"><b>${c.t('moment.devis')}</b><span>${c.t('moment.devisNote')}</span></p>
        <p class="devis-chiffre devis-marge"><span>${c.t('moment.marge')}</span><strong data-marge>${pourcent(c, (total - d.cout) / total * 100, 1)}</strong></p>
        <p class="devis-chiffre"><span>${c.t('moment.prix')}</span><strong data-total data-prix>${euros(c, total)}</strong></p>
      </div>
      <div class="devis-jauge" aria-hidden="true"><i data-jauge style="transform:scaleX(${((total - d.cout) / total).toFixed(4)})"></i></div>
      <ul class="devis-lignes">
        ${d.lignes.map((l, i) => html`<li data-ligne="${l.id}"${l.ajuste ? brut(` data-ajuste="${l.ajuste}"`) : ''}><span class="dl-nom">${l.nom}</span><em class="dl-delta" data-delta aria-hidden="true">${l.ajuste ? `${l.ajuste > 0 ? '+' : '−'}${Math.abs(l.ajuste)}${c.l === 'fr' ? ' %' : '%'}` : ''}</em><span class="dl-prix" data-montant>${euros(c, l.montant)}</span></li>`)}
        <li class="dl-frais" data-ligne="frais"><span class="dl-nom">${c.t('moment.frais')}</span><em class="dl-delta" data-delta aria-hidden="true">+</em><span class="dl-prix">${euros(c, d.frais)}</span></li>
      </ul>
      <div class="devis-remise">
        <label for="mo-remise">${c.t('moment.remise')} <output for="mo-remise" data-remise>${pourcent(c, d.depart)}</output></label>
        <div class="remise-piste"><input id="mo-remise" type="range" min="0" max="20" step="1" value="${d.depart}" data-mo-curseur><span class="remise-limite" data-limite aria-hidden="true" style="--p:${d.limite / 20}"><i>${c.t('moment.limite', { n: d.limite })}</i></span></div>
        <p class="devis-cout"><span>${c.t('moment.cout')}</span> <strong data-cout>− ${euros(c, base - total)}</strong></p>
        <div class="pieces" data-pieces aria-hidden="true">${Array.from({ length: 20 }, (_, i) => html`<i${i < d.depart ? brut(' class="la"') : ''} style="--i:${i}"></i>`)}</div>
      </div>
      <p class="devis-tampon" data-tampon data-superpose aria-hidden="true">${c.t('moment.tampon')}</p>
    </div>
    <div class="mo-dialogue">
      <div class="pricie">
        <div class="pricie-cadre" data-pricie><img src="/assets/images/pricie/pricie.webp" alt="${c.l === 'fr' ? 'Pricie, l’avatar animé de ValueMate' : 'Pricie, the animated ValueMate avatar'}" width="240" height="240"></div>
        <p class="pricie-nom"><b>${c.t('moment.pricie')}</b><span>${c.t('moment.role')}</span></p>
      </div>
      <div class="echange" data-echange>
        <p class="bulle bulle--moi" data-question>${c.t('moment.q1')}</p>
        <p class="bulle bulle--elle" data-reponse role="status">${c.t('moment.bonjour')}</p>
      </div>
      <ol class="mo-sansjs">${[1, 2, 3].map((n, i) => html`<li><b>${c.t(`moment.q${n}`)}</b> ${reponses[i]}</li>`)}</ol>
    </div>
    <div class="mo-choix">
      <div class="mo-questions" role="group" aria-label="${c.s('moment.choix')}" data-questions>
        ${[1, 2, 3].map((n) => html`<button type="button" class="question" data-q="${n}" aria-pressed="${n === 1 ? 'true' : 'false'}"><span>${c.t(`moment.q${n}`)}</span></button>`)}
      </div>
      <div class="mo-fin" data-fin>
        <p class="mo-fin-titre" data-fin-titre>${c.t('moment.finTitre', { g: euros(c, 10563) })}</p>
        <p class="mo-fin-texte">${c.t('moment.finTexte')}</p>
        <div class="mo-fin-actions">${c.lien('demo', { classe: 'bouton', texte: c.t('commun.actionEntete') })}<button type="button" class="mo-encore" data-recommencer>${c.t('moment.recommencer')}</button></div>
      </div>
    </div>
    <div class="mo-commande">
      <button type="button" class="micro" data-micro aria-describedby="mo-note"><span class="micro-halo" aria-hidden="true"></span><svg class="micro-anneau" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="55" pathLength="1" data-anneau/></svg>${micro()}<span class="visuellement-cache">${c.t('moment.micro')}</span></button>
      <p class="micro-consigne" data-consigne aria-hidden="true">${c.t('moment.micro')}</p>
      <p class="mo-note" id="mo-note">${c.t('moment.note')}</p>
      <button type="button" class="pricie-voix" data-voix aria-pressed="false" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/><path class="vx" d="M15 9a4.2 4.2 0 0 1 0 6M17.6 6.4a8 8 0 0 1 0 11.2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span>${c.t('moment.voixOff')}</span></button>
    </div>
  </div>
  <script type="application/json" data-mo-textes>${brut(JSON.stringify({ textes, devis: { cout: d.cout, depart: d.depart, limite: d.limite, frais: d.frais, lignes: d.lignes.map(({ id, montant, ajuste = 0 }) => ({ id, montant, ajuste })) } }).replace(/</g, '\\u003c'))}</script>
</section>`;
}

/* Cent devis posés au-dessus d'une table : 83 perdent une pièce. */
function constat(c) {
  const cent = Array.from({ length: 100 }, (_, i) => i);
  const gardent = new Set([4, 11, 18, 23, 29, 37, 40, 46, 52, 55, 61, 68, 74, 79, 83, 90, 96]);   // 17 devis qui tiennent leur prix
  const piles = Array.from({ length: 10 }, (_, col) => cent.filter((i) => i % 10 === col && !gardent.has(i)).length);
  return html`<section class="constat conteneur" id="constat">
  <div class="constat-texte">
    <h2><span class="constat-chiffre" data-anime="lettres">${c.t('constat.chiffre')}</span> <span class="constat-titre" data-anime="lignes">${c.t('constat.titre')}</span></h2>
    <p class="chapo" data-anime>${c.t('constat.texte')}</p>
  </div>
  <div class="constat-scene" data-cent data-effet="cent-devis" data-visuel role="img" aria-label="${c.s('constat.alt')}">
    <div class="cent-devis" aria-hidden="true">${cent.map((i) => html`<i class="${gardent.has(i) ? 'tient' : 'perd'}"></i>`)}</div>
    <div class="cent-table" aria-hidden="true">${piles.map((n, col) => html`<span class="pile">${Array.from({ length: n }, (_, k) => html`<b style="--k:${k};--c:${col}"></b>`)}</span>`)}</div>
  </div>
</section>`;
}

function gains(c) {
  const graduations = Array.from({ length: 41 }, (_, i) => i);
  return html`<section class="gains conteneur" id="gains">
  <h2 data-anime="lignes">${c.t('gains.titre')}</h2>
  <div class="gain" data-gain>
    <p class="gain-chiffre">${c.t('gains.g1')}</p>
    <p class="gain-texte"><b>${c.t('gains.g1t')}</b>${c.t('gains.g1d')}</p>
    <div class="gain-dessin gd-regles" data-effet="devis-dans-la-regle" data-visuel aria-hidden="true"><span class="gd-bande"><em>${c.t('gains.politique')}</em></span>${Array.from({ length: 14 }, (_, i) => html`<i style="--i:${i};--d:${[-46, 34, -8, 58, -62, 12, -30, 50, 6, -54, 40, -20, 26, -38][i]}"></i>`)}</div>
  </div>
  <div class="gain" data-gain>
    <p class="gain-chiffre">${c.t('gains.g2')}</p>
    <p class="gain-texte"><b>${c.t('gains.g2t')}</b>${c.t('gains.g2d')}</p>
    <div class="gain-dessin gd-bps" data-effet="regle-bps" data-visuel aria-hidden="true"><span class="gd-zone"></span>${graduations.map((i) => html`<i${i % 10 === 0 ? brut(' class="g"') : ''}></i>`)}<em class="gd-n0">0</em><em class="gd-n20">20</em><em class="gd-n30">30</em><em class="gd-n40">40 bps</em><span class="gd-curseur"></span></div>
  </div>
  <div class="gain" data-gain>
    <p class="gain-chiffre">${c.t('gains.g3')}</p>
    <p class="gain-texte"><b>${c.t('gains.g3t')}</b>${c.t('gains.g3d')}</p>
    <div class="gain-dessin gd-mois" data-effet="deux-jours" data-visuel aria-hidden="true">${Array.from({ length: 20 }, (_, i) => html`<i${i === 7 ? brut(' class="j1"') : i === 13 ? brut(' class="j2"') : ''}><span></span></i>`)}</div>
  </div>
</section>`;
}

function equipes(c) {
  return html`<section class="fond-ciel equipes section" id="equipes">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('equipes.titre')}</h2>
    <div class="portes" data-portes>
      <a class="porte porte--ventes" href="${c.url('commerciaux')}" data-libelle="${c.libelle('commerciaux')}">
        <span class="porte-tete"><small>${c.t('equipes.vl')}</small><strong>${c.t('equipes.v')}</strong><span class="porte-texte">${c.t('equipes.vt')}</span></span>
        <span class="porte-scene ps-ventes" data-effet="question-reponse" data-visuel aria-hidden="true"><em class="ps-moi">${c.t('equipes.vq')}</em><em class="ps-elle">${c.t('equipes.vr')}</em></span>
        <span class="porte-fleche">${fleche()}</span>
      </a>
      <a class="porte porte--pricing" href="${c.url('equipe-pricing')}" data-libelle="${c.libelle('equipe-pricing')}">
        <span class="porte-tete"><small>${c.t('equipes.pl')}</small><strong>${c.t('equipes.p')}</strong><span class="porte-texte">${c.t('equipes.pt')}</span></span>
        <span class="porte-scene ps-pricing" data-effet="graphiques-en-phrases" data-visuel aria-hidden="true">${[[34, 58, 46, 80, 66, 96], [70, 44, 88, 60, 92, 74], [92, 78, 70, 56, 48, 30]].map((b, i) => html`<em style="--i:${i}"><span class="psb">${b.map((h) => html`<i style="--h:${h}%"></i>`)}</span><span class="pst">${c.t(`equipes.p${i + 1}`)}</span></em>`)}</span>
        <span class="porte-fleche">${fleche()}</span>
      </a>
    </div>
  </div>
</section>`;
}

function outils(c) {
  return html`<section class="outils conteneur section" id="outils">
  <div class="outils-tete"><h2 data-anime="lignes">${c.t('outils.titre')}</h2><p class="chapo" data-anime>${c.t('outils.texte')}</p></div>
  <div class="branchement" data-branchement data-effet="sources-qui-se-branchent">
    <svg class="cables" data-cables aria-hidden="true"></svg>
    <ul class="sources">${['Crm', 'Bi', 'Prix', 'Excel', 'Rien'].map((k) => html`<li class="source" data-source><b>${c.t(`outils.f${k}`)}</b><span>${c.t(`outils.n${k}`)}</span><i class="prise" aria-hidden="true"></i></li>`)}</ul>
    <div class="centrale" data-centrale data-visuel aria-hidden="true">${marque('centrale-marque', 11)}${barres(5, 'centrale-voix')}</div>
  </div>
</section>`;
}

function demarche(c) {
  return html`<section class="fond-nuit demarche section" id="demarche">
  <div class="conteneur demarche-grille">
    <div>
      <h2 data-anime="lignes">${c.t('demarche.titre')}</h2>
      <ol class="etapes" data-etapes>${[1, 2, 3, 4].map((n) => html`<li data-etape><b>${c.t(`demarche.e${n}`)}</b><span>${c.t(`demarche.e${n}t`)}</span></li>`)}</ol>
      <p class="demarche-club">${c.t('demarche.club')}</p>
    </div>
    <div class="demarche-visuel">
      ${c.media({ nom: 'grok/accueil-atelier', alt: c.s('demarche.alt'), classe: 'demarche-photo', sizes: '(max-width: 900px) 100vw, 46vw', attrs: 'data-fx="parallaxe"' })}
      <div class="fiche" data-fiche data-effet="fiche-de-poste">
        <p class="fiche-tete"><img src="/assets/images/pricie/pricie.webp" alt="" width="240" height="240" loading="lazy"><span><small>${c.t('demarche.fiche')}</small><b>${c.t('demarche.f0')}</b></span></p>
        <dl>${[1, 2, 3, 4].map((n) => html`<div data-champ><dt>${c.t(`demarche.f${n}`)}</dt><dd><span>${c.t(`demarche.f${n}v`)}</span></dd></div>`)}</dl>
        <p class="fiche-tampon" data-fiche-tampon data-superpose aria-hidden="true">${c.t('demarche.tampon')}</p>
      </div>
    </div>
  </div>
</section>`;
}

/* La crêpe (en français) ou le gâteau (en anglais) : la dernière question du client. */
export const gourmandise = (c, classe = '') => (c.l === 'fr'
  ? html`<svg class="crepe ${classe}" viewBox="0 0 320 200" data-effet="crepe-qui-saute" aria-hidden="true"><rect x="196" y="140" width="118" height="17" rx="8.5" transform="rotate(-9 200 148)" fill="#023047"/><path d="M24 134h194l-13 32q-5 11-16 11H53q-11 0-16-11z" fill="#023047"/><g class="crepe-vol"><g class="crepe-tour"><ellipse cx="121" cy="132" rx="84" ry="13" fill="#e79b00"/><ellipse cx="121" cy="128" rx="84" ry="12" fill="#ffb703"/><ellipse cx="96" cy="127" rx="14" ry="3" fill="#fb8500"/><ellipse cx="142" cy="130" rx="20" ry="3.4" fill="#fb8500"/><ellipse cx="120" cy="122" rx="9" ry="2" fill="#fb8500"/></g></g></svg>`
  : html`<svg class="crepe gateau ${classe}" viewBox="0 0 320 200" data-effet="crepe-qui-saute" aria-hidden="true"><path d="M40 176h240" stroke="#023047" stroke-width="10" stroke-linecap="round"/><g class="crepe-vol"><path d="M78 100h164v66H78z" fill="#5a2d16"/><path d="M78 128h164v10H78z" fill="#ffb703"/><path d="M70 92a14 14 0 0 1 14-14h152a14 14 0 0 1 14 14v10c0 10-14 10-16 0-2 14-20 14-22 0-2 18-24 18-26 0-2 12-20 12-22 0-2 20-24 20-26 0-2 12-20 12-22 0-2 16-22 16-24 0-2 10-22 10-22 0z" fill="#3b1c0d"/><g class="crepe-tour"><path d="M155 50h10v28h-10z" fill="#8ecae6"/><path d="M160 24c9 10 9 22 0 24-9-2-9-14 0-24z" fill="#fb8500"/></g></g></svg>`);

function faq(c) {
  return html`<section class="faq conteneur section" id="questions">
  <h2 data-anime="lignes">${c.t('faq.titre')}</h2>
  <div class="faq-liste" data-faq data-anime="cascade">${[1, 2, 3, 4, 5].map((n) => html`<details class="faq-item"${n === 5 ? brut(' data-crepe') : ''}><summary><span>${c.t(`faq.q${n}`)}</span><i aria-hidden="true"></i></summary><div class="faq-corps"><div><p>${c.t(`faq.r${n}`)}</p>${n === 5 ? gourmandise(c) : ''}</div></div></details>`)}</div>
</section>`;
}

function appel(c) {
  return html`<section class="appel" id="rendez-vous-accueil">
  ${c.media({ nom: 'grok/accueil-appel', alt: c.s('appel.alt'), classe: 'appel-photo', sizes: '100vw', cadrageMobile: '88% 50%', attrs: 'data-fx="zoom" data-fx-force="10"' })}
  <div class="appel-texte">
    <h2 data-anime="lignes">${c.t('appel.titre')}</h2>
    <p class="chapo" data-anime>${c.t('appel.texte')}</p>
    ${lienDemo(c, c.t('commun.actionEntete'), 'bouton bouton--grand', 'data-survol="magnetique"')}
  </div>
</section>`;
}

export default (c) => html`
${ouverture(c)}
${moment(c)}
${constat(c)}
${gains(c)}
${equipes(c)}
${outils(c)}
${demarche(c)}
${faq(c)}
${appel(c)}
`;
