// Các bài viết ở mục Kinh nghiệm.
// art: biển minh hoạ ở đầu bài, viết [chữ trên biển, kiểu], kiểu là "" | "gold" | "blue" | "red"; car: biển gắn trên xe.
// legal: bài có quy định pháp luật, tự thêm phần căn cứ và lời nhắc ở cuối. Sửa nội dung thì sửa luôn UPDATED.
// body: [tiêu đề mục, HTML]
export const UPDATED = "2026-12-30";

// [tỉnh thành sau 1/7/2025, [mã, địa phương trước sáp nhập]…]
export const CODES = [
  ["An Giang", ["67", "An Giang"], ["68", "Kiên Giang"]],
  ["Bắc Ninh", ["98", "Bắc Giang"], ["99", "Bắc Ninh"]],
  ["Cà Mau", ["69", "Cà Mau"], ["94", "Bạc Liêu"]],
  ["Cao Bằng", ["11"]],
  ["Cần Thơ", ["65", "Cần Thơ"], ["83", "Sóc Trăng"], ["95", "Hậu Giang"]],
  ["Đà Nẵng", ["43", "Đà Nẵng"], ["92", "Quảng Nam"]],
  ["Đắk Lắk", ["47", "Đắk Lắk"], ["78", "Phú Yên"]],
  ["Điện Biên", ["27"]],
  ["Đồng Nai", ["39, 60", "Đồng Nai"], ["93", "Bình Phước"]],
  ["Đồng Tháp", ["63", "Tiền Giang"], ["66", "Đồng Tháp"]],
  ["Gia Lai", ["77", "Bình Định"], ["81", "Gia Lai"]],
  ["Hà Nội", ["29, 30, 31, 32, 33, 40"]],
  ["Hà Tĩnh", ["38"]],
  ["Hải Phòng", ["15, 16", "Hải Phòng"], ["34", "Hải Dương"]],
  ["Huế", ["75"]],
  ["Hưng Yên", ["17", "Thái Bình"], ["89", "Hưng Yên"]],
  ["Khánh Hoà", ["79", "Khánh Hoà"], ["85", "Ninh Thuận"]],
  ["Lai Châu", ["25"]],
  ["Lạng Sơn", ["12"]],
  ["Lào Cai", ["21", "Yên Bái"], ["24", "Lào Cai"]],
  ["Lâm Đồng", ["48", "Đắk Nông"], ["49", "Lâm Đồng"], ["86", "Bình Thuận"]],
  ["Nghệ An", ["37"]],
  ["Ninh Bình", ["18", "Nam Định"], ["35", "Ninh Bình"], ["90", "Hà Nam"]],
  ["Phú Thọ", ["19", "Phú Thọ"], ["28", "Hoà Bình"], ["88", "Vĩnh Phúc"]],
  ["Quảng Ngãi", ["76", "Quảng Ngãi"], ["82", "Kon Tum"]],
  ["Quảng Ninh", ["14"]],
  ["Quảng Trị", ["73", "Quảng Bình"], ["74", "Quảng Trị"]],
  ["Sơn La", ["26"]],
  ["Tây Ninh", ["62", "Long An"], ["70", "Tây Ninh"]],
  ["Thái Nguyên", ["20", "Thái Nguyên"], ["97", "Bắc Kạn"]],
  ["Thanh Hoá", ["36"]],
  ["TP HCM", ["41, 50 đến 59", "TP HCM"], ["61", "Bình Dương"], ["72", "Bà Rịa – Vũng Tàu"]],
  ["Tuyên Quang", ["22", "Tuyên Quang"], ["23", "Hà Giang"]],
  ["Vĩnh Long", ["64", "Vĩnh Long"], ["71", "Bến Tre"], ["84", "Trà Vinh"]],
];
const PROVINCE_PAGES = { "Hà Nội": "bien-so-dep-ha-noi", "Bắc Ninh": "bien-so-dep-bac-ninh", "TP HCM": "bien-so-dep-tp-hcm" };

const table = (head, rows) => `<table><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => (i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`)).join("")}</tr>`).join("")}</tbody></table>`;
const ul = (...items) => `<ul>${items.map((t) => `<li>${t}</li>`).join("")}</ul>`;
const ol = (...items) => `<ol>${items.map((t) => `<li>${t}</li>`).join("")}</ol>`;
const p = (...items) => items.map((t) => `<p>${t}</p>`).join("");

const LAW = "Luật Trật tự, an toàn giao thông đường bộ 2024";
const TT79 = "Thông tư 79/2024/TT-BCA về đăng ký xe, được sửa đổi bởi các Thông tư 51/2025, 37/2026 và 62/2026/TT-BCA";
const ND156 = "Nghị định 156/2024/NĐ-CP về đấu giá biển số xe";

// Các bước có người thực hiện: [tên bước, mô tả, ai làm, kết quả]
const steps = (list) => `<ol class="steps">${list.map(([name, text, who, done]) => `<li><div><h3>${name}</h3><p>${text}</p></div><dl><div><dt>Ai làm</dt><dd>${who}</dd></div><div><dt>Kết quả</dt><dd>${done}</dd></div></dl></li>`).join("")}</ol>`;
const papers = (list) => `<div class="papers">${list.map(([name, items]) => `<section><h3>${name}</h3>${ul(...items)}</section>`).join("")}</div>`;

export const ARTICLES = [
  {
    slug: "quy-trinh-giao-dich-bien-so", name: "Quy trình giao dịch tại Tiên Phong", art: [], car: "99A-123.45",
    title: "Quy trình giao dịch biển số đấu giá tại Tiên Phong: 9 bước, hồ sơ | Tiên Phong",
    desc: "Chín bước nhận biển số trúng đấu giá về tên bạn: ai làm bước nào, thanh toán khi nào, cá nhân và công ty cần chuẩn bị giấy tờ gì.",
    h1: "Quy trình giao dịch biển số tại Tiên Phong",
    lead: "Từ lúc chọn biển đến khi biển về định danh của bạn: chín bước, phần lớn thủ tục do Tiên Phong thực hiện.",
    links: ["bien-so-o-to-dep", "bien-so-tu-quy", "bien-so-tam-hoa"],
    legal: [`${LAW}, Điều 38`, `${TT79} (Điều 29 và 30)`, "Luật Thuế thu nhập cá nhân 2025, hiệu lực từ ngày 1/7/2026"],
    body: [
      ["Tóm tắt trước khi bắt đầu", ul(
        "Quy trình áp dụng cho <b>biển số trúng đấu giá</b>, người mua là cá nhân hoặc doanh nghiệp.",
        "Bạn <b>thanh toán khi ký hợp đồng công chứng</b> sang tên xe kèm biển số.",
        "Tiên Phong lo các thủ tục đăng ký, thu hồi và sang tên <b>cho đến khi biển về định danh của bạn</b>.",
        "Đăng ký biển lên xe riêng là bước cuối, <b>do bạn thực hiện</b>.")],
      ["Vì sao cần một chiếc xe trung gian?", p(
        "Luật không cho chuyển nhượng riêng biển số trúng đấu giá, chỉ cho chuyển nhượng <b>chiếc xe đã gắn biển</b>. Vì vậy biển được đăng ký lên một chiếc xe của Tiên Phong, rồi cả xe và biển được sang tên cho bạn.",
        "Sau đó bạn bán lại chiếc xe, không kèm biển. Theo Thông tư 79/2024, khi chủ xe thu hồi đăng ký mà không chuyển biển theo xe thì số biển được giữ lại, để cấp khi chủ xe đăng ký một xe khác chưa có biển.")],
      ["Chín bước giao dịch", steps([
        ["Đăng ký biển lên xe trung gian", "Biển trúng đấu giá được đăng ký lên xe trung gian thuộc sở hữu của Tiên Phong.", "Tiên Phong", "Biển đã đăng ký trên xe trung gian"],
        ["Ký hợp đồng công chứng", "Hai bên ký hợp đồng sang tên xe trung gian, ghi rõ kèm theo biển số trúng đấu giá.", "Tiên Phong và bạn", "Hợp đồng công chứng"],
        ["Thanh toán", "Bạn thanh toán toàn bộ giá trị khi đã ký hợp đồng công chứng.", "Bạn", "Hoàn tất thanh toán"],
        ["Thu hồi đăng ký xe đứng tên bên bán", "Làm thủ tục thu hồi đăng ký xe trung gian theo hợp đồng đã ký.", "Tiên Phong", "Chứng nhận thu hồi"],
        ["Đăng ký xe sang tên bạn", "Xe trung gian được đăng ký đứng tên bạn, giữ nguyên biển số.", "Tiên Phong", "Đăng ký xe và biển đứng tên bạn"],
        ["Bán lại xe trung gian", "Bạn bán lại xe cho Tiên Phong, không kèm biển số. Cá nhân lập hợp đồng mua bán, doanh nghiệp xuất hoá đơn GTGT.", "Bạn", "Hợp đồng hoặc hoá đơn bán xe"],
        ["Thu hồi đăng ký xe đứng tên bạn", "Làm thủ tục thu hồi đăng ký xe trung gian theo hợp đồng hoặc hoá đơn bán lại.", "Tiên Phong", "Chứng nhận thu hồi"],
        ["Biển về định danh của bạn", "Số biển được giữ lại theo mã định danh của bạn trên hệ thống đăng ký xe.", "Cơ quan đăng ký xe", "Biển thuộc định danh của bạn"],
        ["Đăng ký biển lên xe của bạn", "Bạn làm thủ tục đăng ký xe và đề nghị cấp số biển đang được giữ. Xe cần đứng tên bạn và chưa có biển.", "Bạn", "Biển đã gắn trên xe của bạn"],
      ])],
      ["Hồ sơ cần cung cấp", papers([
        ["Người mua đã kết hôn", ["Ảnh căn cước hai mặt của người mua", "Ảnh căn cước điện tử trên VNeID của người mua", "Ảnh căn cước hai mặt của vợ hoặc chồng", "Ảnh căn cước điện tử trên VNeID của vợ hoặc chồng", "Giấy chứng nhận kết hôn", "Chữ ký mẫu ghi rõ họ tên của cả hai vợ chồng"]],
        ["Người mua độc thân", ["Ảnh căn cước hai mặt", "Ảnh căn cước điện tử trên VNeID", "Giấy xác nhận tình trạng hôn nhân", "Chữ ký mẫu ghi rõ họ tên"]],
        ["Công ty", ["Ảnh giấy chứng nhận đăng ký doanh nghiệp", "Ảnh căn cước hai mặt của giám đốc"]],
      ]) + p(
        "Ảnh cần rõ nét, đủ bốn góc, không mờ và không loá sáng để hồ sơ không phải làm lại.",
        "Đây đều là giấy tờ cá nhân quan trọng. Bạn chỉ gửi qua hai số của Tiên Phong là <b>0396.298.999</b> và <b>085.226.5555</b>, và gọi lại một trong hai số này để kiểm tra nếu có người khác yêu cầu.")],
      ["Trách nhiệm của hai bên", table(["Tiên Phong", "Người mua"], [
        ["Đăng ký biển lên xe trung gian", "Cung cấp đủ giấy tờ, ảnh rõ nét"],
        ["Sang tên và thu hồi đăng ký xe trung gian", "Thanh toán khi ký hợp đồng công chứng"],
        ["Theo hồ sơ đến khi biển về định danh của người mua", "Ký giấy tờ bán lại và bàn giao xe trung gian"],
        ["Không phụ trách đăng ký biển lên xe riêng của người mua", "Tự đăng ký biển lên xe của mình"],
      ])],
      ["Thuế và lệ phí", p(
        "Từ ngày 1/7/2026, thu nhập từ chuyển nhượng biển số trúng đấu giá chịu thuế thu nhập cá nhân 5% trên phần vượt 20 triệu đồng mỗi lần. Việc sang tên xe còn có lệ phí trước bạ và lệ phí đăng ký.",
        "Trước khi ký, hai bên cần thống nhất giá đã gồm những khoản nào và ai là người nộp.")],
      ["Nên ghi gì trong hợp đồng?", ul(
        "Số biển đầy đủ và nội dung chuyển quyền sở hữu xe <b>kèm theo biển số trúng đấu giá</b>.",
        "Việc bán lại xe trung gian <b>không kèm biển</b>, giá bán lại và thời điểm bàn giao.",
        "Ai làm từng thủ tục, thời hạn hoàn thành, khoản thuế và lệ phí mỗi bên chịu.",
        "Cách hoàn tiền nếu hồ sơ không được giải quyết và biển không về định danh của người mua.")
        + p("Mỗi nơi có thể yêu cầu hồ sơ khác nhau đôi chút. Bạn nên hỏi trước cơ quan đăng ký xe nơi mình làm thủ tục về việc giữ biển và thời hạn giữ. Nếu cần xem cách sang tên thông thường, đọc bài <a href=\"mua-ban-xe-kem-bien-so-trung-dau-gia\">mua bán xe kèm biển số trúng đấu giá</a>.")],
    ],
  },
  {
    slug: "cac-dang-bien-so-dep", name: "Các dạng biển số đẹp", art: [["888.88"], ["567.89"], ["686.86"]],
    title: "Các dạng biển số đẹp và mức độ hiếm của từng dạng | Tiên Phong",
    desc: "Ngũ quý, tứ quý, tam hoa, sảnh tiến, gánh, lặp cặp: cách nhận biết và số lượng thật của từng dạng trong 100.000 dãy năm số.",
    h1: "Các dạng biển số đẹp và mức độ hiếm của từng dạng",
    lead: "Biển nào được gọi là ngũ quý, tam hoa hay sảnh tiến? Mỗi dạng có bao nhiêu biển? Bài này đếm giúp bạn.",
    links: ["bien-so-tu-quy", "bien-so-tam-hoa", "bien-so-ganh"],
    body: [
      ["Bảng tóm tắt", p("Biển năm số có 100.000 cách xếp, từ 000.00 đến 999.99. Chúng tôi đếm từng dạng trên toàn bộ các dãy ấy, không tính mã tỉnh và chữ cái đứng trước.")
        + table(["Dạng biển", "Ví dụ", "Số dãy", "Tỷ lệ"], [
          ["Sảnh tiến", "567.89", "6", "0,006%"],
          ["Ngũ quý", "888.88", "10", "0,01%"],
          ["Tứ quý", "188.88", "180", "0,18%"],
          ["Ba số cuối tiến", "386.78", "800", "0,8%"],
          ["Hai cặp đôi cuối", "366.88", "900", "0,9%"],
          ["Số gánh", "368.86", "1.800", "1,8%"],
          ["Tam hoa", "168.88", "2.610", "2,6%"],
          ["Có 68 hoặc 86", "356.86", "7.326", "7,3%"],
          ["Có 39 hoặc 79", "125.79", "7.880", "7,9%"],
        ])
        + p("Một biển có thể thuộc nhiều dạng. Chẳng hạn 888.68 vừa là tam hoa, vừa có 68.")],
      ["Nhóm số lặp: ngũ quý, tứ quý, tam hoa", p(
        "<b>Ngũ quý</b> là cả năm số giống nhau. Mỗi sê ri chỉ có tối đa 10 biển như vậy, nên rất ít khi gặp ngoài đường.",
        "<b>Tứ quý</b> là bốn số giống nhau đứng liền. Bốn số nằm cuối gọi là tứ quý đuôi, nằm đầu gọi là tứ quý đầu.",
        "<b>Tam hoa</b> là ba số giống nhau đứng liền. Đây là dạng dễ nhớ mà vẫn có nhiều biển để chọn. Nếu ba số lặp nằm cuối, bạn đang có tam hoa đuôi.")],
      ["Nhóm số tiến: sảnh và ba số cuối tiến", p(
        "<b>Sảnh tiến</b> là năm số tăng dần liền nhau. Cả dãy năm số chỉ có sáu biển: 012.34, 123.45, 234.56, 345.67, 456.78 và 567.89.",
        "Nếu thích cảm giác đi lên mà không cần đủ năm số, bạn có thể tìm biển có ba số cuối tăng dần, như đuôi 567 hay 789. Dạng này nhiều hơn sảnh tiến hơn một trăm lần.")],
      ["Nhóm số đối xứng: gánh và cặp đôi", p(
        "<b>Số gánh</b> có hai cặp số soi vào nhau, như 6886 hay 3993. Đọc xuôi hay đọc ngược đều như nhau.",
        "<b>Hai cặp đôi</b> là hai lần lặp đứng cạnh nhau, như 66.88 hay 33.99. Biển kiểu này đọc rất gọn: “sáu sáu, tám tám”.")],
      ["Nhóm số theo âm đọc: lộc phát, thần tài", p(
        "68 và 86 được gọi là lộc phát, vì 6 đọc gần với “lộc” và 8 đọc gần với “phát”. 39 và 79 được gọi là thần tài. Đây là cách gọi dân gian, mỗi vùng có thể hiểu khác đi.",
        "Cặp số nằm ở cuối thường được ưa chuộng hơn cặp nằm giữa, vì dễ nhìn thấy hơn. Muốn biết biển của mình đọc ra sao, bạn thử công cụ <a href=\"dich-bien-so\">dịch biển số</a>.")],
      ["Hiếm hơn có phải lúc nào cũng đắt hơn?", p(
        "Không hẳn. Độ hiếm chỉ là một phần của giá. Con số nào lặp, nằm ở đầu hay cuối, thuộc tỉnh nào và có bao nhiêu người đang tìm đều ảnh hưởng. Hai biển cùng là tam hoa vẫn có thể chênh nhau nhiều lần.",
        "Khi so sánh, bạn nên đặt cạnh nhau những biển cùng dạng, cùng đuôi và cùng tỉnh. Xem thêm bài <a href=\"chon-bien-so-theo-ngan-sach\">chọn biển số theo ngân sách</a>.")],
    ],
  },
  {
    slug: "chon-bien-so-theo-ngan-sach", name: "Chọn biển số theo ngân sách", art: [["99A-978.99"], ["666.68"]],
    title: "Kinh nghiệm chọn biển số đẹp theo ngân sách | Tiên Phong",
    desc: "Mức giá tham khảo của từng dạng biển ô tô, xe máy và năm bước chọn một biển số đẹp vừa ngân sách, tránh trả giá theo cảm xúc.",
    h1: "Kinh nghiệm chọn biển số đẹp theo ngân sách",
    lead: "Có trong tay 30 triệu, 100 triệu hay 200 triệu thì nên tìm biển nào? Dưới đây là mức giá thực tế trong kho và cách chọn để không tiếc về sau.",
    links: ["bien-so-o-to-dep", "bien-so-xe-may-dep", "bien-so-tam-hoa", "bien-so-loc-phat"],
    body: [
      ["Giá biển ô tô trong kho", p("Bảng dưới lấy từ kho Tiên Phong tháng 12/2026, đơn vị triệu đồng. “Giá giữa” nghĩa là một nửa số biển thấp hơn mức đó, một nửa cao hơn.")
        + table(["Dạng biển", "Thấp nhất", "Giá giữa", "Cao nhất"], [
          ["Thần tài", "86", "110", "180"],
          ["Lộc phát", "86", "135", "250"],
          ["Gánh", "90", "135", "250"],
          ["Tam hoa", "86", "135", "380"],
        ])
        + p("Khoảng bảy trong mười biển ô tô của kho nằm trong mức 100 đến 150 triệu. Kho thay đổi hằng ngày nên giá trên từng biển mới là giá hiện tại.")],
      ["Giá biển xe máy trong kho", p("Biển xe máy dễ tiếp cận hơn nhiều. Phần lớn dưới 50 triệu, bắt đầu từ khoảng 22 triệu.")
        + table(["Dạng biển", "Thấp nhất", "Giá giữa", "Cao nhất"], [
          ["Tam hoa", "22", "30", "80"],
          ["Thần tài", "22", "30", "55"],
          ["Lộc phát", "30", "37,5", "60"],
          ["Tứ quý", "55", "60", "80"],
        ])],
      ["Năm bước chọn biển", ol(
        "<b>Chốt con số tối đa trước khi xem.</b> Trừ sẵn lệ phí trước bạ, lệ phí đăng ký và các chi phí hồ sơ, phần còn lại mới là tiền cho biển.",
        "<b>Chọn một điều bạn muốn nhất.</b> Đó có thể là đuôi đẹp, con số gắn với ngày sinh, hoặc đầu biển của tỉnh mình. Đòi đủ cả ba thì rất khó vừa túi tiền.",
        "<b>So các biển cùng loại.</b> Tìm ba bốn biển cùng dạng, cùng đuôi rồi so giá. Nhìn riêng một biển thì khó biết đắt hay rẻ.",
        "<b>Đọc to biển số lên.</b> Biển đẹp là biển đọc một lần người khác nhớ được. Cách này loại rất nhanh những biển chỉ đẹp trên giấy.",
        "<b>Hỏi rõ hồ sơ trước khi đặt cọc.</b> Biển thuộc trường hợp nào, đăng ký ra sao, ai làm thủ tục và mất bao lâu.")],
      ["Khi biển ưng ý vượt ngân sách", ul(
        "Đổi vị trí: với số 8 và số 9, tam hoa ở đầu hoặc giữa trong kho đang có giá thấp hơn tam hoa đuôi.",
        "Đổi con số: tam hoa đuôi 555 hoặc 666 trong kho đang có mức giá giữa thấp hơn đuôi 999.",
        "Đổi dạng: từ tam hoa sang hai cặp đôi hoặc số gánh, vẫn dễ nhớ.",
        "Để lại yêu cầu: gửi con số, tỉnh thành và ngân sách, khi có biển phù hợp chúng tôi báo cho bạn.")],
      ["Có nên mua biển để đầu tư?", p(
        "Chúng tôi khuyên bạn chọn biển để dùng. Giá biển phụ thuộc vào người mua kế tiếp có thích con số đó hay không, không ai cam kết trước được. Pháp luật cũng giới hạn việc chuyển biển từ người này sang người khác, chi tiết ở bài <a href=\"mua-ban-xe-kem-bien-so-trung-dau-gia\">mua bán xe kèm biển số trúng đấu giá</a>.")],
    ],
  },
  {
    slug: "ky-hieu-bien-so-34-tinh-thanh", name: "Ký hiệu biển số 34 tỉnh thành", art: [["29"], ["43"], ["99"]],
    title: "Ký hiệu biển số xe 34 tỉnh thành sau sáp nhập | Tiên Phong",
    desc: "Bảng tra mã biển số xe của 34 tỉnh, thành phố áp dụng từ 1/7/2025, kèm tên địa phương trước sáp nhập để tra ngược.",
    h1: "Ký hiệu biển số xe của 34 tỉnh, thành phố",
    lead: "Hai số đầu trên biển cho biết xe đăng ký ở đâu. Từ 1/7/2025, mỗi tỉnh sau sáp nhập dùng chung tất cả các mã của những địa phương hợp thành.",
    links: ["bien-so-dep-ha-noi", "bien-so-dep-bac-ninh", "bien-so-dep-tp-hcm"],
    legal: ["Thông tư 51/2025/TT-BCA, áp dụng từ 1/7/2025"],
    body: [
      ["Bảng tra theo tỉnh thành", p("Tên trong ngoặc là địa phương từng dùng mã đó trước khi sáp nhập.")
        + table(["Tỉnh, thành phố", "Mã biển số"], CODES.map(([name, ...codes]) => [
          PROVINCE_PAGES[name] ? `<a href="${PROVINCE_PAGES[name]}">${name}</a>` : name,
          codes.map(([c, old]) => `<b>${c}</b>${old && codes.length > 1 ? ` (${old})` : ""}`).join("<br>"),
        ]))
        + p("Ngoài các mã trên, mã <b>80</b> do Cục Cảnh sát giao thông cấp.")],
      ["Vì sao một tỉnh có nhiều mã?", p(
        "Có hai lý do. Thứ nhất, những nơi đông xe như Hà Nội và TP HCM được cấp nhiều mã từ trước vì một mã không đủ dùng. Thứ hai, tỉnh mới giữ lại toàn bộ mã của các tỉnh cũ. Bắc Ninh sau khi hợp nhất với Bắc Giang có cả 99 và 98 là một ví dụ.",
        "Biển đã cấp trước ngày sáp nhập vẫn dùng bình thường, bạn không phải đổi.")],
      ["Đọc một biển số như thế nào?", p("Lấy biển ô tô 99A-978.99 làm ví dụ:")
        + ul("<b>99</b> là mã địa phương, ở đây là Bắc Ninh.", "<b>A</b> là chữ cái sê ri.", "<b>978.99</b> là số thứ tự gồm năm số. Đây là phần quyết định biển có đẹp hay không.")
        + p("Biển xe máy viết thành hai hàng: hàng trên là mã địa phương và sê ri, hàng dưới là năm số.")],
      ["Mã tỉnh có ảnh hưởng đến việc chọn biển?", p(
        "Có, ở hai điểm. Nhiều người thích biển mang mã quê hương hoặc nơi mình làm ăn. Ngoài ra, cùng một dãy số nhưng khác mã tỉnh thì giá có thể khác nhau.",
        "Khi tham gia đấu giá, bạn được chọn biển của mọi tỉnh thành trên cả nước, không bắt buộc là nơi mình ở. Xem thêm bài <a href=\"dau-gia-bien-so-xe\">đấu giá biển số xe</a>.")],
    ],
  },
  {
    slug: "bien-so-dinh-danh", name: "Biển số định danh là gì", art: [["123.45"], ["168.79"]],
    title: "Biển số định danh là gì? Giữ lại biển khi bán xe | Tiên Phong",
    desc: "Biển số định danh gắn với chủ xe, không gắn với chiếc xe. Khi bán xe, bạn được giữ lại số biển trong 5 năm để dùng cho xe khác.",
    h1: "Biển số định danh là gì, bán xe thì biển đi đâu?",
    lead: "Biển số giờ đi theo chủ xe chứ không đi theo xe. Hiểu điều này trước khi mua bán sẽ giúp bạn không mất một biển đẹp.",
    links: ["bien-so-o-to-dep", "bien-so-xe-may-dep"],
    legal: [`${LAW}, Điều 36 và Điều 39`, `${TT79} (Điều 3, 6, 16 và 39)`],
    body: [
      ["Biển số định danh là gì?", p(
        "Đó là biển số được quản lý theo mã định danh của chủ xe. Với công dân Việt Nam, mã này là số định danh cá nhân, tức số căn cước. Với tổ chức là mã định danh điện tử, chưa có thì dùng mã số thuế hoặc số quyết định thành lập.",
        "Nói ngắn gọn: xe có thể đổi chủ, còn số biển ở lại với bạn.")],
      ["Biển đang đi có phải biển định danh không?", ul(
        "<b>Biển năm số</b> đăng ký trước ngày 1/1/2025 mà chưa làm thủ tục thu hồi thì được xác định là biển định danh của chủ xe. Một số sê ri đặc thù như LD, DA, R, MK, CD không thuộc diện này.",
        "<b>Biển ba số, bốn số</b> vẫn được tiếp tục lưu thông. Khi sang tên, đổi hoặc cấp lại đăng ký, biển sẽ được đổi sang biển định danh năm số.")],
      ["Bán xe thì giữ lại biển bằng cách nào?", p("Biển được giữ cho bạn trong <b>5 năm</b> kể từ ngày thu hồi, để cấp lại khi bạn đăng ký một xe khác đứng tên mình. Các bước chính:")
        + ol(
          "Giữ lại đăng ký xe và biển số, không giao cho người mua.",
          "Trong vòng 30 ngày từ ngày làm giấy tờ bán xe, làm thủ tục thu hồi đăng ký và biển số. Bạn có thể kê khai trên cổng dịch vụ công hoặc đến cơ quan đăng ký xe.",
          "Nhận chứng nhận thu hồi. Người mua cần giấy này để sang tên.",
          "Khi có xe mới, đăng ký xe và đề nghị cấp lại số biển đang được giữ.")
        + p("Quá 5 năm mà chưa dùng, số biển sẽ quay về kho chung để cấp cho người khác. Quá 30 ngày mà chưa làm thủ tục thu hồi, chủ xe có thể bị xử phạt.")],
      ["Người mua xe có được giữ biển của chủ cũ không?", p(
        "Với biển thông thường thì không. Biển được thu hồi và giữ cho chủ cũ, người mua được cấp biển khác khi sang tên.",
        "Có một ngoại lệ là biển trúng đấu giá. Loại này được phép chuyển cùng chiếc xe đang gắn biển. Cách làm có trong bài <a href=\"mua-ban-xe-kem-bien-so-trung-dau-gia\">mua bán xe kèm biển số trúng đấu giá</a>.")],
      ["Chuyển sang tỉnh khác sống có phải đổi biển?", p(
        "Luật cho phép chủ xe giữ lại số biển định danh khi thay đổi nơi thường trú, tạm trú hoặc trụ sở.")],
    ],
  },
  {
    slug: "mua-ban-xe-kem-bien-so-trung-dau-gia", name: "Mua bán xe kèm biển trúng đấu giá", art: [], car: "30A-123.45",
    title: "Mua bán xe kèm biển số trúng đấu giá: thủ tục sang tên | Tiên Phong",
    desc: "Biển trúng đấu giá không được bán riêng, chỉ chuyển cùng xe đã gắn biển. Hồ sơ, các bước sang tên và những điều cần kiểm tra trước khi đặt cọc.",
    h1: "Mua bán xe kèm biển số trúng đấu giá",
    lead: "Biển trúng đấu giá là loại biển duy nhất có thể sang chủ mới cùng chiếc xe. Muốn vậy, giấy tờ phải ghi đúng ngay từ đầu.",
    links: ["bien-so-o-to-dep", "bien-so-tu-quy", "bien-so-tam-hoa"],
    legal: [`${LAW}, Điều 36, 38 và 39`, `${ND156}, Điều 22`, `${TT79} (Điều 6, 16, 17, 29 và 30)`],
    body: [
      ["Nguyên tắc: không bán riêng tấm biển", p(
        "Luật không cho phép chuyển nhượng, trao đổi, tặng cho hay để thừa kế riêng biển số trúng đấu giá. Người trúng đấu giá được làm những việc đó với <b>chiếc xe đã gắn biển</b>.",
        "Vì thế, biển phải được đăng ký vào một chiếc xe đứng tên người trúng đấu giá trước, rồi mới có thể chuyển cả xe lẫn biển cho người khác.")],
      ["Hai cách bán xe có biển trúng đấu giá", table(["", "Bán xe kèm biển", "Bán xe, giữ lại biển"], [
        ["Bên bán nộp lại", "Đăng ký xe", "Đăng ký xe và biển số"],
        ["Biển số", "Theo xe sang chủ mới", "Được giữ lại, cấp khi chủ cũ đăng ký xe khác chưa có biển"],
        ["Giấy tờ bán xe", "Phải ghi rõ chuyển quyền sở hữu xe kèm theo biển số trúng đấu giá", "Không kèm nội dung về biển"],
        ["Bên mua nhận", "Giữ nguyên biển trúng đấu giá", "Biển khác"],
      ])],
      ["Các bước sang tên xe kèm biển", ol(
        "<b>Làm giấy tờ bán xe.</b> Ghi rõ xe được chuyển kèm biển số trúng đấu giá và ghi đầy đủ số biển. Quy định bắt buộc giấy tờ phải thể hiện rõ nội dung này.",
        "<b>Bên bán làm thủ tục thu hồi</b> trong vòng 30 ngày từ ngày làm giấy tờ. Trường hợp này chỉ nộp lại đăng ký xe, không phải nộp biển.",
        "<b>Bên mua nộp lệ phí trước bạ</b> theo quy định.",
        "<b>Bên mua đăng ký sang tên</b> và được giữ nguyên biển số trúng đấu giá.")],
      ["Hồ sơ cần chuẩn bị", "<h3>Bên bán</h3>" + ul(
        "Giấy khai thu hồi đăng ký xe, biển số xe", "Giấy tờ của chủ xe", "Bản chà số máy, số khung (có thể được miễn khi làm trên môi trường điện tử)", "Bản sao giấy tờ chuyển quyền sở hữu xe", "Đăng ký xe")
        + "<h3>Bên mua</h3>" + ul("Giấy khai đăng ký xe", "Giấy tờ của chủ xe mới", "Giấy tờ chuyển quyền sở hữu, hoặc dữ liệu điện tử tương đương", "Chứng từ lệ phí trước bạ", "Chứng nhận thu hồi do bên bán chuyển lại")],
      ["Kiểm tra gì trước khi đặt cọc?", ul(
        "Biển có đúng là biển trúng đấu giá không. Đề nghị xem quyết định xác nhận biển số trúng đấu giá.",
        "Tên trên quyết định và tên trên đăng ký xe có khớp với người bán không. Nếu xe kèm biển đã qua một đời chủ, hãy hỏi cơ quan đăng ký xe trước khi giao tiền.",
        "Xe có lỗi vi phạm giao thông chưa xử lý không, vì lỗi này có thể làm hồ sơ bị dừng.",
        "Xe có đang thế chấp hoặc tranh chấp không.",
        "Hợp đồng ghi rõ ai làm thủ tục, thời hạn và cách hoàn cọc nếu không sang tên được.")],
    ],
  },
  {
    slug: "dau-gia-bien-so-xe", name: "Đấu giá biển số xe", art: [["999.99"], ["567.89"], ["668.68"]],
    title: "Đấu giá biển số xe: cách tham gia, chi phí và thời hạn | Tiên Phong",
    desc: "Giá khởi điểm, tiền đặt trước, bước giá, hạn nộp 30 ngày và hạn đăng ký 12 tháng khi đấu giá biển số ô tô, xe máy.",
    h1: "Đấu giá biển số xe: cách tham gia, chi phí và thời hạn",
    lead: "Đấu giá là cách chính thức để tự chọn một biển số mới. Trước khi trả giá, bạn cần nắm ba con số: 40 triệu, 30 ngày và 12 tháng.",
    links: ["bien-so-o-to-dep", "bien-so-xe-may-dep", "bien-so-tu-quy"],
    legal: [`${LAW}, Điều 37 và Điều 38`, `${ND156}`],
    body: [
      ["Các khoản tiền cần biết", table(["", "Ô tô", "Xe máy"], [
        ["Giá khởi điểm", "40 triệu", "5 triệu"],
        ["Tiền đặt trước", "40 triệu", "5 triệu"],
        ["Tiền hồ sơ mỗi biển", "100.000 đ", "50.000 đ"],
        ["Mỗi bước giá", "5 triệu", "500.000 đ"],
      ])
        + p("Giá khởi điểm được tính lại ba năm một lần kể từ 1/1/2025. Mỗi lần tăng 5 triệu với ô tô và 1 triệu với xe máy, nên mức trên áp dụng đến hết năm 2027.",
          "Riêng ngũ quý từ 555.55 trở lên và sảnh 567.89 có giá khởi điểm 500 triệu với ô tô, 50 triệu với xe máy, nếu phải đưa ra đấu giá lại sau lần thứ hai.")],
      ["Các bước tham gia", ol(
        "<b>Mở tài khoản</b> trên trang đấu giá trực tuyến của tổ chức đấu giá được Bộ Công an lựa chọn.",
        "<b>Chọn biển.</b> Bạn được chọn biển của tất cả các tỉnh thành, không chỉ nơi mình ở.",
        "<b>Nộp tiền hồ sơ và tiền đặt trước</b> cho từng biển, muộn nhất trước ngày mở cuộc đấu giá 2 ngày.",
        "<b>Vào phòng đấu giá đúng giờ và trả giá.</b> Hình thức là trả giá lên, hoàn toàn trực tuyến.",
        "<b>Xác nhận biên bản</b> nếu trúng, rồi chờ thông báo kết quả của Bộ Công an.")
        + p("Nếu chỉ một người đăng ký một biển, người đó trúng luôn mà không phải đấu.")],
      ["Sau khi trúng: hai thời hạn không được quên", ul(
        "<b>30 ngày để nộp đủ tiền</b>, tính từ ngày có thông báo kết quả trúng đấu giá. Tiền đặt trước được trừ vào số này. Quá hạn, bạn mất tiền đã nộp và không được tham gia đấu giá trong 12 tháng.",
        "<b>12 tháng để đăng ký biển vào một chiếc xe</b> đứng tên mình, tính từ ngày có quyết định xác nhận. Nếu gặp trở ngại khách quan, bạn có thể xin gia hạn tối đa 6 tháng. Quá hạn, biển bị thu lại và tiền không được hoàn.")
        + p("Tiền trúng đấu giá chưa gồm lệ phí đăng ký xe.")],
      ["Khi nào mất tiền đặt trước?", p("Nếu không trúng, bạn được hoàn tiền trong 3 ngày làm việc kể từ khi kết thúc cuộc đấu giá. Bạn sẽ không được hoàn trong các trường hợp:")
        + ul("Đã đủ điều kiện nhưng không đăng nhập vào phòng đấu giá.", "Trúng nhưng không xác nhận biên bản.", "Bị truất quyền do gian lận hoặc thông đồng.")],
      ["Đấu giá hay chọn biển có sẵn?", p(
        "Đấu giá hợp với người chưa vội, đã có con số cụ thể trong đầu và sẵn sàng thua vài lần. Giá cuối cùng tuỳ vào số người cùng thích biển đó.",
        "Biển có sẵn cho bạn biết trước mức giá và so được nhiều biển cùng lúc. Nếu còn phân vân, hãy <a href=\"./#kho\">xem kho biển</a> trước để có mốc giá, rồi quyết định có đấu hay không.")],
    ],
  },
  {
    slug: "mau-bien-so-xe", name: "Ý nghĩa màu biển số xe", art: [["123.45"], ["123.45", "gold"], ["123.45", "blue"], ["12-34", "red"]],
    title: "Biển số trắng, vàng, xanh, đỏ là của xe nào? | Tiên Phong",
    desc: "Phân biệt biển số xe nền trắng, vàng, xanh, đỏ và các ký hiệu NG, QT, CV, NN theo quy định hiện hành.",
    h1: "Biển số trắng, vàng, xanh, đỏ là của xe nào?",
    lead: "Màu nền cho biết xe thuộc nhóm nào, chỉ cần nhìn thoáng qua là phân biệt được.",
    links: ["bien-so-o-to-dep", "bien-so-xe-may-dep"],
    legal: [`${LAW}, Điều 36 và Điều 37`],
    body: [
      ["Bốn màu nền thường gặp", table(["Màu biển", "Cấp cho"], [
        ["<span class=\"swatch\"></span>Nền trắng, chữ và số đen", "Xe của cá nhân, tổ chức trong nước, không thuộc ba nhóm dưới"],
        ["<span class=\"swatch swatch--gold\"></span>Nền vàng, chữ và số đen", "Xe hoạt động kinh doanh vận tải"],
        ["<span class=\"swatch swatch--blue\"></span>Nền xanh, chữ và số trắng", "Xe của cơ quan Đảng, Nhà nước, tổ chức chính trị - xã hội, đơn vị sự nghiệp công lập"],
        ["<span class=\"swatch swatch--red\"></span>Nền đỏ, chữ và số trắng", "Xe quân sự"],
      ])],
      ["Biển trắng có ký hiệu riêng", table(["Ký hiệu", "Cấp cho"], [
        ["NG (chữ đỏ)", "Cơ quan đại diện ngoại giao, cơ quan lãnh sự và nhân viên mang chứng minh thư ngoại giao"],
        ["QT (chữ đỏ)", "Cơ quan đại diện của tổ chức quốc tế và nhân viên mang chứng minh thư ngoại giao"],
        ["CV", "Nhân viên hành chính kỹ thuật mang chứng minh thư công vụ của các cơ quan trên"],
        ["NN", "Tổ chức, văn phòng đại diện và cá nhân nước ngoài khác"],
      ])],
      ["Màu nào được đấu giá?", p(
        "Biển nền trắng của cá nhân, tổ chức trong nước và biển nền vàng của xe kinh doanh vận tải đều được đưa ra đấu giá. Biển xanh và biển đỏ thì không.",
        "Trong kho Tiên Phong, phần lớn là biển trắng. Thỉnh thoảng có biển vàng cho xe dịch vụ, bạn chọn “Biển vàng” ở bộ lọc loại biển trong <a href=\"./#kho\">kho biển số</a> để xem.")],
      ["Xe gia đình chạy dịch vụ thì dùng biển màu gì?", p(
        "Xe hoạt động kinh doanh vận tải dùng biển vàng. Khi thay đổi mục đích sử dụng, chủ xe cần làm thủ tục đổi đăng ký và biển số. Nếu định chạy dịch vụ, bạn nên tính việc này trước khi chọn biển.")],
    ],
  },
];
