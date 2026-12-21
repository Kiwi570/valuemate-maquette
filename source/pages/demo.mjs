/* Démo et contact : le cadran de 30 minutes, la vraie vidéo de Pricie, le formulaire. */
import { html, brut } from '../../outils/gabarit.mjs';
import { lienDemo, barres } from '../gabarits/pieces.mjs';

export const page = { cle: 'demo', fichier: 'demo', imagePartage: 'grok/demo-ouverture-1168.webp' };

const champ = (c, n, type = 'text', auto = '', classe = '') => html`<div class="champ ${classe}"><label for="f-${n}">${c.t(`demo.form.${n}`)}</label><input id="f-${n}" name="${n}" type="${type}"${auto ? brut(` autocomplete="${auto}"`) : ''} required></div>`;

export default (c) => html`
<section class="trente conteneur" id="debut">
  <div class="trente-texte">
    <h1 data-anime="lignes">${c.t('demo.titre')}</h1>
    <p class="chapo masque-ecran-bas" data-anime style="--delai:.12s">${c.t('demo.texte')}</p>
    <div class="couv-actions" data-anime style="--delai:.2s">${lienDemo(c, c.t('demo.action'), 'bouton bouton--grand', 'data-action-principale data-survol="magnetique"')}<p data-info-cle>${c.t('demo.info')}</p></div>
  </div>
  <div class="cadran" data-cadran data-effet="trente-minutes" data-iris-centre>
    ${c.media({ nom: 'grok/demo-ouverture', alt: c.s('demo.alt'), priorite: true, classe: 'cadran-photo', sizes: '(max-width: 900px) 70vw, 40vw', cadrage: '62% 66%', attrs: 'data-boucle-css' })}
    <svg class="cadran-svg" viewBox="0 0 400 400" aria-hidden="true">${Array.from({ length: 60 }, (_, i) => html`<path class="cd-t${i < 31 ? ' cd-d' : ''}" style="--i:${i}" d="M200 ${i % 5 ? 10 : 4}V${i % 5 ? 22 : 28}" transform="rotate(${i * 6} 200 200)"/>`)}<path class="cd-aiguille" data-aiguille d="M200 200V58"/><circle cx="200" cy="200" r="11"/></svg>
    <p class="cadran-min" aria-hidden="true"><b data-minutes>30</b> ${c.t('demo.min')}</p>
  </div>
</section>

<section class="fond-nuit video-s section" id="video">
  <div class="conteneur">
    <div class="video-tete"><h2 data-anime="lignes">${c.t('demo.video.titre')}</h2><p data-anime>${c.t('demo.video.texte')}</p></div>
    <div class="video-grille">
      <div class="lecteur" data-lecteur data-effet="ecran-qui-s-ouvre" data-jouer>
        <video preload="none" playsinline width="1112" height="750" poster="/assets/images/demo-affiche.webp" aria-label="${c.s('demo.video.lire')}"><source src="/assets/video/demo.mp4" type="video/mp4"></video>
        <button type="button" class="lecture" data-lecture aria-label="${c.s('demo.video.lire')}"><svg viewBox="0 0 60 60" aria-hidden="true"><path d="M22 15v30l25-15z" fill="currentColor"/></svg></button>
      </div>
      <div class="chapitres"><p>${c.t('demo.video.chap')}</p><ol>${[[7, '0:07'], [28, '0:28'], [64, '1:04'], [88, '1:28']].map(([s, t], i) => html`<li><button type="button" data-chapitre="${s}"><span>${t}</span><b>${c.t(`demo.video.c${i + 1}`)}</b></button></li>`)}</ol>${barres(9, 'chap-voix')}</div>
    </div>
  </div>
</section>

<section class="ecrire conteneur section" id="ecrire">
  <div class="ecrire-cote">
    <h2 data-anime="lignes">${c.t('demo.form.titre')}</h2>
    <p data-anime>${c.t('demo.form.texte')}</p>
    <div class="lettre" data-lettre data-effet="lettre-qui-s-ecrit" data-visuel data-visible aria-hidden="true"><p data-lettre-texte><span>${c.t('demo.form.b0')}</span> <span data-l-nom></span> <span data-l-corps>${c.t('demo.form.b3')}</span></p></div>
    <p class="ecrire-didier"><img src="/assets/images/didier-vrignaud.webp" alt="" width="170" height="170" loading="lazy"><span><b>${c.t('demo.form.didier')}</b><br><a href="mailto:${c.site.contact.email}">${c.site.contact.email}</a></span></p>
  </div>
  <form data-formulaire class="formulaire" action="#" novalidate data-l-modeles="${c.s('demo.form.b1')}|${c.s('demo.form.b2')}|${c.s('demo.form.b3')}">
    <div class="champs">${champ(c, 'prenom', 'text', 'given-name')}${champ(c, 'nom', 'text', 'family-name')}${champ(c, 'email', 'email', 'email')}${champ(c, 'entreprise', 'text', 'organization')}${champ(c, 'fonction', 'text', 'organization-title')}
    <div class="champ"><label for="f-sujet">${c.t('demo.form.sujet')}</label><select id="f-sujet" name="sujet"><option value="commerciaux">${c.t('demo.form.s1')}</option><option value="pricing">${c.t('demo.form.s2')}</option><option value="deux" selected>${c.t('demo.form.s3')}</option></select></div></div>
    <div class="champ"><label for="f-message">${c.t('demo.form.message')}</label><textarea id="f-message" name="message" rows="4" required></textarea></div>
    <p class="mention-donnees">${c.t('demo.form.donnees')}</p>
    <button type="submit" class="bouton">${c.t('demo.form.envoyer')}</button>
    <p data-message-envoi role="status" tabindex="-1" hidden></p>
  </form>
</section>
`;
