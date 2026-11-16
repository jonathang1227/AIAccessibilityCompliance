(function () {
  'use strict';

  // ---- Mobile navigation toggle ----
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('primary-nav');

  toggle.addEventListener('click', function () {
    var expanded = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('open', !expanded);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      toggle.setAttribute('aria-expanded', 'false');
      nav.classList.remove('open');
      toggle.focus();
    }
  });

  // ---- Revenue chart (accessible SVG bar chart) ----
  var data = [
    { month: 'January', short: 'Jan', value: 32000 },
    { month: 'February', short: 'Feb', value: 35500 },
    { month: 'March', short: 'Mar', value: 39800 },
    { month: 'April', short: 'Apr', value: 37200 },
    { month: 'May', short: 'May', value: 43900 },
    { month: 'June', short: 'Jun', value: 48250 }
  ];

  function formatCurrency(n) {
    return '$' + n.toLocaleString('en-US');
  }

  var SVG_NS = 'http://www.w3.org/2000/svg';
  var width = 600, height = 300;
  var margin = { top: 30, right: 20, bottom: 40, left: 60 };
  var chartW = width - margin.left - margin.right;
  var chartH = height - margin.top - margin.bottom;
  var maxVal = 50000;

  function el(name, attrs, text) {
    var node = document.createElementNS(SVG_NS, name);
    for (var k in attrs) node.setAttribute(k, attrs[k]);
    if (text !== undefined) node.textContent = text;
    return node;
  }

  var svg = el('svg', {
    viewBox: '0 0 ' + width + ' ' + height,
    role: 'img',
    'aria-labelledby': 'chart-title chart-desc'
  });
  svg.appendChild(el('title', { id: 'chart-title' }, 'Bar chart of monthly revenue, January to June 2026'));
  svg.appendChild(el('desc', { id: 'chart-desc' },
    data.map(function (d) { return d.month + ': ' + formatCurrency(d.value); }).join('; ')));

  var g = el('g', { transform: 'translate(' + margin.left + ',' + margin.top + ')' });
  svg.appendChild(g);

  // Grid lines and y-axis labels
  for (var t = 0; t <= maxVal; t += 10000) {
    var y = chartH - (t / maxVal) * chartH;
    g.appendChild(el('line', { class: 'grid-line', x1: 0, x2: chartW, y1: y, y2: y }));
    g.appendChild(el('text', {
      class: 'axis-label', x: -10, y: y + 4, 'text-anchor': 'end'
    }, '$' + (t / 1000) + 'k'));
  }

  var band = chartW / data.length;
  var barW = band * 0.6;

  data.forEach(function (d, i) {
    var barH = (d.value / maxVal) * chartH;
    var x = i * band + (band - barW) / 2;
    var yPos = chartH - barH;

    g.appendChild(el('rect', { class: 'bar', x: x, y: yPos, width: barW, height: barH, rx: 3 }));
    g.appendChild(el('text', {
      class: 'value-label', x: x + barW / 2, y: yPos - 6, 'text-anchor': 'middle'
    }, '$' + (d.value / 1000).toFixed(1) + 'k'));
    g.appendChild(el('text', {
      class: 'axis-label', x: x + barW / 2, y: chartH + 24, 'text-anchor': 'middle'
    }, d.short));
  });

  document.getElementById('revenue-chart').appendChild(svg);

  // Populate the data table alternative
  var tbody = document.querySelector('#chart-data-table tbody');
  data.forEach(function (d) {
    var tr = document.createElement('tr');
    var th = document.createElement('th');
    th.scope = 'row';
    th.textContent = d.month;
    var td = document.createElement('td');
    td.textContent = formatCurrency(d.value);
    tr.appendChild(th);
    tr.appendChild(td);
    tbody.appendChild(tr);
  });
})();
