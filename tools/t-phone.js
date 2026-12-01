await sleep(1500); await shot('title');
await ev('DD.tap()');
for (let i = 0; i < 40; i++) { await sleep(500); const st = await ev('({mode: DD.mode, score: DD.g.score, phase: DD.g.phase})'); if (i === 6) await shot('play'); if (st.mode === 'over') { await sleep(1500); await shot('over'); console.log(JSON.stringify(st)); break; } }
