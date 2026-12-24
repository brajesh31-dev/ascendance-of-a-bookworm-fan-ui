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
  let left = 30,
    total = 30,
    timer = null;
  function draw() {
    txt('#clock', Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0'));
    q('#progress').max = total;
    q('#progress').value = total - left;
    txt('#summary', timer ? 'RUNNING' : left ? 'PAUSED' : 'COMPLETE');
  }
  function stop() {
    if (timer) clearInterval(timer);
    timer = null;
  }
  q('#seconds').oninput = () => {
    stop();
    let n = +q('#seconds').value;
    if (Number.isInteger(n) && n >= 1 && n <= 3600) {
      total = left = n;
      draw();
    }
  };
  q('#start').onclick = () => {
    if (timer || !left) return;
    timer = setInterval(() => {
      left--;
      if (!left) stop();
      draw();
    }, 1000);
    draw();
  };
  q('#pause').onclick = () => {
    stop();
    draw();
  };
  q('#reset').onclick = () => {
    stop();
    left = total;
    draw();
  };
  draw();
})();
