/* Readable source of the calculator runtime.
   app.js embeds the minified build of this file (RUNTIME_MIN).
   After editing, rebuild with:  npx terser runtime.src.js -c -m  and paste the result into RUNTIME_MIN. */
var provCalcRuntime=function(root, cfg){
  var tiers=cfg.tiers||[], benefits=cfg.benefits||[];
  var range=root.querySelector('[data-range]'),minus=root.querySelector('[data-step="minus"]'),plus=root.querySelector('[data-step="plus"]');
  function money(v){
    try{return new Intl.NumberFormat(cfg.locale,{style:'currency',currency:cfg.currency,maximumFractionDigits:0}).format(Number(v)||0);}
    catch(e){return (Number(v)||0).toLocaleString(cfg.locale)+' '+cfg.currency;}
  }
  function setAll(sel,text){var els=root.querySelectorAll(sel);for(var i=0;i<els.length;i++)els[i].textContent=text;}
  function renderBenefits(){
    var lists=root.querySelectorAll('[data-benefits]');
    for(var i=0;i<lists.length;i++){
      lists[i].innerHTML='';
      benefits.forEach(function(b){var li=document.createElement('li');li.className='pc-benefit';var s=document.createElement('span');s.textContent=b;li.appendChild(s);lists[i].appendChild(li);});
      lists[i].hidden=!benefits.length;
    }
    var block=root.querySelector('[data-benefits-block]');if(block)block.hidden=!benefits.length;
  }
  function update(){
    var max=Math.max(0,tiers.length-1);
    range.min=0;range.max=max;range.step=1;
    var i=Math.max(0,Math.min(max,Math.round(+range.value||0)));
    range.value=i;
    var t=tiers[i]||{range:'',time:'',commission:0,top:0};
    range.style.setProperty('--prov-pct',(max?i/max*100:100)+'%');
    setAll('[data-clients]',t.range||'');
    setAll('[data-time]',t.time||'');
    setAll('[data-commission]',money(t.commission));
    setAll('[data-top]',money(t.top));
    range.setAttribute('aria-valuetext',[t.time,t.range].filter(Boolean).join(', '));
    minus.disabled=i<=0;plus.disabled=i>=max;
    root.dispatchEvent(new CustomEvent('provcalc:change',{detail:{index:i,tier:t}}));
  }
  minus.addEventListener('click',function(){range.value=+range.value-1;update();});
  plus.addEventListener('click',function(){range.value=+range.value+1;update();});
  range.addEventListener('input',update);
  function setData(t,b){if(t&&t.length)tiers=t;if(b)benefits=b;renderBenefits();update();}
  /* SheetJS is loaded only when an XLSX data URL is set (shared by all instances). */
  function loadX(cb){
    if(window.XLSX)return cb();
    var q=window.__provXq;if(q){q.push(cb);return;}
    q=window.__provXq=[cb];
    var s=document.createElement('script');
    s.src='https://cdn.sheetjs.com/xlsx-0.20.2/package/dist/xlsx.full.min.js';
    s.onload=function(){for(var i=0;i<q.length;i++)q[i]();};
    s.onerror=function(){console.error('[Prov Calculator] SheetJS load failed');};
    document.head.appendChild(s);
  }
  if(cfg.dataUrl&&cfg.dataUrl.indexOf('PASTE_')!==0&&window.fetch)loadX(function(){
    fetch(cfg.dataUrl,{cache:'no-store'}).then(function(r){return r.arrayBuffer();}).then(function(buf){
      var X=window.XLSX;if(!X)throw new Error('SheetJS not loaded');
      var wb=X.read(new Uint8Array(buf),{type:'array'}),nt=null,nb=null;
      if(wb.Sheets.Tiers){nt=X.utils.sheet_to_json(wb.Sheets.Tiers,{header:1,blankrows:false}).slice(1).filter(function(r){return r&&r[0]!==undefined&&r[0]!=='';}).map(function(r){return{range:String(r[0]||''),time:String(r[1]||''),commission:+r[2]||0,top:+r[3]||0};});}
      if(wb.Sheets.Benefits){nb=X.utils.sheet_to_json(wb.Sheets.Benefits,{header:1,blankrows:false}).slice(1).map(function(r){return String((r&&r[0])||'').trim();}).filter(Boolean);if(!nb.length)nb=null;}
      range.value=0;setData(nt,nb);
    }).catch(function(e){console.error('[Prov Calculator] XLSX load failed',e);});
  });
  /* Top performer tooltip: desktop = hover/focus tooltip, mobile = bottom sheet */
  var tipBtn=root.querySelector('[data-tip-trigger]'),tipBox=root.querySelector('[data-tooltip]'),sheet=root.querySelector('[data-sheet]');
  if(tipBtn&&tipBox&&sheet){
    var uid='pc'+Math.random().toString(36).slice(2,9);
    tipBox.id=uid+'-tip';tipBtn.setAttribute('aria-describedby',tipBox.id);
    var sheetTitle=sheet.querySelector('[data-sheet-title]'),panel=sheet.querySelector('[data-sheet-panel]');
    sheetTitle.id=uid+'-title';panel.setAttribute('aria-labelledby',sheetTitle.id);
    var isMobile=function(){return getComputedStyle(tipBox).display==='none';};
    var setTip=function(open){root.classList.toggle('pc-open',open);tipBtn.setAttribute('aria-expanded',open?'true':'false');};
    var openSheet=function(){sheet.hidden=false;tipBtn.setAttribute('aria-expanded','true');requestAnimationFrame(function(){sheet.classList.add('is-open');});var x=sheet.querySelector('.pc-sheet-x');if(x)x.focus();};
    var closeSheet=function(){sheet.classList.remove('is-open');tipBtn.setAttribute('aria-expanded','false');sheet.hidden=true;tipBtn.focus();};
    tipBtn.addEventListener('click',function(e){e.stopPropagation();if(isMobile())openSheet();else setTip(!root.classList.contains('pc-open'));});
    var closers=sheet.querySelectorAll('[data-sheet-close]');for(var c=0;c<closers.length;c++)closers[c].addEventListener('click',closeSheet);
    document.addEventListener('click',function(e){if(tipBtn.isConnected&&!tipBtn.contains(e.target))setTip(false);});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&tipBtn.isConnected){setTip(false);if(!sheet.hidden)closeSheet();}});
    sheet.addEventListener('keydown',function(e){
      if(e.key!=='Tab')return;
      var f=panel.querySelectorAll('button');if(!f.length)return;
      var first=f[0],last=f[f.length-1];
      if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
      else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
    });
  }
  range.max=Math.max(0,tiers.length-1);range.value=cfg.index||0;
  renderBenefits();update();
  return {update:update,setData:setData};
};
