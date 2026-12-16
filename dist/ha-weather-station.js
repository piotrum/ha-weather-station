const CARD_TAG = "pogoda-stacja";
const EDITOR_TAG = "pogoda-stacja-editor";

const ICON = {
  sun: '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 3v1.6M12 19.4V21M3 12h1.6M19.4 12H21M5.6 5.6l1.2 1.2M17.2 17.2l1.2 1.2M18.4 5.6l-1.2 1.2M6.8 17.2l-1.2 1.2"/></svg>',
  partly: '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="15.6" cy="7.4" r="2.6"/><path d="M15.6 2.6v1M20.4 7.4h1M18.9 4.1l.7-.7"/><path d="M6.4 19h9.1a3.3 3.3 0 0 0 .3-6.6 4.8 4.8 0 0 0-9.1-1.2A3.2 3.2 0 0 0 6.4 19Z"/></svg>',
  cloud: '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M6.6 18.5h9.7a3.4 3.4 0 0 0 .3-6.8 4.9 4.9 0 0 0-9.3-1.2 3.3 3.3 0 0 0-.7 8Z"/></svg>',
  rain: '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M6.6 15.2h9.7a3.4 3.4 0 0 0 .3-6.8 4.9 4.9 0 0 0-9.3-1.2 3.3 3.3 0 0 0-.7 8Z"/><path d="M8.5 18.2l-.6 2M12.2 18.2l-.6 2M15.9 18.2l-.6 2"/></svg>',
  snow: '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M6.6 15.2h9.7a3.4 3.4 0 0 0 .3-6.8 4.9 4.9 0 0 0-9.3-1.2 3.3 3.3 0 0 0-.7 8Z"/><path d="M8.6 18.4v2M12.3 18.4v2M16 18.4v2"/></svg>',
  fog: '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 10h11M7 14h13M5 18h9"/><path d="M4 6h7"/></svg>',
  moon: '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M20 13.4A8.2 8.2 0 1 1 11.3 4a6.6 6.6 0 0 0 8.7 9.4Z"/></svg>',
};

const BIG = {
  sun: '<svg viewBox="0 0 24 24" width="2.2em" height="2.2em" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 3v1.6M12 19.4V21M3 12h1.6M19.4 12H21M5.6 5.6l1.2 1.2M17.2 17.2l1.2 1.2M18.4 5.6l-1.2 1.2M6.8 17.2l-1.2 1.2"/></svg>',
  partly: '<svg viewBox="0 0 24 24" width="2.2em" height="2.2em" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round"><circle cx="15.6" cy="7.4" r="2.6"/><path d="M15.6 2.6v1M20.4 7.4h1M18.9 4.1l.7-.7"/><path d="M6.4 19h9.1a3.3 3.3 0 0 0 .3-6.6 4.8 4.8 0 0 0-9.1-1.2A3.2 3.2 0 0 0 6.4 19Z"/></svg>',
  cloud: '<svg viewBox="0 0 24 24" width="2.2em" height="2.2em" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round"><path d="M6.6 18.5h9.7a3.4 3.4 0 0 0 .3-6.8 4.9 4.9 0 0 0-9.3-1.2 3.3 3.3 0 0 0-.7 8Z"/></svg>',
  rain: '<svg viewBox="0 0 24 24" width="2.2em" height="2.2em" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round"><path d="M6.6 15.2h9.7a3.4 3.4 0 0 0 .3-6.8 4.9 4.9 0 0 0-9.3-1.2 3.3 3.3 0 0 0-.7 8Z"/><path d="M8.5 18.2l-.6 2M12.2 18.2l-.6 2M15.9 18.2l-.6 2"/></svg>',
  snow: '<svg viewBox="0 0 24 24" width="2.2em" height="2.2em" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round"><path d="M6.6 15.2h9.7a3.4 3.4 0 0 0 .3-6.8 4.9 4.9 0 0 0-9.3-1.2 3.3 3.3 0 0 0-.7 8Z"/><path d="M8.6 18.4v2M12.3 18.4v2M16 18.4v2"/></svg>',
  fog: '<svg viewBox="0 0 24 24" width="2.2em" height="2.2em" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round"><path d="M4 10h11M7 14h13M5 18h9"/><path d="M4 6h7"/></svg>',
  moon: '<svg viewBox="0 0 24 24" width="2.2em" height="2.2em" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round"><path d="M20 13.4A8.2 8.2 0 1 1 11.3 4a6.6 6.6 0 0 0 8.7 9.4Z"/></svg>',
};

const CONDITION_ICON = {
  clear: "sun",
  sunny: "sun",
  "clear-night": "moon",
  partlycloudy: "partly",
  cloudy: "cloud",
  rainy: "rain",
  pouring: "rain",
  hail: "rain",
  lightning: "rain",
  "lightning-rainy": "rain",
  snowy: "snow",
  "snowy-rainy": "snow",
  fog: "fog",
  windy: "cloud",
  "windy-variant": "cloud",
  exceptional: "cloud",
};

const CONDITION_LABEL = {
  clear: "Bezchmurnie",
  sunny: "Słonecznie",
  "clear-night": "Bezchmurna noc",
  partlycloudy: "Częściowe zachmurzenie",
  cloudy: "Pochmurnie",
  rainy: "Deszcz",
  pouring: "Ulewa",
  hail: "Grad",
  lightning: "Burza",
  "lightning-rainy": "Burza z deszczem",
  snowy: "Śnieg",
  "snowy-rainy": "Deszcz ze śniegiem",
  fog: "Mgła",
  windy: "Wietrznie",
  "windy-variant": "Silny wiatr",
  exceptional: "Warunki wyjątkowe",
};

const DAYS = ["niedziela", "poniedziałek", "wtorek", "środa", "czwartek", "piątek", "sobota"];
const MONTHS = ["stycznia", "lutego", "marca", "kwietnia", "maja", "czerwca", "lipca", "sierpnia", "września", "października", "listopada", "grudnia"];
const COMPASS = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];

const DEFAULTS = {
  show_tabs: true,
  show_seconds: true,
  show_sparkline: true,
  show_sun: true,
  hour_count: 8,
  day_count: 5,
  chart_height: 70,
  temp_size: 40,
  clock_size: 54,
  font_size: 11.5,
  sun_entity: "sun.sun",
};

const STYLE = `
:host {
  display: block;
  --ps-gap: 7px;
  --ps-pad: 7px 11px;
  --ps-radius: 13px;
  --ps-bg: #0a0e14;
  --ps-card: #182231;
  --ps-card-hi: #1e2938;
  --ps-line: #22303f;
  --ps-text: #e9f0f8;
  --ps-muted: #8b9aad;
  --ps-dim: #5f7183;
  --ps-accent: #5aa9ff;
  --ps-warm: #f0b74f;
  --ps-rain: #4f9de0;
  --ps-temp-size: 40px;
  --ps-clock-size: 54px;
  --ps-sensor-size: 24px;
  --ps-chart: 70px;
  --ps-ico: 15px;
  --ps-bigico: 17px;
  --ps-title-size: 11px;
  --ps-body-font: 11.5px;
  --ps-pill-font: 10.5px;
  --ps-hour-font: 10px;
  --ps-meta-font: 11.5px;
  --ps-spark: 30px;
}
* { box-sizing: border-box; }
.panel {
  background: var(--ps-bg);
  color: var(--ps-text);
  font-family: var(--paper-font-body1_-_font-family, "Inter", "Segoe UI", system-ui, -apple-system, sans-serif);
  font-size: var(--ps-body-font);
  padding: 10px 12px 12px;
  border-radius: var(--ha-card-border-radius, 13px);
  -webkit-font-smoothing: antialiased;
}
.tabs { display: flex; gap: 6px; margin-bottom: var(--ps-gap); flex-wrap: wrap; align-items: center; }
.tab {
  border: 1px solid #2a3a4b;
  background: #131c27;
  color: var(--ps-muted);
  padding: 5px 11px;
  border-radius: 999px;
  font-size: 12px;
  font-family: inherit;
  cursor: pointer;
  transition: background .15s, color .15s, border-color .15s;
}
.tab:hover { color: var(--ps-text); border-color: #35485d; }
.tab.active { background: #1d3a58; border-color: #2f6da3; color: #dcecff; }
.grid-2 { display: grid; grid-template-columns: 1.05fr 1fr; gap: var(--ps-gap); }
.grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--ps-gap); }
.card {
  background: linear-gradient(180deg, var(--ps-card-hi), var(--ps-card));
  border: 1px solid var(--ps-line);
  border-radius: var(--ps-radius);
  padding: var(--ps-pad);
  box-shadow: 0 10px 26px rgba(0, 0, 0, .28);
}
.card-title {
  font-size: var(--ps-title-size);
  letter-spacing: .08em;
  text-transform: uppercase;
  color: var(--ps-dim);
  margin-bottom: calc(var(--ps-gap) * .55);
  display: flex;
  align-items: center;
  gap: 6px;
}
.card-title svg { width: 1.15em; height: 1.15em; }
.now-main { display: flex; align-items: center; gap: 12px; }
.now-temp { font-size: var(--ps-temp-size); font-weight: 300; line-height: 1; letter-spacing: -.02em; }
.now-temp .unit { font-size: .42em; vertical-align: super; color: var(--ps-muted); font-weight: 400; }
.now-icon { color: #cfe0f2; font-size: var(--ps-bigico); }
.now-icon svg { width: 2.2em; height: 2.2em; }
.now-cond { color: var(--ps-muted); font-size: calc(var(--ps-body-font) + 1px); margin-top: 3px; }
.now-rows {
  margin-top: 5px;
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 1px 10px;
  font-size: var(--ps-body-font);
}
.now-rows .k, .meta-grid .k { color: var(--ps-dim); }
.now-rows .v { color: #c6d6e6; text-align: right; font-variant-numeric: tabular-nums; }
.clock-card { display: flex; flex-direction: column; justify-content: center; }
.clock {
  font-size: var(--ps-clock-size);
  font-weight: 300;
  letter-spacing: -.03em;
  line-height: 1;
  font-variant-numeric: tabular-nums;
}
.clock .sec { color: var(--ps-muted); font-size: .62em; }
.clock-date {
  margin-top: 6px;
  color: var(--ps-muted);
  font-size: calc(var(--ps-body-font) - .5px);
  text-transform: uppercase;
  letter-spacing: .07em;
}
.clock-extra { margin-top: 8px; display: flex; gap: 14px; font-size: var(--ps-body-font); color: var(--ps-dim); }
.clock-extra span { display: flex; align-items: center; gap: 5px; }
.clock-extra svg { width: 13px; height: 13px; }
.hourly-card { margin-top: var(--ps-gap); }
.chart-area { position: relative; height: var(--ps-chart); margin: 4px 0 2px; }
.chart-area svg.line { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.pills { position: absolute; inset: 0; display: grid; }
.pill-col { position: relative; }
.pill {
  position: absolute;
  left: 50%;
  transform: translate(-50%, -50%);
  border: 1px solid #7e91a6;
  background: #1b2735;
  color: #e4eefa;
  font-size: var(--ps-pill-font);
  font-variant-numeric: tabular-nums;
  padding: 2px 6px;
  border-radius: 6px;
  white-space: nowrap;
}
.pill.now { border-color: var(--ps-warm); color: #ffdf9e; background: #2b2417; }
.hours-row { display: grid; }
.hour-cell { text-align: center; color: var(--ps-dim); font-size: var(--ps-hour-font); padding-top: 6px; }
.hour-cell .icon { margin: 3px 0 2px; color: #b9cee3; height: calc(var(--ps-ico) * 1.1); }
.hour-cell .icon svg { width: 1em; height: 1em; }
.hour-cell .rain { font-size: calc(var(--ps-hour-font) - .5px); color: var(--ps-rain); }
.hour-cell .rain.none { color: #405264; }
.day-row {
  display: grid;
  grid-template-columns: 96px 30px 1fr 96px;
  align-items: center;
  gap: 8px;
  padding: 9px 2px;
  border-bottom: 1px solid #1f2b38;
  font-size: 12px;
}
.day-row:last-child { border-bottom: none; }
.day-row .name { color: #cfdcea; }
.day-row .ico { color: #b9cee3; }
.day-row .ico svg { width: 1.1em; height: 1.1em; }
.day-row .range { font-variant-numeric: tabular-nums; color: var(--ps-muted); text-align: right; font-size: var(--ps-body-font); }
.bar { position: relative; height: 6px; border-radius: 99px; background: #1a2532; overflow: hidden; }
.bar i {
  position: absolute; top: 0; bottom: 0; border-radius: 99px;
  background: linear-gradient(90deg, #4f9de0, #7fd0a8 55%, #f0b74f);
}
.day-row .prob { color: var(--ps-rain); font-size: 11px; text-align: right; }
.sensor-head { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; }
.sensor-val { font-size: var(--ps-sensor-size); font-weight: 300; font-variant-numeric: tabular-nums; }
.sensor-val .unit { font-size: .5em; color: var(--ps-muted); margin-left: 3px; }
.sensor-sub { font-size: calc(var(--ps-body-font) - .5px); color: var(--ps-dim); margin-top: 3px; }
.meta-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4px 12px;
  font-size: var(--ps-meta-font);
  margin-top: 8px;
}
.meta-grid .v { text-align: right; color: #c6d6e6; font-variant-numeric: tabular-nums; }
.spark { display: block; width: 100%; height: var(--ps-spark); margin-top: 6px; }
.tiles { margin-top: var(--ps-gap); }
.empty { color: var(--ps-dim); font-size: var(--ps-body-font); padding: 10px 2px; }
.hidden { display: none; }
@media (max-width: 720px) {
  .grid-2, .grid-3 { grid-template-columns: 1fr; }
}
@media (prefers-reduced-motion: reduce) {
  .tab { transition: none; }
}
`;

const fmt1 = (n) => (Number.isFinite(n) ? n.toFixed(1).replace(".", ",") : "—");
const esc = (v) => String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const hhmm = (d) => String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");

function conditionIcon(state) {
  return CONDITION_ICON[state] || "cloud";
}

function conditionLabel(state) {
  return CONDITION_LABEL[state] || (state ? state.replace(/-/g, " ") : "—");
}

function compass(deg) {
  if (!Number.isFinite(deg)) return "";
  return COMPASS[Math.round(((deg % 360) / 45)) % 8];
}

function smoothPath(pts) {
  if (pts.length < 2) return "";
  let d = "M " + pts[0][0].toFixed(3) + " " + pts[0][1].toFixed(2);
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] || p2;
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += " C " + c1x.toFixed(3) + " " + c1y.toFixed(2) +
      " " + c2x.toFixed(3) + " " + c2y.toFixed(2) +
      " " + p2[0].toFixed(3) + " " + p2[1].toFixed(2);
  }
  return d;
}

function sparkline(values, color) {
  if (!values || values.length < 2) return "";
  const w = 100;
  const h = 40;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = Math.max(max - min, 0.6);
  const pts = values.map((v, i) => {
    const x = (i / (values.length - 1)) * w;
    const y = h - ((v - min) / span) * (h - 6) - 3;
    return x.toFixed(2) + "," + y.toFixed(2);
  }).join(" ");
  return '<svg class="spark" viewBox="0 0 ' + w + " " + h + '" preserveAspectRatio="none" aria-hidden="true">' +
    '<polyline points="' + pts + '" fill="none" stroke="' + color +
    '" stroke-width="1.4" stroke-linejoin="round" vector-effect="non-scaling-stroke" /></svg>';
}

class PogodaStacjaCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._view = "station";
    this._hourly = null;
    this._daily = null;
    this._history = {};
    this._fetchedAt = 0;
    this._historyAt = 0;
    this._pending = false;
  }

  static getStubConfig(hass) {
    const states = (hass && hass.states) || {};
    const weather = Object.keys(states).find((id) => id.startsWith("weather."));
    const config = { entity: weather || "weather.forecast_home" };
    const outdoor = Object.keys(states).find((id) =>
      id.startsWith("sensor.") && /temperatur|temp/.test(id) && !/indoor|salon|sypialn/.test(id));
    if (outdoor) config.temp = outdoor;
    return config;
  }

  static getConfigElement() {
    return document.createElement(EDITOR_TAG);
  }

  setConfig(config) {
    if (!config || !config.entity) {
      throw new Error("Ustaw encję pogody (entity), np. weather.forecast_dom");
    }
    if (!String(config.entity).startsWith("weather.")) {
      throw new Error("Encja w polu entity musi być z domeny weather.*");
    }
    this._config = Object.assign({}, DEFAULTS, config);
    this._hourly = null;
    this._daily = null;
    this._fetchedAt = 0;
    this._applySizes();
    if (this._hass) {
      this._render();
      this._refresh(true);
    }
  }

  set hass(hass) {
    const previous = this._hass;
    this._hass = hass;
    if (!this._config) return;
    if (!previous || this._changed(previous, hass)) {
      this._render();
      this._refresh(!previous);
    }
  }

  connectedCallback() {
    if (!this._timer) {
      this._timer = window.setInterval(() => this._tickClock(), 1000);
    }
  }

  disconnectedCallback() {
    if (this._timer) {
      window.clearInterval(this._timer);
      this._timer = null;
    }
  }

  getCardSize() {
    return 10;
  }

  _applySizes() {
    const c = this._config;
    this.style.setProperty("--ps-temp-size", c.temp_size + "px");
    this.style.setProperty("--ps-clock-size", c.clock_size + "px");
    this.style.setProperty("--ps-chart", c.chart_height + "px");
    this.style.setProperty("--ps-body-font", c.font_size + "px");
  }

  _watched() {
    const c = this._config || {};
    return [c.entity, c.temp, c.humid, c.press, c.dew_point, c.windspeed, c.winddir, c.uv,
      c.indoor_temp, c.indoor_humid, c.indoor2_temp, c.indoor2_humid, c.sun_entity].filter(Boolean);
  }

  _changed(a, b) {
    return this._watched().some((id) => a.states[id] !== b.states[id]);
  }

  _state(id) {
    return (id && this._hass && this._hass.states[id]) || null;
  }

  _num(id, fallback) {
    const st = this._state(id);
    const value = st ? parseFloat(st.state) : NaN;
    return Number.isFinite(value) ? value : fallback;
  }

  _unit(id, fallback) {
    const st = this._state(id);
    const unit = st && st.attributes && st.attributes.unit_of_measurement;
    return unit || fallback;
  }

  _windDir() {
    const c = this._config;
    const st = this._state(c.winddir);
    if (st) {
      const value = parseFloat(st.state);
      if (Number.isFinite(value)) return compass(value);
      if (st.state && st.state !== "unknown" && st.state !== "unavailable") return st.state;
    }
    const weather = this._state(c.entity);
    return compass(weather && weather.attributes ? weather.attributes.wind_bearing : NaN);
  }

  _sunTimes() {
    const st = this._state(this._config.sun_entity);
    if (!st || !st.attributes) return { rise: "—", set: "—" };
    const rise = st.attributes.next_rising ? new Date(st.attributes.next_rising) : null;
    const set = st.attributes.next_setting ? new Date(st.attributes.next_setting) : null;
    return {
      rise: rise && !isNaN(rise) ? hhmm(rise) : "—",
      set: set && !isNaN(set) ? hhmm(set) : "—",
    };
  }

  _model() {
    const c = this._config;
    const weather = this._state(c.entity);
    const attributes = (weather && weather.attributes) || {};
    const sun = this._sunTimes();
    const today = this._daily && this._daily.length ? this._daily[0] : null;
    return {
      condition: weather ? weather.state : "unknown",
      temp: this._num(c.temp, attributes.temperature),
      humidity: this._num(c.humid, attributes.humidity),
      pressure: this._num(c.press, attributes.pressure),
      dew: this._num(c.dew_point, attributes.dew_point),
      wind: this._num(c.windspeed, attributes.wind_speed),
      uv: this._num(c.uv, attributes.uv_index),
      windDir: this._windDir(),
      tempUnit: this._unit(c.temp, attributes.temperature_unit || "°C"),
      pressureUnit: this._unit(c.press, attributes.pressure_unit || "hPa"),
      windUnit: this._unit(c.windspeed, attributes.wind_speed_unit || "km/h"),
      humidityUnit: this._unit(c.humid, "%"),
      low: today && Number.isFinite(today.templow) ? today.templow : NaN,
      high: today && Number.isFinite(today.temperature) ? today.temperature : NaN,
      rise: sun.rise,
      set: sun.set,
    };
  }

  _hourlyModel() {
    const c = this._config;
    const count = Math.max(2, Number(c.hour_count) || DEFAULTS.hour_count);
    const list = (this._hourly || []).filter((item) =>
      !item.datetime || new Date(item.datetime).getTime() >= Date.now() - 3600 * 1000).slice(0, count);
    return list.map((item) => {
      const at = new Date(item.datetime);
      return {
        time: isNaN(at) ? "" : String(at.getHours()).padStart(2, "0") + ":00",
        t: item.temperature,
        icon: conditionIcon(item.condition),
        rain: Number.isFinite(item.precipitation) ? item.precipitation : 0,
      };
    }).filter((item) => Number.isFinite(item.t));
  }

  _dailyModel() {
    const c = this._config;
    const count = Math.max(1, Number(c.day_count) || DEFAULTS.day_count);
    const now = new Date();
    return (this._daily || []).slice(0, count).map((item, index) => {
      const at = item.datetime ? new Date(item.datetime) : null;
      let name;
      if (index === 0 && (!at || at.toDateString() === now.toDateString())) name = "Dzisiaj";
      else if (at && at.toDateString() === new Date(now.getTime() + 86400000).toDateString()) name = "Jutro";
      else name = at ? DAYS[at.getDay()] : "—";
      return {
        day: name.charAt(0).toUpperCase() + name.slice(1),
        icon: conditionIcon(item.condition),
        min: Number.isFinite(item.templow) ? item.templow : item.temperature,
        max: item.temperature,
        prob: Number.isFinite(item.precipitation_probability) ? item.precipitation_probability : null,
        rain: Number.isFinite(item.precipitation) ? item.precipitation : 0,
      };
    }).filter((item) => Number.isFinite(item.min) && Number.isFinite(item.max));
  }

  _trend(id) {
    const series = this._history[id];
    if (!series || series.length < 2) return null;
    const delta = series[series.length - 1] - series[0];
    if (!Number.isFinite(delta)) return null;
    return (delta >= 0 ? "+" : "−") + Math.abs(delta).toFixed(1);
  }

  _refresh(force) {
    this._fetchForecast(force);
    this._fetchHistory(force);
  }

  _forecastFromSensors() {
    const c = this._config;
    const read = (id) => {
      const st = this._state(id);
      const list = st && st.attributes && st.attributes.forecast;
      return Array.isArray(list) ? list : null;
    };
    const hourly = c.forecast_hourly ? read(c.forecast_hourly) : null;
    const daily = c.forecast_daily ? read(c.forecast_daily) : null;
    if (hourly) this._hourly = hourly;
    if (daily) this._daily = daily;
    return Boolean(hourly || daily);
  }

  async _fetchForecast(force) {
    if (this._pending) return;
    if (!force && Date.now() - this._fetchedAt < 600000) return;
    this._forecastFromSensors();
    if (this._hourly && this._daily) {
      this._fetchedAt = Date.now();
      return;
    }
    if (!this._hass || !this._hass.callService) return;
    this._pending = true;
    try {
      const get = (type) => this._hass.callService(
        "weather", "get_forecasts", { type }, { entity_id: this._config.entity }, false, true);
      const [hourly, daily] = await Promise.all([get("hourly"), get("daily")]);
      const pick = (response) => {
        const payload = response && response.response && response.response[this._config.entity];
        const list = payload && payload.forecast;
        return Array.isArray(list) ? list : null;
      };
      this._hourly = pick(hourly) || this._hourly;
      this._daily = pick(daily) || this._daily;
      this._fetchedAt = Date.now();
      this._render();
    } catch (error) {
      this._fetchedAt = Date.now();
    } finally {
      this._pending = false;
    }
  }

  async _fetchHistory(force) {
    const c = this._config;
    const ids = [c.indoor_temp, c.indoor_humid, c.indoor2_temp, c.indoor2_humid].filter(Boolean);
    if (!c.show_sparkline || !ids.length) return;
    if (!force && Date.now() - this._historyAt < 600000) return;
    if (!this._hass || !this._hass.callWS) return;
    try {
      const end = new Date();
      const start = new Date(end.getTime() - 24 * 3600 * 1000);
      const result = await this._hass.callWS({
        type: "history/history_during_period",
        start_time: start.toISOString(),
        end_time: end.toISOString(),
        entity_ids: ids,
        minimal_response: true,
        no_attributes: true,
      });
      const parsed = {};
      ids.forEach((id) => {
        const points = (result && result[id]) || [];
        const series = points.map((point) => {
          if (point === null || point === undefined) return NaN;
          if (Array.isArray(point)) return parseFloat(point[0]);
          const raw = point.s !== undefined ? point.s : point.state;
          return parseFloat(raw);
        }).filter((value) => Number.isFinite(value));
        if (series.length > 1) parsed[id] = series;
      });
      this._history = parsed;
      this._historyAt = Date.now();
      this._render();
    } catch (error) {
      this._historyAt = Date.now();
    }
  }

  _render() {
    if (!this.shadowRoot || !this._config) return;
    const model = this._model();
    const hourly = this._hourlyModel();
    const daily = this._dailyModel();
    const tabs = this._config.show_tabs
      ? '<nav class="tabs">' +
        ["station|Stacja", "daily|5 dni", "sensors|Czujniki"].map((pair) => {
          const [key, label] = pair.split("|");
          return '<button class="tab' + (this._view === key ? " active" : "") +
            '" data-view="' + key + '">' + label + "</button>";
        }).join("") +
        "</nav>"
      : "";
    this.shadowRoot.innerHTML =
      "<style>" + STYLE + "</style>" +
      '<div class="panel">' + tabs +
      '<section data-section="station"' + (this._view === "station" ? "" : ' class="hidden"') + ">" +
      this._stationView(model, hourly) + "</section>" +
      '<section data-section="daily"' + (this._view === "daily" ? "" : ' class="hidden"') + ">" +
      this._dailyView(daily) + "</section>" +
      '<section data-section="sensors"' + (this._view === "sensors" ? "" : ' class="hidden"') + ">" +
      this._sensorsView(model) + "</section>" +
      "</div>";
    this._bind();
    this._tickClock();
  }

  _bind() {
    Array.prototype.forEach.call(this.shadowRoot.querySelectorAll(".tab"), (button) => {
      button.addEventListener("click", () => {
        this._view = button.dataset.view;
        Array.prototype.forEach.call(this.shadowRoot.querySelectorAll(".tab"), (other) => {
          other.classList.toggle("active", other === button);
        });
        Array.prototype.forEach.call(this.shadowRoot.querySelectorAll("section[data-section]"), (section) => {
          section.classList.toggle("hidden", section.dataset.section !== this._view);
        });
        this._tickClock();
      });
    });
  }

  _nowCard(model) {
    const icon = conditionIcon(model.condition);
    const rows = [];
    if (Number.isFinite(model.humidity)) rows.push(["Wilgotność", Math.round(model.humidity) + " " + model.humidityUnit]);
    if (Number.isFinite(model.pressure)) rows.push(["Ciśnienie", Math.round(model.pressure) + " " + model.pressureUnit]);
    if (Number.isFinite(model.dew)) rows.push(["Punkt rosy", fmt1(model.dew) + " " + model.tempUnit]);
    if (Number.isFinite(model.wind)) rows.push(["Wiatr", Math.round(model.wind) + " " + model.windUnit + (model.windDir ? " " + model.windDir : "")]);
    if (Number.isFinite(model.low) && Number.isFinite(model.high)) rows.push(["Min / maks", fmt1(model.low) + " / " + fmt1(model.high) + " " + model.tempUnit]);
    return '<article class="card">' +
      '<div class="card-title">' + ICON[icon] + " Teraz</div>" +
      '<div class="now-main">' +
      '<div class="now-temp">' + fmt1(model.temp) + '<span class="unit">' + esc(model.tempUnit) + "</span></div>" +
      '<div class="now-icon">' + (BIG[icon] || BIG.cloud) + "</div>" +
      "</div>" +
      '<div class="now-cond">' + esc(conditionLabel(model.condition)) + "</div>" +
      (rows.length
        ? '<div class="now-rows">' + rows.map((row) =>
          '<span class="k">' + row[0] + '</span><span class="v">' + esc(row[1]) + "</span>").join("") + "</div>"
        : "") +
      "</article>";
  }

  _clockCard(model) {
    const extra = [];
    if (this._config.show_sun) {
      extra.push('<span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M12 17V5M7 10l5-5 5 5"/></svg>' + model.rise + "</span>");
      extra.push('<span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M12 7v12M7 14l5 5 5-5"/></svg>' + model.set + "</span>");
    }
    if (Number.isFinite(model.uv)) extra.push("<span>UV " + Math.round(model.uv) + "</span>");
    return '<article class="card clock-card">' +
      '<div class="clock"><span class="clock-time">--:--</span>' +
      (this._config.show_seconds ? '<span class="sec clock-sec">:--</span>' : "") + "</div>" +
      '<div class="clock-date">&nbsp;</div>' +
      (extra.length ? '<div class="clock-extra">' + extra.join("") + "</div>" : "") +
      "</article>";
  }

  _hourlyCard(hourly) {
    if (hourly.length < 2) {
      return '<article class="card hourly-card"><div class="card-title">Prognoza godzinowa</div>' +
        '<div class="empty">Brak danych prognozy godzinowej dla tej encji pogody.</div></article>';
    }
    const temps = hourly.map((item) => item.t);
    const min = Math.min(...temps);
    const max = Math.max(...temps);
    const span = Math.max(max - min, 2.5);
    const yOf = (value) => 74 - ((value - min) / span) * 54;
    const xOf = (index) => ((index + 0.5) / hourly.length) * 100;

    const pts = hourly.map((item, index) => [xOf(index), yOf(item.t)]);
    const path = smoothPath(pts);
    const area = path + " L " + xOf(hourly.length - 1).toFixed(3) + " 100 L " + xOf(0).toFixed(3) + " 100 Z";
    const pills = hourly.map((item) =>
      '<div class="pill-col"><span class="pill' + (item === hourly[0] ? " now" : "") +
      '" style="top:' + yOf(item.t).toFixed(2) + '%">' + fmt1(item.t) + "°</span></div>").join("");
    const cells = hourly.map((item) =>
      '<div class="hour-cell"><div>' + item.time + "</div>" +
      '<div class="icon">' + ICON[item.icon] + "</div>" +
      '<div class="rain' + (item.rain ? "" : " none") + '">' +
      (item.rain ? item.rain.toFixed(1) + " mm" : "—") + "</div></div>").join("");

    return '<article class="card hourly-card">' +
      '<div class="card-title">Prognoza godzinowa' +
      '<span style="margin-left:auto;color:var(--ps-dim);text-transform:none;letter-spacing:0">najbliższe ' +
      hourly.length + " h</span></div>" +
      '<div class="chart-area">' +
      '<svg class="line" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' +
      '<defs><linearGradient id="ps-grad" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="#5aa9ff" stop-opacity=".22" />' +
      '<stop offset="100%" stop-color="#5aa9ff" stop-opacity="0" />' +
      "</linearGradient></defs>" +
      '<path d="' + area + '" fill="url(#ps-grad)" stroke="none" />' +
      '<path d="' + path + '" fill="none" stroke="#a9c6e6" stroke-width="2" stroke-linecap="round" ' +
      'stroke-linejoin="round" vector-effect="non-scaling-stroke" /></svg>' +
      '<div class="pills" style="grid-template-columns:repeat(' + hourly.length + ',1fr)">' + pills + "</div>" +
      "</div>" +
      '<div class="hours-row" style="grid-template-columns:repeat(' + hourly.length + ',1fr)">' + cells + "</div>" +
      "</article>";
  }

  _indoorCard(name, tempId, humidId, color) {
    const temp = this._num(tempId, NaN);
    const humidity = this._num(humidId, NaN);
    const unit = this._unit(tempId, "°C");
    const trend = this._trend(tempId);
    const series = this._history[tempId] || [];
    const sub = [];
    sub.push(trend ? "zmiana 24 h " + trend + " " + unit : "brak historii 24 h");
    return '<article class="card">' +
      '<div class="card-title"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M3 11 12 3l9 8"/><path d="M6 10v10h12V10"/></svg>' +
      esc(name) + "</div>" +
      '<div class="sensor-head">' +
      '<div class="sensor-val">' + fmt1(temp) + '<span class="unit">' + esc(unit) + "</span></div>" +
      '<div class="sensor-sub">' + (Number.isFinite(humidity) ? "wilgotność " + Math.round(humidity) + " %" : "—") + "</div>" +
      "</div>" +
      '<div class="sensor-sub">' + sub.join(" · ") + "</div>" +
      (this._config.show_sparkline ? sparkline(series, color) : "") +
      "</article>";
  }

  _stationView(model, hourly) {
    return '<div class="grid-2">' + this._nowCard(model) + this._clockCard(model) + "</div>" +
      this._hourlyCard(hourly) +
      '<div class="grid-2 tiles">' +
      (this._config.indoor_temp
        ? this._indoorCard(this._config.indoor_name || "Salon", this._config.indoor_temp, this._config.indoor_humid, "#5aa9ff")
        : '<article class="card"><div class="card-title">Czujnik wewnętrzny</div><div class="empty">Wybierz encję w edytorze karty (pole „Czujnik wewnętrzny”).</div></article>') +
      (this._config.indoor2_temp
        ? this._indoorCard(this._config.indoor2_name || "Sypialnia", this._config.indoor2_temp, this._config.indoor2_humid, "#f0b74f")
        : "") +
      "</div>";
  }

  _dailyView(daily) {
    if (!daily.length) {
      return '<article class="card"><div class="card-title">Prognoza dzienna</div>' +
        '<div class="empty">Brak danych prognozy dziennej dla tej encji pogody.</div></article>';
    }
    const low = Math.min(...daily.map((day) => day.min));
    const high = Math.max(...daily.map((day) => day.max));
    const scale = (value) => ((value - low) / Math.max(high - low, 1)) * 100;
    const rows = daily.map((day) =>
      '<div class="day-row">' +
      '<span class="name">' + esc(day.day) + "</span>" +
      '<span class="ico">' + ICON[day.icon] + "</span>" +
      '<span class="bar"><i style="left:' + scale(day.min).toFixed(1) + "%;right:" +
      (100 - scale(day.max)).toFixed(1) + '%"></i></span>' +
      '<span class="range">' + fmt1(day.min) + "° / " + fmt1(day.max) + "°" +
      (day.prob !== null ? ' <span class="prob">' + day.prob + " %</span>" : "") + "</span>" +
      "</div>").join("");

    const warmest = daily.reduce((a, b) => (b.max > a.max ? b : a));
    const coldest = daily.reduce((a, b) => (b.min < a.min ? b : a));
    const rain = daily.reduce((sum, day) => sum + (day.rain || 0), 0);
    const stats = [
      { title: "Najcieplejszy dzień", value: fmt1(warmest.max) + " °C", sub: warmest.day },
      { title: "Najzimniejsza noc", value: fmt1(coldest.min) + " °C", sub: coldest.day },
      { title: "Suma opadów", value: rain.toFixed(1) + " mm", sub: "na " + daily.length + " dni" },
    ];
    return '<article class="card"><div class="card-title">Prognoza ' + daily.length + "-dniowa</div>" +
      rows + "</article>" +
      '<div class="grid-3 tiles">' + stats.map((stat) =>
        '<article class="card"><div class="card-title">' + stat.title + "</div>" +
        '<div class="sensor-val">' + esc(stat.value) + "</div>" +
        '<div class="sensor-sub">' + esc(stat.sub) + "</div></article>").join("") + "</div>";
  }

  _sensorsView(model) {
    const c = this._config;
    const cards = [];
    const add = (title, id, unitFallback, color) => {
      if (!id) return;
      const value = this._num(id, NaN);
      const unit = this._unit(id, unitFallback);
      const series = this._history[id] || [];
      cards.push('<article class="card"><div class="card-title">' + esc(title) + "</div>" +
        '<div class="sensor-val">' + fmt1(value) + '<span class="unit">' + esc(unit) + "</span></div>" +
        '<div class="sensor-sub">' + (this._trend(id) ? "zmiana 24 h " + this._trend(id) + " " + esc(unit) : "czujnik wewnętrzny") + "</div>" +
        (c.show_sparkline ? sparkline(series, color) : "") + "</article>");
    };
    add((c.indoor_name || "Salon") + " · temperatura", c.indoor_temp, "°C", "#5aa9ff");
    add((c.indoor_name || "Salon") + " · wilgotność", c.indoor_humid, "%", "#7fd0a8");
    add((c.indoor2_name || "Sypialnia") + " · temperatura", c.indoor2_temp, "°C", "#f0b74f");

    const meta = [];
    const push = (label, value) => {
      if (value !== undefined && value !== null && value !== "" && value !== "—") {
        meta.push('<span class="k">' + label + '</span><span class="v">' + esc(value) + "</span>");
      }
    };
    push("Temperatura", fmt1(model.temp) + " " + model.tempUnit);
    push("Wilgotność", Number.isFinite(model.humidity) ? Math.round(model.humidity) + " " + model.humidityUnit : null);
    push("Ciśnienie", Number.isFinite(model.pressure) ? Math.round(model.pressure) + " " + model.pressureUnit : null);
    push("Punkt rosy", Number.isFinite(model.dew) ? fmt1(model.dew) + " " + model.tempUnit : null);
    push("Wiatr", Number.isFinite(model.wind) ? Math.round(model.wind) + " " + model.windUnit + (model.windDir ? " " + model.windDir : "") : null);
    push("Indeks UV", Number.isFinite(model.uv) ? String(Math.round(model.uv)) : null);
    push("Wschód", model.rise);
    push("Zachód", model.set);

    return '<div class="grid-3">' + cards.join("") + "</div>" +
      '<article class="card tiles"><div class="card-title">Stacja zewnętrzna</div>' +
      (meta.length ? '<div class="meta-grid">' + meta.join("") + "</div>" : '<div class="empty">Brak danych.</div>') +
      "</article>";
  }

  _tickClock() {
    const root = this.shadowRoot;
    if (!root) return;
    const now = new Date();
    const time = root.querySelector(".clock-time");
    const sec = root.querySelector(".clock-sec");
    const date = root.querySelector(".clock-date");
    if (time) time.textContent = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");
    if (sec) sec.textContent = ":" + String(now.getSeconds()).padStart(2, "0");
    if (date) date.textContent = DAYS[now.getDay()] + " " + now.getDate() + " " + MONTHS[now.getMonth()];
  }
}

const EDITOR_LABELS = {
  entity: "Encja pogody",
  temp: "Temperatura zewnętrzna",
  humid: "Wilgotność zewnętrzna",
  press: "Ciśnienie",
  dew_point: "Punkt rosy",
  windspeed: "Prędkość wiatru",
  winddir: "Kierunek wiatru",
  uv: "Indeks UV",
  sun_entity: "Encja słońca",
  indoor_name: "Nazwa pierwszego pokoju",
  indoor_temp: "Temperatura wewnątrz",
  indoor_humid: "Wilgotność wewnątrz",
  indoor2_name: "Nazwa drugiego pokoju",
  indoor2_temp: "Temperatura w drugim pokoju",
  indoor2_humid: "Wilgotność w drugim pokoju",
  forecast_hourly: "Sensor prognozy godzinowej",
  forecast_daily: "Sensor prognozy dziennej",
  show_tabs: "Pokaż zakładki",
  show_seconds: "Sekundy na zegarze",
  show_sun: "Wschód i zachód słońca",
  show_sparkline: "Wykresy 24 h (historia)",
  hour_count: "Liczba godzin na wykresie",
  day_count: "Liczba dni w prognozie",
  chart_height: "Wysokość wykresu (px)",
  temp_size: "Rozmiar temperatury (px)",
  clock_size: "Rozmiar zegara (px)",
  font_size: "Rozmiar tekstu (px)",
};

const SENSOR_FIELDS = [
  "temp", "humid", "press", "dew_point", "windspeed", "winddir", "uv",
  "indoor_temp", "indoor_humid", "indoor2_temp", "indoor2_humid",
];

const EDITOR_SCHEMA = [
  { name: "entity", selector: { entity: { domain: "weather" } } },
  ...SENSOR_FIELDS.map((name) => ({ name, selector: { entity: { domain: "sensor" } } })),
  { name: "sun_entity", selector: { entity: { domain: "sun" } } },
  { name: "forecast_hourly", selector: { entity: { domain: "sensor" } } },
  { name: "forecast_daily", selector: { entity: { domain: "sensor" } } },
  { name: "indoor_name", selector: { text: {} } },
  { name: "indoor2_name", selector: { text: {} } },
];

const LOOK_SCHEMA = [
  { name: "show_tabs", selector: { boolean: {} } },
  { name: "show_seconds", selector: { boolean: {} } },
  { name: "show_sun", selector: { boolean: {} } },
  { name: "show_sparkline", selector: { boolean: {} } },
  { name: "hour_count", selector: { number: { min: 3, max: 12, step: 1, mode: "box" } } },
  { name: "day_count", selector: { number: { min: 1, max: 7, step: 1, mode: "box" } } },
  { name: "chart_height", selector: { number: { min: 40, max: 200, step: 2, mode: "box", unit_of_measurement: "px" } } },
  { name: "temp_size", selector: { number: { min: 24, max: 80, step: 1, mode: "box", unit_of_measurement: "px" } } },
  { name: "clock_size", selector: { number: { min: 30, max: 110, step: 1, mode: "box", unit_of_measurement: "px" } } },
  { name: "font_size", selector: { number: { min: 10, max: 18, step: 0.5, mode: "box", unit_of_measurement: "px" } } },
];

const EDITOR_STYLE = `
:host { display: block; }
.section { margin: 12px 0 4px; font-size: 0.9rem; font-weight: 500; color: var(--secondary-text-color); }
.hint { font-size: 0.8rem; color: var(--secondary-text-color); margin: 0 0 8px; line-height: 1.4; }
ha-form { display: block; margin-bottom: 8px; }
`;

class PogodaStacjaEditor extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  setConfig(config) {
    const first = !this._config;
    this._config = Object.assign({}, config || {});
    if (first) this._render();
    else this._syncForms();
  }

  set hass(hass) {
    this._hass = hass;
    Array.prototype.forEach.call(this.shadowRoot.querySelectorAll("ha-form"), (form) => {
      form.hass = hass;
    });
  }

  _syncForms() {
    Array.prototype.forEach.call(this.shadowRoot.querySelectorAll("ha-form"), (form) => {
      form.data = this._config;
    });
  }

  _valueChanged = (event) => {
    event.stopPropagation();
    const next = Object.assign({}, this._config, event.detail.value);
    Object.keys(next).forEach((key) => {
      const value = next[key];
      if (value === "" || value === null || value === undefined) delete next[key];
    });
    this._config = next;
    this.dispatchEvent(new CustomEvent("config-changed", {
      detail: { config: next },
      bubbles: true,
      composed: true,
    }));
  };

  _form(schema) {
    const form = document.createElement("ha-form");
    form.hass = this._hass;
    form.schema = schema;
    form.data = this._config;
    form.computeLabel = (item) => EDITOR_LABELS[item.name] || item.name;
    form.addEventListener("value-changed", this._valueChanged);
    return form;
  }

  _render() {
    if (!this.shadowRoot || !this._config) return;
    this.shadowRoot.innerHTML =
      "<style>" + EDITOR_STYLE + "</style>" +
      '<p class="hint">Encje możesz zostawić puste — karta użyje wtedy atrybutów encji pogody. ' +
      "Prognozę pobiera sama przez akcję weather.get_forecasts, chyba że wskażesz sensory prognozy.</p>" +
      '<div class="section">Encje</div>' +
      '<div id="entities"></div>' +
      '<div class="section">Wygląd</div>' +
      '<div id="look"></div>';
    this.shadowRoot.getElementById("entities").appendChild(this._form(EDITOR_SCHEMA));
    this.shadowRoot.getElementById("look").appendChild(this._form(LOOK_SCHEMA));
  }
}

if (typeof customElements !== "undefined") {
  if (!customElements.get(CARD_TAG)) customElements.define(CARD_TAG, PogodaStacjaCard);
  if (!customElements.get(EDITOR_TAG)) customElements.define(EDITOR_TAG, PogodaStacjaEditor);
  window.customCards = window.customCards || [];
  if (!window.customCards.some((card) => card.type === CARD_TAG)) {
    window.customCards.push({
      type: CARD_TAG,
      name: "Stacja pogodowa (panel 7\")",
      description: "Dashboard stacji pogodowej 1024×600: warunki, zegar, wykres godzinowy, prognoza i czujniki wewnętrzne.",
      preview: false,
      documentationURL: "https://github.com/piotrum/ha-weather-station",
    });
  }
}
