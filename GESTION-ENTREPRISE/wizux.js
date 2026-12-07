/* GESTION D'ENTREPRISE - (c) KLEIN TECH-INNOVATION - tous droits réservés */
document.head.insertAdjacentHTML("beforeend",`<style>
.wcard{border:1px solid var(--line);border-radius:12px;padding:10px;margin-bottom:8px;background:#fcfbf9}
html[data-theme=dark] .wcard{background:#1a1f26}
.axr.wcard{display:block}
.wcard .wh{display:flex;gap:8px;align-items:center;margin-bottom:8px}
.wcard .wh .wic{font-size:18px}
.wcard .wh input,.wcard .wh select{flex:1;min-width:0;font-weight:600}
.wcard .wh .wtag{font-size:11.5px;color:var(--mute);white-space:nowrap}
.wgrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
.wgrid.c2{grid-template-columns:repeat(2,minmax(0,1fr))}
.wgrid+.wgrid{margin-top:8px}
.wgrid label{display:flex;flex-direction:column;justify-content:flex-end;font-size:11.5px;line-height:1.25;color:var(--mute);font-weight:600;min-width:0}
.wcard input:not([type=checkbox]),.wcard select{display:block;width:100%;min-width:0;box-sizing:border-box;padding:8px 7px;border:1px solid var(--line);border-radius:8px;font-size:14px;background:#fff}
.wgrid label input,.wgrid label select{margin-top:3px}
.wsec{font-size:11px;text-transform:uppercase;letter-spacing:.4px;color:var(--mute);font-weight:700;margin:10px 0 4px}
.wcard details{margin-top:8px}.wcard summary{font-size:13px;cursor:pointer;color:var(--mute)}
.wcard .wchk{display:flex;align-items:center;gap:6px;font-size:13px;margin-top:8px}
.wadd{display:flex;gap:6px;flex-wrap:wrap;margin:4px 0 12px}
#wiz .grid3>label.f>span:first-child,#wiz .grid2>label.f>span:first-child{display:flex;align-items:flex-end;min-height:2.6em}
@media (min-width:700px){.wgrid.c4{grid-template-columns:repeat(4,minmax(0,1fr))}}
</style>`);const wSel=(e,a,l)=>`<select ${e}>${a.map(([t,i])=>`<option value="${esc(t)}" ${String(l??"")===String(t)?"selected":""}>${esc(i)}</option>`).join("")}</select>`,wIn=(e,a,l,t=!0)=>`<input ${e} ${t?'inputmode="decimal"':""} value="${esc(a??"")}" placeholder="${esc(l||"")}">`,wDel=(e,a)=>`<button type="button" class="btn ghost small delb" title="Retirer" onclick="this.closest('${e}').remove();${a||""}">✕</button>`;axeRow=function(e,a,l,t,i,s,n){const r=!!t||/^(Façade avant|Façade arrière|Pignon gauche|Pignon droit)$/.test(String(l||""));return`<div class="axr wcard" ${t?'data-auto="'+esc(t)+'"':""}>
   <div class="wh"><span class="wic">${r?"🏠":"🧱"}</span><input data-a="nom" value="${esc(l||"")}" placeholder="Nom du mur (ex. mur chambre 1, axe 7)">${wDel(".axr","wizUpd()")}</div>
   <div class="wgrid">
    <label>Longueur entre axes (m)${wIn('data-a="len"',a,"ex. 12")}</label>
    <label>Parallèle à la${wSel('data-a="sens"',[["L","Longueur"],["l","Largeur"]],e||"l")}</label>
    <label>Épaisseur du mur${wSel('data-a="ep"',[["","Auto"],["10","10 cm"],["12","12 cm"],["15","15 cm"],["20","20 cm"]],n||"")}</label>
   </div>
   ${r?"":`<details${i||s?" open":""}><summary>📍 Position sur le plan (facultatif, pour le plan d'implantation)</summary>
    <div class="wgrid c2" style="margin-top:6px"><label>Distance depuis la façade avant ou le pignon gauche (m)${wIn('data-a="pos"',i,"ex. 4,20")}</label><label>Le mur commence à (m)${wIn('data-a="deb"',s,"ex. 0")}</label></div></details>`}
  </div>`},typeof murNbO=="function"&&(murNbO=function(){});const WHA=[["6","HA6"],["8","HA8"],["10","HA10"],["12","HA12"],["14","HA14"],["16","HA16"]];fdRow.sem=(e={})=>`<div class="fdr wcard" data-t="sem">
  <div class="wh"><span class="wic">⬛</span><span class="wtag">Semelle</span><input data-f="nom" value="${esc(e.nom??"")}" placeholder="S1">${wDel(".fdr")}</div>
  <div class="wsec">Dimensions</div>
  <div class="wgrid"><label>Longueur (m)${wIn('data-f="L"',e.L,"ex. 0,80")}</label><label>Largeur (m)${wIn('data-f="l"',e.l,"ex. 0,80")}</label><label>Épaisseur (m)${wIn('data-f="e"',e.e,"ex. 0,30")}</label></div>
  <div class="wsec">Nombre et aciers</div>
  <div class="wgrid"><label>Nombre de semelles${wIn('data-f="n"',e.n,"ex. 8")}</label><label>Aciers${wSel('data-f="d"',WHA,e.d||10)}</label><label>Espacement des aciers (cm)${wIn('data-f="esp"',e.esp,"ex. 15")}</label></div>
  <div class="wgrid c2"><label>Prix de la fouille d'une semelle (FCFA)${wIn('data-f="px"',e.px,"vide = prix par défaut")}</label></div></div>`,fdRow.am=(e={})=>`<div class="fdr wcard" data-t="am">
  <div class="wh"><span class="wic">▮</span><span class="wtag">Amorce de poteau</span><input data-f="nom" value="${esc(e.nom??"")}" placeholder="A1">${wDel(".fdr")}</div>
  <div class="wsec">Dimensions</div>
  <div class="wgrid"><label>Côté a (m)${wIn('data-f="a"',e.a,"ex. 0,20")}</label><label>Côté b (m)${wIn('data-f="b"',e.b,"ex. 0,20")}</label><label>Hauteur (m)${wIn('data-f="h"',e.h,"ex. 1,20")}</label></div>
  <div class="wsec">Nombre et aciers</div>
  <div class="wgrid"><label>Nombre d'amorces${wIn('data-f="n"',e.n,"ex. 8")}</label><label>Barres (ex. 4HA12)${wIn('data-f="arm"',e.arm,"4HA12",!1)}</label><label>Cadres${wSel('data-f="cd"',WHA.slice(0,2),e.cd||6)}</label></div>
  <div class="wgrid c2"><label>Espacement des cadres (cm)${wIn('data-f="ce"',e.ce,"ex. 15")}</label></div></div>`,fdRow.lon=(e={})=>`<div class="fdr wcard" data-t="lon">
  <div class="wh"><span class="wic">▬</span><span class="wtag">Longrine</span><input data-f="nom" value="${esc(e.nom??"")}" placeholder="L1">${wDel(".fdr")}</div>
  <div class="wsec">Dimensions</div>
  <div class="wgrid"><label>Longueur entre axes (m)${wIn('data-f="len"',e.len,"total des murs")}</label><label>Largeur (m)${wIn('data-f="b"',e.b,"ex. 0,20")}</label><label>Hauteur (m)${wIn('data-f="h"',e.h,"ex. 0,30")}</label></div>
  <div class="wsec">Aciers</div>
  <div class="wgrid"><label>Barres (ex. 4HA12)${wIn('data-f="arm"',e.arm,"4HA12",!1)}</label><label>Cadres${wSel('data-f="cd"',WHA.slice(0,2),e.cd||6)}</label><label>Espacement des cadres (cm)${wIn('data-f="ce"',e.ce,"ex. 15")}</label></div></div>`;{const e=fdHtml;fdHtml=function(){let a=e.apply(this,arguments);return a=a.replace(/<div class="sm mute" style="display:grid;grid-template-columns:[^"]*">(?:<span>[^<]*<\/span>)+<\/div>/g,""),a=a.replace(/<div class="note" style="margin-bottom:6px">Recopie le tableau de ton plan de fondation\.[\s\S]*?<\/div>/,`<div class="note" style="margin-bottom:6px">Recopie le tableau de ton plan de fondation : une fiche par type de semelle, d'amorce et de longrine. Sans plan, garde les valeurs proposées. L'assistant vérifie tout avec le sol et les charges (BAEL) et corrige si c'est insuffisant, en expliquant chaque changement.</div>`),a=a.replace(/<div class="sm" style="font-weight:600;margin:(?:6|10)px 0 2px">([^<]*)<\/div>/g,'<div class="wsec" style="font-size:12.5px;margin-top:12px">$1</div>'),a=a.replace(/<button type="button" class="btn sec small" onclick="fdAdd\('(sem|am|lon)'\)">([^<]*)<\/button>/g,`<div class="wadd"><button type="button" class="btn sec small" onclick="fdAdd('$1')">$2</button></div>`),a}}{const e=fdLire;fdLire=function(a){const l=e.apply(this,arguments);try{const t=sum(readAxes(a),i=>num(i.len));a.querySelectorAll(".fdr[data-t=lon]").forEach(i=>{const s={};i.querySelectorAll("[data-f]").forEach(n=>s[n.dataset.f]=["nom","arm"].includes(n.dataset.f)?n.value.trim():num(n.value)),!s.len&&t>0&&(s.b||s.h)&&!l.lon.some(n=>n.nom===s.nom)&&l.lon.push({...s,len:t})})}catch{}return l}}olibRow=function(e={}){const a=OTY(e.t||"fc");return`<div class="olr wcard">
  <div class="wh"><input data-l="r" value="${esc(e.r||"")}" placeholder="F5" style="flex:0 0 64px;text-align:center">${wSel('data-l="t" onchange="olibType(this)"',OUV_TYPES.map(l=>[l[0],l[1]]),e.t||"fc")}${wDel(".olr","olibSync()")}</div>
  <div class="wgrid c4"><label>Matériau${wSel('data-l="mat"',OMAT,e.mat||a[5])}</label><label>Largeur (m)${wIn('data-l="L"',e.L!=null?N(e.L):"","ex. 1,20")}</label><label>Hauteur (m)${wIn('data-l="H"',e.H!=null?N(e.H):"","ex. 1,20")}</label><label class="wall" ${a[2]==="fen"?"":'style="display:none"'}>Allège (m)${wIn('data-l="all"',e.all?N(e.all):"","ex. 1")}</label></div>
  <label class="wchk"><input type="checkbox" data-l="gr" ${e.gr?"checked":""}> Grille de protection</label></div>`};{const e=formAssistant;formAssistant=function(){const a=e.apply(this,arguments);return setTimeout(()=>{try{const l=$("#wiz");if(!l)return;const t=l.querySelector("#murAide");t&&(t.innerHTML="🧱 <b>Murs pour la fondation</b> : la longueur de chaque mur entre axes donne les fouilles, les semelles filantes, les longrines, le soubassement et les chaînages. Ici, <b>pas de portes ni de fenêtres</b> : elles se saisissent à l'étape 3, pièce par pièce, pour l'élévation de chaque niveau.");const i=l.querySelector('.wstep[data-s="2"]'),s=i&&[...i.querySelectorAll(".note")].find(n=>/Relève sur ton plan chaque/.test(n.textContent));s&&(s.outerHTML=`<div class="note" style="margin:-4px 0 10px">Les <b>4 façades</b> sont déjà là : mets leur longueur. Ajoute ensuite <b>chaque mur intérieur</b> avec sa longueur entre axes (milieu du mur à milieu du mur).
    <details style="margin-top:6px"><summary style="cursor:pointer">Comment lire mon plan ?</summary><div style="margin-top:6px">Un <b>axe</b> est la ligne qui passe au milieu d'un mur. Sur le plan de fondation ou d'implantation, chaque axe a un nom (A, B, 1, 2…) et une cote. Si tu nommes le mur comme sur ton plan, par exemple « Axe 7 (B à I) », sa position est retrouvée toute seule. Sinon, ouvre « 📍 Position » sous le mur : distance depuis la façade avant (mur dans le sens de la longueur) ou depuis le pignon gauche (mur dans le sens de la largeur). La position ne sert qu'au plan d'implantation ; les quantités n'utilisent que les longueurs.</div></details></div>`)}catch(l){console.error(l)}},30),a}}{const e=olibType;olibType=function(a){const l=e.apply(this,arguments);try{const t=a.closest(".olr").querySelector(".wall");t&&(t.style.display=OTY(a.value)[2]==="fen"?"":"none")}catch{}return l}}
