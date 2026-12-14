/* Yaxmetry — dynamic external script loader (sandbox control)

Lets a developer point the page at any script URL (localhost dev server,
CDN, etc.), inject or replace a <script> element at runtime, and observe
clear load / error / unload status.

This is a generic loader only. It does not implement any analytics tracker
or metrics collection itself.
*/

import { t } from "./i18n.js";

const LOADER_ATTR = 'data-yax-loader-script';

export function initScriptLoader() {
  const container = document.getElementById('script-loader');
  if (!container) return;

  const urlInput = container.querySelector('#script-url');
  const moduleCheckbox = container.querySelector('#script-module');
  const asyncCheckbox = container.querySelector('#script-async');
  const deferCheckbox = container.querySelector('#script-defer');
  const cacheBustCheckbox = container.querySelector('#script-cachebust');
  const dataAttrInput = container.querySelector('#script-data-attr');
  const dataValInput = container.querySelector('#script-data-val');
  const snippetInput = container.querySelector('#script-snippet');

  const loadBtn = container.querySelector('#script-load');
  const reloadBtn = container.querySelector('#script-reload');
  const unloadBtn = container.querySelector('#script-unload');

  const statusEl = container.querySelector('#script-loader-status');
  const kindEl = container.querySelector('#script-loader-kind');
  const urlShownEl = container.querySelector('#script-loader-url');
  const timeShownEl = container.querySelector('#script-loader-time');
  const logList = container.querySelector('#script-loader-log-list');
  const clearLogBtn = container.querySelector('#script-loader-clear-log');

  let currentScript = null; // reference to the injected <script> element
  let lastUrl = '';

  function now() {
    return new Date().toLocaleTimeString(undefined, {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  }

  function log(text, kind = 'system') {
    if (!logList) return;
    const item = document.createElement('li');
    item.className = 'event-log__item';

    const timeEl = document.createElement('span');
    timeEl.className = 'event-log__time';
    timeEl.textContent = now();

    const kindElItem = document.createElement('span');
    kindElItem.className = `event-log__kind event-log__kind--${kind}`;
    kindElItem.textContent = kind;

    const textEl = document.createElement('span');
    textEl.textContent = text;

    item.append(timeEl, kindElItem, textEl);
    logList.appendChild(item);
    logList.scrollTop = logList.scrollHeight;
  }

  function setStatus(text, kind = 'info') {
    if (!statusEl) return;
    statusEl.textContent = text;
    statusEl.className = `loader-status loader-status--${kind}`;
    if (kindEl) kindEl.textContent = kind;
    if (timeShownEl) timeShownEl.textContent = now();
  }

  function setUrlInputValid(isValid) {
    if (!urlInput) return;
    if (isValid) {
      urlInput.removeAttribute('aria-invalid');
    } else {
      urlInput.setAttribute('aria-invalid', 'true');
    }
  }

  function buildUrl(raw) {
    let url = (raw || '').trim();
    if (!url) {
      setUrlInputValid(false);
      return '';
    }
    // Require an absolute URL so relative resolution is predictable.
    if (!/^https?:\/\//i.test(url)) {
      setUrlInputValid(false);
      return '';
    }
    setUrlInputValid(true);
    if (cacheBustCheckbox.checked) {
      const separator = url.includes('?') ? '&' : '?';
      url += `${separator}t=${Date.now()}`;
    }
    return url;
  }

  function createScript(url, opts) {
    const script = document.createElement('script');
    script.src = url;
    script.type = opts.module ? 'module' : 'text/javascript';
    script.async = opts.async === true;
    script.defer = opts.defer === true;
    if (opts.dataAttr && opts.dataVal) {
      script.setAttribute(opts.dataAttr, opts.dataVal);
    }
    script.setAttribute(LOADER_ATTR, 'true');
    return script;
  }

  function removeCurrent() {
    if (!currentScript) return;
    const removedUrl = currentScript.src || '(inline)';
    if (currentScript.parentNode) {
      currentScript.parentNode.removeChild(currentScript);
    }
    currentScript = null;
    lastUrl = '';
    log(`Removed injected script: ${removedUrl}`, 'system');
    return removedUrl;
  }

  function runSnippet() {
    const snippet = (snippetInput && snippetInput.value.trim()) || '';
    if (!snippet) return;
    try {
      // Indirect eval so the snippet runs in global scope (can access window).
      (0, eval)(snippet);
      log(t('loader.log-snippet'), 'system');
    } catch (error) {
      log(t('loader.log-snippet-error', { error: error.message }), 'danger');
    }
  }

  function inject(url) {
    removeCurrent();

    const opts = {
      module: moduleCheckbox.checked,
      async: asyncCheckbox.checked,
      defer: deferCheckbox.checked,
      dataAttr: (dataAttrInput && dataAttrInput.value.trim()) || '',
      dataVal: (dataValInput && dataValInput.value.trim()) || '',
    };

    const script = createScript(url, opts);

    script.onload = () => {
      currentScript = script;
      lastUrl = url;
      setStatus(t('loader.status-loaded', { url }), 'success');
      log(t('loader.log-loaded', { url }), 'success');
      if (urlShownEl) urlShownEl.textContent = url;
      runSnippet();
    };

    script.onerror = () => {
      currentScript = null;
      setStatus(t('loader.status-failed', { url }), 'danger');
      log(t('loader.log-failed', { url }), 'danger');
      if (script.parentNode) script.parentNode.removeChild(script);
      if (urlShownEl) urlShownEl.textContent = url;
    };

    document.head.appendChild(script);
    currentScript = script;
    lastUrl = url;
    setStatus(t('loader.status-loading', { url }), 'info');
    log(t('loader.log-injecting', { url }), 'info');
    if (urlShownEl) urlShownEl.textContent = url;
  }

  loadBtn.addEventListener('click', (event) => {
    event.preventDefault();
    const url = buildUrl(urlInput && urlInput.value);
    if (!url) {
      setStatus(t('loader.status-invalid-url'), 'warning');
      log(t('loader.log-empty-url'), 'warning');
      return;
    }
    inject(url);
  });

  reloadBtn.addEventListener('click', (event) => {
    event.preventDefault();
    const url = buildUrl((urlInput && urlInput.value) || lastUrl);
    if (!url) {
      setStatus(t('loader.status-invalid-url'), 'warning');
      return;
    }
    inject(url);
  });

  unloadBtn.addEventListener('click', (event) => {
    event.preventDefault();
    removeCurrent();
    setStatus(t('loader.status-unloaded'), 'info');
    log(t('loader.log-unloaded'), 'system');
    if (urlShownEl) urlShownEl.textContent = '-';
    if (timeShownEl) timeShownEl.textContent = '-';
  });

  if (clearLogBtn) {
    clearLogBtn.addEventListener('click', () => {
      logList.innerHTML = '';
      log(t('loader.log-cleared'), 'system');
    });
  }
}
