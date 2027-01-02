// Hai trang của Tiên Phong: giới thiệu công ty và dịch vụ đấu giá hộ. Trang do tools/build-pages.mjs tạo.
import { COMPANY } from "./cong-ty.mjs";
import { table, ul, p, steps, LAW, ND156 } from "./viet.mjs";

export const ABOUT = {
  slug: "gioi-thieu", name: "Giới thiệu", group: "Tiên Phong",
  title: "Giới thiệu Tiên Phong: kho biển số đẹp, cách làm việc và cam kết",
  desc: "Tiên Phong bán biển số đẹp ô tô, xe máy, tìm biển theo yêu cầu, hỗ trợ đấu giá và lo thủ tục đến khi biển về định danh của bạn.",
};
// Ghi cạnh giá ở trang của từng biển; cùng nội dung với ô chi tiết biển trong index.html
export const OWN = "Biển thuộc kho chính chủ của Tiên Phong. Thấy giá khác ở nơi khác, bạn gọi <a href=\"tel:0396298999\">0396.298.999</a> để xác nhận trước khi đặt cọc.";
// Cam kết: chỉ ghi điều đã làm thật, khớp với trang quy trình giao dịch
export const PROMISES = [
  ["Kho chính chủ", "Biển trong kho là của Tiên Phong. Bạn hỏi giá và giao dịch thẳng với chủ biển, không qua bên đăng lại."],
  ["Giá ghi rõ trên website", "Bạn xem và so sánh giá trước khi liên hệ. Biển nào chưa ghi giá, chúng tôi báo ngay khi bạn hỏi."],
  ["Xác nhận trước, chốt sau", "Chúng tôi kiểm tra lại tình trạng và giá mới nhất của biển rồi bạn mới quyết định."],
  ["Thanh toán khi ký công chứng", "Với biển trúng đấu giá, bạn trả đủ tiền khi hai bên đã ký hợp đồng công chứng sang tên xe kèm biển số."],
  ["Theo hồ sơ đến cùng", "Tiên Phong làm thủ tục đăng ký, thu hồi và sang tên cho đến khi biển về định danh của bạn."],
  ["Giữ giấy tờ của bạn an toàn", "Chúng tôi chỉ nhận giấy tờ qua hai số 0396.298.999 và 085.226.5555. Số khác nhắn đòi giấy tờ, bạn gọi lại để kiểm tra."],
  ...(COMPANY.refund ? [["Hoàn tiền cọc", COMPANY.refund]] : []),
];

export const SOON = {
  slug: "bien-sap-dau-gia", name: "Biển sắp đấu giá", group: "Tiên Phong",
  title: "Biển số sắp đấu giá: danh sách ô tô, xe máy mới nhất | Tiên Phong",
  desc: "Tìm biển số ô tô, xe máy sắp đấu giá theo tỉnh thành, loại xe, màu biển, dạng số. Danh sách do Bộ Công an công bố, kèm ngày giờ đấu và hạn nộp tiền.",
};

export const BID = {
  slug: "dau-gia-ho", name: "Đấu giá hộ", group: "Tiên Phong",
  title: "Đấu giá hộ biển số xe: cách làm, chi phí, rủi ro | Tiên Phong",
  desc: "Gửi con số bạn muốn, Tiên Phong tìm biển sắp đấu giá và trả giá giúp trên tài khoản của bạn, không vượt mức đã chốt.",
  h1: "Đấu giá hộ biển số xe",
  lead: "Bạn cho biết con số và mức giá cao nhất. Tiên Phong theo dõi danh sách, làm hồ sơ và trả giá giúp trên tài khoản của bạn. Biển trúng đứng tên bạn.",
  date: "2027-01-01",
  legal: [`${LAW}, Điều 37 và Điều 38`, ND156],
  body: [
    ["Khi nào nên nhờ đấu giá hộ?", ul(
      "Bạn đã có con số trong đầu, như ngày sinh hoặc đuôi 68, mà kho chưa có.",
      "Bạn bận, không tiện theo dõi lịch và vào phòng đấu giá đúng giờ.",
      "Bạn chưa đấu bao giờ và muốn có người làm cùng.")
      + p("Nếu cần biển sớm, hãy <a href=\"./#kho\">xem kho biển</a> trước. Biển có sẵn thì biết ngay giá, không phải chờ lịch đấu.")],
    ["Sáu bước đấu giá hộ", steps([
      ["Gửi con số bạn muốn", "Cho chúng tôi biết dãy số hoặc đuôi số, tỉnh thành, loại xe và ngân sách.", "Bạn", "Yêu cầu rõ ràng"],
      ["Tìm biển sắp đấu giá", "Chúng tôi dò danh sách biển đưa ra đấu giá và gửi bạn các biển gần ý nhất.", "Tiên Phong", "Danh sách biển để chọn"],
      ["Chốt biển và giá cao nhất", "Hai bên thống nhất biển, mức giá cao nhất được trả và phí dịch vụ trước khi đăng ký.", "Bạn và Tiên Phong", "Giá cao nhất và phí đã chốt"],
      ["Đăng ký và nộp tiền đặt trước", "Tài khoản và hồ sơ đấu giá đứng tên bạn, chúng tôi thao tác giúp. Tiền đặt trước phải nộp muộn nhất 2 ngày trước ngày mở cuộc đấu giá.", "Bạn và Tiên Phong", "Đủ điều kiện vào phòng đấu giá"],
      ["Trả giá", "Chúng tôi trả giá đúng giờ trên tài khoản của bạn và dừng lại khi chạm mức bạn đã chốt.", "Tiên Phong", "Kết quả đấu giá"],
      ["Nộp tiền và đăng ký xe", "Tiền trúng đấu giá phải nộp đủ trong 30 ngày, biển phải đăng ký vào xe trong 12 tháng. Chúng tôi nhắc bạn trước hạn.", "Bạn và Tiên Phong", "Biển đứng tên bạn"],
    ])],
    ["Chi phí gồm những gì?", table(["", "Ô tô", "Xe máy"], [
      ["Giá khởi điểm", "40 triệu", "5 triệu"],
      ["Tiền đặt trước mỗi biển", "40 triệu", "5 triệu"],
      ["Tiền đặt trước biển VIP đấu lại", "500 triệu", "50 triệu"],
      ["Tiền hồ sơ mỗi biển", "100.000 đ", "50.000 đ"],
      ["Mỗi bước giá", "5 triệu", "500.000 đ"],
      ["<b>Phí dịch vụ của Tiên Phong</b>", "<b>Từ 5 triệu</b>, tuỳ biển", "<b>Từ 2 triệu</b>, tuỳ biển"],
    ]) + p("Biển VIP là ngũ quý từ 555.55 đến 999.99 và sảnh tiến 567.89. Mức 500 triệu áp dụng khi biển được đưa ra đấu lại sau lần thứ hai.", "Tiền đặt trước được trừ vào tiền trúng. Nếu không trúng, tiền này được hoàn trong 3 ngày làm việc kể từ khi kết thúc cuộc đấu giá.",
      "<b>Phí dịch vụ tính từ 5 triệu với ô tô, từ 2 triệu với xe máy.</b> Đây là mức thấp nhất, không phải mức cố định: phí của từng biển có thể cao hơn. Chúng tôi báo một số tiền cụ thể cho biển bạn chọn, hai bên đồng ý rồi mới đăng ký, sau đó không thu thêm. Bạn nên hỏi rõ khoản phải trả khi trúng và khi không trúng.", "Ngoài ra còn lệ phí đăng ký xe khi bạn gắn biển.")],
    ["Điều cần biết trước khi nhờ", ul(
      "<b>Không ai chắc trúng.</b> Giá cuối cùng tuỳ vào số người cùng thích biển đó. Nơi nào hứa chắc trúng, bạn nên cẩn thận.",
      "<b>Trúng mà bỏ thì mất tiền.</b> Quá 30 ngày không nộp đủ, số tiền đã nộp không được hoàn và người trúng không được đấu giá trong 12 tháng.")],
    ["Câu hỏi thường gặp", "<h3>Biển trúng đứng tên ai?</h3>" + p("Đứng tên bạn. Bạn là người đăng ký và là người trúng đấu giá, Tiên Phong chỉ thao tác giúp trên tài khoản của bạn. Vì vậy biển không phải sang tên qua người khác.")
      + "<h3>Tôi tự đấu giá được không?</h3>" + p("Được. Bài <a href=\"dau-gia-bien-so-xe\">cách tham gia đấu giá biển số xe</a> hướng dẫn từng bước để bạn tự làm.")
      + "<h3>Không trúng thì sao?</h3>" + p("Tiền đặt trước được hoàn lại. Tiên Phong tìm biển khác gần ý bạn, trong danh sách đấu giá hoặc trong kho.")],
  ],
};
