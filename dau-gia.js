/* TIÊN PHONG – trang biển sắp đấu giá. Dữ liệu ở thư mục dau-gia/, do tools/build-auction.mjs lấy từ Cổng thông tin Bộ Công an.
   Nạp trước script.js, chạy khi trang đã sẵn sàng. */
"use strict";

document.addEventListener("DOMContentLoaded", async () => {
  const KINDS_BID = [...Object.keys(BEAUTY).filter((b) => b !== "Độc lạ"), ...Object.keys(KIND_NAMES)];
  const cache = {}; // tên tệp -> danh sách biển đã đọc
  let plans = [], plan = null, list = [], found = [], showing = PAGE_SIZE;

  const bidHTML = (p) => {
    const msg = bidMessage(p, plan);
    return `<article class="item item--bid">
      <div class="item__view">${plateHTML(p)}</div>
      <div class="item__body"><b>${esc(p.region)}</b><small class="item__meta">${esc(p.tags[0])} · ${soNut(p.digits).nut} nút</small><small class="item__meta">Đấu lúc ${p.at}, ${dayText(plan.ngay)}</small></div>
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
    const match = matcher($("dgQ").value), region = $("dgTinh").value, kind = $("dgDang").value, nut = $("dgNut").value;
    const isKind = !kind ? () => true : KINDS[kind] ? (p) => KINDS[kind].test(p.digits) : (p) => beautyTags(p.digits).includes(kind);
    found = list.filter((p) => (!region || p.region === region) && match(p) && isKind(p) && (!nut || String(soNut(p.digits).nut) === nut));
    showing = PAGE_SIZE;
    $("dgCount").textContent = found.length ? `${found.length.toLocaleString("vi-VN")} biển, biển đẹp xếp trước` : "Phiên này không có biển như vậy. Bạn bớt điều kiện lọc, hoặc gửi con số bên dưới để chúng tôi tìm ở các phiên sau.";
    render();
    const u = new URLSearchParams();
    for (const [k, v] of [["phien", plan === plans[0] ? "" : plan.tep], ["q", $("dgQ").value.trim()], ["tinh", region], ["dang", kind], ["nut", nut]]) if (v) u.set(k, v);
    history.replaceState(history.state, "", location.pathname + (`${u}` ? `?${u}` : "") + location.hash);
  };
  const open = async (next) => {
    plan = next;
    document.querySelectorAll("[data-phien]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.phien === plan.tep));
    const first = plan.xe === "Xe máy" ? "5 triệu" : "40 triệu";
    $("dgInfo").innerHTML = [["Ngày đấu", dayText(plan.ngay, true)], ["Hạn nộp tiền đặt trước", dueText(plan.han)], ["Giá khởi điểm", first], ["Tiền đặt trước", `${first} mỗi biển`]].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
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
    filter();
  };

  $("dgDang").innerHTML = `<option value="">Mọi dạng số</option>${KINDS_BID.map((k) => `<option value="${k}">${KIND_NAMES[k] || k}</option>`).join("")}`;
  $("dgNut").innerHTML = `<option value="">Mọi số nút</option>${Array.from({ length: 10 }, (_, i) => `<option value="${i + 1}">${i + 1} nút</option>`).join("")}`;
  try { plans = await auctionPlans(); } catch (err) { console.error(err); $("dgNone").querySelector("p").textContent = "Chưa tải được lịch đấu giá. Bạn tải lại trang, hoặc gửi con số bên dưới để chúng tôi tìm giúp."; }
  $("dgWait").hidden = true;
  if (!plans.length) { $("dgNone").hidden = false; return; }

  const u = new URLSearchParams(location.search);
  $("dgQ").value = u.get("q") || "";
  $("dgDang").value = KINDS_BID.includes(u.get("dang")) ? u.get("dang") : "";
  $("dgNut").value = /^([1-9]|10)$/.test(u.get("nut")) ? u.get("nut") : "";
  $("dgPlans").innerHTML = plans.map((p) => `<button type="button" data-phien="${esc(p.tep)}" aria-pressed="false"><b>${p.xe}, ${dayText(p.ngay)}</b><small>${p.so.toLocaleString("vi-VN")} biển</small></button>`).join("");
  $("dgBox").hidden = false;
  $("dgPlans").addEventListener("click", (e) => { const b = e.target.closest("[data-phien]"); if (b) open(plans.find((p) => p.tep === b.dataset.phien)); });
  $("dgForm").addEventListener("submit", (e) => { e.preventDefault(); filter(); $("dgCount").scrollIntoView({ block: "center" }); document.activeElement?.blur(); });
  let wait;
  $("dgQ").addEventListener("input", () => { clearTimeout(wait); wait = setTimeout(filter, 200); });
  for (const id of ["dgTinh", "dgDang", "dgNut"]) $(id).addEventListener("change", filter);
  $("dgMore").addEventListener("click", () => { showing += PAGE_SIZE; render(); });
  const tinh = u.get("tinh");
  if (tinh) $("dgTinh").innerHTML = `<option value="${esc(tinh)}" selected></option>`; // open() giữ lại nếu phiên có tỉnh này
  open(plans.find((p) => p.tep === u.get("phien")) || plans[0]);
});
