let took = 0;
for (let i = 0; i < 400; i++) {
  await sleep(150);
  const st = await ev('({mode: DD.mode, score: DD.g.score, gust: !!DD.g.gust, phase: DD.g.phase, danger: +DD.g.danger.toFixed(2)})');
  if (st.gust && took < 2) { await sleep(500); await shot('gust' + took); took++; console.log('gust', JSON.stringify(st)); await sleep(1500); }
  if (st.mode === 'over') { console.log('over', JSON.stringify(st)); await sleep(1200); await shot('over'); break; }
}
