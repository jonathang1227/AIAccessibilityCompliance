(function () {
  "use strict";

  /* ---------- Mobile navigation toggle ---------- */
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("primary-nav");

  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("open", open);
  }

  toggle.addEventListener("click", function () {
    var isOpen = toggle.getAttribute("aria-expanded") === "true";
    setMenu(!isOpen);
    if (!isOpen) {
      var firstLink = nav.querySelector("a");
      if (firstLink) firstLink.focus();
    }
  });

  // Close menu with Escape and return focus to the toggle (2.1.2 No Keyboard Trap)
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      toggle.focus();
    }
  });

  /* ---------- Bar chart ---------- */
  var data = [
    { month: "Jan", full: "January",  value: 32000 },
    { month: "Feb", full: "February", value: 35500 },
    { month: "Mar", full: "March",    value: 38200 },
    { month: "Apr", full: "April",    value: 41000 },
    { month: "May", full: "May",      value: 44700 },
    { month: "Jun", full: "June",     value: 48250 }
  ];

  var svgNS = "http://www.w3.org/2000/svg";
  var svg = document.getElementById("revenue-chart");
  var width = 600, height = 300;
  var margin = { top: 30, right: 20, bottom: 40, left: 60 };
  var chartW = width - margin.left - margin.right;
  var chartH = height - margin.top - margin.bottom;
  var maxValue = 50000;

  function el(name, attrs, text) {
    var node = document.createElementNS(svgNS, name);
    for (var k in attrs) node.setAttribute(k, attrs[k]);
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // The SVG has role="img" with an accessible name/description,
  // so inner content is presentational for assistive tech.
  var g = el("g", { "aria-hidden": "true" });
  svg.appendChild(g);

  // Gridlines + y-axis labels
  for (var i = 0; i <= 5; i++) {
    var v = (maxValue / 5) * i;
    var y = margin.top + chartH - (v / maxValue) * chartH;
    g.appendChild(el("line", {
      class: i === 0 ? "axis" : "grid",
      x1: margin.left, x2: margin.left + chartW, y1: y, y2: y
    }));
    g.appendChild(el("text", {
      class: "label", x: margin.left - 10, y: y + 5, "text-anchor": "end"
    }, "$" + (v / 1000) + "k"));
  }

  // Bars
  var slot = chartW / data.length;
  var barW = slot * 0.6;
  data.forEach(function (d, idx) {
    var h = (d.value / maxValue) * chartH;
    var x = margin.left + slot * idx + (slot - barW) / 2;
    var y = margin.top + chartH - h;

    g.appendChild(el("rect", { class: "bar", x: x, y: y, width: barW, height: h, rx: 3 }));
    g.appendChild(el("text", {
      class: "value-label", x: x + barW / 2, y: y - 8, "text-anchor": "middle"
    }, "$" + (d.value / 1000).toFixed(1) + "k"));
    g.appendChild(el("text", {
      class: "label", x: x + barW / 2, y: margin.top + chartH + 24, "text-anchor": "middle"
    }, d.month));
  });

  /* ---------- Chart data table (text alternative) ---------- */
  var tbody = document.getElementById("chart-data-body");
  var fmt = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  data.forEach(function (d) {
    var tr = document.createElement("tr");
    var th = document.createElement("th");
    th.scope = "row";
    th.textContent = d.full;
    var td = document.createElement("td");
    td.textContent = fmt.format(d.value);
    tr.appendChild(th);
    tr.appendChild(td);
    tbody.appendChild(tr);
  });
})();
