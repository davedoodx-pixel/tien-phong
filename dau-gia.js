/* TIÊN PHONG – trang biển sắp đấu giá. Dữ liệu ở thư mục dau-gia/, do tools/build-auction.mjs lấy từ Cổng thông tin Bộ Công an.
   Nạp trước script.js, chạy khi trang đã sẵn sàng. */
"use strict";

document.addEventListener("DOMContentLoaded", async () => {
  const KINDS_BID = [...Object.keys(BEAUTY).filter((b) => b !== "Độc lạ"), ...Object.keys(KIND_NAMES)];
  const cache = {}; // tên tệp -> danh sách biển đã đọc
  let plans = [], plan = null, list = null, found = [], showing = PAGE_SIZE;

  // Theo thông báo đấu giá của từng phiên: tiền đặt trước, tiền hồ sơ mỗi biển, tiền đặt trước của biển VIP đấu lại
  const MONEY = { "Ô tô": ["40 triệu", "100.000 đ", "500 triệu"], "Xe máy": ["5 triệu", "50.000 đ", "50 triệu"] };

  const groupOf = (p) => p.ngay || `phien-${p.phien}`; // một ngày đấu, hoặc cả phiên chưa xếp ngày
  const num = (n) => n.toLocaleString("vi-VN");

  /* ====== GIÁ CŨ ====== */
  // gia-cu/0.csv đến 9.csv, chia theo số cuối của biển để khách chỉ tải phần cần xem. Mỗi dòng: biển, giá trúng (triệu), ngày đấu
  // (có dòng chỉ biết năm). Thêm kết quả mới thì thêm dòng vào tệp cùng số cuối.
  const oldFiles = {};
  const loadOld = async (last) => {
    const res = await fetch(`gia-cu/${last}.csv`, { cache: "no-cache" });
    if (!res.ok) throw new Error(`Giá cũ trả về ${res.status}`);
    return (await res.text()).trim().split("\n").map((line) => {
      const [plate, price, day] = line.trim().split(","), [head, serial] = plate.split("-");
      return { plate, head, serial, digits: serial.replace(".", ""), price: +price, day };
    });
  };
  // Biển trùng cả 5 số; không có thì cùng 4 số cuối, rồi 3 số cuối. Chính biển đó, rồi cùng màu biển, cùng tỉnh và mới đấu xếp trước.
  // Người trúng bỏ cọc thì biển được đấu lại: mỗi biển là một dòng, giá lần sau cùng kèm giá các lần bỏ cọc trước đó.
  const oldPrices = async (p, ngay) => {
    const all = await (oldFiles[p.digits[4]] ||= loadOld(p.digits[4]).catch((err) => { delete oldFiles[p.digits[4]]; throw err; }));
    for (const n of [5, 4, 3]) {
      const by = {};
      for (const r of all) if (r.digits.endsWith(p.digits.slice(-n))) (by[r.plate] ||= []).push(r);
      const rows = Object.values(by).map((times) => {
        times.sort((a, b) => (a.day < b.day ? 1 : -1));
        const again = times[0].plate === p.plate && !(ngay && times[0].day >= ngay); // sắp đấu lại nên lần trúng gần nhất cũng đã bỏ cọc
        return { ...times[0], times, again, region: REGION_BY_CODE[times[0].head.slice(0, 2)] || "", vehicle: vehicleOf(times[0].head) };
      });
      if (rows.length) return { n, rows: rows.sort((a, b) => b.again - a.again || (b.vehicle === p.vehicle) - (a.vehicle === p.vehicle) || (b.region === p.region) - (a.region === p.region) || (a.day < b.day ? 1 : a.day > b.day ? -1 : b.price - a.price)) };
    }
    return { n: 0, rows: [] };
  };
  const money = (n) => (n < 1000 ? `${n} triệu` : `${(n / 1000).toLocaleString("vi-VN", { maximumFractionDigits: 3 })} tỷ`);
  const oldDay = (day) => (day.length > 4 ? `${dayText(day)}/${day.slice(0, 4)}` : `năm ${day}`);
  let oldFor = ""; // biển đang mở bảng giá: khách bấm nhanh sang biển khác thì bỏ kết quả về muộn
  const openOld = async (p) => {
    const most = 6, msg = bidMessage(p, plan);
    oldFor = p.plate;
    $("gcTitle").textContent = `Giá tham khảo cho ${p.plate}`;
    $("gcNote").textContent = "Đang tìm biển cùng số đã trúng…";
    $("gcTable").hidden = $("gcAgain").hidden = true;
    Object.assign($("gcZalo"), { href: zaloLink(msg) }).dataset.msg = msg;
    // Trang kết quả của VPA lọc sẵn theo 5 số của biển (mẫu link lấy từ thanh địa chỉ khi tìm trên trang đó)
    $("gcVpa").href = `https://dgbs.vpa.com.vn/ket-qua-dau-gia?page=1&limit=5&plateFilter=${p.digits}&fromDate=&toDate=`;
    $("gcVpa").textContent = `Xem kết quả mới của số ${p.serial} trên VPA`;
    $("giaCu").showModal();
    $("giaCu").scrollTop = 0;
    let found;
    try { found = await oldPrices(p, plan.ngay); } catch (err) { console.error(err); }
    if (oldFor !== p.plate) return;
    const { n, rows } = found || {};
    $("gcNote").textContent = !found ? "Chưa tải được giá cũ. Bạn đóng bảng rồi bấm lại nhé." : !n ? "Chưa có biển nào giống số này trong các kết quả đã có."
      : `${n === 5 ? `Các biển cùng số ${p.serial} đã trúng đấu giá` : `Chưa có biển trùng cả 5 số. Các biển cùng ${n} số cuối ${p.digits.slice(-n)} đã trúng`}${rows.length > most ? `, hiện ${most} trong ${rows.length} biển` : ""}:`;
    $("gcAgain").hidden = !rows?.[0]?.again;
    $("gcAgain").textContent = "Biển này từng có người trúng nhưng bỏ cọc, nên được đưa ra đấu lại.";
    if (!n) return;
    const lost = (r) => `<small class="old__lost">Bỏ cọc ${oldDay(r.day)}: ${money(r.price)}</small>`;
    $("gcList").innerHTML = rows.slice(0, most).map((r) => `<tr><td>${plateHTML(r)}<small>${esc(r.region)}</small></td><td>${r.again ? r.times.map(lost).join("") : `<b>${money(r.price)}</b><small>${r.times.length > 1 ? "Đấu lại" : "Đấu"} ${oldDay(r.day)}</small>${r.times.slice(1).map(lost).join("")}`}</td></tr>`).join("");
    $("gcTable").hidden = false;
  };

  const bidHTML = (p, i) => {
    const [first, , vip] = MONEY[plan.xe];
    const msg = bidMessage(p, plan);
    return `<article class="item item--bid">
      <div class="item__view">${plateHTML(p)}</div>
      <div class="item__body">${p.vehicle !== "Xe máy" ? `<button class="item__old" type="button" data-gia="${i}" aria-label="Xem giá cũ của biển cùng số ${esc(p.serial)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 20v-4M11 20v-7M17 20V11M4 10.500 9.500 6l3.500 2.500L20 3.500M15.500 3.500H20V8"/></svg></button>` : ""}<b>${esc(p.region)}</b><small class="item__meta">${esc(p.tags[0])} · ${soNut(p.digits).nut} nút</small><small class="item__meta">${plan.ngay ? `Đấu lúc ${p.at}, ${dayText(plan.ngay)}` : `Phiên ${plan.phien}, chưa xếp ngày`}</small>${auctionVip(p.digits) ? `<small class="item__vip">Biển VIP, đặt trước ${first.replace(" triệu", "")} hoặc ${vip}</small>` : ""}</div>
      <a class="item__bid" href="${esc(zaloLink(msg))}" data-msg="${esc(msg)}" target="_blank" rel="noopener" aria-label="Nhờ đấu giá hộ biển ${esc(p.plate)}">Nhờ đấu giá hộ</a>
    </article>`;
  };
  const render = () => {
    $("dgList").innerHTML = found.slice(0, showing).map((i) => { const p = list.at(i); return bidHTML({ ...p, tags: beautyTags(p.digits) }, i); }).join("");
    const left = found.length - showing;
    $("dgMore").hidden = left <= 0;
    $("dgMore").textContent = `Xem thêm ${Math.min(left, PAGE_SIZE)} biển`;
  };
  const filter = () => {
    const q = $("dgQ").value, region = $("dgTinh").value, kind = $("dgDang").value, color = $("dgMau").value;
    const isKind = !kind ? null : KINDS[kind] ? (d) => KINDS[kind].test(d) : (d) => beautyTags(d).includes(kind);
    found = list.pick((h) => (!region || h.region === region) && (!color || (h.vehicle === "Biển vàng") === (color === "vang")), isKind, q.trim() ? matcher(q) : null);
    showing = PAGE_SIZE;
    $("dgCount").textContent = found.length ? `${num(found.length)} biển, biển đẹp xếp trước` : "Phiên này không có biển như vậy. Bạn bớt điều kiện lọc, hoặc gửi con số bên dưới để chúng tôi tìm ở các phiên sau.";
    render();
    const u = new URLSearchParams();
    for (const [k, v] of [["phien", plan === plans[0] ? "" : plan.tep], ["q", $("dgQ").value.trim()], ["tinh", region], ["dang", kind], ["mau", color]]) if (v) u.set(k, v);
    history.replaceState(history.state, "", location.pathname + (`${u}` ? `?${u}` : "") + location.hash);
  };
  const open = async (next) => {
    plan = next;
    document.querySelectorAll("[data-ngay]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.ngay === groupOf(plan)));
    $("dgXe").innerHTML = plans.filter((p) => groupOf(p) === groupOf(plan)).map((p) => `<option value="${esc(p.tep)}">${p.xe} (${num(p.so)})</option>`).join("");
    $("dgXe").value = plan.tep;
    const [first, paper, vip] = MONEY[plan.xe];
    $("dgInfo").innerHTML = [...(plan.ngay ? [["Ngày đấu", dayText(plan.ngay, true)], ["Hạn nộp tiền đặt trước", dueText(plan.han)]] : [["Phiên đấu giá", `Thứ ${plan.phien}, công bố ${dayText(plan.cong)}`], ["Ngày đấu", plan.tu > vnNow() ? `Chưa xếp, sớm nhất ${dayText(plan.tu)}` : "Đang xếp lịch dần"]]), ["Giá khởi điểm", first], ["Tiền đặt trước", `${first} mỗi biển`], ["Tiền hồ sơ", `${paper} mỗi biển`]].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
    $("dgVip").innerHTML = `<b>Biển VIP đấu lại: đặt trước ${vip}.</b> Áp dụng cho ngũ quý 555.55 đến 999.99 và sảnh 567.89, từ sau lần đấu thứ hai.`;
    $("dgSource").href = plan.bai;
    if (!cache[plan.tep]) {
      $("dgList").innerHTML = `<div class="item item--wait"></div>`.repeat(8); $("dgMore").hidden = true;
      $("dgCount").textContent = "Đang tải danh sách…";
      try {
        const res = await fetch(`dau-gia/${next.tep}.json`, { cache: "no-cache" });
        if (!res.ok) throw new Error(`${res.status}`);
        cache[next.tep] = readAuction(await res.json());
      } catch (err) {
        console.error(err);
        if (plan !== next) return;
        $("dgList").innerHTML = "";
        $("dgCount").textContent = "Chưa tải được danh sách. Bạn tải lại trang, hoặc gửi con số bên dưới để chúng tôi tìm giúp.";
        return;
      }
      if (plan !== next) return; // khách đã chuyển sang phiên khác
    }
    list = cache[plan.tep];
    $("dgOld").hidden = plan.xe === "Xe máy"; // mới có giá cũ của ô tô
    const keep = $("dgTinh").value, regions = {};
    let gold = 0;
    for (const h of list.heads) { regions[h.region] = (regions[h.region] || 0) + h.n; if (h.vehicle === "Biển vàng") gold += h.n; }
    const near = ["Bắc Ninh", "Hà Nội", "TP HCM"];
    $("dgTinh").innerHTML = `<option value="">Tất cả tỉnh thành</option>${Object.keys(regions).sort((a, b) => near.includes(b) - near.includes(a) || (near.includes(a) ? near.indexOf(a) - near.indexOf(b) : a.localeCompare(b, "vi"))).map((r) => `<option value="${esc(r)}">${esc(r)} (${num(regions[r])})</option>`).join("")}`;
    $("dgTinh").value = regions[keep] ? keep : "";
    const color = $("dgMau").value;
    $("dgMau").innerHTML = gold ? `<option value="">Trắng và vàng</option><option value="trang">Biển trắng (${num(list.size - gold)})</option><option value="vang">Biển vàng (${num(gold)})</option>` : `<option value="">Biển trắng</option>`;
    $("dgMau").value = gold ? color : "";
    $("dgMau").disabled = !gold; // phiên xe máy chỉ có biển trắng
    filter();
  };

  $("dgDang").innerHTML = `<option value="">Mọi dạng số</option>${KINDS_BID.map((k) => `<option value="${k}">${KIND_NAMES[k] || k}</option>`).join("")}`;
  try { plans = await auctionPlans(); } catch (err) { console.error(err); $("dgNone").querySelector("p").textContent = "Chưa tải được lịch đấu giá. Bạn tải lại trang, hoặc gửi con số bên dưới để chúng tôi tìm giúp."; }
  $("dgWait").hidden = true;
  if (!plans.length) { $("dgNone").hidden = false; return; }

  $("dgList").addEventListener("click", (e) => { const b = e.target.closest("[data-gia]"); if (b) openOld(list.at(+b.dataset.gia)); });
  $("gcX").addEventListener("click", () => $("giaCu").close());
  closeOnBackdrop($("giaCu"));
  const u = new URLSearchParams(location.search);
  $("dgQ").value = u.get("q") || "";
  $("dgDang").value = KINDS_BID.includes(u.get("dang")) ? u.get("dang") : "";
  $("dgMau").value = ["trang", "vang"].includes(u.get("mau")) ? u.get("mau") : "";
  const days = [...new Set(plans.map(groupOf))];
  $("dgPlans").hidden = days.length < 2;
  $("dgPlans").innerHTML = days.map((d) => `<button type="button" data-ngay="${esc(d)}" aria-pressed="false"><b>${/^phien/.test(d) ? `Phiên ${d.slice(6)}, chưa xếp ngày` : `Đấu ngày ${dayText(d)}`}</b><small>${num(plans.filter((p) => groupOf(p) === d).reduce((n, p) => n + p.so, 0))} biển</small></button>`).join("");
  $("dgBox").hidden = false;
  $("dgPlans").addEventListener("click", (e) => { const b = e.target.closest("[data-ngay]"), same = b && plans.filter((p) => groupOf(p) === b.dataset.ngay); if (b) open(same.find((p) => p.xe === plan.xe) || same[0]); });
  $("dgXe").addEventListener("change", () => open(plans.find((p) => p.tep === $("dgXe").value)));
  $("dgForm").addEventListener("submit", (e) => { e.preventDefault(); filter(); $("dgCount").scrollIntoView({ block: "center" }); document.activeElement?.blur(); });
  let wait;
  $("dgQ").addEventListener("input", () => { clearTimeout(wait); wait = setTimeout(filter, 200); });
  for (const id of ["dgTinh", "dgDang", "dgMau"]) $(id).addEventListener("change", filter);
  $("dgMore").addEventListener("click", () => { showing += PAGE_SIZE; render(); });
  const tinh = u.get("tinh");
  if (tinh) $("dgTinh").innerHTML = `<option value="${esc(tinh)}" selected></option>`; // open() giữ lại nếu phiên có tỉnh này
  open(plans.find((p) => p.tep === u.get("phien")) || plans[0]);
});
