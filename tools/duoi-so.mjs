// Nội dung các trang theo hai số cuối, cấu trúc như trong tools/pages.mjs.
// Số dãy trong bài đếm từ 100.000 dãy năm số (000.00 đến 999.99).
const tail = (so, { desc, lead, chips, body }) => ({
  slug: `bien-so-duoi-${so}`, group: "Đuôi số", name: `Biển đuôi ${so}`, scope: `tail:${so}`,
  title: `Biển số đuôi ${so} đẹp cho ô tô, xe máy | Tiên Phong`,
  h1: `Biển số đuôi ${so}`, desc, lead, body,
  chips: chips.map((x) => [`Đuôi ${x}`, `*${x}`]),
});

export const TAILS = [
  tail("99", {
    desc: "Biển số đuôi 99 đang có trong kho Tiên Phong, có giá tham khảo. Xem nhanh đuôi 999, 899, 599 và ý nghĩa trường cửu của cặp số 99.",
    lead: "Hai số 9 ở cuối, dân gian hiểu là trường cửu, bền vững lâu dài. Hợp với nhiều kiểu số đứng trước.",
    chips: ["999", "899", "599", "699"],
    body: [
      ["Đuôi 99 có ý nghĩa gì?", [
        "Số 9 đọc theo âm Hán Việt là “cửu”, gợi sự trường cửu. Hai số 9 đứng liền nhau được hiểu là bền lâu, hợp với người định gắn bó lâu dài với biển.",
        "9 cũng là chữ số lớn nhất. Nhiều người thích đuôi 99 đơn giản vì cảm giác trọn vẹn khi đọc đến cuối biển.",
      ]],
      ["Chọn ba số đứng trước", [
        "Nếu số thứ ba cũng là 9, bạn có tam hoa đuôi 999. Trong 1.000 dãy kết thúc bằng 99 chỉ có 90 dãy như vậy, cộng thêm 9 dãy tứ quý đuôi 9999.",
        "Các đuôi 899, 699, 599 không phải tam hoa nhưng vẫn có nghĩa riêng: 8 gần với “phát”, 6 gần với “lộc”, 5 gợi sinh sôi.",
      ]],
      ["Đi cùng đầu biển 99 của Bắc Ninh", [
        "Mã tỉnh Bắc Ninh cũng là 99, nên biển đầu 99 đuôi 99 có số 9 ở cả hai đầu, rất dễ nhận ra. Bạn xem riêng nhóm này ở trang <a href=\"bien-so-dep-bac-ninh\">biển số đẹp Bắc Ninh</a>.",
      ]],
    ],
  }),
  tail("88", {
    desc: "Biển số đuôi 88 cho ô tô, xe máy đang có trong kho Tiên Phong. Xem nhanh đuôi 888, 688, 588, kèm giá và ý nghĩa song phát.",
    lead: "Hai số 8 liền nhau, gọi là song phát. Dáng số tròn, cân đối, nhìn từ xa vẫn đọc được.",
    chips: ["888", "688", "588", "988"],
    body: [
      ["Đuôi 88 có ý nghĩa gì?", [
        "Số 8 đọc là “bát”, gần với “phát”. Hai số 8 là song phát, phát nhân đôi. Đây là cách đọc dân gian, được người kinh doanh ưa chuộng vì nghe là hiểu ngay.",
      ]],
      ["888, 688 hay 588?", [
        "Đuôi 888 là tam hoa, chỉ có 90 dãy trong 100.000 dãy năm số, chưa kể 9 dãy tứ quý đuôi 8888. Ai thích nhịp lặp rõ ràng thì nên xem nhóm này trước.",
        "688 đọc thành “lộc phát phát”, 588 là “sinh phát phát”. Cả hai đều thuận miệng. Muốn so giá và ý nghĩa, bạn lưu vài biển rồi đặt cạnh nhau.",
      ]],
      ["Khi nào nên chọn đuôi 88?", [
        "Chữ số 8 đối xứng cả trên dưới lẫn trái phải, nên cặp 88 trông cân trên cả biển dài của ô tô lẫn biển vuông của xe máy. Nếu bạn cần một biển mà người khác liếc qua là nhớ, đây là lựa chọn an toàn.",
      ]],
    ],
  }),
  tail("79", {
    desc: "Biển số đuôi 79 Thần Tài lớn cho ô tô, xe máy, có giá tham khảo. Xem nhanh đuôi 679, 579, 879, 979 trong kho Tiên Phong.",
    lead: "Dân gian gọi 79 là Thần Tài lớn. Đuôi 79 là một trong những đuôi được người buôn bán tìm nhiều.",
    chips: ["679", "579", "879", "979"],
    body: [
      ["Vì sao đuôi 79 được gọi là Thần Tài lớn?", [
        "Cách gọi này đến từ dân gian: 39 là Thần Tài nhỏ, 79 là Thần Tài lớn. Không có quy tắc nào bắt buộc, nhưng ai làm kinh doanh gần như đều biết, nên biển đuôi 79 dễ thành câu chuyện mở đầu khi gặp khách.",
      ]],
      ["Ghép ba số đứng trước thế nào?", [
        "679 có lộc đứng trước Thần Tài, 879 có phát đứng trước, 579 gợi tài lộc sinh sôi. Riêng đuôi 7979 lặp đủ cặp, cả 100.000 dãy năm số chỉ có 10.",
        "Nếu ngại số 7 vì quen gọi là “thất”, bạn có thể xem <a href=\"bien-so-duoi-39\">đuôi 39</a>: vẫn là Thần Tài mà không có số 7.",
      ]],
      ["Đuôi 79 khác biển có số 79 ở giữa", [
        "Trang này chỉ gồm các biển kết thúc bằng 79, vì hai số cuối là phần người nghe nhớ lâu nhất. Muốn xem cả biển có 39 hoặc 79 ở vị trí khác, bạn mở trang <a href=\"bien-so-than-tai\">biển thần tài</a>.",
      ]],
    ],
  }),
  tail("68", {
    desc: "Biển số đuôi 68 lộc phát đang có trong kho Tiên Phong, có giá tham khảo. Xem nhanh đuôi 968, 568, 868, 368 cho ô tô, xe máy.",
    lead: "Lộc trước, phát sau. Đuôi 68 là cách kết biển quen thuộc nhất với người làm ăn.",
    chips: ["968", "568", "868", "368"],
    body: [
      ["Đuôi 68 đọc thế nào?", [
        "6 là “lục”, gần với “lộc”; 8 là “bát”, gần với “phát”. Đọc liền thành “lộc phát”. Vì nằm cuối biển nên đây là hai tiếng người nghe nhớ nhất khi bạn đọc số xe.",
      ]],
      ["Chọn số đứng ngay trước 68", [
        "Chỉ đổi một chữ số là ý đã khác: 568 là “sinh lộc phát”, 368 là “tài lộc phát”, 968 là “bền lộc phát”, còn 868 thành “phát lộc phát” và đọc xuôi ngược như nhau.",
        "Lặp đủ cặp thì có 6868, cả 100.000 dãy năm số chỉ có 10 dãy. Dạng gánh 8668 cũng có đúng 10.",
      ]],
      ["Nên xem bao nhiêu biển trước khi chọn?", [
        "Cứ 100 dãy số thì có một dãy kết thúc bằng 68, nên bạn không cần vội với biển đầu tiên. Hãy so ba điều: ba số đứng trước, đầu biển và giá. Nếu thích lộc đứng cuối, xem thêm <a href=\"bien-so-duoi-86\">đuôi 86</a>.",
      ]],
    ],
  }),
  tail("86", {
    desc: "Biển số đuôi 86 phát lộc cho ô tô, xe máy tại Tiên Phong, có giá tham khảo. Xem nhanh đuôi 686, 886, 586, 986.",
    lead: "Đuôi 86 đọc gần với “phát lộc”. Cùng hai con số với 68 nhưng lộc nằm ở cuối.",
    chips: ["586", "986", "686", "886"],
    body: [
      ["Đuôi 86 có ý nghĩa gì?", [
        "8 gần với “phát”, 6 gần với “lộc”, ghép lại là “phát lộc”. Người chọn 86 thường giải thích rằng làm ăn phát đạt rồi lộc ở lại sau cùng, tức là giữ được thành quả.",
      ]],
      ["Những đuôi 86 đáng chú ý", [
        "686 là “lộc phát lộc”, đối xứng quanh số 8. 886 có hai chữ phát đi trước. 986 đọc thành “bền phát lộc”, còn 586 là “sinh phát lộc”.",
        "Muốn hiếm hơn nữa thì có 8686 lặp cặp và 6886 dạng gánh, mỗi dạng chỉ 10 dãy trong 100.000.",
      ]],
      ["86 và 68: có cần phân vân?", [
        "Hai đuôi có ý nghĩa gần như nhau, khác ở thứ tự. Khi cùng ngân sách, bạn nên để ba số đứng trước quyết định, và thử đọc to cả biển vài lần. Xem song song ở trang <a href=\"bien-so-duoi-68\">biển đuôi 68</a>.",
      ]],
    ],
  }),
  tail("66", {
    desc: "Biển số đuôi 66 song lộc cho ô tô, xe máy trong kho Tiên Phong, có giá tham khảo. Xem nhanh đuôi 666, 866, 366, 566.",
    lead: "Hai số 6 liền nhau, gọi là song lộc. Nét số mềm, dễ đọc, và là lựa chọn khác với 68 quen thuộc.",
    chips: ["666", "866", "366", "566"],
    body: [
      ["Đuôi 66 có ý nghĩa gì?", [
        "Số 6 đọc gần với “lộc”, hai số 6 là song lộc, lộc nhân đôi. Với người thích 68 nhưng muốn khác số đông, đuôi 66 giữ được ý lộc mà vẫn có nét riêng.",
      ]],
      ["Ghép với số đứng trước", [
        "866 là “phát lộc lộc”, 366 là “tài lộc lộc”, 566 là “sinh lộc lộc”. Đuôi 666 là tam hoa, có 90 dãy trong 100.000, thêm 9 dãy tứ quý đuôi 6666.",
      ]],
      ["Có nên ngại đuôi 666?", [
        "Trong văn hoá phương Tây, 666 đôi khi gắn với điều không may. Ở Việt Nam, cách hiểu phổ biến lại là ba lần lộc. Nếu bạn hoặc người nhà thấy băn khoăn, chọn 866 hay 366 là yên tâm nhất, vì biển số nên khiến cả nhà thấy vui.",
      ]],
    ],
  }),
  tail("89", {
    desc: "Biển số đuôi 89 phát bền cho ô tô, xe máy tại Tiên Phong, có giá tham khảo. Xem nhanh đuôi 889, 989, 689, 389 và dãy 6789.",
    lead: "Hai chữ số lớn nhất theo thứ tự tăng dần. Đuôi 89 được hiểu là phát đạt và bền lâu.",
    chips: ["889", "989", "689", "389"],
    body: [
      ["Đuôi 89 có ý nghĩa gì?", [
        "8 gần với “phát”, 9 gợi trường cửu, nên 89 được đọc là phát bền. Hai số tăng dần cũng tạo cảm giác đi lên, điều nhiều người muốn thấy ở cuối biển xe.",
      ]],
      ["89 và dãy số tiến", [
        "Đuôi 89 là phần kết của những dãy tiến đẹp nhất. Đuôi 789 có 100 dãy trong 100.000, đuôi 6789 có 10, và sảnh năm số 567.89 chỉ có một dãy duy nhất cho mỗi sê ri.",
      ]],
      ["Hợp với ai?", [
        "89 cũng là năm sinh của nhiều chủ xe sinh năm 1989, nên đuôi này vừa có nghĩa vừa là dấu riêng. Nếu ba số đứng trước cũng có 8 hoặc 9, cả biển sẽ liền mạch hơn, như 889 hay 989.",
        "Thích số 8 đứng cuối, bạn xem <a href=\"bien-so-duoi-98\">đuôi 98</a>.",
      ]],
    ],
  }),
  tail("98", {
    desc: "Biển số đuôi 98 bền phát cho ô tô, xe máy tại Tiên Phong, có giá tham khảo. Xem nhanh đuôi 698, 998, 898 và dạng gánh 8998.",
    lead: "Bền đi trước, phát theo sau. Cùng hai con số với 89 nhưng chữ phát nằm ở cuối.",
    chips: ["698", "998", "898"],
    body: [
      ["Đuôi 98 có ý nghĩa gì?", [
        "9 gợi bền lâu, 8 gần với “phát”. 98 vì thế được đọc là bền phát: làm ăn bền vững rồi phát đạt. Đây cũng là đuôi quen với người sinh năm 1998.",
      ]],
      ["Các dạng đáng tìm", [
        "898 là “phát bền phát”, đọc xuôi ngược như nhau. 998 có hai số 9 làm nền. Dạng gánh 8998 hiếm hơn hẳn: 10 dãy trong 100.000, bằng với dạng lặp 9898.",
        "Nếu thích sự đối xứng, bạn xem thêm trang <a href=\"bien-so-ganh\">biển số gánh</a>.",
      ]],
      ["Chọn đuôi 98 thế nào?", [
        "Hãy bắt đầu từ hai số cuối có nghĩa, rồi mới xét ba số đứng trước. Đuôi 98 đã có đủ cả 9 và 8, nên số thứ ba là 6, 8 hay 9 đều đọc thuận. Đặt thêm mức ngân sách trong bộ lọc để danh sách gọn lại.",
      ]],
    ],
  }),
  tail("55", {
    desc: "Biển số đuôi 55, 555 cho ô tô, xe máy đang có trong kho Tiên Phong, có giá tham khảo. Ý nghĩa song ngũ, ngũ phúc và cách chọn.",
    lead: "Hai số 5 liền nhau, gợi ngũ phúc và sự sinh sôi. Đẹp nhất là khi kéo dài thành 555.",
    chips: ["555", "9555", "8555", "3555"],
    body: [
      ["Đuôi 55 có ý nghĩa gì?", [
        "Số 5 gắn với ngũ phúc, và khi đứng trước số khác thường được đọc là “sinh”. Hai số 5 là song ngũ, gợi sự sinh sôi nảy nở.",
      ]],
      ["Tam hoa 555: lựa chọn cân đối", [
        "Cùng là tam hoa, mỗi con số đều có đúng 90 dãy kết thúc bằng ba số giống nhau. Vậy 555 hiếm ngang 888 hay 999. Nếu bạn cần một biển tam hoa đuôi dễ nhớ mà không nhất thiết phải là 8 hay 9, 555 rất đáng xem.",
      ]],
      ["Ghép số đứng trước", [
        "Với đuôi 555 chỉ còn hai số phía trước. 8 và 9 đứng trước cho cảm giác mạnh, 3 gần với “tài”. Nếu số đó cũng là 5, bạn có tứ quý đuôi 5555, chỉ 9 dãy trong 100.000. Xem thêm trang <a href=\"bien-so-tam-hoa\">biển tam hoa</a>.",
      ]],
    ],
  }),
  tail("39", {
    desc: "Biển số đuôi 39 Thần Tài nhỏ cho ô tô, xe máy tại Tiên Phong, có giá tham khảo. Xem nhanh đuôi 939, 839, 539 và dạng lặp 3939.",
    lead: "Dân gian gọi 39 là Thần Tài nhỏ. Có ý nghĩa tài lộc mà không có số 4 hay số 7.",
    chips: ["939", "839", "539"],
    body: [
      ["Đuôi 39 có ý nghĩa gì?", [
        "39 là Thần Tài nhỏ theo cách gọi dân gian. Đọc riêng từng số, 3 gần với “tài”, 9 là bền lâu, nên 39 còn được hiểu là tiền tài bền vững.",
      ]],
      ["Những đuôi 39 dễ nhớ", [
        "939 đối xứng quanh số 3. 839 có “phát tài” nằm sẵn trong hai số 83. Dạng lặp 3939 và dạng gánh 9339 mỗi loại có 10 dãy trong 100.000.",
      ]],
      ["Chọn 39 hay 79?", [
        "Nếu bạn muốn Thần Tài mà vẫn tránh số 7, 39 là câu trả lời. Nếu muốn cái tên “Thần Tài lớn”, bạn xem trang <a href=\"bien-so-duoi-79\">biển đuôi 79</a>. Cả hai đều chiếm đúng 1% số dãy, nên độ hiếm ngang nhau.",
      ]],
    ],
  }),
];
