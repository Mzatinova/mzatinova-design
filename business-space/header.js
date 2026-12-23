(function(){
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const set=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const icon=d=>'<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+d+'</svg>';

const css=document.createElement("style");
css.textContent=`
.tools{margin-left:auto;display:flex;align-items:center;gap:14px;font-weight:500;white-space:nowrap}
.tools button{background:none;border:0;padding:0;font:inherit;color:inherit;cursor:pointer}
.tools .pill{display:flex;align-items:center;gap:14px;border:1px solid var(--line);border-radius:99px;padding:8px 14px}
.sw{width:42px;height:22px;border-radius:99px;background:#c9c9c9;position:relative;display:inline-block}
.sw::after{content:"";position:absolute;width:16px;height:16px;border-radius:50%;background:#666;top:3px;left:3px;transition:left .2s}
[aria-checked="true"] .sw{background:var(--gold)}[aria-checked="true"] .sw::after{left:23px;background:#17211c}
.tools .ico{display:grid;place-items:center;width:32px;height:32px}
.dot{width:10px;height:10px;border-radius:50%;background:#f66}
.acct{position:relative}
.acct summary{list-style:none;cursor:pointer}.acct summary::-webkit-details-marker{display:none}
.wm{display:grid;place-items:center;width:44px;height:44px;border-radius:50%;background:#0f3d2e;color:#e3b04b;font-weight:600}
.menu{position:absolute;right:0;top:54px;width:min(300px,calc(100vw - 32px));background:#fff;border:1px solid var(--line);border-radius:18px;box-shadow:0 16px 40px #0003}
.menu>*{display:flex;align-items:center;gap:12px;padding:16px 20px;border-top:1px solid var(--line)}
.menu>:first-child{border:0}
.tools .menu button.tm{width:100%;justify-content:space-between;border-top:1px solid var(--line);padding:16px 20px}
.menu small{display:block;color:var(--mut)}
.menu .gear{margin-left:auto}
.menu .out{color:#d40000;font-weight:600}
html.dark{--cream:#0f1a15;--line:#2c463b;--ink:#e8e1cf;--mut:#a9b8ae;color-scheme:dark}
html.dark .box,html.dark .menu,html.dark .ib,html.dark header input,html.dark .kr input,html.dark .kr select,html.dark .kr textarea,html.dark .f input,html.dark .f select{background:#16261f;color:#e8e1cf}
html.dark h1,html.dark h2,html.dark .ib{color:#e3b04b}
html.dark .side .logo,html.dark .stats{color:#faf5ea}
html.dark .side a.on{color:#17211c}
html.dark .btn{background:#e3b04b;color:#17211c}
html.dark .btn.line{background:none;color:#e8e1cf}
html.dark .menu .out{color:#ff7b72}
@media(max-width:900px){.tools{gap:8px}.tools .wide{display:none}}
@media(max-width:600px){header input[type=search]{visibility:hidden;width:0;padding:0;border:0}}
`;
document.head.append(css);

const old=document.querySelector("header .user");
if(!old)return;
const test='<span>Test Mode</span><span class="sw"></span>';
const box=document.createElement("div");
box.className="tools";
box.innerHTML=
 '<a class="wide" href="dashboard.html">Start guide</a>'+
 '<button type="button" class="pill wide tm" role="switch">'+test+'</button>'+
 '<a class="wide" href="index.html#developers">Docs</a>'+
 '<button type="button" class="ico" aria-label="Notifications" title="No new notifications">'+icon('<path d="M6 9a6 6 0 0 1 12 0c0 6 2 7 2 8H4c0-1 2-2 2-8M10 21h4"/>')+'</button>'+
 '<button type="button" class="ico" id="theme" aria-label="Light or dark">'+icon('<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>')+'</button>'+
 '<span class="dot" title="Status"></span>'+
 '<details class="acct"><summary class="wm" aria-label="Account">WM</summary><div class="menu">'+
 '<div><span class="wm">WM</span><span><b>Wadi Mkweza</b><small>ID: 0000000</small></span><a class="gear" href="settings.html" aria-label="Settings">'+icon('<circle cx="12" cy="12" r="3"/><path d="M8 3h8l5 9-5 9H8l-5-9z"/>')+'</a></div>'+
 '<a href="profile.html">My profile</a>'+
 '<button type="button" class="tm" role="switch">'+test+'</button>'+
 '<a class="out" href="index.html">'+icon('<path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4M10 12h10M16 8l4 4-4 4"/>')+'Sign out</a>'+
 '</div></details>';
old.replaceWith(box);

const tms=box.querySelectorAll(".tm");
const showTest=on=>tms.forEach(b=>b.setAttribute("aria-checked",on));
showTest(get("testMode")==="1");
tms.forEach(b=>b.onclick=()=>{const on=b.getAttribute("aria-checked")!=="true";set("testMode",on?"1":"0");showTest(on)});

const root=document.documentElement;
root.classList.toggle("dark",get("theme")==="dark");
box.querySelector("#theme").onclick=()=>set("theme",root.classList.toggle("dark")?"dark":"light");

const acct=box.querySelector(".acct");
document.addEventListener("click",e=>{if(!acct.contains(e.target))acct.open=false});
document.addEventListener("keydown",e=>{if(e.key==="Escape")acct.open=false});
})();
