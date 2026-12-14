/* Yaxmetry — built-in editor / scratchpad

A lightweight notes / JSON / Markdown scratchpad with:
- line / character count
- format / beautify (JSON and generic)
- sample presets (valid JSON, invalid JSON, Markdown, plain text)
- copy to clipboard
- clear
- localStorage draft save / restore
No analytics or metrics code is included.
*/

const DRAFT_KEY = 'yaxmetry-editor-draft';

export function initEditor() {
  const container = document.getElementById('editor-scratchpad');
  if (!container) return;

  const textarea = container.querySelector('#editor-textarea');
  const linesEl = container.querySelector('#editor-lines');
  const charsEl = container.querySelector('#editor-chars');
  const formatBtn = container.querySelector('#editor-btn-format');
  const copyBtn = container.querySelector('#editor-btn-copy');
  const clearBtn = container.querySelector('#editor-btn-clear');
  const presetChips = container.querySelectorAll('.preset-chip');
  const status = container.querySelector('#editor-status');

  let statusTimeout = null;

  function showStatus(text, ms = 1500) {
    if (!status) return;
    status.textContent = text;
    status.classList.remove('hidden');
    clearTimeout(statusTimeout);
    statusTimeout = setTimeout(() => {
      status.classList.add('hidden');
    }, ms);
  }

  function count() {
    const value = textarea.value;
    const lines = value === '' ? 0 : value.split('\n').length;
    if (linesEl) linesEl.textContent = lines;
    if (charsEl) charsEl.textContent = value.length;
  }

  // Restore draft from localStorage
  try {
    const saved = localStorage.getItem(DRAFT_KEY);
    if (saved !== null && saved !== '') {
      textarea.value = saved;
      showStatus('editor.draft-restored' ? 'Draft restored from localStorage.' : '', 0);
      // Use i18n if available
      const msg = (typeof t === 'function' ? t('editor.draft-restored') : 'Draft restored from localStorage.');
      showStatus(msg, 1500);
    }
  } catch (e) {
    // localStorage disabled; ignore
  }

  textarea.addEventListener('input', () => {
    count();
    // Auto-save draft on input (debounced lightly via immediate save is fine for textarea)
    try {
      localStorage.setItem(DRAFT_KEY, textarea.value);
    } catch (e) {
      // localStorage disabled; ignore
    }
  });

  count();

  // Format / beautify
  formatBtn.addEventListener('click', () => {
    let value = textarea.value.trim();
    if (!value) {
      showStatus(typeof t === 'function' ? t('editor.copy-failed') : 'Nothing to format.', 1500);
      return;
    }
    let formatted;
    try {
      formatted = JSON.stringify(JSON.parse(value), null, 2);
    } catch (e) {
      // Not JSON — collapse whitespace / generic tidy
      formatted = value.replace(/\n{3,}/g, '\n\n').trim();
    }
    textarea.value = formatted;
    textarea.dispatchEvent(new Event('input'));
    showStatus(typeof t === 'function' ? t('editor.draft-saved') : 'Formatted and saved.', 1500);
  });

  // Copy
  copyBtn.addEventListener('click', async () => {
    const value = textarea.value;
    if (!value) {
      showStatus(typeof t === 'function' ? t('editor.copy-failed') : 'Nothing to copy.', 1500);
      return;
    }
    try {
      await navigator.clipboard.writeText(value);
      showStatus(typeof t === 'function' ? t('editor.copied') : 'Copied to clipboard.', 1500);
      window.yaxmetryLog?.('Editor content copied to clipboard', 'click');
    } catch (e) {
      showStatus(typeof t === 'function' ? t('editor.copy-failed') : 'Copy failed.', 1500);
    }
  });

  // Clear
  clearBtn.addEventListener('click', () => {
    textarea.value = '';
    textarea.dispatchEvent(new Event('input'));
    try {
      localStorage.removeItem(DRAFT_KEY);
    } catch (e) {
      // ignore
    }
    showStatus(typeof t === 'function' ? t('editor.draft-cleared') : 'Draft cleared.', 1500);
    window.yaxmetryLog?.('Editor draft cleared', 'click');
  });

  // Presets
  presetChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const kind = chip.getAttribute('data-preset');
      let text = '';
      switch (kind) {
        case 'json-valid':
          text = JSON.stringify(
            {
              name: 'Yaxmetry',
              type: 'playground',
              version: 1,
              features: ['theme-toggle', 'i18n', 'editor', 'script-loader'],
            },
            null,
            2,
          );
          break;
        case 'json-invalid':
          text = '{ "name": "Yaxmetry", "broken": true, }';
          break;
        case 'markdown':
          text = '# Yaxmetry Scratchpad\n\n- Item one\n- Item two\n\n```js\nconsole.log("hello");\n```\n\n> A blockquote for testing.\n';
          break;
        case 'plain':
        default:
          text = 'Plain text scratchpad.\nType your notes here.\nDrafts auto-save to localStorage.';
          break;
      }
      textarea.value = text;
      textarea.dispatchEvent(new Event('input'));
      showStatus(typeof t === 'function' ? t('editor.draft-saved') : 'Preset loaded and saved.', 1500);
    });
  });
}
