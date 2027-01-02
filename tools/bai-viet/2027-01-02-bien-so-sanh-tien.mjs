import { p, ul, ol, table } from "../viet.mjs";

export default {
  name: "Biển số sảnh tiến", art: [["123.45"], ["567.89"]],
  title: "Biển số sảnh tiến là gì, có bao nhiêu biển? | Tiên Phong",
  desc: "Sảnh tiến năm số chỉ có sáu biển. Xem đủ danh sách, số lượng sảnh ba số, bốn số theo từng vị trí và cách tìm biển tiến vừa ý trong kho.",
  h1: "Biển số sảnh tiến: có bao nhiêu biển và tìm thế nào?",
  lead: "Sảnh năm số hiếm hơn cả ngũ quý. Nhưng nếu chỉ cần ba hoặc bốn số tiến liền nhau, bạn có nhiều lựa chọn hơn hẳn. Chúng tôi đếm từng loại trong bài này.",
  links: ["bien-so-o-to-dep", "bien-so-xe-may-dep", "bien-so-tu-quy"],
  body: [
    ["Sảnh tiến là gì?", p(
      "Sảnh tiến là dãy số tăng dần, số sau hơn số trước đúng một đơn vị. Đủ cả năm số thì chỉ có <b>sáu biển</b>, vì số bắt đầu không thể lớn hơn 5.")
      + table(["Biển", "Số đứng giữa", "Tổng", "Số nút"], [
        ["012.34", "2", "10", "10 nút"],
        ["123.45", "3", "15", "5 nút"],
        ["234.56", "4", "20", "10 nút"],
        ["345.67", "5", "25", "5 nút"],
        ["456.78", "6", "30", "10 nút"],
        ["567.89", "7", "35", "5 nút"],
      ])
      + p("Bảng này có một điểm vui: tổng luôn bằng năm lần số đứng giữa. Vì vậy sảnh năm số chỉ có thể là 5 nút hoặc 10 nút, không bao giờ được 9 nút. Cách cộng có trong bài <a href=\"cach-tinh-so-nut-bien-so-xe\">cách tính số nút biển số xe</a>.")],
    ["Sảnh ba số, bốn số, năm số: số lượng thật", p(
      "Chúng tôi cho máy đếm đủ 100.000 dãy từ 000.00 đến 999.99, mỗi biển chỉ tính theo đoạn tiến dài nhất của nó:")
      + table(["Đoạn tiến dài nhất", "Ví dụ", "Số dãy", "Tính ra"], [
        ["Năm số", "456.78", "6", "Khoảng 16.700 dãy có 1"],
        ["Bốn số", "867.89", "128", "Khoảng 780 dãy có 1"],
        ["Ba số", "924.56", "2.126", "Khoảng 47 dãy có 1"],
      ])
      + p("Cộng lại có 2.260 dãy chứa từ ba số tiến trở lên, tức khoảng 2,3%. Nói cách khác, biển có ba số tiến không hiếm. Cái hiếm là sảnh bốn số và năm số.")],
    ["Đoạn tiến nằm ở đâu thì đẹp?", p(
      "Cùng là ba số tiến, vị trí khác nhau cho cảm giác khác nhau. Biển năm số được viết thành hai phần, ba số rồi hai số, nên dấu chấm có thể cắt đôi đoạn tiến.")
      + table(["Vị trí", "Sảnh ba số", "Sảnh bốn số", "Nhìn trên biển"], [
        ["Ở đầu", "730, như 678.32", "64, như 567.82", "Ba số đầu liền một khối, rất dễ thấy"],
        ["Ở giữa", "666, như 945.62", "Không có", "Bị dấu chấm cắt, khó nhận ra"],
        ["Ở cuối", "730, như 927.89", "64, như 967.89", "Có dấu chấm xen vào nhưng đọc lên vẫn thuận tai"],
      ])
      + p("Nhiều người chọn đoạn tiến ở cuối, vì khi đọc biển, mấy số cuối là phần đọng lại lâu nhất. Nếu bạn thích nhìn hơn thích đọc, sảnh ba số ở đầu như 678 lại gọn mắt hơn.")],
    ["Đừng nhầm sảnh tiến với số tiến", p(
      "Người bán đôi khi gọi chung là “biển tiến”. Bạn nên phân biệt ba loại sau để so giá cho đúng:")
      + ul(
        "<b>Sảnh tiến:</b> tăng đều từng đơn vị, như 345.67. Cả dãy năm số có 6 biển.",
        "<b>Tiến cách đều hai đơn vị:</b> chỉ có 024.68 và 135.79. Loại này còn ít hơn sảnh, nhưng ít được nhắc tới.",
        "<b>Số tăng dần:</b> số sau lớn hơn số trước nhưng không đều, như 134.69. Có 252 dãy, tính cả hai loại trên.")
      + p("Chiều ngược lại là <b>sảnh lùi</b>, như 543.21 hay 987.65. Số lượng bằng đúng sảnh tiến, cũng sáu biển. Quan niệm dân gian thích số đi lên nên sảnh lùi ít được tìm hơn. Đây là sở thích, không phải biển xấu.")],
    ["Cách tìm biển tiến trong kho", p("Bạn mở trang <a href=\"bien-so-o-to-dep\">biển ô tô</a> hoặc <a href=\"bien-so-xe-may-dep\">biển xe máy</a> rồi gõ vào ô tìm kiếm:")
      + ol(
        "Gõ <b>sảnh tiến</b> để xem mọi biển có từ ba số tăng liền nhau.",
        "Gõ <b>*789</b> để xem biển có đuôi 789. Thay bằng *678 hay *456 tuỳ con số bạn thích.",
        "Gõ <b>*6789</b> nếu muốn sảnh bốn số ở cuối. Cả dãy chỉ có 10 biển đuôi này, nên kho không có là chuyện bình thường.",
        "Gõ <b>678</b>, không có dấu sao, để tìm đoạn này ở bất kỳ vị trí nào.",
        "Chưa thấy biển ưng ý thì để lại con số và ngân sách ở cuối trang, chúng tôi sẽ tìm giúp.")
      + p("Mỗi đuôi ba số có đúng 100 dãy, dù là 789 hay 123. Đuôi 789 khó mua hơn vì nhiều người cùng tìm, không phải vì ít hơn. Bạn có thể xem thêm <a href=\"bien-so-duoi-89\">biển đuôi 89</a> hoặc <a href=\"bien-so-to\">biển số to</a>.")],
    ["Chọn sảnh nào cho vừa túi tiền?", p(
      "Nếu mê dãy tiến nhưng ngân sách có hạn, bạn thử nới theo thứ tự này:")
      + ul(
        "Từ sảnh năm số xuống sảnh bốn số ở cuối.",
        "Từ sảnh bốn số xuống ba số cuối tiến, ưu tiên biển có hai số đầu dễ đọc, như 997.89.",
        "Từ đuôi 789 sang đuôi 456 hoặc 567, vẫn tiến đều mà ít người giành hơn.")
      + p("Trước khi quyết định, bạn nên đặt cạnh nhau vài biển cùng kiểu tiến, cùng vị trí và cùng tỉnh. Bảng so các dạng khác có trong bài <a href=\"cac-dang-bien-so-dep\">các dạng biển số đẹp</a>.")],
  ],
};
