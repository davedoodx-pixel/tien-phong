/* Ý nghĩa con số theo cách đọc dân gian. Sửa lời ở đây thì khung chi tiết, trang dịch biển
   và bảng tra cứu cùng đổi (chạy lại "node tools/build-pages.mjs" để cập nhật bảng tra cứu). */
"use strict";

const DIGITS = [
  ["Không", "tròn đầy, khởi đầu mới"],
  ["Nhất", "đứng đầu, duy nhất"],
  ["Nhị", "có đôi có cặp; giọng miền Nam đọc gần với “mãi”"],
  ["Tam", "đọc gần với “tài”, gợi tài lộc"],
  ["Tứ", "bốn mùa, bốn phương trọn vẹn"],
  ["Ngũ", "ngũ phúc, sinh sôi"],
  ["Lục", "đọc gần với “lộc”, gợi may mắn về tiền bạc"],
  ["Thất", "bảy sao Bắc Đẩu dẫn đường"],
  ["Bát", "đọc gần với “phát”, gợi phát đạt"],
  ["Cửu", "trường cửu, bền vững lâu dài"],
];

const PHRASES = {
  "1368": ["Sinh tài lộc phát", "Bốn số nối nhau thành lời chúc làm ăn hanh thông"],
  "8386": ["Phát tài phát lộc", "Câu chúc quen thuộc của người kinh doanh"],
  "8683": ["Phát lộc phát tài", "Câu chúc quen thuộc của người kinh doanh"],
  "1618": ["Nhất lộc nhất phát", "Đứng đầu cả về lộc lẫn phát"],
  "1102": ["Độc nhất vô nhị", "Có một không hai"],
  "4078": ["Bốn mùa không thất bát", "Quanh năm đủ đầy"],
  "6789": ["San bằng tất cả", "Bốn số lớn tăng dần, gợi sự tiến lên mạnh mẽ"],
  "68": ["Lộc phát", "Lục bát đọc gần với “lộc phát”"],
  "86": ["Phát lộc", "Bát lục đọc gần với “phát lộc”"],
  "39": ["Thần Tài nhỏ", "Dân gian gọi 39 là Thần Tài nhỏ, gợi tài lộc"],
  "79": ["Thần Tài lớn", "Dân gian gọi 79 là Thần Tài lớn, gợi tài lộc"],
  "38": ["Ông Địa nhỏ", "Dân gian gọi 38 là Ông Địa nhỏ, giữ của trong nhà"],
  "78": ["Ông Địa lớn", "Dân gian gọi 78 là Ông Địa lớn, giữ của trong nhà"],
  "36": ["Tài lộc", "Có tài có lộc"],
  "63": ["Lộc tài", "Có lộc có tài"],
  "83": ["Phát tài", "Bát tam đọc gần với “phát tài”"],
  "28": ["Mãi phát", "Hai tám đọc theo giọng miền Nam gần với “mãi phát”"],
  "26": ["Mãi lộc", "Hai sáu đọc theo giọng miền Nam gần với “mãi lộc”"],
  "29": ["Mãi trường cửu", "Bền lâu theo năm tháng"],
  "16": ["Nhất lộc", "Lộc đứng đầu"],
  "18": ["Nhất phát", "Phát đứng đầu"],
  "56": ["Sinh lộc", "Lộc sinh sôi"],
  "58": ["Sinh phát", "Phát đạt sinh sôi"],
  "69": ["Lộc bền", "Có lộc và giữ được lâu dài"],
  "96": ["Bền lộc", "Bền vững đi cùng lộc"],
  "89": ["Phát bền", "Phát đạt và bền vững"],
  "98": ["Bền phát", "Bền vững đi cùng phát đạt"],
  "00": ["Song không", "Hai số tròn trịa, gợi sự viên mãn"],
  "11": ["Song nhất", "Hai số 1 liền nhau, gợi vị trí dẫn đầu"],
  "22": ["Song hỷ", "Có đôi có cặp, gợi niềm vui nhân đôi"],
  "33": ["Song tài", "Hai số 3 liền nhau, tài nhân đôi"],
  "44": ["Song tứ", "Hai số 4 liền nhau, bốn mùa trọn vẹn"],
  "55": ["Song ngũ", "Hai số 5 liền nhau, gợi sự sinh sôi"],
  "66": ["Song lộc", "Hai số 6 liền nhau, lộc nhân đôi"],
  "77": ["Song thất", "Hai số 7 liền nhau, gợi sao Bắc Đẩu"],
  "88": ["Song phát", "Hai số 8 liền nhau, phát nhân đôi"],
  "99": ["Trường cửu", "Hai số 9 liền nhau, bền vững lâu dài"],
};

// Dịch dãy 4 hoặc 5 số: [{ so, ten, nghia }], cụm dài trước, rồi theo thứ tự trái sang phải
function dichSo(d) {
  const found = [];
  const add = (at, so, ten, nghia) => {
    const inside = found.some((f) => f.at <= at && f.at + f.so.length >= at + so.length);
    if (!inside && !found.some((f) => f.so === so)) found.push({ at, so, ten, nghia });
  };
  for (const m of d.matchAll(/(\d)\1{2,}/g)) {
    const n = m[0].length;
    add(m.index, m[0], `${["Tam hoa", "Tứ quý", "Ngũ quý"][n - 3]} ${m[1]}`, `${["Ba", "Bốn", "Năm"][n - 3]} số ${m[1]} liền nhau. Số ${m[1]}: ${DIGITS[m[1]][1]}`);
  }
  for (const size of [4, 2]) {
    for (let i = 0; i + size <= d.length; i++) {
      const so = d.slice(i, i + size);
      if (PHRASES[so]) add(i, so, ...PHRASES[so]);
    }
  }
  const meanings = found.sort((a, b) => b.so.length - a.so.length || a.at - b.at);

  // Hình thế của dãy số, không trùng với phần nghĩa ở trên
  const shape = [];
  let m;
  if (d.length === 5 && !/^(\d)\1+$/.test(d) && d === [...d].reverse().join("")) shape.push([d, "Đối xứng", "Đọc xuôi hay đọc ngược đều như nhau"]);
  else if ((m = d.match(/(\d)(?!\1)(\d)\2\1/))) shape.push([m[0], "Số gánh", "Hai số ngoài ôm hai số trong, đọc xuôi ngược như nhau"]);
  if ((m = d.match(/((\d)(?!\2)\d)\1/))) shape.push([m[0], "Lặp cặp", `Cặp ${m[1]} lặp lại hai lần, đọc thuận miệng`]);
  if ((m = d.match(/01234|12345|23456|34567|45678|56789/) || d.match(/0123|1234|2345|3456|4567|5678/) || d.match(/012|123|234|345|456|567|678|789/)) && !found.some((f) => f.so === "6789")) shape.push([m[0], "Số tiến", "Các số tăng đều, gợi sự đi lên"]);
  return [...meanings, ...shape.map(([so, ten, nghia]) => ({ so, ten, nghia }))].map(({ so, ten, nghia }) => ({ so, ten, nghia }));
}

// Số nút: cộng các số, lấy hàng đơn vị; chẵn chục là 10 nút
function soNut(d) {
  const sum = [...d].reduce((s, x) => s + Number(x), 0);
  return { sum, nut: sum ? sum % 10 || 10 : 0 };
}

/* ====== MỆNH NGŨ HÀNH ====== */
// Số thuộc hành theo cách xếp cửu cung, riêng số 0 xếp vào Thuỷ như phần lớn cách xem hiện nay
const MENH = ["Kim", "Mộc", "Thuỷ", "Hoả", "Thổ"];
const HANH_SO = ["Thuỷ", "Thuỷ", "Thổ", "Mộc", "Mộc", "Thổ", "Kim", "Kim", "Thổ", "Hoả"];
const SINH = { Kim: "Thổ", "Mộc": "Thuỷ", "Thuỷ": "Kim", "Hoả": "Mộc", "Thổ": "Hoả" }; // hành sinh ra mệnh
const KHAC = { Kim: "Hoả", "Mộc": "Kim", "Thuỷ": "Thổ", "Hoả": "Thuỷ", "Thổ": "Mộc" }; // hành khắc mệnh
const soCuaHanh = (hanh) => HANH_SO.flatMap((h, i) => (h === hanh ? [String(i)] : []));

// Số tương sinh, cùng mệnh và nên tránh của một mệnh
const soTheoMenh = (menh) => ({ sinh: soCuaHanh(SINH[menh]), cung: soCuaHanh(menh), tranh: soCuaHanh(KHAC[menh]) });

// Đếm số hợp và số khắc trong dãy số của biển
function diemMenh(d, menh) {
  const { sinh, cung, tranh } = soTheoMenh(menh);
  const dem = (list) => [...d].filter((x) => list.includes(x)).length;
  return { hop: dem(sinh) + dem(cung), khac: dem(tranh) };
}

// Biển hợp mệnh: ít nhất 3 số hợp và không có số khắc
const hopMenh = (d) => MENH.filter((m) => { const { hop, khac } = diemMenh(d, m); return hop >= 3 && !khac; });

// Năm âm lịch sang can chi và mệnh (nạp âm)
const NAP_AM = ["Hải Trung Kim", "Lư Trung Hoả", "Đại Lâm Mộc", "Lộ Bàng Thổ", "Kiếm Phong Kim", "Sơn Đầu Hoả", "Giản Hạ Thuỷ", "Thành Đầu Thổ", "Bạch Lạp Kim", "Dương Liễu Mộc",
  "Tuyền Trung Thuỷ", "Ốc Thượng Thổ", "Tích Lịch Hoả", "Tùng Bách Mộc", "Trường Lưu Thuỷ", "Sa Trung Kim", "Sơn Hạ Hoả", "Bình Địa Mộc", "Bích Thượng Thổ", "Kim Bạch Kim",
  "Phú Đăng Hoả", "Thiên Hà Thuỷ", "Đại Trạch Thổ", "Thoa Xuyến Kim", "Tang Đố Mộc", "Đại Khê Thuỷ", "Sa Trung Thổ", "Thiên Thượng Hoả", "Thạch Lựu Mộc", "Đại Hải Thuỷ"];
const CAN = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
const CHI = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
function menhCuaNam(nam) {
  const i = (((nam - 1984) % 60) + 60) % 60; // 1984 là năm Giáp Tý
  const napAm = NAP_AM[i >> 1];
  return { tuoi: `${CAN[i % 10]} ${CHI[i % 12]}`, napAm, menh: napAm.split(" ").pop() };
}

if (typeof module !== "undefined") module.exports = { DIGITS, PHRASES, dichSo, soNut, MENH, HANH_SO, SINH, KHAC, soTheoMenh, diemMenh, hopMenh, menhCuaNam };
