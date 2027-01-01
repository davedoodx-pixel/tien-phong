import { p, ul, table } from "../viet.mjs";

export default {
  name: "Cách tính số nút biển số xe", art: [["686.79"], ["999.99"]],
  title: "Cách tính số nút biển số xe, biển mấy nút là đẹp? | Tiên Phong",
  desc: "Cộng các số sau dấu gạch, lấy hàng đơn vị là ra số nút. Xem ví dụ từng bước, mỗi số nút có bao nhiêu biển và 9 nút có thật sự hiếm không.",
  h1: "Cách tính số nút biển số xe",
  lead: "Biển 9 nút là gì, tính thế nào và có hiếm như nhiều người nghĩ không? Chúng tôi đếm thử trên đủ 100.000 dãy số.",
  links: ["bien-so-tam-hoa", "bien-so-tu-quy", "bien-so-loc-phat"],
  body: [
    ["Tính số nút trong ba bước", p(
      "Số nút là cách tính điểm mượn từ trò chơi bài: cộng các con số lại rồi chỉ lấy hàng đơn vị. Với biển số xe, bạn chỉ tính các số đứng sau dấu gạch, bỏ qua mã tỉnh và chữ cái.")
      + ul(
        "<b>Bước 1:</b> lấy năm số cuối của biển. Ví dụ 30K-686.79 thì lấy 6, 8, 6, 7, 9.",
        "<b>Bước 2:</b> cộng lại: 6 + 8 + 6 + 7 + 9 = 36.",
        "<b>Bước 3:</b> lấy hàng đơn vị của tổng: 36 là <b>6 nút</b>.")
      + p("Nếu tổng chẵn chục như 20, 30 hay 40, biển được tính là <b>10 nút</b>. Biển bốn số cũng tính theo cách này. Ngại cộng tay, bạn nhập biển vào công cụ <a href=\"dich-bien-so\">dịch biển số</a> là có ngay kết quả.")],
    ["Ví dụ với các biển hay gặp", table(["Biển", "Tổng", "Số nút"], [
      ["123.45", "15", "5 nút"],
      ["567.89", "35", "5 nút"],
      ["686.79", "36", "6 nút"],
      ["668.88", "36", "6 nút"],
      ["397.99", "37", "7 nút"],
      ["888.88", "40", "10 nút"],
      ["999.99", "45", "5 nút"],
    ]) + p("Nhìn bảng này bạn sẽ thấy một điều thú vị: 999.99 là ngũ quý rất hiếm nhưng chỉ có 5 nút, bằng với 123.45. Số nút và độ đẹp của con số là hai chuyện riêng.")],
    ["Biển 9 nút có hiếm không?", p(
      "Nhiều người nghĩ biển 9 nút, 10 nút ít gặp hơn. Chúng tôi đếm trên toàn bộ 100.000 dãy từ 000.00 đến 999.99 và ra kết quả: <b>mỗi số nút từ 1 đến 10 đều có đúng 10.000 dãy</b>, tức là 10%.",
      "Lý do khá đơn giản. Với bốn số đầu bất kỳ, số cuối chạy từ 0 đến 9 sẽ cho đủ mười số nút khác nhau, mỗi loại một lần. Vì vậy không có số nút nào hiếm hơn số nút nào.",
      "Nói cách khác, cứ mười biển bốc ngẫu nhiên thì trung bình có một biển 9 nút. Nếu chỉ vì 9 nút mà phải trả thêm nhiều tiền, bạn nên cân nhắc.")],
    ["Khi nào số nút đáng quan tâm?", p(
      "Số nút có ý nghĩa nhất khi đi cùng một dạng số đẹp. Lúc đó lựa chọn mới thật sự ít:")
      + table(["Dạng biển", "Tất cả", "Trong đó 9 nút"], [
        ["Ngũ quý", "10", "0"],
        ["Tứ quý", "180", "20"],
        ["Tam hoa", "2.610", "260"],
      ])
      + p("Không có biển ngũ quý nào được 9 nút, vì năm số giống nhau cộng lại luôn chia hết cho 5. Còn nếu bạn tìm tứ quý 9 nút, cả dãy chỉ có 20 biển, như 111.15, 177.77 hay 399.99. Cách nhận biết từng dạng có trong bài <a href=\"cac-dang-bien-so-dep\">các dạng biển số đẹp</a>.")],
    ["Số nút cao và số nút thấp", p(
      "Theo quan niệm dân gian, 8, 9 và 10 nút được xem là cao điểm nên nhiều người thích. Ngược lại, 1 hay 2 nút thường bị xem là thấp. Đây là thói quen từ cách chơi bài, không phải quy định hay căn cứ nào về biển số.",
      "Có người lại chọn theo cách khác: 6 nút vì 6 gần âm với “lộc”, 8 nút vì gần với “phát”, hoặc lấy số nút trùng ngày sinh. Không có đáp án chung, miễn là bạn thấy vui khi nhìn biển của mình.")],
    ["Nên xếp số nút ở đâu khi chọn biển?", p(
      "Khi đi ngoài đường, người khác nhìn thấy con số chứ không ngồi cộng nút. Vì vậy chúng tôi gợi ý bạn chọn theo thứ tự sau:")
      + ul(
        "Dễ đọc, dễ nhớ, hợp với sở thích của bạn.",
        "Hợp ngân sách, so với các biển cùng dạng và cùng tỉnh.",
        "Sau cùng mới đến số nút, dùng để chọn giữa hai biển bạn thích ngang nhau.")
      + p("Bạn có thể xem thêm <a href=\"bien-so-hop-menh\">biển số hợp mệnh</a> theo năm sinh, rồi đối chiếu với số nút nếu cả hai điều đó đều quan trọng với bạn.")],
  ],
};
