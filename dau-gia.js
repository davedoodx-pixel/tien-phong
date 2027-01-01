/* TIÊN PHONG – trang biển sắp đấu giá. Dữ liệu ở thư mục dau-gia/, do tools/build-auction.mjs lấy từ Cổng thông tin Bộ Công an.
   Nạp trước script.js, chạy khi trang đã sẵn sàng. */
"use strict";

document.addEventListener("DOMContentLoaded", async () => {
  const KINDS_BID = [...Object.keys(BEAUTY).filter((b) => b !== "Độc lạ"), ...Object.keys(KIND_NAMES)];
  const cache = {}; // tên tệp -> danh sách biển đã đọc
  let plans = [], plan = null, list = [], found = [], showing = PAGE_SIZE;

  // Theo thông báo đấu giá của từng phiên: tiền đặt trước, tiền hồ sơ mỗi biển, tiền đặt trước của biển VIP đấu lại
  const MONEY = { "Ô tô": ["40 triệu", "100.000 đ", "500 triệu"], "Xe máy": ["5 triệu", "50.000 đ", "50 triệu"] };

  const bidHTML = (p) => {
    const [first, , vip] = MONEY[plan.xe];
    const msg = bidMessage(p, plan);
    return `<article class="item item--bid">
      <div class="item__view">${plateHTML(p)}</div>
      <div class="item__body"><b>${esc(p.region)}</b><small class="item__meta">${esc(p.tags[0])} · ${soNut(p.digits).nut} nút</small><small class="item__meta">Đấu lúc ${p.at}, ${dayText(plan.ngay)}</small>${auctionVip(p.digits) ? `<small class="item__vip">Biển VIP, đặt trước ${first.replace(" triệu", "")} hoặc ${vip}</small>` : ""}</div>
      <a class="item__bid" href="${esc(zaloLink(msg))}" data-msg="${esc(msg)}" target="_blank" rel="noopener" aria-label="Nhờ đấu giá hộ biển ${esc(p.plate)}">Nhờ đấu giá hộ</a>
    </article>`;
  };
  const render = () => {
    $("dgList").innerHTML = found.slice(0, showing).map((p) => bidHTML(Object.assign(p, { tags: p.tags || beautyTags(p.digits) }))).join("");
    const left = found.length - showing;
    $("dgMore").hidden = left <= 0;
    $("dgMore").textContent = `Xem thêm ${Math.min(left, PAGE_SIZE)} biển`;
  };
  const filter = () => {
    const match = matcher($("dgQ").value), region = $("dgTinh").value, kind = $("dgDang").value, color = $("dgMau").value;
    const isKind = !kind ? () => true : KINDS[kind] ? (p) => KINDS[kind].test(p.digits) : (p) => beautyTags(p.digits).includes(kind);
    found = list.filter((p) => (!region || p.region === region) && match(p) && isKind(p) && (!color || (p.vehicle === "Biển vàng") === (color === "vang")));
    showing = PAGE_SIZE;
    $("dgCount").textContent = found.length ? `${found.length.toLocaleString("vi-VN")} biển, biển đẹp xếp trước` : "Phiên này không có biển như vậy. Bạn bớt điều kiện lọc, hoặc gửi con số bên dưới để chúng tôi tìm ở các phiên sau.";
    render();
    const u = new URLSearchParams();
    for (const [k, v] of [["phien", plan === plans[0] ? "" : plan.tep], ["q", $("dgQ").value.trim()], ["tinh", region], ["dang", kind], ["mau", color]]) if (v) u.set(k, v);
    history.replaceState(history.state, "", location.pathname + (`${u}` ? `?${u}` : "") + location.hash);
  };
  const open = async (next) => {
    plan = next;
    document.querySelectorAll("[data-ngay]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.ngay === plan.ngay));
    $("dgXe").innerHTML = plans.filter((p) => p.ngay === plan.ngay).map((p) => `<option value="${esc(p.tep)}">${p.xe} (${p.so.toLocaleString("vi-VN")})</option>`).join("");
    $("dgXe").value = plan.tep;
    const [first, paper, vip] = MONEY[plan.xe];
    $("dgInfo").innerHTML = [["Ngày đấu", dayText(plan.ngay, true)], ["Hạn nộp tiền đặt trước", dueText(plan.han)], ["Giá khởi điểm", first], ["Tiền đặt trước", `${first} mỗi biển`], ["Tiền hồ sơ", `${paper} mỗi biển`]].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
    $("dgVip").innerHTML = `<b>Biển VIP đấu lại: đặt trước ${vip}.</b> Áp dụng cho ngũ quý 555.55 đến 999.99 và sảnh 567.89, từ sau lần đấu thứ hai.`;
    $("dgSource").href = plan.bai;
    if (!cache[plan.tep]) {
      list = []; $("dgList").innerHTML = `<div class="item item--wait"></div>`.repeat(8); $("dgMore").hidden = true;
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
    const keep = $("dgTinh").value, regions = {};
    list.forEach((p) => (regions[p.region] = (regions[p.region] || 0) + 1));
    const near = ["Bắc Ninh", "Hà Nội", "TP HCM"];
    $("dgTinh").innerHTML = `<option value="">Tất cả tỉnh thành</option>${Object.keys(regions).sort((a, b) => near.includes(b) - near.includes(a) || (near.includes(a) ? near.indexOf(a) - near.indexOf(b) : a.localeCompare(b, "vi"))).map((r) => `<option value="${esc(r)}">${esc(r)} (${regions[r].toLocaleString("vi-VN")})</option>`).join("")}`;
    $("dgTinh").value = regions[keep] ? keep : "";
    const gold = list.filter((p) => p.vehicle === "Biển vàng").length, color = $("dgMau").value;
    $("dgMau").innerHTML = gold ? `<option value="">Trắng và vàng</option><option value="trang">Biển trắng (${(list.length - gold).toLocaleString("vi-VN")})</option><option value="vang">Biển vàng (${gold.toLocaleString("vi-VN")})</option>` : `<option value="">Biển trắng</option>`;
    $("dgMau").value = gold ? color : "";
    $("dgMau").disabled = !gold; // phiên xe máy chỉ có biển trắng
    filter();
  };

  $("dgDang").innerHTML = `<option value="">Mọi dạng số</option>${KINDS_BID.map((k) => `<option value="${k}">${KIND_NAMES[k] || k}</option>`).join("")}`;
  try { plans = await auctionPlans(); } catch (err) { console.error(err); $("dgNone").querySelector("p").textContent = "Chưa tải được lịch đấu giá. Bạn tải lại trang, hoặc gửi con số bên dưới để chúng tôi tìm giúp."; }
  $("dgWait").hidden = true;
  if (!plans.length) { $("dgNone").hidden = false; return; }

  const u = new URLSearchParams(location.search);
  $("dgQ").value = u.get("q") || "";
  $("dgDang").value = KINDS_BID.includes(u.get("dang")) ? u.get("dang") : "";
  $("dgMau").value = ["trang", "vang"].includes(u.get("mau")) ? u.get("mau") : "";
  const days = [...new Set(plans.map((p) => p.ngay))];
  $("dgPlans").hidden = days.length < 2;
  $("dgPlans").innerHTML = days.map((d) => `<button type="button" data-ngay="${esc(d)}" aria-pressed="false"><b>Đấu ngày ${dayText(d)}</b><small>${plans.filter((p) => p.ngay === d).reduce((n, p) => n + p.so, 0).toLocaleString("vi-VN")} biển</small></button>`).join("");
  $("dgBox").hidden = false;
  $("dgPlans").addEventListener("click", (e) => { const b = e.target.closest("[data-ngay]"), same = b && plans.filter((p) => p.ngay === b.dataset.ngay); if (b) open(same.find((p) => p.xe === plan.xe) || same[0]); });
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
