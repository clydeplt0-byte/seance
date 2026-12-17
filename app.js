(function(){
"use strict";
var T="top",B="back",A="acc";
var REST={top:180,back:120,acc:90};
var WARM=[[0.50,8,60],[0.70,5,90],[0.85,3,150]], WARM1=[[0.60,5,60]];
var SHOW="2027-09-26";
var PLAFOND_PROT=130, PLANCHER_LIP=44, PLANCHER_KCAL=2200, PLANCHER_POIDS=64;

/* ---------- programme bloc 1 ---------- */
var PROG={
 "PUSH A":{sub:"lourd · 17 séries",ex:[
  {n:"lever incline chest press",sets:[[T,6,8],[B,10,12],[B,10,12]]},
  {n:"lever shoulder press v. 2",tip:"reset 65 kg · priorité",sets:[[T,6,8],[B,10,12]]},
  {n:"Bench press Hammer",sets:[[T,6,8],[B,10,12]]},
  {n:"cable one arm lateral raise",sets:[[A,12,15],[A,12,15],[A,12,15]]},
  {n:"lever seated fly",tip:"jamais en ouverture",sets:[[A,12,15],[A,12,15]]},
  {n:"cable high pulley overhead tricep extension",sets:[[A,10,12],[A,10,12]]},
  {n:"cable kneeling crunch",tip:"abdos haut · charge-le",sets:[[A,10,12],[A,10,12],[A,10,12]]}]},
 "PULL A":{sub:"lourd · 17 séries",ex:[
  {n:"lever front pulldown",sets:[[T,6,8],[B,10,12],[B,10,12]]},
  {n:"lever narrow grip seated row",sets:[[T,6,8],[B,10,12],[B,10,12]]},
  {n:"Pull over cable",tip:"schéma en étirement",sets:[[A,12,15],[A,12,15]]},
  {n:"lever seated reverse fly",sets:[[A,12,15],[A,12,15],[A,12,15]]},
  {n:"dumbbell one arm zottman preacher curl",st:2,sets:[[A,10,12],[A,10,12]]},
  {n:"dumbbell incline hammer curl",st:2,sets:[[A,10,12],[A,10,12]]},
  {n:"lever shrug",sets:[[A,12,15],[A,12,15]]}]},
 "LEG A":{sub:"maintenance · 13 séries",ex:[
  {n:"dumbbell romanian deadlift",sets:[[T,8,10],[B,10,12],[B,10,12]]},
  {n:"barbell lying lifting (on hip)",tip:"hip thrust",st:5,sets:[[T,6,8],[B,10,12]]},
  {n:"lever kneeling leg curl",sets:[[A,8,10],[A,8,10]]},
  {n:"lever leg extension",sets:[[A,10,12],[A,10,12]]},
  {n:"lever seated hip abduction",sets:[[A,10,12],[A,10,12]]},
  {n:"sled 45° calf press",st:5,sets:[[A,10,12],[A,10,12]]}]},
 "PUSH B":{sub:"volume · 13 séries",ex:[
  {n:"lever shoulder press v. 2",tip:"ouvre la séance · deltoïdes",sets:[[B,10,12],[B,10,12],[B,10,12]]},
  {n:"dumbbell lateral raise",st:2,sets:[[A,12,15],[A,12,15],[A,12,15]]},
  {n:"lever incline chest press",sets:[[B,10,12],[B,10,12]]},
  {n:"cable high pulley overhead tricep extension",sets:[[A,10,12],[A,10,12]]},
  {n:"incline leg hip raise (leg straight)",tip:"abdos bas",st:2,sets:[[A,10,12],[A,10,12],[A,10,12]]}]},
 "PULL B":{sub:"volume · 12 séries",ex:[
  {n:"lever front pulldown",sets:[[B,10,12],[B,10,12],[B,10,12]]},
  {n:"band close-grip pulldown",sets:[[B,8,10],[B,8,10]]},
  {n:"lever seated row",tip:"prise large pronée",sets:[[B,10,12],[B,10,12]]},
  {n:"lever seated reverse fly",sets:[[A,12,15],[A,12,15],[A,12,15]]},
  {n:"cable hammer curl (with rope)",sets:[[A,10,12],[A,10,12]]}]},
 "LEG B":{sub:"maintenance · 14 séries",ex:[
  {n:"Squat belt",st:5,sets:[[T,6,8],[B,10,12],[B,10,12]]},
  {n:"sled 45° leg press",st:5,sets:[[A,10,12],[A,10,12]]},
  {n:"lever leg extension",sets:[[A,10,12],[A,10,12]]},
  {n:"hyperextension",st:2,sets:[[A,10,12],[A,10,12]]},
  {n:"lever seated calf raise",sets:[[A,12,15],[A,12,15]]},
  {n:"incline leg hip raise (leg straight)",tip:"abdos bas",st:2,sets:[[A,10,12],[A,10,12],[A,10,12]]}]}
};
var ORDER=["PUSH A","PULL A","LEG A","PUSH B","PULL B","LEG B"];
var DAY={1:"PUSH A",2:"PULL A",3:"LEG A",4:"PUSH B",5:"PULL B",6:"LEG B"};
var FORMES=["Bonne","Correcte","Fatigué","Mauvaise"];

/* ---------- repas type ---------- */
var REPAS=[
 {n:"Petit déjeuner",kcal:692,items:[["Muffin complet Jacquet","61 g · 159"],["Beurre de cacahuètes","40 g · 243"],
   ["Œufs entiers","120 g · 172"],["Fromage blanc 0%","80 g · 38"],["Compote sans sucre","90 g · 45"],["Myrtilles","60 g · 35"]]},
 {n:"Déjeuner",kcal:573,items:[["Dés de filet de poulet","150 g · 161"],["Riz basmati cru","80 g · 282"],
   ["Haricots beurre","230 g · 44"],["Passata","100 mL · 25"],["Pomme","120 g · 62"]]},
 {n:"Pré-workout",kcal:241,items:[["Galettes de riz","3 · 83"],["Miel","17 g · 51"],["Banane","120 g · 107"],
   ["À manger à la salle","pas avant de partir"]]},
 {n:"Dîner",kcal:621,items:[["Filets de maquereau","81 g · 139"],["Pommes de terre","300 g · 240"],
   ["Épinards","250 g · 60"],["Ninja Creami sans whey","1 · 105"],["Oreo ou spéculoos","16 g · 76"]]}
];

/* ---------- calendrier ---------- */
var BLOCS=[
 {t:"Fin de sèche",d1:"2026-12-15",d2:"2027-01-10",w:"4 sem",
  p:"Phase B du Système Fluide. Le travail n'est pas de maigrir : c'est d'arriver en janvier avec chaque charge intacte. 86 séries/semaine, charges tenues, RIR 1."},
 {t:"Reverse + reset technique",d1:"2027-01-11",d2:"2027-02-28",w:"7 sem",
  p:"Phase C. Les calories remontent de 200 en 200. C'est ici que les charges baissent de 30 % pour reconstruire les mouvements — pas avant."},
 {t:"Construction",d1:"2027-03-01",d2:"2027-05-30",w:"13 sem",
  p:"Phase D, 5 à 10 % au-dessus de la maintenance optimisée. La seule fenêtre de prise de muscle de l'année. Volume 115 → 125 séries."},
 {t:"Préparation scène",d1:"2027-05-31",d2:"2027-09-26",w:"17 sem",
  p:"Sèche finale. Le volume redescend, les charges tiennent. Les quatre dernières semaines se décident avec le néphrologue."}
];
var REGLES=[
 ["Plafond protéines","130 g/jour — jamais dépassé"],
 ["Plancher lipides","44 g/jour"],
 ["Plancher calorique","2200 kcal — ta règle, pas celle du guide"],
 ["Plancher poids","64,0 kg"],
 ["Pesée","chaque matin, mêmes conditions, règle des 72 h"],
 ["Dépassement","le guide raisonne en moyenne hebdomadaire"]
];

/* ---------- état ---------- */
var KS="cal_seances",KJ="cal_jours",KP="cal_palier",KC="cal_cur",KSON="cal_son",KVE="cal_veille";
var seances={},jours={},palier={debut:"2026-12-09",kcal:2200,prot:128,gluc:271,lip:67};
var cur=null,oi=0,et=null,view="home";

var $=function(i){return document.getElementById(i)};
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function iso(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function frD(s){var p=String(s).split("-");return p[2]+"/"+p[1]}
function lg(k){try{var r=localStorage.getItem(k);return r?JSON.parse(r):null}catch(e){return null}}
function ls(k,v){try{localStorage.setItem(k,JSON.stringify(v));return 1}catch(e){return 0}}
function ld(k){try{localStorage.removeItem(k)}catch(e){}}
function rnd(w,s){s=s||2.5;var r=Math.round(w/s)*s;return r<s?s:Math.round(r*10)/10}
function fr(s){return s<60?s+" s":(s%60===0?(s/60)+" min":Math.floor(s/60)+" min "+(s%60))}
function e1(w,r){return w*(1+r/30)}
function thou(n){return Math.round(n).toLocaleString("fr-FR")}
function vg(n,d){return Number(n).toFixed(d===undefined?1:d).replace(".",",")}
function mmss(ms){var s=Math.max(0,Math.round(ms/1000)),h=Math.floor(s/3600),m=Math.floor(s%3600/60);
 return h?h+":"+String(m).padStart(2,"0"):m+":"+String(s%60).padStart(2,"0")}
function ton(e){return (e.s||[]).reduce(function(a,x){return a+x[0]*x[1]},0)}
function days(a,b){return Math.round((new Date(b)-new Date(a))/864e5)}

/* ---------- historique exercices ---------- */
function recent(n,sl,k){var o=[];Object.keys(seances).sort().forEach(function(d){var s=seances[d];if(s.type!==sl)return;
 (s.exos||[]).forEach(function(e){if(e.n===n)o.push({d:d,s:e.s||[]})})});return o.slice(-(k||3))}
function occ(n,sl){return recent(n,sl,999).map(function(o){var t=null;
 (o.s||[]).forEach(function(x){if(x[2]===1)t=x});
 if(!t)(o.s||[]).forEach(function(x){if(!t||x[1]>t[1])t=x});
 return t?{d:o.d,r:t[0],w:t[1]}:null}).filter(Boolean)}
function best(n){var b=0;Object.keys(seances).forEach(function(d){(seances[d].exos||[]).forEach(function(e){
 if(e.n!==n)return;(e.s||[]).forEach(function(x){var v=e1(x[1],x[0]);if(v>b)b=v})})});return b}
function setTarget(n,sl,j){var r=recent(n,sl,3);if(!r.length)return null;
 var last=r[r.length-1],lp=last.s[j]||last.s[last.s.length-1]||null,mx=null;
 r.forEach(function(o){var p=o.s[j]||o.s[o.s.length-1];if(p&&(mx===null||p[1]>mx))mx=p[1]});
 return{w:mx,hw:lp?lp[1]:null,hr:lp?lp[0]:null,d:last.d,up:(lp&&mx!==null&&mx>lp[1])}}
function boCoef(n,sl,lo,hi){var c=0.80,r=recent(n,sl,1);
 if(r.length){var s=r[0].s,top=null;s.forEach(function(x){if(x[2]===1)top=x});
  if(top&&top[1]>0){var bo=s.filter(function(x){return x[2]!==1&&x[1]<top[1]});
   if(bo.length){var u=bo[0][1]/top[1],rp=bo[0][0];c=u;if(rp>hi)c=u+0.03;else if(rp<lo)c=u-0.03}}}
 return Math.min(0.92,Math.max(0.70,c))}
function applyBackoff(ex,topW){if(!topW)return;
 ex.sets.forEach(function(s){if(s.k!==B||s.done)return;
  var c=boCoef(ex.n,cur.type,s.lo,s.hi);s.w=String(rnd(topW*c,ex.st));s.bo=Math.round(c*100)})}
function verdictEx(n,sl,lo,hi){var o=occ(n,sl);
 if(!o.length)return{k:"",h:"Premier passage",v:"Pas d'historique sur ce créneau.",w:"Choisis une charge qui te laisse RIR 1 dans la fourchette.",t:null};
 var l=o[o.length-1],b="Dernière fois ("+frD(l.d)+") : "+l.w+" kg × "+l.r+".";
 if(l.r>hi)return{k:"up",h:"Monte",v:"+2,5 à 5 kg → vise "+(l.w+2.5)+" kg.",w:b+" Au-dessus de la fourchette.",t:l.w+2.5};
 if(l.r>=lo)return{k:"hold",h:"Tiens la charge",v:"Reste à "+l.w+" kg, cherche une rep de plus.",w:b+" Dans la fourchette.",t:l.w};
 var p=o.length>1?o[o.length-2]:null;
 if(p&&p.r<lo)return{k:"warn",h:"Deux séances sous la fourchette",v:"Refais "+l.w+" kg. Si ça retombe, dis-le à Claude.",w:b+" Et "+p.w+" × "+p.r+" le "+frD(p.d)+".",t:l.w};
 return{k:"hold",h:"Refais la même",v:"Reste à "+l.w+" kg.",w:b+" Sous la fourchette — une fois, on ne corrige rien.",t:l.w}}

/* ---------- verdict Système Fluide ---------- */
function verdictPalier(){
 var ks=Object.keys(jours).filter(function(d){return typeof jours[d].poids==="number"}).sort();
 if(!ks.length)return{h:"Pèse-toi",v:"Aucune pesée enregistrée.",w:"—"};
 var lastd=ks[ks.length-1],last=jours[lastd].poids;
 if(last<=PLANCHER_POIDS)return{h:"Plancher de 64 kg atteint",
   v:"La descente s'arrête ici.",w:"Ta limite à toi, pas celle du guide."};
 var jour=palier.debut?days(palier.debut,lastd)+1:null;
 if(jour!==null&&jour<3)return{h:"Ne touche à rien",
   v:"Jour "+jour+" du palier.",w:"« Attendez entre 3 et 5 jours après chaque changement calorique avant d'évaluer. » — Phase A, Étape 4"};
 var cible=iso(new Date(Date.parse(lastd)-3*864e5)),ref=null,refd=null;
 ks.forEach(function(d){if(d<=cible){ref=jours[d].poids;refd=d}});
 if(ref===null)return{h:"Continue à peser",v:"Il manque une pesée d'il y a environ 72 h.",w:"—"};
 var dl=Math.round((last-ref)*100)/100;
 if(dl<0)return{h:"Ne touche à rien",
   v:"Le poids baisse de "+vg(Math.abs(dl))+" kg depuis le "+frD(refd)+".",
   w:"« Tant que le poids diminue, ne modifiez rien. » — Phase B, Étape 1"};
 var st="Stagnation sur 72 h ("+(dl>0?"+":"\u2212")+vg(Math.abs(dl))+" kg depuis le "+frD(refd)+"). ";
 if(palier.kcal<=PLANCHER_KCAL)return{h:"Plancher de 2200 atteint",
   v:st+"Le guide dirait de retirer 200 kcal, soit "+(palier.kcal-200)+".",
   w:"Mais 2200 est le plancher que tu as fixé. L'autre porte, c'est la remontée — Phase B, Étape 3."};
 return{h:"Baisse de 200 kcal",v:st+"Retire 50 g de glucides, laisse protéines et lipides inchangés.",
   w:"Système Fluide — Phase B, Étape 1"};
}

/* ---------- son / veille ---------- */
var SIL="data:audio/wav;base64,UklGRmQGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YUAGAAA=";
var ac=null,keep=null,nodes=[];
function sonOn(){var v=lg(KSON);return v===null?true:!!v}
function veilleOn(){return !!lg(KVE)}
function audioInit(){if(!sonOn())return;
 try{if(!ac){var C=window.AudioContext||window.webkitAudioContext;if(C)ac=new C()}
  if(ac&&ac.state==="suspended")ac.resume();
  if(!keep){keep=new Audio(SIL);keep.loop=true;keep.volume=0.02;keep.setAttribute("playsinline","")}
  if(keep.paused)keep.play().catch(function(){})}catch(e){}}
function audioStop(){try{if(keep){keep.pause();keep.currentTime=0}}catch(e){}cancelBeep()}
function cancelBeep(){nodes.forEach(function(o){try{o.stop()}catch(e){}});nodes=[]}
function scheduleBeep(sec){cancelBeep();if(!ac||!sonOn()||sec<=0)return;
 try{var t0=ac.currentTime+sec;
  [[0,880],[0.22,880],[0.44,1320]].forEach(function(b){
   var o=ac.createOscillator(),g=ac.createGain();o.type="square";o.frequency.value=b[1];
   g.gain.setValueAtTime(0.0001,t0+b[0]);g.gain.exponentialRampToValueAtTime(0.45,t0+b[0]+0.012);
   g.gain.exponentialRampToValueAtTime(0.0001,t0+b[0]+0.18);
   o.connect(g);g.connect(ac.destination);o.start(t0+b[0]);o.stop(t0+b[0]+0.22);nodes.push(o)})}catch(e){}}
var wl=null;
function awake(on){try{
 if(on&&veilleOn()){if(wl||!("wakeLock" in navigator))return;
  navigator.wakeLock.request("screen").then(function(s){wl=s;s.addEventListener("release",function(){wl=null})},function(){wl=null})}
 else if(!on&&wl){try{wl.release()}catch(e){}wl=null}}catch(e){wl=null}}

/* ---------- timer repos ---------- */
var tv=null,te=0,tt=0,tlab="",KT="cal_rest",buzzed=false;
function rest(sec,lab){tt=sec;te=Date.now()+sec*1000;tlab=lab;buzzed=false;ls(KT,{te:te,tt:tt,l:lab});
 audioInit();scheduleBeep(sec);$("tl").textContent=lab;$("tm").classList.add("on");
 if(tv)clearInterval(tv);tk();tv=setInterval(tk,250)}
function tk(){var l=Math.max(0,Math.round((te-Date.now())/1000)),m=Math.floor(l/60),s=l%60,e=$("tn");
 e.textContent=m+":"+String(s).padStart(2,"0");$("tf").style.width=(tt?l/tt*100:0)+"%";
 if(l<=0){e.classList.add("z");if(tv){clearInterval(tv);tv=null}
  if(!buzzed){buzzed=true;try{if(navigator.vibrate)navigator.vibrate([180,90,180])}catch(x){}}
  ld(KT);setTimeout(function(){$("tm").classList.remove("on");e.classList.remove("z")},6000)}else e.classList.remove("z")}
function stopRest(){if(tv){clearInterval(tv);tv=null}cancelBeep();ld(KT);$("tm").classList.remove("on");$("tn").classList.remove("z")}
$("tsk").onclick=stopRest;
function resumeRest(){var r=lg(KT);if(!r||!r.te)return;
 if(r.te-Date.now()>1000){tt=r.tt;te=r.te;tlab=r.l||"Repos";buzzed=false;$("tl").textContent=tlab;
  $("tm").classList.add("on");audioInit();scheduleBeep((r.te-Date.now())/1000);
  if(tv)clearInterval(tv);tk();tv=setInterval(tk,250)}else ld(KT)}
document.addEventListener("visibilitychange",function(){
 if(document.visibilityState!=="visible")return;
 if(cur&&!$("s-run").hidden){awake(true);elapsed();if(tv||lg(KT))resumeRest()}});

/* ===================== VUES ===================== */
function go(v){view=v;["home","sess","nut","cal"].forEach(function(k){$("v-"+k).hidden=(k!==v)});
 Array.prototype.forEach.call(document.querySelectorAll(".nv"),function(b){b.classList.toggle("on",b.dataset.v===v)});
 if(v==="home")drawHome();if(v==="sess")drawSessTab();if(v==="nut")drawNut();if(v==="cal")drawCal();
 window.scrollTo(0,0)}
Array.prototype.forEach.call(document.querySelectorAll(".nv"),function(b){b.onclick=function(){
 if(b.dataset.v==="sess"&&cur&&!$("s-run").hidden){go("sess");return}go(b.dataset.v)}});

/* ---------- ACCUEIL ---------- */
function lastPoids(){var ks=Object.keys(jours).filter(function(d){return typeof jours[d].poids==="number"}).sort();
 return ks.length?{d:ks[ks.length-1],v:jours[ks[ks.length-1]].poids}:null}
function drawHome(){
 var now=new Date(),td=iso(now);
 $("h-date").textContent=now.toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"short"})
   +(palier.debut?" · jour "+(days(palier.debut,td)+1):"");
 var lp=lastPoids();
 $("h-poids").innerHTML=(lp?String(lp.v).replace(".",","):"—")+'<em> KG</em>';
 var d0=palier.debut&&jours[palier.debut]?jours[palier.debut].poids:null;
 var dl=(lp&&typeof d0==="number")?Math.round((lp.v-d0)*10)/10:null;
 var hd=$("h-delta");
 hd.textContent=dl===null?"\u2014":((dl>0?"+":"\u2212")+vg(Math.abs(dl))+" kg");
 hd.style.color=dl===null?"var(--t3)":(dl<=0?"var(--ok)":"var(--al)");
 $("h-k1").textContent=palier.kcal; $("h-k2").textContent=palier.prot;
 $("h-k3").textContent=Math.max(0,days(td,SHOW));
 var vd=verdictPalier();
 $("h-verdict").innerHTML='<div class="lbl" style="color:var(--acc)">Verdict 72 h</div>'
  +'<div style="margin-top:5px;font-size:.875rem;line-height:1.35"><b>'+esc(vd.h)+'.</b> '+esc(vd.v)+'</div>'
  +'<div class="lbl s" style="margin-top:6px">'+esc(vd.w)+'</div>';
 var sug=DAY[now.getDay()]||null;
 var done=seances[td];
 $("h-go").textContent=done?("Séance du jour faite · "+done.type):(sug?"Commencer "+sug:"Choisir une séance");
 $("h-go").onclick=function(){ if(sug&&!done){openSess(sug);go("sess")} else go("sess") };
 var h="";
 ORDER.forEach(function(k){
  var ds=Object.keys(seances).filter(function(d){return seances[d].type===k}).sort();
  var last=ds.length?ds[ds.length-1]:null;
  h+='<button class="sq'+(k===sug?" on":"")+'" data-s="'+esc(k)+'"><span class="t">'+esc(k)+'</span>'
    +'<span class="s">'+(k===sug?"aujourd'hui":(last?frD(last):"jamais"))+'</span></button>';
 });
 $("h-grid").innerHTML=h;
 Array.prototype.forEach.call($("h-grid").children,function(b){b.onclick=function(){openSess(b.dataset.s);go("sess")}});
 paintTog();
 $("h-note").textContent=Object.keys(seances).length+" séances · "+Object.keys(jours).length+" jours · hors ligne";
}
function paintTog(){
 var a=$("h-son"),b=$("h-veille");
 a.textContent=(sonOn()?"Son activé":"Son coupé");a.style.color=sonOn()?"var(--ok)":"var(--t3)";
 a.style.borderColor=sonOn()?"var(--ok)":"var(--bord)";
 b.textContent=(veilleOn()?"Écran allumé":"Écran libre");b.style.color=veilleOn()?"var(--acc)":"var(--t3)";
 b.style.borderColor=veilleOn()?"var(--acc)":"var(--bord)";
}
$("h-son").onclick=function(){ls(KSON,!sonOn());if(!sonOn())audioStop();else audioInit();paintTog()};
$("h-veille").onclick=function(){ls(KVE,!veilleOn());if(!veilleOn())awake(false);paintTog()};
$("h-exp").onclick=function(){
 var j=JSON.stringify({seances:seances,jours:jours,palier:palier});
 $("h-out").textContent=j;$("h-out").hidden=false;
 try{navigator.clipboard.writeText(j).then(function(){$("h-note").textContent="Export copié — colle-le à Claude"},
  function(){$("h-note").textContent="Sélectionne le texte et copie-le"})}catch(e){$("h-note").textContent="Sélectionne le texte et copie-le"}};
$("h-imp").onclick=function(){var t=window.prompt("Colle ici l'export JSON :");if(!t)return;
 try{var o=JSON.parse(t),n=0;
  if(o.seances)Object.keys(o.seances).forEach(function(d){seances[d]=o.seances[d];n++});
  if(o.jours)Object.keys(o.jours).forEach(function(d){jours[d]=o.jours[d]});
  if(o.palier)palier=o.palier;
  ls(KS,seances);ls(KJ,jours);ls(KP,palier);drawHome();
  $("h-note").textContent=n+" séances importées"}catch(e){$("h-note").textContent="Export illisible"}};

/* ---------- SÉANCE ---------- */
function drawSessTab(){
 if(cur){$("s-pick").hidden=true;$("s-run").hidden=false;$("s-recap").hidden=true;draw(oi);return}
 $("s-pick").hidden=false;$("s-run").hidden=true;$("s-recap").hidden=true;
 var sug=DAY[(new Date()).getDay()]||null,h="";
 ORDER.forEach(function(k){
  var ds=Object.keys(seances).filter(function(d){return seances[d].type===k}).sort();
  var last=ds.length?ds[ds.length-1]:null;
  var tg=last?(seances[last].exos||[]).reduce(function(a,e){return a+ton(e)},0):0;
  h+='<button class="sq'+(k===sug?" on":"")+'" data-s="'+esc(k)+'"><span class="t">'+esc(k)+'</span>'
    +'<span class="s">'+(last?frD(last)+" · "+thou(tg):"jamais")+'</span></button>';
 });
 $("s-grid").innerHTML=h;
 Array.prototype.forEach.call($("s-grid").children,function(b){b.onclick=function(){openSess(b.dataset.s)}});
}
function openSess(sl){
 var sv=lg(KC);
 if(sv&&sv.type===sl&&sv.date===iso(new Date()))cur=sv;
 else cur={date:iso(new Date()),type:sl,bw:(lastPoids()||{}).v||null,forme:null,note:"",started:Date.now(),
  exos:PROG[sl].ex.map(function(e,i){
   var hasT=e.sets.some(function(s){return s[0]===T});
   var vd=verdictEx(e.n,sl,e.sets[0][1],e.sets[0][2]);
   return{n:e.n,tip:e.tip||"",st:e.st||2.5,wk:i===0?(hasT?"full":"one"):(hasT?"one":"none"),film:false,tgt:vd.t||"",
    sets:e.sets.map(function(s,j){var t=setTarget(e.n,sl,j);
     var w=s[0]===T?(vd.t||(t?t.w:"")):(t?t.w:"");
     return{k:s[0],lo:s[1],hi:s[2],w:(w===""||w===null)?"":String(w),r:"",done:false,
      hw:t?t.hw:null,hr:t?t.hr:null,hd:t?t.d:"",up:t?t.up:false}})}})};
 if(!cur.started)cur.started=Date.now();
 $("s-pick").hidden=true;$("s-run").hidden=false;$("s-recap").hidden=true;
 $("s-title").textContent=sl;
 $("s-forme").innerHTML=FORMES.map(function(f){return'<button class="fb'+(cur.forme===f?" on":"")+'" data-f="'+f+'">'+f+'</button>'}).join("");
 Array.prototype.forEach.call($("s-forme").children,function(b){b.onclick=function(){cur.forme=b.dataset.f;sv2();
  Array.prototype.forEach.call($("s-forme").children,function(x){x.classList.toggle("on",x===b)})}});
 $("s-note").value=cur.note||"";$("s-note").oninput=function(){cur.note=this.value;sv2()};
 $("s-msg").textContent="";$("s-msg").className="msg";$("s-save").disabled=false;
 if(et)clearInterval(et);et=setInterval(elapsed,1000);elapsed();awake(true);resumeRest();
 draw(0);window.scrollTo(0,0);
}
function sv2(){ls(KC,cur)}
function elapsed(){if(!cur)return;$("s-dur").textContent=mmss(Date.now()-cur.started)}
function liveTon(){var t=0;cur.exos.forEach(function(e){e.sets.forEach(function(s){
 if(s.done&&s.w!==""&&s.r!=="")t+=parseFloat(s.w)*parseInt(s.r,10)})});return t}
function warm(e){if(e.wk==="none"||!e.tgt)return[];var t=parseFloat(e.tgt);if(!t)return[];
 return (e.wk==="full"?WARM:WARM1).map(function(w){return{p:Math.round(w[0]*100),w:rnd(t*w[0],e.st),r:w[1],s:w[2]}})}

function draw(at){
 if(at!==undefined)oi=at;
 var sl=cur.type,h="";
 cur.exos.forEach(function(e,i){
  var dn=e.sets.filter(function(s){return s.done}).length,tot=e.sets.length,op=i===oi,al=dn===tot;
  h+='<div class="ex'+(al?" done":"")+(op?" open":"")+'">';
  h+='<button class="exh" data-i="'+i+'"><span class="ix">'+(i+1)+'</span><span class="exn"><b>'+esc(e.n)+'</b>'
   +(e.tip?'<em>'+esc(e.tip)+'</em>':'')+'</span>'+(e.film?'<span class="cnt" style="color:var(--acc)">VID</span>':'')
   +'<span class="cnt">'+dn+'/'+tot+'</span></button>';
  if(op){
   var f=e.sets[0],vd=verdictEx(e.n,sl,f.lo,f.hi),bb=best(e.n);
   h+='<div class="bd">';
   h+='<div class="vd"><div class="h">'+esc(vd.h)+'</div><div class="v">'+esc(vd.v)+'</div><div class="w">'+esc(vd.w)+'</div></div>';
   if(e.wk!=="none"){
    h+='<div class="tgt"><label>Charge visée<br>série lourde</label><input type="number" inputmode="decimal" step="0.5" value="'+esc(e.tgt)+'" data-i="'+i+'" data-f="tgt"></div>';
    var wr=warm(e);
    if(wr.length){h+='<div class="sec">Échauffement · non compté</div>';
     wr.forEach(function(w){h+='<div class="wu"><span class="p">'+w.p+'%</span><span class="kg">'+w.w+'</span><span class="r">× '+w.r+' · repos '+fr(w.s)+'</span></div>'})}
    else h+='<div class="sec">Échauffement</div><div class="wu"><span class="r">Entre une charge visée pour calculer la rampe.</span></div>';
   }
   h+='<div class="sec">Séries de travail</div>';
   e.sets.forEach(function(s,j){
    var lab=s.k===T?"Top":(s.k===B?"Back-off":"Série "+(j+1)),cl=s.k===T?"":(s.k===B?"b":"a");
    var isPR=s.done&&s.w!==""&&s.r!==""&&bb>0&&e1(parseFloat(s.w),parseInt(s.r,10))>bb+0.01;
    var topDone=e.sets.some(function(x){return x.k===T&&x.done}),hint;
    if(s.k===B&&s.bo)hint=s.bo+" % de ton top set"+(s.hw!=null?" · dernière fois "+s.hw+" × "+s.hr:"");
    else if(s.k===B&&!topDone&&e.sets.some(function(x){return x.k===T}))
     hint="recalculé dès que ton top set est validé"+(s.hw!=null?" · dernière fois "+s.hw+" × "+s.hr:"");
    else if(s.hw!=null)hint="dernière fois "+s.hw+" × "+s.hr+(s.hd?" ("+frD(s.hd)+")":"")+(s.up?" — tu as déjà tenu "+s.w+" kg ici":"");
    else hint="pas d'historique sur cette série";
    h+='<div class="sr"><span class="tg '+cl+'">'+lab+'</span><span class="rg">'+s.lo+'-'+s.hi+'</span>'
     +'<span class="ipw"><input type="number" inputmode="decimal" step="0.5" placeholder="kg" value="'+(s.w!==""?esc(s.w):"")+'" data-i="'+i+'" data-j="'+j+'" data-f="w"'+(s.done?' class="ok"':'')+'>'
     +'<input type="number" inputmode="numeric" placeholder="reps" value="'+(s.r!==""?esc(s.r):"")+'" data-i="'+i+'" data-j="'+j+'" data-f="r"'+(s.done?' class="ok"':'')+'></span>'
     +'<button class="go'+(s.done?" on":"")+'" data-i="'+i+'" data-j="'+j+'">'+(isPR?"★":"✓")+'</button>'
     +'<span class="hw">'+esc(hint)+'</span></div>';
   });
   h+='<button class="film'+(e.film?" on":"")+'" data-film="'+i+'">'+(e.film?"Filmé — dans le récap":"Marquer comme filmé")+'</button>';
   h+='</div>';
  }
  h+='</div>';
 });
 $("s-list").innerHTML=h;
 Array.prototype.forEach.call($("s-list").querySelectorAll(".exh"),function(b){b.onclick=function(){var i=+b.dataset.i;draw(oi===i?-1:i)}});
 Array.prototype.forEach.call($("s-list").querySelectorAll('[data-f="tgt"]'),function(p){p.onchange=function(){
  var ex=cur.exos[+p.dataset.i];ex.tgt=p.value;ex.sets.forEach(function(s){if(s.k===T&&!s.done)s.w=p.value});sv2();draw(oi)}});
 Array.prototype.forEach.call($("s-list").querySelectorAll(".ipw input"),function(p){
  p.oninput=function(){cur.exos[+p.dataset.i].sets[+p.dataset.j][p.dataset.f]=p.value;sv2()}});
 Array.prototype.forEach.call($("s-list").querySelectorAll("[data-film]"),function(b){
  b.onclick=function(){var i=+b.dataset.film;cur.exos[i].film=!cur.exos[i].film;sv2();draw(oi)}});
 Array.prototype.forEach.call($("s-list").querySelectorAll(".go"),function(b){b.onclick=function(){
  var i=+b.dataset.i,j=+b.dataset.j,s=cur.exos[i].sets[j];
  if(!s.done){
   if(s.w===""||s.r===""){b.animate([{transform:"translateX(0)"},{transform:"translateX(-5px)"},{transform:"translateX(5px)"},{transform:"translateX(0)"}],{duration:220});return}
   s.done=true;if(s.k===T)applyBackoff(cur.exos[i],parseFloat(s.w));sv2();
   rest(REST[s.k],s.k===T?"Repos TOP":(s.k===B?"Repos back-off":"Repos accessoire"));
   var nx=(j===cur.exos[i].sets.length-1&&i<cur.exos.length-1&&cur.exos[i].sets.every(function(x){return x.done}))?i+1:i;
   draw(nx);
  }else{s.done=false;sv2();draw(i)}}});
 var tot=0,dn=0;cur.exos.forEach(function(e){e.sets.forEach(function(s){tot++;if(s.done)dn++})});
 $("s-pb").style.width=(tot?dn/tot*100:0)+"%";$("s-ton").textContent=thou(liveTon());
}
$("s-quit").onclick=function(){if(et){clearInterval(et);et=null}stopRest();audioStop();awake(false);
 cur=null;ld(KC);drawSessTab()};
$("s-save").onclick=function(){
 var exos=[],films=[],prs=[];
 cur.exos.forEach(function(e){
  var bb=best(e.n),ss=e.sets.filter(function(s){return s.done&&s.w!==""&&s.r!==""});
  if(!ss.length){if(e.film)films.push({n:e.n,t:"(aucune série validée)"});return}
  var mx=Math.max.apply(null,ss.map(function(s){return parseFloat(s.w)})),mk=false,arr=[],bn=0,bt="";
  ss.forEach(function(s){var w=parseFloat(s.w),r=parseInt(s.r,10);
   if(w===mx&&!mk){arr.push([r,w,1]);mk=true}else arr.push([r,w]);
   var v=e1(w,r);if(v>bb+0.01&&v>bn){bn=v;bt=w+" kg × "+r}});
  if(bn)prs.push({n:e.n,t:bt});
  exos.push({n:e.n,s:arr});
  if(e.film)films.push({n:e.n,t:arr.map(function(a){return a[1]+"×"+a[0]+(a[2]?" (TOP)":"")}).join(" · ")});
 });
 if(!exos.length){$("s-msg").textContent="Aucune série validée.";$("s-msg").className="msg err";return}
 var mins=Math.max(1,Math.round((Date.now()-cur.started)/60000));
 var doc={date:cur.date,type:cur.type,exos:exos,note:cur.note||"",forme:cur.forme||"",duree:mins,src:"app"};
 if(cur.bw)doc.bw=cur.bw;
 var prev=Object.keys(seances).filter(function(d){return seances[d].type===cur.type&&d<cur.date}).sort().pop();
 var pt=prev?(seances[prev].exos||[]).reduce(function(a,e){return a+ton(e)},0):0;
 seances[cur.date]=doc;
 if(!ls(KS,seances)){$("s-msg").textContent="Mémoire pleine — exporte puis réessaie.";$("s-msg").className="msg err";return}
 ld(KC);if(et){clearInterval(et);et=null}stopRest();audioStop();awake(false);
 var tg=exos.reduce(function(a,e){return a+ton(e)},0),ns=exos.reduce(function(a,e){return a+e.s.length},0);
 showRecap(doc,tg,ns,mins,prs,films,prev,pt);
};
function showRecap(doc,tg,ns,mins,prs,films,prev,pt){
 cur=null;$("s-run").hidden=true;$("s-recap").hidden=false;window.scrollTo(0,0);
 $("r-kick").textContent=prs.length?(prs.length>1?prs.length+" records battus":"1 record battu"):"Séance terminée";
 $("r-title").textContent=doc.type;
 var dp=pt?Math.round((tg-pt)/pt*100):null;
 $("r-k3").innerHTML='<div class="k"><div class="v">'+(mins>=60?Math.floor(mins/60)+"h"+String(mins%60).padStart(2,"0"):mins+"′")+'</div><div class="l">durée</div></div>'
  +'<div class="k"><div class="v">'+thou(tg)+'</div><div class="l">kg levés'+(dp!==null?" · "+(dp>=0?"+":"")+dp+"%":"")+'</div></div>'
  +'<div class="k"><div class="v">'+ns+'</div><div class="l">séries</div></div>';
 var h="",rt="Séance "+doc.type+" du "+frD(doc.date)+" · "+mins+" min · "+thou(tg)+" kg\n";
 if(prs.length){h+='<div class="card" style="border-left:4px solid var(--ok)"><div class="lbl" style="color:var(--ok)">Records</div>'
  +prs.map(function(p){return'<div class="dr"><span style="color:var(--t2)">'+esc(p.n)+'</span><span class="v">'+esc(p.t)+'</span></div>'}).join("")+'</div>'}
 if(films.length){h+='<div class="card"><div class="lbl" style="color:var(--acc)">Vidéos à envoyer à Claude</div>'
  +films.map(function(f){return'<div class="dr"><span style="color:var(--t2)">'+esc(f.n)+'</span><span class="v">'+esc(f.t)+'</span></div>'}).join("")
  +'<button class="btn gh" id="r-cpy" style="margin-bottom:0">Copier le récap</button></div>';
  rt+="Vidéos :\n"+films.map(function(f){return"• "+f.n+" — "+f.t}).join("\n")}
 if(doc.note)rt+="\nNote : "+doc.note;
 h+='<div class="card"><div class="lbl">Détail</div>'+doc.exos.map(function(e){
   return'<div class="dr"><span style="color:var(--t2);font-size:.74rem">'+esc(e.n)+'</span><span class="v" style="font-size:.82rem">'
    +e.s.map(function(x){return x[1]+"×"+x[0]}).join(" · ")+'</span></div>'}).join("")+'</div>';
 $("r-cards").innerHTML=h;
 var c=$("r-cpy");
 if(c)c.onclick=function(){try{navigator.clipboard.writeText(rt).then(function(){c.textContent="Copié"},function(){c.textContent="Copie impossible"})}catch(e){c.textContent="Copie impossible"}};
}
$("r-done").onclick=function(){$("s-recap").hidden=true;drawSessTab();go("home")};

/* ---------- NUTRITION ---------- */
function drawNut(){
 var td=iso(new Date()),j=jours[td]||{};
 $("n-date").textContent=(new Date()).toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"});
 [["n-poids","poids"],["n-kcal","kcal"],["n-prot","prot"],["n-gluc","gluc"],["n-lip","lip"],["n-pas","pas"],["n-taille","taille"]]
  .forEach(function(p){$(p[0]).value=(j[p[1]]!=null?j[p[1]]:"")});
 $("n-prot").className=(j.prot>PLAFOND_PROT)?"warn":"";
 drawBars(j);drawMoy();drawRepas();
}
function bar(nm,v,cible,unit,mode){
 var pc=cible?Math.min(100,Math.round(v/cible*100)):0,cls="";
 if(mode==="plafond"&&v>cible)cls="over";
 if(mode==="plancher"&&v>=cible)cls="good";
 return'<div class="mb"><div class="r1"><span class="nmx">'+esc(nm)+'</span>'
  +'<span class="vx"'+(cls==="over"?' style="color:var(--al)"':'')+'>'+(v||0)+' / '+cible+' '+unit+'</span></div>'
  +'<div class="bar"><i class="'+cls+'" style="width:'+pc+'%"></i></div></div>';
}
function drawBars(j){
 var h=bar("Calories",j.kcal||0,palier.kcal,"kcal","")
  +bar("Protéines",j.prot||0,palier.prot,"g","")
  +bar("Glucides",j.gluc||0,palier.gluc,"g","")
  +bar("Lipides",j.lip||0,palier.lip,"g","");
 if(j.prot>PLAFOND_PROT)h+='<div class="lbl" style="color:var(--al);margin-top:10px">⚠ '+j.prot+' g — au-dessus de ton plafond de 130 g</div>';
 else if(j.prot)h+='<div class="lbl s" style="margin-top:10px">Plafond 130 g · il te reste '+(PLAFOND_PROT-j.prot)+' g</div>';
 if(j.lip&&j.lip<PLANCHER_LIP)h+='<div class="lbl" style="color:var(--al);margin-top:6px">⚠ lipides sous le plancher de 44 g</div>';
 $("n-bars").innerHTML=h;
}
function drawMoy(){
 var ks=Object.keys(jours).filter(function(d){return palier.debut&&d>=palier.debut&&jours[d].kcal}).sort();
 if(!ks.length){$("n-moy").innerHTML='<div class="lbl s">Pas encore de journée saisie sur ce palier.</div>';return}
 var s={kcal:0,prot:0,gluc:0,lip:0,pas:0},n=ks.length;
 ks.forEach(function(d){["kcal","prot","gluc","lip","pas"].forEach(function(k){s[k]+=jours[d][k]||0})});
 var m=function(k){return Math.round(s[k]/n)};
 $("n-moy").innerHTML='<div class="dr"><span class="lbl">Jours saisis</span><span class="v">'+n+'</span></div>'
  +'<div class="dr"><span class="lbl">Moyenne kcal</span><span class="v">'+m("kcal")+'</span></div>'
  +'<div class="dr"><span class="lbl">Moyenne protéines</span><span class="v">'+m("prot")+' g</span></div>'
  +'<div class="dr"><span class="lbl">Moyenne pas</span><span class="v">'+thou(m("pas"))+'</span></div>'
  +'<div class="lbl s" style="margin-top:9px">Le guide raisonne en moyenne hebdomadaire : un dépassement se régule sur les jours suivants.</div>';
}
function drawRepas(){
 $("n-repas").innerHTML=REPAS.map(function(r){
  return'<div class="meal"><div class="h"><b>'+esc(r.n)+'</b><span>'+r.kcal+' kcal</span></div><ul>'
   +r.items.map(function(i){return'<li>'+esc(i[0])+'<span>'+esc(i[1])+'</span></li>'}).join("")+'</ul></div>'}).join("")
  +'<div class="lbl s" style="margin-top:10px">Total '+REPAS.reduce(function(a,r){return a+r.kcal},0)+' kcal</div>';
}
$("n-save").onclick=function(){
 var td=iso(new Date()),j=jours[td]||{};
 [["n-poids","poids",1],["n-kcal","kcal",0],["n-prot","prot",0],["n-gluc","gluc",0],["n-lip","lip",0],["n-pas","pas",0],["n-taille","taille",1]]
  .forEach(function(p){var v=$(p[0]).value;if(v==="")delete j[p[1]];else j[p[1]]=p[2]?parseFloat(v):parseInt(v,10)});
 if(!Object.keys(j).length){$("n-msg").textContent="Rien à enregistrer.";$("n-msg").className="msg err";return}
 jours[td]=j;ls(KJ,jours);
 $("n-msg").textContent="Journée enregistrée.";$("n-msg").className="msg ok";
 drawNut();setTimeout(function(){$("n-msg").textContent=""},2500);
};

/* ---------- CALENDRIER ---------- */
function drawCal(){
 var td=iso(new Date()),rest2=Math.max(0,days(td,SHOW));
 $("c-count").textContent=rest2+(rest2>1?" jours":" jour");
 var now=null;BLOCS.forEach(function(b){if(td>=b.d1&&td<=b.d2)now=b});
 if(!now)now=BLOCS[0];
 var tot=days(now.d1,now.d2),fait=Math.max(0,days(now.d1,td)),pc=tot?Math.min(100,Math.round(fait/tot*100)):0;
 $("c-now").innerHTML='<div class="lbl" style="color:var(--acc)">Bloc en cours</div>'
  +'<div class="blk-t" style="font-family:CP,sans-serif;font-weight:700;font-size:1.25rem;text-transform:uppercase;margin-top:4px">'+esc(now.t)+'</div>'
  +'<div class="lbl s" style="margin-top:3px">'+frD(now.d1)+' → '+frD(now.d2)+' · '+esc(now.w)+'</div>'
  +'<div class="bar" style="margin-top:9px"><i style="width:'+pc+'%"></i></div>'
  +'<div class="lbl s" style="margin-top:6px">'+fait+(fait>1?' jours faits':' jour fait')+' sur '+tot+'</div>'
  +'<p style="font-size:.78rem;color:var(--t2);margin-top:8px;line-height:1.4">'+esc(now.p)+'</p>';
 $("c-blocks").innerHTML=BLOCS.map(function(b){
  var on=(b===now);
  return'<div class="blk'+(on?" now":"")+'"><div class="t">'+esc(b.t)+'</div>'
   +'<div class="w">'+frD(b.d1)+' → '+frD(b.d2)+' · '+esc(b.w)+'</div>'
   +'<p>'+esc(b.p)+'</p></div>'}).join("");
 $("c-rules").innerHTML=REGLES.map(function(r){
  return'<div class="dr"><span class="lbl">'+esc(r[0])+'</span><span style="font-size:.74rem;color:var(--t2);text-align:right;max-width:58%">'+esc(r[1])+'</span></div>'}).join("");
}

/* ---------- démarrage ---------- */
function boot(){
 var s=lg(KS),j=lg(KJ),p=lg(KP);
 if(s&&Object.keys(s).length){seances=s;jours=j||{};if(p)palier=p;go("home");return}
 go("home");
 fetch("data.json").then(function(r){return r.json()}).then(function(o){
  seances=o.seances||{};jours=o.jours||{};if(o.palier)palier=o.palier;
  ls(KS,seances);ls(KJ,jours);ls(KP,palier);drawHome();
 }).catch(function(){$("h-note").textContent="Démarrage à vide — l'app fonctionne"});
}
boot();
if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(function(){});
$("h-exp").onclick=function(){
 var j=JSON.stringify({seances:seances,jours:jours,palier:palier});
 var nm="seance-"+iso(new Date())+".json";
 var b=new Blob([j],{type:"application/json"}),u=URL.createObjectURL(b),a=document.createElement("a");
 a.href=u;a.download=nm;document.body.appendChild(a);a.click();
 setTimeout(function(){document.body.removeChild(a);URL.revokeObjectURL(u)},1500);
 $("h-out").hidden=true;$("h-note").textContent="Fichier "+nm+" telecharge";
};
})();
