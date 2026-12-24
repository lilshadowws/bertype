/* The results graph: running wpm and raw, per-second burst, with a cross on the wpm line wherever a mistake was made. */
const Chart = (() => {
  const SERIES = [
    { key: 'burst', name: 'burst' },
    { key: 'raw', name: 'raw' },
    { key: 'wpm', name: 'wpm' }
  ];
  const svg = document.getElementById('plot'), tip = document.getElementById('tip'), legend = document.getElementById('legend');
  const L = 40, R = 10, T = 10, B = 26;
  let data = null, geo = null;

  legend.innerHTML = [...SERIES].reverse().map(s => `<span><i class="s-${s.key}"></i>${s.name}</span>`).join('') + '<span><i class="s-errors">×</i>errors</span>';

  function draw() {
    const W = svg.clientWidth, H = svg.clientHeight;
    if (!data || !W || !H) return;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    if (data.length < 2) {
      svg.innerHTML = `<text x="${W / 2}" y="${H / 2}" text-anchor="middle">too short to graph</text>`;
      geo = null;
      return;
    }
    const peak = Math.max(20, ...data.map(p => Math.max(p.wpm, p.raw, p.burst)));
    const step = [10, 20, 40, 50, 100, 200, 500].find(s => peak / s <= 4) || 1000;
    const top = Math.ceil(peak / step) * step;
    const t0 = data[0].t, t1 = data[data.length - 1].t;
    const x = t => L + (t - t0) / (t1 - t0) * (W - L - R), y = v => T + (1 - v / top) * (H - T - B);

    let s = '';
    for (let v = 0; v <= top; v += step) s += `<path class="grid" d="M${L} ${y(v)}H${W - R}"/><text x="${L - 8}" y="${y(v) + 5}" text-anchor="end">${v}</text>`;
    const every = Math.ceil(data.length / Math.max(2, Math.floor((W - L) / 60)));
    data.forEach((p, i) => {
      if (i % every === 0 && Number.isInteger(p.t)) s += `<text x="${x(p.t)}" y="${H - 4}" text-anchor="middle">${p.t}</text>`;
    });
    for (const { key } of SERIES) s += `<path class="line l-${key}" d="M${data.map(p => x(p.t).toFixed(1) + ' ' + y(p[key]).toFixed(1)).join('L')}"/>`;
    // Seconds with a mistake get a cross right on the wpm line, on a small gap so it stands out.
    const k = Math.min(5, Math.max(3, (W - L - R) / data.length * 0.6));   // smaller when seconds sit close together
    for (const p of data) if (p.errors) s += `<circle class="err-gap" cx="${x(p.t)}" cy="${y(p.wpm)}" r="${k * 2}"/>`;
    for (const p of data) if (p.errors) s += `<path class="err" stroke-width="${k * 0.7}" d="M${x(p.t) - k} ${y(p.wpm) - k}l${2 * k} ${2 * k}m0 ${-2 * k}l${-2 * k} ${2 * k}"/>`;
    s += `<path id="cross" class="cross" d=""/>`;
    svg.innerHTML = s;
    geo = { x, W, H };
  }

  function hover(e) {
    if (!geo) return;
    const mx = e.clientX - svg.getBoundingClientRect().left;
    const p = data.reduce((a, b) => Math.abs(geo.x(b.t) - mx) < Math.abs(geo.x(a.t) - mx) ? b : a);
    const px = geo.x(p.t);
    document.getElementById('cross').setAttribute('d', `M${px} ${T}V${geo.H - B}`);
    tip.innerHTML = `<em>${+p.t.toFixed(1)}s</em>` + [...SERIES].reverse().map(s => `<span><i class="s-${s.key}"></i><b>${Math.round(p[s.key])}</b> ${s.name}</span>`).join('') + `<span><i class="s-errors">×</i><b>${p.errors}</b> errors</span>`;
    tip.hidden = false;
    tip.style.left = Math.min(Math.max(px + (px > geo.W / 2 ? -tip.offsetWidth - 12 : 12), 0), geo.W - tip.offsetWidth) + 'px';
  }
  function leave() { tip.hidden = true; const c = document.getElementById('cross'); if (c) c.setAttribute('d', ''); }

  svg.addEventListener('pointermove', hover);
  svg.addEventListener('pointerdown', hover);
  svg.addEventListener('pointerleave', leave);
  const ro = new ResizeObserver(draw);
  ro.observe(svg);

  return {
    show(timeline, label) { data = timeline; svg.setAttribute('aria-label', label); leave(); draw(); }
  };
})();
