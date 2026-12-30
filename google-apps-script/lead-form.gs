/**
 * LƯU THÔNG TIN KHÁCH TỪ WEBSITE VÀO GOOGLE SHEET
 *
 * 1. Tạo một Google Sheet MỚI, riêng tư, để chứa thông tin khách.
 *    Không dùng chung Sheet kho biển vì Sheet đó đang công khai trên web.
 * 2. Trong Sheet mới: Tiện ích mở rộng > Apps Script, xoá mã có sẵn, dán toàn bộ file này.
 * 3. Muốn nhận email khi có khách: điền NOTIFY_EMAIL bên dưới (trong Apps Script, không phải ở đây).
 * 4. Triển khai > Tuỳ chọn triển khai mới > Ứng dụng web.
 *    Thực thi bằng: Tôi. Người có quyền truy cập: Bất kỳ ai. Bấm Triển khai và cấp quyền.
 * 5. Chép link kết thúc bằng /exec, dán vào LEAD_ENDPOINT ở đầu file script.js.
 */
const NOTIFY_EMAIL = "";
const FIELDS = ["name", "phone", "plate", "budget", "note"];

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    // Dấu nháy đơn giữ số 0 đầu và chặn công thức do người lạ nhập vào
    const values = FIELDS.map((k) => "'" + String(data[k] || "").slice(0, 500));
    if (values[0] === "'" || values[1] === "'") return reply({ ok: false });

    const lock = LockService.getScriptLock();
    lock.waitLock(10000);
    try {
      const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
      if (sheet.getLastRow() === 0) {
        sheet.appendRow(["Thời gian", "Họ tên", "Điện thoại", "Biển quan tâm", "Ngân sách", "Ghi chú"]);
      }
      sheet.appendRow([new Date()].concat(values));
    } finally {
      lock.releaseLock();
    }

    if (NOTIFY_EMAIL) {
      // Email lỗi không được làm hỏng việc lưu thông tin
      try {
        MailApp.sendEmail(NOTIFY_EMAIL, "Khách mới từ website", values.map((v) => v.slice(1)).join("\n"));
      } catch (err) {
        console.error(err);
      }
    }
    return reply({ ok: true });
  } catch (err) {
    console.error(err);
    return reply({ ok: false });
  }
}

function reply(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(ContentService.MimeType.JSON);
}
