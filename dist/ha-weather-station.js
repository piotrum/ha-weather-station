const CARD_TAG = "pogoda-stacja-info";

const esc = (v) =>
  String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const SNIPPET = `lovelace:
  dashboards:
    pogoda-stacja:
      mode: yaml
      filename: www/community/ha-weather-station/pogoda-dashboard.yaml
      title: Stacja pogodowa
      icon: mdi:weather-partly-cloudy
      show_in_sidebar: true

frontend:
  themes: !include_dir_merge_named www/community/ha-weather-station/themes

template: !include www/community/ha-weather-station/templates.yaml`;

const FILES = [
  "pogoda-dashboard.yaml",
  "templates.yaml",
  "themes/pogoda-panel.yaml",
];

class PogodaStacjaInfo extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._config = {};
  }

  setConfig(config) {
    this._config = config || {};
    this._render();
  }

  set hass(hass) {
    const first = !this._hass;
    this._hass = hass;
    if (first) this._render();
  }

  getCardSize() {
    return 8;
  }

  _render() {
    if (!this.shadowRoot) return;
    const title = esc(this._config.title || "Stacja pogodowa — panel 7″ (1024 × 600)");
    const files = FILES.map((f) => "<li><code>" + f + "</code></li>").join("");
    this.shadowRoot.innerHTML =
      "<style>" +
      ":host{display:block}" +
      "ha-card{padding:16px}" +
      "h2{margin:0 0 4px;font-size:1.1rem;font-weight:500}" +
      "p{margin:6px 0;color:var(--secondary-text-color);font-size:.9rem;line-height:1.45}" +
      "ul{margin:6px 0 10px;padding-left:18px;font-size:.9rem;line-height:1.6}" +
      "code{font-family:var(--code-font-family,monospace);font-size:.85em}" +
      "pre{margin:8px 0 0;padding:12px;overflow:auto;border-radius:8px;font-size:.78rem;line-height:1.5;" +
      "background:var(--secondary-background-color);color:var(--primary-text-color)}" +
      "</style>" +
      "<ha-card>" +
      "<h2>" + title + "</h2>" +
      "<p>Pliki panelu są w <code>/config/www/community/ha-weather-station/</code>:</p>" +
      "<ul>" + files + "</ul>" +
      "<p>Dopisz do <code>configuration.yaml</code>, sprawdź konfigurację i zrestartuj Home Assistanta:</p>" +
      "<pre>" + esc(SNIPPET) + "</pre>" +
      "<p>Potem podmień encje w dashboardzie (sekcja 4 README) i na panelu wybierz motyw " +
      "<code>pogoda-panel</code>. Zmierzone zajęcie wysokości: 536 z 560 px z nagłówkiem HA " +
      "i 536 z 598 px w kiosku.</p>" +
      "</ha-card>";
  }
}

if (typeof customElements !== "undefined" && !customElements.get(CARD_TAG)) {
  customElements.define(CARD_TAG, PogodaStacjaInfo);
  console.info("%c STACJA-POGODOWA %c karta custom:pogoda-stacja-info ",
    "background:#1d3a58;color:#dcecff;border-radius:4px 0 0 4px",
    "background:#182231;color:#8b9aad;border-radius:0 4px 4px 0");
}
