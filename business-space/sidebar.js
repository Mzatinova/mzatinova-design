(function(){
  const side=document.getElementById("side");
  if(!side)return;
  const logo=side.querySelector(".logo").outerHTML;
  const here=location.pathname.split("/").pop()||"dashboard.html";
  const link=(url,name,sub)=>'<a href="'+url+'"'+(here===url?' class="on"':'')+(sub?' style="padding-left:28px"':'')+'>'+name+'</a>';
  let subs=[];
  try{subs=JSON.parse(localStorage.getItem("subs"))||[]}catch(e){}
  function draw(){
    side.innerHTML=logo+
      link("dashboard.html","Dashboard")+
      link("my-services.html","Services")+
      link("platforms.html","Platforms")+
      link("ai-studio.html","AI Studio")+
      (subs.length?'<small>Developer</small>'+link("api-keys.html","API keys",true)+link("webhooks.html","Webhooks",true)+link("logs.html","Logs",true)+link("docs.html","Docs",true):'')+
      link("billing.html","Billing")+
      link("teams.html","Team")+
      link("support.html","Support");
  }
  draw();
  if(here!=="my-services.html")return;
  document.querySelectorAll("main .row a.btn").forEach(b=>{
    const name=b.parentElement.querySelector("div").firstChild.textContent.trim();
    const label=()=>b.textContent=subs.includes(name)?"Unsubscribe":"Subscribe";
    label();
    b.addEventListener("click",e=>{
      e.preventDefault();
      subs=subs.includes(name)?subs.filter(n=>n!==name):subs.concat(name);
      try{localStorage.setItem("subs",JSON.stringify(subs))}catch(err){}
      label();
      draw();
    });
  });
})();