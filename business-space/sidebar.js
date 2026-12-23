(function(){
  const side=document.getElementById("side");
  if(!side)return;
  const logo=side.querySelector(".logo").outerHTML;
  const here=location.pathname.split("/").pop()||"dashboard.html";
  const link=(url,name,sub)=>'<a href="'+url+'"'+(here===url?' class="on"':'')+(sub?' style="padding-left:28px"':'')+'>'+name+'</a>';
  function draw(){
    let dev=false;
    try{dev=localStorage.getItem("subscribed")==="1"}catch(e){}
    side.innerHTML=logo+
      link("dashboard.html","Dashboard")+
      link("my-services.html","Services")+
      link("platforms.html","Platforms")+
      link("ai-studio.html","AI Studio")+
      (dev?'<small>Developer</small>'+link("api-keys.html","API keys",true)+link("webhooks.html","Webhooks",true)+link("logs.html","Logs",true)+link("docs.html","Docs",true):'')+
      link("billing.html","Billing")+
      link("teams.html","Team")+
      link("support.html","Support");
  }
  draw();
  if(here==="my-services.html")document.querySelectorAll("main .row a.btn").forEach(b=>b.addEventListener("click",e=>{
    e.preventDefault();
    b.textContent="Subscribed";
    try{localStorage.setItem("subscribed","1")}catch(err){}
    draw();
  }));
})();