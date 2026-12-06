/* ===== NỘI DUNG DỄ SỬA =====
   src để trống = hiện khung "Ảnh minh họa". Điền src:"images/ten-anh.jpg" để dùng ảnh thật.
   Giá: thêm price:"..." vào dịch vụ (chưa có giá thì hiện "Liên hệ tư vấn"). */
var IMAGES={
  hero:{src:"",alt:"Cận cảnh mắt với hàng mi nối tự nhiên",tone:1},
  hero2:{src:"",alt:"Chi tiết nối mi",tone:3},
  about:{src:"",alt:"Không gian và tay nghề nối mi tại NHANF",tone:2}
};
var SERVICES=[
 {name:"Nối mi Classic",desc:"Một sợi mi giả trên một sợi mi thật, hàng mi gọn, đều và thanh lịch.",img:{src:"",alt:"Nối mi Classic"}},
 {name:"Nối mi Volume",desc:"Chùm mi mảnh trên mỗi sợi mi thật, hàng mi dày và mềm hơn.",img:{src:"",alt:"Nối mi Volume"}},
 {name:"Nối mi thiên thần",desc:"Kiểu mi nhẹ, cong mềm, cho ánh nhìn dịu và trong.",img:{src:"",alt:"Nối mi thiên thần"}},
 {name:"Nối mi thiết kế",desc:"Độ dài và độ cong được chọn riêng cho từng dáng mắt.",img:{src:"",alt:"Nối mi thiết kế"}},
 {name:"Nối mi tự nhiên",desc:"Nhẹ, gần với mi thật, hợp người mới bắt đầu.",img:{src:"",alt:"Nối mi tự nhiên"}},
 {name:"Tháo mi và vệ sinh mi",desc:"Tháo mi nhẹ nhàng và làm sạch mi thật.",img:{src:"",alt:"Tháo mi và vệ sinh mi"}}
];
/* ratio: "tall" (dọc) hoặc "sq" (vuông). type phải trùng tên nhóm lọc. */
var GALLERY=[
 {type:"Classic",ratio:"tall",src:"",alt:"Mẫu mi Classic"},
 {type:"Volume",ratio:"sq",src:"",alt:"Mẫu mi Volume"},
 {type:"Thiên thần",ratio:"tall",src:"",alt:"Mẫu mi thiên thần"},
 {type:"Thiết kế",ratio:"sq",src:"",alt:"Mẫu mi thiết kế"},
 {type:"Volume",ratio:"tall",src:"",alt:"Mẫu mi Volume"},
 {type:"Classic",ratio:"sq",src:"",alt:"Mẫu mi Classic"},
 {type:"Thiết kế",ratio:"tall",src:"",alt:"Mẫu mi thiết kế"},
 {type:"Thiên thần",ratio:"sq",src:"",alt:"Mẫu mi thiên thần"}
];
/* Chỉ thêm đánh giá THẬT: {name:"Tên khách",text:"Nội dung"} */
var REVIEWS=[];
/* Bài viết nổi bật: [tên nhóm trong CARE, số thứ tự câu] */
var JOURNAL=[
 {k:"Người mới nối mi",h:"First time lashes",pick:[5,1,2,3]},
 {k:"Sau khi nối mi",h:"Aftercare guide",pick:[1,2,0,4,6]}
];
