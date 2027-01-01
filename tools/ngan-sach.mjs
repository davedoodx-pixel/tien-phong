// Nội dung các trang theo ngân sách, cấu trúc như trong tools/pages.mjs. Các mức chia theo giá biển ô tô trong kho.
// scope là tên mức giá trong BANDS của kho.js, viết đúng từng chữ. Chip bắt đầu bằng @ là một lựa chọn trong bộ lọc.
// Giá thay đổi hằng ngày nên số liệu trong bài ghi rõ thời điểm; số biển và khoảng giá ở đầu trang lấy trực tiếp từ kho.
const GUIDE = `<a href="chon-bien-so-theo-ngan-sach">chọn biển số theo ngân sách</a>`;

export const BUDGETS = [
  {
    slug: "bien-so-86-90-trieu", group: "Ngân sách", name: "Biển 86 – 90 triệu", scope: "budget:86 – 90 triệu",
    title: "Biển số ô tô đẹp giá 86 – 90 triệu | Tiên Phong",
    desc: "Biển số ô tô đẹp giá mềm nhất tại Tiên Phong, từ 86 đến 90 triệu: thần tài đuôi 79, tam hoa, đuôi 99. Xem giá từng biển.",
    h1: "Biển số đẹp 86 – 90 triệu",
    lead: "Mức giá khởi điểm của biển ô tô trong kho. Ít biển, nên gặp biển hợp ý thì hỏi sớm.",
    chips: [["Đuôi 79", "*79"], ["Đuôi 99", "*99"], ["Hà Nội", "@region:Hà Nội"], ["TP HCM", "@region:TP HCM"]],
    body: [
      ["Mức này có những biển nào?", [
        "Tháng 1/2027, nhóm này nhiều nhất là thần tài đuôi 79, như 926.79 hay 933.79, và tam hoa như 333.58, 899.95. Biển Bắc Ninh và TP HCM chiếm phần lớn, Hà Nội có vài biển.",
        "Trong nhóm có cả <b>biển vàng</b> dành cho xe kinh doanh vận tải, hình tấm biển trên trang có nền vàng để bạn dễ phân biệt.",
      ]],
      ["Chọn sao cho ưng?", [
        "Với ngân sách này, hãy chọn một điều bạn muốn nhất: đuôi đẹp, tam hoa, hay đúng tỉnh của mình. Đòi đủ cả ba thì rất khó có.",
        "Nếu nới thêm khoảng 10 đến 20 triệu, mức <a href=\"bien-so-100-110-trieu\">100 – 110 triệu</a> có nhiều biển hơn hẳn để so.",
      ]],
      ["Bạn tìm biển xe máy?", [
        "Biển xe máy có giá thấp hơn nhiều, bắt đầu từ 22 triệu tại thời điểm trên. Xem riêng ở trang <a href=\"bien-so-xe-may-dep\">biển số xe máy đẹp</a>.",
      ]],
    ],
  },
  {
    slug: "bien-so-100-110-trieu", group: "Ngân sách", name: "Biển 100 – 110 triệu", scope: "budget:100 – 110 triệu",
    title: "Biển số ô tô đẹp giá 100 – 110 triệu | Tiên Phong",
    desc: "Biển số ô tô đẹp giá 100 đến 110 triệu đang có tại Tiên Phong: đuôi 79, 68, 99, lặp kép, năm sinh. Xem giá và lọc theo tỉnh thành.",
    h1: "Biển số đẹp 100 – 110 triệu",
    lead: "Nhiều biển, giá gần như nhau. Bạn chỉ còn việc chọn con số mình thích.",
    chips: [["Đuôi 79", "*79"], ["Đuôi 68", "*68"], ["Hà Nội", "@region:Hà Nội"], ["Bắc Ninh", "@region:Bắc Ninh"]],
    body: [
      ["Mức này có những biển nào?", [
        "Tháng 1/2027, nhóm này chỉ có hai mức giá là 100 và 110 triệu, tất cả đều là biển ô tô. Đuôi 79 nhiều nhất, sau đó là đuôi 68.",
        "Cũng có nhiều biển mang năm sinh như 119.92, 119.95. Muốn tìm đúng năm của mình, bạn dùng trang <a href=\"bien-so-nam-sinh\">biển năm sinh</a>.",
      ]],
      ["Giá ngang nhau thì chọn theo gì?", [
        "Hãy đọc to cả năm số. Biển nào đọc trôi, không vấp, thì dễ nhớ hơn. Sau đó mới xét tới mệnh, số nút hoặc con số bạn muốn tránh.",
        "Bấm hình trái tim ở khoảng năm biển rồi so sánh cạnh nhau, bạn sẽ thấy biển mình thích rất nhanh.",
      ]],
      ["Khi nào nên lên mức cao hơn?", [
        "Khi bạn nhất định muốn đuôi 68. Mức <a href=\"bien-so-tren-110-trieu\">trên 110 triệu</a> có nhiều biển đuôi này hơn. Còn nếu đã thấy biển ưng ở đây, không cần trả thêm.",
      ]],
    ],
  },
  {
    slug: "bien-so-tren-110-trieu", group: "Ngân sách", name: "Biển trên 110 triệu", scope: "budget:Trên 110 – dưới 150 triệu",
    title: "Biển số ô tô đẹp trên 110 đến dưới 150 triệu | Tiên Phong",
    desc: "Nhóm nhiều lựa chọn nhất trong kho Tiên Phong: biển ô tô đẹp trên 110 đến dưới 150 triệu, nhiều đuôi 68, 99, 79 và số to.",
    h1: "Biển số đẹp trên 110 đến dưới 150 triệu",
    lead: "Nhóm đông nhất trong kho. Đủ rộng để bạn vừa chọn được đuôi số, vừa chọn được tỉnh và sê ri.",
    chips: [["Đuôi 68", "*68"], ["Đuôi 99", "*99"], ["Đuôi 79", "*79"], ["Số to", "@kind:so-to"]],
    body: [
      ["Mức này có những biển nào?", [
        "Tháng 1/2027, hơn một phần ba số biển của kho nằm ở đây, giá 125 và 135 triệu, tất cả đều là biển ô tô. Riêng đuôi 68 chiếm khoảng một phần tư nhóm.",
        "Đây cũng là mức có nhiều biển <a href=\"bien-so-to\">số to</a> nhất, tức cả năm số đều từ 6 đến 9.",
      ]],
      ["Lọc thế nào cho nhanh?", [
        "Bắt đầu bằng đuôi số, rồi mở <b>Bộ lọc</b> để thêm tỉnh thành, mệnh hoặc bỏ số 4, số 7. Chỉ hai ba bước là còn chừng mười biển.",
        "Bạn có thể tạo một ảnh gồm các biển đã lọc rồi gửi cho người nhà cùng chọn.",
      ]],
      ["So với mức thấp hơn", [
        "Hãy lấy một biển ở đây và một biển cùng đuôi ở mức <a href=\"bien-so-100-110-trieu\">100 – 110 triệu</a>, đặt cạnh nhau và đọc to. Nếu bạn nhận ra ngay vì sao thích biển này hơn thì phần chênh mới đáng trả.",
        "Cách cân nhắc từng bước có trong bài " + GUIDE + ".",
      ]],
    ],
  },
  {
    slug: "bien-so-tu-150-trieu", group: "Ngân sách", name: "Biển từ 150 triệu", scope: "budget:Từ 150 triệu",
    title: "Biển số ô tô đẹp từ 150 triệu trở lên | Tiên Phong",
    desc: "Các biển số ô tô giá cao nhất trong kho Tiên Phong, từ 150 triệu trở lên: tam hoa 999, số to, lặp kép, đuôi 99 và 68. Xem giá từng biển.",
    h1: "Biển số đẹp từ 150 triệu",
    lead: "Những biển giá cao nhất trong kho, như 898.98, 889.88 hay 929.99.",
    chips: [["Đuôi 99", "*99"], ["Đuôi 68", "*68"], ["Số to", "@kind:so-to"], ["Có 888", "888"]],
    body: [
      ["Mức này có những biển nào?", [
        "Tháng 1/2027, gần một nửa nhóm này có giá 150 triệu, cao nhất là 380 triệu. Đuôi 99 nhiều nhất, trong đó một nửa là tam hoa 999.",
        "Nhiều biển ghép được hai cụm đẹp trong cùng năm số: 383.68 có cả phát tài và lộc phát, 879.99 vừa có 79 vừa là tam hoa. Ngoài ra còn các biển <a href=\"bien-so-lap-kep\">lặp kép</a> như 858.58, 818.18.",
      ]],
      ["Khi nào nên xem đến mức này?", [
        "Khi con số là điều bạn muốn nhất và bạn định dùng lâu dài. Nếu chỉ cần đuôi đẹp, mức <a href=\"bien-so-tren-110-trieu\">trên 110 triệu</a> cũng có nhiều biển cùng đuôi.",
        "Chúng tôi không khuyên mua biển để chờ tăng giá. Giá sau này phụ thuộc vào việc có người khác thích đúng con số đó hay không.",
      ]],
      ["Trước khi đặt cọc", [
        "Giá trị càng lớn, bước kiểm tra càng quan trọng. Hãy hỏi rõ biển thuộc trường hợp nào, ai đứng tên, hồ sơ gồm gì và mất bao lâu. Bạn có thể hẹn gặp tại văn phòng để xem hồ sơ.",
        "Các bước làm việc có trong bài <a href=\"quy-trinh-giao-dich-bien-so\">quy trình giao dịch tại Tiên Phong</a>.",
      ]],
    ],
  },
];
