// ===================================================
//  Neumorphic Keyboard — keyboard.js
// ===================================================

let typed = '';

const display = document.getElementById('display');

/* Render current text + cursor into the display */
function render() {
  const safe = typed
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  display.innerHTML = safe + '<span class="cursor"></span>';
}

/* Flash a key's "pressed" style */
function flashKey(selector) {
  const btn = document.querySelector(selector);
  if (!btn) return;
  btn.classList.add('pressed');
  setTimeout(() => btn.classList.remove('pressed'), 150);
}

/* ---- On-screen button clicks ---- */
document.querySelectorAll('.key').forEach(btn => {
  btn.addEventListener('click', () => {
    const char   = btn.dataset.char;
    const action = btn.dataset.action;

    if (char) {
      typed += char.toLowerCase();
    } else if (action === 'space') {
      typed += ' ';
    } else if (action === 'backspace') {
      typed = typed.slice(0, -1);
    }

    render();

    // Visual press animation
    btn.classList.add('pressed');
    setTimeout(() => btn.classList.remove('pressed'), 150);
  });
});

/* ---- Physical keyboard support ---- */
document.addEventListener('keydown', e => {
  const key = e.key;

  if (key === 'Backspace') {
    typed = typed.slice(0, -1);
    render();
    flashKey('[data-action="backspace"]');
    return;
  }

  if (key === ' ') {
    e.preventDefault();
    typed += ' ';
    render();
    flashKey('[data-action="space"]');
    return;
  }

  if (/^[a-zA-Z]$/.test(key)) {
    typed += key.toLowerCase();
    render();
    flashKey(`[data-char="${key.toUpperCase()}"]`);
  }
});

/* Initial render */
render();
