/* booking */
(function(){
 var s=$("fs");SERVICES.forEach(function(v){var o=el("option","",v.name);o.value=v.name;s.appendChild(o)});
 var o=el("option","","Chưa chọn, cần tư vấn");o.value="Cần tư vấn";s.appendChild(o);
 var d=new Date(),m=("0"+(d.getMonth()+1)).slice(-2),dd=("0"+d.getDate()).slice(-2);$("fd").min=d.getFullYear()+"-"+m+"-"+dd;
 $("go").onclick=function(){
  var n=$("fn").value.trim(),p=$("fp").value.trim();
  if(!n||!/^[0-9 .+]{9,13}$/.test(p)){$("err").textContent="Vui lòng nhập họ tên và số điện thoại hợp lệ.";return}
  $("err").textContent="";
  var dv=$("fd").value?$("fd").value.split("-").reverse().join("/"):"Chưa chọn";
  var txt="Đặt lịch NHANF eyelash\nHọ tên: "+n+"\nSĐT: "+p+"\nDịch vụ: "+s.value+"\nNgày: "+dv+"\nGiờ: "+($("ft").value||"Chưa chọn")+"\nGhi chú: "+($("fnote").value.trim()||"Không");
  $("msg").value=txt;$("out").style.display="block";$("copied").textContent="";
  $("sms").href="sms:0328790702?&body="+encodeURIComponent(txt);
  $("out").scrollIntoView({block:"nearest"});
 };
 $("copy").onclick=function(){
  var t=$("msg");t.select();
  var ok=function(){$("copied").textContent="Đã sao chép. Dán vào tin nhắn Facebook hoặc SMS để gửi cho tiệm."};
  var no=function(){try{document.execCommand("copy");ok()}catch(e){$("copied").textContent="Hãy chọn và sao chép nội dung ở khung trên."}};
  if(navigator.clipboard){navigator.clipboard.writeText(t.value).then(ok,no)}else no();
 };
})();
