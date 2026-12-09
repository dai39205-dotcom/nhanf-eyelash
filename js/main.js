function $(i){return document.getElementById(i)}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function pic(o,cls){
 var w=el("div","pic "+(cls||""));o=o||{};
 if(o.src){var i=el("img");i.src=o.src;i.alt=o.alt||"";i.loading="lazy";w.appendChild(i)}
 else{var p=el("div","ph t"+(o.tone||1));p.appendChild(el("span","","Ảnh minh họa"));p.setAttribute("role","img");p.setAttribute("aria-label",(o.alt||"Ảnh")+" (ảnh minh họa)");w.appendChild(p)}
 return w}
function brief(s){return s.length>96?s.slice(0,s.lastIndexOf(" ",96))+"…":s}
function openDlg(node){var b=$("dlgbody");b.textContent="";b.appendChild(node);$("dlg").showModal()}

/* ===== chữ, liên hệ, tiêu đề lấy từ SITE ===== */
function sget(p){return p.split(".").reduce(function(o,k){return o==null?o:o[k]},SITE)}
var PH=(SITE.contact.phone||"").replace(/\D/g,"");
function zaloUrl(z){z=(z||"").trim();return !z?"":(/^https?:/i.test(z)?z:"https://zalo.me/"+z.replace(/\D/g,""))}
[].forEach.call(document.querySelectorAll("[data-t]"),function(e){var v=sget(e.getAttribute("data-t"));if(v==null)return;e.textContent=v;e.hidden=!v});
[].forEach.call(document.querySelectorAll("[data-link]"),function(a){
 var t=a.getAttribute("data-link"),h="";
 if(t==="tel")h=PH?"tel:"+PH:"";else if(t==="fb")h=SITE.contact.facebook;else if(t==="map")h=SITE.contact.map;else if(t==="zalo")h=zaloUrl(SITE.contact.zalo);
 if(h){a.href=h;a.hidden=false}else a.hidden=true});
document.title=SITE.meta.title;
(function(){var d=document.querySelector('meta[name="description"]');if(d)d.setAttribute("content",SITE.meta.description);
 var s=document.querySelector('script[type="application/ld+json"]');
 if(s)s.textContent=JSON.stringify({"@context":"https://schema.org","@type":"BeautySalon","name":"NHANF eyelash","telephone":PH,"sameAs":[SITE.contact.facebook].filter(Boolean),"hasMap":SITE.contact.map})})();
/* vì sao chọn */
(function(){
 var icons=['<circle cx="24" cy="24" r="16"/><path d="M24 12v24M12 24h24"/>','<path d="M24 8l4 12 12 4-12 4-4 12-4-12-12-4 12-4z"/>','<path d="M10 38C10 20 22 10 38 10c0 16-10 28-28 28zM10 38l16-16"/>'];
 SITE.why.items.forEach(function(it,i){var d=el("div","rv");d.innerHTML='<svg viewBox="0 0 48 48" aria-hidden="true">'+icons[i%3]+'</svg>';
  d.appendChild(el("h3","",it.title));d.appendChild(el("p","",it.text||""));$("why").appendChild(d)})})();

/* menu */
$("burger").onclick=function(){var o=document.body.classList.toggle("menu");this.setAttribute("aria-expanded",o)};
[].forEach.call(document.querySelectorAll("#nav a"),function(a){a.onclick=function(){document.body.classList.remove("menu");$("burger").setAttribute("aria-expanded","false")}});
$("dlgx").onclick=function(){$("dlg").close()};
$("dlg").addEventListener("click",function(e){if(e.target===this)this.close()});

/* hero + about */
$("h1").appendChild(pic(IMAGES.hero,"r45"));$("h2").appendChild(pic(IMAGES.hero2,"r11"));$("ab").appendChild(pic(IMAGES.about,"r45"));

/* services */
SERVICES.forEach(function(v,i){
 var c=el("article","svc rv");c.appendChild(pic(v.img&&{src:v.img.src,alt:v.img.alt,tone:i%3+1},"r45"));
 c.appendChild(el("span","num",("0"+(i+1)).slice(-2)));c.appendChild(el("h3","",v.name));c.appendChild(el("p","",v.desc));
 c.appendChild(el("small","",v.price||"Liên hệ tư vấn"));
 var b=el("button","lnk","Đặt lịch dịch vụ này");b.type="button";
 b.onclick=function(){$("fs").value=v.name;$("dat-lich").scrollIntoView({behavior:"smooth"})};c.appendChild(b);
 $("services").appendChild(c)});

/* gallery */
var cur="Tất cả";
function drawGallery(){
 var g=$("gallery");g.textContent="";
 GALLERY.filter(function(x){return cur==="Tất cả"||x.type===cur}).forEach(function(x,i){
  var f=el(x.src?"button":"div","gi "+x.ratio);f.appendChild(pic({src:x.src,alt:x.alt,tone:i%4+1}));
  f.appendChild(el("span","tag",x.type));
  if(x.src){f.setAttribute("aria-label","Xem ảnh lớn: "+x.alt);f.onclick=function(){var im=el("img","big");im.src=x.src;im.alt=x.alt;openDlg(im)}}
  g.appendChild(f)});
}
(function(){
 var types=["Tất cả"];GALLERY.forEach(function(x){if(types.indexOf(x.type)<0)types.push(x.type)});
 types.forEach(function(t){var b=el("button","chip",t);b.type="button";b.setAttribute("aria-pressed",t===cur);
  b.onclick=function(){cur=t;[].forEach.call($("chips").children,function(c){c.setAttribute("aria-pressed",c===b)});drawGallery()};$("chips").appendChild(b)});
 drawGallery();
})();

/* journal */
function readArticle(r){
 var n=el("div","art");n.appendChild(el("h3","",r.title));
 if(r.image){var im=el("img","big");im.src=r.image;im.alt=r.title;n.appendChild(im)}
 (r.text||"").split(/\n+/).forEach(function(p){if(p.trim())n.appendChild(el("p","",p.trim()))});
 n.appendChild(el("p","note",SITE.care.note));openDlg(n)}
SITE.care.groups.forEach(function(g){
 var box=el("div","jgroup rv");box.appendChild(el("h3","",g.title));
 var row=el("div","jrow"),rest=el("div","more");
 (g.articles||[]).forEach(function(r,idx){
  if(r.featured){
   var a=el("article","jc");a.appendChild(pic({src:r.image||"",alt:r.title,tone:(idx%3)+1},"r43"));
   a.appendChild(el("h4","",r.title));a.appendChild(el("p","",brief(r.text||"")));
   var b=el("button","lnk","Đọc thêm");b.type="button";b.onclick=function(){readArticle(r)};
   a.appendChild(b);row.appendChild(a)}
  else{var d=document.createElement("details");d.appendChild(el("summary","",r.title));
   if(r.image){var im=el("img","big");im.src=r.image;im.alt=r.title;im.loading="lazy";d.appendChild(im)}
   d.appendChild(el("p","",r.text||""));rest.appendChild(d)}});
 if(row.children.length)box.appendChild(row);
 if(rest.children.length){box.appendChild(el("p","morehd","Thêm câu hỏi thường gặp"));box.appendChild(rest)}
 $("journal").appendChild(box)});

/* reviews: chỉ hiện khi có dữ liệu thật */
if(REVIEWS.length){$("reviews").hidden=false;REVIEWS.forEach(function(r){var c=el("blockquote","rv");c.appendChild(el("p","",r.text));c.appendChild(el("footer","",r.name));$("revlist").appendChild(c)})}

/* fade-in khi cuộn */
(function(){
 var els=document.querySelectorAll(".rv");
 if(!("IntersectionObserver" in window)||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
 document.documentElement.classList.add("js");
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}})},{threshold:.12});
 els.forEach(function(e){io.observe(e)});
})();
