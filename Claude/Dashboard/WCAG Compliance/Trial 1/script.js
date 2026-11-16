(function () {
  "use strict";

  document.documentElement.classList.add("js");

  /* ==========================================================
     Navigation toggle (small screens)
     ========================================================== */
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("primary-nav");
  var mq = window.matchMedia("(max-width: 48rem)");

  function setCollapsed(collapsed) {
    nav.setAttribute("data-collapsed", String(collapsed));
    toggle.setAttribute("aria-expanded", String(!collapsed));
  }

  function syncToViewport() {
    // Collapsed by default on small screens, always visible on large.
    setCollapsed(mq.matches);
  }

  toggle.addEventListener("click", function () {
    var expanded = toggle.getAttribute("aria-expanded") === "true";
    setCollapsed(expanded);
    if (!expanded) {
      var firstLink = nav.querySelector("a");
      if (firstLink) firstLink.focus();
    }
  });

  // Allow Escape to close the menu and return focus to the toggle.
  nav.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && mq.matches) {
      setCollapsed(true);
      toggle.focus();
    }
  });

  if (mq.addEventListener) {
    mq.addEventListener("change", syncToViewport);
  } else if (mq.addListener) {
    mq.addListener(syncToViewport);
  }
  syncToViewport();

  /* ==========================================================
     Chart (SVG bar chart)
     ========================================================== */
  var chartData = [
    { month: "January", short: "Jan", value: 32 },
    { month: "February", short: "Feb", value: 36 },
    { month: "March", short: "Mar", value: 41 },
    { month: "April", short: "Apr", value: 38 },
    { month: "May", short: "May", value: 44 },
    { month: "June", short: "Jun", value: 48 }
  ];

  var SVG_NS = "http://www.w3.org/2000/svg";
  var svg = document.getElementById("revenue-chart");

  function el(name, attrs, text) {
    var node = document.createElementNS(SVG_NS, name);
    Object.keys(attrs).forEach(function (k) {
      node.setAttribute(k, attrs[k]);
    });
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function renderChart() {
    var width = 640, height = 320;
    var m = { top: 30, right: 20, bottom: 40, left: 56 };
    var innerW = width - m.left - m.right;
    var innerH = height - m.top - m.bottom;
    var maxVal = 60;
    var ticks = [0, 15, 30, 45, 60];

    // Decorative group – the SVG as a whole is exposed as role="img"
    // with a title and description, so internal parts are hidden.
    var g = el("g", { "aria-hidden": "true" });

    ticks.forEach(function (t) {
      var y = m.top + innerH - (t / maxVal) * innerH;
      g.appendChild(el("line", {
        "class": t === 0 ? "axis-line" : "grid-line",
        x1: m.left, x2: width - m.right, y1: y, y2: y
      }));
      g.appendChild(el("text", {
        "class": "axis-label",
        x: m.left - 10, y: y + 5, "text-anchor": "end"
      }, "$" + t + "k"));
    });

    var slot = innerW / chartData.length;
    var barW = slot * 0.55;

    chartData.forEach(function (d, i) {
      var h = (d.value / maxVal) * innerH;
      var x = m.left + i * slot + (slot - barW) / 2;
      var y = m.top + innerH - h;

      g.appendChild(el("rect", {
        "class": "bar", x: x, y: y, width: barW, height: h, rx: 3
      }));
      // Direct value labels so information isn't conveyed by bar height alone
      g.appendChild(el("text", {
        "class": "value-label",
        x: x + barW / 2, y: y - 8, "text-anchor": "middle"
      }, "$" + d.value + "k"));
      g.appendChild(el("text", {
        "class": "axis-label",
        x: x + barW / 2, y: height - m.bottom + 24, "text-anchor": "middle"
      }, d.short));
    });

    svg.appendChild(g);

    // Populate the accessible data table alternative
    var tbody = document.getElementById("chart-data-body");
    chartData.forEach(function (d) {
      var tr = document.createElement("tr");
      var th = document.createElement("th");
      th.scope = "row";
      th.textContent = d.month;
      var td = document.createElement("td");
      td.textContent = "$" + (d.value * 1000).toLocaleString("en-US");
      tr.appendChild(th);
      tr.appendChild(td);
      tbody.appendChild(tr);
    });
  }

  renderChart();

  /* ==========================================================
     Orders table (sortable)
     ========================================================== */
  var orders = [
    { id: "ORD-1042", customer: "Maria Garcia",   date: "2026-06-28", amount: 249.99, status: "Completed" },
    { id: "ORD-1041", customer: "James Smith",    date: "2026-06-27", amount: 89.50,  status: "Pending" },
    { id: "ORD-1040", customer: "Aisha Khan",     date: "2026-06-27", amount: 432.00, status: "Completed" },
    { id: "ORD-1039", customer: "Chen Wei",       date: "2026-06-26", amount: 57.25,  status: "Cancelled" },
    { id: "ORD-1038", customer: "Olivia Brown",   date: "2026-06-25", amount: 175.80, status: "Completed" },
    { id: "ORD-1037", customer: "Liam Johnson",   date: "2026-06-24", amount: 312.40, status: "Pending" }
  ];

  var ordersBody = document.getElementById("orders-body");
  var sortStatus = document.getElementById("sort-status");
  var currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
  var dateFmt = new Intl.DateTimeFormat("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });

  function renderOrders(rows) {
    ordersBody.innerHTML = "";
    rows.forEach(function (o) {
      var tr = document.createElement("tr");

      var idCell = document.createElement("th");
      idCell.scope = "row";
      idCell.textContent = o.id;

      var custCell = document.createElement("td");
      custCell.textContent = o.customer;

      var dateCell = document.createElement("td");
      var time = document.createElement("time");
      time.dateTime = o.date;
      time.textContent = dateFmt.format(new Date(o.date + "T00:00:00Z"));
      dateCell.appendChild(time);

      var amtCell = document.createElement("td");
      amtCell.textContent = currency.format(o.amount);

      var statusCell = document.createElement("td");
      var badge = document.createElement("span");
      badge.className = "badge badge-" + o.status.toLowerCase();
      badge.textContent = o.status;
      statusCell.appendChild(badge);

      [idCell, custCell, dateCell, amtCell, statusCell].forEach(function (c) {
        tr.appendChild(c);
      });
      ordersBody.appendChild(tr);
    });
  }

  function sortBy(key, type, direction) {
    var factor = direction === "ascending" ? 1 : -1;
    return orders.slice().sort(function (a, b) {
      var av = a[key], bv = b[key];
      if (type === "number") return (av - bv) * factor;
      if (type === "date") return (new Date(av) - new Date(bv)) * factor;
      return String(av).localeCompare(String(bv)) * factor;
    });
  }

  var headers = document.querySelectorAll("#orders-table th[aria-sort]");
  document.querySelectorAll("#orders-table .sort-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var th = btn.closest("th");
      var current = th.getAttribute("aria-sort");
      var next = current === "ascending" ? "descending" : "ascending";

      headers.forEach(function (h) { h.setAttribute("aria-sort", "none"); });
      th.setAttribute("aria-sort", next);

      renderOrders(sortBy(btn.dataset.key, btn.dataset.type, next));

      var label = btn.textContent.trim();
      sortStatus.textContent = "Table sorted by " + label + ", " + next + ".";
    });
  });

  // Initial render: newest first (matches aria-sort="descending" on Date)
  renderOrders(sortBy("date", "date", "descending"));
})();
