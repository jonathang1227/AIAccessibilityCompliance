(function () {
  "use strict";

  /* ---------- Mobile navigation toggle ---------- */
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("primary-nav");

  function setNavOpen(open) {
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
  }

  toggle.addEventListener("click", function () {
    setNavOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setNavOpen(false);
      toggle.focus();
    }
  });

  /* ---------- Revenue chart (inline SVG) ---------- */
  var data = [
    { month: "Jun", label: "June", value: 31000 },
    { month: "Jul", label: "July", value: 33500 },
    { month: "Aug", label: "August", value: 36200 },
    { month: "Sep", label: "September", value: 37800 },
    { month: "Oct", label: "October", value: 44100 },
    { month: "Nov", label: "November", value: 48250 }
  ];

  function formatCurrency(n) {
    return "$" + n.toLocaleString("en-US");
  }

  function formatShort(n) {
    return "$" + Math.round(n / 1000) + "k";
  }

  var svgNS = "http://www.w3.org/2000/svg";
  var width = 640;
  var height = 320;
  var margin = { top: 30, right: 20, bottom: 40, left: 56 };
  var innerW = width - margin.left - margin.right;
  var innerH = height - margin.top - margin.bottom;
  var maxValue = 50000;
  var ticks = [0, 10000, 20000, 30000, 40000, 50000];

  function el(name, attrs, text) {
    var node = document.createElementNS(svgNS, name);
    Object.keys(attrs).forEach(function (key) {
      node.setAttribute(key, attrs[key]);
    });
    if (text !== undefined) node.textContent = text;
    return node;
  }

  var svg = el("svg", {
    viewBox: "0 0 " + width + " " + height,
    "aria-hidden": "true",
    focusable: "false"
  });

  var g = el("g", { transform: "translate(" + margin.left + "," + margin.top + ")" });
  svg.appendChild(g);

  // Gridlines and y-axis labels
  ticks.forEach(function (t) {
    var y = innerH - (t / maxValue) * innerH;
    g.appendChild(el("line", { class: "grid-line", x1: 0, x2: innerW, y1: y, y2: y }));
    g.appendChild(el("text", { x: -10, y: y + 4, "text-anchor": "end" }, formatShort(t)));
  });

  // Bars
  var band = innerW / data.length;
  var barW = band * 0.6;

  data.forEach(function (d, i) {
    var barH = (d.value / maxValue) * innerH;
    var x = i * band + (band - barW) / 2;
    var y = innerH - barH;

    g.appendChild(el("rect", { class: "bar", x: x, y: y, width: barW, height: barH, rx: 3 }));
    g.appendChild(el("text", {
      class: "value-label",
      x: x + barW / 2,
      y: y - 8,
      "text-anchor": "middle"
    }, formatShort(d.value)));
    g.appendChild(el("text", {
      x: x + barW / 2,
      y: innerH + 22,
      "text-anchor": "middle"
    }, d.month));
  });

  // Axis line
  g.appendChild(el("line", { class: "axis-line", x1: 0, x2: innerW, y1: innerH, y2: innerH }));

  document.getElementById("revenue-chart").appendChild(svg);

  /* ---------- Accessible data table for the chart ---------- */
  var tbody = document.getElementById("chart-data-body");
  data.forEach(function (d) {
    var tr = document.createElement("tr");
    var th = document.createElement("th");
    th.scope = "row";
    th.textContent = d.label;
    var td = document.createElement("td");
    td.textContent = formatCurrency(d.value);
    tr.appendChild(th);
    tr.appendChild(td);
    tbody.appendChild(tr);
  });
})();
