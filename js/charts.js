/* ============================================================
   QUICKMATCH — Custom responsive SVG charts (no dependencies)
   All data is illustrative demo data.
   ============================================================ */
(function () {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  const GOLD = '#C9A45C', GOLD_SOFT = '#D8BB73', GREY = '#C4CAD1', INK3 = '#7A8591', LINE = '#E6E9ED';

  function el(tag, attrs) {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  }

  /* ---------- Revenue area + target line ---------- */
  function revenueChart(host) {
    const W = host.clientWidth || 600, H = 230;
    const pad = { l: 42, r: 14, t: 16, b: 28 };
    const months = ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const rev = [28, 34, 31, 42, 39, 46, 49];
    const tgt = [30, 33, 36, 39, 42, 45, 48];
    const max = 60;
    const iw = W - pad.l - pad.r, ih = H - pad.t - pad.b;
    const x = i => pad.l + (iw) * (i / (months.length - 1));
    const y = v => pad.t + ih * (1 - v / max);

    const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, width: '100%', height: H, preserveAspectRatio: 'xMidYMid meet' });
    const defs = el('defs', {});
    const grad = el('linearGradient', { id: 'revFill', x1: 0, y1: 0, x2: 0, y2: 1 });
    grad.appendChild(el('stop', { offset: '0', 'stop-color': GOLD, 'stop-opacity': '.32' }));
    grad.appendChild(el('stop', { offset: '1', 'stop-color': GOLD, 'stop-opacity': '0' }));
    defs.appendChild(grad); svg.appendChild(defs);

    // gridlines + y labels
    for (let g = 0; g <= 4; g++) {
      const gv = (max / 4) * g, gy = y(gv);
      svg.appendChild(el('line', { x1: pad.l, y1: gy, x2: W - pad.r, y2: gy, stroke: LINE, 'stroke-width': 1 }));
      const t = el('text', { x: pad.l - 8, y: gy + 4, 'text-anchor': 'end', 'font-size': 11, fill: INK3, 'font-family': 'Inter' });
      t.textContent = '₹' + gv + 'L'; svg.appendChild(t);
    }
    // x labels
    months.forEach((m, i) => {
      const t = el('text', { x: x(i), y: H - 8, 'text-anchor': 'middle', 'font-size': 11, fill: INK3, 'font-family': 'Inter' });
      t.textContent = m; svg.appendChild(t);
    });

    function linePath(arr) { return arr.map((v, i) => (i ? 'L' : 'M') + x(i) + ',' + y(v)).join(' '); }
    // target dashed
    svg.appendChild(el('path', { d: linePath(tgt), fill: 'none', stroke: GREY, 'stroke-width': 2, 'stroke-dasharray': '5 5', 'stroke-linecap': 'round' }));
    // revenue area
    const area = el('path', { d: linePath(rev) + ` L${x(rev.length - 1)},${y(0)} L${x(0)},${y(0)} Z`, fill: 'url(#revFill)' });
    svg.appendChild(area);
    // revenue line
    const line = el('path', { d: linePath(rev), fill: 'none', stroke: GOLD, 'stroke-width': 3, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
    svg.appendChild(line);
    // dots
    rev.forEach((v, i) => {
      svg.appendChild(el('circle', { cx: x(i), cy: y(v), r: 4, fill: '#fff', stroke: GOLD, 'stroke-width': 2.5 }));
    });
    // animate line draw
    const len = line.getTotalLength ? 0 : 0;
    host.innerHTML = ''; host.appendChild(svg);
    try {
      const L = line.getTotalLength();
      line.style.strokeDasharray = L; line.style.strokeDashoffset = L;
      area.style.opacity = 0;
      requestAnimationFrame(() => {
        line.style.transition = 'stroke-dashoffset 1.4s cubic-bezier(.22,.61,.36,1)';
        area.style.transition = 'opacity 1s ease .5s';
        line.style.strokeDashoffset = 0; area.style.opacity = 1;
      });
    } catch (e) {}
  }

  /* ---------- Donut: payment success by method ---------- */
  function donutChart(host) {
    const data = [
      { label: 'UPI', val: 52, color: GOLD },
      { label: 'Cards', val: 26, color: '#2a313a' },
      { label: 'QR', val: 14, color: GOLD_SOFT },
      { label: 'Wallet', val: 8, color: '#9aa4ad' }
    ];
    const size = 190, cx = size / 2, cy = size / 2, r = 70, sw = 24;
    const svg = el('svg', { viewBox: `0 0 ${size} ${size + 54}`, width: '100%', height: size + 54 });
    const C = 2 * Math.PI * r;
    let offset = 0;
    data.forEach((d, i) => {
      const frac = d.val / 100;
      const circ = el('circle', {
        cx, cy, r, fill: 'none', stroke: d.color, 'stroke-width': sw,
        'stroke-dasharray': `${C * frac} ${C}`, 'stroke-dashoffset': -offset,
        transform: `rotate(-90 ${cx} ${cy})`, 'stroke-linecap': 'butt'
      });
      circ.style.transition = `stroke-dasharray 1s cubic-bezier(.22,.61,.36,1) ${i * .15}s`;
      circ.setAttribute('stroke-dasharray', `0 ${C}`);
      svg.appendChild(circ);
      setTimeout(() => circ.setAttribute('stroke-dasharray', `${C * frac} ${C}`), 60 + i * 150);
      offset += C * frac;
    });
    // center text
    const t1 = el('text', { x: cx, y: cy - 4, 'text-anchor': 'middle', 'font-size': 26, fill: '#20262D', 'font-family': 'Plus Jakarta Sans', 'font-weight': 800 });
    t1.textContent = '99.2%'; svg.appendChild(t1);
    const t2 = el('text', { x: cx, y: cy + 15, 'text-anchor': 'middle', 'font-size': 11, fill: INK3, 'font-family': 'Inter' });
    t2.textContent = 'success'; svg.appendChild(t2);
    // legend
    const lx = 14; let ly = size + 12;
    data.forEach((d, i) => {
      const col = i % 2, row = Math.floor(i / 2);
      const gx = 16 + col * (size / 2), gy = size + 14 + row * 22;
      svg.appendChild(el('rect', { x: gx, y: gy - 9, width: 11, height: 11, rx: 3, fill: d.color }));
      const t = el('text', { x: gx + 17, y: gy, 'font-size': 12, fill: '#4A5560', 'font-family': 'Inter' });
      t.textContent = `${d.label} ${d.val}%`; svg.appendChild(t);
    });
    host.innerHTML = ''; host.appendChild(svg);
  }

  /* ---------- Bars: monthly transactions ---------- */
  function barChart(host) {
    const W = host.clientWidth || 600, H = 230;
    const pad = { l: 40, r: 10, t: 16, b: 28 };
    const months = ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const vals = [11, 13, 12, 16, 15, 17, 18];
    const max = 20;
    const iw = W - pad.l - pad.r, ih = H - pad.t - pad.b;
    const bw = Math.min(42, iw / months.length * 0.52);
    const step = iw / months.length;
    const y = v => pad.t + ih * (1 - v / max);

    const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, width: '100%', height: H });
    const defs = el('defs', {});
    const grad = el('linearGradient', { id: 'barFill', x1: 0, y1: 0, x2: 0, y2: 1 });
    grad.appendChild(el('stop', { offset: '0', 'stop-color': GOLD_SOFT }));
    grad.appendChild(el('stop', { offset: '1', 'stop-color': GOLD, 'stop-opacity': '.75' }));
    defs.appendChild(grad); svg.appendChild(defs);

    for (let g = 0; g <= 4; g++) {
      const gv = (max / 4) * g, gy = y(gv);
      svg.appendChild(el('line', { x1: pad.l, y1: gy, x2: W - pad.r, y2: gy, stroke: LINE, 'stroke-width': 1 }));
      const t = el('text', { x: pad.l - 8, y: gy + 4, 'text-anchor': 'end', 'font-size': 11, fill: INK3, 'font-family': 'Inter' });
      t.textContent = gv + 'k'; svg.appendChild(t);
    }
    months.forEach((m, i) => {
      const cx = pad.l + step * i + step / 2;
      const bh = ih * (vals[i] / max);
      const by = y(vals[i]);
      const rect = el('rect', { x: cx - bw / 2, y: pad.t + ih, width: bw, height: 0, rx: 6, fill: 'url(#barFill)' });
      svg.appendChild(rect);
      requestAnimationFrame(() => {
        rect.style.transition = `all .9s cubic-bezier(.22,.61,.36,1) ${i * .07}s`;
        rect.setAttribute('y', by); rect.setAttribute('height', bh);
      });
      const t = el('text', { x: cx, y: H - 8, 'text-anchor': 'middle', 'font-size': 11, fill: INK3, 'font-family': 'Inter' });
      t.textContent = m; svg.appendChild(t);
    });
    host.innerHTML = ''; host.appendChild(svg);
  }

  /* ---------- Mini weekly activity (small bars) ---------- */
  function weeklyChart(host) {
    const W = host.clientWidth || 260, H = 120;
    const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
    const vals = [6, 8, 5, 9, 7, 4, 6];
    const max = 10, pad = { t: 8, b: 20 };
    const ih = H - pad.t - pad.b;
    const step = W / days.length, bw = Math.min(20, step * 0.5);
    const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, width: '100%', height: H });
    days.forEach((d, i) => {
      const cx = step * i + step / 2, bh = ih * (vals[i] / max), by = pad.t + ih - bh;
      const r = el('rect', { x: cx - bw / 2, y: pad.t + ih, width: bw, height: 0, rx: 5, fill: i === 3 ? GOLD : '#E4D6B6' });
      svg.appendChild(r);
      requestAnimationFrame(() => { r.style.transition = `all .8s cubic-bezier(.22,.61,.36,1) ${i * .06}s`; r.setAttribute('y', by); r.setAttribute('height', bh); });
      const t = el('text', { x: cx, y: H - 6, 'text-anchor': 'middle', 'font-size': 10.5, fill: INK3, 'font-family': 'Inter' });
      t.textContent = d; svg.appendChild(t);
    });
    host.innerHTML = ''; host.appendChild(svg);
  }

  const charts = [
    { id: 'chartRevenue', fn: revenueChart },
    { id: 'chartDonut', fn: donutChart },
    { id: 'chartBars', fn: barChart },
    { id: 'chartWeekly', fn: weeklyChart }
  ];

  const drawn = new Set();
  function tryDraw(entry) {
    const host = document.getElementById(entry.id);
    if (host && !drawn.has(entry.id)) { entry.fn(host); drawn.add(entry.id); }
  }

  // Draw when dashboard scrolls into view
  function init() {
    const section = document.getElementById('solutions');
    if (!section) return;
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((ents) => {
        ents.forEach(e => { if (e.isIntersecting) { charts.forEach(tryDraw); io.disconnect(); } });
      }, { threshold: 0.12 });
      io.observe(section);
    } else {
      charts.forEach(tryDraw);
    }
    // redraw on resize (debounced)
    let rt;
    window.addEventListener('resize', () => {
      clearTimeout(rt);
      rt = setTimeout(() => { drawn.clear(); charts.forEach(tryDraw); }, 250);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
