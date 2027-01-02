// Câu mở đầu viết tay cho từng tập: [chữ trên hình (dòng *...* là số lớn), câu đọc, câu dẫn, tiêu đề cảnh dẫn]
// Câu đọc viết số bằng chữ. Thứ tự theo phần 1, 2, 3... của mỗi chủ đề trong tap.json.
export const MO = {
  'Tứ quý': [
    [['Xe máy có', '*5555*', 'các bác thấy', 'bao giờ chưa?'], 'Xe máy có bốn số năm liền nhau, các bác thấy bao giờ chưa?', 'Bốn số giống nhau đứng liền, nhìn một lần là nhớ.', ['Bốn số giống nhau', 'đứng liền một mạch']],
  ],
  'Lặp và kép, xe máy': [
    [['Biển xe máy', '*6699*', 'nhìn một lần', 'có nhớ không?'], 'Biển xe máy nhìn một lần mà nhớ luôn, các bác có thích không?', 'Số đi theo cặp thì dễ đọc, dễ nhớ.', ['Số đi theo cặp,', 'nhìn là nhớ']],
    [['Gửi xe ở bãi,', '*6688*', 'có dễ tìm', 'hơn không?'], 'Gửi xe trong bãi đông, biển số đi theo cặp có dễ tìm hơn không các bác?', 'Mỗi biển trong tập này đều có hai cặp số.', ['Hai cặp số', 'trên một biển']],
    [['Cặp số lặp', '*3939*', 'các bác thích', 'cặp nào?'], 'Cặp số lặp hai lần trên xe máy, các bác thích cặp nào?', 'Cặp lặp thì đọc rất thuận miệng.', ['Cặp số lặp lại,', 'đọc thuận miệng']],
  ],
  'Đuôi 79, xe máy': [
    [['Đi xe máy', '*79*', 'cũng có', 'đuôi đẹp chứ?'], 'Đi xe máy mà muốn có đuôi bảy chín thì chọn số nào?', 'Dân gian gọi bảy chín là Thần Tài lớn.', ['Xe máy', 'đuôi 79']],
  ],
  'Đuôi 88, xe máy': [
    [['Mê số tám,', '*888*', 'xe máy chọn', 'biển nào?'], 'Bác nào mê số tám, xe máy chọn biển nào bây giờ?', 'Tập này biển nào cũng kết thúc bằng ba số tám.', ['Kết thúc bằng', 'ba số 8']],
  ],
  'Tam hoa ở cuối, xe máy': [
    [['Ba số chín', '*999*', 'khó nhất là', 'hai số đầu'], 'Cùng là ba số chín ở cuối, các bác chọn hai số đầu thế nào?', 'Đuôi giống nhau, nên hai số đầu mới tạo ra khác biệt.', ['Cùng ba số cuối,', 'khác hai số đầu']],
    [['Ba số cuối', '*999*', 'giống nhau,', 'số nào dễ đọc?'], 'Xe máy có ba số cuối giống nhau, chọn sao cho dễ đọc?', 'Các bác thử đọc to cả năm số, số nào trôi nhất là hợp mình.', ['Đọc thử thành tiếng', 'rồi hãy chọn']],
    [['Chỉ khác nhau', '*2*', 'con số đầu,', 'chọn biển nào?'], 'Năm biển chỉ khác nhau hai con số đầu, các bác chọn biển nào?', 'Ba số cuối đã giống nhau, phần còn lại là con số của riêng mình.', ['Ba số cuối giống nhau,', 'hai số đầu là của mình']],
    [['Mua xe máy mới,', '*999*', 'đã nghĩ tới', 'biển số chưa?'], 'Mua xe máy mới, các bác đã nghĩ tới biển số chưa?', 'Xe máy đi hằng ngày, biển dễ nhớ thì tiện đủ đường.', ['Đi hằng ngày,', 'biển nên dễ nhớ']],
  ],
  'Tam hoa ở giữa và đầu, xe máy': [
    [['Tam hoa', '*888*', 'đứng ở đầu,', 'các bác thích?'], 'Ba số giống nhau đứng ngay đầu dãy, các bác có thích không?', 'Mở đầu đã mạnh, hai số cuối mới là phần để chọn.', ['Ba số giống nhau', 'mở đầu dãy']],
  ],
  'Năm sinh, ô tô': [
    [['Sinh năm', '*1979*', 'hay 1968,', 'có biển này'], 'Có bác nào sinh năm bảy chín hay sáu tám ở đây không?', 'Bốn số cuối của mỗi biển là một năm sinh.', ['Bốn số cuối', 'là một năm sinh']],
    [['Tìm biển', '*1996*', 'theo năm sinh', 'có khó không?'], 'Tìm biển trùng năm sinh của mình, các bác tìm được chưa?', 'Năm của mình, của vợ chồng hay năm của con đều được.', ['Năm của mình,', 'hay năm của con?']],
    [['Con sinh năm', '*1999*', 'bố mẹ chọn', 'biển nào?'], 'Các bác muốn chọn biển theo năm sinh của con thì xem tập này.', 'Một con số gắn với gia đình thì không bao giờ quên.', ['Con số gắn với', 'gia đình mình']],
    [['Ai sinh năm', '*1998*', 'điểm danh', 'xem nào!'], 'Ai sinh năm chín hai, chín bảy, chín tám thì điểm danh nhé!', 'Đầu ba mươi Hà Nội có mấy biển trùng năm sinh này.', ['Hà Nội', 'theo năm sinh']],
    [['Thế hệ', '*9X*', 'mua ô tô,', 'biển nào hợp?'], 'Thế hệ chín ích mua ô tô, chọn biển nào cho có dấu ấn riêng?', 'Lấy luôn năm sinh làm biển số, khỏi phải nghĩ nhiều.', ['Lấy năm sinh', 'làm biển số']],
    [['Đủ năm sinh', '*1969*', 'đến 1999,', 'có năm của bác?'], 'Từ sáu chín đến chín chín, có năm sinh của bác nào ở đây không?', 'Các bác nhìn bốn số cuối là thấy năm.', ['Nhìn bốn số cuối', 'là thấy năm']],
  ],
  'Lặp và kép, ô tô': [
    [['Đọc một lần', '*9559*', 'là nhớ,', 'bác tin không?'], 'Có những biển đọc một lần là nhớ, các bác tin không?', 'Bí quyết nằm ở những cặp số lặp lại.', ['Cặp số lặp lại', 'giúp dễ nhớ']],
    [['Biển này', '*5858*', 'đọc lên nghe', 'rất thuận'], 'Năm biển này đọc lên nghe rất thuận, các bác thử xem.', 'Số đi theo đôi nên đọc có nhịp.', ['Số đi theo đôi,', 'đọc có nhịp']],
    [['Số lặp', '*5656*', 'hay số kép,', 'bác chọn gì?'], 'Giữa số lặp và số kép, các bác thích kiểu nào hơn?', 'Lặp là một cặp đi hai lần, kép là hai đôi đứng cạnh nhau.', ['Số lặp', 'hay số kép?']],
    [['Dãy số', '*2626*', 'có nhịp,', 'nghe là nhớ'], 'Biển số mà đọc có nhịp thì nghe là nhớ, đúng không các bác?', 'Các bác đọc thử từng biển để thấy khác nhau.', ['Đọc thử', 'từng biển một']],
    [['Mê số tám', '*3838*', 'thì xem hết', 'tập này'], 'Có bác nào mê số tám thì xem hết tập này nhé.', 'Biển nào ở đây cũng có số tám.', ['Biển nào', 'cũng có số 8']],
    [['Mở đầu số 8,', '*5588*', 'kết bằng cặp', 'nào đẹp?'], 'Mở đầu bằng số tám, kết bằng cặp nào thì đẹp nhất các bác?', 'Cùng mở đầu một số, bốn số sau mới là chỗ để chọn.', ['Cùng mở đầu số 8,', 'khác bốn số sau']],
    [['Có cả Hà Nội', '*2299*', 'và Bắc Ninh,', 'bác chọn đâu?'], 'Cùng kiểu số cặp, các bác chọn Hà Nội hay Bắc Ninh?', 'Tập này có biển ở cả hai nơi.', ['Hà Nội', 'hay Bắc Ninh?']],
    [['Biển Hà Nội', '*8080*', 'số lặp,', 'dễ nhớ không?'], 'Biển Hà Nội mà số lặp thế này, các bác thấy dễ nhớ không?', 'Nhìn lướt qua cũng đọc lại được.', ['Hà Nội,', 'số theo cặp']],
    [['Đầu 30D', '*2266*', 'số cặp,', 'chọn biển nào?'], 'Hà Nội đầu ba mươi D, biển số cặp thì chọn số nào?', 'Mấy biển này cùng một đầu, chỉ khác dãy số.', ['Cùng đầu 30D,', 'khác dãy số']],
  ],
  'Đuôi 68, ô tô Bắc Ninh': [
    [['Đuôi 68', '*68*', 'nhiều thế này', 'biết chọn sao?'], 'Biển đuôi sáu tám nhiều thế này, biết chọn sao cho hợp?', 'Mẹo nhỏ là nhìn ba số đứng trước.', null],
    [['Đuôi 68 mà', '*68*', 'ba số trước', 'phải thế nào?'], 'Đuôi sáu tám rồi, ba số đứng trước phải thế nào mới ưng?', 'Có biển số gọn, có biển cặp số lặp lại.', null],
    [['Bắc Ninh', '*68*', 'ai mê số 6', 'thì vào đây'], 'Bắc Ninh đuôi sáu tám, bác nào thích số sáu thì vào đây.', 'Nhiều biển trong tập này có cặp số sáu.', null],
    [['Mua xe làm ăn', '*68*', 'chọn đuôi này', 'có hợp không?'], 'Mua xe để làm ăn, các bác có thích đuôi sáu tám không?', 'Dân gian đọc sáu tám gần với lộc phát.', null],
    [['Thích cả 8', '*68*', 'lẫn 68,', 'có biển nào?'], 'Vừa thích số tám, vừa thích đuôi sáu tám thì chọn biển nào?', 'Ba số đứng trước là chỗ để các bác chọn số mình thích.', null],
    [['Chốt loạt', '*68*', 'Bắc Ninh,', 'bác đã ưng chưa?'], 'Đây là phần cuối loạt đuôi sáu tám Bắc Ninh, các bác đã ưng biển nào chưa?', 'Nếu chưa thì xem nốt mấy biển này.', null],
  ],
  'Đuôi 68, ô tô Hà Nội': [
    [['Hà Nội', '*68*', 'đầu 30C,', 'chọn số nào?'], 'Biển Hà Nội đuôi sáu tám, các bác đang tìm đầu ba mươi C à?', 'Cùng đầu, cùng đuôi, chỉ khác ba số ở giữa.', null],
    [['Ở Hà Nội', '*68*', 'tìm đuôi này', 'chưa ra?'], 'Ở Hà Nội mà tìm đuôi sáu tám mãi chưa ra số ưng ý?', 'Các bác so từng biển rồi hãy quyết.', null],
    [['Đầu 30D', '*68*', 'ba số giữa', 'chọn sao?'], 'Hà Nội đầu ba mươi D, đuôi sáu tám, ba số ở giữa chọn sao đây?', 'Số ở giữa có thể là ngày sinh, hay con số kỷ niệm.', null],
    [['Đầu 30N', '*68*', 'bác nào', 'đang tìm?'], 'Đầu ba mươi N, đuôi sáu tám, bác nào đang tìm không?', 'Tập này có đầu ba mươi N và cả ba mươi D.', null],
  ],
  'Đuôi 79, ô tô Bắc Ninh': [null,
    [['Cùng đuôi', '*79*', 'số nào', 'dễ đọc nhất?'], 'Cùng là đuôi bảy chín, biển nào đọc dễ nhất các bác?', 'Các bác đọc thử cả năm số rồi so nhé.', null],
    [['Đuôi 79', '*79*', 'đi với cặp số', 'nào thì đẹp?'], 'Đuôi bảy chín đi với cặp số nào thì đẹp?', 'Tập này nhiều biển có cặp số giống nhau.', null],
    [['Số 8 đi cùng', '*79*', 'bác nào', 'đang tìm?'], 'Số tám đi cùng đuôi bảy chín, bác nào đang tìm không?', 'Bốn biển này đều mở đầu bằng số tám.', null],
  ],
  'Đuôi 79, ô tô Hà Nội': [
    [['Hà Nội', '*79*', 'còn số nào', 'dễ nhớ?'], 'Biển Hà Nội đuôi bảy chín, số nào dễ nhớ nhất?', 'Dân gian gọi bảy chín là Thần Tài lớn.', null],
    [['Đầu 30D', '*79*', 'mở đầu số 8,', 'bác thích không?'], 'Đầu ba mươi D, đuôi bảy chín, lại mở đầu bằng số tám, các bác thích không?', 'Mấy biển này nhìn khá giống nhau, phải so kỹ từng số.', null],
    [['Cùng đầu 30D', '*79*', 'cùng đuôi,', 'khác ở đâu?'], 'Mấy biển này cùng đầu, cùng đuôi, các bác có thấy khác ở đâu không?', 'Khác nhau chỉ ở ba số đứng trước.', null],
  ],
  'Đuôi 86, ô tô Bắc Ninh': [
    [['68 thì quen,', '*86*', 'đuôi này bác', 'thử chưa?'], 'Đuôi sáu tám thì quen rồi, còn đuôi tám sáu các bác thử chưa?', 'Dân gian đọc tám sáu gần với phát lộc.', null],
  ],
  'Đuôi 88, ô tô Bắc Ninh': [
    [['Một số tám', '*88*', 'chưa đủ,', 'phải hai số?'], 'Một số tám chưa đủ, các bác muốn hẳn hai số tám ở cuối?', 'Dân gian coi hai số tám là phát nhân đôi.', null],
  ],
  'Đuôi 39, ô tô Bắc Ninh': [
    [['Không phải 79,', '*39*', 'đuôi này', 'bác biết chưa?'], 'Ngoài đuôi bảy chín, các bác để ý đuôi ba chín chưa?', 'Dân gian gọi ba chín là Thần Tài nhỏ.', null],
  ],
  'Tam hoa ở cuối, ô tô': [
    [['Ba số cuối', '*999*', 'giống nhau,', 'bác mê không?'], 'Ba số cuối giống hệt nhau, các bác có mê không?', 'Kiểu này gọi là tam hoa, đứng ở cuối nên rất dễ thấy.', ['Ba số cuối', 'giống hệt nhau']],
    [['Năm, bảy', '*777*', 'hay chín,', 'bác chọn số gì?'], 'Ba số năm, ba số bảy hay ba số chín, các bác chọn gì?', 'Mỗi người hợp một con số, không có số nào là nhất.', ['Mỗi người hợp', 'một con số']],
    [['Thích số năm', '*555*', 'hay số sáu,', 'xem tập này'], 'Bác nào thích ba số năm hoặc ba số sáu thì xem tập này.', 'Có cả biển Bắc Ninh và Hà Nội cho các bác so.', ['555', 'hay 666?']],
    [['Hà Nội', '*666*', 'tam hoa cuối,', 'chọn số nào?'], 'Biển Hà Nội có ba số cuối giống nhau, các bác chọn số nào?', 'Đủ cả số hai, số ba, số sáu và số chín.', ['Hà Nội,', 'ba số cuối giống nhau']],
    [['Ở Sài Gòn', '*555*', 'tìm tam hoa,', 'có đây rồi'], 'Các bác ở Hà Nội, Sài Gòn đang tìm biển ba số cuối giống nhau?', 'Tập này có cả biển trắng và biển vàng.', ['Hà Nội, TP HCM,', 'ba số cuối giống nhau']],
  ],
  'Tam hoa ở giữa và đầu, ô tô': [
    [['Ba số giống', '*999*', 'đứng đầu dãy,', 'lạ không?'], 'Ba số giống nhau không đứng cuối mà đứng đầu dãy, các bác thấy lạ không?', 'Mở đầu như vậy thì nhìn từ xa đã thấy.', ['Ba số giống nhau', 'đứng đầu dãy']],
    [['Mở đầu', '*888*', 'hay 666,', 'bác chọn gì?'], 'Mở đầu bằng ba số tám hay ba số sáu, các bác chọn gì?', 'Ba số đầu đã nổi bật, hai số cuối là phần để chọn.', ['888', 'hay 666?']],
    [['Ba số tám', '*888*', 'thêm hai số', 'nào thì đẹp?'], 'Có ba số tám rồi, thêm hai số nào nữa thì đẹp các bác?', 'Các bác để ý hai số cuối của từng biển.', ['888 rồi,', 'hai số cuối thì sao?']],
    [['Ngày sinh', '*28*', 'đi sau 888,', 'bác thấy sao?'], 'Hai số cuối là ngày sinh hay năm sinh của mình, các bác thấy sao?', 'Cách này vừa nổi bật, vừa có dấu riêng của mình.', ['Ba số nổi bật,', 'hai số của riêng mình']],
    [['Biển Hà Nội', '*888*', 'ba số liền,', 'chọn biển nào?'], 'Biển Hà Nội có ba số liền nhau, các bác chọn biển nào?', 'Có số sáu, số tám và số chín cho các bác so.', ['Hà Nội,', 'ba số liền nhau']],
    [['Đầu 30D', '*999*', 'hay 888,', 'khó chọn quá?'], 'Đầu ba mươi D, ba số chín hay ba số tám, khó chọn quá phải không các bác?', 'Chưa chọn được thì nhìn sang hai số cuối.', ['999', 'hay 888?']],
  ],
  'Đuôi 99, ô tô': [
    [['Ba bốn năm', '*345*', 'rồi tới 99,', 'bác thấy chưa?'], 'Đuôi chín chín mà có ba bốn năm đứng trước, các bác thấy bao giờ chưa?', 'Hai số chín cuối dãy, dân gian coi là bền lâu.', null],
    [['Thích bền lâu', '*99*', 'thì chọn', 'đuôi này?'], 'Thích ý nghĩa bền lâu, các bác có chọn đuôi chín chín không?', 'Số chín được đọc là cửu, gợi sự lâu dài.', null],
    [['Đuôi 99', '*99*', 'nhìn số trước', 'mới thấy hay'], 'Đuôi chín chín ai cũng biết, nhưng số đứng trước mới là chỗ hay.', 'Các bác nhìn ba số đầu của từng biển nhé.', null],
    [['Hà Nội, HCM', '*99*', 'cùng đuôi,', 'bác ở đâu?'], 'Cùng đuôi chín chín, có Hà Nội và Sài Gòn, các bác ở đâu?', 'Tập này có biển của cả hai thành phố cho các bác so.', null],
  ],
  'Đuôi 89, ô tô': [
    [['Sinh năm 89', '*89*', 'hay thích', 'số to?'], 'Bác nào sinh năm tám chín, hoặc đơn giản là thích số to?', 'Tám chín là hai số lớn đi liền nhau.', null],
    [['Đuôi 89,', '*89*', 'ba số trước', 'cũng phải đẹp'], 'Đuôi tám chín rồi, ba số đứng trước cũng phải đẹp chứ các bác?', 'Biển nào trong tập này cũng có cặp số giống nhau.', null],
  ],
  'Đuôi 98, ô tô': [
    [['Đảo ngược 89', '*98*', 'bác thấy', 'đẹp hơn không?'], 'Đảo ngược tám chín thành chín tám, các bác thấy đẹp hơn không?', 'Tám chín hay chín tám thì cũng đều là số to.', null],
  ],
  'Số gánh, ô tô': [
    [['Hai số ngoài', '*8668*', 'ôm hai số', 'bên trong?'], 'Hai số ngoài ôm hai số bên trong, các bác biết kiểu này gọi là gì không?', 'Dân chơi biển gọi là số gánh, bốn số đọc xuôi hay ngược đều như nhau.', ['Số gánh:', 'hai bên cân nhau']],
  ],
  'Số riêng dễ nhớ, ô tô': [
    [['Không tứ quý,', '*828*', 'không tam hoa,', 'vẫn dễ nhớ?'], 'Không cần tam hoa, biển số vẫn dễ nhớ được không các bác?', 'Được chứ, miễn là dãy số có điểm nhấn riêng.', ['Không tam hoa', 'vẫn dễ nhớ']],
    [['Số tiến', '*2345*', 'hay cặp đôi,', 'bác thích gì?'], 'Có biển số tiến, có biển số đôi, các bác thích kiểu nào?', 'Mỗi biển trong tập là một kiểu khác nhau.', ['Mỗi biển', 'một kiểu số']],
    [['Cùng Hà Nội', '*88*', 'bốn biển,', 'bốn nét riêng'], 'Bốn biển Hà Nội, bốn nét riêng, các bác thích biển nào?', 'Không theo một khuôn nào, chọn theo con số mình thích.', ['Hà Nội,', 'bốn nét riêng']],
    [['Ở Sài Gòn', '*79*', 'chọn biển', 'kiểu gì?'], 'Các bác ở Sài Gòn tìm biển, đã ngó tập này chưa?', 'Có ba biển đầu năm mươi mốt và một biển Hà Nội.', ['TP HCM', 'và Hà Nội']],
  ],
  'Đuôi 68, ô tô': [
    [['Hai biển', '*68*', 'cùng dãy số,', 'bác thấy chưa?'], 'Hai biển cùng một dãy số, chỉ khác đầu, các bác thấy bao giờ chưa?', 'Mấy biển trong tập này đều có đuôi sáu tám.', null],
  ],
  'Đuôi 79, ô tô': [
    [['Bắc Ninh', '*79*', 'hay Hà Nội,', 'bác chọn đâu?'], 'Cùng đuôi bảy chín, các bác chọn Bắc Ninh hay Hà Nội?', 'Có hai biển trùng hẳn dãy số, các bác nhìn kỹ nhé.', null],
  ],
  'Sinh năm 88, 89, 95, ô tô': [
    [['Sinh năm', '*1995*', '88 hay 89,', 'có biển đây'], 'Bác nào sinh năm tám tám, tám chín, chín năm thì xem tập này.', 'Bốn số cuối là năm sinh, nhìn là nhớ ngay.', ['Bốn số cuối', 'là năm sinh']],
  ],
  'Số nổi bật, ô tô': [
    [['Nhìn một lần', '*1111*', 'là ấn tượng,', 'bác thích không?'], 'Biển số nhìn một lần là ấn tượng, các bác thích kiểu nào?', 'Có số lặp, số tiến, có cả ba số, bốn số liền nhau.', ['Mỗi biển', 'một điểm nhấn']],
  ],
  'Ba số và bốn số giống nhau, xe máy': [
    [['Xe máy', '*5555*', 'nhìn là nhớ,', 'bác chọn không?'], 'Xe máy mà có ba, bốn số giống nhau, các bác có chọn không?', 'Số giống nhau đứng liền thì không lẫn vào đâu được.', ['Ba số, bốn số', 'giống nhau']],
  ],
};
