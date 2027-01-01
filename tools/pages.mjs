// Nội dung các trang theo loại biển và tỉnh thành.
// scope: nhóm lọc cố định của trang, viết như data-quick ở trang chủ.
// Trang theo hai số cuối nằm ở tools/duoi-so.mjs, theo ý nghĩa con số và kiểu lặp ở tools/con-so.mjs,
// theo mức giá ở tools/ngan-sach.mjs.
// chips: [chữ trên nút, từ khoá tìm trong trang]
import { KIND_PAGES } from "./con-so.mjs";
import { TAILS } from "./duoi-so.mjs";
import { BUDGETS } from "./ngan-sach.mjs";

const LIST = [
  {
    slug: "bien-so-tu-quy", group: "Dạng biển", name: "Biển tứ quý", scope: "beauty:Tứ quý",
    title: "Biển số tứ quý đẹp cho ô tô, xe máy | Tiên Phong",
    desc: "Xem biển số tứ quý đang có trong kho Tiên Phong kèm giá. Cách nhận biết tứ quý đầu, tứ quý đuôi và ý nghĩa từng con số.",
    h1: "Biển số tứ quý",
    lead: "Bốn số giống nhau đứng liền, như 888.89 hay 199.99. Nhìn một lần là nhớ, và là một trong những dạng hiếm nhất.",
    chips: [["Tứ quý đuôi 8", "*88.88"], ["Tứ quý đuôi 9", "*99.99"], ["Tứ quý đuôi 5", "*55.55"]],
    body: [
      ["Thế nào là biển tứ quý?", [
        "Tứ quý là bốn chữ số giống nhau đứng liền nhau trong năm số sau dấu gạch. Bốn số ấy có thể nằm cuối, như 188.88, hoặc nằm đầu, như 888.81.",
        "Dạng nằm cuối thường gọi là tứ quý đuôi, dạng nằm đầu gọi là tứ quý đầu. Nhiều người thích tứ quý đuôi vì mắt thường dừng lại ở những số sau cùng.",
      ]],
      ["Biển tứ quý hiếm đến mức nào?", [
        "Có 100.000 dãy năm số từ 000.00 đến 999.99. Trong đó chỉ 180 dãy là tứ quý, tức chưa tới 0,2%. Tính riêng từng con số, mỗi sê ri chỉ có 18 biển tứ quý 8 hay tứ quý 9.",
      ]],
      ["Chọn tứ quý theo con số", [
        "Theo cách đọc dân gian, 6 gần với “lộc”, 8 gần với “phát”, còn 9 gợi trường cửu. Các số khác cũng có nét riêng: 1 là đứng đầu, 2 là có đôi có cặp, 5 là sinh sôi.",
        "Nếu bạn không đặt nặng ý nghĩa, hãy chọn số gắn với mình, như ngày sinh hay con số may mắn của gia đình. Biển tứ quý nào cũng dễ nhớ.",
      ]],
    ],
  },
  {
    slug: "bien-so-tam-hoa", group: "Dạng biển", name: "Biển tam hoa", scope: "beauty:Tam hoa",
    title: "Biển số tam hoa 666, 888, 999 | Kho biển Tiên Phong",
    desc: "Biển số tam hoa cho ô tô và xe máy, có giá tham khảo. Lọc nhanh theo tam hoa 666, 888, 999, tỉnh thành và ngân sách.",
    h1: "Biển số tam hoa",
    lead: "Ba số giống nhau đứng liền, như 686.66 hay 899.95. Đủ nổi bật để nhớ ngay, mà vẫn có nhiều biển để bạn lựa chọn.",
    chips: [["Tam hoa 666", "666"], ["Tam hoa 888", "888"], ["Tam hoa 999", "999"], ["Tam hoa 555", "555"]],
    body: [
      ["Thế nào là biển tam hoa?", [
        "Tam hoa là ba chữ số giống nhau đứng liền nhau trong năm số sau dấu gạch. Ba số có thể ở đầu như 888.35, ở giữa như 199.95, hoặc ở cuối như 319.99.",
        "Tam hoa ở cuối, còn gọi là tam hoa đuôi, dễ đọc nhất vì kết thúc bằng một nhịp lặp. Tam hoa ở đầu thì hợp khi hai số cuối cũng đẹp, chẳng hạn 888.68.",
      ]],
      ["Tam hoa khác tứ quý ở đâu?", [
        "Tứ quý có bốn số giống nhau, tam hoa có ba. Trong 100.000 dãy năm số có 2.610 dãy tam hoa, khoảng 2,6%, nhiều hơn tứ quý hơn mười lần. Nhờ vậy bạn có nhiều lựa chọn hơn về đầu biển và mức giá.",
      ]],
      ["Nên nhìn cả hai số còn lại", [
        "Cùng là tam hoa 888, biển đi kèm 68 hay 99 sẽ cho cảm giác khác với hai số rời. Khi so sánh hai biển, bạn thử đọc to cả năm số: biển nào thuận miệng hơn thường dễ nhớ hơn.",
        "Bấm vào từng biển để xem ý nghĩa của cả dãy và hình minh hoạ biển gắn trên xe.",
      ]],
    ],
  },
  {
    slug: "bien-so-loc-phat", group: "Ý nghĩa số", name: "Biển lộc phát 68, 86", scope: "beauty:Lộc phát",
    title: "Biển số lộc phát 68, 86 đẹp | Kho biển Tiên Phong",
    desc: "Kho biển số lộc phát 68 và phát lộc 86 cho ô tô, xe máy, có giá tham khảo. Tìm nhanh đuôi 68, đuôi 86, 6868, 8686.",
    h1: "Biển số lộc phát 68, 86",
    lead: "Biển có cặp 68 hoặc 86, đọc gần với “lộc phát” và “phát lộc”. Lựa chọn quen thuộc của người làm kinh doanh.",
    chips: [["Đuôi 68", "*68"], ["Đuôi 86", "*86"], ["Có 688", "688"], ["Có 866", "866"]],
    body: [
      ["Vì sao 68 gọi là lộc phát?", [
        "Số 6 đọc theo âm Hán Việt là “lục”, gần với “lộc”. Số 8 đọc là “bát”, gần với “phát”. Ghép lại, 68 thành “lộc phát”, còn 86 thành “phát lộc”.",
        "Đây là cách đọc dân gian, không phải quy tắc. Nhưng vì ai cũng hiểu, biển 68 và 86 dễ tạo thiện cảm khi bạn đi gặp khách hàng, đối tác.",
      ]],
      ["Đuôi 68 hay đuôi 86?", [
        "Hai số cuối là phần được đọc sau cùng nên dễ đọng lại. Đuôi 68 kết ở “phát”, đuôi 86 kết ở “lộc”. Có người chọn 68 vì thuận miệng, có người chọn 86 vì muốn giữ lộc ở cuối.",
        "Nếu cặp 68 nằm ở giữa, bạn nên nhìn thêm hai số cuối, chẳng hạn 968.99 kết bằng trường cửu.",
      ]],
      ["Những biến thể đáng chú ý", [
        "Lặp cặp như 68.68 hay 86.86 đọc rất thuận. Dạng 686 và 868 vừa có lộc phát vừa có phát lộc, lại đối xứng. Khoảng 7,3% các dãy năm số có cặp 68 hoặc 86, nên bạn có thể kén thêm về đầu biển và các số đi kèm.",
      ]],
    ],
  },
  {
    slug: "bien-so-than-tai", group: "Ý nghĩa số", name: "Biển thần tài 39, 79", scope: "beauty:Thần tài",
    title: "Biển số thần tài 39, 79 đẹp | Kho biển Tiên Phong",
    desc: "Biển số thần tài 39 và 79 cho ô tô, xe máy đang có trong kho Tiên Phong. Xem giá, ý nghĩa và hỏi nhanh qua Zalo.",
    h1: "Biển số thần tài 39, 79",
    lead: "Dân gian gọi 39 là Thần Tài nhỏ, 79 là Thần Tài lớn. Hai cặp số được nhiều người buôn bán ưa thích.",
    chips: [["Đuôi 79", "*79"], ["Đuôi 39", "*39"], ["Có 939", "939"], ["Có 979", "979"]],
    body: [
      ["39 và 79 nghĩa là gì?", [
        "Trong cách gọi dân gian, 39 là Thần Tài nhỏ và 79 là Thần Tài lớn. Hai con số này gắn với mong muốn buôn may bán đắt, nên hay gặp trên biển xe của người kinh doanh.",
        "Đọc theo từng số, 3 gần với “tài”, còn 9 gợi sự bền lâu. Cặp 39 vì thế cũng được hiểu là tài lộc lâu dài.",
      ]],
      ["Chọn 39 hay 79?", [
        "79 thường được nhắc đến nhiều hơn vì là Thần Tài lớn. 39 lại có lợi thế là hợp với nhiều kiểu lặp đẹp như 39.39 hay 339.39. Bạn có thể thử cả hai rồi so theo đầu biển và ngân sách.",
      ]],
      ["Kết hợp với các số khác", [
        "Biển thần tài đẹp hơn khi ba số đứng trước cũng có ý nghĩa: 686.79 có cả lộc phát lẫn thần tài, 999.79 có thêm tam hoa. Khoảng 7,9% các dãy năm số chứa 39 hoặc 79, nên bạn cứ thoải mái so sánh.",
      ]],
    ],
  },
  {
    slug: "bien-so-ganh", group: "Dạng biển", name: "Biển số gánh", scope: "beauty:Gánh",
    title: "Biển số gánh đẹp, số đối xứng | Kho biển Tiên Phong",
    desc: "Biển số gánh là gì, vì sao dễ nhớ và những biển số gánh đang có trong kho Tiên Phong cho ô tô, xe máy.",
    h1: "Biển số gánh",
    lead: "Hai số ngoài ôm lấy hai số trong, như 8998 hay 6886. Đọc xuôi hay đọc ngược đều như nhau.",
    chips: [["Đầu 99", "99*"], ["Đầu 30", "30*"], ["Có 99", "99"], ["Có 88", "88"]],
    body: [
      ["Biển số gánh là gì?", [
        "Số gánh có hai số giống nhau ở ngoài và hai số giống nhau ở trong, như người gánh hai đầu cân nhau. Ví dụ dãy 955.99 có 9559 ở đầu, dãy 089.98 có 8998 ở cuối.",
        "Bạn có thể gặp số gánh ở bốn số đầu hoặc bốn số cuối. Gánh ở cuối dễ nhận ra hơn khi xe chạy qua.",
      ]],
      ["Vì sao nhiều người thích số gánh?", [
        "Sự cân xứng giúp mắt nhận ra ngay và trí nhớ giữ được lâu. Số gánh cũng thường được hiểu là cân bằng, vững vàng, hợp với người thích sự gọn gàng thay vì con số quá nổi.",
      ]],
      ["Số gánh có hiếm không?", [
        "Chỉ 1.800 trong 100.000 dãy năm số có dạng gánh với hai số khác nhau, tức 1,8%, ít hơn cả tam hoa. Nếu thấy biển gánh có đúng cặp số mình thích, bạn nên hỏi sớm để biết biển còn hay không.",
      ]],
    ],
  },
  {
    slug: "bien-so-o-to-dep", group: "Loại xe", name: "Biển ô tô", scope: "vehicle:Ô tô",
    title: "Biển số ô tô đẹp, có giá tham khảo | Tiên Phong",
    desc: "Kho biển số ô tô đẹp: lộc phát, thần tài, tam hoa, tứ quý. Lọc theo tỉnh thành, ngân sách và xem biển gắn thử trên xe.",
    h1: "Biển số ô tô đẹp",
    lead: "Biển ô tô Hà Nội, Bắc Ninh, TP HCM với đủ dạng số. Bấm vào biển để xem giá, ý nghĩa và hình biển gắn trên xe.",
    chips: [["Đuôi 68", "*68"], ["Đuôi 79", "*79"], ["Đuôi 99", "*99"], ["Có 888", "888"]],
    body: [
      ["Đọc một biển số ô tô", [
        "Với biển 30D-978.99, hai số đầu là mã tỉnh thành, chữ cái là sê ri, năm số sau dấu gạch là số thứ tự. Phần được gọi là “số đẹp” nằm ở năm số này.",
        "Trong kho của Tiên Phong, các sê ri A, B, C, D và nhiều chữ khác đều xếp chung là biển ô tô. Riêng sê ri H được xếp vào biển vàng.",
      ]],
      ["Chọn biển theo ba bước", [
        "Trước hết, chọn tỉnh thành phù hợp. Tiếp theo, đặt mức ngân sách trong bộ lọc để danh sách gọn lại. Cuối cùng, chọn dạng số bạn thích: lộc phát, thần tài, tam hoa hay số gánh.",
        "Nếu muốn tránh số 4 hoặc số 7, bộ lọc có sẵn mục “Tránh số”.",
      ]],
      ["Trước khi quyết định", [
        "Giá và tình trạng trên web để tham khảo. Bạn lưu vài biển ưng ý bằng hình trái tim, gửi cả danh sách qua Zalo, Tiên Phong sẽ xác nhận biển còn hay không và hướng dẫn thủ tục theo đúng trường hợp của bạn.",
      ]],
    ],
  },
  {
    slug: "bien-so-xe-may-dep", group: "Loại xe", name: "Biển xe máy", scope: "vehicle:Xe máy",
    title: "Biển số xe máy đẹp, có giá tham khảo | Tiên Phong",
    desc: "Kho biển số xe máy đẹp với các dạng tam hoa, tứ quý, lộc phát, thần tài. Xem giá và hình biển gắn thử trên xe máy.",
    h1: "Biển số xe máy đẹp",
    lead: "Biển năm số cho xe máy, từ tam hoa, tứ quý đến lộc phát, thần tài. Bấm vào biển để xem số gắn thử trên xe.",
    chips: [["Đuôi 68", "*68"], ["Đuôi 99", "*99"], ["Có 888", "888"], ["Có 999", "999"]],
    body: [
      ["Đọc một biển số xe máy", [
        "Biển xe máy có hai hàng. Hàng trên là mã tỉnh thành và sê ri, ví dụ 99-AA. Hàng dưới là năm số, ví dụ 529.99. Biển đẹp hay không chủ yếu nhìn vào hàng dưới.",
        "Biển xe máy trong kho của Tiên Phong hiện là các sê ri hai chữ cái.",
      ]],
      ["Dạng số nào hợp với xe máy?", [
        "Biển xe máy nhỏ và nằm ở đuôi xe, nên những dãy có nhịp lặp rõ sẽ dễ đọc hơn: tam hoa đuôi như 529.99, hoặc lặp cặp như 68.68. Nếu thích ý nghĩa, bạn có thể chọn lộc phát 68 hay thần tài 79.",
      ]],
      ["Chọn biển đôi cho ô tô và xe máy", [
        "Nhiều gia đình muốn xe máy có số giống hoặc gần giống biển ô tô. Bạn gõ năm số hoặc hai số cuối vào ô tìm kiếm để xem kho có biển trùng đuôi không, hoặc để lại yêu cầu để Tiên Phong tìm giúp.",
      ]],
    ],
  },
  {
    slug: "bien-so-dep-ha-noi", group: "Tỉnh thành", name: "Biển số Hà Nội", scope: "region:Hà Nội",
    title: "Biển số đẹp Hà Nội đầu 30 | Kho biển Tiên Phong",
    desc: "Biển số đẹp Hà Nội đầu 30B, 30C, 30D, 30N đang có trong kho Tiên Phong, có giá tham khảo. Lọc theo dạng số và ngân sách.",
    h1: "Biển số đẹp Hà Nội",
    lead: "Các biển mã Hà Nội trong kho Tiên Phong. Chọn theo sê ri, dạng số hoặc ngân sách, rồi nhắn Zalo để được xác nhận.",
    chips: [["Đầu 30D", "30D*"], ["Đầu 30C", "30C*"], ["Đầu 30N", "30N*"], ["Đầu 30B", "30B*"]],
    body: [
      ["Mã biển số Hà Nội", [
        "Hà Nội dùng các mã 29, 30, 31, 32, 33 và 40. Trên ô tô, chữ cái ngay sau mã là sê ri, ví dụ 30D hay 30N. Cùng một dãy số nhưng khác sê ri là hai biển khác nhau.",
      ]],
      ["Chọn sê ri nào?", [
        "Sê ri không làm thay đổi ý nghĩa của năm số phía sau, nhưng ảnh hưởng đến cảm giác khi đọc cả biển. Có người thích sê ri trùng chữ cái đầu của tên mình, có người thích sê ri mới.",
        "Bấm các nút đầu biển phía trên để xem riêng từng sê ri đang có.",
      ]],
      ["Chưa thấy biển ưng ý?", [
        "Bạn để lại con số mong muốn, sê ri và ngân sách ở cuối trang. Tiên Phong sẽ tìm trong nguồn biển hoặc tư vấn hướng đấu giá, và báo lại qua Zalo hay điện thoại.",
      ]],
    ],
  },
  {
    slug: "bien-so-dep-bac-ninh", group: "Tỉnh thành", name: "Biển số Bắc Ninh", scope: "region:Bắc Ninh",
    title: "Biển số đẹp Bắc Ninh đầu 99, 98 | Kho biển Tiên Phong",
    desc: "Kho biển số đẹp Bắc Ninh đầu 99A, 99B, 98A cho ô tô và 99AA, 99AB, 99AC cho xe máy. Có giá tham khảo, hỏi nhanh qua Zalo.",
    h1: "Biển số đẹp Bắc Ninh",
    lead: "Bắc Ninh là khu vực có nhiều biển nhất trong kho Tiên Phong, gồm cả ô tô và xe máy, đầu 99 và đầu 98.",
    chips: [["Đầu 99B", "99B*"], ["Đầu 98A", "98A*"], ["Đầu 99AA", "99AA*"], ["Đầu 99AB", "99AB*"]],
    body: [
      ["Mã biển số Bắc Ninh", [
        "Bắc Ninh dùng mã 99. Sau khi hợp nhất với Bắc Giang từ tháng 7 năm 2025, mã 98 của Bắc Giang cũng thuộc tỉnh Bắc Ninh mới. Vì thế bộ lọc trên web gộp cả hai mã vào một mục.",
      ]],
      ["Lợi thế của đầu 99", [
        "Bản thân mã 99 đã là hai số 9 liền nhau, dân gian hiểu là trường cửu. Khi năm số phía sau cũng có 9, cả biển rất liền mạch, chẳng hạn 99B-838.99 hay 99AA-529.99.",
        "Đầu 98 đọc theo ý “bền phát”, đi đẹp với các đuôi 68, 86, 99.",
      ]],
      ["Xem biển trực tiếp với Tiên Phong", [
        "Bạn lưu các biển thích bằng hình trái tim rồi gửi cả danh sách qua Zalo. Tiên Phong sẽ xác nhận biển còn hay không, báo giá mới nhất và hẹn bàn giao.",
      ]],
    ],
  },
  {
    slug: "bien-so-dep-tp-hcm", group: "Tỉnh thành", name: "Biển số TP HCM", scope: "region:TP HCM",
    title: "Biển số đẹp TP HCM đầu 50, 51 | Kho biển Tiên Phong",
    desc: "Biển số đẹp TP HCM đầu 51L, 51M, 50H trong kho Tiên Phong, có giá tham khảo. Nhận tìm biển Sài Gòn theo yêu cầu.",
    h1: "Biển số đẹp TP HCM",
    lead: "Các biển mã TP HCM đang có trong kho. Nếu chưa thấy số ưng ý, bạn để lại yêu cầu để Tiên Phong tìm giúp.",
    chips: [["Đầu 51L", "51L*"], ["Đầu 51M", "51M*"], ["Đầu 50H", "50H*"]],
    body: [
      ["Mã biển số TP HCM", [
        "TP HCM dùng mã 41 và các mã từ 50 đến 59. Sau khi hợp nhất từ tháng 7 năm 2025, thành phố có thêm mã 61 của Bình Dương và 72 của Bà Rịa – Vũng Tàu.",
      ]],
      ["Biển vàng đầu 50H", [
        "Trong kho có một số biển vàng sê ri H. Biển vàng dành cho xe kinh doanh vận tải, khác với biển trắng của xe cá nhân. Bạn nhớ cho Tiên Phong biết mục đích sử dụng xe để được tư vấn đúng loại.",
      ]],
      ["Tìm biển theo yêu cầu", [
        "Bạn gửi hai số cuối mong muốn, loại xe và ngân sách ở cuối trang. Càng rõ về con số và mức giá, Tiên Phong càng dễ tìm đúng biển cho bạn.",
      ]],
    ],
  },
  ...KIND_PAGES,
  ...BUDGETS,
  ...TAILS,
];

// Xếp theo nhóm, đúng thứ tự trong menu
const GROUPS = ["Dạng biển", "Ý nghĩa số", "Loại xe", "Tỉnh thành", "Ngân sách", "Đuôi số"];
export const PAGES = GROUPS.flatMap((g) => LIST.filter((p) => p.group === g));
