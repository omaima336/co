// CryptoLab — logique des trois algorithmes et gestion de l'interface.
const $ = (id) => document.getElementById(id);
const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let algorithm = "caesar";
let operation = "encrypt";

const translations = {
 fr: {
  navLab:"Laboratoire",navAlgorithms:"Algorithmes",navAbout:"À propos",local:"Traitement local",eyebrow:"LABORATOIRE DE CRYPTOGRAPHIE CLASSIQUE",
  heroTitle:'Explorez l’art du<br><span>chiffrement.</span>',heroText:"Un espace interactif pour comprendre, tester et comparer trois méthodes historiques de cryptographie.",
  workspaceEyebrow:"INTERACTIVE WORKSPACE",workspaceTitle:"Espace de chiffrement",chooseAlgorithm:"CHOISIR UN ALGORITHME",shiftCipher:"Chiffrement par décalage",polyalphabetic:"Chiffrement polyalphabétique",digraphCipher:"Chiffrement par digrammes",
  panelNote:"Ces méthodes sont étudiées à des fins pédagogiques. Elles ne protègent pas des données sensibles modernes.",inputText:"TEXTE À TRAITER",characters:"caractères",latinNote:"Lettres latines A–Z utilisées par les algorithmes",clear:"Effacer",result:"RÉSULTAT",waiting:"EN ATTENTE",resultNote:"Résultat généré localement",copy:"Copier ↗",
  shiftKey:"CLÉ (DÉCALAGE)",shiftHint:"Entrez un nombre entier, par exemple 3.",operation:"OPÉRATION",encrypt:"Chiffrer",decrypt:"Déchiffrer",run:"Exécuter",ready:"Prêt. Entrez un texte et une clé, puis lancez le traitement.",
  keyMatrix:"MATRICE DE CLÉ",playfairSquare:"Carré de Playfair 5 × 5",ijRule:"I / J partagent une case",processTitle:"DÉCOMPOSITION DU TEXTE",
  learnEyebrow:"UNDERSTAND THE METHODS",learnTitle:"Trois méthodes, trois logiques.",caesarDesc:"Chaque lettre est remplacée par une autre située à un nombre fixe de positions dans l’alphabet.",example:"EXEMPLE",caesarExample:"Clé = 3",
  vigenereDesc:"Une clé composée de lettres détermine un décalage différent pour chaque lettre du message.",vigenereExample:"La clé se répète jusqu’à la fin du texte.",playfairDesc:"Le texte est traité par paires de lettres à l’aide d’un carré de 5 × 5 construit avec la clé.",playfairExample:"Même ligne, même colonne ou rectangle.",
  aboutEyebrow:"ABOUT THIS PROJECT",aboutTitle:"Apprendre en expérimentant.",aboutText:"CryptoLab est un projet pédagogique consacré aux principes du chiffrement classique. Les calculs sont exécutés directement dans votre navigateur : aucun texte n’est envoyé à un serveur.",methods:"ALGORITHMES",languages:"LANGUES",localStat:"LOCAL",footer:"Conçu pour apprendre les bases de la cryptographie.",
  keyWord:"CLÉ (MOT)",keyWordHint:"Utilisez uniquement des lettres A à Z.",errText:"Veuillez saisir un texte.",errKey:"Clé invalide. Vérifiez le format demandé.",done:"Traitement terminé.",copied:"Résultat copié.",empty:"Aucun résultat à copier.",playfairNote:"Playfair travaille uniquement sur A–Z ; I et J sont fusionnés. Les X de remplissage peuvent apparaître au déchiffrement.",caesarType:"SHIFT CIPHER",vigenereType:"POLYALPHABETIC CIPHER",playfairType:"DIGRAPH CIPHER"
 },
 en: {
  navLab:"Lab",navAlgorithms:"Algorithms",navAbout:"About",local:"Local processing",eyebrow:"CLASSICAL CRYPTOGRAPHY LAB",
  heroTitle:'Explore the art of<br><span>encryption.</span>',heroText:"An interactive space to understand, test and compare three historical cryptography methods.",
  workspaceEyebrow:"INTERACTIVE WORKSPACE",workspaceTitle:"Encryption workspace",chooseAlgorithm:"CHOOSE AN ALGORITHM",shiftCipher:"Shift cipher",polyalphabetic:"Polyalphabetic cipher",digraphCipher:"Digraph cipher",
  panelNote:"These methods are studied for educational purposes. They do not protect modern sensitive data.",inputText:"INPUT TEXT",characters:"characters",latinNote:"Algorithms process Latin letters A–Z",clear:"Clear",result:"OUTPUT",waiting:"WAITING",resultNote:"Generated locally",copy:"Copy ↗",
  shiftKey:"KEY (SHIFT)",shiftHint:"Enter an integer, for example 3.",operation:"OPERATION",encrypt:"Encrypt",decrypt:"Decrypt",run:"Run",ready:"Ready. Enter text and a key, then run the algorithm.",
  keyMatrix:"KEY MATRIX",playfairSquare:"Playfair 5 × 5 square",ijRule:"I / J share one cell",processTitle:"TEXT BREAKDOWN",
  learnEyebrow:"UNDERSTAND THE METHODS",learnTitle:"Three methods, three logics.",caesarDesc:"Each letter is replaced by another letter a fixed number of positions away in the alphabet.",example:"EXAMPLE",caesarExample:"Key = 3",
  vigenereDesc:"A letter-based key determines a different shift for each letter in the message.",vigenereExample:"The key repeats until the message ends.",playfairDesc:"The text is processed in pairs using a 5 × 5 square built from the key.",playfairExample:"Same row, same column, or rectangle.",
  aboutEyebrow:"ABOUT THIS PROJECT",aboutTitle:"Learn by experimenting.",aboutText:"CryptoLab is an educational project about classical encryption. Calculations run directly in your browser; no text is sent to a server.",methods:"ALGORITHMS",languages:"LANGUAGES",localStat:"LOCAL",footer:"Created to teach the foundations of cryptography.",
  keyWord:"KEY (WORD)",keyWordHint:"Use letters A to Z only.",errText:"Please enter some text.",errKey:"Invalid key. Check the required format.",done:"Processing complete.",copied:"Result copied.",empty:"There is no result to copy.",playfairNote:"Playfair uses A–Z only; I and J are merged. Filler X characters may remain after decryption.",caesarType:"SHIFT CIPHER",vigenereType:"POLYALPHABETIC CIPHER",playfairType:"DIGRAPH CIPHER"
 },
 ar: {
  navLab:"المختبر",navAlgorithms:"الخوارزميات",navAbout:"حول المشروع",local:"المعالجة محلية",eyebrow:"مختبر التشفير الكلاسيكي",
  heroTitle:'اكتشفي فن<br><span>التشفير.</span>',heroText:"مساحة تفاعلية لفهم وتجربة ومقارنة ثلاث طرق تاريخية في علم التشفير.",
  workspaceEyebrow:"مساحة عمل تفاعلية",workspaceTitle:"مساحة التشفير",chooseAlgorithm:"اختاري خوارزمية",shiftCipher:"تشفير بالإزاحة",polyalphabetic:"تشفير متعدد الأبجديات",digraphCipher:"تشفير أزواج الحروف",
  panelNote:"ندرس هذه الطرق لأغراض تعليمية فقط، فهي لا تحمي البيانات الحساسة بالمعايير الحديثة.",inputText:"النص المراد معالجته",characters:"حرفاً",latinNote:"الخوارزميات تعالج الحروف اللاتينية A–Z",clear:"مسح",result:"النتيجة",waiting:"في الانتظار",resultNote:"تم إنشاء النتيجة محلياً",copy:"نسخ ↗",
  shiftKey:"المفتاح (قيمة الإزاحة)",shiftHint:"أدخلي عدداً صحيحاً، مثل 3.",operation:"العملية",encrypt:"تشفير",decrypt:"فك التشفير",run:"تنفيذ",ready:"جاهز. أدخلي النص والمفتاح ثم ابدئي المعالجة.",
  keyMatrix:"مصفوفة المفتاح",playfairSquare:"مربع Playfair ‏5 × 5",ijRule:"الحرفان I و J في خانة واحدة",processTitle:"تقسيم النص",
  learnEyebrow:"افهمي الطرق",learnTitle:"ثلاث خوارزميات، ثلاث آليات.",caesarDesc:"يُستبدل كل حرف بحرف آخر يبعد عنه عدداً ثابتاً من المواقع في الأبجدية.",example:"مثال",caesarExample:"المفتاح = 3",
  vigenereDesc:"مفتاح مكوّن من حروف يحدد إزاحة مختلفة لكل حرف من حروف الرسالة.",vigenereExample:"يتكرر المفتاح حتى نهاية النص.",playfairDesc:"تُعالج الرسالة في أزواج من الحروف باستعمال مربع 5 × 5 يُنشأ من المفتاح.",playfairExample:"السطر نفسه أو العمود نفسه أو المستطيل.",
  aboutEyebrow:"حول هذا المشروع",aboutTitle:"تعلّمي بالتجربة.",aboutText:"CryptoLab مشروع تعليمي يشرح مبادئ التشفير الكلاسيكي. تُنفّذ العمليات داخل المتصفح ولا يُرسل النص إلى أي خادم.",methods:"خوارزميات",languages:"لغات",localStat:"محلي",footer:"مشروع تعليمي لفهم أساسيات التشفير.",
  keyWord:"المفتاح (كلمة)",keyWordHint:"استعملي الحروف A إلى Z فقط.",errText:"يرجى إدخال نص أولاً.",errKey:"المفتاح غير صالح، تحققي من صيغته.",done:"اكتملت المعالجة.",copied:"تم نسخ النتيجة.",empty:"لا توجد نتيجة لنسخها.",playfairNote:"تعالج Playfair الحروف A–Z فقط، مع دمج I وJ. قد تبقى حروف X المضافة عند فك التشفير.",caesarType:"تشفير بالإزاحة",vigenereType:"تشفير متعدد الأبجديات",playfairType:"تشفير أزواج الحروف"
 }
};
let lang = "fr";
function tr(key){return translations[lang][key] || key;}
function applyLanguage(){
  document.documentElement.lang=lang;
  document.documentElement.dir=lang==="ar"?"rtl":"ltr";
  document.body.dir=lang==="ar"?"rtl":"ltr";
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key=el.dataset.i18n;
    if(translations[lang][key]!==undefined) el.innerHTML=translations[lang][key];
  });
  $("language").value=lang;
  updateAlgorithmLabels();
}
function updateAlgorithmLabels(){
  const names={caesar:"CÉSAR",vigenere:"VIGENÈRE",playfair:"PLAYFAIR"};
  const types={caesar:"caesarType",vigenere:"vigenereType",playfair:"playfairType"};
  $("currentAlgorithm").textContent=names[algorithm];
  $("algorithmType").textContent=tr(types[algorithm]).toUpperCase();
  $("keyLabel").textContent=algorithm==="caesar"?tr("shiftKey"):tr("keyWord");
  $("keyHint").textContent=algorithm==="caesar"?tr("shiftHint"):tr("keyWordHint");
  $("keyInput").type=algorithm==="caesar"?"number":"text";
  $("keyInput").value=algorithm==="caesar"?"3":"LEMON";
  $("matrixArea").hidden=algorithm!=="playfair";
}
function cleanLetters(s){return s.toUpperCase().replace(/J/g,"I").replace(/[^A-Z]/g,"");}
function caesar(text,key,decrypt=false){
  const shift=((Number(key)%26)+26)%26*(decrypt?-1:1);
  return [...text].map(ch=>{
    const upper=ch.toUpperCase(),i=alphabet.indexOf(upper);
    if(i<0)return ch;
    const out=alphabet[(i+shift+26)%26];
    return ch===upper?out:out.toLowerCase();
  }).join("");
}
function vigenere(text,key,decrypt=false){
  const k=cleanLetters(key); if(!k) throw new Error("key");
  let j=0;
  return [...text].map(ch=>{
    const i=alphabet.indexOf(ch.toUpperCase()); if(i<0)return ch;
    const shift=alphabet.indexOf(k[j++%k.length])*(decrypt?-1:1);
    const out=alphabet[(i+shift+26)%26];
    return ch===ch.toUpperCase()?out:out.toLowerCase();
  }).join("");
}
function makeSquare(key){
  const chars=(cleanLetters(key)+"ABCDEFGHIKLMNOPQRSTUVWXYZ");
  const unique=[...new Set(chars)].join("").slice(0,25);
  return Array.from({length:5},(_,r)=>unique.slice(r*5,r*5+5).split(""));
}
function preparePlayfair(text){
  const s=cleanLetters(text); if(!s) return "";
  const out=[]; let i=0;
  while(i<s.length){
    const a=s[i],b=s[i+1];
    if(!b){out.push(a,"X");i++;continue;}
    if(a===b){out.push(a,a==="X"?"Q":"X");i++;continue;}
    out.push(a,b);i+=2;
  }
  return out.join("");
}
function playfair(text,key,decrypt=false){
  const square=makeSquare(key),pos={};
  square.forEach((row,r)=>row.forEach((ch,c)=>pos[ch]=[r,c]));
  let s=decrypt?cleanLetters(text):preparePlayfair(text);
  if(s.length%2) s+="X";
  let output="",pairs=[];
  for(let i=0;i<s.length;i+=2){
    const a=s[i],b=s[i+1], [r1,c1]=pos[a], [r2,c2]=pos[b];
    let x,y;
    if(r1===r2){const d=decrypt?4:1;x=square[r1][(c1+d)%5];y=square[r2][(c2+d)%5];}
    else if(c1===c2){const d=decrypt?4:1;x=square[(r1+d)%5][c1];y=square[(r2+d)%5][c2];}
    else{x=square[r1][c2];y=square[r2][c1];}
    output+=x+y;pairs.push({input:a+b,output:x+y});
  }
  return {output,square,pairs,prepared:s};
}
function renderMatrix(square,key){
  $("matrix").innerHTML="";
  const keySet=new Set(cleanLetters(key));
  square.flat().forEach(ch=>{
    const cell=document.createElement("div");cell.className="matrix-cell"+(keySet.has(ch)?" key-letter":"");cell.textContent=ch;$("matrix").appendChild(cell);
  });
}
function renderPairs(pairs){
  $("processArea").hidden=false;$("processContent").innerHTML="";
  pairs.forEach(p=>{const chip=document.createElement("span");chip.className="process-chip";chip.innerHTML=`${p.input}<b>→</b>${p.output}`;$("processContent").appendChild(chip);});
}
function setFeedback(message,isError=false){
  $("feedback").lastElementChild.textContent=message;
  $("feedback").style.borderColor=isError?"#854b56":"#24384b";
  $("feedback").style.color=isError?"#ff9eaa":"#9aa9bc";
}
function execute(){
  const text=$("plainText").value,key=$("keyInput").value.trim();
  if(!text.trim()){setFeedback(tr("errText"),true);return;}
  if(algorithm!=="caesar"&&!cleanLetters(key)){setFeedback(tr("errKey"),true);return;}
  try{
    let result;
    if(algorithm==="caesar") result=caesar(text,key,operation==="decrypt");
    if(algorithm==="vigenere") result=vigenere(text,key,operation==="decrypt");
    if(algorithm==="playfair"){
      const data=playfair(text,key,operation==="decrypt");result=data.output;renderMatrix(data.square,key);renderPairs(data.pairs);
      setFeedback(tr("done")+" "+tr("playfairNote"));
    }else{$("processArea").hidden=true;setFeedback(tr("done"));}
    $("resultText").value=result;$("resultState").textContent="READY";
  }catch(e){setFeedback(tr("errKey"),true);}
}
document.querySelectorAll(".algorithm-tab").forEach(btn=>btn.addEventListener("click",()=>{
  algorithm=btn.dataset.alg;
  document.querySelectorAll(".algorithm-tab").forEach(b=>b.classList.toggle("active",b===btn));
  updateAlgorithmLabels();$("resultText").value="";$("resultState").textContent=tr("waiting").toUpperCase();$("processArea").hidden=true;
}));
$("encryptBtn").addEventListener("click",()=>{operation="encrypt";$("encryptBtn").classList.add("selected");$("decryptBtn").classList.remove("selected");});
$("decryptBtn").addEventListener("click",()=>{operation="decrypt";$("decryptBtn").classList.add("selected");$("encryptBtn").classList.remove("selected");});
$("runBtn").addEventListener("click",execute);
$("plainText").addEventListener("input",()=>{$("charCount").innerHTML=$("plainText").value.length+" "+tr("characters");});
$("clearBtn").addEventListener("click",()=>{$("plainText").value="";$("resultText").value="";$("charCount").innerHTML="0 "+tr("characters");$("resultState").textContent=tr("waiting").toUpperCase();$("processArea").hidden=true;setFeedback(tr("ready"));});
$("copyBtn").addEventListener("click",async()=>{const value=$("resultText").value;if(!value){setFeedback(tr("empty"),true);return;}try{await navigator.clipboard.writeText(value);setFeedback(tr("copied"));}catch{ $("resultText").select();document.execCommand("copy");setFeedback(tr("copied"));}});
$("language").addEventListener("change",e=>{lang=e.target.value;applyLanguage();});
applyLanguage();
$("charCount").innerHTML=$("plainText").value.length+" "+tr("characters");
updateAlgorithmLabels();
