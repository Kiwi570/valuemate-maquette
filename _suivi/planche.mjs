import fs from 'node:fs';
const P = '/home/claude/polices/node_modules/@fontsource-variable/';
const f = (p, n) => `data:font/woff2;base64,${fs.readFileSync(P + p).toString('base64')}`;
const ff = (nom, p, w) => `@font-face{font-family:"${nom}";src:url(${f(p)}) format("woff2");font-weight:${w};font-display:block}`;
const dirs = [
 { n: 'A', nom: 'Tenez le micro', reco: true, cls: 'a', titre: 'Le bon prix, au moment du devis.',
   polices: 'Gabarito + Instrument Sans', trait: 'Titres unis, ronds et francs',
   fond: 'Ciel très clair, bandes bleu nuit', accueil: 'Outil d’abord : l’agent répond dès le deuxième écran, puis les gains, les deux équipes, vos outils, la démarche, les questions',
   moment: 'Le visiteur règle la remise d’un devis, garde le doigt sur le micro, et ValueMate lui répond en une phrase.',
   comprend: 'Il comprend qu’un commercial peut demander le bon prix à voix haute, sans ouvrir un tableau de bord (le vrai bouton « Hold to talk » du produit, +20 à 30 bps de marge en 12 mois).',
   ensuite: 'Il peut ensuite réserver 30 minutes de démo.', forme: 'L’outil utile · à la main, sur place · juste après l’ouverture',
   tel: 'Au doigt : curseur de remise et gros bouton micro sous le pouce', remplace: 'les cinq cartes de fonctions et la vidéo muette', favori: 'Skapelys et Fit-Tri',
   pal: [['#E6F2F9','Ciel clair','#023047'],['#8ECAE6','Ciel','#023047'],['#023047','Bleu nuit','#fff'],['#FB8500','Orange (boutons)','#023047'],['#FFB703','Jaune','#023047']], contraste: 'Texte des boutons 5,6:1 · texte courant 12,2:1' },
 { n: 'B', nom: '83 devis sur 100', contre: true, cls: 'b', titre: '83 devis sur 100 laissent de l’argent sur la table.',
   polices: 'Funnel Display + Funnel Sans', trait: 'Titres unis, très grands, chiffres géants',
   fond: 'Bleu ciel franc, en aplat, et blanc', accueil: 'Grand récit en affiches : le constat, la table, la réponse, les deux équipes côte à côte, la démarche',
   moment: 'Le visiteur fait défiler cent devis posés sur une table : quatre-vingt-trois laissent rouler une pièce, qui s’empile au bord.',
   comprend: 'Il comprend ce que coûte une remise donnée sans repère (83 % des devis), puis voit les pièces revenir quand ValueMate parle (+20 à 30 bps en 12 mois).',
   ensuite: 'Il peut ensuite voir une démo sur ses propres devis.', forme: 'Le trajet · scène au défilement · au milieu de l’accueil',
   tel: 'La table en hauteur, les pièces tombent vers le bas de l’écran', remplace: 'le bandeau « 83 % » et les trois chiffres', favori: 'Dépannage 60 et Cool Canyoning',
   pal: [['#8ECAE6','Ciel franc','#023047'],['#FFFFFF','Blanc','#023047'],['#023047','Bleu nuit','#fff'],['#FFB703','Pièces','#023047'],['#FB8500','Orange (boutons)','#023047']], contraste: 'Texte des boutons 5,6:1 · texte sur ciel 7,7:1' },
 { n: 'C', nom: 'La voix qui devient un prix', cls: 'c', titre: 'L’agent IA que vos équipes de vente attendaient.',
   polices: 'Mona Sans + Manrope', trait: 'Titres larges, fins puis gras',
   fond: 'Bleu nuit profond, sections utiles en clair', accueil: 'Un fil continu : l’onde traverse la page et devient tour à tour courbe, barres, phrase et page de synthèse',
   moment: 'Le visiteur voit une question parlée onduler sur tout l’écran, se ranger en barres, puis en une phrase de recommandation.',
   comprend: 'Il comprend ce que fait l’outil : écouter, analyser vos données, répondre simplement (les cinq fonctions du site).',
   ensuite: 'Il peut ensuite choisir son équipe : commerciaux ou pricing.', forme: 'La matière vivante · joue tout seul, suit le pointeur · dans l’ouverture',
   tel: 'L’onde passe à la verticale du titre et réagit au toucher', remplace: 'l’ordinateur photographié de l’ouverture', favori: 'Laure Polin et Observatoire des CSE',
   pal: [['#021B2B','Nuit','#F4FAFD'],['#023047','Bleu nuit','#fff'],['#8ECAE6','Onde','#023047'],['#FB8500','Orange (boutons)','#021B2B'],['#F4FAFD','Clair','#023047']], contraste: 'Texte des boutons 7,1:1 · texte courant 16,7:1' } ];
const logo = (c) => `<svg viewBox="0 0 64 60" width="46" height="43" aria-hidden="true" fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round"><path d="M6 6h32v28H18l-8 8v-8H6z"/><path d="M26 18h32v28h-4v8l-8-8H26z"/></svg>`;
const html = `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>ValueMate · trois directions</title>
<meta name="claude:search" content="Planche de trois directions artistiques pour la maquette du site ValueMate : palette, polices de titres, plan de l’accueil et moment interactif de chaque direction.">
<style>
${ff('Gabarito','gabarito/files/gabarito-latin-wght-normal.woff2','400 900')}
${ff('Instrument Sans','instrument-sans/files/instrument-sans-latin-wght-normal.woff2','400 700')}
${ff('Funnel Display','funnel-display/files/funnel-display-latin-wght-normal.woff2','300 800')}
${ff('Funnel Sans','funnel-sans/files/funnel-sans-latin-wght-normal.woff2','300 800')}
${ff('Mona Sans','mona-sans/files/mona-sans-latin-wdth-normal.woff2','200 900').replace('font-display','font-stretch:75% 125%;font-display')}
${ff('Manrope','manrope/files/manrope-latin-wght-normal.woff2','200 800')}
*{box-sizing:border-box;min-width:0}body{margin:0;font:16px/1.5 "Instrument Sans",system-ui,sans-serif;overflow-x:clip;background:#fff;color:#023047}
header{padding:28px 5vw;display:flex;flex-wrap:wrap;gap:8px 24px;align-items:center}header p{margin:0;max-width:70ch}header strong{font-size:20px}
section{padding:clamp(40px,6vw,84px) 5vw}.g{max-width:1240px;margin:auto;display:grid;gap:28px 56px;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr)}
.h{display:flex;gap:14px;align-items:center;font-weight:600;font-size:17px;grid-column:1/-1}.tag{padding:5px 12px;border-radius:99px;font-size:14px;font-weight:700}
h2{margin:0;line-height:1.02;letter-spacing:-.02em;font-size:clamp(38px,6.1vw,86px);text-wrap:balance}
.btn{display:inline-block;margin-top:26px;padding:15px 24px;border-radius:99px;font-weight:700;background:#FB8500;color:#023047}
dl{margin:0;display:grid;gap:12px}dt{font-weight:700;font-size:14px;opacity:.82}dd{margin:0}
.m{grid-column:1/-1;display:grid;gap:10px 40px;grid-template-columns:repeat(3,minmax(0,1fr));padding:24px 26px;border-radius:22px}.m h3{grid-column:1/-1;margin:0;font-size:clamp(22px,2.4vw,30px);line-height:1.15}.m p{margin:0}.m small{grid-column:1/-1;font-size:15px;opacity:.88}
.p{grid-column:1/-1;display:flex;flex-wrap:wrap;border-radius:18px;overflow:hidden}.p div{flex:1 1 140px;padding:34px 16px 12px;font-size:14px;line-height:1.35}
.a{background:#E6F2F9;color:#023047}.a h2,.a h3{font-family:Gabarito;font-weight:800}.a .m{background:#023047;color:#fff}.a .tag{background:#023047;color:#fff}
.b{background:#8ECAE6;color:#023047;font-family:"Funnel Sans"}.b h2,.b h3{font-family:"Funnel Display";font-weight:800;letter-spacing:-.035em}.b .m{background:#fff}.b .tag{background:#FFB703}
.c{background:#021B2B;color:#F4FAFD;font-family:Manrope}.c h2,.c h3{font-family:"Mona Sans";font-weight:300;font-stretch:118%}.c h2 b{font-weight:800}.c h2{font-size:clamp(34px,5.2vw,74px)}.c .btn{color:#021B2B}.c .m{background:#F4FAFD;color:#023047}.c h3{font-weight:700}
@media(max-width:820px){.g,.m{grid-template-columns:minmax(0,1fr)}}
</style></head><body><header><strong>ValueMate · trois directions</strong><p>Chaque bande est dans ses vraies couleurs et ses vraies polices. Couleurs reprises du logo et du site actuel.</p></header>
${dirs.map(d => `<section class="${d.cls}"><div class="g"><div class="h">${logo('currentColor')}<span>${d.n}. ${d.nom}</span>${d.reco ? '<span class="tag">Recommandée</span>' : d.contre ? '<span class="tag">Contre-pied</span>' : ''}</div>
<div><h2>${d.cls === 'c' ? 'L’agent IA que vos <b>équipes de vente</b> attendaient.' : d.titre}</h2><span class="btn">Planifier une démo</span></div>
<dl><div><dt>Polices</dt><dd>${d.polices}. ${d.trait}.</dd></div><div><dt>Fonds</dt><dd>${d.fond}. ${d.contraste}.</dd></div><div><dt>Plan de l’accueil</dt><dd>${d.accueil}.</dd></div><div><dt>Niveau visé</dt><dd>${d.favori}</dd></div></dl>
<div class="m"><h3>Le moment : « ${d.nom} »</h3><p>${d.moment}</p><p>${d.comprend}</p><p>${d.ensuite}</p><small>${d.forme}. Téléphone : ${d.tel.toLowerCase()}. Remplace ${d.remplace}.</small></div>
<div class="p">${d.pal.map(([c,n,t]) => `<div style="background:${c};color:${t}"><b>${n}</b><br>${c}</div>`).join('')}</div></div></section>`).join('\n')}
</body></html>`;
fs.writeFileSync('_suivi/directions.html', html.replace(/ ([:;?!»])/g, '&nbsp;$1').replace(/« /g, '«&nbsp;'));
