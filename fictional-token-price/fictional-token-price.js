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
    let unit = +q('#unit').value;
    let quantity = +q('#quantity').value;
    let discount = +q('#discount').value;
    if (
      !Number.isInteger(unit) ||
      unit < 1 ||
      unit > 100 ||
      !Number.isInteger(quantity) ||
      quantity < 1 ||
      quantity > 40 ||
      !Number.isInteger(discount) ||
      discount < 0 ||
      discount > 100
    ) {
      status('Enter whole numbers within limits');
      txt('#summary', 'INVALID');
      txt('#result', '—');
      return;
    }
    let n = Math.max(0, unit * quantity - discount);
    txt('#result', n + ' tokens');
    txt('#summary', 'LIVE RESULT');
    status('Imaginary currency, not a real purchase.');
  }
  qa('input').forEach((i) => (i.oninput = draw));
  draw();
})();
