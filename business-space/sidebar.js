(function(){
  const side=document.getElementById("side");
  if(!side)return;
  const here=location.pathname.split("/").pop()||"dashboard.html";
  const link=(url,name,sub)=>'<a href="'+url+'"'+(here===url?' class="on"':'')+(sub?' style="padding-left:28px"':'')+'>'+name+'</a>';
  side.innerHTML=side.querySelector(".logo").outerHTML+
    link("dashboard.html","Dashboard")+
    link("my-services.html","Developer services")+
    link("api-keys.html","API keys",true)+
    link("platforms.html","My platforms")+
    link("projects.html","Projects and requests")+
    link("billing.html","Billing")+
    link("teams.html","Team")+
    link("support.html","Support");
})();