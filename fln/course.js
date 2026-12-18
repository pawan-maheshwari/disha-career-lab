/* DISHA FLN course: the page engine for modules L1 to L5 and N1 to N5.
   Each fln/<id>.html loads fln/m/common.js (shared strings), fln/m/<id>.js
   (window.FLNM: this module's words and its activity) and then this file,
   which builds the page: language switch, level picker, the 15-minute lesson
   in five steps with the activity in step 3, the one-tap record, and the
   quarterly check. Everything stays on the device in localStorage "fln-<id>". */
(function(){
"use strict";
const C=window.FLNC,M=window.FLNM,id=M.id,strand=id[0]==="l"?"L":"N",idx=+id[1]-1;
const LANGS=[["en","English"],["hi","हिन्दी (Hindi)"],["mr","मराठी (Marathi)"],["bn","বাংলা (Bengali)"],["kn","ಕನ್ನಡ (Kannada)"],["ta","தமிழ் (Tamil)"],["te","తెలుగు (Telugu)"]];
const LVC=["#b3261e","#f5a623","#24733f","#1f4e9e"];
let L="en";
const $=x=>document.getElementById(x);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const T=k=>{const d=C.D[L]||C.D.en;return d[k]!==undefined?d[k]:C.D.en[k]};
const U=k=>{const d=M.T[L]||{};return d[k]!==undefined?d[k]:M.T.en[k]};
const W=()=>M.W?(M.W[L]||M.W.en):null;
const rand=n=>Math.floor(Math.random()*n);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rand(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const KEY="fln-"+id;
let S={stage:0,rec:{},done:[],a:{},checks:[]};
try{Object.assign(S,JSON.parse(localStorage.getItem(KEY)||"{}"))}catch(_){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(_){}};
let CK={w:0,v:null,msg:""};

/* page skeleton */
document.body.classList.add("s"+strand);
document.body.innerHTML=`
<div class="topbar"><div class="wrap">
 <a class="back" id="back" href="module0.html#map">&#8592;&nbsp;<span id="backT"></span></a>
 <label for="lang" id="langL"></label>
 <select id="lang">${LANGS.map(([v,n])=>`<option value="${v}">${n}</option>`).join("")}</select>
 <button class="listen" type="button" data-sec="top"></button>
 <p class="banner" id="banner" hidden></p>
</div></div>
<header id="top"><div class="wrap">
 <div><span class="kick" id="kick"></span><h1 id="h1" tabindex="-1" data-say></h1><p id="sub" data-say></p></div>
 <div class="vis"><h3 id="visH"></h3><p id="why" data-say></p></div>
</div></header>
<main>
<section id="lessons" class="alt"><div class="wrap">
 <div class="sh"><h2 id="lesH"></h2><button class="listen" type="button" data-sec="lessons"></button></div>
 <p id="lesP"></p>
 <div class="lvls" id="lvls" role="group"></div>
 <p class="target" id="target"></p>
 <div class="card lesson" id="lesson"></div>
</div></section>
<section id="check"><div class="wrap">
 <h2 id="chkH"></h2><p id="chkP"></p>
 <div class="chk">
  <div class="card">
   <label for="ccode" id="codeL"></label><input type="text" id="ccode" autocomplete="off" maxlength="12" spellcheck="false">
   <p class="note" id="codeHelp" style="margin:4px 0 0"></p>
   <p style="font-weight:600;margin:12px 0 0" id="weekL"></p><div class="row" id="cweek" role="group"></div>
   <p style="font-weight:600;margin:8px 0 0" id="clvl"></p>
   <div class="rub" id="rub" role="group"></div>
   <button type="button" id="csave" class="on"></button><p class="fb" id="cfb" aria-live="polite"></p>
  </div>
  <div class="card"><h3 id="histH"></h3><div id="hist"></div><div class="row"><button type="button" id="cclear"></button></div><p class="note" id="privacy" style="margin:0"></p></div>
 </div>
</div></section>
</main>
<footer><div class="wrap"><nav class="mnav" id="mnav"></nav><p class="copy">© 2026 PlanetAI LLP. DISHA FLN course. All rights reserved.</p></div></footer>
<div class="wm" aria-hidden="true"></div>
<button id="toTop" type="button" hidden><span aria-hidden="true">&#8593;</span><span></span></button>`;

const title=()=>(strand==="L"?T("ML"):T("MN"))[idx];

/* speech */
const ICON='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>';
function voiceFor(code){const vs=speechSynthesis.getVoices();return vs.find(v=>v.lang.replace("_","-")===code)||vs.find(v=>v.lang.toLowerCase().startsWith(code.slice(0,2)))}
function say(txt){
 if(!txt)return;
 if(!("speechSynthesis" in window)){noVoice();return}
 speechSynthesis.cancel();
 const v=voiceFor(C.VOICE[L]);
 if(!v&&L!=="en"){noVoice();return}
 const u=new SpeechSynthesisUtterance(txt);u.lang=C.VOICE[L];if(v)u.voice=v;u.rate=.9;speechSynthesis.speak(u);
}
function noVoice(){$("banner").hidden=false;$("banner").textContent=T("noVoice")}
document.querySelectorAll(".listen").forEach(b=>b.addEventListener("click",()=>{
 const sec=$(b.dataset.sec);
 say([...sec.querySelectorAll("[data-say]")].filter(e=>e.offsetParent!==null).map(e=>e.textContent.trim()).filter(Boolean).join(". "));
}));

/* activity in step 3 */
function drawAct(focus){
 const box=$("act");if(!box)return;
 const k=L+S.stage;S.a[k]=S.a[k]||{};
 const api={L,stage:S.stage,st:S.a[k],T,U,W:W(),say,esc,rand,shuffle,save,
  redraw:drawAct,
  fbHtml:()=>`<p class="fb${api.st.ok?" ok":""}" aria-live="polite">${esc(api.st.msg||"")}</p>`,
  tell:(ok,extra)=>{api.st.ok=!!ok;api.st.msg=(ok?T("good"):T("again"))+(extra?" "+extra:"")},
  fresh:()=>{S.a[k]={};api.st=S.a[k]}};
 box.innerHTML=M.act(api)+`<p class="hint">${esc(T("hint"))}</p>`;
 M.bind(box,api);save();
 if(focus){const f=box.querySelector(focus);if(f)f.focus()}
}

/* lesson */
function drawLesson(){
 const st=S.stage,gn=T("gname"),G=T("G")[st],SN=T("stepN"),r=S.rec[st];
 $("lvls").setAttribute("aria-label",T("lvlL"));
 $("lvls").innerHTML=gn.map((g,k)=>`<button type="button" data-l="${k}" aria-pressed="${k===st}" class="${S.done.includes(k)?"done":""}">${esc(g)}</button>`).join("");
 $("target").innerHTML=`<b>${esc(T("tgtL"))} · ${esc(gn[st])}:</b> <span data-say>${esc((strand==="L"?G.lit:G.num).join("; "))}</span>`;
 const body=[U("warm"),U("show")[st],U("tog"),U("child")];
 $("lesson").innerHTML=`<div class="meta"><span class="tag here">${esc(gn[st])}</span><span class="tag soft">${esc(T("min"))}</span></div>
 <h3 data-say>${esc(title()[0])}</h3><p><b>${esc(T("aimL"))}:</b> <span data-say>${esc(U("aims")[st])}</span></p>
 <ol class="lsteps">${body.map((t,k)=>`<li><span class="dot" aria-hidden="true">${k+1}</span><h4>${esc(SN[k])}</h4><p data-say>${esc(t)}</p>${k===2?'<div class="act" id="act"></div>':""}</li>`).join("")}
 <li><span class="dot" aria-hidden="true">5</span><h4>${esc(SN[4])}</h4><div class="row" role="group">${T("rec").map((t,k)=>`<button type="button" data-r="${k}" aria-pressed="${r===k}">${esc(t)}</button>`).join("")}</div><p class="note" style="margin:0">${esc(T("recNote"))}</p></li></ol>
 <div class="lnav"><button type="button" id="lDone" class="${S.done.includes(st)?"":"on"}">${S.done.includes(st)?"✓ "+esc(T("isDone")):esc(T("markDone"))}</button></div>`;
 $("lvls").querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>{S.stage=+b.dataset.l;save();drawLesson();drawCheck();$("lvls").querySelector(`[data-l="${S.stage}"]`).focus()});
 $("lesson").querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>{S.rec[S.stage]=+b.dataset.r;save();$("lesson").querySelectorAll("[data-r]").forEach(x=>x.setAttribute("aria-pressed",x===b))});
 $("lDone").onclick=()=>{const s=S.stage;S.done=S.done.includes(s)?S.done.filter(v=>v!==s):[...S.done,s];save();drawLesson();$("lDone").focus()};
 drawAct();
}

/* quarterly check */
const WEEKS=[1,12,24,36];
function drawCheck(){
 const gn=T("gname");
 $("cweek").setAttribute("aria-label",T("week"));
 $("cweek").innerHTML=WEEKS.map((w,k)=>`<button type="button" data-w="${k}" aria-pressed="${CK.w===k}">${esc(T("wkN"))} ${w}</button>`).join("");
 $("clvl").textContent=`${T("lvlL")}: ${gn[S.stage]}`;
 $("rub").innerHTML=T("lvl4").map((t,k)=>`<button type="button" data-v="${k}" aria-pressed="${CK.v===k}"><span class="n" aria-hidden="true">${k}</span><b>${esc(t)}</b><small>${esc(T("lvl4d")[k])}</small></button>`).join("");
 $("cfb").textContent=CK.msg;
 $("cweek").querySelectorAll("[data-w]").forEach(b=>b.onclick=()=>{CK.w=+b.dataset.w;CK.msg="";drawCheck();$("cweek").querySelector(`[data-w="${CK.w}"]`).focus()});
 $("rub").querySelectorAll("[data-v]").forEach(b=>b.onclick=()=>{CK.v=+b.dataset.v;CK.msg="";drawCheck();$("rub").querySelector(`[data-v="${CK.v}"]`).focus()});
 const rows=S.checks.slice().sort((a,b)=>a.c<b.c?-1:a.c>b.c?1:a.w-b.w);
 $("hist").innerHTML=rows.length?`<table class="hist"><thead><tr><th>${esc(T("code").replace(/\s*\(.*\)/,""))}</th><th>${esc(T("wkN"))}</th><th>${esc(T("lvlL"))}</th><th>${esc(T("tgtL"))}</th></tr></thead><tbody>${rows.map(x=>`<tr><td>${esc(x.c)}</td><td>${x.w}</td><td>${esc(gn[x.s])}</td><td><span class="lv" style="background:${LVC[x.v]}" aria-hidden="true"></span>${esc(T("lvl4")[x.v])}</td></tr>`).join("")}</tbody></table>`:`<p class="note">${esc(T("none"))}</p>`;
 $("cclear").disabled=!rows.length;
}
$("csave").onclick=()=>{
 const c=$("ccode").value.trim().slice(0,12);
 if(!c){CK.msg=T("needCode");drawCheck();$("ccode").focus();return}
 if(CK.v===null){CK.msg=T("lvl4d")[0]?T("lvl4")[0]+" / "+T("lvl4")[3]+"?":"";drawCheck();$("rub").querySelector("button").focus();return}
 const w=WEEKS[CK.w];
 S.checks=S.checks.filter(x=>!(x.c===c&&x.w===w&&x.s===S.stage));
 S.checks.push({c,w,s:S.stage,v:CK.v});save();
 CK={w:CK.w,v:null,msg:T("saved")};$("ccode").value="";drawCheck();
};
$("cclear").onclick=()=>{if(!confirm(T("clearQ")))return;S.checks=[];save();CK.msg=T("cleared");drawCheck()};

/* module links */
function drawNav(){
 const o=C.ORDER,i=o.indexOf(id),q="?lang="+L;
 const all=(T("ML")).concat(T("MN"));
 const lk=(j,lab,arrowL)=>j<0||j>=o.length?"<span></span>":`<a class="btnlink ghost" href="${o[j]}.html${q}">${arrowL?"&#8592; ":""}${esc(lab)} · ${o[j].toUpperCase()}${arrowL?"":" &#8594;"}</a>`;
 $("mnav").innerHTML=lk(i-1,T("prevM"),1)+`<a class="btnlink" href="module0.html${q}#map">${esc(T("navMap"))}</a>`+lk(i+1,T("nextM"),0);
 $("back").href="module0.html"+q+"#map";
 void all;
}

/* language */
function apply(){
 document.documentElement.lang=L;
 const t=title(),wk=C.WEEKS[id];
 document.title=`${id.toUpperCase()}. ${t[0]} · DISHA FLN`;
 $("backT").textContent=T("navMap");$("langL").textContent=T("langLabel");
 $("kick").textContent=`${T("mod")} ${id.toUpperCase()} · ${strand==="L"?T("lit"):T("num")} · ${T("wk")} ${wk[0]}–${wk[1]}`;
 $("h1").textContent=t[0];$("sub").textContent=t[1];
 $("visH").textContent=T("visH");$("why").textContent=U("why");
 $("lesH").textContent=T("lesH");$("lesP").textContent=T("lesP");
 $("chkH").textContent=T("chkH");$("chkP").textContent=T("chkP");
 $("codeL").textContent=T("code");$("codeHelp").textContent=T("codeHelp");$("weekL").textContent=T("week");
 $("csave").textContent=T("save");$("histH").textContent=T("histH");$("cclear").textContent=T("clear");$("privacy").textContent=T("privacy");
 document.querySelectorAll(".listen").forEach(b=>{b.innerHTML=ICON+"<span></span>";b.lastChild.textContent=T("listen")});
 $("toTop").lastChild.textContent=T("top");$("toTop").setAttribute("aria-label",T("top"));
 const partial=!!(C.D[L]&&C.D[L].review);
 $("banner").hidden=!partial;$("banner").textContent=partial?C.PARTIAL:"";
 CK.msg="";drawLesson();drawCheck();drawNav();
}
$("lang").addEventListener("change",e=>{L=e.target.value;try{localStorage.setItem("fln-lang",L)}catch(_){}apply()});

/* back to top: jump straight up and leave the language picker unfocused,
   because on iPhone a picker focused by script inside the app's frame stops opening */
const tt=$("toTop");
addEventListener("scroll",()=>{tt.hidden=scrollY<500},{passive:true});
tt.onclick=()=>{const a=document.activeElement;if(a&&a.blur)a.blur();scrollTo(0,0);$("h1").focus({preventScroll:true})};

try{const s=localStorage.getItem("fln-lang");if(s&&C.D[s])L=s}catch(_){}
try{const q=new URLSearchParams(location.search).get("lang");if(q&&C.D[q])L=q}catch(_){}
if(!(S.stage>=0&&S.stage<4))S.stage=0;
$("lang").value=L;apply();
})();
