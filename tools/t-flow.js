await sleep(1200);
const q = (e) => ev(e);
console.log('title', JSON.stringify(await q('({mode: DD.mode, titleHidden: document.querySelector("#title").hidden, score: document.querySelector("#score").hidden})')));
await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: 300, y: 500, button: 'left', clickCount: 1 });
await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: 300, y: 500, button: 'left', clickCount: 1 });
await sleep(300);
console.log('after tap', JSON.stringify(await q('({mode: DD.mode, phase: DD.g.phase})')));
// drop immediately when the cat is at its far extreme -> should miss / slide
await sleep(400);
await send('Input.dispatchKeyEvent', { type: 'keyDown', code: 'Space', key: ' ' });
await send('Input.dispatchKeyEvent', { type: 'keyUp', code: 'Space', key: ' ' });
await sleep(150);
console.log('after space', JSON.stringify(await q('({mode: DD.mode, phase: DD.g.phase})')));
for (let i = 0; i < 30; i++) { await sleep(200); if (await q('DD.mode') === 'over') break; }
console.log('over?', JSON.stringify(await q('({mode: DD.mode, cause: DD.g.cause, overHidden: document.querySelector("#over").hidden, again: document.querySelector("#again").hidden})')));
await shot('over');
await sleep(900);
await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: 300, y: 300, button: 'left', clickCount: 1 });
await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: 300, y: 300, button: 'left', clickCount: 1 });
await sleep(400);
console.log('restart', JSON.stringify(await q('({mode: DD.mode, score: DD.g.score, phase: DD.g.phase, meshes: DD.g.cats.length, overHidden: document.querySelector("#over").hidden})')));
// sound button should not drop
const before = await q('DD.g.phase');
await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: 575, y: 36, button: 'left', clickCount: 1 });
await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: 575, y: 36, button: 'left', clickCount: 1 });
await sleep(100);
console.log('snd click', before, '->', await q('DD.g.phase'), 'muted icon x hidden:', await q('document.querySelector("#snd .x").hidden'));
