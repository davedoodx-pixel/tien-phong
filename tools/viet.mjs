// Các mảnh dùng chung để viết bài: bảng, danh sách, các bước, tên văn bản pháp luật.
export const table = (head, rows) => `<table><thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => (i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`)).join("")}</tr>`).join("")}</tbody></table>`;
export const ul = (...items) => `<ul>${items.map((t) => `<li>${t}</li>`).join("")}</ul>`;
export const ol = (...items) => `<ol>${items.map((t) => `<li>${t}</li>`).join("")}</ol>`;
export const p = (...items) => items.map((t) => `<p>${t}</p>`).join("");

export const LAW = "Luật Trật tự, an toàn giao thông đường bộ 2024";
export const TT79 = "Thông tư 79/2024/TT-BCA về đăng ký xe, được sửa đổi bởi các Thông tư 51/2025, 37/2026 và 62/2026/TT-BCA";
export const ND156 = "Nghị định 156/2024/NĐ-CP về đấu giá biển số xe";

// Các bước có người thực hiện: [tên bước, mô tả, ai làm, kết quả]
export const steps = (list) => `<ol class="steps">${list.map(([name, text, who, done]) => `<li><div><h3>${name}</h3><p>${text}</p></div><dl><div><dt>Ai làm</dt><dd>${who}</dd></div><div><dt>Kết quả</dt><dd>${done}</dd></div></dl></li>`).join("")}</ol>`;
export const papers = (list) => `<div class="papers">${list.map(([name, items]) => `<section><h3>${name}</h3>${ul(...items)}</section>`).join("")}</div>`;
