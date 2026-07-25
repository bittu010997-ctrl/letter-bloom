/* ════════════════════════════════════════
   Letter Bloom — stickers.js
   Add & drag stickers / text phrases onto the letter paper
════════════════════════════════════════ */

let stickerCount = 0;

// ── Make any element draggable within its parent ──
function makeDraggable(el) {
  let ox = 0, oy = 0, ix = 0, iy = 0;
  el.onmousedown = e => {
    e.preventDefault();
    ix = e.clientX;
    iy = e.clientY;
    const onMove = e2 => {
      ox = ix - e2.clientX;
      oy = iy - e2.clientY;
      ix = e2.clientX;
      iy = e2.clientY;
      el.style.top  = (el.offsetTop  - oy) + 'px';
      el.style.left = (el.offsetLeft - ox) + 'px';
      el.style.right = 'auto';
    };
    const onUp = () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseup', onUp);
    };
    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseup', onUp);
  };
}

// ── Add emoji sticker ──
function addSticker(emoji) {
  const paper = document.getElementById('letterPaper');
  if (!paper) return;
  const el = document.createElement('div');
  el.className = 'sticker-on-paper';
  el.textContent = emoji;
  el.style.fontSize = '22px';
  el.style.top   = (30  + (stickerCount * 45) % 250) + 'px';
  el.style.right = (20  + (stickerCount * 35) % 150) + 'px';
  el.style.transform = `rotate(${(Math.random() * 24 - 12).toFixed(1)}deg)`;
  stickerCount++;
  makeDraggable(el);
  paper.appendChild(el);
}

// ── Add text/phrase sticker ──
function addTextSticker(btn) {
  const text  = btn.getAttribute('data-text');
  const paper = document.getElementById('letterPaper');
  if (!paper || !text) return;
  const el = document.createElement('div');
  el.className = 'sticker-on-paper';
  el.textContent = text;
  el.style.fontFamily    = 'Cormorant Upright, serif';
  el.style.fontSize      = '11px';
  el.style.background    = 'rgba(254,198,124,0.2)';
  el.style.border        = '1px solid rgba(252,156,81,0.35)';
  el.style.padding       = '4px 8px';
  el.style.borderRadius  = '2px';
  el.style.color         = 'var(--ink)';
  el.style.letterSpacing = '1px';
  el.style.top  = (40 + (stickerCount * 30) % 200) + 'px';
  el.style.left = (30 + (stickerCount * 20) % 120) + 'px';
  el.style.transform = `rotate(${(Math.random() * 10 - 5).toFixed(1)}deg)`;
  stickerCount++;
  makeDraggable(el);
  paper.appendChild(el);
}

// ── Make default stickers draggable on load ──
document.querySelectorAll('.sticker-on-paper').forEach(makeDraggable);
