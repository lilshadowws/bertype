/* Draws the circuit board that shows through the translucent shell. Seeded, so it never changes. */
(() => {
  let seed = 1998;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const r = (a, b) => a + rnd() * (b - a);
  const out = [];

  // Bundles of parallel traces with 45 degree bends.
  for (let b = 0; b < 26; b++) {
    const n = 3 + Math.floor(rnd() * 6), gap = 9, len = r(120, 420), bend = r(30, 120), tail = r(80, 380);
    const x = r(-60, 1500), y = r(-20, 980), dir = rnd() < 0.5 ? 1 : -1, flip = rnd() < 0.35;
    let d = '', dots = '';
    for (let k = 0; k < n; k++) {
      const o = k * gap, p = [[x, y + o], [x + len - o * 0.41 * dir, y + o], [x + len + bend - o * 0.41 * dir, y + o + bend * dir], [x + len + bend + tail, y + o + bend * dir]]
        .map(([a, c]) => flip ? [c * 1.6, a * 0.62] : [a, c]).map(q => q.map(v => v.toFixed(1)));
      d += 'M' + p.map(q => q.join(' ')).join('L');
      dots += `<circle cx="${p[0][0]}" cy="${p[0][1]}" r="4"/><circle cx="${p[3][0]}" cy="${p[3][1]}" r="4"/>`;
    }
    out.push(`<path class="trace" d="${d}"/><g class="via">${dots}</g>`);
  }

  const chip = (x, y, w, h, label) => {
    let legs = '';
    for (let i = 14; i < w - 8; i += 15) legs += `M${x + i} ${y - 9}v9M${x + i} ${y + h}v9`;
    for (let i = 14; i < h - 8; i += 15) legs += `M${x - 9} ${y + i}h9M${x + w} ${y + i}h9`;
    return `<path class="leg" d="${legs}"/><rect class="chip" x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/><circle class="via" cx="${x + 13}" cy="${y + 13}" r="4"/><text x="${x + 16}" y="${y + h - 14}">${label}</text>`;
  };
  out.push(chip(955, 822, 150, 110, 'BT-98'), chip(265, 838, 190, 84, 'WPM 08'), chip(20, 260, 90, 150, 'RAM'), chip(1500, 330, 90, 130, 'AMP'));

  // Speaker cone, battery springs, screws.
  out.push('<circle class="chip" cx="1500" cy="860" r="105"/><circle class="trace" cx="1500" cy="860" r="84"/><circle class="trace" cx="1500" cy="860" r="38"/>');
  for (const [x, y] of [[44, 44], [1556, 44], [44, 956], [1556, 956]])
    out.push(`<circle class="screw" cx="${x}" cy="${y}" r="17"/><path class="slot" d="M${x} ${y - 9}v18M${x - 8} ${y - 5}l16 10M${x - 8} ${y + 5}l16 -10"/>`);

  document.getElementById('pcb').innerHTML = out.join('');
})();
