(() => {
const ledger = {
  income: 8250,
  monthlySpend: [
    { month: "Dec", amount: 4720 },
    { month: "Jan", amount: 4385 },
    { month: "Feb", amount: 4890 },
    { month: "Mar", amount: 4615 },
    { month: "Apr", amount: 5128 },
    { month: "May", amount: 4862 },
  ],
  categories: [
    { name: "Housing", amount: 1850, previous: 1850, budget: 1900, color: "#123f73" },
    { name: "Food", amount: 842, previous: 714, budget: 760, color: "#b9471f" },
    { name: "Transport", amount: 436, previous: 510, budget: 520, color: "#007268" },
    { name: "Lifestyle", amount: 608, previous: 450, budget: 560, color: "#74456d" },
    { name: "Utilities", amount: 314, previous: 306, budget: 340, color: "#5d6c25" },
    { name: "Health", amount: 276, previous: 198, budget: 300, color: "#a56a00" },
    { name: "Travel", amount: 536, previous: 1100, budget: 700, color: "#6a5529" },
  ],
  paymentMethods: [
    { name: "Visa Signature", amount: 2384, color: "#123f73" },
    { name: "Debit", amount: 1310, color: "#007268" },
    { name: "Amex Gold", amount: 898, color: "#b9471f" },
    { name: "Auto-pay", amount: 270, color: "#74456d" },
  ],
  transactions: [
    { date: "May 27", merchant: "Fresh City Market", category: "Food", method: "Visa Signature", amount: 86.42 },
    { date: "May 26", merchant: "City Cycling", category: "Transport", method: "Debit", amount: 42.8 },
    { date: "May 25", merchant: "Orbit Books", category: "Lifestyle", method: "Amex Gold", amount: 64.35 },
    { date: "May 24", merchant: "Downtown Pharmacy", category: "Health", method: "Visa Signature", amount: 118.9 },
    { date: "May 22", merchant: "Hydro One", category: "Utilities", method: "Auto-pay", amount: 132.14 },
    { date: "May 21", merchant: "Union Station", category: "Transport", method: "Debit", amount: 28.5 },
    { date: "May 20", merchant: "Sugo", category: "Food", method: "Amex Gold", amount: 74.2 },
    { date: "May 18", merchant: "Riverside Rent", category: "Housing", method: "Auto-pay", amount: 1850 },
    { date: "May 16", merchant: "Porter Airlines", category: "Travel", method: "Visa Signature", amount: 386.6 },
    { date: "May 14", merchant: "Figma", category: "Lifestyle", method: "Visa Signature", amount: 22 },
    { date: "May 12", merchant: "No Frills", category: "Food", method: "Debit", amount: 128.76 },
    { date: "May 10", merchant: "GoodLife Fitness", category: "Health", method: "Visa Signature", amount: 79.99 },
  ],
  recurring: [
    { name: "Riverside Rent", category: "Housing", amount: 1850 },
    { name: "Hydro One", category: "Utilities", amount: 132.14 },
    { name: "GoodLife Fitness", category: "Health", amount: 79.99 },
    { name: "Figma", category: "Lifestyle", amount: 22 },
  ],
};

const formatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

const preciseFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const formatCurrency = (value, precise = false) => (precise ? preciseFormatter : formatter).format(value);
const percent = (value) => `${Math.round(value)}%`;
const qs = (selector) => document.querySelector(selector);

const totalSpend = ledger.categories.reduce((sum, category) => sum + category.amount, 0);
const previousSpend = ledger.categories.reduce((sum, category) => sum + category.previous, 0);
const totalBudget = ledger.categories.reduce((sum, category) => sum + category.budget, 0);
const recurringTotal = ledger.recurring.reduce((sum, item) => sum + item.amount, 0);
const largestCategory = [...ledger.categories].sort((a, b) => b.amount - a.amount)[0];
const fastestRiser = [...ledger.categories].sort(
  (a, b) => b.amount - b.previous - (a.amount - a.previous),
)[0];
const mostPressedBudget = [...ledger.categories].sort((a, b) => b.amount / b.budget - a.amount / a.budget)[0];
const dailyAverage = totalSpend / 27;
const savingsRate = ((ledger.income - totalSpend) / ledger.income) * 100;
const monthChange = ((totalSpend - previousSpend) / previousSpend) * 100;
const forecastTotal = dailyAverage * 31;
const flexRoom = totalBudget - totalSpend;
const quietWin = [...ledger.categories].sort(
  (a, b) => a.amount - a.previous - (b.amount - b.previous),
)[0];

function setText(selector, value) {
  const element = qs(selector);

  if (element) {
    element.textContent = value;
  }
}

function initializeSummary() {
  const topShare = (largestCategory.amount / totalSpend) * 100;
  const budgetUsed = (totalSpend / totalBudget) * 100;
  const direction = monthChange >= 0 ? "up" : "down";

  setText("#monthly-insight", `${largestCategory.name} sets the tone for May at ${percent(topShare)} of spend, while the full month is ${direction} ${Math.abs(monthChange).toFixed(1)}% from April.`);
  setText("#total-spent", formatCurrency(totalSpend));
  setText("#monthly-change", `${direction} ${Math.abs(monthChange).toFixed(1)}% month over month`);
  setText("#savings-rate", percent(savingsRate));
  setText("#largest-category", largestCategory.name);
  setText("#budget-used", percent(budgetUsed));
  setText("#budget-summary", `${formatCurrency(totalSpend)} used from a ${formatCurrency(totalBudget)} monthly plan.`);
  setText("#recurring-total", formatCurrency(recurringTotal));
  setText("#daily-average", formatCurrency(dailyAverage));
  setText("#fastest-riser", fastestRiser.name);
  setText("#riser-summary", `${fastestRiser.name} moved up by ${formatCurrency(fastestRiser.amount - fastestRiser.previous)} compared with April.`);
  setText("#forecast-total", formatCurrency(forecastTotal));
  setText("#flex-room", formatCurrency(flexRoom));
  setText("#quiet-win", quietWin.name);
  setText("#category-summary", `${ledger.categories.length} categories, arranged by share of the month.`);
  setText("#trend-summary", `May finished ${formatCurrency(Math.abs(totalSpend - previousSpend))} ${totalSpend > previousSpend ? "above" : "below"} April.`);
  setText("#payment-summary", `${ledger.paymentMethods[0].name} is the most-used source this month.`);
  setText("#top-category-insight", `${largestCategory.name} anchors ${percent(topShare)} of May spend.`);
  setText("#budget-insight", `${mostPressedBudget.name} is at ${percent((mostPressedBudget.amount / mostPressedBudget.budget) * 100)} of budget.`);
  setText("#fixed-cost-summary", `${formatCurrency(recurringTotal)} is committed before flexible spending begins.`);
}

function renderCategoryDonut() {
  const donut = qs("#category-donut");
  const legend = qs("#category-legend");

  if (!donut || !legend) {
    return;
  }

  let cursor = 0;
  const segments = ledger.categories.map((category) => {
    const start = cursor;
    const end = cursor + (category.amount / totalSpend) * 100;
    cursor = end;
    return `${category.color} ${start.toFixed(2)}% ${end.toFixed(2)}%`;
  });

  donut.style.background = `conic-gradient(${segments.join(", ")})`;
  donut.dataset.center = `${formatCurrency(totalSpend)} total`;
  donut.setAttribute(
    "aria-label",
    `Expense category chart. Largest category is ${largestCategory.name} at ${formatCurrency(largestCategory.amount)}.`,
  );

  legend.innerHTML = ledger.categories
    .map((category) => {
      const share = (category.amount / totalSpend) * 100;
      return `
        <div class="legend-row">
          <div class="legend-label">
            <span><span class="swatch" style="--swatch: ${category.color}"></span>${category.name}</span>
            <span>${formatCurrency(category.amount)} · ${percent(share)}</span>
          </div>
          <div class="track" aria-hidden="true"><span class="fill" style="--value: ${share}%; --bar-color: ${category.color}"></span></div>
        </div>
      `;
    })
    .join("");
}

function renderLineChart() {
  const container = qs("#monthly-trend");

  if (!container) {
    return;
  }

  const width = 680;
  const height = 270;
  const padding = 34;
  const values = ledger.monthlySpend.map((item) => item.amount);
  const min = Math.min(...values) - 250;
  const max = Math.max(...values) + 250;
  const xStep = (width - padding * 2) / (ledger.monthlySpend.length - 1);
  const y = (value) => height - padding - ((value - min) / (max - min)) * (height - padding * 2);
  const x = (index) => padding + index * xStep;
  const points = ledger.monthlySpend.map((item, index) => `${x(index)},${y(item.amount)}`).join(" ");
  const areaPoints = `${padding},${height - padding} ${points} ${width - padding},${height - padding}`;

  container.innerHTML = `
    <svg viewBox="0 0 ${width} ${height}" aria-hidden="true" focusable="false">
      <line class="grid-line" x1="${padding}" y1="${padding}" x2="${width - padding}" y2="${padding}"></line>
      <line class="grid-line" x1="${padding}" y1="${height / 2}" x2="${width - padding}" y2="${height / 2}"></line>
      <line class="grid-line" x1="${padding}" y1="${height - padding}" x2="${width - padding}" y2="${height - padding}"></line>
      <polygon class="trend-area" points="${areaPoints}"></polygon>
      <polyline class="trend-line" points="${points}"></polyline>
      ${ledger.monthlySpend
        .map(
          (item, index) => `
            <circle class="trend-point" cx="${x(index)}" cy="${y(item.amount)}" r="5"></circle>
            <text class="axis-label" x="${x(index)}" y="${height - 8}" text-anchor="middle">${item.month}</text>
            <text class="point-label" x="${x(index)}" y="${y(item.amount) - 13}" text-anchor="middle">${formatCurrency(item.amount)}</text>
          `,
        )
        .join("")}
    </svg>
  `;
}

function budgetStatus(category) {
  const ratio = category.amount / category.budget;

  if (ratio >= 1) {
    return { label: "Over", className: "status-over", color: "#a72525" };
  }

  if (ratio >= 0.9) {
    return { label: "Watch", className: "status-watch", color: "#a56a00" };
  }

  return { label: "On track", className: "status-safe", color: category.color };
}

function renderBudgetBars() {
  const container = qs("#budget-bars");

  if (!container) {
    return;
  }

  container.innerHTML = ledger.categories
    .map((category) => {
      const ratio = (category.amount / category.budget) * 100;
      const status = budgetStatus(category);
      return `
        <div class="budget-row">
          <div class="budget-label">
            <span>${category.name}</span>
            <span><span class="${status.className}">${status.label}</span> · ${formatCurrency(category.amount)} / ${formatCurrency(category.budget)}</span>
          </div>
          <div class="track" aria-label="${category.name} budget is ${percent(ratio)} used">
            <span class="fill" style="--value: ${Math.min(ratio, 100)}%; --bar-color: ${status.color}"></span>
          </div>
        </div>
      `;
    })
    .join("");
}

function renderPaymentBars() {
  const container = qs("#payment-bars");

  if (!container) {
    return;
  }

  const max = Math.max(...ledger.paymentMethods.map((method) => method.amount));

  container.innerHTML = ledger.paymentMethods
    .map((method) => {
      const share = (method.amount / totalSpend) * 100;
      const width = (method.amount / max) * 100;
      return `
        <div class="payment-row">
          <div class="payment-label">
            <span>${method.name}</span>
            <span>${formatCurrency(method.amount)} · ${percent(share)}</span>
          </div>
          <div class="track" aria-label="${method.name} paid ${percent(share)} of expenses">
            <span class="fill" style="--value: ${width}%; --bar-color: ${method.color}"></span>
          </div>
        </div>
      `;
    })
    .join("");
}

function renderMerchants() {
  const merchantList = qs("#merchant-list");

  if (!merchantList) {
    return;
  }

  const merchantTotals = ledger.transactions.reduce((map, transaction) => {
    const current = map.get(transaction.merchant) ?? { amount: 0, category: transaction.category };
    current.amount += transaction.amount;
    map.set(transaction.merchant, current);
    return map;
  }, new Map());

  const topMerchants = [...merchantTotals.entries()]
    .map(([name, detail]) => ({ name, ...detail }))
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 5);

  setText("#merchant-insight", `${topMerchants[0].name} is the largest merchant at ${formatCurrency(topMerchants[0].amount)}.`);

  merchantList.innerHTML = topMerchants
    .map(
      (merchant, index) => `
        <div class="merchant-row">
          <div>
            <strong>${index + 1}. ${merchant.name}</strong>
            <span>${merchant.category}</span>
          </div>
          <em>${formatCurrency(merchant.amount, merchant.amount < 100)}</em>
        </div>
      `,
    )
    .join("");
}

function renderRecurring() {
  const container = qs("#recurring-list");

  if (!container) {
    return;
  }

  container.innerHTML = ledger.recurring
    .map(
      (item) => `
        <div class="recurring-row">
          <div>
            <strong>${item.name}</strong>
            <span>${item.category}</span>
          </div>
          <em>${formatCurrency(item.amount, item.amount < 100)}</em>
        </div>
      `,
    )
    .join("");
}

function renderTransactions() {
  const rows = qs("#transaction-rows");

  if (!rows) {
    return;
  }

  rows.innerHTML = ledger.transactions
    .map((transaction) => {
      const category = ledger.categories.find((item) => item.name === transaction.category);
      return `
        <tr>
          <td>${transaction.date}</td>
          <td><strong>${transaction.merchant}</strong></td>
          <td><span class="pill" style="--pill-color: ${category?.color ?? "#123f73"}">${transaction.category}</span></td>
          <td>${transaction.method}</td>
          <td>${formatCurrency(transaction.amount, true)}</td>
        </tr>
      `;
    })
    .join("");
}

initializeSummary();
renderCategoryDonut();
renderLineChart();
renderBudgetBars();
renderPaymentBars();
renderMerchants();
renderRecurring();
renderTransactions();
})();
