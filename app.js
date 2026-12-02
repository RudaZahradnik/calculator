(() => {
"use strict";

const PRESETS = {
  CZ:{locale:"cs-CZ",currency:"CZK",xlsxFilename:"Calculator_Data_CZ.xlsx",
    texts:{title:"Práce navíc, kde si výši výdělku určujete sami",subtitle:"Spočítejte si orientační měsíční provizi podle počtu klientů.",client_question:"Kolik času týdně můžete této práci věnovat?",slider_min_label:"15 h/týden",slider_max_label:"37,5+ h/týden",badge:"ORIENTAČNÍ VÝPOČET",commission_title:"Odhad provize",monthly_commission:"měsíční provize",clients_label:"Počet klientů",time_label:"Časová náročnost",note:"Výpočet je orientační a slouží pouze pro prezentaci možností výdělku obchodního zástupce.",top_performer_label:"Top performer",top_performer_description:"Nejvyšší měsíční provize (H1 2026)",benefits_title:"Co dalšího získáte",tooltip_close:"Zavřít",cta_text:"Mám zájem o spolupráci",cta_url:"https://example.com/cz-career",cta_target:"_blank"},
    tiers:[{range:"40–60 klientů",time:"15 h/týden",commission:9000,top:18000},{range:"61–110 klientů",time:"15–25 h/týden",commission:19000,top:32000},{range:"111–150 klientů",time:"25–37,5 h/týden",commission:28000,top:40000},{range:"151+ klientů",time:"37,5+ h/týden",commission:43000,top:55000}],
    benefits:["Flexibilní pracovní doba","Možnost přivýdělku i při zaměstnání","Výdělek podle vlastní aktivity"]},
  EN:{locale:"en-GB",currency:"GBP",xlsxFilename:"Calculator_Data_EN.xlsx",
    texts:{title:"Extra work where you decide how much you earn",subtitle:"Calculate your estimated monthly commission based on the number of clients.",client_question:"How much time can you dedicate per week?",slider_min_label:"15 hrs/week",slider_max_label:"37.5+ hrs/week",badge:"INDICATIVE ESTIMATE",commission_title:"Commission estimate",monthly_commission:"monthly commission",clients_label:"Number of clients",time_label:"Time commitment",note:"The calculation is indicative and is intended only to demonstrate the earning potential of a field sales representative.",top_performer_label:"Top performer",top_performer_description:"Best monthly commission (H1 2026)",benefits_title:"What else you get",tooltip_close:"Close",cta_text:"I’m interested in cooperation",cta_url:"https://example.com/en-career",cta_target:"_blank"},
    tiers:[{range:"40–60 clients",time:"15 hrs/week",commission:300,top:600},{range:"61–110 clients",time:"15–25 hrs/week",commission:650,top:1100},{range:"111–150 clients",time:"25–37.5 hrs/week",commission:950,top:1400},{range:"151+ clients",time:"37.5+ hrs/week",commission:1450,top:1900}],
    benefits:["Flexible working hours","Opportunity to earn extra income alongside employment","Earnings based on your own activity"]},
  PL:{locale:"pl-PL",currency:"PLN",xlsxFilename:"Calculator_Data_PL.xlsx",
    texts:{title:"Dodatkowa praca, w której sam decydujesz o wysokości zarobków",subtitle:"Oblicz orientacyjną miesięczną prowizję na podstawie liczby klientów.",client_question:"Ile czasu tygodniowo możesz poświęcić na tę pracę?",slider_min_label:"15 godz./tydz.",slider_max_label:"37,5+ godz./tydz.",badge:"ORIENTACYJNE WYLICZENIE",commission_title:"Szacowana prowizja",monthly_commission:"miesięczna prowizja",clients_label:"Liczba klientów",time_label:"Czas pracy",note:"Wyliczenie ma charakter orientacyjny i służy wyłącznie do przedstawienia możliwości zarobkowych przedstawiciela handlowego w terenie.",top_performer_label:"Top performer",top_performer_description:"Najwyższa miesięczna prowizja (H1 2026)",benefits_title:"Co jeszcze zyskujesz",tooltip_close:"Zamknij",cta_text:"Jestem zainteresowany współpracą",cta_url:"https://example.com/pl-career",cta_target:"_blank"},
    tiers:[{range:"40–60 klientów",time:"15 godz./tydz.",commission:1200,top:2200},{range:"61–110 klientów",time:"15–25 godz./tydz.",commission:2600,top:4300},{range:"111–150 klientów",time:"25–37,5 godz./tydz.",commission:3800,top:5500},{range:"151+ klientów",time:"37,5+ godz./tydz.",commission:5800,top:8000}],
    benefits:["Elastyczne godziny pracy","Możliwość dodatkowego zarobku przy jednoczesnym zatrudnieniu","Zarobki zależne od własnej aktywności"]},
  RO:{locale:"ro-RO",currency:"RON",xlsxFilename:"Calculator_Data_RO.xlsx",
    texts:{title:"Lucrează suplimentar și decide singur cât câștigi",subtitle:"Calculează comisionul lunar estimativ în funcție de numărul de clienți.",client_question:"Cât timp poți aloca acestei activități pe săptămână?",slider_min_label:"15 ore/săptămână",slider_max_label:"37,5+ ore/săptămână",badge:"CALCUL ESTIMATIV",commission_title:"Comision estimat",monthly_commission:"comision lunar",clients_label:"Număr de clienți",time_label:"Timp alocat",note:"Calculul este orientativ și are doar scopul de a prezenta posibilitățile de câștig ale unui reprezentant de vânzări pe teren.",top_performer_label:"Top performer",top_performer_description:"Cel mai mare comision lunar (H1 2026)",benefits_title:"Ce mai primești",tooltip_close:"Închide",cta_text:"Sunt interesat de colaborare",cta_url:"https://example.com/ro-career",cta_target:"_blank"},
    tiers:[{range:"40–60 clienți",time:"15 ore/săptămână",commission:1500,top:2800},{range:"61–110 clienți",time:"15–25 ore/săptămână",commission:3200,top:5200},{range:"111–150 clienți",time:"25–37,5 ore/săptămână",commission:4700,top:6800},{range:"151+ clienți",time:"37,5+ ore/săptămână",commission:7200,top:9800}],
    benefits:["Program de lucru flexibil","Posibilitatea de a obține venituri suplimentare în paralel cu un alt loc de muncă","Câștiguri în funcție de propria activitate"]},
  HU:{locale:"hu-HU",currency:"HUF",xlsxFilename:"Calculator_Data_HU.xlsx",
    texts:{title:"Vállalj plusz munkát, és döntsd el, mennyit keresel",subtitle:"Számítsd ki a becsült havi jutalékodat az ügyfelek száma alapján.",client_question:"Hetente mennyi időt tudsz erre a munkára fordítani?",slider_min_label:"15 óra/hét",slider_max_label:"37,5+ óra/hét",badge:"TÁJÉKOZTATÓ SZÁMÍTÁS",commission_title:"Becsült jutalék",monthly_commission:"havi jutalék",clients_label:"Ügyfelek száma",time_label:"Időráfordítás",note:"A számítás tájékoztató jellegű, és kizárólag a területi értékesítési képviselő lehetséges kereseti lehetőségeit szemlélteti.",top_performer_label:"Top performer",top_performer_description:"Legmagasabb havi jutalék (H1 2026)",benefits_title:"Mit kapsz még",tooltip_close:"Bezárás",cta_text:"Érdekel az együttműködés",cta_url:"https://example.com/hu-career",cta_target:"_blank"},
    tiers:[{range:"40–60 ügyfél",time:"15 óra/hét",commission:120000,top:220000},{range:"61–110 ügyfél",time:"15–25 óra/hét",commission:250000,top:420000},{range:"111–150 ügyfél",time:"25–37,5 óra/hét",commission:370000,top:560000},{range:"151+ ügyfél",time:"37,5+ óra/hét",commission:570000,top:820000}],
    benefits:["Rugalmas munkaidő","Plusz jövedelem lehetősége munkaviszony mellett is","A kereseted a saját aktivitásodtól függ"]}
};

const TEXT_FIELDS = [
  ["title","Headline",true],["subtitle","Subtitle",true],["client_question","Time commitment question",false],
  ["slider_min_label","Slider minimum label (shown below slider)",false],["slider_max_label","Slider maximum label (shown below slider)",false],
  ["clients_label","Number of clients label",false],["time_label","Time commitment label",false],
  ["badge","Calculation badge",false],["commission_title","Commission title",false],["monthly_commission","Monthly commission label",false],
  ["top_performer_label","Top performer label",false],["top_performer_description","Top performer tooltip text",true],["tooltip_close","Tooltip close button (mobile)",false],["benefits_title","Benefits heading (mobile)",false],
  ["note","Disclaimer",true],["cta_text","CTA button text",false],["cta_url","CTA URL",false]
];

/* Provident typography scale (Desktop web / Mobile web).
   size = desktop px, lh = desktop line-height, m / mlh = mobile. */
const TYPE_SCALE = {
  h1:{label:"H1 – Headline Large",font:"heading",size:48,lh:1.00,m:28,mlh:1.08},
  h2:{label:"H2 – Headline Regular",font:"heading",size:40,lh:1.08,m:24,mlh:1.08},
  h3:{label:"H3 – Headline Small",font:"heading",size:32,lh:1.08,m:20,mlh:1.20},
  h4:{label:"H4 – Title Large",font:"heading",size:24,lh:1.08,m:18,mlh:1.12},
  h5:{label:"H5 – Title Regular",font:"heading",size:20,lh:1.20,m:16,mlh:1.20},
  h6:{label:"H6 – Title Small",font:"heading",size:18,lh:1.12,m:14,mlh:1.24},
  b24:{label:"P – Body 24",font:"body",size:24,lh:1.20},
  b20:{label:"P – Body 20",font:"body",size:20,lh:1.20},
  b18:{label:"P – Body 18",font:"body",size:18,lh:1.20},
  b16:{label:"P – Body 16",font:"body",size:16,lh:1.35},
  b14:{label:"P – Body Small 14",font:"body",size:14,lh:1.38},
  l12:{label:"P – Label 12",font:"body",size:12,lh:1.28},
  s11:{label:"P – Supportive text 11",font:"body",size:11,lh:1.28},
  c14:{label:"P – Small caps 14",font:"body",size:14,lh:1.38,caps:true},
  c11:{label:"P – Small caps 11",font:"body",size:11,lh:1.28,caps:true}
};
const WEIGHTS = [[400,"Regular"],[600,"Semibold"],[700,"Bold"]];
function isHeading(type){return /^h[1-6]$/.test(type);}

/* Default text styles. "tag" fields change their HTML element (h1–h6 / p);
   the other fields sit inside fixed elements (buttons, labels, list items),
   so only their visual style changes. */
const DEFAULT_STYLES = {
  title:{type:"h1"}, subtitle:{type:"b16",weight:400}, client_question:{type:"h5"},
  slider_min_label:{type:"b14",weight:400}, slider_max_label:{type:"b14",weight:400},
  clients_label:{type:"b16",weight:400}, time_label:{type:"b16",weight:400},
  badge:{type:"c14",weight:400}, commission_title:{type:"b16",weight:700},
  monthly_commission:{type:"b16",weight:400}, top_performer_label:{type:"b16",weight:400},
  top_performer_description:{type:"l12",weight:400}, tooltip_close:{type:"b16",weight:600},
  benefits_title:{type:"b16",weight:700}, benefits_items:{type:"b14",weight:400},
  note:{type:"s11",weight:400}, cta_text:{type:"b16",weight:600}
};
const TAG_FIELDS = new Set(["title","subtitle","client_question","commission_title","benefits_title","note"]);
function styleFor(styles,key){
  const d=DEFAULT_STYLES[key]||{type:"b16",weight:400};
  const x={...d,...((styles||{})[key]||{})};
  if(!TYPE_SCALE[x.type])x.type=d.type;
  if(isHeading(x.type))x.weight=600;
  else if(![400,600,700].includes(+x.weight))x.weight=400;
  return x;
}
function typeCls(styles,key){
  const x=styleFor(styles,key);
  return isHeading(x.type)?`pt-${x.type}`:`pt-${x.type} pw-${x.weight}`;
}
function typeTag(styles,key){
  const x=styleFor(styles,key);
  return isHeading(x.type)?x.type:"p";
}

let state = clone(PRESETS.CZ);
state.styles = clone(DEFAULT_STYLES);

function clone(o){return JSON.parse(JSON.stringify(o));}
function q(s){return document.querySelector(s);}
function nums(s){return String(s||"").match(/\d+(?:[.,]\d+)?/g)?.map(x=>Number(x.replace(",",".")))||[];}
function parseRange(s){
  const n=nums(s);
  if(!n.length)return {min:0,max:0};
  return n.length>1?{min:n[0],max:n[1]}:{min:n[0],max:n[0]};
}
function esc(v){
  return String(v??"").replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
}

/* =========================================================
   Calculator markup - shared by the Live Preview and the export
   ========================================================= */
function calcMarkup(t,styles){
  const C=k=>typeCls(styles,k), T=k=>typeTag(styles,k);
  const desc=String(t.top_performer_description||"").trim();
  const tip=desc?`<span class="pc-tip"><button class="pc-info" type="button" data-tip-trigger aria-label="${esc(t.top_performer_label)}" aria-expanded="false"></button><span class="pc-tooltip ${C("top_performer_description")}" role="tooltip" data-tooltip>${esc(desc)}</span></span>`:"";
  const sheet=desc?`<div class="pc-sheet" data-sheet hidden>
<div class="pc-sheet-backdrop" data-sheet-close></div>
<div class="pc-sheet-panel" role="dialog" aria-modal="true" data-sheet-panel>
<span class="pc-sheet-handle" aria-hidden="true"></span>
<button class="pc-sheet-x" type="button" data-sheet-close aria-label="${esc(t.tooltip_close||"Close")}"></button>
<h4 class="pc-sheet-title" data-sheet-title>${esc(t.top_performer_label)}</h4>
<p class="pc-sheet-text">${esc(desc)}</p>
<button class="pc-sheet-close ${C("tooltip_close")}" type="button" data-sheet-close>${esc(t.tooltip_close||"Close")}</button>
</div>
</div>`:"";
  return `<div class="pc-wrap">
<header class="pc-intro">
<${T("title")} class="pc-title ${C("title")}">${esc(t.title)}</${T("title")}>
<${T("subtitle")} class="pc-subtitle ${C("subtitle")}">${esc(t.subtitle)}</${T("subtitle")}>
</header>
<div class="pc-box">
<div class="pc-controls">
<${T("client_question")} class="pc-question ${C("client_question")}" data-question>${esc(t.client_question)}</${T("client_question")}>
<div class="pc-slider-row">
<button class="pc-step" type="button" data-step="minus" aria-label="−"><span aria-hidden="true">-</span></button>
<input class="pc-range" type="range" min="0" max="0" value="0" step="1" data-range aria-label="${esc(t.client_question)}">
<button class="pc-step" type="button" data-step="plus" aria-label="+"><span aria-hidden="true">+</span></button>
</div>
<div class="pc-scale"><span class="${C("slider_min_label")}">${esc(t.slider_min_label)}</span><span class="${C("slider_max_label")}">${esc(t.slider_max_label)}</span></div>
<dl class="pc-stats">
<div class="pc-stat"><dt class="${C("clients_label")}">${esc(t.clients_label)}</dt><dd data-clients></dd></div>
<div class="pc-stat"><dt class="${C("time_label")}">${esc(t.time_label)}</dt><dd data-time></dd></div>
</dl>
</div>
<div class="pc-result">
<div class="pc-badge ${C("badge")}">${esc(t.badge)}</div>
<div class="pc-card">
<div class="pc-card-head"><${T("commission_title")} class="pc-card-title ${C("commission_title")}">${esc(t.commission_title)}</${T("commission_title")}><span data-time></span></div>
<div class="pc-card-body">
<div class="pc-amounts" aria-live="polite">
<div class="pc-amount pc-amount--main"><span class="${C("monthly_commission")}">${esc(t.monthly_commission)}</span><strong data-commission></strong></div>
<div class="pc-amount pc-amount--top"><span class="pc-amount-label ${C("top_performer_label")}">${esc(t.top_performer_label)}${tip}</span><strong data-top></strong></div>
</div>
<ul class="pc-benefits pc-benefits--card ${C("benefits_items")}" data-benefits></ul>
<a class="pc-cta ${C("cta_text")}" href="${esc(t.cta_url||"#")}" target="${esc(t.cta_target||"_blank")}" rel="noopener">${esc(t.cta_text)}</a>
</div>
</div>
</div>
<${T("note")} class="pc-note ${C("note")}">${esc(t.note)}</${T("note")}>
<div class="pc-more" data-benefits-block>
<${T("benefits_title")} class="pc-more-title ${C("benefits_title")}">${esc(t.benefits_title||"What else you get")}</${T("benefits_title")}>
<ul class="pc-benefits pc-benefits--list ${C("benefits_items")}" data-benefits></ul>
</div>
</div>
${sheet}
</div>`;
}

/* =========================================================
   Calculator runtime - serialised into the exported HTML.
   Must stay self-contained (no references to generator code).
   ========================================================= */
/* Calculator runtime - minified build of runtime.src.js.
   The same code runs in the Live Preview and in the exported HTML. */
const RUNTIME_MIN = "function(e,t){var n=t.tiers||[],a=t.benefits||[],r=e.querySelector(\"[data-range]\"),i=e.querySelector('[data-step=\"minus\"]'),o=e.querySelector('[data-step=\"plus\"]');function l(e){try{return new Intl.NumberFormat(t.locale,{style:\"currency\",currency:t.currency,maximumFractionDigits:0}).format(Number(e)||0)}catch(n){return(Number(e)||0).toLocaleString(t.locale)+\" \"+t.currency}}function c(t,n){for(var a=e.querySelectorAll(t),r=0;r<a.length;r++)a[r].textContent=n}function s(){for(var t=e.querySelectorAll(\"[data-benefits]\"),n=0;n<t.length;n++)t[n].innerHTML=\"\",a.forEach(function(e){var a=document.createElement(\"li\");a.className=\"pc-benefit\";var r=document.createElement(\"span\");r.textContent=e,a.appendChild(r),t[n].appendChild(a)}),t[n].hidden=!a.length;var r=e.querySelector(\"[data-benefits-block]\");r&&(r.hidden=!a.length)}function d(){var t=Math.max(0,n.length-1);r.min=0,r.max=t,r.step=1;var a=Math.max(0,Math.min(t,Math.round(+r.value||0)));r.value=a;var s=n[a]||{range:\"\",time:\"\",commission:0,top:0};r.style.setProperty(\"--prov-pct\",(t?a/t*100:100)+\"%\"),c(\"[data-clients]\",s.range||\"\"),c(\"[data-time]\",s.time||\"\"),c(\"[data-commission]\",l(s.commission)),c(\"[data-top]\",l(s.top)),r.setAttribute(\"aria-valuetext\",[s.time,s.range].filter(Boolean).join(\", \")),i.disabled=a<=0,o.disabled=a>=t,e.dispatchEvent(new CustomEvent(\"provcalc:change\",{detail:{index:a,tier:s}}))}function u(e,t){e&&e.length&&(n=e),t&&(a=t),s(),d()}i.addEventListener(\"click\",function(){r.value=+r.value-1,d()}),o.addEventListener(\"click\",function(){r.value=+r.value+1,d()}),r.addEventListener(\"input\",d),t.dataUrl&&0!==t.dataUrl.indexOf(\"PASTE_\")&&window.fetch&&function(e){if(window.XLSX)return e();var t=window.__provXq;if(t)t.push(e);else{t=window.__provXq=[e];var n=document.createElement(\"script\");n.src=\"https://cdn.sheetjs.com/xlsx-0.20.2/package/dist/xlsx.full.min.js\",n.onload=function(){for(var e=0;e<t.length;e++)t[e]()},n.onerror=function(){console.error(\"[Prov Calculator] SheetJS load failed\")},document.head.appendChild(n)}}(function(){fetch(t.dataUrl,{cache:\"no-store\"}).then(function(e){return e.arrayBuffer()}).then(function(e){var t=window.XLSX;if(!t)throw new Error(\"SheetJS not loaded\");var n=t.read(new Uint8Array(e),{type:\"array\"}),a=null,i=null;n.Sheets.Tiers&&(a=t.utils.sheet_to_json(n.Sheets.Tiers,{header:1,blankrows:!1}).slice(1).filter(function(e){return e&&void 0!==e[0]&&\"\"!==e[0]}).map(function(e){return{range:String(e[0]||\"\"),time:String(e[1]||\"\"),commission:+e[2]||0,top:+e[3]||0}})),n.Sheets.Benefits&&((i=t.utils.sheet_to_json(n.Sheets.Benefits,{header:1,blankrows:!1}).slice(1).map(function(e){return String(e&&e[0]||\"\").trim()}).filter(Boolean)).length||(i=null)),r.value=0,u(a,i)}).catch(function(e){console.error(\"[Prov Calculator] XLSX load failed\",e)})});var f=e.querySelector(\"[data-tip-trigger]\"),h=e.querySelector(\"[data-tooltip]\"),v=e.querySelector(\"[data-sheet]\");if(f&&h&&v){var p=\"pc\"+Math.random().toString(36).slice(2,9);h.id=p+\"-tip\",f.setAttribute(\"aria-describedby\",h.id);var m=v.querySelector(\"[data-sheet-title]\"),y=v.querySelector(\"[data-sheet-panel]\");m.id=p+\"-title\",y.setAttribute(\"aria-labelledby\",m.id);var g=function(t){e.classList.toggle(\"pc-open\",t),f.setAttribute(\"aria-expanded\",t?\"true\":\"false\")},S=function(){v.classList.remove(\"is-open\"),f.setAttribute(\"aria-expanded\",\"false\"),v.hidden=!0,f.focus()};f.addEventListener(\"click\",function(t){t.stopPropagation(),\"none\"===getComputedStyle(h).display?function(){v.hidden=!1,f.setAttribute(\"aria-expanded\",\"true\"),requestAnimationFrame(function(){v.classList.add(\"is-open\")});var e=v.querySelector(\".pc-sheet-x\");e&&e.focus()}():g(!e.classList.contains(\"pc-open\"))});for(var b=v.querySelectorAll(\"[data-sheet-close]\"),w=0;w<b.length;w++)b[w].addEventListener(\"click\",S);document.addEventListener(\"click\",function(e){f.isConnected&&!f.contains(e.target)&&g(!1)}),document.addEventListener(\"keydown\",function(e){\"Escape\"===e.key&&f.isConnected&&(g(!1),v.hidden||S())}),v.addEventListener(\"keydown\",function(e){if(\"Tab\"===e.key){var t=y.querySelectorAll(\"button\");if(t.length){var n=t[0],a=t[t.length-1];e.shiftKey&&document.activeElement===n?(e.preventDefault(),a.focus()):e.shiftKey||document.activeElement!==a||(e.preventDefault(),n.focus())}}})}return r.max=Math.max(0,n.length-1),r.value=t.index||0,s(),d(),{update:d,setData:u}}";
const provCalcRuntime = new Function('return '+RUNTIME_MIN)();

/* =========================================================
   Calculator CSS - exported to Teamtailor/CMS and injected
   into the generator for the Live Preview.
   Desktop layout = Layout 1440 px, mobile layout = 375-639 px.
   Breakpoint uses a container query, so the calculator adapts
   to the width of the CMS column it is placed in.
   ========================================================= */
const BASE_CSS = `/* Provident commission calculator - generated CSS */
.pcalc{
  --pc-blue:#0063E8;--pc-blue-hover:#0053C4;--pc-blue-pressed:#0045A3;
  --pc-black:#1A1A1A;--pc-text-2:#4A4A4C;--pc-border:#D3D3D3;--pc-divider:#F3F3F3;--pc-track:#D3D3D3;
  --pc-green:#8CD901;--pc-check:#08B5F7;--pc-disabled-bg:#E9E9E9;--pc-disabled-fg:#A3A3A5;
  --pc-radius:10px;
  width:100%;color:var(--pc-black);background:#fff;
  font-family:'Nunito',Arial,sans-serif;font-size:16px;line-height:1.4;
}
.pcalc *,.pcalc *::before,.pcalc *::after{box-sizing:border-box}
.pc-wrap{width:100%;max-width:1280px;margin:0 auto}

/* Intro */
.pc-title{margin:0 0 20px}
.pc-subtitle{margin:0 0 26px}

/* Outer box */
.pc-box{
  display:grid;grid-template-columns:minmax(0,504fr) minmax(0,550fr);
  grid-template-areas:"controls result" "note result";grid-template-rows:auto 1fr;
  column-gap:96px;
  padding:40px 60px 48px;
  border:1px solid var(--pc-border);border-radius:var(--pc-radius);background:#fff;
}
.pc-controls{grid-area:controls;padding-top:8px;min-width:0}
.pc-result{grid-area:result;position:relative;align-self:start;min-width:0}
.pc-note{grid-area:note;align-self:start;margin:44px 0 0;max-width:500px;color:var(--pc-text-2)}
.pc-more{display:none}

/* Question + slider */
.pc-question{margin:0 0 30px}
.pc-slider-row{display:flex;align-items:center;gap:16px}
.pc-step{
  flex:0 0 auto;display:inline-flex;align-items:center;justify-content:center;
  width:44px;height:44px;padding:0;border:1.5px solid var(--pc-blue);border-radius:50%;
  background:#fff;color:var(--pc-black);font:600 22px/1 'Nunito',Arial,sans-serif;cursor:pointer;
  
}
.pc-step span{display:block;transform:translateY(-1px)}
.pc-step:hover{background:#EAF2FE}
.pc-step:active{background:#CFE1FB;border-color:var(--pc-blue-pressed)}
.pc-step:disabled{border-color:var(--pc-border);color:var(--pc-disabled-fg);background:#fff;cursor:default}
.pc-range{
    flex:1 1 auto;width:auto;min-width:0;height:42px;margin:0;padding:0;border:0;border-radius:0;box-shadow:none;background:transparent;
  -webkit-appearance:none;appearance:none;cursor:pointer;
}
.pc-range:focus{outline:none}
.pc-range::-webkit-slider-runnable-track{height:10px;border-radius:999px;background:linear-gradient(90deg,var(--pc-blue) 0,var(--pc-blue) var(--prov-pct,0%),var(--pc-track) var(--prov-pct,0%),var(--pc-track) 100%)}
.pc-range::-moz-range-track{height:10px;border-radius:999px;background:var(--pc-track)}
.pc-range::-moz-range-progress{height:10px;border-radius:999px;background:var(--pc-blue)}
.pc-range::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:42px;height:42px;margin-top:-16px;border-radius:50%;background:#fff;border:4px solid var(--pc-blue);box-shadow:0 1px 4px rgba(0,0,0,.18);}
.pc-range::-moz-range-thumb{width:34px;height:34px;border-radius:50%;background:#fff;border:4px solid var(--pc-blue);box-shadow:0 1px 4px rgba(0,0,0,.18)}
.pc-range:focus-visible::-webkit-slider-thumb{box-shadow:0 0 0 4px rgba(0,99,232,.25)}
.pc-range:focus-visible::-moz-range-thumb{box-shadow:0 0 0 4px rgba(0,99,232,.25)}
.pc-scale{display:flex;justify-content:space-between;gap:16px;margin:12px 0 34px}

/* Stats */
.pc-stats{margin:0;display:grid;gap:18px}
.pc-stat{display:flex;justify-content:space-between;align-items:baseline;gap:16px;min-width:0}

.pc-stat dd{margin:0;font-size:19px;font-weight:700;text-align:right;white-space:nowrap}

/* Result card */
.pc-badge{position:absolute;right:0;top:-27px;z-index:0;
  padding:5px 16px 15px;border-radius:4px 4px 0 0;background:var(--pc-green);white-space:nowrap}
.pc-card{position:relative;z-index:1;border:1px solid var(--pc-border);border-radius:var(--pc-radius);background:#fff}
.pc-card-head{display:flex;justify-content:space-between;align-items:baseline;gap:16px;padding:18px 24px 14px;border-bottom:2px solid var(--pc-divider);font-size:15px}

.pc-card-head [data-time]{white-space:nowrap}
.pc-card-body{padding:14px 24px 22px}
.pc-amounts{display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:4px 24px}
.pc-amount{display:flex;align-items:baseline;gap:6px}
.pc-amount strong{font-weight:700;white-space:nowrap}
.pc-amount--main strong{font-size:24px;line-height:1.1}
.pc-amount--top strong{font-size:18px}

/* Top performer tooltip (Provident plain tooltip) */
.pc-amount-label{display:inline-flex;align-items:center;gap:6px}
.pc-tip{position:relative;display:inline-flex}
.pc-info{display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;margin:-3px -3px -3px 0;padding:0;border:0;border-radius:50%;background:transparent;color:var(--pc-blue);cursor:pointer}
.pc-info::before{content:"?";width:15px;height:15px;border:1.5px solid;border-radius:50%;font:800 11px/12px Nunito,Arial,sans-serif;text-align:center}
.pc-info:hover{background:#EAF2FE}
.pc-tooltip{
  position:absolute;right:-8px;bottom:calc(100% + 8px);z-index:5;
  width:max-content;max-width:280px;padding:8px 10px;
  border:1px solid var(--pc-border);border-radius:4px;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.12);text-align:left;white-space:normal;
  opacity:0;visibility:hidden;transform:translateY(2px);transition:opacity .12s ease,transform .12s ease,visibility .12s;pointer-events:none;
}
.pc-tip:hover .pc-tooltip,
.pc-info:focus-visible + .pc-tooltip,
.pc-open .pc-tooltip{opacity:1;visibility:visible;transform:none}

/* Mobile bottom sheet for the tooltip */
.pc-sheet{position:fixed;inset:0;z-index:1000}
.pc-sheet[hidden]{display:none}
.pc-sheet-backdrop{position:absolute;inset:0;background:rgba(26,26,26,.45);opacity:0;transition:opacity .2s ease}
.pc-sheet-panel{
  position:absolute;left:0;right:0;bottom:0;max-height:80%;overflow:auto;
  padding:12px 16px 12px;border-radius:16px 16px 0 0;background:#fff;box-shadow:0 -4px 16px rgba(0,0,0,.12);
  transform:translateY(100%);transition:transform .22s ease;
}
.pc-sheet.is-open .pc-sheet-backdrop{opacity:1}
.pc-sheet.is-open .pc-sheet-panel{transform:none}
.pc-sheet-handle{display:block;width:22px;height:4px;margin:0 auto 14px;border-radius:2px;background:#BDBDBD}
.pc-sheet-x{position:absolute;top:6px;right:8px;display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;padding:0;border:0;border-radius:50%;background:transparent;color:var(--pc-black);cursor:pointer}
.pc-sheet-x::before{content:"\\00d7";font:400 30px/1 Arial,sans-serif}
.pc-sheet-title{margin:0 0 12px;font-family:inherit;font-size:16px;font-weight:700}
.pc-sheet-text{margin:0;font-size:14px;line-height:1.5}
.pc-sheet-close{display:block;margin:18px auto 0;padding:10px 16px;border:0;background:transparent;color:var(--pc-blue);cursor:pointer}
.pc-step:focus-visible,.pc-info:focus-visible,.pc-sheet-x:focus-visible,.pc-sheet-close:focus-visible{outline:2px solid var(--pc-blue);outline-offset:2px}

/* Benefits */
.pc-benefits{list-style:none;margin:0;padding:0}
.pc-benefits--card{display:flex;flex-wrap:wrap;gap:12px 28px;margin-top:16px}
.pc-benefit{display:flex;align-items:flex-start;gap:8px;line-height:1.4}
.pc-benefit::before{content:"";flex:0 0 18px;height:18px;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='none' stroke='%2308B5F7' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='10' cy='10' r='8.2'/%3E%3Cpath d='m6.3 10.2 2.5 2.5 5-5'/%3E%3C/svg%3E") no-repeat center/contain}
.pc-benefits--card .pc-benefit::before{margin-top:-1px}

/* CTA - Provident primary button, large (50px) */
.pc-cta{display:flex;align-items:center;justify-content:center;
  width:100%;max-width:343px;min-height:50px;margin:22px auto 0;padding:10px 24px;
  border:2px solid transparent;border-radius:999px;background:var(--pc-blue);color:#fff;text-align:center;text-decoration:none;
  }
.pc-cta:hover{background:var(--pc-blue-hover);color:#fff}
.pc-cta:focus-visible{outline:none;background:var(--pc-blue-hover);border-color:#fff;box-shadow:0 0 0 2px var(--pc-blue-hover)}
.pc-cta:active{background:var(--pc-blue-pressed)}

/* =========================================================
   Mobile layout (calculator width up to 799px)
   ========================================================= */
@media (max-width:1100px){
  .pc-box{column-gap:48px;padding:36px 32px 40px}
}
@media (max-width:799px){
  .pc-title{margin-bottom:10px}
  .pc-subtitle{margin:0;padding-bottom:18px;border-bottom:2px solid #E9E9E9}
  .pc-box{display:block;padding:20px 0 0;border:0;border-radius:0}
  .pc-controls{padding-top:0}
  .pc-question{margin-bottom:14px}
  .pc-slider-row{gap:8px}
  .pc-step{width:36px;height:36px;font-size:20px}
  .pc-range::-webkit-slider-thumb{width:38px;height:38px;margin-top:-14px}
  .pc-range::-moz-range-thumb{width:30px;height:30px}
  .pc-scale{margin:8px 0 22px}
  .pc-stats{gap:8px}
  
  .pc-stat dd{font-size:18px}
  .pc-result{margin-top:48px}
  .pc-badge{top:-23px;padding:3px 14px 14px}
  .pc-card-head{margin:0 16px;padding:16px 0 12px}
  .pc-card-body{padding:12px 16px 16px}
  .pc-amounts{display:grid;grid-template-columns:minmax(0,1fr);gap:6px}
  .pc-amount{justify-content:space-between}
  
  .pc-amount--top strong{font-size:16px}
  .pc-benefits--card{display:none}
  .pc-tooltip{display:none}
  .pc-cta{max-width:none;margin-top:14px}
  .pc-note{max-width:none;margin:16px 0 0}
  .pc-more{display:block;margin-top:28px}
  .pc-more[hidden]{display:none}
  .pc-more-title{margin:0 0 10px}
  .pc-benefits--list{display:grid;gap:10px}
}
@media (prefers-reduced-motion:reduce){.pcalc *{transition:none!important}}
.pc-card-title{margin:0}
`;

/* Typography classes generated from TYPE_SCALE.
   Heading styles use the Teamtailor heading font (Branding) via
   --company-header-font-family; body styles use Nunito.
   Sizes must live in the CSS - Teamtailor only provides the font. */
function buildTypeCss(){
    let css="\n/* Typography - Provident type scale (desktop) */\n";
  css+=`.pcalc [class*=pt-]{font-family:'Nunito',Arial,sans-serif;text-transform:none;letter-spacing:0}\n.pcalc [class*=pt-h]{font-family:var(--company-header-font-family,'Nunito'),'Nunito',Arial,sans-serif;font-weight:600;color:inherit}\n`;
  let mob="";
  Object.entries(TYPE_SCALE).forEach(([k,v])=>{
    css+=`.pcalc .pt-${k}{font-size:${v.size}px;line-height:${v.lh}${v.caps?";letter-spacing:.04em;text-transform:uppercase":""}}\n`;
    if(v.m)mob+=`  .pcalc .pt-${k}{font-size:${v.m}px;line-height:${v.mlh}}\n`;
  });
  WEIGHTS.forEach(([w])=>{css+=`.pcalc .pw-${w}{font-weight:${w}}\n`;});
  css+=`/* Typography - mobile web sizes */\n@media (max-width:799px){\n${mob}}\n`;
  return css;
}
const CSS_SOURCE = BASE_CSS + buildTypeCss();

/* Export CSS: palette variables resolved to literal colours, comments and
   whitespace removed - compatible with the Teamtailor Custom CSS editor
   (no @container, clamp(), cqw or :where()). */
function exportCss(){
  let css=CSS_SOURCE;
  const vars={};
  css=css.replace(/--(pc-[\w-]+):([^;}\n]+);?/g,(m,k,v)=>{vars[k]=v.trim();return "";});
  css=css.replace(/var\(--(pc-[\w-]+)\)/g,(m,k)=>vars[k]);
  css=css.replace(/\/\*[\s\S]*?\*\//g,"")
    .replace(/\s+/g," ")
    .replace(/\s*([{};,>])\s*/g,"$1")
    .replace(/;}/g,"}")
    .replace(/[^{}]+\{\}/g,"")
    .trim();
  return "/* Provident calculator - Teamtailor Custom CSS */\n"+css+"\n";
}
const CSS = exportCss();
/* Live Preview: the same rules, but breakpoints follow the preview canvas width
   (container query) instead of the generator window width. */
const PREVIEW_CSS = CSS.replace(/@media \(max-width:/g,"@container provcalc (max-width:")
  + ".pcalc{container-type:inline-size;container-name:provcalc}\n";

function buildTextEditor(){
  const wrap=q("#textFields");
  wrap.innerHTML="";
  TEXT_FIELDS.forEach(([key,label,multi])=>{
    const box=document.createElement("div");box.className="text-field";
    const l=document.createElement("label");
    l.textContent=label;
    const el=document.createElement(multi?"textarea":"input");
    el.dataset.key=key;
    el.value=state.texts[key]||"";
    el.addEventListener("input",()=>{state.texts[key]=el.value;renderPreview();});
    l.appendChild(el);
    box.appendChild(l);
    if(DEFAULT_STYLES[key])box.appendChild(styleControls(key));
    wrap.appendChild(box);
  });
}

/* Style row: text style (H1–H6 / P) + weight, shown under each text field. */
function styleControls(key){
  const row=document.createElement("div");row.className="style-row";
  const cur=styleFor(state.styles,key);
  const typeSel=document.createElement("select");typeSel.className="style-select";typeSel.setAttribute("aria-label","Text style");
  Object.entries(TYPE_SCALE).forEach(([k,v])=>{
    const o=document.createElement("option");o.value=k;
    o.textContent=v.m?`${v.label} (${v.size} / ${v.m} px)`:`${v.label} (${v.size} px)`;
    typeSel.appendChild(o);
  });
  typeSel.value=cur.type;
  const wSel=document.createElement("select");wSel.className="style-select style-weight";wSel.setAttribute("aria-label","Font weight");
  WEIGHTS.forEach(([w,n])=>{const o=document.createElement("option");o.value=w;o.textContent=n;wSel.appendChild(o);});
  wSel.value=cur.weight;
  const info=document.createElement("span");info.className="style-info";
  function sync(){
    const x=styleFor(state.styles,key), h=isHeading(x.type), sc=TYPE_SCALE[x.type];
    wSel.disabled=h;wSel.value=x.weight;
    const tag=TAG_FIELDS.has(key)?`<${h?x.type:"p"}>`:"style only";
    info.textContent=`${tag} · ${h?"Branding Semibold":"Nunito"} · ${sc.m?sc.size+" / "+sc.m:sc.size} px`;
  }
  typeSel.addEventListener("change",()=>{state.styles[key]={...styleFor(state.styles,key),type:typeSel.value};sync();renderPreview();});
  wSel.addEventListener("change",()=>{state.styles[key]={...styleFor(state.styles,key),weight:+wSel.value};sync();renderPreview();});
  sync();
  row.append(typeSel,wSel,info);
  return row;
}

function renderTiers(){
  const body=q("#tiersBody");
  body.innerHTML="";
  state.tiers.forEach((t,i)=>{
    const tr=document.createElement("tr");
    tr.innerHTML=`<td><input data-field="range" data-i="${i}" value="${esc(t.range)}"></td>
      <td><input data-field="time" data-i="${i}" value="${esc(t.time)}"></td>
      <td><input type="number" data-field="commission" data-i="${i}" value="${Number(t.commission)||0}"></td>
      <td><input type="number" data-field="top" data-i="${i}" value="${Number(t.top)||0}"></td>
      <td><button class="icon-button" data-remove-tier="${i}" type="button" aria-label="Remove tier">×</button></td>`;
    body.appendChild(tr);
  });
  body.querySelectorAll("[data-field]").forEach(el=>{
    el.addEventListener("input",()=>{
      const i=+el.dataset.i, f=el.dataset.field;
      state.tiers[i][f]=(f==="commission"||f==="top")?Number(el.value)||0:el.value;
      renderPreview();
    });
  });
  body.querySelectorAll("[data-remove-tier]").forEach(el=>{
    el.addEventListener("click",()=>{
      if(state.tiers.length<=1){setStatus("At least one tier is required.");return;}
      state.tiers.splice(+el.dataset.removeTier,1);renderTiers();renderPreview(true);
    });
  });
}

function renderBenefits(){
  const wrap=q("#benefitsList");
  wrap.innerHTML="";
  const st=q("#benefitsStyle");
  if(st){st.innerHTML="";const lab=document.createElement("div");lab.className="style-caption";lab.textContent="Benefit text style";st.append(lab,styleControls("benefits_items"));}
  state.benefits.forEach((b,i)=>{
    const row=document.createElement("div");row.className="benefit-row";
    const input=document.createElement("input");input.value=b;input.dataset.i=i;
    input.addEventListener("input",()=>{state.benefits[i]=input.value;renderPreview();});
    const btn=document.createElement("button");btn.className="icon-button";btn.type="button";btn.textContent="×";btn.setAttribute("aria-label","Remove benefit");
    btn.addEventListener("click",()=>{state.benefits.splice(i,1);renderBenefits();renderPreview();});
    row.append(input,btn);wrap.appendChild(row);
  });
}

function renderEditor(){
  q("#locale").value=state.locale;q("#currency").value=state.currency;q("#xlsxFilename").value=state.xlsxFilename;
  q("#ctaTarget").value=state.texts.cta_target||"_blank";
  buildTextEditor();renderTiers();renderBenefits();
}

/* ---------- Live Preview ---------- */
let previewIndex=0;
function kb(n){return (n/1024).toFixed(1).replace(".0","")+" KB";}
function renderSizes(){
  const box=q("#sizeMeter");if(!box)return;
  const enc=new TextEncoder();
  const h=enc.encode(makeHtml()).length,c=enc.encode(CSS).length;
  const rows=[["HTML block",h,10240,"limit 10 KB per block"],["CSS block",c,10240,"limit 10 KB per block"],["Page total",h+c,20480,"limit 20 KB per page"]];
  box.innerHTML="";
  rows.forEach(([name,size,limit,note])=>{
    const r=document.createElement("div");r.className="size-row";
    const pct=limit?Math.min(100,size/limit*100):100;
    if(limit&&size>limit)r.classList.add("is-over");else if(limit&&size>limit*.95)r.classList.add("is-warn");
    r.innerHTML=`<span>${name}</span><span class="size-bar"><span style="width:${pct}%"></span></span><span class="size-val">${kb(size)}${limit?" / "+kb(limit):""}</span>`;
    r.title=note;box.appendChild(r);
  });
}
function renderPreview(reset=false){
  if(reset)previewIndex=0;
  previewIndex=Math.min(previewIndex,Math.max(0,state.tiers.length-1));
  q("#previewMeta").textContent=`${state.locale} · ${state.currency}`;
  const root=q("#previewCalc");
  root.innerHTML=calcMarkup(state.texts,state.styles);
  root.querySelector(".pc-cta").addEventListener("click",e=>e.preventDefault());
  provCalcRuntime(root,{tiers:state.tiers,benefits:state.benefits.filter(Boolean),locale:state.locale,currency:state.currency,index:previewIndex});
  fitPreview();
  renderSizes();
}
q("#previewCalc").addEventListener("provcalc:change",onPreviewChange);
function onPreviewChange(e){
  previewIndex=e.detail.index;
  q("#sliderInfo").textContent=`Slider positions: ${state.tiers.length} (one per tier)`;
  q("#activeTierInfo").textContent=e.detail.tier?.range?`Active tier ${previewIndex+1}: ${e.detail.tier.range}`:"No active tier";
}

let previewDevice="desktop";
function fitPreview(){
  const frame=q(".preview-frame"), canvas=q("#previewScale");
  if(!frame||!canvas)return;
  const isMobile=previewDevice==="mobile";
  const designWidth=isMobile?375:1280;
  canvas.classList.toggle("is-mobile",isMobile);
  frame.classList.toggle("is-mobile",isMobile);
  const available=Math.max(0, frame.clientWidth-(isMobile?40:32));
  const scale=Math.min(1, available/designWidth);
  canvas.style.transform=`scale(${scale})`;
  canvas.style.width=`${designWidth}px`;
  const height=Math.ceil(canvas.offsetHeight*scale);
  frame.style.height=`${Math.max(isMobile?600:200,height+(isMobile?40:32))}px`;
}

function injectCalcCss(){
  let s=q("#calcStyles");
  if(!s){s=document.createElement("style");s.id="calcStyles";document.head.appendChild(s);}
  s.textContent=PREVIEW_CSS;
}

const previewRO=new ResizeObserver(()=>fitPreview());previewRO.observe(q(".preview-frame"));previewRO.observe(q("#previewScale"));
window.addEventListener("resize",fitPreview);
window.addEventListener("load",()=>requestAnimationFrame(fitPreview));
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fitPreview);

function setPreset(code){const styles=state.styles;state=clone(PRESETS[code]);state.styles=styles||clone(DEFAULT_STYLES);renderEditor();renderPreview(true);}
function addTier(){
  const last=state.tiers[state.tiers.length-1], r=parseRange(last?.range||"0–10"), start=r.max+1;
  state.tiers.push({range:`${start}–${start+20}`,time:"",commission:0,top:0});renderTiers();renderPreview();
}
function addBenefit(){state.benefits.push("");renderBenefits();renderPreview();const xs=q("#benefitsList").querySelectorAll("input");xs[xs.length-1]?.focus();}
function setStatus(s){q("#status").textContent=s;}

function config(){
  return {version:3,country:q("#country").value,locale:state.locale,currency:state.currency,xlsxFilename:state.xlsxFilename,texts:state.texts,styles:state.styles,tiers:state.tiers,benefits:state.benefits};
}

function makeXlsx(){
  const wb=XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet([["Client volume","Weekly time","Commission","Top performer"],...state.tiers.map(t=>[t.range,t.time,+t.commission||0,+t.top||0])]),"Tiers");
  XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet([["Benefit"],...state.benefits.filter(Boolean).map(x=>[x])]),"Benefits");
  XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet([["Key","Value"],...Object.entries({...state.texts,locale:state.locale,currency:state.currency}).map(([k,v])=>[k,v])]),"Texts");
  return XLSX.write(wb,{bookType:"xlsx",type:"array"});
}

function makeHtml(){
  const cfg={dataUrl:"PASTE_PUBLIC_XLSX_URL_HERE",locale:state.locale,currency:state.currency,tiers:state.tiers,benefits:state.benefits.filter(Boolean)};
  const cfgJson=JSON.stringify(cfg).replace(/</g,"\\u003c");
  const markup=calcMarkup(state.texts,state.styles).replace(/>\n</g,"><");
  return `<!-- Provident calculator. CSS: Design settings > Custom CSS. XLSX: replace PASTE_PUBLIC_XLSX_URL_HERE (optional) -->
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700&display=swap" rel="stylesheet">
<section class="pcalc">${markup}<script>(${RUNTIME_MIN})(document.currentScript.closest(".pcalc"),${cfgJson});</script></section>`;
}

function blobDownload(blob,name){const u=URL.createObjectURL(blob),a=document.createElement("a");a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}
function textDownload(text,name,type="text/plain"){blobDownload(new Blob([text],{type}),name)}

q("#country").addEventListener("change",e=>setPreset(e.target.value));
q("#locale").addEventListener("input",e=>{state.locale=e.target.value||"en-GB";renderPreview()});
q("#currency").addEventListener("input",e=>{state.currency=e.target.value.toUpperCase()||"EUR";e.target.value=state.currency;renderPreview()});
q("#xlsxFilename").addEventListener("input",e=>state.xlsxFilename=e.target.value||"Calculator_Data.xlsx");
q("#ctaTarget").addEventListener("change",e=>{state.texts.cta_target=e.target.value;renderPreview()});
q("#addTierBtn").addEventListener("click",addTier);
q("#addBenefitBtn").addEventListener("click",addBenefit);
document.querySelectorAll("[data-preview-device]").forEach(btn=>{
  btn.addEventListener("click",()=>{
    previewDevice=btn.dataset.previewDevice==="mobile"?"mobile":"desktop";
    document.querySelectorAll("[data-preview-device]").forEach(x=>x.classList.toggle("is-active",x===btn));
    fitPreview();
  });
});

q("#downloadHtmlBtn").addEventListener("click",()=>textDownload(makeHtml(),`HTML_CODE_${q("#country").value}.txt`));
q("#downloadCssBtn").addEventListener("click",()=>textDownload(CSS,"CSS_CODE.txt"));
q("#downloadXlsxBtn").addEventListener("click",()=>blobDownload(new Blob([makeXlsx()],{type:"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"}),state.xlsxFilename));

q("#generateBtn").addEventListener("click",async()=>{
  try{
    setStatus("Generating package…");
    const zip=new JSZip();
    zip.file(`HTML_CODE_${q("#country").value}.txt`,makeHtml());
    zip.file("CSS_CODE.txt",CSS);
    zip.file(state.xlsxFilename,makeXlsx());
    zip.file("README.txt",`Upload ${state.xlsxFilename} to Sanity or another public HTTPS host, copy its public URL into DATA_URL in the generated HTML, then paste HTML and CSS into Teamtailor/CMS. Edit values in the XLSX for future updates.`);
    blobDownload(await zip.generateAsync({type:"blob"}),`Provident_Calculator_${q("#country").value}.zip`);
    setStatus("Package generated successfully.");
  }catch(e){console.error(e);setStatus("Generation failed: "+e.message);}
});

q("#exportConfigBtn").addEventListener("click",()=>textDownload(JSON.stringify(config(),null,2),`calculator-config-${q("#country").value}.json`));
q("#importConfigBtn").addEventListener("click",()=>q("#configFileInput").click());
q("#configFileInput").addEventListener("change",async e=>{
  const f=e.target.files[0];if(!f)return;
  try{
    const x=JSON.parse(await f.text());
    state={locale:x.locale||"en-GB",currency:x.currency||"EUR",xlsxFilename:x.xlsxFilename||"Calculator_Data.xlsx",texts:x.texts||{},tiers:x.tiers||[],benefits:x.benefits||[],styles:{...clone(DEFAULT_STYLES),...(x.styles||{})}};
    q("#country").value=x.country||"EN";renderEditor();renderPreview(true);setStatus("Configuration imported.");
  }catch(err){setStatus("Invalid configuration file.");}
});

injectCalcCss();
renderEditor();
renderPreview(true);
})();