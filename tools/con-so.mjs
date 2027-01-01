// Nội dung các trang theo ý nghĩa con số và kiểu lặp, cấu trúc như trong tools/pages.mjs.
// scope "kind:..." là nhóm trong KINDS của kho.js. subs: [chữ trên nút, nhóm nhỏ trong KINDS].
// Số dãy trong bài đếm từ 100.000 dãy năm số (000.00 đến 999.99).
const MEANS = "Ý nghĩa số";

export const KIND_PAGES = [
  {
    slug: "bien-so-to", group: "Dạng biển", name: "Biển số to 6789", scope: "kind:so-to",
    title: "Biển số to đẹp, toàn số 6, 7, 8, 9 | Kho biển Tiên Phong",
    desc: "Biển số to là biển có cả năm số đều là 6, 7, 8 hoặc 9. Xem các biển số to cho ô tô, xe máy đang có trong kho Tiên Phong kèm giá.",
    h1: "Biển số to",
    lead: "Cả năm số đều là 6, 7, 8 hoặc 9, như 967.89 hay 866.99. Không lẫn số nhỏ, đọc lên thấy chắc và đầy.",
    chips: [["Có 99", "99"], ["Có 68", "68"], ["Có 79", "79"], ["Có 88", "88"]],
    body: [
      ["Thế nào là biển số to?", [
        "Người chơi biển gọi 6, 7, 8, 9 là số to. Trang này chỉ lấy những biển mà cả năm số sau dấu gạch đều thuộc bốn số đó. Có lẫn một số từ 0 đến 5 thì không tính, dù các số còn lại có đẹp đến đâu.",
      ]],
      ["Số to hiếm đến mức nào?", [
        "Trong 100.000 dãy năm số chỉ có 1.024 dãy toàn số to, khoảng 1%. Tức là hiếm hơn tam hoa, dù nhìn qua nhiều người tưởng ngược lại.",
        "Nếu bỏ luôn số 7, chỉ còn 6, 8 và 9 thì được 243 dãy. Bạn lọc nhanh bằng mục “Tránh số” trong bộ lọc, chọn không có số 7.",
      ]],
      ["Vì sao được ưa chuộng?", [
        "6 gần với “lộc”, 8 gần với “phát”, 9 gợi bền lâu, còn 7 góp mặt trong 79 và dãy 6789. Biển số to vì vậy dễ chứa sẵn một cụm đẹp như <a href=\"bien-so-loc-phat\">68, 86</a> hay <a href=\"bien-so-than-tai\">79</a>.",
        "Dãy 6789, dân gian gọi là “san bằng tất cả”, là số to tăng dần. Có 20 dãy năm số chứa 6789, trong đó 8 dãy toàn số to.",
      ]],
    ],
  },
  {
    slug: "bien-so-lap-kep", group: "Dạng biển", name: "Biển lặp kép", scope: "kind:lap-kep",
    title: "Biển số lặp, số kép đẹp: 6868, 6688 | Kho biển Tiên Phong",
    desc: "Biển số lặp cặp như 6868, 7979 và số kép như 6688, 8899 đang có trong kho Tiên Phong, có giá tham khảo cho ô tô, xe máy.",
    h1: "Biển số lặp kép",
    lead: "Hai cặp số đứng cạnh nhau: lặp như 68.68 hay kép như 66.88. Đọc có nhịp nên nghe một lần là nhớ.",
    subs: [["Tất cả", "lap-kep"], ["Số lặp, như 68.68", "lap"], ["Số kép, như 66.88", "kep"]],
    chips: [],
    body: [
      ["Số lặp và số kép khác nhau thế nào?", [
        "Số lặp là một cặp được nhắc lại: 6868, 7979, 9595. Số kép là hai đôi số giống nhau đứng liền: 6688, 5599, 3366. Cùng dùng hai chữ số nhưng nhịp đọc khác hẳn.",
        "Số lặp nghe như một câu lặp lại, số kép nghe như hai tiếng ngân dài. Bấm các nút phía trên để xem riêng từng kiểu.",
      ]],
      ["Hai kiểu này có hiếm không?", [
        "Trong 100.000 dãy năm số có 1.710 dãy chứa số lặp và 1.800 dãy chứa số kép. Gộp lại là 3.510 dãy, khoảng 3,5%: nhiều hơn tam hoa một chút nhưng ít hơn một nửa so với nhóm 68, 86.",
        "Nếu chỉ tính bốn số cuối thì mỗi kiểu còn 900 dãy. Lặp hoặc kép nằm ở cuối thường dễ nhận ra hơn khi xe chạy qua.",
      ]],
      ["Chọn cặp số nào?", [
        "Hãy bắt đầu từ cặp bạn thích, rồi mới xét cách ghép. Cặp có nghĩa như 68, 79, 83 hợp với kiểu lặp vì lời chúc được nói hai lần. Các số đẹp đứng riêng như 6, 8, 9 lại hợp với kiểu kép.",
        "Nếu thích hai đôi số ôm lấy nhau như 6886, đó là <a href=\"bien-so-ganh\">biển số gánh</a>, có trang riêng.",
      ]],
    ],
  },
  {
    slug: "bien-so-phat-tai", group: MEANS, name: "Biển phát tài 83, 38", scope: "kind:phat-tai",
    title: "Biển số phát tài 83, 38 đẹp | Kho biển Tiên Phong",
    desc: "Biển số có cặp 83 phát tài, 38 tài phát cho ô tô, xe máy tại Tiên Phong. Xem giá, ý nghĩa và các biến thể 383, 838, 8386.",
    h1: "Biển số phát tài 83, 38",
    lead: "8 gần với “phát”, 3 gần với “tài”. Cặp 83 đọc là phát tài, đảo lại 38 là tài phát.",
    chips: [["Có 83", "83"], ["Có 38", "38"], ["Đuôi 83", "*83"], ["Đuôi 38", "*38"]],
    body: [
      ["Vì sao 83 được gọi là phát tài?", [
        "Số 8 đọc theo âm Hán Việt là “bát”, gần với “phát”. Số 3 là “tam”, gần với “tài”. Đứng cạnh nhau, 83 thành lời chúc mà người làm ăn nào cũng quen: phát tài.",
        "Cặp 38 giữ nguyên hai ý ấy nhưng đổi thứ tự, tài đến trước rồi phát. Dân gian còn gọi 38 là Ông Địa nhỏ, xem thêm ở trang <a href=\"bien-so-ong-dia\">biển Ông Địa</a>.",
      ]],
      ["Những cách ghép đáng tìm", [
        "838 là “phát tài phát”, 383 là “tài phát tài”, cả hai đều đối xứng. Đẹp nhất là 8386, đọc đủ câu “phát tài phát lộc”. Dãy này rất hiếm: chỉ 20 trong 100.000 dãy năm số có 8386.",
        "Nếu ghép thêm 68 hoặc 86, biển có cả tài lẫn lộc, chẳng hạn kiểu số 383.68.",
      ]],
      ["Nhẹ nhàng hơn 68 và 79", [
        "Khoảng 7,3% các dãy năm số có 83 hoặc 38, ngang với nhóm 68 và 86. Nhưng 68, 79 đã quá quen thuộc, còn 83 vẫn cho cảm giác mới mà người nghe hiểu ngay.",
        "Chưa thấy biển ưng ý, bạn để lại con số và ngân sách ở cuối trang để chúng tôi tìm giúp.",
      ]],
    ],
  },
  {
    slug: "bien-so-ong-dia", group: MEANS, name: "Biển Ông Địa 38, 78", scope: "kind:ong-dia",
    title: "Biển số Ông Địa 38, 78 đẹp | Kho biển Tiên Phong",
    desc: "Biển số Ông Địa nhỏ 38 và Ông Địa lớn 78 cho ô tô, xe máy tại Tiên Phong. Xem giá, ý nghĩa dân gian và cách ghép với Thần Tài.",
    h1: "Biển số Ông Địa 38, 78",
    lead: "Dân gian gọi 38 là Ông Địa nhỏ, 78 là Ông Địa lớn. Ông Địa giữ đất, giữ của, thường đi cùng Thần Tài.",
    chips: [["Có 38", "38"], ["Có 78", "78"], ["Có 878", "878"], ["Có 789", "789"]],
    body: [
      ["38 và 78 nghĩa là gì?", [
        "Trong cách gọi dân gian, 38 là Ông Địa nhỏ và 78 là Ông Địa lớn. Nếu Thần Tài mang của đến thì Ông Địa trông coi nhà cửa, nên hai con số này gắn với ý giữ gìn, yên ổn.",
      ]],
      ["Ghép Ông Địa với Thần Tài", [
        "Thần Tài là 39 và 79, chỉ hơn Ông Địa đúng một đơn vị. Vì vậy có những cụm chứa cả hai, như 3839 hay 7879: Ông Địa và Thần Tài đứng cạnh nhau.",
        "Muốn xem riêng nhóm kia, bạn mở trang <a href=\"bien-so-than-tai\">biển Thần Tài</a>.",
      ]],
      ["78 và nỗi ngại số 7", [
        "Có người kiêng 78 vì đọc thành “thất bát”. Người khác lại thích vì gọi là Ông Địa lớn. Đây là chuyện quan niệm của mỗi nhà, không có đúng sai. Nếu còn phân vân, 38 là lựa chọn nhẹ nhàng hơn vì còn có nghĩa “tài phát”.",
      ]],
    ],
  },
  {
    slug: "bien-so-tai-loc", group: MEANS, name: "Biển tài lộc 36, 63", scope: "kind:tai-loc",
    title: "Biển số tài lộc 36, 63 đẹp | Kho biển Tiên Phong",
    desc: "Biển số có cặp 36 tài lộc, 63 lộc tài cho ô tô, xe máy tại Tiên Phong, có giá tham khảo. Xem các biến thể 368, 636, 363.",
    h1: "Biển số tài lộc 36, 63",
    lead: "3 gần với “tài”, 6 gần với “lộc”. Cặp 36 đọc là tài lộc, hợp với người thích ý nghĩa rõ mà không ồn ào.",
    chips: [["Có 36", "36"], ["Có 63", "63"], ["Có 368", "368"], ["Có 636", "636"]],
    body: [
      ["36 và 63 đọc thế nào?", [
        "Theo âm đọc, 36 là “tài lộc”, 63 là “lộc tài”. Hai từ này vốn hay đi đôi trong lời chúc đầu năm nên ai nghe cũng hiểu, không cần giải thích.",
      ]],
      ["368: ba chữ thành một câu", [
        "Thêm số 8 vào sau, 36 thành 368, đọc là “tài lộc phát”. Đặt số 1 ở trước thì có 1368, “sinh tài lộc phát”, một trong những dãy bốn số được nhắc nhiều nhất khi nói về biển đẹp.",
        "Nếu bạn thích phần kết là 68, xem thêm trang <a href=\"bien-so-duoi-68\">biển đuôi 68</a>.",
      ]],
      ["36 cũng là một con số gắn với quê", [
        "36 là mã biển của Thanh Hoá, 63 là một trong các mã của Đồng Tháp sau sáp nhập. Nhiều người xa quê thích có con số này trên xe như một kỷ niệm. Bạn tra mã các tỉnh ở bài <a href=\"ky-hieu-bien-so-34-tinh-thanh\">ký hiệu biển số 34 tỉnh thành</a>.",
      ]],
    ],
  },
  {
    slug: "bien-so-sinh-loc", group: MEANS, name: "Biển sinh lộc 56, 58", scope: "kind:sinh-loc",
    title: "Biển số sinh lộc 56, sinh phát 58 | Kho biển Tiên Phong",
    desc: "Biển số có 56 sinh lộc và 58 sinh phát cho ô tô, xe máy tại Tiên Phong, có giá tham khảo. Xem các biến thể 568, 586, 556, 558.",
    h1: "Biển số sinh lộc 56, sinh phát 58",
    lead: "Số 5 khi đứng trước 6 hoặc 8 được đọc là “sinh”: 56 là sinh lộc, 58 là sinh phát.",
    chips: [["Có 568", "568"], ["Có 586", "586"], ["Có 56", "56"], ["Có 58", "58"]],
    body: [
      ["Vì sao số 5 đọc là “sinh”?", [
        "5 là “ngũ”, gắn với ngũ phúc và sự sinh sôi. Khi đứng trước 6 và 8, người ta đọc thành “sinh lộc”, “sinh phát”, ý là lộc và phát cứ thế nảy nở thêm.",
      ]],
      ["568 và 586", [
        "568 là “sinh lộc phát”, 586 là “sinh phát lộc”. Cả hai đều có cặp 68 hoặc 86 quen thuộc, lại thêm số 5 ở trước khiến câu đọc trọn ý hơn.",
        "Nếu muốn nhấn mạnh chữ “sinh”, có 556 và 558 với hai số 5 đứng đầu.",
      ]],
      ["Một nhóm dễ tìm", [
        "Khoảng 7,9% các dãy năm số có 56 hoặc 58, tức cứ 13 dãy thì có một. Nhờ vậy bạn có thể kén thêm: chọn sê ri mình thích, tránh số 4, số 7, hoặc đặt mức ngân sách rồi lọc tiếp ngay trong trang.",
      ]],
    ],
  },
];
