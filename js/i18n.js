/* Yaxmetry — internationalization (DE / EN)

A small dictionary-driven i18n module. Elements carrying
`data-i18n="key"` get their textContent translated.
`data-i18n-placeholder="key"` and `data-i18n-title="key"` are also supported.
The chosen language is persisted in localStorage.
No analytics or metrics code is included.
*/

const LOCALE_KEY = 'yaxmetry-locale';
const DEFAULT_LOCALE = 'en';

const DICTIONARY = {
  en: {
    // Site
    'site.title': 'Yaxmetry',
    'site.tagline': 'Static test & playground site — HTML, CSS, vanilla JS',
    'site.brand': 'Yaxmetry',

    // Navigation
    'nav.home': 'Home / Overview',
    'nav.interactive-tests': 'Interactive Tests',
    'nav.tabs-navigation': 'Navigation & Tabs',
    'nav.forms-actions': 'Forms & Actions',
    'nav.script-loader': 'Script Loader',
    'nav.editor': 'Editor & Scratchpad',
    'nav.page-2': 'Page 2 — Component Playground',
    'nav.page-3': 'Page 3 — Content & Typography',

    // Theme / language toolbar
    'theme.light': 'Light',
    'theme.dark': 'Dark',
    'theme.label': 'Theme',
    'lang.label': 'Language',
    'lang.en': 'EN',
    'lang.de': 'DE',

    // Home page
    'home.heading': 'Yaxmetry',
    'home.subtitle': 'Static multi-page site shell. Plain HTML, CSS, and vanilla JavaScript — no frameworks, no bundlers, no analytics tracker.',
    'home.purpose': 'Purpose',
    'home.purpose-text': 'This is a clean, self-contained local site with multiple pages, tabs, an editor/scratchpad, and sample interactive test elements. It is intended as a wiring surface for analytics/metrics logic you can add later.',
    'home.no-tracker': 'No tracker or metrics collection code is included by design. Add your own instrumentation to the event log or button handlers when ready.',
    'home.ready': 'Ready for wiring:',
    'home.ready-text': 'Use the buttons, links, forms, tabs, editor, and script loader across the pages to fire placeholder events into the output box below.',
    'home.navigate': 'Navigate the site',
    'home.navigate-text': 'Each section below opens a dedicated page. The top navigation shows which page is active, and every page shares the same test surface patterns.',
    'home.interactive-tests.title': 'Interactive Tests',
    'home.interactive-tests.text': 'Button variants, links, a toggle button, and burst test triggers that log placeholder events.',
    'home.tabs.title': 'Navigation & Tabs',
    'home.tabs.text': 'Working ARIA tabs, collapsible accordion panels, and a modal/drawer dialog.',
    'home.forms.title': 'Forms & Actions',
    'home.forms.text': 'Text inputs, selects, checkboxes, submit/reset handlers with sample feedback.',
    'home.script-loader.title': 'Script Loader',
    'home.script-loader.text': 'Dynamically load, reload, and unload an external <code>&lt;script&gt;</code> by URL.',
    'home.editor.title': 'Editor & Scratchpad',
    'home.editor.text': 'Lightweight notes/JSON/Markdown scratchpad with draft save, line/char count, format, presets, copy, and clear.',
    'home.page-2.title': 'Page 2 — Component Playground',
    'home.page-2.text': 'Buttons, badges, counter, and accordion panels for testing layout and interaction.',
    'home.page-3.title': 'Page 3 — Content & Typography',
    'home.page-3.text': 'Headings, paragraphs, lists, blockquotes, and long-form text layout.',
    'home.activity': 'Activity output (placeholder test actions)',
    'home.activity-empty': 'No events yet. Interact with any page to see placeholder actions appear here.',

    // Interactive tests
    'tests.heading': 'Interactive Tests',
    'tests.subtitle': 'Button variants, links, a toggle button, and burst test triggers. All actions write placeholder entries to the event log.',
    'tests.buttons': 'Buttons',
    'tests.buttons-text': 'Sample buttons of various styles. Primary/secondary act as normal triggers; the toggle persists state; the danger button confirms before firing.',
    'tests.btn-primary': 'Primary button',
    'tests.btn-secondary': 'Secondary button',
    'tests.btn-ghost': 'Ghost button',
    'tests.btn-outline': 'Outline button',
    'tests.btn-danger': 'Danger button',
    'tests.btn-toggle-off': 'Toggle: off',
    'tests.btn-toggle-on': 'Toggle: on',
    'tests.tip-toggle': 'Tip: click the toggle to switch its state — it logs a toggle event each time.',
    'tests.links': 'Links',
    'tests.links-text': 'Internal, external test, and anchor/route-style links. External links open in a new tab.',
    'tests.link-home': 'Home / Overview',
    'tests.link-home-desc': 'Return to the overview page (internal link)',
    'tests.link-top': 'Page top (anchor)',
    'tests.link-top-desc': 'Anchor-style link to the top of this page',
    'tests.link-external': 'example.com',
    'tests.link-external-desc': 'External test link (opens in new tab)',
    'tests.burst': 'Burst / test triggers',
    'tests.burst-text': 'Rapid-fire triggers to simulate a burst of test activity in the event log.',
    'tests.btn-burst-single': 'Fire single test event',
    'tests.btn-burst': 'Fire burst (5 events)',
    'tests.btn-custom': 'Log custom marker',
    'tests.hint-burst': 'Burst of 5 events logged.',
    'tests.hint-custom': 'Custom test marker logged manually.',
    'tests.activity': 'Activity output',
    'tests.activity-empty': 'No events yet. Click any trigger above to see placeholder actions here.',

    // Tabs & navigation
    'tabs.heading': 'Navigation & Tabs',
    'tabs.subtitle': 'Accessible tab switching with keyboard navigation, collapsible accordion panels, and a modal/drawer dialog.',
    'tabs.widget': 'Tab widget',
    'tabs.widget-text': 'Click or use the arrow keys to move between tabs. Panel content is toggled with <code>aria-selected</code> and <code>hidden</code>.',
    'tabs.tab-overview': 'Overview',
    'tabs.tab-details': 'Details',
    'tabs.tab-settings': 'Settings',
    'tabs.panel-overview': 'Overview panel. This tab is active by default. Each tab button announces its state to assistive technology.',
    'tabs.panel-details': 'Details panel. Contains supporting information for the selected item.',
    'tabs.panel-settings': 'Settings panel. Configuration options would go here in a real implementation.',
    'tabs.accordion': 'Accordion panels',
    'tabs.accordion-text': 'Collapsible sections. Press <kbd>Enter</kbd> or <kbd>Space</kbd> on a header, or click it, to toggle.',
    'tabs.acc-1': 'Getting started',
    'tabs.acc-1-text': 'Begin by opening any page in the navigation. All interactions are logged as placeholder events.',
    'tabs.acc-2': 'How tabs work',
    'tabs.acc-2-text': 'The tab widget uses ARIA <code>tablist</code>/<code>tab</code>/<code>tabpanel</code> roles with roving tabindex and arrow-key navigation.',
    'tabs.acc-3': 'Staying framework-free',
    'tabs.acc-3-text': 'This site is plain HTML5, modern CSS with custom properties, and vanilla ES modules. No build step required.',
    'tabs.modal': 'Modal / drawer dialog',
    'tabs.modal-text': 'Open a dialog to capture focus and dim the page. Press <kbd>Escape</kbd>, click the backdrop, or use the close button to dismiss.',
    'tabs.btn-modal': 'Open modal dialog',
    'tabs.modal-title': 'Sample dialog',
    'tabs.modal-body-1': 'This is a modal/drawer dialog implemented with plain JavaScript. Focus is trapped to the open dialog (keyboard users can Tab within it), and pressing <kbd>Escape</kbd> closes it.',
    'tabs.modal-body-2': 'No framework, no bundler, no tracker — just vanilla JS and ARIA.',
    'tabs.btn-cancel': 'Cancel',
    'tabs.btn-confirm': 'Confirm action',
    'tabs.activity': 'Activity output',
    'tabs.activity-empty': 'No events yet. Interact with the tabs, accordion, or modal above.',

    // Forms & actions
    'forms.heading': 'Forms & Actions',
    'forms.subtitle': 'Text inputs, selects, checkboxes, submit/reset handlers with basic sample feedback.',
    'forms.sample-form': 'Sample form',
    'forms.name': 'Name',
    'forms.name-required': '(required)',
    'forms.name-placeholder': 'Enter your name',
    'forms.email': 'Email',
    'forms.email-placeholder': 'you@example.com',
    'forms.password': 'Password',
    'forms.number': 'Number',
    'forms.range': 'Range slider',
    'forms.color': 'Color',
    'forms.date': 'Date',
    'forms.category': 'Category',
    'forms.category-placeholder': 'Select an option',
    'forms.category-web': 'Web',
    'forms.category-mobile': 'Mobile',
    'forms.category-api': 'API',
    'forms.category-other': 'Other',
    'forms.terms': 'I agree to the sample terms',
    'forms.message': 'Message',
    'forms.message-placeholder': 'Optional message',
    'forms.message-note': 'This field is optional.',
    'forms.submit': 'Submit',
    'forms.reset': 'Reset',
    'forms.valid-required': 'Please fill in the required fields.',
    'forms.submitted': 'Form submitted successfully. Received:',
    'forms.status-banners': 'Status banners',
    'forms.status-banners-text': 'Sample feedback banners you can wire to form or action results.',
    'forms.banner-success': 'Success: sample action completed successfully.',
    'forms.banner-warning': 'Warning: this is a sample warning message.',
    'forms.banner-danger': 'Error: sample error message (no real failure occurred).',
    'forms.activity': 'Activity output',
    'forms.activity-empty': 'No events yet. Submit or reset the form to see placeholder actions here.',

    // Script loader
    'loader.heading': 'Dynamic Script Loader',
    'loader.subtitle': 'Inject, reload, or remove an external <code>&lt;script&gt;</code> at runtime. Useful for pointing the page at a local dev tracker or CDN during testing.',
    'loader.label-url': 'Script URL',
    'loader.url-placeholder': 'https://example.com/tracker.js',
    'loader.url-note': 'Enter an absolute URL (include http:// or https://), e.g. a local dev server or CDN.',
    'loader.label-options': 'Script options',
    'loader.opt-module': 'type="module"',
    'loader.opt-async': 'async',
    'loader.opt-defer': 'defer',
    'loader.opt-cachebust': 'Cache-bust (?t=timestamp)',
    'loader.label-data-attr': 'Optional data-* attribute',
    'loader.data-attr-placeholder': 'data-test-id',
    'loader.data-val-placeholder': 'value',
    'loader.data-note': 'Added to the injected <code>&lt;script&gt;</code> when both fields are filled.',
    'loader.label-snippet': 'Optional init snippet (runs after load)',
    'loader.snippet-placeholder': 'window.myTracker && window.myTracker.init()',
    'loader.snippet-note': 'Runs in the page context once the script loads. Eval\'d — only paste snippets you trust.',
    'loader.btn-load': 'Load Script',
    'loader.btn-reload': 'Reload / Replace',
    'loader.btn-unload': 'Unload / Remove',
    'loader.status-idle': 'Idle',
    'loader.status-loading': 'Loading: {url}',
    'loader.status-loaded': 'Loaded: {url}',
    'loader.status-failed': 'Failed to load: {url}',
    'loader.status-unloaded': 'Script unloaded.',
    'loader.status-invalid-url': 'Enter a valid absolute script URL (http:// or https://).',
    'loader.log-empty-url': 'Load attempted with empty or invalid URL.',
    'loader.log-injecting': 'Injecting script: {url}',
    'loader.log-loaded': 'Script loaded successfully: {url}',
    'loader.log-failed': 'Script failed to load: {url}',
    'loader.log-removed': 'Removed injected script: {url}',
    'loader.log-unloaded': 'Script unloaded by user.',
    'loader.log-snippet': 'Ran init snippet.',
    'loader.log-snippet-error': 'Init snippet error: {error}',
    'loader.log-cleared': 'Log cleared.',
    'loader.status': 'Status',
    'loader.log-title': 'Loader log',
    'loader.note': 'Browser note:',
    'loader.note-text': 'For cross-origin scripts, the <code>error</code> event may not expose detailed network or CORS reasons. When a load fails, check DevTools &rarr; Network and Console for full diagnostics.',
    'loader.log-clear': 'Clear',
    'loader.log-empty': 'No loader events yet.',

    // Editor & scratchpad
    'editor.heading': 'Editor & Scratchpad',
    'editor.subtitle': 'Lightweight notes / JSON / Markdown scratchpad with draft save, line/character count, format, presets, copy, and clear.',
    'editor.label-content': 'Editor content',
    'editor.placeholder': 'Type notes, JSON, or Markdown here…',
    'editor.toolbar-format': 'Format / beautify',
    'editor.toolbar-copy': 'Copy',
    'editor.toolbar-clear': 'Clear',
    'editor.toolbar-presets': 'Presets',
    'editor.preset-json-valid': 'JSON: valid',
    'editor.preset-json-invalid': 'JSON: invalid',
    'editor.preset-markdown': 'Markdown sample',
    'editor.preset-plain': 'Plain text',
    'editor.lines': 'Lines',
    'editor.chars': 'Characters',
    'editor.draft-saved': 'Draft saved.',
    'editor.draft-restored': 'Draft restored from localStorage.',
    'editor.draft-cleared': 'Draft cleared.',
    'editor.copied': 'Copied to clipboard.',
    'editor.copy-failed': 'Copy failed.',
    'editor.activity': 'Activity output',
    'editor.activity-empty': 'No events yet. Use the editor above to see placeholder actions.',

    // Page 2 — Component Playground
    'page2.heading': 'Component Playground',
    'page2.subtitle': 'A hands-on showcase of buttons, badges, counter, form controls, and accordion panels. Use these to verify layout, responsiveness, and interaction across viewports.',
    'page2.buttons': 'Buttons',
    'page2.buttons-text': 'Try each button variant. Toggle state persists between clicks.',
    'page2.badges': 'Badges',
    'page2.badges-text': 'Small status labels for quick visual cues.',
    'page2.counter': 'Counter / Stepper',
    'page2.counter-text': 'Increment, decrement, or reset the counter. Bounds are 0 to 100.',
    'page2.accordion': 'Accordion Panels',
    'page2.accordion-text': 'Collapsible sections. Press <kbd>Enter</kbd> or <kbd>Space</kbd> on a header, or click it, to toggle.',
    'page2.acc-1': 'What is Yaxmetry?',
    'page2.acc-1-text': 'Yaxmetry is a static playground site for testing UI interactions before wiring in analytics and metrics logic.',
    'page2.acc-2': 'Tech stack',
    'page2.acc-2-text': 'Plain HTML5, CSS custom properties, and vanilla ES modules. No frameworks, no bundlers, no build step.',
    'page2.acc-3': 'Responsive?',
    'page2.acc-3-text': 'Yes. The layout adapts from 375px mobile up to wide desktop viewports.',
    'page2.navigate': 'Go elsewhere',
    'page2.navigate-text': 'Visit the other pages in the playground.',
    'page2.activity': 'Activity output',
    'page2.activity-empty': 'No events yet. Interact with the controls above.',

    // Page 3 — Content & Typography
    'page3.heading': 'Content & Typography',
    'page3.subtitle': 'A long-form content page for testing typography, headings, lists, blockquotes, and responsive text layout across viewports.',
    'page3.headings': 'Headings',
    'page3.h1': 'Heading 1',
    'page3.h2': 'Heading 2',
    'page3.h3': 'Heading 3',
    'page3.h4': 'Heading 4',
    'page3.headings-text': 'All heading levels scale via CSS custom properties and adapt to dark/light theme.',
    'page3.text': 'Paragraphs & Text',
    'page3.p1': 'Yaxmetry is a standalone static playground website built entirely with plain HTML5, modern CSS (CSS custom properties), and vanilla ES modules. There are no frameworks, no build bundlers, and no analytics tracker code included by design.',
    'page3.p2': 'Use this page to verify that body text, line length, and paragraph spacing remain readable from 375px mobile screens up to wide desktop monitors. The <code>max-width</code> constraint on <code>main</code> keeps line length comfortable for reading.',
    'page3.p3': 'Inline <code>code</code> snippets, <strong>bold text</strong>, <em>italic text</em>, and <a href="page-2.html">internal links</a> all render within the normal text flow.',
    'page3.lists': 'Lists',
    'page3.ul': 'Unordered list',
    'page3.ol': 'Ordered list',
    'page3.blockquote': 'Blockquote',
    'page3.quote': '“Keep it simple. Plain HTML, CSS, and vanilla JavaScript are enough for a solid playground shell — add complexity only when you need it.”',
    'page3.quote-author': '— Yaxmetry design principle',
    'page3.navigate': 'Go elsewhere',
    'page3.navigate-text': 'Return to the home page or visit the component playground.',
    'page3.activity': 'Activity output',
    'page3.activity-empty': 'No events yet. Navigate between pages to see placeholder actions.',

    // Badges
    'badge.info': 'Info',
    'badge.success': 'Success',
    'badge.warning': 'Warning',
    'badge.danger': 'Danger',
    'badge.neutral': 'Neutral',

    // Generic
    'generic.dismiss': 'Dismiss',
    'generic.close': 'Close',
    'generic.confirm': 'Confirm',
    'generic.cancel': 'Cancel',
    'generic.skip': 'Skip to main content',
    'generic.footer': 'Yaxmetry playground &middot; static HTML/CSS/JS only &middot; no analytics tracker',
    'i18n.locale-changed': 'Language changed to {locale}.',
  },

  de: {
    // Site
    'site.title': 'Yaxmetry',
    'site.tagline': 'Statische Test- und Spielwiese — HTML, CSS, Vanilla JS',
    'site.brand': 'Yaxmetry',

    // Navigation
    'nav.home': 'Startseite / Übersicht',
    'nav.interactive-tests': 'Interaktive Tests',
    'nav.tabs-navigation': 'Navigation & Tabs',
    'nav.forms-actions': 'Formulare & Aktionen',
    'nav.script-loader': 'Skript-Lader',
    'nav.editor': 'Editor & Scratchpad',
    'nav.page-2': 'Seite 2 — Komponenten-Spielwiese',
    'nav.page-3': 'Seite 3 — Inhalt & Typografie',

    // Theme / language toolbar
    'theme.light': 'Hell',
    'theme.dark': 'Dunkel',
    'theme.label': 'Design',
    'lang.label': 'Sprache',
    'lang.en': 'EN',
    'lang.de': 'DE',

    // Home page
    'home.heading': 'Yaxmetry',
    'home.subtitle': 'Statische Mehrseiten-Seite. Reines HTML, CSS und Vanilla JavaScript — keine Frameworks, keine Build-Tools, kein Analysen-Tracker.',
    'home.purpose': 'Zweck',
    'home.purpose-text': 'Dies ist eine saubere, eigenständige lokale Seite mit mehreren Seiten, Tabs, einem Editor/Scratchpad und Beispiel-Interaktionselementen. Sie dient als Oberfläche für später hinzuzufügende Analysen/Metriken.',
    'home.no-tracker': 'Kein Tracker oder Metriken-Sammlungs-Code ist standardmäßig enthalten. Fügen Sie Ihre eigene Instrumentierung zum Event-Log oder zu Button-Handlern hinzu, wenn Sie bereit sind.',
    'home.ready': 'Bereit für die Einbindung:',
    'home.ready-text': 'Nutzen Sie Buttons, Links, Formulare, Tabs, Editor und Skript-Lader auf den Seiten, um Platzhalter-Events in das Ausgabefeld unten zu schreiben.',
    'home.navigate': 'Auf der Seite navigieren',
    'home.navigate-text': 'Jeder Bereich unten öffnet eine eigene Seite. Die obere Navigation zeigt die aktive Seite an, und jede Seite teilt dieselben Test-Elemente.',
    'home.interactive-tests.title': 'Interaktive Tests',
    'home.interactive-tests.text': 'Button-Varianten, Links, ein Umschalt-Button und Burst-Test-Trigger, die Platzhalter-Events protokollieren.',
    'home.tabs.title': 'Navigation & Tabs',
    'home.tabs.text': 'Funktionierende ARIA-Tabs, zusammenklappbare Akkordeon-Panels und ein Modal/Drawer-Dialog.',
    'home.forms.title': 'Formulare & Aktionen',
    'home.forms.text': 'Texteingaben, Auswahlfelder, Checkboxen, Absenden/Zurücksetzen-Handler mit Beispiel-Feedback.',
    'home.script-loader.title': 'Skript-Lader',
    'home.script-loader.text': 'Ein externes <code>&lt;script&gt;</code> dynamisch nach URL laden, neu laden und entfernen.',
    'home.editor.title': 'Editor & Scratchpad',
    'home.editor.text': 'Leichter Notizen/JSON/Markdown-Scratchpad mit Entwurfsspeicherung, Zeilen-/Zeichenzähler, Formatieren, Voreinstellungen, Kopieren und Leeren.',
    'home.page-2.title': 'Seite 2 — Komponenten-Spielwiese',
    'home.page-2.text': 'Buttons, Badges, Zähler und Akkordeon-Panels zum Testen von Layout und Interaktion.',
    'home.page-3.title': 'Seite 3 — Inhalt & Typografie',
    'home.page-3.text': 'Überschriften, Absätze, Listen, Blockzitate und langfließender Text-Layout.',
    'home.activity': 'Ausgabe (Platzhalter-Testaktionen)',
    'home.activity-empty': 'Noch keine Events. Interagieren Sie mit einer Seite, um Platzhalter-Aktionen zu sehen.',

    // Interactive tests
    'tests.heading': 'Interaktive Tests',
    'tests.subtitle': 'Button-Varianten, Links, ein Umschalt-Button und Burst-Test-Trigger. Alle Aktionen schreiben Platzhalter-Einträge ins Event-Log.',
    'tests.buttons': 'Buttons',
    'tests.buttons-text': 'Beispiel-Buttons in verschiedenen Stilen. Primär/sekundär wirken als normale Trigger; der Umschalt-Button speichert den Zustand; der Gefahren-Button bestätigt vor dem Auslösen.',
    'tests.btn-primary': 'Primärer Button',
    'tests.btn-secondary': 'Sekundärer Button',
    'tests.btn-ghost': 'Geister-Button',
    'tests.btn-outline': 'Umrandeter Button',
    'tests.btn-danger': 'Gefahren-Button',
    'tests.btn-toggle-off': 'Umschalt: aus',
    'tests.btn-toggle-on': 'Umschalt: an',
    'tests.tip-toggle': 'Tipp: Klicken Sie den Umschalt-Button, um den Zustand zu wechseln — er protokolliert ein Umschalt-Event.',
    'tests.links': 'Links',
    'tests.links-text': 'Interne, externe Test- und Anker/Route-artige Links. Externe Links öffnen sich in einem neuen Tab.',
    'tests.link-home': 'Startseite / Übersicht',
    'tests.link-home-desc': 'Zurück zur Übersichtsseite (interner Link)',
    'tests.link-top': 'Anfang der Seite (Anker)',
    'tests.link-top-desc': 'Anker-artiger Link zum Anfang dieser Seite',
    'tests.link-external': 'example.com',
    'tests.link-external-desc': 'Externer Test-Link (öffnet sich in neuem Tab)',
    'tests.burst': 'Burst / Test-Trigger',
    'tests.burst-text': 'Schnelle Trigger zum Simulieren von Burst-Test-Aktivität im Event-Log.',
    'tests.btn-burst-single': 'Einzelnes Test-Event auslösen',
    'tests.btn-burst': 'Burst auslösen (5 Events)',
    'tests.btn-custom': 'Benutzerdefinierten Marker protokollieren',
    'tests.hint-burst': 'Burst von 5 Events protokolliert.',
    'tests.hint-custom': 'Benutzerdefinierter Marker manuell protokolliert.',
    'tests.activity': 'Ausgabe',
    'tests.activity-empty': 'Noch keine Events. Klicken Sie einen Trigger oben, um Platzhalter-Aktionen zu sehen.',

    // Tabs & navigation
    'tabs.heading': 'Navigation & Tabs',
    'tabs.subtitle': 'Barrierefreier Tab-Wechsel mit Tastaturnavigation, zusammenklappbare Akkordeon-Panels und ein Modal/Drawer-Dialog.',
    'tabs.widget': 'Tab-Widget',
    'tabs.widget-text': 'Klicken oder nutzen Sie die Pfeiltasten, um zwischen Tabs zu wechseln. Panel-Inhalt wird mit <code>aria-selected</code> und <code>hidden</code> umgeschaltet.',
    'tabs.tab-overview': 'Übersicht',
    'tabs.tab-details': 'Details',
    'tabs.tab-settings': 'Einstellungen',
    'tabs.panel-overview': 'Übersichts-Panel. Dieser Tab ist standardmäßig aktiv. Jeder Tab-Button gibt seinen Zustand an assistive Technologien weiter.',
    'tabs.panel-details': 'Details-Panel. Enthält unterstützende Informationen für das ausgewählte Element.',
    'tabs.panel-settings': 'Einstellungs-Panel. Konfigurationsoptionen würden hier in einer echten Implementierung stehen.',
    'tabs.accordion': 'Akkordeon-Panels',
    'tabs.accordion-text': 'Zusammenklappbare Abschnitte. Drücken Sie <kbd>Enter</kbd> oder <kbd>Leertaste</kbd> auf einer Kopfzeile, oder klicken Sie sie, um umzuschalten.',
    'tabs.acc-1': 'Erste Schritte',
    'tabs.acc-1-text': 'Öffnen Sie zunächst eine Seite in der Navigation. Alle Interaktionen werden als Platzhalter-Events protokolliert.',
    'tabs.acc-2': 'Wie Tabs funktionieren',
    'tabs.acc-2-text': 'Das Tab-Widget verwendet ARIA <code>tablist</code>/<code>tab</code>/<code>tabpanel</code> Rollen mit rotierendem tabindex und Pfeiltastennavigation.',
    'tabs.acc-3': 'Framework-frei bleiben',
    'tabs.acc-3-text': 'Diese Seite ist reines HTML5, modernes CSS mit Custom Properties und Vanilla ES-Module. Kein Build-Schritt erforderlich.',
    'tabs.modal': 'Modal / Drawer-Dialog',
    'tabs.modal-text': 'Öffnen Sie einen Dialog, der den Fokus erfasst und die Seite abdunkelt. Drücken Sie <kbd>Escape</kbd>, klicken Sie den Hintergrund oder nutzen Sie die Schließen-Schaltfläche.',
    'tabs.btn-modal': 'Modal-Dialog öffnen',
    'tabs.modal-title': 'Beispiel-Dialog',
    'tabs.modal-body-1': 'Dies ist ein Modal/Drawer-Dialog, implementiert mit einfachem JavaScript. Der Fokus ist auf den offenen Dialog gefangen (Tastaturnutzer können mit Tab darin navigieren), und <kbd>Escape</kbd> schließt ihn.',
    'tabs.modal-body-2': 'Kein Framework, kein Build-Tool, kein Tracker — nur Vanilla JS und ARIA.',
    'tabs.btn-cancel': 'Abbrechen',
    'tabs.btn-confirm': 'Bestätigen',
    'tabs.activity': 'Ausgabe',
    'tabs.activity-empty': 'Noch keine Events. Interagieren Sie mit den Tabs, dem Akkordeon oder dem Modal.',

    // Forms & actions
    'forms.heading': 'Formulare & Aktionen',
    'forms.subtitle': 'Texteingaben, Auswahlfelder, Checkboxen, Absenden/Zurücksetzen-Handler mit einfachem Beispiel-Feedback.',
    'forms.sample-form': 'Beispiel-Formular',
    'forms.name': 'Name',
    'forms.name-required': '(erforderlich)',
    'forms.name-placeholder': 'Geben Sie Ihren Namen ein',
    'forms.email': 'E-Mail',
    'forms.email-placeholder': 'deine@mail.de',
    'forms.password': 'Passwort',
    'forms.number': 'Zahl',
    'forms.range': 'Regler',
    'forms.color': 'Farbe',
    'forms.date': 'Datum',
    'forms.category': 'Kategorie',
    'forms.category-placeholder': 'Option auswählen',
    'forms.category-web': 'Web',
    'forms.category-mobile': 'Mobile',
    'forms.category-api': 'API',
    'forms.category-other': 'Sonstige',
    'forms.terms': 'Ich stimme den Beispielbedingungen zu',
    'forms.message': 'Nachricht',
    'forms.message-placeholder': 'Optionale Nachricht',
    'forms.message-note': 'Dieses Feld ist optional.',
    'forms.submit': 'Absenden',
    'forms.reset': 'Zurücksetzen',
    'forms.valid-required': 'Bitte füllen Sie die erforderlichen Felder aus.',
    'forms.submitted': 'Formular erfolgreich abgesendet. Erhalten:',
    'forms.status-banners': 'Status-Banner',
    'forms.status-banners-text': 'Beispiel-Feedback-Banner, die Sie an Formular- oder Aktionsergebnisse binden können.',
    'forms.banner-success': 'Erfolg: Beispiel-Aktion erfolgreich abgeschlossen.',
    'forms.banner-warning': 'Warnung: dies ist eine Beispiel-Warnmeldung.',
    'forms.banner-danger': 'Fehler: Beispiel-Fehlermeldung (kein echter Fehler aufgetreten).',
    'forms.activity': 'Ausgabe',
    'forms.activity-empty': 'Noch keine Events. Absenden oder Zurücksetzen des Formulars, um Platzhalter-Aktionen zu sehen.',

    // Script loader
    'loader.heading': 'Dynamischer Skript-Lader',
    'loader.subtitle': 'Ein externes <code>&lt;script&gt;</code> zur Laufzeit injizieren, neu laden oder entfernen. Nützlich, um die Seite auf einen lokalen Entwicklungsserver oder ein CDN zu zeigen.',
    'loader.label-url': 'Skript-URL',
    'loader.url-placeholder': 'https://example.com/tracker.js',
    'loader.url-note': 'Geben Sie eine absolute URL an (mit http:// oder https://), z. B. einen lokalen Entwicklungsserver oder ein CDN.',
    'loader.label-options': 'Skript-Optionen',
    'loader.opt-module': 'type="module"',
    'loader.opt-async': 'async',
    'loader.opt-defer': 'defer',
    'loader.opt-cachebust': 'Cache-Busting (?t=Zeitstempel)',
    'loader.label-data-attr': 'Optionales data-* Attribut',
    'loader.data-attr-placeholder': 'data-test-id',
    'loader.data-val-placeholder': 'Wert',
    'loader.data-note': 'Wird zum injizierten <code>&lt;script&gt;</code> hinzugefügt, wenn beide Felder ausgefüllt sind.',
    'loader.label-snippet': 'Optionales Init-Snippet (lädt nach dem Skript)',
    'loader.snippet-placeholder': 'window.myTracker && window.myTracker.init()',
    'loader.snippet-note': 'Wird im Seitenkontext ausgeführt, nachdem das Skript geladen wurde. Eval\'d — fügen Sie nur Snippets ein, denen Sie vertrauen.',
    'loader.btn-load': 'Skript laden',
    'loader.btn-reload': 'Neu laden / Ersetzen',
    'loader.btn-unload': 'Entladen / Entfernen',
    'loader.status-idle': 'Leerlauf',
    'loader.status-loading': 'Lädt: {url}',
    'loader.status-loaded': 'Geladen: {url}',
    'loader.status-failed': 'Laden fehlgeschlagen: {url}',
    'loader.status-unloaded': 'Skript entladen.',
    'loader.status-invalid-url': 'Geben Sie eine gültige absolute Skript-URL ein (http:// oder https://).',
    'loader.log-empty-url': 'Laden mit leerer oder ungültiger URL versucht.',
    'loader.log-injecting': 'Skript wird injiziert: {url}',
    'loader.log-loaded': 'Skript erfolgreich geladen: {url}',
    'loader.log-failed': 'Skript konnte nicht geladen werden: {url}',
    'loader.log-removed': 'Entferntes injiziertes Skript: {url}',
    'loader.log-unloaded': 'Skript durch Benutzer entladen.',
    'loader.log-snippet': 'Init-Snippet ausgeführt.',
    'loader.log-snippet-error': 'Init-Snippet-Fehler: {error}',
    'loader.log-cleared': 'Log geleert.',
    'loader.status': 'Status',
    'loader.log-title': 'Loader-Log',
    'loader.note': 'Hinweis zum Browser:',
    'loader.note-text': 'Bei cross-origin Skripten zeigt das <code>error</code>-Event möglicherweise keine detaillierten Netzwerk- oder CORS-Gründe an. Wenn ein Laden fehlschlägt, prüfen Sie DevTools &rarr; Netzwerk und Konsole für vollständige Diagnosen.',
    'loader.log-clear': 'Leeren',
    'loader.log-empty': 'Noch keine Loader-Events.',

    // Editor & scratchpad
    'editor.heading': 'Editor & Scratchpad',
    'editor.subtitle': 'Leichter Notizen / JSON / Markdown Scratchpad mit Entwurfsspeicherung, Zeilen-/Zeichenzähler, Formatieren, Voreinstellungen, Kopieren und Leeren.',
    'editor.label-content': 'Editor-Inhalt',
    'editor.placeholder': 'Notizen, JSON oder Markdown hier eingeben…',
    'editor.toolbar-format': 'Formatieren / verschönern',
    'editor.toolbar-copy': 'Kopieren',
    'editor.toolbar-clear': 'Leeren',
    'editor.toolbar-presets': 'Voreinstellungen',
    'editor.preset-json-valid': 'JSON: gültig',
    'editor.preset-json-invalid': 'JSON: ungültig',
    'editor.preset-markdown': 'Markdown-Beispiel',
    'editor.preset-plain': 'Reiner Text',
    'editor.lines': 'Zeilen',
    'editor.chars': 'Zeichen',
    'editor.draft-saved': 'Entwurf gespeichert.',
    'editor.draft-restored': 'Entwurf aus localStorage wiederhergestellt.',
    'editor.draft-cleared': 'Entwurf gelöscht.',
    'editor.copied': 'In die Zwischenablage kopiert.',
    'editor.copy-failed': 'Kopieren fehlgeschlagen.',
    'editor.activity': 'Ausgabe',
    'editor.activity-empty': 'Noch keine Events. Nutzen Sie den Editor oben, um Platzhalter-Aktionen zu sehen.',

    // Page 2 — Component Playground
    'page2.heading': 'Komponenten-Spielwiese',
    'page2.subtitle': 'Eine praktische Vorschau von Buttons, Badges, Zähler, Formularsteuerelementen und Akkordeon-Panels. Nutzen Sie diese, um Layout, Responsivität und Interaktion über verschiedene Viewports hinweg zu prüfen.',
    'page2.buttons': 'Buttons',
    'page2.buttons-text': 'Probieren Sie jede Button-Variante aus. Der Umschalt-Zustand bleibt zwischen Klicks bestehen.',
    'page2.badges': 'Badges',
    'page2.badges-text': 'Kleine Status-Labels für schnelle visuelle Hinweise.',
    'page2.counter': 'Zähler / Stepper',
    'page2.counter-text': 'Inkrementieren, dekrementieren oder zurücksetzen. Grenzen sind 0 bis 100.',
    'page2.accordion': 'Akkordeon-Panels',
    'page2.accordion-text': 'Zusammenklappbare Abschnitte. Drücken Sie <kbd>Enter</kbd> oder <kbd>Leertaste</kbd> auf einer Kopfzeile, oder klicken Sie sie, um umzuschalten.',
    'page2.acc-1': 'Was ist Yaxmetry?',
    'page2.acc-1-text': 'Yaxmetry ist eine statische Spielwiese zum Testen von UI-Interaktionen, bevor Analysen- und Metriken-Logik eingebunden wird.',
    'page2.acc-2': 'Technologie-Stack',
    'page2.acc-2-text': 'Reines HTML5, CSS Custom Properties und Vanilla ES-Module. Keine Frameworks, keine Bundler, kein Build-Schritt.',
    'page2.acc-3': 'Responsiv?',
    'page2.acc-3-text': 'Ja. Das Layout passt sich von 375px Mobile bis zu breiten Desktop-Viewports an.',
    'page2.navigate': 'Woanders hin',
    'page2.navigate-text': 'Besuchen Sie die anderen Seiten des Spielplatzes.',
    'page2.activity': 'Ausgabe',
    'page2.activity-empty': 'Noch keine Events. Interagieren Sie mit den Steuerelementen oben.',

    // Page 3 — Content & Typography
    'page3.heading': 'Inhalt & Typografie',
    'page3.subtitle': 'Eine langformige Inhaltsseite zum Testen von Typografie, Überschriften, Listen, Blockzitaten und responsivem Text-Layout über Viewports hinweg.',
    'page3.headings': 'Überschriften',
    'page3.h1': 'Überschrift 1',
    'page3.h2': 'Überschrift 2',
    'page3.h3': 'Überschrift 3',
    'page3.h4': 'Überschrift 4',
    'page3.headings-text': 'Alle Überschriften-Ebenen skalieren via CSS Custom Properties und passen sich dem Dunkel/Hell-Theme an.',
    'page3.text': 'Absätze & Text',
    'page3.p1': 'Yaxmetry ist eine eigenständige statische Spielwiese, die vollständig mit einfachem HTML5, modernem CSS (Custom Properties) und Vanilla ES-Modulen gebaut wurde. Es sind keine Frameworks, keine Build-Bundler und kein Analysen-Tracker-Code standardmäßig enthalten.',
    'page3.p2': 'Nutzen Sie diese Seite, um zu überprüfen, dass Fließtext, Zeilenlänge und Absatzabstände von 375px Mobile-Bildschirmen bis zu breiten Desktop-Monitoren lesbar bleiben. Die <code>max-width</code>-Beschränkung auf <code>main</code> hält die Zeilenlänge komfortabel zum Lesen.',
    'page3.p3': 'Inline <code>Code</code>-Snippets, <strong>fetter Text</strong>, <em>kursiver Text</em> und <a href="page-2.html">interne Links</a> werden alle im normalen Textfluss gerendert.',
    'page3.lists': 'Listen',
    'page3.ul': 'Unsortierte Liste',
    'page3.ol': 'Sortierte Liste',
    'page3.blockquote': 'Blockzitat',
    'page3.quote': '“Halten Sie es einfach. Einfaches HTML, CSS und Vanilla JavaScript reichen für eine solide Spielwiese — fügen Sie Komplexität nur hinzu, wenn Sie sie brauchen.”',
    'page3.quote-author': '— Yaxmetry-Designprinzip',
    'page3.navigate': 'Woanders hin',
    'page3.navigate-text': 'Kehren Sie zur Startseite zurück oder besuchen Sie die Komponenten-Spielwiese.',
    'page3.activity': 'Ausgabe',
    'page3.activity-empty': 'Noch keine Events. Navigieren Sie zwischen den Seiten, um Platzhalter-Aktionen zu sehen.',

    // Badges
    'badge.info': 'Info',
    'badge.success': 'Erfolg',
    'badge.warning': 'Warnung',
    'badge.danger': 'Gefahr',
    'badge.neutral': 'Neutral',

    // Generic
    'generic.dismiss': 'Verwerfen',
    'generic.close': 'Schließen',
    'generic.confirm': 'Bestätigen',
    'generic.cancel': 'Abbrechen',
    'generic.skip': 'Zum Hauptinhalt springen',
    'generic.footer': 'Yaxmetry Spielwiese &middot; reines HTML/CSS/JS &middot; kein Analysen-Tracker',
    'i18n.locale-changed': 'Sprache geändert auf {locale}.',
  },
};

let currentLocale = DEFAULT_LOCALE;

export function getLocale() {
  return currentLocale;
}

export function t(key, params = {}) {
  const dict = DICTIONARY[currentLocale] || DICTIONARY[DEFAULT_LOCALE];
  let text = dict[key] || DICTIONARY[DEFAULT_LOCALE][key] || key;

  // Simple {placeholder} replacement
  Object.keys(params).forEach((param) => {
    text = text.replace(new RegExp(`{${param}}`, 'g'), params[param]);
  });

  return text;
}

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    el.placeholder = t(key);
  });

  document.querySelectorAll('[data-i18n-title]').forEach((el) => {
    const key = el.getAttribute('data-i18n-title');
    el.title = t(key);
  });

  // Update dir for RTL safety (both LTR here, but keep correct)
  document.documentElement.lang = currentLocale;
}

export function setLocale(locale) {
  if (!DICTIONARY[locale]) return;
  currentLocale = locale;
  try {
    localStorage.setItem(LOCALE_KEY, locale);
  } catch (e) {
    // localStorage may be disabled; ignore
  }
  applyTranslations();
  announce(t('i18n.locale-changed', { locale: currentLocale.toUpperCase() }));
}

export function initI18n() {
  let saved = null;
  try {
    saved = localStorage.getItem(LOCALE_KEY);
  } catch (e) {
    saved = null;
  }

  if (saved && DICTIONARY[saved]) {
    currentLocale = saved;
  } else if (navigator.language && navigator.language.startsWith('de')) {
    currentLocale = 'de';
  }

  applyTranslations();

  // Wire up language switcher buttons if present
  document.querySelectorAll('[data-lang-switch]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-lang-switch');
      setLocale(target);
      // Update active styling
      document.querySelectorAll('[data-lang-switch]').forEach((b) => {
        b.classList.toggle('toolbar-btn--active', b.getAttribute('data-lang-switch') === target);
      });
    });
  });

  // Set initial active styling
  document.querySelectorAll('[data-lang-switch]').forEach((b) => {
    b.classList.toggle('toolbar-btn--active', b.getAttribute('data-lang-switch') === currentLocale);
  });
}

/* Minimal announcer helper shared with nav */
export function announce(message) {
  const region = document.getElementById('aria-announcer');
  if (!region) return;
  region.textContent = '';
  requestAnimationFrame(() => {
    region.textContent = message;
  });
}
