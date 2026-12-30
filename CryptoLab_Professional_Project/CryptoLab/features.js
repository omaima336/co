(() => {
  const $ = id => document.getElementById(id);
  const store = {
    get:(k,d="")=>localStorage.getItem(k)||d,
    set:(k,v)=>localStorage.setItem(k,v)
  };
  const icons = {
    theme:`<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42"/></svg>`,
    history:`<svg viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/></svg>`,
    compare:`<svg viewBox="0 0 24 24"><path d="M8 3v18M16 3v18M3 8h10M11 16h10"/></svg>`,
    export:`<svg viewBox="0 0 24 24"><path d="M12 3v12M8 11l4 4 4-4"/><path d="M5 21h14"/></svg>`,
    share:`<svg viewBox="0 0 24 24"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.7 10.7l6.6-4.4M8.7 13.3l6.6 4.4"/></svg>`,
    steps:`<svg viewBox="0 0 24 24"><path d="M5 3h14v18H5z"/><path d="M9 7h6M9 12h6M9 17h4"/></svg>`,
    stats:`<svg viewBox="0 0 24 24"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>`
  };
  function iconButton(id,label,svg){
    const b=document.createElement("button");
    b.id=id; b.className="icon-button"; b.type="button"; b.title=label; b.setAttribute("aria-label",label);
    b.innerHTML=svg; return b;
  }
  function toast(msg){
    let t=document.querySelector(".toast");
    if(!t){t=document.createElement("div");t.className="toast";document.body.appendChild(t);}
    t.textContent=msg;t.classList.add("show");
    clearTimeout(t.timer);t.timer=setTimeout(()=>t.classList.remove("show"),2200);
  }
  function applyTheme(theme){
    document.body.classList.toggle("light-theme",theme==="light");
    store.set("cryptolab-theme",theme);
    $("themeToggle")?.classList.toggle("active",theme==="light");
  }
  function createToolbar(){
    const actions=document.querySelector(".top-actions");
    if(!actions)return;
    const toolbar=document.createElement("div");toolbar.className="feature-toolbar";
    toolbar.append(
      iconButton("themeToggle","تبديل الوضع النهاري/الليلي",icons.theme),
      iconButton("historyToggle","سجل العمليات",icons.history),
      iconButton("compareToggle","مقارنة الخوارزميات",icons.compare),
      iconButton("exportToggle","تصدير النتيجة",icons.export),
      iconButton("shareToggle","مشاركة النتيجة",icons.share),
      iconButton("stepsToggle","شرح الخطوات",icons.steps),
      iconButton("statsToggle","الإحصائيات",icons.stats)
    );
    actions.appendChild(toolbar);
  }
  function createPanels(){
    const overlay=document.createElement("div");
    overlay.id="featureOverlay";overlay.className="feature-overlay";overlay.hidden=true;
    overlay.innerHTML=`<div class="feature-overlay-backdrop" data-close-feature></div><div class="feature-dock" role="dialog" aria-modal="true" aria-label="مركز ميزات CryptoLab"><div class="feature-dock-head"><div><span>CRYPTOLAB / FEATURE CENTER</span><b>مركز الميزات</b></div><button class="dock-close" data-close-feature aria-label="إغلاق">×</button></div><div id="featureDockContent"></div></div>`;
    document.body.appendChild(overlay);
    const dock=$("featureDockContent");
    const compare=document.createElement("section");
    compare.id="comparisonSection";compare.className="feature-panel";compare.hidden=true;
    compare.innerHTML=`<div class="feature-panel-head"><div><div class="eyebrow"><span></span><span>ALGORITHM COMPARISON</span></div><h2>قارن الخوارزميات جنبًا إلى جنب</h2></div><div class="feature-panel-actions"><button class="feature-action" id="runCompare">تشغيل المقارنة</button></div></div><div class="comparison-grid"><article class="comparison-card"><h3>César</h3><small>مفتاح رقمي</small><input id="compareCaesarKey" class="comparison-input" value="3" type="number"><div id="compareCaesar" class="compare-text">النتيجة تظهر هنا</div></article><article class="comparison-card"><h3>Vigenère</h3><small>مفتاح حرفي</small><input id="compareVigenereKey" class="comparison-input" value="LEMON"><div id="compareVigenere" class="compare-text">النتيجة تظهر هنا</div></article><article class="comparison-card"><h3>Playfair</h3><small>مفتاح حرفي</small><input id="comparePlayfairKey" class="comparison-input" value="MONARCHY"><div id="comparePlayfair" class="compare-text">النتيجة تظهر هنا</div></article></div>`;
    dock.appendChild(compare);
    const stats=document.createElement("section");
    stats.id="statsSection";stats.className="feature-panel";stats.hidden=true;
    stats.innerHTML=`<div class="feature-panel-head"><div><div class="eyebrow"><span></span><span>LOCAL ANALYTICS</span></div><h2>لوحة الإحصائيات والتعليمات</h2></div></div><div class="stats-grid"><article class="stat-card"><b id="statTotal">0</b><span>إجمالي العمليات</span></article><article class="stat-card"><b id="statEncrypt">0</b><span>عمليات التشفير</span></article><article class="stat-card"><b id="statDecrypt">0</b><span>عمليات فك التشفير</span></article><article class="stat-card"><b id="statAlgorithms">0</b><span>خوارزميات مستعملة</span></article></div><div class="feature-panel" style="margin-top:18px"><h3>تعليمات سريعة</h3><p>اختر خوارزمية، أدخل النص والمفتاح، ثم نفّذ. السجل محفوظ في هذا الجهاز فقط. المقارنة تستخدم مفاتيح مستقلة لكل خوارزمية.</p></div>`;
    dock.appendChild(stats);
    const steps=document.createElement("section");
    steps.id="stepsSection";steps.className="feature-panel";steps.hidden=true;
    steps.innerHTML=`<div class="feature-panel-head"><div><div class="eyebrow"><span></span><span>INTERACTIVE EXPLANATION</span></div><h2>شرح تفاعلي خطوة بخطوة</h2></div></div><div id="stepList" class="step-list"></div>`;
    dock.appendChild(steps);
    const drawer=document.createElement("aside");
    drawer.id="historyDrawer";drawer.className="history-drawer";
    drawer.innerHTML=`<div class="history-head"><h3>سجل العمليات المحلي</h3><button class="history-clear" id="clearHistory">مسح السجل</button></div><div id="historyList"></div>`;
    document.body.appendChild(drawer);
  }
  function history(){try{return JSON.parse(store.get("cryptolab-history","[]"))||[]}catch{return[]}}
  function saveHistory(entry){
    const h=history();h.unshift(entry);store.set("cryptolab-history",JSON.stringify(h.slice(0,50)));renderHistory();updateStats();
  }
  function renderHistory(){
    const list=$("historyList");if(!list)return;const h=history();
    list.innerHTML=h.length?h.map(x=>`<article class="history-item"><small>${x.time} · ${x.algorithm} · ${x.operation}</small><p>${escapeHTML(x.input)} → ${escapeHTML(x.output)}</p></article>`).join(""):`<p>لا توجد عمليات محفوظة بعد.</p>`;
  }
  function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
  function updateStats(){
    const h=history(),encrypt=h.filter(x=>x.operation==="encrypt").length,decrypt=h.length-encrypt;
    $("statTotal").textContent=h.length;$("statEncrypt").textContent=encrypt;$("statDecrypt").textContent=decrypt;
    $("statAlgorithms").textContent=new Set(h.map(x=>x.algorithm)).size;
  }
  function togglePanel(id){
    const el=$(id);const overlay=$("featureOverlay");if(!el||!overlay)return;
    const wasOpen=!el.hidden&&overlay.hidden===false;
    ["comparisonSection","statsSection","stepsSection"].forEach(panel=>{
      const p=$(panel);if(p)p.hidden=true;
    });
    if(wasOpen){overlay.hidden=true;document.body.classList.remove("feature-open");return;}
    el.hidden=false;overlay.hidden=false;document.body.classList.add("feature-open");
    const dock=document.querySelector(".feature-dock");if(dock)dock.scrollTop=0;
  }
  function runCompare(){
    const text=$("plainText")?.value||"HELLO WORLD";
    try{$("compareCaesar").textContent=caesar(text,$("compareCaesarKey").value,false);}catch{$("compareCaesar").textContent="مفتاح غير صالح";}
    try{$("compareVigenere").textContent=vigenere(text,$("compareVigenereKey").value,false);}catch{$("compareVigenere").textContent="مفتاح غير صالح";}
    try{$("comparePlayfair").textContent=playfair(text,$("comparePlayfairKey").value,false).output;}catch{$("comparePlayfair").textContent="مفتاح غير صالح";}
  }
  function renderSteps(){
    const text=$("plainText")?.value||"",key=$("keyInput")?.value||"",alg=document.querySelector(".algorithm-tab.active")?.dataset.alg||"caesar";
    const list=$("stepList");if(!list)return;const steps=[];
    if(alg==="caesar"){
      const k=((Number(key)%26)+26)%26;
      steps.push(`المفتاح الرقمي هو <b>${k}</b>. كل حرف لاتيني ينتقل بمقدار ${k} مواقع.`);
      [...text].slice(0,12).forEach(ch=>{const i=alphabet.indexOf(ch.toUpperCase());if(i>=0)steps.push(`الحرف <b>${ch}</b> يتحول إلى <b>${alphabet[(i+k)%26]}</b>.`)});
    }else if(alg==="vigenere"){
      const k=cleanLetters(key);steps.push(`المفتاح النظيف هو <b>${k||"غير صالح"}</b>. يتكرر حتى نهاية النص.`);
      [...text].filter(ch=>alphabet.includes(ch.toUpperCase())).slice(0,12).forEach((ch,i)=>steps.push(`الحرف <b>${ch}</b> يأخذ إزاحة المفتاح <b>${k[i%k.length]}</b>.`));
    }else{
      const data=playfair(text,key,false);steps.push(`يتم دمج I وJ وتنظيف النص. النتيجة المُجهزة: <b>${data.prepared}</b>.`);
      data.pairs.slice(0,12).forEach(p=>steps.push(`الزوج <b>${p.input}</b> يتحول إلى <b>${p.output}</b>.`));
    }
    list.innerHTML=steps.map((p,i)=>`<article class="step-item"><span class="step-number">${i+1}</span><p>${p}</p></article>`).join("");
  }
  function exportResult(){
    const value=$("resultText")?.value;if(!value){toast("لا توجد نتيجة للتصدير");return;}
    const blob=new Blob([value],{type:"text/plain;charset=utf-8"});
    const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="cryptolab-result.txt";a.click();URL.revokeObjectURL(a.href);
  }
  async function shareResult(){
    const value=$("resultText")?.value;if(!value){toast("لا توجد نتيجة للمشاركة");return;}
    try{if(navigator.share)await navigator.share({title:"CryptoLab Result",text:value});else{await navigator.clipboard.writeText(value);toast("تم نسخ النتيجة للمشاركة");}}catch{}
  }
  function bind(){
    $("themeToggle")?.addEventListener("click",()=>applyTheme(document.body.classList.contains("light-theme")?"dark":"light"));
    $("historyToggle")?.addEventListener("click",()=>{$("historyDrawer").classList.toggle("open");renderHistory();});
    $("compareToggle")?.addEventListener("click",()=>togglePanel("comparisonSection"));
    $("statsToggle")?.addEventListener("click",()=>{togglePanel("statsSection");updateStats();});
    $("stepsToggle")?.addEventListener("click",()=>{togglePanel("stepsSection");renderSteps();});
    $("exportToggle")?.addEventListener("click",exportResult);
    $("shareToggle")?.addEventListener("click",shareResult);
    $("runCompare")?.addEventListener("click",runCompare);
    $("clearHistory")?.addEventListener("click",()=>{store.set("cryptolab-history","[]");renderHistory();updateStats();});
    document.querySelectorAll("[data-close-feature]").forEach(el=>el.addEventListener("click",()=>{
      $("featureOverlay").hidden=true;document.body.classList.remove("feature-open");
    }));
    document.addEventListener("keydown",e=>{
      if(e.key==="Escape"&&$("featureOverlay")&&!$("featureOverlay").hidden){
        $("featureOverlay").hidden=true;document.body.classList.remove("feature-open");
      }
    });
    $("runBtn")?.addEventListener("click",()=>setTimeout(()=>{
      const output=$("resultText")?.value;if(!output)return;
      saveHistory({time:new Date().toLocaleString("ar-TN"),algorithm:document.querySelector(".algorithm-tab.active")?.dataset.alg||"caesar",operation:document.querySelector(".segmented .selected")?.id==="decryptBtn"?"decrypt":"encrypt",input:$("plainText").value,output});
    },30));
    $("language")?.addEventListener("change",e=>store.set("cryptolab-lang",e.target.value));
    document.querySelectorAll(".algorithm-tab").forEach(b=>b.addEventListener("click",()=>store.set("cryptolab-alg",b.dataset.alg)));
  }
  function restore(){
    const lang=store.get("cryptolab-lang","");if(lang&&$("language")){$("language").value=lang;$("language").dispatchEvent(new Event("change"));}
    const alg=store.get("cryptolab-alg","");if(alg){document.querySelector(`.algorithm-tab[data-alg="${alg}"]`)?.click();}
    applyTheme(store.get("cryptolab-theme","dark"));
  }
  createToolbar();createPanels();bind();restore();renderHistory();updateStats();
})();
