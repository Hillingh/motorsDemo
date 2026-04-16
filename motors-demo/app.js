const routes = [
  {
    key: "home",
    title: "主頁",
    icon: "⌂",
    leaf: true,
  },
  {
    key: "vehicle",
    title: "車輛管理",
    icon: "◔",
    children: [
      { key: "vehicle-info", title: "車輛信息" },
      { key: "vehicle-code", title: "車鑰匙箱密碼" },
      { key: "vehicle-repair", title: "維修記錄" },
      { key: "vehicle-repair-history", title: "維修記錄歷史數據" },
      { key: "vehicle-repair-cost", title: "維修費用對比表" },
      { key: "vehicle-tunnel", title: "隧道路路費" },
      { key: "vehicle-ticket", title: "交通違例(告票)" },
      { key: "vehicle-accident", title: "交通意外" },
      { key: "vehicle-accident-liability", title: "交通意外-自負" },
      { key: "vehicle-inspect", title: "驗車記錄" },
      { key: "vehicle-remind", title: "驗車提醒" },
    ],
  },
  {
    key: "driver",
    title: "司機管理",
    icon: "◔",
    children: [
      { key: "driver-info", title: "司機信息" },
      { key: "driver-deposit", title: "司機按金記錄" },
      { key: "driver-payment", title: "司機交款登記" },
      { key: "driver-payment-history", title: "交款登記歷史數據" },
      { key: "driver-rent", title: "司機租金方案" },
      { key: "driver-report", title: "司機報銷登記" },
      { key: "driver-pass", title: "壞賬準備" },
      { key: "driver-apply", title: "司機離職申請" },
      { key: "driver-department", title: "司機部門設定" },
      { key: "driver-recruit", title: "招聘信息" },
    ],
  },
  { key: "schedule", title: "編更管理", icon: "◔", children: [] },
  { key: "taxi-test", title: "的士筆試", icon: "◔", children: [] },
  { key: "garage", title: "車房管理", icon: "◔", children: [] },
  { key: "finance", title: "財務管理", icon: "◔", children: [] },
  { key: "crm", title: "CRM管理", icon: "◔", children: [] },
  { key: "setting", title: "系統設置", icon: "◔", children: [] },
];

const state = {
  activeKey: "driver-deposit",
  expanded: new Set(["vehicle", "driver"]),
  dashboard: {
    year: "",
  },
  payment: {
    selectedDriverId: "",
    unsettledPage: 1,
    recordPage: 1,
    showDriverPicker: true,
    driverKeyword: "",
    filters: {
      keyword: "",
      month: "",
      from: "",
      to: "",
      employment: "",
      status: "",
      audit: "",
    },
  },
};

const vehicleRows = [
  { id: "V-001", plate: "AA1234", model: "Toyota Crown", rentType: "日租", status: "在租", due: "2026-04-20" },
  { id: "V-012", plate: "BC4490", model: "Nissan Cedric", rentType: "週租", status: "維修", due: "2026-04-18" },
  { id: "V-026", plate: "LE8821", model: "Toyota Prius", rentType: "日租", status: "在租", due: "2026-04-19" },
];

const driverRows = [
  { id: "D-1009", name: "陳志明", phone: "9123 6789", deposit: 8000, rentPlan: "A方案", balance: -1200, nextDate: "2026-04-18" },
  { id: "D-1017", name: "李家豪", phone: "6332 9021", deposit: 10000, rentPlan: "B方案", balance: 300, nextDate: "2026-04-20" },
  { id: "D-1042", name: "黃美玲", phone: "9880 2281", deposit: 6000, rentPlan: "A方案", balance: -400, nextDate: "2026-04-17" },
];

const depositRows = [
  {
    recId: "DEP-2026-0416-01",
    txnType: "收取",
    driverId: "D-1009",
    name: "陳志明",
    plate: "AA1234",
    standard: 8000,
    paid: 6000,
    refunded: 0,
    remain: 2000,
    channel: "FPS",
    status: "未結清",
    updateAt: "2026-04-16 10:30",
  },
  {
    recId: "DEP-2026-0415-03",
    txnType: "收取",
    driverId: "D-1017",
    name: "李家豪",
    plate: "BC4490",
    standard: 10000,
    paid: 10000,
    refunded: 0,
    remain: 0,
    channel: "轉數快",
    status: "已結清",
    updateAt: "2026-04-15 18:20",
  },
  {
    recId: "DEP-2026-0416-R01",
    txnType: "退還",
    driverId: "D-1017",
    name: "李家豪",
    plate: "BC4490",
    standard: 10000,
    paid: 10000,
    refunded: 2000,
    remain: 0,
    channel: "銀行轉帳",
    status: "已退部分",
    updateAt: "2026-04-16 16:10",
  },
  {
    recId: "DEP-2026-0414-09",
    txnType: "收取",
    driverId: "D-1042",
    name: "黃美玲",
    plate: "LE8821",
    standard: 6000,
    paid: 4000,
    refunded: 0,
    remain: 2000,
    channel: "現金",
    status: "未結清",
    updateAt: "2026-04-14 14:05",
  },
];

const paymentRows = [
  {
    recId: "PAY-2026-0416-11",
    driverId: "D-1009",
    name: "陳志明",
    rentStart: "2026-04-11",
    rentEnd: "",
    paymentDate: "2026-04-16",
    employment: "在職",
    rentDue: 2800,
    paid: 1800,
    method: "銀行轉帳",
    status: "部分結清",
    audit: "待審核",
  },
  {
    recId: "PAY-2026-0409-05",
    driverId: "D-1009",
    name: "陳志明",
    rentStart: "2026-04-04",
    rentEnd: "",
    paymentDate: "2026-04-09",
    employment: "在職",
    rentDue: 2800,
    paid: 2800,
    method: "FPS",
    status: "已結清",
    audit: "已審核",
  },
  {
    recId: "PAY-2026-0416-07",
    driverId: "D-1017",
    name: "李家豪",
    rentStart: "2026-04-11",
    rentEnd: "",
    paymentDate: "2026-04-16",
    employment: "在職",
    rentDue: 3200,
    paid: 3200,
    method: "FPS",
    status: "已結清",
    audit: "已審核",
  },
  {
    recId: "PAY-2026-0408-12",
    driverId: "D-1017",
    name: "李家豪",
    rentStart: "2026-04-04",
    rentEnd: "",
    paymentDate: "2026-04-08",
    employment: "在職",
    rentDue: 3200,
    paid: 2600,
    method: "銀行轉帳",
    status: "部分結清",
    audit: "已審核",
  },
  {
    recId: "PAY-2026-0415-14",
    driverId: "D-1042",
    name: "黃美玲",
    rentStart: "2026-04-10",
    rentEnd: "2026-04-16",
    paymentDate: "2026-04-15",
    employment: "離職",
    rentDue: 2800,
    paid: 1800,
    method: "現金",
    status: "欠款中",
    audit: "待審核",
  },
  {
    recId: "PAY-2026-0407-09",
    driverId: "D-1042",
    name: "黃美玲",
    rentStart: "2026-04-03",
    rentEnd: "2026-04-16",
    paymentDate: "2026-04-07",
    employment: "離職",
    rentDue: 2800,
    paid: 1400,
    method: "現金",
    status: "部分結清",
    audit: "已審核",
  },
  {
    recId: "PAY-2026-0416-03",
    driverId: "D-1066",
    name: "吳國強",
    rentStart: "2026-04-10",
    rentEnd: "",
    paymentDate: "2026-04-16",
    employment: "在職",
    rentDue: 3000,
    paid: 0,
    method: "銀行轉帳",
    status: "欠款中",
    audit: "待審核",
  },
  {
    recId: "PAY-2026-0409-02",
    driverId: "D-1066",
    name: "吳國強",
    rentStart: "2026-04-03",
    rentEnd: "",
    paymentDate: "2026-04-09",
    employment: "在職",
    rentDue: 3000,
    paid: 2200,
    method: "FPS",
    status: "部分結清",
    audit: "已審核",
  },
  {
    recId: "PAY-2026-0416-15",
    driverId: "D-1078",
    name: "周文彬",
    rentStart: "2026-04-11",
    rentEnd: "",
    paymentDate: "2026-04-16",
    employment: "在職",
    rentDue: 3000,
    paid: 3000,
    method: "FPS",
    status: "已結清",
    audit: "已審核",
  },
  {
    recId: "PAY-2026-0408-18",
    driverId: "D-1078",
    name: "周文彬",
    rentStart: "2026-04-04",
    rentEnd: "",
    paymentDate: "2026-04-08",
    employment: "在職",
    rentDue: 3000,
    paid: 1200,
    method: "支票",
    status: "部分結清",
    audit: "待審核",
  },
  {
    recId: "PAY-2026-0415-21",
    driverId: "D-1083",
    name: "林家寶",
    rentStart: "2026-04-09",
    rentEnd: "",
    paymentDate: "2026-04-15",
    employment: "在職",
    rentDue: 2800,
    paid: 2000,
    method: "銀行轉帳",
    status: "部分結清",
    audit: "待審核",
  },
  {
    recId: "PAY-2026-0408-31",
    driverId: "D-1083",
    name: "林家寶",
    rentStart: "2026-04-02",
    rentEnd: "",
    paymentDate: "2026-04-08",
    employment: "在職",
    rentDue: 2800,
    paid: 2800,
    method: "FPS",
    status: "已結清",
    audit: "已審核",
  },
  {
    recId: "PAY-2026-0416-19",
    driverId: "D-1091",
    name: "張麗珊",
    rentStart: "2026-04-11",
    rentEnd: "",
    paymentDate: "2026-04-16",
    employment: "在職",
    rentDue: 3200,
    paid: 1000,
    method: "現金",
    status: "部分結清",
    audit: "待審核",
  },
  {
    recId: "PAY-2026-0409-23",
    driverId: "D-1091",
    name: "張麗珊",
    rentStart: "2026-04-04",
    rentEnd: "",
    paymentDate: "2026-04-09",
    employment: "在職",
    rentDue: 3200,
    paid: 0,
    method: "現金",
    status: "欠款中",
    audit: "待審核",
  },
  {
    recId: "PAY-2026-0414-08",
    driverId: "D-1102",
    name: "何志成",
    rentStart: "2026-04-08",
    rentEnd: "",
    paymentDate: "2026-04-14",
    employment: "在職",
    rentDue: 3000,
    paid: 3000,
    method: "銀行轉帳",
    status: "已結清",
    audit: "已審核",
  },
  {
    recId: "PAY-2026-0407-04",
    driverId: "D-1102",
    name: "何志成",
    rentStart: "2026-04-01",
    rentEnd: "",
    paymentDate: "2026-04-07",
    employment: "在職",
    rentDue: 3000,
    paid: 2600,
    method: "FPS",
    status: "部分結清",
    audit: "已審核",
  },
];

const sidebar = document.getElementById("sidebar");
const pageTitle = document.getElementById("pageTitle");
const pageBody = document.getElementById("pageBody");
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalForm = document.getElementById("modalForm");

function formatMoney(value) {
  return Number(value).toLocaleString("zh-HK");
}

function getUnpaidAmount(row) {
  return Math.max(row.rentDue - row.paid, 0);
}

function csvCell(value) {
  const text = String(value ?? "");
  return `"${text.replaceAll("\"", "\"\"")}"`;
}

function downloadCsv(filename, headers, rows) {
  const csv = [headers.map(csvCell).join(","), ...rows.map((r) => r.map(csvCell).join(","))].join("\n");
  const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function paginate(rows, page, size) {
  const totalPages = Math.max(Math.ceil(rows.length / size), 1);
  const current = Math.min(Math.max(page, 1), totalPages);
  const start = (current - 1) * size;
  return {
    rows: rows.slice(start, start + size),
    current,
    totalPages,
  };
}

function buildMonthlyTotalsByYear(year) {
  const due = Array(12).fill(0);
  const paid = Array(12).fill(0);
  paymentRows.forEach((r) => {
    const d = new Date(`${r.paymentDate}T00:00:00`);
    if (Number.isNaN(d.getTime()) || d.getFullYear() !== year) return;
    const m = d.getMonth();
    due[m] += r.rentDue;
    paid[m] += r.paid;
  });
  return { due, paid };
}

function flatRouteTitle(key) {
  for (const item of routes) {
    if (item.key === key) return item.title;
    if (item.children) {
      const child = item.children.find((x) => x.key === key);
      if (child) return child.title;
    }
  }
  return "未命名頁面";
}

function renderSidebar() {
  sidebar.innerHTML = "";

  routes.forEach((group) => {
    const wrap = document.createElement("div");
    wrap.className = "menu-group";

    const btn = document.createElement("button");
    btn.className = "menu-main";
    btn.type = "button";
    const isExpanded = state.expanded.has(group.key);
    const hasChildren = Array.isArray(group.children);

    btn.innerHTML = `
      <span class="left"><span class="icon">${group.icon}</span><span>${group.title}</span></span>
      <span class="caret">${hasChildren ? (isExpanded ? "⌄" : "‹") : ""}</span>
    `;

    btn.addEventListener("click", () => {
      if (!hasChildren) {
        state.activeKey = group.key;
      } else {
        if (state.expanded.has(group.key)) state.expanded.delete(group.key);
        else state.expanded.add(group.key);

        if (!group.children.length) state.activeKey = group.key;
      }
      rerender();
    });

    wrap.appendChild(btn);

    if (hasChildren && isExpanded && group.children.length) {
      const ul = document.createElement("ul");
      ul.className = "menu-sub";
      group.children.forEach((sub) => {
        const li = document.createElement("li");
        const subBtn = document.createElement("button");
        subBtn.type = "button";
        subBtn.className = state.activeKey === sub.key ? "active" : "";
        subBtn.textContent = `◻ ${sub.title}`;
        subBtn.addEventListener("click", () => {
          state.activeKey = sub.key;
          rerender();
        });
        li.appendChild(subBtn);
        ul.appendChild(li);
      });
      wrap.appendChild(ul);
    }

    sidebar.appendChild(wrap);
  });
}

function wireCreateAndEdit(pageType) {
  pageBody.querySelectorAll("[data-action='create']").forEach((el) => {
    el.addEventListener("click", () => openModal("create", pageType));
  });
  pageBody.querySelectorAll("[data-action='edit']").forEach((el) => {
    el.addEventListener("click", () => openModal("edit", pageType, el.dataset.id));
  });
  pageBody.querySelectorAll("[data-action='refund']").forEach((el) => {
    el.addEventListener("click", () => openModal("refund", pageType));
  });
  pageBody.querySelectorAll("[data-action='pick-trips']").forEach((el) => {
    el.addEventListener("click", () => openModal("pick-trips", pageType, el.dataset.driverId));
  });
  pageBody.querySelectorAll("[data-action='audit']").forEach((el) => {
    el.addEventListener("click", () => openModal("audit", pageType, el.dataset.id || ""));
  });
  pageBody.querySelectorAll("[data-action='audit-batch']").forEach((el) => {
    el.addEventListener("click", () => openModal("audit-batch", pageType));
  });
}

function renderVehiclePage() {
  pageBody.innerHTML = `
    <div class="toolbar">
      <div class="filters">
        <input placeholder="車牌 / 車型搜尋" />
        <select>
          <option>全部狀態</option>
          <option>在租</option>
          <option>維修</option>
        </select>
        <button class="ghost">查詢</button>
      </div>
      <div>
        <button class="ghost">批量導入</button>
        <button class="primary" data-action="create">新增車輛</button>
      </div>
    </div>
    <div class="table-wrap">
      <table>
        <thead>
          <tr><th>車輛編號</th><th>車牌</th><th>車型</th><th>租賃方式</th><th>狀態</th><th>下次到期</th><th>操作</th></tr>
        </thead>
        <tbody>
          ${vehicleRows
            .map(
              (r) => `<tr>
            <td>${r.id}</td>
            <td>${r.plate}</td>
            <td>${r.model}</td>
            <td>${r.rentType}</td>
            <td><span class="badge ${r.status === "在租" ? "ok" : "warn"}">${r.status}</span></td>
            <td>${r.due}</td>
            <td><button class="ghost" data-action="edit" data-id="${r.id}">編輯</button></td>
          </tr>`
            )
            .join("")}
        </tbody>
      </table>
    </div>
  `;
  wireCreateAndEdit("vehicle");
}

function renderDriverInfoPage() {
  pageBody.innerHTML = `
    <div class="toolbar">
      <div class="filters">
        <input placeholder="司機姓名 / 編號" />
        <select>
          <option>全部方案</option>
          <option>A方案</option>
          <option>B方案</option>
        </select>
        <button class="ghost">查詢</button>
      </div>
      <div>
        <button class="ghost">導出</button>
        <button class="primary" data-action="create">新增司機</button>
      </div>
    </div>
    <div class="table-wrap">
      <table>
        <thead>
          <tr><th>司機編號</th><th>姓名</th><th>電話</th><th>按金(HKD)</th><th>租金方案</th><th>當前欠款</th><th>下次交租</th><th>操作</th></tr>
        </thead>
        <tbody>
          ${driverRows
            .map(
              (r) => `<tr>
            <td>${r.id}</td>
            <td>${r.name}</td>
            <td>${r.phone}</td>
            <td>${formatMoney(r.deposit)}</td>
            <td>${r.rentPlan}</td>
            <td>${r.balance}</td>
            <td>${r.nextDate}</td>
            <td><button class="ghost" data-action="edit" data-id="${r.id}">編輯</button></td>
          </tr>`
            )
            .join("")}
        </tbody>
      </table>
    </div>
  `;
  wireCreateAndEdit("driver");
}

function renderDepositPage() {
  const collectionRows = depositRows.filter((r) => r.txnType !== "退還");
  const totalStandard = collectionRows.reduce((sum, r) => sum + r.standard, 0);
  const totalPaid = collectionRows.reduce((sum, r) => sum + r.paid, 0);
  const totalRefund = depositRows.reduce((sum, r) => sum + (r.refunded || 0), 0);
  const totalRemain = collectionRows.reduce((sum, r) => sum + r.remain, 0);

  pageBody.innerHTML = `
    <div class="stats-grid">
      <article class="stat-card"><span>按金應收總額</span><strong>HKD ${formatMoney(totalStandard)}</strong></article>
      <article class="stat-card"><span>按金已收總額</span><strong>HKD ${formatMoney(totalPaid)}</strong></article>
      <article class="stat-card"><span>已退按金總額</span><strong>HKD ${formatMoney(totalRefund)}</strong></article>
      <article class="stat-card"><span>按金待收總額</span><strong>HKD ${formatMoney(totalRemain)}</strong></article>
      <article class="stat-card"><span>未結清司機數</span><strong>${collectionRows.filter((r) => r.remain > 0).length} 人</strong></article>
    </div>
    <div class="toolbar">
      <div class="filters">
        <input placeholder="司機編號 / 姓名" />
        <select>
          <option>全部狀態</option>
          <option>已結清</option>
          <option>未結清</option>
        </select>
        <input type="date" />
        <button class="ghost">查詢</button>
      </div>
      <div>
        <button class="ghost">導出台賬</button>
        <button class="ghost" data-action="refund">退按金</button>
        <button class="primary" data-action="create">新增按金記錄</button>
      </div>
    </div>
    <div class="table-wrap">
      <table>
        <thead>
          <tr><th>記錄編號</th><th>交易類型</th><th>司機</th><th>車牌</th><th>應收按金</th><th>已收按金</th><th>已退按金</th><th>待收按金</th><th>收款方式</th><th>狀態</th><th>更新時間</th><th>操作</th></tr>
        </thead>
        <tbody>
          ${depositRows
            .map(
              (r) => `<tr>
              <td>${r.recId}</td>
              <td><span class="badge ${r.txnType === "退還" ? "warn" : "ok"}">${r.txnType}</span></td>
              <td>${r.driverId} / ${r.name}</td>
              <td>${r.plate}</td>
              <td>${formatMoney(r.standard)}</td>
              <td>${formatMoney(r.paid)}</td>
              <td>${formatMoney(r.refunded || 0)}</td>
              <td>${formatMoney(r.remain)}</td>
              <td>${r.channel}</td>
              <td><span class="badge ${r.status === "已結清" ? "ok" : "warn"}">${r.status}</span></td>
            <td>${r.updateAt}</td>
            <td><button class="ghost" data-action="edit" data-id="${r.recId}">編輯</button></td>
          </tr>`
            )
            .join("")}
        </tbody>
      </table>
    </div>
    <section class="timeline">
      <h3>最近跟進</h3>
      <div class="timeline-item"><b>2026-04-16 10:35</b><span>財務已確認 DEP-2026-0416-01 收到 HKD 2,000，待補附件。</span></div>
      <div class="timeline-item"><b>2026-04-15 18:25</b><span>D-1017 按金已結清，自動解除風險標記。</span></div>
    </section>
  `;
  wireCreateAndEdit("driver-deposit");
}

function renderPaymentPage() {
  const unsettledByDriver = paymentRows.reduce((acc, row) => {
    const unpaid = getUnpaidAmount(row);
    if (!unpaid) return acc;
    const key = row.driverId;
    if (!acc[key]) {
      acc[key] = {
        driverId: row.driverId,
        name: row.name,
        count: 0,
        unpaid: 0,
      };
    }
    acc[key].count += 1;
    acc[key].unpaid += unpaid;
    return acc;
  }, {});
  const unsettledDrivers = Object.values(unsettledByDriver).sort((a, b) => b.unpaid - a.unpaid);
  const keyword = state.payment.driverKeyword.trim();
  const filteredUnsettled = unsettledDrivers.filter((d) =>
    keyword ? `${d.driverId} ${d.name}`.toLowerCase().includes(keyword.toLowerCase()) : true
  );
  const unsettledPager = paginate(filteredUnsettled, state.payment.unsettledPage, 8);
  state.payment.unsettledPage = unsettledPager.current;

  const recordsBase = state.payment.selectedDriverId
    ? paymentRows.filter((r) => r.driverId === state.payment.selectedDriverId)
    : [...paymentRows];
  const f = state.payment.filters;
  const monthOptions = Array.from(new Set(paymentRows.map((r) => r.paymentDate.slice(0, 7)))).sort((a, b) => b.localeCompare(a));
  const records = recordsBase.filter((r) => {
    const text = `${r.recId} ${r.driverId} ${r.name}`.toLowerCase();
    if (f.keyword && !text.includes(f.keyword.toLowerCase())) return false;
    if (f.month && !r.paymentDate.startsWith(f.month)) return false;
    if (f.from && r.paymentDate < f.from) return false;
    if (f.to && r.paymentDate > f.to) return false;
    if (f.employment && r.employment !== f.employment) return false;
    if (f.status && r.status !== f.status) return false;
    if (f.audit && r.audit !== f.audit) return false;
    return true;
  });
  records.sort((a, b) => b.paymentDate.localeCompare(a.paymentDate));

  const recordPager = paginate(records, state.payment.recordPage, 10);
  state.payment.recordPage = recordPager.current;

  const totalDue = records.reduce((sum, r) => sum + r.rentDue, 0);
  const totalPaid = records.reduce((sum, r) => sum + r.paid, 0);
  const pending = totalDue - totalPaid;

  pageBody.innerHTML = `
    <div class="stats-grid">
      <article class="stat-card"><span>應收金額</span><strong>HKD ${formatMoney(totalDue)}</strong></article>
      <article class="stat-card"><span>已收金額</span><strong>HKD ${formatMoney(totalPaid)}</strong></article>
      <article class="stat-card"><span>待收金額</span><strong>HKD ${formatMoney(pending)}</strong></article>
      <article class="stat-card"><span>當前記錄筆數</span><strong>${records.length} 筆</strong></article>
    </div>
    <div class="toolbar">
      <div class="filters">
        <button class="ghost ${state.payment.showDriverPicker ? "active" : ""}" data-action="toggle-driver-picker">未結清司機 (${unsettledDrivers.length})</button>
        <button class="ghost ${!state.payment.selectedDriverId && !state.payment.showDriverPicker ? "active" : ""}" data-action="filter-all">全部交款記錄</button>
        ${
          state.payment.selectedDriverId
            ? `<button class="ghost active" data-action="clear-driver">已選司機: ${state.payment.selectedDriverId} ×</button>`
            : ""
        }
      </div>
      <div>
        <button class="ghost" data-action="audit-batch">批量審核</button>
        <button class="ghost" data-action="export-payment">導出CSV</button>
        <button class="primary" data-action="pick-trips" data-driver-id="${state.payment.selectedDriverId}" ${state.payment.selectedDriverId ? "" : "disabled"}>去交款登記</button>
      </div>
    </div>
    ${
      state.payment.showDriverPicker
        ? `<section class="driver-picker-panel">
      <div class="picker-head">
        <b>未結清司機選擇</b>
        <button class="ghost" data-action="close-driver-picker">收起</button>
      </div>
      <div class="picker-tools">
        <input id="driverKeywordInput" placeholder="搜尋司機編號 / 姓名" value="${keyword}" />
      </div>
      <div class="picker-grid">
        ${
          unsettledPager.rows.length
            ? unsettledPager.rows
                .map(
                  (d) => `<button class="picker-item ${state.payment.selectedDriverId === d.driverId ? "active" : ""}" data-action="filter-driver" data-driver-id="${d.driverId}">
            <b>${d.driverId} / ${d.name}</b>
            <span>未交總額: HKD ${formatMoney(d.unpaid)}</span>
          </button>`
                )
                .join("")
            : `<div class="placeholder">沒有符合條件的未結清司機</div>`
        }
      </div>
      <div class="pager">
        <button class="ghost" data-action="unsettled-prev">上一頁</button>
        <span>第 ${unsettledPager.current} / ${unsettledPager.totalPages} 頁</span>
        <button class="ghost" data-action="unsettled-next">下一頁</button>
      </div>
    </section>`
        : ""
    }
    <section class="record-intro">
      <h3>全部交款記錄</h3>
      <p>本表展示全部交款流水，支持按自然月匯總篩選與CSV導出，並可單筆/批量審核。</p>
    </section>
    <div class="toolbar">
      <div class="filters">
        <input id="filterKeyword" placeholder="記錄編號 / 司機編號 / 姓名" value="${f.keyword}" />
        <select id="filterMonth">
          <option value="">全部自然月</option>
          ${monthOptions.map((m) => `<option value="${m}" ${f.month === m ? "selected" : ""}>${m}</option>`).join("")}
        </select>
        <input id="filterFrom" type="date" value="${f.from}" />
        <input id="filterTo" type="date" value="${f.to}" />
        <select id="filterEmployment">
          <option value="">全部在職狀態</option>
          <option value="在職" ${f.employment === "在職" ? "selected" : ""}>在職</option>
          <option value="離職" ${f.employment === "離職" ? "selected" : ""}>離職</option>
        </select>
        <select id="filterStatus">
          <option value="">全部結算狀態</option>
          <option value="已結清" ${f.status === "已結清" ? "selected" : ""}>已結清</option>
          <option value="部分結清" ${f.status === "部分結清" ? "selected" : ""}>部分結清</option>
          <option value="欠款中" ${f.status === "欠款中" ? "selected" : ""}>欠款中</option>
        </select>
        <select id="filterAudit">
          <option value="">全部審核狀態</option>
          <option value="已審核" ${f.audit === "已審核" ? "selected" : ""}>已審核</option>
          <option value="待審核" ${f.audit === "待審核" ? "selected" : ""}>待審核</option>
        </select>
        <button class="ghost" data-action="apply-record-filters">查詢</button>
        <button class="ghost" data-action="reset-record-filters">重置</button>
      </div>
    </div>
    <div class="table-wrap">
      <table>
        <thead>
          <tr><th>登記編號</th><th>交款日期</th><th>司機</th><th>在職狀態</th><th>租期開始</th><th>末期時間</th><th>應收金額</th><th>本次交款</th><th>未交金額</th><th>方式</th><th>結算狀態</th><th>審核狀態</th><th>操作</th></tr>
        </thead>
        <tbody>
          ${
            recordPager.rows.length
              ? recordPager.rows
                  .map(
                    (r) => `<tr>
              <td>${r.recId}</td>
              <td>${r.paymentDate}</td>
              <td>${r.driverId} / ${r.name}</td>
              <td><span class="badge ${r.employment === "在職" ? "ok" : "warn"}">${r.employment}</span></td>
              <td>${r.rentStart}</td>
              <td>${r.rentEnd || "-"}</td>
              <td>${formatMoney(r.rentDue)}</td>
              <td>${formatMoney(r.paid)}</td>
              <td>${formatMoney(getUnpaidAmount(r))}</td>
              <td>${r.method}</td>
              <td><span class="badge ${r.status === "已結清" ? "ok" : "warn"}">${r.status}</span></td>
              <td><span class="badge ${r.audit === "已審核" ? "ok" : "warn"}">${r.audit}</span></td>
              <td><button class="ghost" data-action="audit" data-id="${r.recId}">審核</button></td>
            </tr>`
                  )
                  .join("")
              : `<tr><td colspan="13">目前沒有交款記錄</td></tr>`
          }
        </tbody>
      </table>
    </div>
    <div class="pager">
      <button class="ghost" data-action="records-prev">上一頁</button>
      <span>第 ${recordPager.current} / ${recordPager.totalPages} 頁</span>
      <button class="ghost" data-action="records-next">下一頁</button>
    </div>
  `;

  pageBody.querySelector("[data-action='filter-all']")?.addEventListener("click", () => {
    state.payment.selectedDriverId = "";
    state.payment.recordPage = 1;
    renderPaymentPage();
  });
  pageBody.querySelector("[data-action='clear-driver']")?.addEventListener("click", () => {
    state.payment.selectedDriverId = "";
    state.payment.recordPage = 1;
    renderPaymentPage();
  });
  pageBody.querySelector("[data-action='toggle-driver-picker']")?.addEventListener("click", () => {
    state.payment.showDriverPicker = !state.payment.showDriverPicker;
    renderPaymentPage();
  });
  pageBody.querySelector("[data-action='close-driver-picker']")?.addEventListener("click", () => {
    state.payment.showDriverPicker = false;
    renderPaymentPage();
  });
  pageBody.querySelector("#driverKeywordInput")?.addEventListener("input", (e) => {
    state.payment.driverKeyword = e.target.value;
    state.payment.unsettledPage = 1;
    renderPaymentPage();
  });
  pageBody.querySelectorAll("[data-action='filter-driver']").forEach((el) => {
    el.addEventListener("click", () => {
      state.payment.selectedDriverId = el.dataset.driverId || "";
      state.payment.recordPage = 1;
      state.payment.showDriverPicker = false;
      renderPaymentPage();
    });
  });
  pageBody.querySelector("[data-action='unsettled-prev']")?.addEventListener("click", () => {
    state.payment.unsettledPage -= 1;
    renderPaymentPage();
  });
  pageBody.querySelector("[data-action='unsettled-next']")?.addEventListener("click", () => {
    state.payment.unsettledPage += 1;
    renderPaymentPage();
  });
  pageBody.querySelector("[data-action='records-prev']")?.addEventListener("click", () => {
    state.payment.recordPage -= 1;
    renderPaymentPage();
  });
  pageBody.querySelector("[data-action='records-next']")?.addEventListener("click", () => {
    state.payment.recordPage += 1;
    renderPaymentPage();
  });
  pageBody.querySelector("[data-action='apply-record-filters']")?.addEventListener("click", () => {
    state.payment.filters.keyword = (pageBody.querySelector("#filterKeyword")?.value || "").trim();
    state.payment.filters.month = pageBody.querySelector("#filterMonth")?.value || "";
    state.payment.filters.from = pageBody.querySelector("#filterFrom")?.value || "";
    state.payment.filters.to = pageBody.querySelector("#filterTo")?.value || "";
    state.payment.filters.employment = pageBody.querySelector("#filterEmployment")?.value || "";
    state.payment.filters.status = pageBody.querySelector("#filterStatus")?.value || "";
    state.payment.filters.audit = pageBody.querySelector("#filterAudit")?.value || "";
    state.payment.recordPage = 1;
    renderPaymentPage();
  });
  pageBody.querySelector("[data-action='reset-record-filters']")?.addEventListener("click", () => {
    state.payment.filters = {
      keyword: "",
      month: "",
      from: "",
      to: "",
      employment: "",
      status: "",
      audit: "",
    };
    state.payment.recordPage = 1;
    renderPaymentPage();
  });
  pageBody.querySelector("[data-action='export-payment']")?.addEventListener("click", () => {
    const headers = [
      "登記編號",
      "交款日期",
      "司機編號",
      "司機姓名",
      "在職狀態",
      "租期開始",
      "末期時間",
      "應收金額",
      "本次交款",
      "未交金額",
      "收款方式",
      "結算狀態",
      "審核狀態",
    ];
    const rows = records.map((r) => [
      r.recId,
      r.paymentDate,
      r.driverId,
      r.name,
      r.employment,
      r.rentStart,
      r.rentEnd || "",
      r.rentDue,
      r.paid,
      getUnpaidAmount(r),
      r.method,
      r.status,
      r.audit,
    ]);
    const suffix = f.month || "all";
    downloadCsv(`交款記錄_${suffix}.csv`, headers, rows);
  });
  wireCreateAndEdit("driver-payment");
}

function renderPlaceholder() {
  const title = flatRouteTitle(state.activeKey);
  pageBody.innerHTML = `<div class="placeholder">${title} - 二級頁面演示暫留空</div>`;
}

function renderLeaderDashboard() {
  const monthKeys = Array.from(new Set(paymentRows.map((r) => r.paymentDate.slice(0, 7)))).sort((a, b) => b.localeCompare(a));
  const currentMonth = monthKeys[0] || "";
  const prevMonth = monthKeys[1] || "";
  const yearOptions = Array.from(new Set(paymentRows.map((r) => Number(r.paymentDate.slice(0, 4))))).sort((a, b) => b - a);
  if (!state.dashboard.year || !yearOptions.includes(state.dashboard.year)) {
    state.dashboard.year = yearOptions[0] || new Date().getFullYear();
  }
  const selectedYear = state.dashboard.year;
  const compareYear = selectedYear - 1;
  const inCurrentMonth = paymentRows.filter((r) => (currentMonth ? r.paymentDate.startsWith(currentMonth) : true));
  const inPrevMonth = paymentRows.filter((r) => (prevMonth ? r.paymentDate.startsWith(prevMonth) : false));

  const sumDue = (rows) => rows.reduce((sum, r) => sum + r.rentDue, 0);
  const sumPaid = (rows) => rows.reduce((sum, r) => sum + r.paid, 0);
  const sumPending = (rows) => rows.reduce((sum, r) => sum + getUnpaidAmount(r), 0);

  const totalDue = sumDue(inCurrentMonth);
  const totalPaid = sumPaid(inCurrentMonth);
  const totalPending = sumPending(inCurrentMonth);
  const collectionRate = totalDue ? ((totalPaid / totalDue) * 100).toFixed(1) : "0.0";
  const prevDue = sumDue(inPrevMonth);
  const prevPaid = sumPaid(inPrevMonth);
  const prevPending = sumPending(inPrevMonth);
  const prevRate = prevDue ? (prevPaid / prevDue) * 100 : 0;

  function deltaText(cur, prev, suffix = "") {
    if (!prev) return "較上月 --";
    const ratio = ((cur - prev) / prev) * 100;
    const sign = ratio >= 0 ? "+" : "";
    return `較上月 ${sign}${ratio.toFixed(1)}%${suffix}`;
  }

  const overdueAmount = inCurrentMonth
    .filter((r) => r.status === "欠款中")
    .reduce((sum, r) => sum + getUnpaidAmount(r), 0);
  const unsettledDrivers = new Map();
  inCurrentMonth.forEach((r) => {
    const unpaid = getUnpaidAmount(r);
    if (!unpaid) return;
    const prev = unsettledDrivers.get(r.driverId) || { name: r.name, unpaid: 0 };
    prev.unpaid += unpaid;
    unsettledDrivers.set(r.driverId, prev);
  });
  const unsettledTop = Array.from(unsettledDrivers.entries())
    .map(([driverId, info]) => ({ driverId, name: info.name, unpaid: info.unpaid }))
    .sort((a, b) => b.unpaid - a.unpaid)
    .slice(0, 8);

  const onRentVehicles = vehicleRows.filter((v) => v.status === "在租").length;
  const vehicleRate = vehicleRows.length ? ((onRentVehicles / vehicleRows.length) * 100).toFixed(1) : "0.0";

  const totalDepositStandard = depositRows.filter((d) => d.txnType !== "退還").reduce((sum, d) => sum + d.standard, 0);
  const totalDepositPaid = depositRows.filter((d) => d.txnType !== "退還").reduce((sum, d) => sum + d.paid, 0);
  const depositCoverage = totalDepositStandard ? ((totalDepositPaid / totalDepositStandard) * 100).toFixed(1) : "0.0";
  const pendingAudit = inCurrentMonth.filter((r) => r.audit === "待審核").length;
  const prevAudit = inPrevMonth.filter((r) => r.audit === "待審核").length;

  const trendMap = inCurrentMonth.reduce((acc, r) => {
    acc[r.paymentDate] = (acc[r.paymentDate] || 0) + r.paid;
    return acc;
  }, {});
  const trend = Object.entries(trendMap)
    .sort((a, b) => a[0].localeCompare(b[0]))
    .slice(-8)
    .map(([date, amount]) => ({ date: date.slice(5), amount }));
  const maxTrend = Math.max(...trend.map((t) => t.amount), 1);

  const rateNum = Number(collectionRate);
  const signalRate = rateNum < 85 ? "red" : rateNum < 92 ? "yellow" : "green";
  const signalOverdue = overdueAmount > 12000 ? "red" : overdueAmount > 6000 ? "yellow" : "green";
  const signalAudit = pendingAudit > 8 ? "red" : pendingAudit > 4 ? "yellow" : "green";
  const thisYearTotals = buildMonthlyTotalsByYear(selectedYear);
  const prevYearTotals = buildMonthlyTotalsByYear(compareYear);

  pageBody.innerHTML = `
    <section class="dashboard-head">
      <h3>經營看板</h3>
      <p>統計區間：${currentMonth || "-"}（自然月）｜口徑：交款登記、按金台賬，預設包含全部審核狀態。</p>
      <div class="dash-actions">
        <button class="ghost" data-nav-route="driver-payment">查看交款明細</button>
        <button class="ghost" data-nav-route="driver-deposit">查看按金明細</button>
      </div>
    </section>
    <div class="kpi-grid boss">
      <article class="kpi-card"><span>本月應收金額</span><strong>HKD ${formatMoney(totalDue)}</strong><em>${deltaText(totalDue, prevDue)}</em></article>
      <article class="kpi-card"><span>本月已收金額</span><strong>HKD ${formatMoney(totalPaid)}</strong><em>${deltaText(totalPaid, prevPaid)}</em></article>
      <article class="kpi-card"><span>本月回款率</span><strong>${collectionRate}%</strong><em>${deltaText(rateNum, prevRate)}</em></article>
      <article class="kpi-card"><span>本月待收金額</span><strong>HKD ${formatMoney(totalPending)}</strong><em>${deltaText(totalPending, prevPending)}</em></article>
      <article class="kpi-card"><span>逾期風險金額</span><strong>HKD ${formatMoney(overdueAmount)}</strong><em>欠款中記錄口徑</em></article>
      <article class="kpi-card"><span>待審核積壓</span><strong>${pendingAudit} 筆</strong><em>${deltaText(pendingAudit, prevAudit, "（筆）")}</em></article>
    </div>
    <div class="signal-grid">
      <article class="signal-card"><span>回款率預警</span><b class="${signalRate}">${signalRate === "red" ? "紅色" : signalRate === "yellow" ? "黃色" : "綠色"}</b><small>規則: <85% 紅, 85-92% 黃</small></article>
      <article class="signal-card"><span>逾期金額預警</span><b class="${signalOverdue}">${signalOverdue === "red" ? "紅色" : signalOverdue === "yellow" ? "黃色" : "綠色"}</b><small>規則: >12,000 紅</small></article>
      <article class="signal-card"><span>審核積壓預警</span><b class="${signalAudit}">${signalAudit === "red" ? "紅色" : signalAudit === "yellow" ? "黃色" : "綠色"}</b><small>規則: >8 筆 紅</small></article>
    </div>
    <div class="dash-grid">
      <section class="dash-card">
        <h4>近8天回款趨勢</h4>
        <div class="trend-bars">
          ${trend
            .map(
              (t) => `<div class="bar-col">
              <span class="bar-value">${formatMoney(t.amount)}</span>
              <div class="bar-track"><i style="height:${Math.max((t.amount / maxTrend) * 100, 6)}%"></i></div>
              <small>${t.date}</small>
            </div>`
            )
            .join("")}
        </div>
      </section>
      <section class="dash-card">
        <h4>本月 vs 上月對比</h4>
        <div class="status-list">
          <div class="status-row"><span>應收金額</span><div class="status-bar"><i style="width:${prevDue ? Math.min((totalDue / prevDue) * 100, 100) : 100}%"></i></div><b>${deltaText(totalDue, prevDue).replace("較上月 ", "")}</b></div>
          <div class="status-row"><span>已收金額</span><div class="status-bar"><i style="width:${prevPaid ? Math.min((totalPaid / prevPaid) * 100, 100) : 100}%"></i></div><b>${deltaText(totalPaid, prevPaid).replace("較上月 ", "")}</b></div>
          <div class="status-row"><span>回款率</span><div class="status-bar"><i style="width:${Math.min(rateNum, 100)}%"></i></div><b>${collectionRate}%</b></div>
        </div>
      </section>
      <section class="dash-card full">
        <div class="chart-head">
          <h4>自然月金額對比（ECharts）</h4>
          <div class="filters">
            <label>年份</label>
            <select id="dashboardYear">
              ${yearOptions.map((y) => `<option value="${y}" ${y === selectedYear ? "selected" : ""}>${y}</option>`).join("")}
            </select>
          </div>
        </div>
        <div id="monthlyCompareChart" class="chart-box"></div>
      </section>
      <section class="dash-card full">
        <h4>未結清司機風險排行（本月）</h4>
        <div class="risk-table">
          <table>
            <thead><tr><th>司機</th><th>未交總額</th><th>操作</th></tr></thead>
            <tbody>
              ${unsettledTop
                .map(
                  (d) => `<tr>
                <td>${d.driverId} / ${d.name}</td>
                <td>HKD ${formatMoney(d.unpaid)}</td>
                <td><button class="ghost" data-nav-route="driver-payment" data-driver-id="${d.driverId}">下鑽交款記錄</button></td>
              </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  `;

  pageBody.querySelectorAll("[data-nav-route]").forEach((el) => {
    el.addEventListener("click", () => {
      const route = el.dataset.navRoute;
      if (route === "driver-payment") {
        state.payment.selectedDriverId = el.dataset.driverId || "";
        state.payment.recordPage = 1;
      }
      if (route) {
        state.activeKey = route;
        rerender();
      }
    });
  });
  pageBody.querySelector("#dashboardYear")?.addEventListener("change", (e) => {
    state.dashboard.year = Number(e.target.value);
    renderLeaderDashboard();
  });

  const chartDom = document.getElementById("monthlyCompareChart");
  if (chartDom && window.echarts) {
    const instance = window.echarts.getInstanceByDom(chartDom) || window.echarts.init(chartDom);
    instance.setOption({
      tooltip: { trigger: "axis" },
      legend: { top: 4, data: [`${selectedYear} 應收`, `${selectedYear} 已收`, `${compareYear} 已收`] },
      grid: { left: 48, right: 20, top: 40, bottom: 32 },
      xAxis: {
        type: "category",
        data: ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"],
      },
      yAxis: { type: "value", axisLabel: { formatter: "{value}" } },
      series: [
        {
          name: `${selectedYear} 應收`,
          type: "bar",
          itemStyle: { color: "#93c5fd" },
          data: thisYearTotals.due,
        },
        {
          name: `${selectedYear} 已收`,
          type: "line",
          smooth: true,
          itemStyle: { color: "#1d4ed8" },
          data: thisYearTotals.paid,
        },
        {
          name: `${compareYear} 已收`,
          type: "line",
          smooth: true,
          itemStyle: { color: "#94a3b8" },
          lineStyle: { type: "dashed" },
          data: prevYearTotals.paid,
        },
      ],
    });
    window.addEventListener("resize", () => instance.resize(), { once: true });
  } else if (chartDom) {
    chartDom.innerHTML = "<div class='placeholder'>ECharts 未載入，無法顯示圖表</div>";
  }
}

function openModal(mode, type, id = "") {
  const titleMap = {
    vehicle: "車輛",
    driver: "司機",
    "driver-deposit": "按金記錄",
    "driver-payment": "交款登記",
  };

  const modeLabel =
    mode === "create"
      ? "新增"
      : mode === "edit"
        ? "編輯"
        : mode === "refund"
          ? "退按金"
          : mode === "audit" || mode === "audit-batch"
            ? "審核"
            : "提交";
  modalTitle.textContent = `${modeLabel}${titleMap[type] || "資料"}${id ? ` (${id})` : ""}`;

  const formMap = {
    vehicle: `
      <label>車輛編號<input value="${mode === "edit" ? id : ""}" /></label>
      <label>車牌號碼<input placeholder="例如：AB1234" /></label>
      <label>車型<input placeholder="Toyota Crown" /></label>
      <label>租賃方式<select><option>日租</option><option>週租</option><option>月租</option></select></label>
      <label>押金金額<input type="number" placeholder="0" /></label>
      <label>到期日期<input type="date" /></label>
      <label class="full">備註<input placeholder="可填維修狀態、特殊條款" /></label>
    `,
    driver: `
      <label>司機編號<input value="${mode === "edit" ? id : ""}" /></label>
      <label>姓名<input placeholder="司機姓名" /></label>
      <label>手機號<input placeholder="9123 6789" /></label>
      <label>身份證號<input placeholder="A123456(7)" /></label>
      <label>按金金額<input type="number" placeholder="0" /></label>
      <label>租金方案<select><option>A方案</option><option>B方案</option><option>自定義</option></select></label>
      <label>起租日期<input type="date" /></label>
      <label>部門<select><option>日班</option><option>夜班</option><option>替更</option></select></label>
      <label class="full">備註<input placeholder="可填風險等級、跟進記錄" /></label>
    `,
      "driver-deposit": mode === "refund"
        ? `
      <label>退款單號<input value="自動生成" /></label>
      <label>司機編號<input placeholder="D-xxxx" /></label>
      <label>司機姓名<input placeholder="司機姓名" /></label>
      <label>關聯車牌<input placeholder="AA1234" /></label>
      <label>可退餘額(HKD)<input type="number" placeholder="0" /></label>
      <label>本次退款(HKD)<input type="number" placeholder="0" /></label>
      <label>退款方式<select><option>銀行轉帳</option><option>FPS</option><option>現金</option></select></label>
      <label>退款日期<input type="date" /></label>
      <label class="full">退款原因/備註<input placeholder="可填離職結算、扣罰後退款說明" /></label>
    `
        : `
        <label>按金記錄編號<input value="${mode === "edit" ? id : "自動生成"}" /></label>
        <label>司機編號<input placeholder="D-xxxx" /></label>
        <label>司機姓名<input placeholder="司機姓名" /></label>
        <label>關聯車牌<input placeholder="AA1234" /></label>
        <label>按金標準(HKD)<input type="number" placeholder="0" /></label>
      <label>本次收取(HKD)<input type="number" placeholder="0" /></label>
        <label>收款方式<select><option>FPS</option><option>銀行轉帳</option><option>現金</option></select></label>
        <label>入賬日期<input type="date" /></label>
        <label class="full">附件/備註<input placeholder="可填收據編號、異常說明" /></label>
      `,
    "driver-payment":
      mode === "pick-trips"
        ? `
      <div class="full trip-list">
        ${(paymentRows
          .filter((r) => r.driverId === id && getUnpaidAmount(r) > 0)
          .map(
            (r) => `<label class="trip-item">
          <input type="checkbox" checked />
          <span>${r.recId} | 租期開始: ${r.rentStart} | 應收金額: HKD ${formatMoney(r.rentDue)} | 已交: HKD ${formatMoney(r.paid)} | 未交: HKD ${formatMoney(getUnpaidAmount(r))}</span>
        </label>`
          )
          .join("") || `<div>該司機目前沒有可提交的未結清出車記錄。</div>`)}
      </div>
      <label>本次提交日期<input type="date" value="2026-04-16" /></label>
      <label>提交人<input placeholder="財務員工" /></label>
      <label>審核狀態<select><option>待審核</option><option>已審核</option></select></label>
      <label class="full">提交備註<input placeholder="可填對賬說明、附件編號" /></label>
    `
        : mode === "audit" || mode === "audit-batch"
          ? `
      <label>${mode === "audit" ? "交款記錄編號" : "批量審核範圍"}<input value="${mode === "audit" ? id : "當前篩選結果"}" /></label>
      <label>審核結果<select><option>通過</option><option>退回補件</option></select></label>
      <label>審核人<input placeholder="財務主管" /></label>
      <label>審核日期<input type="date" value="2026-04-16" /></label>
      <label class="full">審核意見<input placeholder="可填對賬差異、附件缺失等說明" /></label>
    `
        : `
      <label>交款登記編號<input value="${mode === "edit" ? id : "自動生成"}" /></label>
      <label>司機編號<input placeholder="D-xxxx" /></label>
      <label>租期開始<input type="date" /></label>
      <label>末期時間(離職才填)<input type="date" /></label>
      <label>交款日期<input type="date" /></label>
      <label>應收金額(HKD)<input type="number" placeholder="0" /></label>
      <label>本次交款(HKD)<input type="number" placeholder="0" /></label>
      <label>未交金額(HKD)<input type="number" placeholder="0" /></label>
      <label>收款方式<select><option>FPS</option><option>銀行轉帳</option><option>現金</option></select></label>
      <label>在職狀態<select><option>在職</option><option>離職</option></select></label>
      <label>審核狀態<select><option>待審核</option><option>已審核</option></select></label>
      <label class="full">登記備註<input placeholder="可填扣款說明、審批人" /></label>
    `,
  };

  modalForm.innerHTML = formMap[type] || formMap.driver;

  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
}

function renderMain() {
  pageTitle.textContent = flatRouteTitle(state.activeKey);

  if (state.activeKey === "home") {
    renderLeaderDashboard();
    return;
  }

  if (state.activeKey === "vehicle-info") {
    renderVehiclePage();
    return;
  }

  if (state.activeKey === "driver-info") {
    renderDriverInfoPage();
    return;
  }

  if (state.activeKey === "driver-deposit") {
    renderDepositPage();
    return;
  }

  if (state.activeKey === "driver-payment") {
    renderPaymentPage();
    return;
  }

  renderPlaceholder();
}

function rerender() {
  renderSidebar();
  renderMain();
}

document.getElementById("closeModal").addEventListener("click", closeModal);
document.getElementById("cancelModal").addEventListener("click", closeModal);
document.getElementById("submitModal").addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

rerender();
