// ----- User -----
const user = { name: "Alex Johnson" };
document.getElementById("userName").textContent = user.name;
document.getElementById("avatar").textContent = user.name
  .split(" ")
  .map((p) => p[0])
  .join("")
  .toUpperCase();

// ----- Mobile menu toggle -----
const sidebar = document.querySelector(".sidebar");
document.getElementById("menuToggle").addEventListener("click", () => {
  sidebar.classList.toggle("open");
});

// ----- Nav active state -----
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    document.querySelectorAll(".nav-link").forEach((l) => l.classList.remove("active"));
    link.classList.add("active");
    document.querySelector(".page-title").textContent = link.textContent;
    sidebar.classList.remove("open");
  });
});

// ----- Table data -----
const orders = [
  { id: "#10245", customer: "Maria Garcia", date: "2026-11-14", amount: 249.99, status: "Completed" },
  { id: "#10244", customer: "James Smith", date: "2026-11-14", amount: 89.5, status: "Pending" },
  { id: "#10243", customer: "Li Wei", date: "2026-11-13", amount: 1320.0, status: "Shipped" },
  { id: "#10242", customer: "Fatima Khan", date: "2026-11-13", amount: 54.25, status: "Cancelled" },
  { id: "#10241", customer: "David Brown", date: "2026-11-12", amount: 430.75, status: "Completed" },
  { id: "#10240", customer: "Sofia Rossi", date: "2026-11-12", amount: 178.0, status: "Shipped" },
];

const tbody = document.getElementById("ordersBody");
tbody.innerHTML = orders
  .map(
    (o) => `
    <tr>
      <td>${o.id}</td>
      <td>${o.customer}</td>
      <td>${o.date}</td>
      <td>$${o.amount.toLocaleString("en-US", { minimumFractionDigits: 2 })}</td>
      <td><span class="status ${o.status.toLowerCase()}">${o.status}</span></td>
    </tr>`
  )
  .join("");

// ----- Chart (bar chart drawn on canvas) -----
const chartData = {
  labels: ["Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"],
  values: [52, 48, 61, 58, 66, 70, 64, 72, 78, 74, 75, 84], // in $K
};

const canvas = document.getElementById("revenueChart");
const ctx = canvas.getContext("2d");

function drawChart() {
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.parentElement.getBoundingClientRect();
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const w = rect.width;
  const h = rect.height;
  const pad = { top: 16, right: 16, bottom: 32, left: 48 };
  const plotW = w - pad.left - pad.right;
  const plotH = h - pad.top - pad.bottom;
  const max = 100;
  const steps = 5;

  ctx.clearRect(0, 0, w, h);
  ctx.font = "12px Segoe UI, Roboto, sans-serif";

  // Grid lines + y labels
  ctx.strokeStyle = "#eef0f4";
  ctx.fillStyle = "#6b7280";
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  for (let i = 0; i <= steps; i++) {
    const val = (max / steps) * i;
    const y = pad.top + plotH - (val / max) * plotH;
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(w - pad.right, y);
    ctx.stroke();
    ctx.fillText(`$${val}K`, pad.left - 8, y);
  }

  // Bars
  const n = chartData.values.length;
  const slot = plotW / n;
  const barW = Math.min(36, slot * 0.6);
  ctx.textAlign = "center";
  ctx.textBaseline = "top";

  chartData.values.forEach((v, i) => {
    const x = pad.left + slot * i + (slot - barW) / 2;
    const barH = (v / max) * plotH;
    const y = pad.top + plotH - barH;

    ctx.fillStyle = i === n - 1 ? "#3b82f6" : "#93c5fd";
    roundRect(ctx, x, y, barW, barH, 4);
    ctx.fill();

    ctx.fillStyle = "#6b7280";
    ctx.fillText(chartData.labels[i], x + barW / 2, pad.top + plotH + 8);
  });
}

function roundRect(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x, y + h);
  c.lineTo(x, y + r);
  c.quadraticCurveTo(x, y, x + r, y);
  c.lineTo(x + w - r, y);
  c.quadraticCurveTo(x + w, y, x + w, y + r);
  c.lineTo(x + w, y + h);
  c.closePath();
}

drawChart();
window.addEventListener("resize", drawChart);
