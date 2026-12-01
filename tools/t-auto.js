for (let i = 0; i < 12; i++) {
  await sleep(2500);
  const st = await ev('({mode: DD.mode, score: DD.g.score, phase: DD.g.phase, danger: +DD.g.danger.toFixed(2), free: DD.g.free.length})');
  console.log(i, JSON.stringify(st));
  await shot('a' + String(i).padStart(2, '0'));
  if (st.mode === 'over') break;
}
