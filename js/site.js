/* Nội dung chữ mặc định. Khi có content/site.json (do trang /admin ghi ra) thì giá trị trong đó sẽ thay thế. */
var SITE={
 meta:{title:"NHANF eyelash – Nối mi đẹp, nối mi tự nhiên",description:"NHANF eyelash: nối mi đẹp, nối mi tự nhiên, Classic, Volume, thiết kế theo dáng mắt. Tư vấn chăm sóc mi và đặt lịch nhanh qua điện thoại hoặc Facebook."},
 contact:{phone:"0328 790 702",facebook:"https://web.facebook.com/nhan.ha.thi.2024",map:"https://maps.app.goo.gl/x6sScMXGcAuGeXjv7",zalo:"",address:"",hours:""},
 hero:{eyebrow:"NHANF EYELASH",title:"Beauty in every detail",quote:"Đánh thức vẻ đẹp tự nhiên từ ánh nhìn.",sub:"Mỗi ánh nhìn đều có nét cuốn hút riêng. NHANF chăm chút từng sợi mi để tôn lên vẻ đẹp tự nhiên và phong cách của bạn.",btn1:"Khám phá dịch vụ",btn2:"Đặt lịch ngay",tag:"Lash studio · Beauty editorial"},
 about:{eyebrow:"THE ART OF BEAUTY",title:"Vẻ đẹp bắt đầu từ những điều tinh tế nhất.",p1:"NHANF eyelash là nơi nối mi và chăm sóc mi, theo đuổi vẻ đẹp nhẹ nhàng, thanh lịch và đúng với gương mặt của từng người.",p2:"Mỗi bộ mi được làm tỉ mỉ từng sợi, cân nhắc dáng mắt, phong cách cá nhân và mong muốn của bạn. Bạn được tư vấn rõ ràng trước khi bắt đầu, để chọn kiểu mi thật sự hợp."},
 services:{eyebrow:"SIGNATURE SERVICES",title:"Dịch vụ nối mi",lead:"Chưa biết chọn kiểu nào, hãy nhắn hoặc gọi để được tư vấn theo dáng mắt."},
 why:{eyebrow:"WHY CHOOSE NHANF",title:"Vì sao chọn NHANF",items:[
  {title:"Hợp với dáng mắt",text:"Tư vấn kiểu mi phù hợp với từng dáng mắt."},
  {title:"Tỉ mỉ từng chi tiết",text:"Làm chậm và kỹ để hàng mi đều, gọn và thoải mái."},
  {title:"Tự nhiên, thanh lịch",text:"Ưu tiên vẻ đẹp nhẹ nhàng, nhìn vào là thấy mắt sáng hơn."}]},
 gallery:{eyebrow:"THE GALLERY",title:"Thư viện mẫu mi",lead:"Bấm vào ảnh để xem lớn."},
 care:{eyebrow:"THE LASH CARE JOURNAL",title:"Bí quyết để hàng mi luôn đẹp và khỏe",note:"Thông tin mang tính tham khảo chung. Mỗi người có cơ địa khác nhau, hãy hỏi thợ nối mi và đi khám nếu mắt có dấu hiệu bất thường.",groups:[]},
 reviews:{title:"Khách hàng nói gì"},
 book:{eyebrow:"BOOK AN APPOINTMENT",title:"Đặt lịch làm mi",lead:"Điền thông tin, bấm gửi yêu cầu rồi gửi nội dung cho tiệm qua tin nhắn hoặc Facebook. Lịch chỉ được xác nhận sau khi NHANF eyelash phản hồi.",call:"Hoặc gọi trực tiếp:"},
 footer:{tagline:"Beauty in every detail.",copy:"© NHANF eyelash"}
};
/* Bài chăm sóc mi mặc định, lấy từ care.js */
SITE.care.groups=JOURNAL.map(function(g){return{title:g.h,articles:CARE[g.k].map(function(r,i){return{title:r[0],text:r[1],image:"",featured:g.pick.indexOf(i)>-1}})}});
