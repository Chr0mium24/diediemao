await sleep(1500);
await shot('title');
console.log('state', JSON.stringify(await ev('({mode: DD.mode, cats: DD.g.cats.length, phase: DD.g.phase})')));
await ev('DD.tap()');
await sleep(900);
await shot('play0');
