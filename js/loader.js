/* Đọc ảnh/dịch vụ từ content/data.json và chữ/liên hệ/bài viết từ content/site.json (cả hai do trang /admin ghi ra), rồi mới chạy giao diện. */
(function(){
 function load(src){var s=document.createElement("script");s.src=src;s.async=false;document.body.appendChild(s)}
 function boot(){load("js/main.js");load("js/booking.js")}
 function getJSON(u){return fetch(u,{cache:"no-store"}).then(function(r){if(!r.ok)throw 0;return r.json()}).catch(function(){return null})}
 function merge(b,o){
  Object.keys(o).forEach(function(k){
   var v=o[k];if(v===undefined||v===null)return;
   if(Array.isArray(v)){if(v.length)b[k]=v}
   else if(typeof v==="object"){if(!b[k]||typeof b[k]!=="object")b[k]={};merge(b[k],v)}
   else b[k]=v})}
 function applyData(d){
  if(!d)return;
  ["hero","hero2","about"].forEach(function(k){if(d[k])IMAGES[k].src=d[k]});
  if(d.services&&d.services.length)SERVICES=d.services.map(function(v){return{name:v.name,desc:v.desc||"",price:v.price||"",img:{src:v.image||"",alt:v.name}}});
  var g=(d.gallery||[]).filter(function(x){return x.image});
  if(g.length)GALLERY=g.map(function(x){return{type:x.type||"Khác",ratio:x.ratio||"tall",src:x.image,alt:x.alt||x.type||"Mẫu mi"}});
  if(d.reviews&&d.reviews.length)REVIEWS=d.reviews;
 }
 Promise.all([getJSON("content/data.json"),getJSON("content/site.json")]).then(function(r){
  try{applyData(r[0]);if(r[1])merge(SITE,r[1])}catch(e){}
  boot();
 });
})();
