// node tools/sim.mjs [games] — run timing-noise bots against the core physics and report score distributions
import { readFileSync } from 'node:fs';
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const src = html.match(/<script id="core">([\s\S]*?)<\/script>/)[1];
const Core = new Function('module', src + '; return Core;')(undefined);
const over = process.env.P ? JSON.parse(process.env.P) : {};
Object.assign(Core.P, over);
const N = +(process.argv[2] || 120);
function gaussF(r) { return () => { const u = 1 - r(), v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }; }
function play(seed, sigma, opts = {}) {
  const g = Core.create(seed), gauss = gaussF(Core.rng(seed * 31 + 7));
  let plan = null; const dt = 1 / 480; let maxDanger = 0, dangerSum = 0, dangerN = 0, landRatios = [];
  while (g.phase !== 'over' && g.t < 900) {
    if (g.phase === 'hang') {
      if (plan === null) {
        let top = Core.topCat(g).top;
        if (process.env.BOT === 'smart') { // lean back toward the base axis, like a person straightening the tower
          const sN = g.hang.cat.s, dx = -0.4 * top[0], dz = -0.4 * top[2], dl = Math.hypot(dx, dz), cap = 0.22 * sN;
          const f = dl > cap ? cap / dl : 1; top = [top[0] + dx * f, top[1], top[2] + dz * f];
        }
        let best = 1e9, bt = 0;
        for (let t = g.t + 0.25; t < g.t + 3.5; t += 1 / 240) { const p = Core.pathAt(g.hang.path, t), d = Math.hypot(p[0] - top[0], p[1] - top[2]); if (d < best - 0.01) { best = d; bt = t; } }
        plan = bt + gauss() * sigma;
      }
      if (g.t >= plan) { Core.drop(g); plan = null; }
    } else plan = null;
    Core.step(g, dt);
    for (const e of g.events) if (e.type === 'land') landRatios.push(e.ratio);
    g.events.length = 0;
    if (g.phase === 'hang' || g.phase === 'settle') { maxDanger = Math.max(maxDanger, g.danger); dangerSum += g.danger; dangerN++; }
  }
  return { score: g.score, cause: g.cause, perf: g.perfects, maxDanger, meanDanger: dangerSum / Math.max(1, dangerN) };
}
for (const sigma of (process.env.SIG ? process.env.SIG.split(',').map(Number) : [0.025, 0.04, 0.06, 0.08])) {
  const rs = []; for (let s = 1; s <= N; s++) rs.push(play(s * 1013, sigma));
  const sc = rs.map(r => r.score).sort((a, b) => a - b);
  const q = p => sc[Math.min(sc.length - 1, Math.floor(p * sc.length))];
  const causes = {}; rs.forEach(r => causes[r.cause] = (causes[r.cause] || 0) + 1);
  const perf = rs.reduce((a, r) => a + r.perf, 0) / rs.reduce((a, r) => a + r.score, 0);
  console.log(`σ=${(sigma * 1000).toFixed(0)}ms  p10=${q(0.1)} p50=${q(0.5)} p90=${q(0.9)} max=${sc[sc.length - 1]}  perfect=${(perf * 100).toFixed(0)}%  causes=${JSON.stringify(causes)}`);
}
