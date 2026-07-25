/* ════════════════════════════════════════
   Letter Bloom — timer.js
   Writing session countdown timer
════════════════════════════════════════ */

let composeTimerInterval = null;

/**
 * Start the compose session timer.
 * @param {number} seconds - Total seconds to count down from
 */
function startComposeTimer(seconds) {
  clearInterval(composeTimerInterval);
  let remaining = seconds;
  const el = document.getElementById('composeTimer');
  if (!el) return;

  const tick = () => {
    remaining--;
    if (remaining <= 0) {
      clearInterval(composeTimerInterval);
      el.textContent = '00:00';
      return;
    }
    const m = String(Math.floor(remaining / 60)).padStart(2, '0');
    const s = String(remaining % 60).padStart(2, '0');
    el.textContent = `${m}:${s}`;

    // Turn red when under 5 minutes
    el.style.color = remaining <= 300 ? '#F9BDB0' : '';
  };

  composeTimerInterval = setInterval(tick, 1000);
}

/** Stop the timer */
function stopComposeTimer() {
  clearInterval(composeTimerInterval);
}

/** Reset the timer to a new duration */
function resetComposeTimer(minutes = 25) {
  startComposeTimer(minutes * 60);
}
