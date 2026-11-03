import "./style.css";
import "./dashboard.css";
import {
  getMenu, saveMenu, getOrders, updateOrderStatus, getChats, STATUSES, resetAll
} from "./store.js";

const $ = (s) => document.querySelector(s);
const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const rupee = (n) => "₹" + Number(n || 0).toLocaleString("en-IN");
const fmt = (iso) =>
  new Date(iso).toLocaleString("en-IN", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
const fmtDate = (iso) =>
  new Date(iso).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
const fmtTime = (iso) =>
  new Date(iso).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });

const thumb = (src) =>
  src
    ? `<img class="thumb" src="${esc(src)}" alt="" loading="lazy" onerror="this.style.visibility='hidden'">`
    : `<span class="thumb"></span>`;
const imgOf = (name) => (getMenu().find((m) => m.name === name) || {}).image || "";

const barRow = (label, value, max, extra = "") =>
  `<div class="bar-row">
     <span class="bar-label">${extra}${esc(label)}</span>
     <div class="bar"><i style="width:${max ? Math.round((value / max) * 100) : 0}%"></i></div>
     <b>${value}</b>
   </div>`;

let activeTab = "voice";
let activeChat = null;

/* ---------- tabs ---------- */
function showTab(name) {
  if (!document.getElementById("tab-" + name)) name = "voice";
  activeTab = name;
  document.querySelectorAll(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === "tab-" + name));
  document.querySelectorAll("#tabs button").forEach((b) => b.classList.toggle("active", b.dataset.tab === name));
  if (location.hash !== "#" + name) history.replaceState(null, "", "#" + name);
}

$("#tabs").addEventListener("click", (e) => {
  const b = e.target.closest("button[data-tab]");
  if (b) showTab(b.dataset.tab);
});
window.addEventListener("hashchange", () => showTab(location.hash.slice(1)));

/* ---------- 1. AI Voice Orders dashboard ---------- */
function renderVoice() {
  const orders = getOrders();
  const chats = getChats();
  const valid = orders.filter((o) => o.status !== "Cancelled");
  const todayStr = new Date().toDateString();
  const todays = valid.filter((o) => new Date(o.createdAt).toDateString() === todayStr);
  const revenue = todays.reduce((s, o) => s + (o.total || 0), 0);
  const avg = todays.length ? Math.round(revenue / todays.length) : 0;
  const live = chats.filter((c) => c.outcome === "In progress");
  const confirmed = chats.filter((c) => c.outcome === "Confirmed").length;
  const conv = chats.length ? Math.round((confirmed / chats.length) * 100) : 0;

  $("#stats").innerHTML = [
    ["Orders today", todays.length],
    ["Revenue today", rupee(revenue)],
    ["Avg. order value", rupee(avg)],
    ["Conversations", chats.length],
    ["Conversion rate", conv + "%"],
    // ["In progress", live.length]
  ].map(([l, v]) => `<div class="stat"><span>${l}</span><strong>${v}</strong></div>`).join("");

  /* incoming orders */
  $("#latestOrders").innerHTML = orders.length
    ? orders.slice(0, 5).map((o) => `
        <div class="row">
          <div class="row-main">${thumb(imgOf(o.ordered_items))}
            <div>
              <strong>${esc(o.ordered_items)} × ${o.quantity}</strong>
              <small>${esc(o.customer_name)} · ${esc(o.order_type)} · ${fmtDate(o.createdAt)}, ${fmtTime(o.createdAt)}</small>
              ${o.delivery_address ? `<small>📍 ${esc(o.delivery_address)}</small>` : ""}
            </div>
          </div>
          <div class="row-end"><b>${rupee(o.total)}</b><span class="badge s-${esc(o.status)}">${esc(o.status)}</span></div>
        </div>`).join("")
    : `<p class="empty">No orders yet. Place one from the website chat.</p>`;

  /* live chats */
  $("#liveChats").innerHTML = live.length
    ? live.slice(0, 5).map((c) => `
        <div class="row link" data-chat="${c.id}">
          <div><strong>${esc(c.customer)}</strong><small>${c.messages.length} messages · ${fmt(c.startedAt)}</small></div>
          <span class="badge s-Pending">Live</span>
        </div>`).join("")
    : `<p class="empty">No active conversations.</p>`;

  /* top selling items */
  const byItem = {};
  valid.forEach((o) => (byItem[o.ordered_items] = (byItem[o.ordered_items] || 0) + (o.quantity || 1)));
  const top = Object.entries(byItem).sort((a, b) => b[1] - a[1]).slice(0, 5);
  $("#topItems").innerHTML = top.length
    ? top.map(([name, qty]) => barRow(name, qty, top[0][1], thumb(imgOf(name)))).join("")
    : `<p class="empty">No sales yet.</p>`;

  /* order status */
  const counts = STATUSES.map((s) => [s, orders.filter((o) => o.status === s).length]);
  const maxStatus = Math.max(1, ...counts.map((c) => c[1]));
  $("#statusBars").innerHTML = orders.length
    ? counts.map(([s, n]) => barRow(s, n, maxStatus)).join("")
    : `<p class="empty">No orders yet.</p>`;

  /* pickup vs delivery */
  const pick = valid.filter((o) => o.order_type === "Pickup").length;
  const del = valid.filter((o) => o.order_type === "Delivery").length;
  const totalType = pick + del;
  $("#typeSplit").innerHTML = totalType
    ? `<div class="split-bar">
         <i class="pk" style="width:${(pick / totalType) * 100}%"></i>
         <i class="dl" style="width:${(del / totalType) * 100}%"></i>
       </div>
       <div class="legend"><span><em class="pk"></em>Pickup <b>${pick}</b></span><span><em class="dl"></em>Delivery <b>${del}</b></span></div>`
    : `<p class="empty">No orders yet.</p>`;

  /* last 7 days */
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push({
      label: d.toLocaleDateString("en-IN", { weekday: "short" }),
      key: d.toDateString(),
      n: 0
    });
  }
  valid.forEach((o) => {
    const k = new Date(o.createdAt).toDateString();
    const d = days.find((x) => x.key === k);
    if (d) d.n++;
  });
  const maxDay = Math.max(1, ...days.map((d) => d.n));
  $("#weekChart").innerHTML = days.map((d) => `
    <div class="col"><b>${d.n}</b><i style="height:${Math.max(4, (d.n / maxDay) * 110)}px"></i><span>${d.label}</span></div>`).join("");
}

$("#liveChats").addEventListener("click", (e) => {
  const r = e.target.closest("[data-chat]");
  if (r) { activeChat = r.dataset.chat; showTab("conversations"); renderChats(); }
});

/* ---------- 2. Conversations ---------- */
function renderChats() {
  const chats = getChats();
  if (!activeChat && chats.length) activeChat = chats[0].id;

  $("#chatList").innerHTML = chats.length
    ? chats.map((c) => `
        <button class="chat-item ${c.id === activeChat ? "on" : ""}" data-chat="${c.id}">
          <strong>${esc(c.customer)}</strong>
          <small>${fmt(c.startedAt)} · ${c.messages.length} msgs</small>
          <span class="badge o-${esc(c.outcome.replace(" ", ""))}">${esc(c.outcome)}</span>
        </button>`).join("")
    : `<p class="empty">No conversations yet.</p>`;

  const chat = chats.find((c) => c.id === activeChat);
  $("#chatView").innerHTML = chat
    ? `<h3>${esc(chat.customer)} <small class="muted">· ${esc(chat.outcome)}</small></h3>
       <div class="transcript">
         ${chat.messages.map((m) => `
           <div class="bubble ${m.role}"><span>${esc(m.text)}</span><time>${fmtTime(m.time)}</time></div>`).join("")}
       </div>`
    : `<p class="empty">Select a conversation to read the transcript.</p>`;
}

$("#chatList").addEventListener("click", (e) => {
  const b = e.target.closest("[data-chat]");
  if (b) { activeChat = b.dataset.chat; renderChats(); }
});

/* ---------- 3. Menu & availability ---------- */
function renderMenu() {
  $("#menuTable").innerHTML = getMenu().map((m) => `
    <tr data-id="${m.id}" class="${m.available ? "" : "off"}">
      <td>${thumb(m.image)}</td>
      <td>${esc(m.name)}</td>
      <td>${esc(m.category)}</td>
      <td><input class="price-in" type="number" min="0" value="${m.price}" /></td>
      <td><label class="switch"><input type="checkbox" class="avail" ${m.available ? "checked" : ""}><i></i></label>
          <small>${m.available ? "Available" : "Sold out"}</small></td>
      <td><button class="icon-btn del" title="Delete">🗑</button></td>
    </tr>`).join("");
}

$("#menuTable").addEventListener("change", (e) => {
  const tr = e.target.closest("tr");
  if (!tr) return;
  const menu = getMenu();
  const item = menu.find((m) => m.id === tr.dataset.id);
  if (!item) return;
  if (e.target.classList.contains("avail")) item.available = e.target.checked;
  if (e.target.classList.contains("price-in")) item.price = Math.max(0, Number(e.target.value) || 0);
  saveMenu(menu);
  renderMenu();
});

$("#menuTable").addEventListener("click", (e) => {
  if (!e.target.classList.contains("del")) return;
  const id = e.target.closest("tr").dataset.id;
  saveMenu(getMenu().filter((m) => m.id !== id));
  renderMenu();
});

$("#addItemBtn").addEventListener("click", () => {
  const name = $("#newName").value.trim();
  const price = Number($("#newPrice").value);
  const category = $("#newCategory").value.trim() || "Other";
  if (!name || !(price >= 0) || $("#newPrice").value === "") return;
  const menu = getMenu();
  menu.push({
    id: "m" + Date.now().toString(36),
    name, price, category,
    available: true,
    image: $("#newImage").value.trim()
  });
  saveMenu(menu);
  ["#newName", "#newPrice", "#newCategory", "#newImage"].forEach((s) => ($(s).value = ""));
  renderMenu();
});

/* ---------- 4. Order tracking ---------- */
$("#orderFilter").innerHTML = ["All", ...STATUSES].map((s) => `<option>${s}</option>`).join("");

function filteredOrders() {
  const q = $("#orderSearch").value.trim().toLowerCase();
  const st = $("#orderFilter").value;
  return getOrders().filter((o) =>
    (st === "All" || o.status === st) &&
    (!q || [o.id, o.customer_name, o.phone_number, o.ordered_items, o.delivery_address].join(" ").toLowerCase().includes(q))
  );
}

function renderOrders() {
  const rows = filteredOrders();
  $("#orderTable").innerHTML = rows.length
    ? rows.map((o) => `
      <tr data-id="${o.id}">
        <td>${esc(o.id)}</td>
        <td>${fmtDate(o.createdAt)}</td>
        <td>${fmtTime(o.createdAt)}</td>
        <td>${esc(o.customer_name)}</td>
        <td>${esc(o.phone_number)}</td>
        <td><div class="row-main">${thumb(imgOf(o.ordered_items))}<span>${esc(o.ordered_items)}</span></div></td>
        <td>${o.quantity}</td>
        <td>${esc(o.order_type)}</td>
        <td class="addr">${o.delivery_address ? esc(o.delivery_address) : "—"}</td>
        <td>${esc((o.estimated_time || "—").replace(" (ready for pickup)", ""))}</td>
        <td>${rupee(o.total)}</td>
        <td><select class="status-sel s-${esc(o.status)}">
          ${STATUSES.map((s) => `<option ${s === o.status ? "selected" : ""}>${s}</option>`).join("")}
        </select></td>
      </tr>`).join("")
    : `<tr><td colspan="12" class="empty">No orders found.</td></tr>`;
}

$("#orderTable").addEventListener("change", (e) => {
  if (!e.target.classList.contains("status-sel")) return;
  updateOrderStatus(e.target.closest("tr").dataset.id, e.target.value);
  renderAll();
});
$("#orderSearch").addEventListener("input", renderOrders);
$("#orderFilter").addEventListener("change", renderOrders);

$("#exportBtn").addEventListener("click", () => {
  const head = ["ID", "Date", "Time", "Customer", "Phone", "Item", "Qty", "Type", "Address", "Est. time", "Total", "Status"];
  const cell = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const lines = filteredOrders().map((o) =>
    [o.id, fmtDate(o.createdAt), fmtTime(o.createdAt), o.customer_name, o.phone_number, o.ordered_items,
     o.quantity, o.order_type, o.delivery_address, o.estimated_time, o.total, o.status].map(cell).join(",")
  );
  const blob = new Blob([[head.join(","), ...lines].join("\n")], { type: "text/csv" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "banana-leaf-orders.csv";
  a.click();
  URL.revokeObjectURL(a.href);
});

$("#resetBtn").addEventListener("click", () => {
  if (confirm("Delete ALL orders, conversations and menu changes?")) {
    resetAll();
    activeChat = null;
    renderAll();
  }
});

/* ---------- boot + live refresh ---------- */
function renderAll() {
  renderVoice();
  renderChats();
  renderMenu();
  renderOrders();
}

window.addEventListener("storage", renderAll);
window.addEventListener("focus", renderAll);

showTab(location.hash.slice(1) || "voice");
renderAll();