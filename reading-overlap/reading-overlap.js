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
  let genres = ['Nature', 'Tales', 'Poetry', 'Crafts'],
    a = [new Set([0, 1]), new Set([1, 2])];
  a.forEach((s, j) => {
    let c = el('div', '', 'paper');
    c.append(el('strong', 'Reader ' + (j + 1)));
    genres.forEach((g, i) => {
      let b = btn(g, () => {
        s.has(i) ? s.delete(i) : s.add(i);
        b.setAttribute('aria-pressed', s.has(i));
        draw();
      });
      b.setAttribute('aria-label', 'Reader ' + (j + 1) + ' ' + g);
      b.setAttribute('aria-pressed', s.has(i));
      c.append(b);
    });
    q('#choices').append(c);
  });
  function draw() {
    let l = genres.filter((g, i) => a.every((s) => s.has(i)));
    q('#common').replaceChildren(...l.map((g) => el('div', g, 'card')));
    txt('#summary', l.length + ' SHARED GENRES');
  }
  draw();
})();
