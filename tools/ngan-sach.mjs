// Nội dung các trang theo ngân sách, cấu trúc như trong tools/pages.mjs.
// scope là tên mức giá trong BANDS của kho.js, viết đúng từng chữ. Chip bắt đầu bằng @ là một lựa chọn trong bộ lọc.
// Giá thay đổi hằng ngày nên số liệu trong bài ghi rõ thời điểm; số biển và khoảng giá ở đầu trang lấy trực tiếp từ kho.
const GUIDE = `<a href="chon-bien-so-theo-ngan-sach">chọn biển số theo ngân sách</a>`;

export const BUDGETS = [
  {
    slug: "bien-so-duoi-50-trieu", group: "Ngân sách", name: "Biển dưới 50 triệu", scope: "budget:Dưới 50 triệu",
    title: "Biển số đẹp dưới 50 triệu, có giá từng biển | Tiên Phong",
    desc: "Biển số đẹp giá dưới 50 triệu đang có tại Tiên Phong: tam hoa, thần tài, đuôi 99, 88. Xem giá từng biển và hỏi nhanh qua Zalo.",
    h1: "Biển số đẹp dưới 50 triệu",
    lead: "Mức giá dễ bắt đầu nhất, chủ yếu là biển xe máy. Với số tiền này bạn đã có thể chọn tam hoa đuôi 999 hoặc 888.",
    chips: [["Đuôi 999", "*999"], ["Đuôi 888", "*888"], ["Đuôi 99", "*99"], ["Đuôi 79", "*79"]],
    body: [
      ["Dưới 50 triệu mua được biển gì?", [
        "Tại thời điểm tháng 1/2027, các biển dưới 50 triệu trong kho đều là biển xe máy, giá từ 22 triệu. Hơn ba phần tư là tam hoa, nhiều nhất là đuôi 999 và 888.",
        "Vì vậy nếu bạn tìm biển cho xe máy, mức này có nhiều lựa chọn nhất. Xem thêm ở trang <a href=\"bien-so-xe-may-dep\">biển số xe máy đẹp</a>.",
      ]],
      ["Muốn biển ô tô thì sao?", [
        "Biển ô tô trong kho hiện bắt đầu từ khoảng 86 triệu, bạn xem ở <a href=\"bien-so-tu-50-den-100-trieu\">mức 50 đến 100 triệu</a>.",
        "Nếu ngân sách dừng ở dưới 50 triệu, bạn vẫn nên để lại con số và mức tiền. Khi có biển phù hợp, chúng tôi báo cho bạn.",
      ]],
      ["Chọn sao cho đáng tiền?", [
        "Hãy ưu tiên ba số cuối, vì đó là phần người khác nhìn và nhớ đầu tiên. Sau đó mới xét hai số đứng trước và sê ri.",
        "Gặp hai biển cùng đuôi mà giá khác nhau, hãy đọc to cả hai. Nếu bạn không thấy khác biệt ở phần đầu, chọn biển giá thấp hơn là đủ đẹp.",
      ]],
    ],
  },
  {
    slug: "bien-so-tu-50-den-100-trieu", group: "Ngân sách", name: "Biển 50 – 100 triệu", scope: "budget:50 – 100 triệu",
    title: "Biển số đẹp từ 50 đến 100 triệu | Kho Tiên Phong",
    desc: "Biển số đẹp giá từ 50 đến dưới 100 triệu cho ô tô, xe máy tại Tiên Phong. Xem giá từng biển, lọc theo loại xe, đuôi số và tỉnh thành.",
    h1: "Biển số đẹp từ 50 đến 100 triệu",
    lead: "Nơi gặp nhau của hai nhóm: biển ô tô giá mềm nhất và biển xe máy giá cao nhất trong kho.",
    chips: [["Ô tô", "@vehicle:Ô tô"], ["Xe máy", "@vehicle:Xe máy"], ["Đuôi 79", "*79"], ["Đuôi 99", "*99"]],
    body: [
      ["Ô tô: mức khởi điểm", [
        "Tháng 1/2027, biển ô tô trong nhóm này có giá từ 86 đến 90 triệu. Dạng hay gặp là thần tài đuôi 79, biển có 68, 86 và tam hoa đứng ở đầu hoặc giữa.",
        "Nếu bạn nới thêm một chút, mức <a href=\"bien-so-tu-100-den-150-trieu\">100 đến 150 triệu</a> có nhiều lựa chọn hơn hẳn, trong đó nhiều biển đúng 100 triệu.",
      ]],
      ["Xe máy: có cả tứ quý", [
        "Với xe máy, từ 50 triệu trở lên là nhóm giá cao nhất trong kho, trong đó có tứ quý như 288.88 hay 255.55. Cùng số tiền đó, biển ô tô chưa có tứ quý.",
        "Xem riêng dạng này ở trang <a href=\"bien-so-tu-quy\">biển tứ quý</a>.",
      ]],
      ["Giá trên trang đã gồm những gì?", [
        "Đó là giá tham khảo của biển. Các khoản như lệ phí trước bạ, đăng ký xe tính riêng theo xe và nơi bạn đăng ký. Trước khi đặt cọc, bạn nhắn Zalo để chúng tôi xác nhận tình trạng và tổng chi phí.",
      ]],
    ],
  },
  {
    slug: "bien-so-tu-100-den-150-trieu", group: "Ngân sách", name: "Biển 100 – 150 triệu", scope: "budget:100 – 150 triệu",
    title: "Biển số ô tô đẹp từ 100 đến 150 triệu | Tiên Phong",
    desc: "Nhóm nhiều lựa chọn nhất trong kho Tiên Phong: biển ô tô đẹp từ 100 đến dưới 150 triệu, đuôi 68, 79, 99, 66. Xem giá và lọc ngay.",
    h1: "Biển số đẹp từ 100 đến 150 triệu",
    lead: "Nhóm đông nhất trong kho. Đủ rộng để bạn vừa chọn được đuôi số, vừa chọn được tỉnh và sê ri.",
    chips: [["Đuôi 68", "*68"], ["Đuôi 79", "*79"], ["Đuôi 99", "*99"], ["Đuôi 66", "*66"]],
    body: [
      ["Vì sao nên xem nhóm này trước?", [
        "Tháng 1/2027, khoảng sáu trong mười biển của kho nằm ở đây, tất cả đều là biển ô tô. Khi có nhiều biển để so, bạn dễ thấy biển nào hợp giá và không phải vội.",
      ]],
      ["Lọc thế nào cho nhanh?", [
        "Bắt đầu bằng đuôi số. Đuôi 68 nhiều nhất, sau đó đến 79, 99 và 66. Chọn đuôi xong, mở <b>Bộ lọc</b> để thêm tỉnh thành, mệnh hoặc bỏ số 4, số 7.",
        "Còn lại chừng năm biển thì bấm hình trái tim để lưu, rồi đặt cạnh nhau ở trang so sánh.",
      ]],
      ["100 triệu và 135 triệu khác nhau ở đâu?", [
        "Trong nhóm này nhiều biển có giá đúng 100 triệu, và cũng nhiều biển 135 triệu. Hãy lấy hai biển cùng đuôi ở hai mức đó, đặt cạnh nhau và đọc to cả năm số.",
        "Nếu bạn nhận ra ngay vì sao thích biển kia hơn thì phần chênh mới đáng trả. Cách cân nhắc từng bước có trong bài " + GUIDE + ".",
      ]],
    ],
  },
  {
    slug: "bien-so-tu-150-den-200-trieu", group: "Ngân sách", name: "Biển 150 – 200 triệu", scope: "budget:150 – 200 triệu",
    title: "Biển số ô tô đẹp từ 150 đến 200 triệu | Tiên Phong",
    desc: "Biển số ô tô đẹp giá từ 150 đến dưới 200 triệu tại Tiên Phong: lộc phát, tam hoa, số to, đuôi 68 và 99. Xem giá từng biển.",
    h1: "Biển số đẹp từ 150 đến 200 triệu",
    lead: "Ở mức này có nhiều biển đẹp cả năm số chứ không chỉ hai số cuối, như 839.68 hay 879.99.",
    chips: [["Đuôi 68", "*68"], ["Đuôi 99", "*99"], ["Đuôi 79", "*79"], ["Có 999", "999"]],
    body: [
      ["Điểm khác so với mức thấp hơn", [
        "Nhiều biển ở đây ghép được hai cụm đẹp trong cùng năm số, chẳng hạn 383.68 có cả phát tài và lộc phát, hay 879.99 vừa có 79 vừa là tam hoa.",
        "Đuôi 68 và 99 chiếm nhiều nhất. Cũng có vài biển dạng lặp như 858.58, 818.18, xem thêm ở trang <a href=\"bien-so-lap-kep\">biển lặp kép</a>.",
      ]],
      ["Nên đòi hỏi điều gì?", [
        "Với số tiền này, bạn nên chọn biển mà mình thích cả phần đầu lẫn phần đuôi. Đọc to cả năm số vài lần, chỗ nào còn phải giải thích thì cân nhắc thêm.",
        "Nếu chỉ cần đuôi đẹp, mức <a href=\"bien-so-tu-100-den-150-trieu\">100 đến 150 triệu</a> cũng có rất nhiều biển cùng đuôi.",
      ]],
      ["Trước khi đặt cọc", [
        "Giá trị càng lớn, bước kiểm tra càng quan trọng. Hãy hỏi rõ biển thuộc trường hợp nào, ai đứng tên, hồ sơ gồm gì và mất bao lâu. Các bước làm việc có trong bài <a href=\"quy-trinh-giao-dich-bien-so\">quy trình giao dịch tại Tiên Phong</a>.",
      ]],
    ],
  },
  {
    slug: "bien-so-tren-200-trieu", group: "Ngân sách", name: "Biển từ 200 triệu", scope: "budget:Từ 200 triệu",
    title: "Biển số ô tô đẹp từ 200 triệu trở lên | Tiên Phong",
    desc: "Các biển số ô tô giá cao nhất trong kho Tiên Phong, từ 200 triệu trở lên: tam hoa 888, 999, số to, lặp kép. Xem giá từng biển.",
    h1: "Biển số đẹp từ 200 triệu",
    lead: "Những biển giá cao nhất trong kho. Số lượng ít, mỗi biển có một nét riêng khó tìm được biển thứ hai.",
    chips: [["Đuôi 99", "*99"], ["Có 888", "888"], ["Có 999", "999"], ["Có 89", "89"]],
    body: [
      ["Những biển này có gì chung?", [
        "Phần lớn chỉ xoay quanh 8 và 9, thêm một con số làm điểm nhấn: 889.88, 898.98, 868.89. Năm số gần như không có chỗ nào lạc nhịp.",
        "Tháng 1/2027, khoảng một phần ba nhóm này là biển <a href=\"bien-so-to\">số to</a>, tức cả năm số đều từ 6 đến 9.",
      ]],
      ["Khi nào nên xem đến mức này?", [
        "Khi con số là điều bạn muốn nhất và bạn định dùng lâu dài. Nếu chỉ cần một biển đẹp, dễ nhớ, các mức thấp hơn đã đủ.",
        "Chúng tôi không khuyên mua biển để chờ tăng giá. Giá sau này phụ thuộc vào việc có người khác thích đúng con số đó hay không.",
      ]],
      ["Xem và trao đổi trực tiếp", [
        "Với biển giá trị lớn, bạn nên hẹn gặp tại văn phòng để xem hồ sơ. Nhắn Zalo biển bạn quan tâm, chúng tôi xác nhận tình trạng rồi sắp lịch.",
        "Bạn đang tìm dạng cao hơn như ngũ quý, sảnh tiến mà kho chưa có? Hãy để lại yêu cầu ở cuối trang.",
      ]],
    ],
  },
];
