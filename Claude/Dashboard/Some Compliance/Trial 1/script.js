(function () {
  "use strict";

  // Flag that JS is available so the mobile menu can collapse safely.
  // Without JS the navigation simply stays visible.
  document.documentElement.classList.add("js");

  /* ========================================================
     Mobile navigation toggle
     ======================================================== */
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("primary-nav");

  function setNavOpen(open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  }

  toggle.addEventListener("click", function () {
    setNavOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  // Escape closes the menu and returns focus to the toggle button.
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setNavOpen(false);
      toggle.focus();
    }
  });

  /* ========================================================
     Bar chart (built from the accessible data table so the
     visual chart and the text alternative never disagree)
     ======================================================== */
  const SVG_NS = "http://www.w3.org/2000/svg";
  const svg = document.getElementById("revenue-chart");
  const rows = document.querySelectorAll("#chart-data-table tbody tr");

  const data = Array.from(rows).map(function (row) {
    return {
      label: row.querySelector("th").textContent.trim().slice(0, 3),
      value: Number(row.querySelector("td").textContent)
    };
  });

  function el(name, attrs, text) {
    const node = document.createElementNS(SVG_NS, name);
    Object.keys(attrs).forEach(function (key) {
      node.setAttribute(key, attrs[key]);
    });
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function drawChart() {
    const width = 600;
    const height = 300;
    const pad = { top: 30, right: 20, bottom: 40, left: 50 };
    const plotW = width - pad.left - pad.right;
    const plotH = height - pad.top - pad.bottom;
    const maxValue = 50;
    const ticks = [0, 10, 20, 30, 40, 50];

    // Gridlines + y-axis labels
    ticks.forEach(function (tick) {
      const y = pad.top + plotH - (tick / maxValue) * plotH;
      svg.appendChild(el("line", {
        class: "grid-line", x1: pad.left, x2: width - pad.right, y1: y, y2: y
      }));
      svg.appendChild(el("text", {
        x: pad.left - 10, y: y + 5, "text-anchor": "end"
      }, "$" + tick + "k"));
    });

    // X axis
    svg.appendChild(el("line", {
      class: "axis-line",
      x1: pad.left, x2: width - pad.right,
      y1: pad.top + plotH, y2: pad.top + plotH
    }));

    // Bars with direct value labels (no reliance on hover/tooltip)
    const slot = plotW / data.length;
    const barW = slot * 0.55;

    data.forEach(function (d, i) {
      const barH = (d.value / maxValue) * plotH;
      const x = pad.left + i * slot + (slot - barW) / 2;
      const y = pad.top + plotH - barH;

      svg.appendChild(el("rect", {
        class: "bar", x: x, y: y, width: barW, height: barH, rx: 3
      }));
      svg.appendChild(el("text", {
        class: "bar-label", x: x + barW / 2, y: y - 8, "text-anchor": "middle"
      }, "$" + d.value + "k"));
      svg.appendChild(el("text", {
        x: x + barW / 2, y: pad.top + plotH + 24, "text-anchor": "middle"
      }, d.label));
    });
  }

  drawChart();

  /* ========================================================
     Sortable table
     ======================================================== */
  const table = document.getElementById("orders-table");
  const tbody = table.querySelector("tbody");
  const headers = table.querySelectorAll("thead th");
  const sortStatus = document.getElementById("sort-status");

  function cellValue(row, index, type) {
    const cell = row.children[index];
    const raw = cell.getAttribute("data-value") || cell.textContent.trim();
    if (type === "number") return parseFloat(raw);
    if (type === "date") return new Date(raw).getTime();
    return raw.toLowerCase();
  }

  table.querySelectorAll(".sort-btn").forEach(function (button) {
    button.addEventListener("click", function () {
      const th = button.closest("th");
      const index = Number(button.dataset.key);
      const type = button.dataset.type;
      const direction = th.getAttribute("aria-sort") === "ascending" ? "descending" : "ascending";

      headers.forEach(function (h) { h.setAttribute("aria-sort", "none"); });
      th.setAttribute("aria-sort", direction);

      const sorted = Array.from(tbody.rows).sort(function (a, b) {
        const va = cellValue(a, index, type);
        const vb = cellValue(b, index, type);
        if (va < vb) return direction === "ascending" ? -1 : 1;
        if (va > vb) return direction === "ascending" ? 1 : -1;
        return 0;
      });
      sorted.forEach(function (row) { tbody.appendChild(row); });

      const columnName = button.textContent.trim();
      sortStatus.textContent = "Table sorted by " + columnName + ", " + direction + ".";
    });
  });
})();
