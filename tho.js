/* Thơ lục bát theo biển số. Mỗi mục là một cặp câu 6 và 8 tiếng.
   Muốn thêm câu, giữ đúng ba điều để ghép cặp nào cũng vần:
   - cặp mở đầu: tiếng 6 của hai câu vần với nhau, tiếng cuối câu 8 mang vần "a" (nhà, hoa, xa…);
   - cặp kết: tiếng 6 của cả hai câu đều mang vần "a";
   - tiếng 2 và 6 thanh bằng, tiếng 4 thanh trắc, tiếng 8 thanh bằng. */
"use strict";

// Theo cụm số có nghĩa (khoá trùng với PHRASES trong y-nghia.js)
const THO_CUM = {
  "1368": ["Một ba sáu tám thẳng hàng", "Sinh tài, lộc phát, rộn ràng cửa nhà"],
  "8386": ["Tám ba, tám sáu liền nhau", "Phát tài, phát lộc, trước sau đầy nhà"],
  "8683": ["Phát rồi thêm lộc, thêm tài", "Khách quen gọi cửa, khách ngoài hỏi qua"],
  "1618": ["Nhất là lộc, nhất là may", "Phát thêm chữ nhất, càng ngày càng xa"],
  "1102": ["Một mình một vẻ giữa đời", "Xe đi chẳng lẫn với người gần xa"],
  "4078": ["Bốn mùa no ấm quanh năm", "Đông qua xuân tới, trăng rằm soi hoa"],
  "6789": ["Sáu rồi bảy, tám, chín lên", "Mỗi ngày một bước, càng bền càng xa"],
  "68": ["Biển mang sáu tám trên đường", "Lộc theo phát đến bốn phương chan hoà"],
  "86": ["Tám đi trước, sáu theo sau", "Phát rồi có lộc, sang giàu nở hoa"],
  "39": ["Ba mươi chín đón Thần Tài", "Của vào cửa trước, lộc cài hiên nhà"],
  "79": ["Số này bảy chín, Thần Tài", "Mang may mắn đến từ ngoài ngõ xa"],
  "38": ["Biển xe ba tám mỉm cười", "Có Ông Địa nhỏ giúp người giữ nhà"],
  "78": ["Bảy mươi tám, của về đông", "Có Ông Địa lớn ngồi trông cửa nhà"],
  "36": ["Biển xe ba sáu gọi mời", "Tài đi cùng lộc tới nơi cửa nhà"],
  "63": ["Sáu ba đọc tựa lộc tài", "Sớm mai mở cửa, bên ngoài nở hoa"],
  "83": ["Tám ba phát đạt thêm tài", "Làm ăn thuận lợi, đường dài nở hoa"],
  "28": ["Biển mang hai tám đường hoàng", "Quanh năm mãi phát, rộn ràng lời ca"],
  "26": ["Hai đi với sáu thành đôi", "Quanh năm mãi lộc, đâm chồi trổ hoa"],
  "29": ["Hai đi với chín bền lâu", "Tình thân giữ trọn, bạc đầu chẳng xa"],
  "16": ["Một đi với sáu nên duyên", "Lộc nào cũng nhất, ưu tiên về nhà"],
  "18": ["Một rồi đến tám vươn cao", "Nhất là chữ phát, lối vào đầy hoa"],
  "56": ["Năm rồi đến sáu xuân sang", "Sinh thêm lộc mới, rộn ràng cửa nhà"],
  "58": ["Năm rồi đến tám hanh thông", "Làm ăn sinh phát, trong lòng nở hoa"],
  "69": ["Sáu đi với chín song hành", "Lộc bền như gốc tre xanh quanh nhà"],
  "96": ["Chín rồi đến sáu thêm xuân", "Bền lòng giữ lộc, xa gần một nhà"],
  "89": ["Tám rồi đến chín vững vàng", "Phát lên giữ được, đàng hoàng nếp nhà"],
  "98": ["Chín rồi đến tám đi lên", "Gốc đà vững chắc, phát bền gần xa"],
  "00": ["Không không tròn trịa như gương", "Đi xa về đủ, yêu thương một nhà"],
  "11": ["Hai con số một ngang hàng", "Đã đi là bước vững vàng tiến xa"],
  "22": ["Hai hai như đũa có đôi", "Đi đâu cũng có bạn ngồi hát ca"],
  "33": ["Ba ba, tài nối thêm tài", "Việc nay chưa dứt, việc mai đến nhà"],
  "44": ["Bốn mùa lại bốn phương trời", "Xe đi tới đó, nụ cười nở hoa"],
  "55": ["Năm năm cây trái sum suê", "Mùa sau nối tiếp mùa về nở hoa"],
  "66": ["Sáu thêm sáu nữa, lộc đầy", "Cửa nhà rộng mở, đón ngày nở hoa"],
  "77": ["Bảy bên bảy sáng lưng trời", "Soi cho xe chạy muôn nơi gần xa"],
  "88": ["Tám bên tám, phát nhân hai", "Buôn may bán đắt, đường dài đầy hoa"],
  "99": ["Chín thêm chín nữa còn dài", "Hôm nay bền vững, ngày mai thuận hoà"],
};

// Ba, bốn, năm số giống nhau; {n} là "ba", "bốn" hoặc "năm"
const THO_LAP = [
  ["{n} vòng tròn trịa vẹn toàn", "Đi thì thuận lợi, về an vui nhà"],
  ["{n} con số một dẫn đầu", "Đường dài chẳng ngại, nông sâu cũng qua"],
  ["Số hai {n} lượt vui vầy", "Đi thì có bạn, về đây có nhà"],
  ["Số ba {n} lượt thêm tài", "Đường gần buôn gấm, đường dài bán hoa"],
  ["{n} con số bốn vững vàng", "Bốn phương tám hướng mở đàng xe qua"],
  ["Số năm {n} lượt sinh sôi", "Vườn xuân trăm gốc đâm chồi nở hoa"],
  ["{n} con số sáu liền cành", "Lộc non nảy biếc, lộc xanh trổ hoa"],
  ["{n} con số bảy sáng ngời", "Như sao Bắc Đẩu giữa trời soi xa"],
  ["{n} con số tám nối nhau", "Phát từ ngõ trước, vườn sau đến nhà"],
  ["{n} con số chín vững bền", "Qua bao mưa nắng, vẫn trên đường xa"],
];

// Dãy không có cụm nào ở trên: lấy số cuối
const THO_CUOI = [
  ["Số không tròn tựa trăng rằm", "Thong dong tay lái, quanh năm thuận hoà"],
  ["Cuối hàng số một hiên ngang", "Đường quen lối lạ, sẵn sàng xông pha"],
  ["Số hai có bạn đồng hành", "Đường xa bớt mỏi, đường nhanh tới nhà"],
  ["Số ba vững tựa kiềng đồng", "Tài theo chân bước, thong dong cửa nhà"],
  ["Bốn mùa xuân hạ thu đông", "Mùa nào cũng sẵn nắng hồng đường xa"],
  ["Số năm như hạt nảy mầm", "Tháng ngày chăm chút, âm thầm trổ hoa"],
  ["Cuối hàng số sáu xinh tươi", "Lộc về trước ngõ, tiếng cười trong nhà"],
  ["Cuối hàng số bảy trên cao", "Sao soi lối rẽ, đêm nào cũng qua"],
  ["Cuối hàng số tám nở nang", "Việc to việc nhỏ, dần sang mùa hoa"],
  ["Cuối hàng số chín vững bền", "Xe đi trăm ngả, bình yên về nhà"],
];

// Cặp kết; {nut} là số nút đọc bằng chữ
const THO_KET = [
  ["Chúc người tay lái đường xa", "Đi vui từng chặng, về nhà bình an"],
  ["Cộng ra {nut} nút đậm đà", "Biển xinh xe tốt, người ta ngước nhìn"],
  ["Sớm chiều lên phố về nhà", "Đèn xanh mở lối, đường hoa đón mình"],
  ["Đi cùng năm tháng đường xa", "Gửi trong con số món quà bình yên"],
  ["Tết về thăm mẹ thăm cha", "Xe bon một mạch, cả nhà đều vui"],
  ["Đếm chơi {nut} nút nở hoa", "Vui từ trong ngõ vui ra phố phường"],
  ["Cuối tuần chở cả mẹ cha", "Lên rừng xuống biển, hát ca dọc đường"],
  ["Bạn bè gặp hỏi dò la", "Biển đâu đẹp thế, cho ta ngắm cùng"],
  ["Nhìn qua đã nhớ, đậm đà", "Số xinh đi với người ta một đời"],
  ["Xe lăn khắp chốn gần xa", "Đèo cao dốc thẳm cũng là đường vui"],
];

const THO_SO = ["không", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín", "mười"];

// Bốn câu thơ cho dãy 4 hoặc 5 số; lan = 0, 1, 2… cho các bài khác nhau
function baiTho(d, lan = 0) {
  const cap = (s) => s[0].toUpperCase() + s.slice(1);
  const mo = dichSo(d).map(({ so }) => {
    if (/^(\d)\1{2,}$/.test(so)) return THO_LAP[so[0]].map((s) => cap(s.replace("{n}", THO_SO[so.length])));
    return THO_CUM[so];
  }).filter(Boolean);
  if (!mo.length) mo.push(THO_CUOI[d[d.length - 1]]);
  const dau = mo[lan % mo.length];
  const tieng = (s, i) => s.replace(/[,.]/g, "").split(" ").at(i);
  // Không lặp lại chữ vần của cặp mở đầu
  const ket = THO_KET.filter((k) => ![tieng(k[0], 5), tieng(k[1], 5)].includes(tieng(dau[1], 7)));
  const { nut } = soNut(d);
  const cuoi = ket[([...d].reduce((s, x) => s * 3 + Number(x), 0) + lan) % ket.length].map((s) => s.replace("{nut}", THO_SO[nut]));
  return [`${dau[0]},`, `${dau[1]}.`, `${cuoi[0]},`, `${cuoi[1]}.`];
}

if (typeof module !== "undefined") {
  Object.assign(globalThis, require("./y-nghia.js"));
  module.exports = { baiTho, THO_CUM, THO_LAP, THO_CUOI, THO_KET };
}
