// Trang "Hồ sơ cần chuẩn bị". BUYERS là danh sách giấy tờ Tiên Phong đang nhận, dùng chung với bài quy trình giao dịch.
import { LAW, TT79 } from "./viet.mjs";

export const DOCS = {
  slug: "ho-so-can-chuan-bi", name: "Hồ sơ cần chuẩn bị", group: "Tiên Phong", date: "2027-01-02",
  title: "Hồ sơ mua biển số đẹp: giấy tờ cá nhân, công ty | Tiên Phong",
  desc: "Chọn người mua là vợ chồng, độc thân hay công ty để xem đúng giấy tờ cần gửi. Kèm hồ sơ và lệ phí khi đăng ký biển lên xe của bạn.",
};

// [mã trên link, tên nhóm, cách gọi trong câu, giấy tờ]
export const BUYERS = [
  ["ket-hon", "Người mua đã kết hôn", "Đã kết hôn", ["Ảnh căn cước hai mặt của người mua", "Ảnh căn cước điện tử trên VNeID của người mua", "Ảnh căn cước hai mặt của vợ hoặc chồng", "Ảnh căn cước điện tử trên VNeID của vợ hoặc chồng", "Giấy chứng nhận kết hôn", "Chữ ký mẫu trên giấy trắng, ghi rõ họ tên của cả hai vợ chồng"]],
  ["doc-than", "Người mua độc thân", "Độc thân", ["Ảnh căn cước hai mặt", "Ảnh căn cước điện tử trên VNeID", "Giấy xác nhận tình trạng hôn nhân", "Chữ ký mẫu trên giấy trắng, ghi rõ họ tên"]],
  ["cong-ty", "Công ty", "Công ty", ["Ảnh giấy chứng nhận đăng ký doanh nghiệp", "Ảnh căn cước hai mặt của giám đốc"]],
];

// Đăng ký biển lên xe riêng: Thông tư 79/2024/TT-BCA, Điều 8 (xe chưa đăng ký) và khoản 2 Điều 16 (xe mua lại)
const OWNER = "Giấy tờ của chủ xe: căn cước hoặc tài khoản VNeID mức 2. Công ty dùng tài khoản định danh của công ty, chưa có thì mang thông báo mã số thuế hoặc quyết định thành lập";
const FORM = "Giấy khai đăng ký xe, khai trên Cổng dịch vụ công hoặc tại nơi đăng ký";
const TAX = "Chứng từ nộp lệ phí trước bạ";
export const CARS = [
  ["moi", "Xe mới, chưa đăng ký", [FORM, OWNER, "Giấy tờ nguồn gốc xe: phiếu kiểm tra chất lượng xuất xưởng, hoặc tờ khai nguồn gốc nếu là xe nhập khẩu", "Hoá đơn mua xe", TAX]],
  ["cu", "Xe mua lại của người khác", [FORM, OWNER, "Hợp đồng hoặc hoá đơn mua xe", TAX, "Chứng nhận thu hồi đăng ký, biển số do chủ cũ đưa lại"]],
];
// Lệ phí cấp mới đăng ký và biển số: [loại xe, khu vực I, khu vực II], đồng. Phụ lục Thông tư 155/2025/TT-BTC
export const FEES = [
  ["Ô tô đến 9 chỗ, gồm pick-up", 14000000, 140000],
  ["Ô tô loại khác", 350000, 100000],
  ["Xe máy giá đến 15 triệu", 700000, 105000],
  ["Xe máy giá trên 15 đến 40 triệu", 1400000, 105000],
  ["Xe máy giá trên 40 triệu", 2800000, 105000],
];
export const LEGAL = [`${LAW}, Điều 36 và Điều 39`, `${TT79} (Điều 4, 8, 10, 16, 29 và 30)`, "<a href=\"https://xaydungchinhsach.chinhphu.vn/muc-thu-le-phi-dang-ky-xe-bien-so-xe-tu-1-1-2026-119260109175159984.htm\" target=\"_blank\" rel=\"noopener\">Thông tư 155/2025/TT-BTC</a> về lệ phí đăng ký, cấp biển số xe"];
