/* ════════════════════════════════════════
   Letter Bloom — canvas.js
   Handwriting canvas: pen, brush, eraser
   Touch & mouse support
════════════════════════════════════════ */

let drawing  = false;
let hwActive = false;
let penColor = '#2C1F0E';
let penSize  = 2;
let penMode  = 'pen';

const hwCanvas = document.getElementById('hwCanvas');
const ctx      = hwCanvas ? hwCanvas.getContext('2d') : null;

// ── Resize canvas to match paper ──
function resizeHWCanvas() {
  const paper = document.getElementById('letterPaper');
  if (!hwCanvas || !paper) return;
  hwCanvas.width  = paper.offsetWidth;
  hwCanvas.height = paper.offsetHeight;
}

// ── Toggle handwriting mode ──
function toggleHW() {
  if (!hwCanvas) return;
  hwActive = !hwActive;
  hwCanvas.style.display = hwActive ? 'block' : 'none';
  if (hwActive) resizeHWCanvas();
}

// ── Clear canvas ──
function clearCanvas() {
  if (!ctx || !hwCanvas) return;
  ctx.clearRect(0, 0, hwCanvas.width, hwCanvas.height);
}

// ── Draw helpers ──
function startDraw(x, y) {
  drawing = true;
  if (!ctx) return;
  ctx.beginPath();
  ctx.moveTo(x, y);
}

function draw(x, y) {
  if (!drawing || !ctx) return;
  if (penMode === 'eraser') {
    ctx.clearRect(x - penSize * 4, y - penSize * 4, penSize * 8, penSize * 8);
    return;
  }
  ctx.lineTo(x, y);
  ctx.strokeStyle  = penColor;
  ctx.lineWidth    = penSize;
  ctx.lineCap      = 'round';
  ctx.lineJoin     = 'round';
  ctx.globalAlpha  = penMode === 'brush' ? 0.55 : 1;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x, y);
}

function endDraw() { drawing = false; }

// ── Mouse events ──
if (hwCanvas) {
  hwCanvas.addEventListener('mousedown', e => startDraw(e.offsetX, e.offsetY));
  hwCanvas.addEventListener('mousemove', e => draw(e.offsetX, e.offsetY));
  hwCanvas.addEventListener('mouseup',   endDraw);
  hwCanvas.addEventListener('mouseleave', endDraw);

  // Touch events
  hwCanvas.addEventListener('touchstart', e => {
    e.preventDefault();
    const r = hwCanvas.getBoundingClientRect();
    const t = e.touches[0];
    startDraw(t.clientX - r.left, t.clientY - r.top);
  }, { passive: false });

  hwCanvas.addEventListener('touchmove', e => {
    e.preventDefault();
    const r = hwCanvas.getBoundingClientRect();
    const t = e.touches[0];
    draw(t.clientX - r.left, t.clientY - r.top);
  }, { passive: false });

  hwCanvas.addEventListener('touchend', endDraw);
}

// ── Pen controls ──
function setPenMode(el, mode) {
  penMode = mode;
  document.querySelectorAll('.pen-tool').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
}

function setPenSz(el, sz) {
  penSize = sz;
  document.querySelectorAll('.pen-sz').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
}

function setPenClr(el, clr) {
  penColor = clr;
  document.querySelectorAll('.pen-cdot').forEach(d => d.classList.remove('active'));
  el.classList.add('active');
}

// Resize on window resize
window.addEventListener('resize', () => {
  if (hwActive) resizeHWCanvas();
});
