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
  let a = ['Reader A', 'Reader B'];
  function draw() {
    q('#queue').replaceChildren(...a.map((n, i) => el('div', i + 1 + '. ' + n, 'card')));
    txt('#summary', a.length + ' WAITING');
    q('#serve').disabled = !a.length;
  }
  q('#join').onclick = () => {
    let n = q('#alias').value.trim();
    if (!n || a.includes(n)) {
      status('Choose a unique alias');
      return;
    }
    a.push(n);
    draw();
  };
  q('#serve').onclick = () => {
    status('Served ' + a.shift());
    draw();
  };
  draw();
})();
