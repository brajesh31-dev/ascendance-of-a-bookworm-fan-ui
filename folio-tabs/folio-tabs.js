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
  let a = ['Preface', 'Library', 'Gardens', 'Glossary'],
    selected = 0,
    pins = new Set();
  function draw() {
    q('#tabs').replaceChildren(
      ...a.map((n, i) => {
        let b = btn(n, () => {
          selected = i;
          draw();
          q('#tabs').children[i].focus();
        });
        b.setAttribute('aria-pressed', i === selected);
        return b;
      })
    );
    txt('#page', a[selected] + ' · Folio ' + (selected + 1));
    q('#pins').replaceChildren(...[...pins].map((i) => el('div', a[i], 'card')));
    txt('#summary', pins.size + ' PINNED');
  }
  q('#pin').onclick = () => {
    pins.add(selected);
    draw();
  };
  q('#clear').onclick = () => {
    pins.clear();
    draw();
  };
  draw();
})();
