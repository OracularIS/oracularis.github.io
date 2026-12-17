// Filters the guide cards as you type, and "/" jumps to the box. Without JavaScript every card stays visible.
const q = document.getElementById('q');
const none = document.getElementById('none');

q?.addEventListener('input', () => {
  const t = q.value.trim().toLowerCase();
  let shown = 0;
  for (const group of document.querySelectorAll('.group')) {
    let n = 0;
    for (const card of group.querySelectorAll('.card')) {
      const match = !t || card.dataset.search.includes(t);
      card.hidden = !match;
      if (match) n++;
    }
    group.hidden = n === 0;
    shown += n;
  }
  none.hidden = shown > 0;
});

document.addEventListener('keydown', (e) => {
  const typing = e.target instanceof HTMLElement && (e.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName));
  if (e.key === '/' && !typing && q) {
    e.preventDefault();
    q.focus();
  }
});
