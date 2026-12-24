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
  function draw() {
    let stock = +q('#stock').value;
    let arrival = +q('#arrival').value;
    let sold = +q('#sold').value;
    if (
      !Number.isInteger(stock) ||
      stock < 0 ||
      stock > 200 ||
      !Number.isInteger(arrival) ||
      arrival < 0 ||
      arrival > 200 ||
      !Number.isInteger(sold) ||
      sold < 0 ||
      sold > 400
    ) {
      status('Enter whole numbers within limits');
      txt('#summary', 'INVALID');
      txt('#result', '—');
      return;
    }
    let n = stock + arrival - sold;
    txt('#result', n + ' books');
    txt('#summary', 'LIVE RESULT');
    status('Negative means sample stock is insufficient.');
  }
  qa('input').forEach((i) => (i.oninput = draw));
  draw();
})();
