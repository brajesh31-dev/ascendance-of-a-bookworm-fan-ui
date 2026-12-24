(() => {
  const chapters = [
      [
        'illustrated-imposition',
        'Illustrated Imposition',
        'Bindery',
        'Arrange four original illustrated folio pages and see both sides of a folded four-page booklet. Validate the page order and undo edits.',
        'illustrated-imposition.webp',
        'Bindery'
      ],
      [
        'signature-fold-count',
        'Signature Fold Count',
        'Bindery',
        'Model how many four-page folded signatures are needed for a sample book and show unused pages.',
        'signature-fold-count.webp',
        'Bindery'
      ],
      [
        'shelf-space',
        'Shelf Space',
        'Bindery',
        'Visualize remaining shelf space from size and book widths with a live shelf bar.',
        'shelf-space.webp',
        'Bindery'
      ],
      [
        'folio-tabs',
        'Folio Tabs',
        'Bindery',
        'Select and pin a folio section; clear pinned tabs independently while retaining selected page.',
        'folio-tabs.webp',
        'Bindery'
      ],
      [
        'paper-dimensions',
        'Paper Dimensions',
        'Bindery',
        'Preview an abstract page shape with adjustable width and height and calculated area.',
        'paper-dimensions.webp',
        'Bindery'
      ],
      [
        'bookplate-design',
        'Bookplate Design',
        'Bindery',
        'Create an original bookplate with a label, decorative motif and border style.',
        'bookplate-design.webp',
        'Bindery'
      ],
      [
        'illuminated-palette',
        'Illuminated Palette',
        'Bindery',
        'Build an original ornamental color strip with three adjustable inks and export palette values.',
        'illuminated-palette.webp',
        'Bindery'
      ],
      [
        'circulation-desk',
        'Circulation Desk',
        'Reading',
        'Check sample library books out and return them locally with a clear inventory count.',
        'circulation-desk.webp',
        'Reading'
      ],
      [
        'return-date',
        'Return Date',
        'Reading',
        'Calculate a fictional library due date from the selected checkout date and loan length.',
        'return-date.webp',
        'Reading'
      ],
      [
        'reservation-queue',
        'Reservation Queue',
        'Reading',
        'Manage sample anonymous reservations for a fictional volume, serving first-in order.',
        'reservation-queue.webp',
        'Reading'
      ],
      [
        'catalog-search',
        'Catalog Search',
        'Reading',
        'Filter original fictional book titles by genre and search text.',
        'catalog-search.webp',
        'Reading'
      ],
      [
        'reading-timer',
        'Reading Timer',
        'Reading',
        'Start, pause and reset a local reading countdown. No sound or notification is sent.',
        'reading-timer.webp',
        'Reading'
      ],
      [
        'reading-checklist',
        'Reading Checklist',
        'Reading',
        'Track completion of sample reading tasks with a progress indicator.',
        'reading-checklist.webp',
        'Reading'
      ],
      [
        'shop-stock',
        'Shop Stock',
        'Printing',
        'Calculate fictional book stock after restocking and sample sales.',
        'shop-stock.webp',
        'Printing'
      ],
      [
        'print-sheet-count',
        'Print Sheet Count',
        'Printing',
        'Estimate sample paper sheet count for an edition from page quantity and pages per sheet.',
        'print-sheet-count.webp',
        'Printing'
      ],
      [
        'fictional-token-price',
        'Fictional Token Price',
        'Printing',
        'Calculate a sample order total in fictional copper tokens with a fixed discount.',
        'fictional-token-price.webp',
        'Printing'
      ],
      [
        'book-box-packing',
        'Book Box Packing',
        'Printing',
        'Preview number of sample book boxes and books in the final box.',
        'book-box-packing.webp',
        'Printing'
      ],
      [
        'spine-labels',
        'Spine Labels',
        'Printing',
        'Generate a live book spine label using a short title and shelf identifier.',
        'spine-labels.webp',
        'Printing'
      ],
      [
        'typesetter-proof',
        'Typesetter Proof',
        'Printing',
        'Adjust line height and typography on an original sample paragraph.',
        'typesetter-proof.webp',
        'Printing'
      ],
      [
        'stained-glass-tiles',
        'Stained Glass Tiles',
        'Archive',
        'Create a symmetrical decorative stained-glass pattern by cycling colors in paired mirror tiles.',
        'stained-glass-tiles.webp',
        'Archive'
      ],
      [
        'genre-sorting',
        'Genre Sorting',
        'Archive',
        'Place each sample book into a genre shelf and check classifications.',
        'genre-sorting.webp',
        'Archive'
      ],
      [
        'bookmark-notes',
        'Bookmark Notes',
        'Archive',
        'Attach a local reflection to a page number, edit it by saving again and export JSON.',
        'bookmark-notes.webp',
        'Archive'
      ],
      [
        'chapter-progress',
        'Chapter Progress',
        'Archive',
        'Mark completed chapter count and see verified percentage and remaining chapters.',
        'chapter-progress.webp',
        'Archive'
      ],
      [
        'reading-overlap',
        'Reading Overlap',
        'Archive',
        'Compare two sample readers\u2019 selected genres and show their common preferences only.',
        'reading-overlap.webp',
        'Archive'
      ],
      [
        'reading-room-seats',
        'Reading Room Seats',
        'Archive',
        'Reserve sample library event seats on a simple room map with reserved positions disabled.',
        'reading-room-seats.webp',
        'Archive'
      ]
    ],
    q = (s) => document.querySelector(s),
    iframe = q('#demo'),
    search = q('#search');
  let active = chapters[0][0],
    group = '',
    observer;
  const nodes = [];
  function select(ch) {
    active = ch[0];
    q('#preview-title').textContent = ch[1];
    q('#preview-desc').textContent = ch[3];
    q('#standalone').href = ch[0] + '/';
    iframe.title = ch[1] + ' interactive preview';
    iframe.src = ch[0] + '/index.html';
    nodes.forEach(({ ch, c, b }) => {
      c.dataset.active = String(ch[0] === active);
      b.setAttribute('aria-pressed', String(ch[0] === active));
    });
  }
  function create(ch, i) {
    const c = document.createElement('article'),
      img = document.createElement('img'),
      copy = document.createElement('div'),
      small = document.createElement('small'),
      title = document.createElement('h3'),
      p = document.createElement('p'),
      actions = document.createElement('div'),
      b = document.createElement('button'),
      link = document.createElement('a');
    c.className = 'card';
    img.src = ch[0] + '/assets/' + ch[4];
    img.alt = 'Original fan-inspired ' + ch[1] + ' illustration';
    img.loading = 'lazy';
    copy.className = 'card-copy';
    small.textContent = String(i + 1).padStart(2, '0') + ' / ' + ch[2];
    title.textContent = ch[1];
    p.textContent = ch[3];
    actions.className = 'card-actions';
    b.type = 'button';
    b.textContent = 'Try chapter';
    b.setAttribute('aria-label', 'Try ' + ch[1]);
    b.addEventListener('click', () => {
      select(ch);
      q('#preview').scrollIntoView({
        behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'instant' : 'smooth'
      });
      q('#preview-title').setAttribute('tabindex', '-1');
      q('#preview-title').focus({ preventScroll: true });
    });
    link.href = ch[0] + '/';
    link.textContent = 'Open standalone ↗';
    actions.append(b, link);
    copy.append(small, title, p, actions);
    c.append(img, copy);
    q('#cards').append(c);
    nodes.push({ ch, c, b });
  }
  chapters.forEach(create);
  function filter() {
    const term = search.value.toLowerCase().trim();
    let n = 0;
    nodes.forEach(({ ch, c }) => {
      const show = (!group || ch[5] === group) && ch.join(' ').toLowerCase().includes(term);
      c.hidden = !show;
      if (show) n++;
    });
    q('#count').textContent =
      n + ' ' + (n === 1 ? 'chapter' : 'chapters') + (term || group ? ' found' : '');
  }
  for (const name of ['All', ...new Set(chapters.map((x) => x[5]))]) {
    let b = document.createElement('button');
    b.type = 'button';
    b.textContent = name;
    b.setAttribute('aria-pressed', String(name === 'All'));
    b.addEventListener('click', () => {
      group = name === 'All' ? '' : name;
      for (const btn of q('#filters').children) btn.setAttribute('aria-pressed', String(btn === b));
      filter();
    });
    q('#filters').append(b);
  }
  search.addEventListener('input', filter);
  function fit() {
    try {
      const doc = iframe.contentDocument,
        m = doc?.querySelector('main');
      if (!m) return;
      m.style.minHeight = '0';
      const h = Math.ceil(m.getBoundingClientRect().height);
      if (h > 0 && Math.abs(iframe.clientHeight - h) > 2)
        iframe.style.height = Math.max(450, h) + iframe.offsetHeight - iframe.clientHeight + 'px';
    } catch {}
  }
  iframe.addEventListener('load', () => {
    observer?.disconnect();
    try {
      const m = iframe.contentDocument?.querySelector('main');
      if (!m) return;
      fit();
      observer = new ResizeObserver(fit);
      observer.observe(m);
    } catch {}
  });
  window.addEventListener('resize', fit);
  select(chapters[0]);
  filter();
})();
