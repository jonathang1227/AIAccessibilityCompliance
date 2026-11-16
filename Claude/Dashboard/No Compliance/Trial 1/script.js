// Sample data
const revenueData = [
  { month: "Jan", value: 28000 },
  { month: "Feb", value: 32000 },
  { month: "Mar", value: 30500 },
  { month: "Apr", value: 36000 },
  { month: "May", value: 39500 },
  { month: "Jun", value: 37000 },
  { month: "Jul", value: 41000 },
  { month: "Aug", value: 43500 },
  { month: "Sep", value: 42000 },
  { month: "Oct", value: 45000 },
  { month: "Nov", value: 48295 },
];

const orders = [
  { id: "#10245", customer: "Michael Brown", date: "2026-11-14", amount: 249.99, status: "Completed" },
  { id: "#10244", customer: "Sarah Johnson", date: "2026-11-14", amount: 89.5, status: "Pending" },
  { id: "#10243", customer: "David Lee", date: "2026-11-13", amount: 412.0, status: "Completed" },
  { id: "#10242", customer: "Emily Davis", date: "2026-11-13", amount: 59.99, status: "Cancelled" },
  { id: "#10241", customer: "Chris Wilson", date: "2026-11-12", amount: 175.25, status: "Completed" },
  { id: "#10240", customer: "Olivia Martinez", date: "2026-11-12", amount: 320.0, status: "Pending" },
];

// Render table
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

// Render bar chart on canvas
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

  const maxVal = Math.ceil(Math.max(...revenueData.map((d) => d.value)) / 10000) * 10000;
  const gridLines = 5;

  // Grid lines and y-axis labels
  ctx.font = "12px Segoe UI, Arial, sans-serif";
  ctx.fillStyle = "#6b7280";
  ctx.strokeStyle = "#e5e7eb";
  ctx.lineWidth = 1;
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";

  for (let i = 0; i <= gridLines; i++) {
    const val = (maxVal / gridLines) * i;
    const y = padding.top + chartH - (val / maxVal) * chartH;
    ctx.beginPath();
    ctx.moveTo(padding.left, y);
    ctx.lineTo(padding.left + chartW, y);
    ctx.stroke();
    ctx.fillText("$" + val / 1000 + "k", padding.left - 10, y);
  }

  // Bars
  const slot = chartW / revenueData.length;
  const barW = slot * 0.6;
  ctx.textAlign = "center";
  ctx.textBaseline = "top";

  revenueData.forEach((d, i) => {
    const barH = (d.value / maxVal) * chartH;
    const x = padding.left + slot * i + (slot - barW) / 2;
    const y = padding.top + chartH - barH;

    ctx.fillStyle = i === revenueData.length - 1 ? "#2563eb" : "#93c5fd";
    ctx.beginPath();
    if (ctx.roundRect) {
      ctx.roundRect(x, y, barW, barH, [4, 4, 0, 0]);
    } else {
      ctx.rect(x, y, barW, barH);
    }
    ctx.fill();

    ctx.fillStyle = "#6b7280";
    ctx.fillText(d.month, x + barW / 2, padding.top + chartH + 10);
  });
}

renderTable();
renderChart();
window.addEventListener("resize", renderChart);
