(() => {
  const q = (s) => document.querySelector(s),
    qa = (s) => [...document.querySelectorAll(s)],
    status = (s) => (q('#status').textContent = s),
    txt = (s, v) => (q(s).textContent = v),
    on = (id, event, fn) => q(id).addEventListener(event, fn),
    download = (filename, content, type = 'application/json') => {
      const u = URL.createObjectURL(
          new Blob(
            [typeof content === 'string' ? content : JSON.stringify(content, null, 2) + '\n'],
            { type }
          )
        ),
        a = document.createElement('a');
      a.href = u;
      a.download = filename;
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(u), 1000);
    };
  function el(tag, text = '', cls = '') {
    const e = document.createElement(tag);
    e.textContent = text;
    if (cls) e.className = cls;
    return e;
  }
  function btn(label, fn) {
    const b = el('button', label);
    b.type = 'button';
    b.addEventListener('click', fn);
    return b;
  }
  const sv = (tag, attrs = {}) => {
    const e = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
    return e;
  };
  const names = ['Rozemyne · opening', 'Ferdinand · study', 'Lutz · manuscript', 'Tuuli · cover'];
  let order = [0, 1, 2, 3],
    selected = 0,
    h = [];
  function pic(i) {
    let p = el('span', '', 'portrait');
    p.style.backgroundPosition = (i * 100) / 3 + '% center';
    return p;
  }
  function draw(f = false) {
    q('#pages').replaceChildren();
    names.forEach((n, i) => {
      let b = btn('', () => {
        selected = i;
        draw(true);
      });
      b.setAttribute('aria-label', n);
      b.setAttribute('aria-pressed', i === selected);
      b.append(pic(i), el('small', n));
      q('#pages').append(b);
    });
    q('#sheets').replaceChildren();
    for (let [side, a] of [
      ['front', [3, 0]],
      ['back', [1, 2]]
    ]) {
      if (q('#mode').value !== 'both' && q('#mode').value !== side) continue;
      let c = el('section', '', 'sheet');
      c.append(el('strong', side.toUpperCase()));
      let row = el('div', '', 'signature');
      for (let j of a) {
        let page = el('div', '', 'folio');
        page.append(pic(order[j]), el('small', 'Page ' + (j + 1) + ' · ' + names[order[j]]));
        row.append(page);
      }
      c.append(row);
      q('#sheets').append(c);
    }
    txt('#reading', 'Reading order: ' + order.map((i) => names[i].split(' · ')[0]).join(' → '));
    txt('#summary', new Set(order).size === 4 ? '4 UNIQUE PAGES · VALID' : 'INVALID');
    q('#undo').disabled = !h.length;
    if (f) q('#pages').children[selected].focus();
  }
  q('#place').onclick = () => {
    let p = +q('#position').value,
      j = order.indexOf(selected);
    if (p === j) {
      status('Already at this position');
      return;
    }
    h.push(order.slice());
    [order[p], order[j]] = [order[j], order[p]];
    draw();
    status('Two pages swapped; imposition updated');
  };
  q('#undo').onclick = () => {
    order = h.pop();
    draw();
    status('Restored previous order');
  };
  q('#reset').onclick = () => {
    h.push(order.slice());
    order = [0, 1, 2, 3];
    draw();
  };
  q('#mode').onchange = () => draw();
  draw();
})();
