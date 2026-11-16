// ----- Chart data -----
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const revenue = [28000, 31500, 29800, 35200, 38900, 36400, 41200, 43800, 40100, 45600, 43600, 48900];

// ----- Table data -----
const orders = [
  { id: "#10234", customer: "Michael Chen", date: "2026-11-14", amount: 245.0, status: "Completed" },
  { id: "#10233", customer: "Sarah Johnson", date: "2026-11-14", amount: 89.5, status: "Pending" },
  { id: "#10232", customer: "David Martinez", date: "2026-11-13", amount: 512.75, status: "Completed" },
  { id: "#10231", customer: "Emily Davis", date: "2026-11-13", amount: 64.2, status: "Cancelled" },
  { id: "#10230", customer: "James Wilson", date: "2026-11-12", amount: 1320.0, status: "Completed" },
  { id: "#10229", customer: "Olivia Brown", date: "2026-11-12", amount: 178.9, status: "Pending" },
];

// ----- Render table -----
function renderTable() {
  const tbody = document.getElementById("ordersBody");
  tbody.innerHTML = orders
    .map(
      (o) => `
      <tr>
        <td>${o.id}</td>
        <td>${o.customer}</td>
        <td>${o.date}</td>
        <td>$${o.amount.toFixed(2)}</td>
        <td><span class="status ${o.status.toLowerCase()}">${o.status}</span></td>
      </tr>`
    )
    .join("");
}

// ----- Render bar chart on canvas -----
function renderChart() {
  const canvas = document.getElementById("revenueChart");
  const ctx = canvas.getContext("2d");
  const dpr = window.devicePixelRatio || 1;

  const width = canvas.clientWidth;
  const height = 300;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  canvas.style.height = height + "px";
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);

  const padding = { top: 20, right: 20, bottom: 40, left: 60 };
  const chartW = width - padding.left - padding.right;
  const chartH = height - padding.top - padding.bottom;
  const maxVal = Math.ceil(Math.max(...revenue) / 10000) * 10000;

  // Grid lines + Y labels
  ctx.font = "12px Segoe UI, Arial, sans-serif";
  ctx.fillStyle = "#6b7280";
  ctx.strokeStyle = "#e5e7eb";
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  const steps = 5;
  for (let i = 0; i <= steps; i++) {
    const val = (maxVal / steps) * i;
    const y = padding.top + chartH - (val / maxVal) * chartH;
    ctx.beginPath();
    ctx.moveTo(padding.left, y);
    ctx.lineTo(width - padding.right, y);
    ctx.stroke();
    ctx.fillText("$" + val / 1000 + "k", padding.left - 10, y);
  }

  // Bars + X labels
  const slot = chartW / revenue.length;
  const barW = slot * 0.6;
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  revenue.forEach((val, i) => {
    const barH = (val / maxVal) * chartH;
    const x = padding.left + i * slot + (slot - barW) / 2;
    const y = padding.top + chartH - barH;
    ctx.fillStyle = "#3b82f6";
    ctx.fillRect(x, y, barW, barH);
    ctx.fillStyle = "#6b7280";
    ctx.fillText(months[i], x + barW / 2, padding.top + chartH + 10);
  });
}

renderTable();
renderChart();
window.addEventListener("resize", renderChart);
