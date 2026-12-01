await sleep(1200);
await ev('DD.tap()');
// wait until the cat is roughly over the top, then drop and burst-capture the landing
for (let i = 0; i < 200; i++) {
  const ok = await ev('(() => { const g = DD.g; if (g.phase !== "hang" || g.t - g.hang.t0 < 0.3) return false; const t = DD.Core.topCat(g).top; return Math.hypot(g.hang.x - t[0], g.hang.z - t[2]) < 0.12; })()');
  if (ok) break; await sleep(16);
}
await ev('DD.tap()');
for (let i = 0; i < 10; i++) { await shot('s' + i); await sleep(30); }
