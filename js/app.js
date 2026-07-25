/* ════════════════════════════════════════
   Letter Bloom — app.js
   Navigation, auth, paper, font, ink, modals
════════════════════════════════════════ */

// ── Floating petals on auth screen ──
(function spawnPetals() {
  const emojis = ['🌸','🌷','🌺','🍃','🌿','✨'];
  const container = document.getElementById('petals');
  if (!container) return;
  for (let i = 0; i < 18; i++) {
    const p = document.createElement('div');
    p.className = 'floating-petal';
    p.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      bottom: -40px;
      animation-duration: ${7 + Math.random() * 10}s;
      animation-delay: ${Math.random() * 10}s;
      font-size: ${12 + Math.random() * 12}px;
    `;
    container.appendChild(p);
  }
})();

// ── Page switching ──
function switchPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

function goAuth() { switchPage('page-auth'); }

function goHome() {
  const email = document.getElementById('auth-email')?.value || '';
  const display = document.getElementById('home-email-display');
  if (display) display.textContent = email || 'your letters await';
  switchPage('page-home');
}

function goCompose() {
  switchPage('page-compose');
  // Set today's date on the letter
  const dateEl = document.getElementById('letterDateDisplay');
  if (dateEl) {
    dateEl.textContent = new Date().toLocaleDateString('en-US', {
      year: 'numeric', month: 'long', day: 'numeric'
    });
  }
  startComposeTimer(25 * 60);
  resizeHWCanvas();
}

// ── Auth tab toggle ──
function authTab(el, id) {
  document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('sign-in').style.display = id === 'sign-in' ? 'block' : 'none';
  document.getElementById('sign-up').style.display  = id === 'sign-up'  ? 'block' : 'none';
}

// ── Paper selector ──
function setPaper(el, bg) {
  document.querySelectorAll('.psw').forEach(s => s.classList.remove('active'));
  el.classList.add('active');
  const paper = document.getElementById('letterPaper');
  if (paper) {
    paper.style.background = bg;
    paper.style.transition = 'background 0.6s ease';
  }
  resizeHWCanvas();
}

// ── Font selector ──
function setFont(el, font) {
  document.querySelectorAll('.fnt').forEach(f => f.classList.remove('active'));
  el.classList.add('active');
  const text = document.getElementById('letterText');
  if (text) text.style.fontFamily = font;
  document.querySelectorAll('[contenteditable]').forEach(e => e.style.fontFamily = font);
}

// ── Ink color ──
function setInk(el, color) {
  document.querySelectorAll('.cdot').forEach(d => d.classList.remove('active'));
  el.classList.add('active');
  const text = document.getElementById('letterText');
  if (text) text.style.color = color;
}

// ── Right panel tabs ──
function switchRTab(tab, contentId) {
  document.querySelectorAll('.rtab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.rtab-content').forEach(c => c.classList.remove('active'));
  tab.classList.add('active');
  document.getElementById(contentId).classList.add('active');
}

// ── Draft save feedback ──
function saveDraft() {
  const btn = document.getElementById('draftBtn');
  if (!btn) return;
  btn.textContent = '✓ Saved';
  btn.style.borderColor = 'rgba(153,154,87,0.5)';
  btn.style.color = 'var(--olive)';
  setTimeout(() => {
    btn.textContent = 'Save Draft';
    btn.style.borderColor = '';
    btn.style.color = '';
  }, 2000);
}

// ── Send letter ──
function sendLetter() {
  const email = document.getElementById('recipEmail')?.value;
  if (!email) {
    document.getElementById('recipEmail')?.focus();
    return;
  }
  const inner = document.getElementById('sendModalInner');
  if (!inner) return;
  inner.innerHTML = `
    <div class="modal-success">
      <span class="success-icon">🌸</span>
      <div class="success-title">Your Letter Has Bloomed</div>
      <div class="success-sub">On its way to ${email}</div>
      <div class="success-note">
        A private sealed link has been sent.<br>
        The letter is now sealed — you cannot edit or view it again.<br>
        Only the recipient can open it when the timer breaks.<br><br>
        <em>Like a real letter, once given, it belongs to them.</em>
      </div>
      <button class="success-btn" onclick="document.getElementById('sendModal').classList.remove('show');goHome()">
        Return to Garden ❧
      </button>
    </div>
  `;
}

// ── Photo upload onto letter ──
function addPhotoToLetter(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    const paper = document.getElementById('letterPaper');
    const img = document.createElement('img');
    img.src = ev.target.result;
    img.style.cssText = `
      position:absolute; width:110px; height:80px; object-fit:cover;
      border-radius:1px; top:44%; left:44%;
      transform:translate(-50%,-50%) rotate(-4deg);
      box-shadow:0 3px 12px rgba(0,0,0,0.3); cursor:move; z-index:10;
      border:3px solid rgba(255,255,255,0.8);
    `;
    makeDraggable(img);
    paper.appendChild(img);

    // Thumbnail in sidebar
    const area = document.getElementById('mediaThumbs');
    if (area) {
      area.innerHTML = '';
      const th = document.createElement('img');
      th.src = ev.target.result;
      th.style.cssText = 'width:54px;height:40px;object-fit:cover;border-radius:1px;border:1px solid rgba(254,198,124,0.3);';
      area.appendChild(th);
    }
  };
  reader.readAsDataURL(file);
}
