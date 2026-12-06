function $(i){return document.getElementById(i)}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function pic(o,cls){
 var w=el("div","pic "+(cls||""));o=o||{};
 if(o.src){var i=el("img");i.src=o.src;i.alt=o.alt||"";i.loading="lazy";w.appendChild(i)}
 else{var p=el("div","ph t"+(o.tone||1));p.appendChild(el("span","","Ảnh minh họa"));p.setAttribute("role","img");p.setAttribute("aria-label",(o.alt||"Ảnh")+" (ảnh minh họa)");w.appendChild(p)}
 return w}
function brief(s){return s.length>96?s.slice(0,s.lastIndexOf(" ",96))+"…":s}
function openDlg(node){var b=$("dlgbody");b.textContent="";b.appendChild(node);$("dlg").showModal()}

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
JOURNAL.forEach(function(g,gi){
 var box=el("div","jgroup rv");box.appendChild(el("h3","",g.h));
 var row=el("div","jrow"),rest=el("div","more");
 CARE[g.k].forEach(function(r,idx){
  if(g.pick.indexOf(idx)>-1){
   var a=el("article","jc");a.appendChild(pic({src:"",alt:r[0],tone:(idx%3)+1},"r43"));
   a.appendChild(el("h4","",r[0]));a.appendChild(el("p","",brief(r[1])));
   var b=el("button","lnk","Đọc thêm");b.type="button";
   b.onclick=function(){var n=el("div","art");n.appendChild(el("h3","",r[0]));n.appendChild(el("p","",r[1]));n.appendChild(el("p","note","Thông tin mang tính tham khảo chung. Mỗi người có cơ địa khác nhau, hãy hỏi thợ nối mi và đi khám nếu mắt có dấu hiệu bất thường."));openDlg(n)};
   a.appendChild(b);row.appendChild(a)}
  else{var d=document.createElement("details");d.appendChild(el("summary","",r[0]));d.appendChild(el("p","",r[1]));rest.appendChild(d)}});
 box.appendChild(row);
 if(rest.children.length){var t=el("p","morehd","Thêm câu hỏi thường gặp");box.appendChild(t);box.appendChild(rest)}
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
