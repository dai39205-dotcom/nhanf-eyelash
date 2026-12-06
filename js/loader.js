/* Đọc nội dung từ content/data.json (do trang /admin ghi ra), rồi mới chạy giao diện. */
(function(){
 function load(src){var s=document.createElement("script");s.src=src;s.async=false;document.body.appendChild(s)}
 function boot(){load("js/main.js");load("js/booking.js")}
 function apply(d){
  ["hero","hero2","about"].forEach(function(k){if(d[k])IMAGES[k].src=d[k]});
  if(d.services&&d.services.length)SERVICES=d.services.map(function(v){return{name:v.name,desc:v.desc||"",price:v.price||"",img:{src:v.image||"",alt:v.name}}});
  var g=(d.gallery||[]).filter(function(x){return x.image});
  if(g.length)GALLERY=g.map(function(x){return{type:x.type||"Khác",ratio:x.ratio||"tall",src:x.image,alt:x.alt||x.type||"Mẫu mi"}});
  if(d.reviews&&d.reviews.length)REVIEWS=d.reviews;
 }
 fetch("content/data.json",{cache:"no-store"}).then(function(r){return r.json()}).then(apply).catch(function(){}).then(boot);
})();
