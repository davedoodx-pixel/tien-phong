/**
 * TIÊN PHONG: LƯU THÔNG TIN KHÁCH VÀ THỐNG KÊ WEBSITE VÀO GOOGLE SHEET
 *
 * Apps Script là công cụ miễn phí có sẵn trong mọi tài khoản Google, không cần cài đặt.
 *
 * 1. Mở https://script.new trên máy tính, đăng nhập Google.
 * 2. Xoá mã có sẵn, dán toàn bộ file này, bấm Lưu.
 * 3. Triển khai > Tuỳ chọn triển khai mới > biểu tượng bánh răng > Ứng dụng web.
 *    Thực thi bằng: Tôi. Người có quyền truy cập: Bất kỳ ai. Bấm Triển khai rồi cấp quyền.
 * 4. Chép link kết thúc bằng /exec, mở thử một lần: Sheet "Khách hàng website Tiên Phong"
 *    tự được tạo trong Google Drive, chỉ mình bạn xem được.
 * 5. Dán link đó vào LEAD_ENDPOINT ở đầu file script.js của website.
 *
 * Ba trang tính tự được tạo: "Khách hàng", "Thống kê" (theo ngày), "Biển quan tâm".
 * Sửa mã sau này thì phải Triển khai > Quản lý các tuỳ chọn triển khai > Chỉnh sửa > Phiên bản mới.
 */

// Để trống thì báo về email của chính tài khoản tạo Sheet. Muốn nhận ở email khác thì điền vào đây.
const NOTIFY_EMAIL = "";

const TIMEZONE = "Asia/Ho_Chi_Minh";
const FIELDS = ["name", "phone", "plate", "budget", "note"];
const TABS = {
  "Khách hàng": ["Thời gian", "Họ tên", "Điện thoại", "Biển quan tâm", "Ngân sách", "Ghi chú"],
  "Thống kê": ["Ngày", "Khách truy cập", "Lượt xem trang", "Bấm Zalo", "Bấm gọi", "Để lại thông tin", "Từ Google", "Từ Facebook", "Từ Zalo", "Nguồn khác"],
  "Biển quan tâm": ["Biển số", "Lượt xem", "Bấm Zalo", "Lần cuối"],
};
const SOURCES = ["google", "facebook", "zalo", "khac"];

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    return reply({ ok: data.loai === "thongke" ? saveStats(data) : saveLead(data) });
  } catch (err) {
    console.error(err);
    return reply({ ok: false });
  }
}

// Mở link /exec trên trình duyệt để kiểm tra
function doGet() {
  locked(() => Object.keys(TABS).forEach(tab));
  return ContentService.createTextOutput("Tiên Phong: link đang hoạt động. Sheet khách hàng đã có trong Google Drive của bạn.");
}

function saveLead(data) {
  // Dấu nháy đơn giữ số 0 đầu và chặn công thức do người lạ nhập vào
  const values = FIELDS.map((k) => "'" + String(data[k] || "").slice(0, 500));
  if (values[0] === "'" || values[1] === "'") return false;

  locked(() => {
    tab("Khách hàng").appendRow(["'" + Utilities.formatDate(new Date(), TIMEZONE, "dd/MM/yyyy HH:mm")].concat(values));
  });

  // Thống kê hoặc email lỗi không được làm hỏng việc lưu thông tin
  try {
    locked(() => addToday([0, 0, 0, 0, 1, 0, 0, 0, 0]));
    const text = FIELDS.map((k, i) => `${TABS["Khách hàng"][i + 1]}: ${values[i].slice(1) || "không ghi"}`).join("\n") + `\n\nXem tất cả: ${book().getUrl()}`;
    MailApp.sendEmail(NOTIFY_EMAIL || Session.getEffectiveUser().getEmail(), "Khách mới từ website Tiên Phong", text);
  } catch (err) {
    console.error(err);
  }
  return true;
}

function saveStats(data) {
  const n = (v) => Math.max(0, Math.min(50, Math.floor(Number(v)) || 0));
  const source = SOURCES.indexOf(data.nguon);
  const plates = Object.keys(data.bien || {}).filter((b) => /^\d{2}[A-Z]{1,3}-\d{3}\.\d{2}$/.test(b)).slice(0, 40);
  locked(() => {
    addToday([source < 0 ? 0 : 1, n(data.trang), n(data.zalo), n(data.goi), 0].concat(SOURCES.map((s, i) => (i === source ? 1 : 0))));
    if (plates.length) addPlates(plates.map((b) => [b, n(data.bien[b].xem), n(data.bien[b].zalo)]));
  });
  return true;
}

// Cộng vào dòng của hôm nay, chưa có thì thêm dòng mới
function addToday(add) {
  const sheet = tab("Thống kê"), today = dayText(), last = sheet.getLastRow();
  if (last > 1 && sheet.getRange(last, 1).getDisplayValue() === today) {
    const range = sheet.getRange(last, 2, 1, add.length);
    range.setValues([range.getValues()[0].map((v, i) => Number(v) + add[i])]);
  } else {
    sheet.appendRow(["'" + today].concat(add));
  }
}

function addPlates(list) {
  const sheet = tab("Biển quan tâm"), today = dayText(), last = sheet.getLastRow();
  const rows = last > 1 ? sheet.getRange(2, 1, last - 1, 4).getValues() : [];
  list.forEach(([plate, views, zalo]) => {
    let row = rows.find((r) => r[0] === plate);
    if (!row && rows.length < 5000) rows.push((row = [plate, 0, 0, ""]));
    if (row) { row[1] = Number(row[1]) + views; row[2] = Number(row[2]) + zalo; row[3] = today; }
  });
  rows.sort((a, b) => b[2] - a[2] || b[1] - a[1]); // nhiều người hỏi nhất lên đầu
  sheet.getRange(2, 1, rows.length, 4).setValues(rows.map((r) => [r[0], r[1], r[2], "'" + dayText(r[3])]));
}

function dayText(value) {
  if (typeof value === "string" && value) return value;
  return Utilities.formatDate(value instanceof Date ? value : new Date(), TIMEZONE, "dd/MM/yyyy");
}

// Sheet lưu dữ liệu: lần đầu thì tạo mới, các lần sau mở lại đúng Sheet đó
function book() {
  const props = PropertiesService.getScriptProperties(), id = props.getProperty("SHEET_ID");
  if (id) return SpreadsheetApp.openById(id);
  const made = SpreadsheetApp.getActiveSpreadsheet() || SpreadsheetApp.create("Khách hàng website Tiên Phong");
  made.setSpreadsheetTimeZone(TIMEZONE);
  props.setProperty("SHEET_ID", made.getId());
  return made;
}

function tab(name) {
  const file = book();
  let sheet = file.getSheetByName(name);
  if (!sheet) {
    sheet = file.insertSheet(name);
    sheet.appendRow(TABS[name]);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, TABS[name].length).setFontWeight("bold");
  }
  return sheet;
}

function locked(work) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    work();
    SpreadsheetApp.flush();
  } finally {
    lock.releaseLock();
  }
}

function reply(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}
