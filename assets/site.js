// Hero demo: lights up the Switch control that each key is mapped to in the default layout.
{
  const stage = document.getElementById('stage');
  const keys = [...stage.querySelectorAll('.keys button')];
  const down = new Set(keys.filter(k => k.classList.contains('on')));
  let example = true, aim = [0, 0];
  const el = id => document.getElementById('b-' + id);

  const draw = () => {
    const lit = new Set();
    let x = 0, y = 0;
    for (const k of keys) {
      k.classList.toggle('on', down.has(k));
      if (!down.has(k)) continue;
      lit.add(k.dataset.b);
      if (k.dataset.v) { const [a, b] = k.dataset.v.split(',').map(Number); x += a; y += b; }
    }
    for (const id of ['zl', 'zr', 'l', 'r', 'x', 'y', 'a', 'b', 'ls']) el(id).classList.toggle('on', lit.has(id));
    const n = x && y ? Math.SQRT1_2 : 1;
    el('ls').style.transform = `translate(${x * n}px,${y * n}px)`;
    el('rs').style.transform = `translate(${aim[0]}px,${aim[1]}px)`;
  };
  const set = (k, on) => {
    if (!k) return;
    if (example) { down.clear(); example = false; }
    on ? down.add(k) : down.delete(k);
    draw();
  };
  const byCode = c => keys.find(k => k.dataset.c === c);

  // Keys keep their normal browser behaviour; nothing is blocked.
  addEventListener('keydown', e => { if (!e.repeat && !e.metaKey && !e.altKey) set(byCode(e.code), true); });
  addEventListener('keyup', e => set(byCode(e.code), false));
  addEventListener('blur', () => { if (!example) { down.clear(); draw(); } });

  for (const k of keys) {
    k.addEventListener('pointerdown', () => set(k, true));
    for (const t of ['pointerup', 'pointerleave', 'pointercancel']) k.addEventListener(t, () => { if (down.has(k) && !example) set(k, false); });
    k.addEventListener('click', e => { if (e.detail === 0) { set(k, true); setTimeout(() => set(k, false), 250); } });
  }
  // Mouse movement drives the right stick, as in the app.
  let rest;
  stage.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const clamp = v => Math.max(-10, Math.min(10, v));
    aim = [clamp(e.movementX), clamp(e.movementY)];
    draw();
    clearTimeout(rest);
    rest = setTimeout(() => { aim = [0, 0]; draw(); }, 90);
  });
}
