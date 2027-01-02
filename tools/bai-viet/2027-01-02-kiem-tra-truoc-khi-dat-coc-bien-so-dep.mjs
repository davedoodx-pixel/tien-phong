import { p, ul, ol, table, LAW } from "../viet.mjs";

export default {
  name: "Kiểm tra trước khi đặt cọc biển số", art: [["668.79"], ["686.79"]],
  title: "Đặt cọc mua biển số đẹp: cần kiểm tra những gì? | Tiên Phong",
  desc: "Tám điều cần kiểm tra trước khi chuyển tiền cọc mua biển số đẹp, khi nào được hoàn cọc, khi nào mất cọc và giấy đặt cọc phải ghi những gì.",
  h1: "Kiểm tra gì trước khi đặt cọc mua biển số đẹp?",
  lead: "Tiền cọc thường được chuyển trong vài phút, còn thủ tục kéo dài nhiều ngày sau đó. Dành một buổi kiểm tra trước sẽ đỡ cho bạn rất nhiều việc về sau.",
  links: ["bien-so-o-to-dep", "bien-so-xe-may-dep", "bien-so-tam-hoa"],
  legal: ["Bộ luật Dân sự 2015, Điều 328", "Nghị quyết 03/2026/NQ-HĐTP về giải quyết tranh chấp đặt cọc, hiệu lực từ ngày 15/10/2026, Điều 5 và Điều 6", `${LAW}, Điều 38 và Điều 39`],
  sources: [
    ["Tạp chí Tòa án: Nghị quyết hướng dẫn giải quyết tranh chấp về đặt cọc", "https://tapchitoaan.vn/nghi-quyet-cua-hoi-dong-tham-phan-tandtc-huong-dan-ap-dung-phap-luat-trong-giai-quyet-tranh-chap-ve-dat-coc16557.html"],
    ["VnExpress: Những lưu ý về đặt cọc từ 15/10", "https://vnexpress.net/nhung-luu-y-ve-dat-coc-tu-15-10-5131178.html"],
    ["LuatVietnam: Hợp đồng đặt cọc và Điều 328 Bộ luật Dân sự", "https://luatvietnam.vn/bieu-mau/hop-dong-dat-coc-571-32745-article.html"],
    ["Công dân và Khuyến học: Quy định về đấu giá biển số xe", "https://congdankhuyenhoc.vn/quy-dinh-moi-ve-dau-gia-bien-so-xe-may-o-to-mo-to-tu-01-01-2025-179241217142031819.htm"],
  ],
  body: [
    ["Trả lời nhanh: ba điều phải rõ trước khi chuyển tiền", ol(
      "<b>Biển có chuyển sang tên bạn được không.</b> Biển trúng đấu giá chỉ được chuyển cùng chiếc xe đã gắn biển. Biển thường thì ở lại với chủ cũ khi bán xe.",
      "<b>Người nhận cọc có quyền bán không.</b> Tên trên giấy tờ phải khớp với người ký, hoặc người ký phải có giấy uỷ quyền.",
      "<b>Không xong thì tiền cọc đi đâu.</b> Điều này phải nằm trên giấy, không chỉ là lời hứa.")
      + p("Thiếu một trong ba điều, bạn chưa nên đặt cọc, dù con số đẹp đến đâu.")],
    ["Tám mục cần kiểm tra", table(["Kiểm tra", "Cần xem", "Nên dừng lại khi"], [
      ["Số biển", "Đủ mã tỉnh, sê ri và dãy số, đọc lại từng số", "Người bán chỉ gửi dãy số đuôi hoặc ảnh ghép"],
      ["Loại biển", "Trúng đấu giá hay biển thường", "Người bán trả lời lòng vòng"],
      ["Nguồn gốc", "Quyết định xác nhận biển số trúng đấu giá", "Chỉ có ảnh chụp màn hình kết quả"],
      ["Đã gắn xe chưa", "Đăng ký xe ghi đúng số biển", "Biển chưa lên xe mà hẹn sang tên ngay"],
      ["Hạn đăng ký", "Ngày trên quyết định, nếu biển chưa gắn xe", "Sắp hết 12 tháng"],
      ["Người bán", "Căn cước khớp tên trên giấy tờ", "Người nhận tiền là một người khác, không có uỷ quyền"],
      ["Chiếc xe", "Lỗi phạt nguội, thế chấp, tranh chấp", "Người bán không cho tra cứu"],
      ["Tổng chi phí", "Giá đã gồm thuế, lệ phí và công làm hồ sơ chưa", "Có khoản “tính sau”"],
    ]) + p("Mục đọc lại từng số nghe có vẻ thừa, nhưng 668.79 và 686.79 chỉ khác nhau vị trí hai chữ số. Bạn hãy chép số từ giấy tờ, đừng chép từ tin nhắn.",
      "Phần lỗi vi phạm, bạn tự tra được ở các kênh chính thức trong trang <a href=\"tra-cuu-phat-nguoi\">tra cứu phạt nguội</a>.")],
    ["Khi nào mất cọc, khi nào được hoàn?", p("Nếu giấy đặt cọc không ghi khác, luật xử lý như sau. Ví dụ bạn đặt cọc 20 triệu đồng:")
      + table(["Chuyện xảy ra", "Tiền cọc xử lý thế nào", "Bạn nhận về"], [
        ["Hai bên làm xong", "Trả lại hoặc trừ vào tiền mua", "Được trừ 20 triệu"],
        ["Bạn đổi ý, không mua nữa", "Thuộc về bên nhận cọc", "0 đồng"],
        ["Người bán đổi ý, không bán nữa", "Trả cọc kèm một khoản bằng tiền cọc", "40 triệu"],
        ["Hai bên cùng có lỗi, hoặc gặp bất khả kháng, trở ngại khách quan", "Không phạt cọc", "Hoàn theo thoả thuận và quy định"],
      ])
      + p("Dòng cuối dễ gây tranh cãi nhất. Hồ sơ bị chậm vì cơ quan giải quyết có thể được xem là trở ngại khách quan, còn chậm vì người bán thiếu giấy tờ lại là chuyện khác. Vì thế, bạn nên ghi sẵn từng tình huống và số tiền hoàn lại.",
        "Hai bên được thoả thuận mức khác với bảng trên. Nếu giấy ghi “không hoàn cọc trong mọi trường hợp”, bạn hãy đề nghị sửa trước khi ký.")],
    ["Giấy đặt cọc nên ghi những gì?", ul(
      "Họ tên, số căn cước và địa chỉ của hai bên. Nếu là công ty thì ghi tên công ty và người đại diện ký.",
      "Số biển đầy đủ, kèm số khung và số máy của xe đang gắn biển nếu đã có xe.",
      "Ghi rõ đây là <b>tiền đặt cọc</b>, để bảo đảm cho việc gì: ký hợp đồng mua bán, hay làm đến khi sang tên xong.",
      "Số tiền cọc, tổng giá, những khoản đã gồm và những khoản chưa gồm.",
      "Ngày ký hợp đồng chính và ai làm từng thủ tục.",
      "Cách hoàn cọc, số ngày phải hoàn khi hồ sơ không được giải quyết.")
      + p("Ý thứ ba quan trọng hơn nhiều người nghĩ. Theo hướng dẫn của Toà án nhân dân tối cao, nếu cọc chỉ để bảo đảm việc ký hợp đồng thì vi phạm xảy ra sau khi ký sẽ không tính theo phạt cọc nữa. Muốn cọc bảo đảm đến lúc sang tên, giấy phải viết như vậy.",
        "Nếu xe là tài sản chung, chẳng hạn của hai vợ chồng, bạn nên đề nghị tất cả những người đồng sở hữu cùng ký.")],
    ["Nên đặt cọc bao nhiêu và chuyển thế nào?", p(
      "Luật không ấn định tỷ lệ cọc. Chúng tôi gợi ý bạn chọn mức đủ để hai bên giữ lời, nhưng nếu có tranh chấp kéo dài thì bạn vẫn xoay xở được. Phần còn lại nên trả theo mốc thủ tục, không trả hết từ đầu.")
      + ul(
        "Ký giấy trước, chuyển tiền sau.",
        "Chuyển khoản vào tài khoản đứng tên người ký giấy, hạn chế đưa tiền mặt.",
        "Nội dung chuyển khoản ghi rõ “đặt cọc mua xe kèm biển số” và số biển.",
        "Giữ lại biên lai, giấy đặt cọc và toàn bộ tin nhắn trao đổi.")
      + p("Bị giục “chuyển ngay kẻo mất” là lúc bạn nên chậm lại. Một người bán nghiêm túc sẽ không ngại cho bạn thời gian xem giấy tờ.")],
    ["Sau khi kiểm tra xong", p(
      "Khi cả tám mục đều ổn, bạn mới chuyển sang bước ký hợp đồng. Hồ sơ và thứ tự sang tên có trong bài <a href=\"mua-ban-xe-kem-bien-so-trung-dau-gia\">mua bán xe kèm biển số trúng đấu giá</a>. Nếu biển bạn thích là biển thường, hãy đọc <a href=\"bien-so-dinh-danh\">biển số định danh</a> để hiểu vì sao biển không đi theo xe.",
      "Với biển trong kho của chúng tôi, từng bước, người thực hiện và thời điểm thanh toán được ghi ở <a href=\"quy-trinh-giao-dich-bien-so\">quy trình giao dịch</a>. Bạn cứ dùng bảng kiểm tra này để hỏi lại chúng tôi, như với bất kỳ người bán nào.")],
  ],
};
