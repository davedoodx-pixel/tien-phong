// Thông tin công ty hiện ở trang Giới thiệu, chân trang và dữ liệu cho Google.
// Dòng nào để trống "" thì website không hiện dòng đó. Chỉ điền thông tin thật, rồi chạy: node tools/build-pages.mjs && node tools/build-plates.mjs
export const COMPANY = {
  name: "Công ty Cổ phần Biển Số Đẹp Tiên Phong",      // tên đầy đủ trên giấy phép, ví dụ "Công ty Cổ phần …"
  address: "Biệt thự Tiên Phong, TDP Bình Minh, phường Lục Nam, thành phố Bắc Ninh",   // địa chỉ văn phòng
  map: "https://maps.app.goo.gl/YcXypuFgcmzHMMor6",       // link Google Maps của văn phòng
  taxCode: "2401002537",   // mã số thuế
  hours: "8:00 – 18:00 hằng ngày. Trước khi đến văn phòng, bạn gọi để hẹn giờ",     // giờ làm việc, ví dụ "8:00 – 18:00, cả thứ Bảy và Chủ nhật"
  email: "biensodeptienphong@gmail.com",
  facebook: "",  // link đầy đủ https://…
  tiktok: "https://www.tiktok.com/@biensodeptienphong",    // link đầy đủ https://…
  refund: "Bạn nhận lại đủ tiền cọc nếu Tiên Phong không giao được biển, thông tin biển khác với lúc báo bán, hoặc hồ sơ không sang tên được do phía chúng tôi. Bạn đổi ý không mua thì xử lý theo giấy đặt cọc hai bên đã ký.",    // cam kết hoàn cọc, viết đúng như đang áp dụng, ví dụ "Hoàn 100% tiền cọc nếu …"
};
