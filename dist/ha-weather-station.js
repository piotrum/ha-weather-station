const CARD_TAG = "pogoda-stacja";
const EDITOR_TAG = "pogoda-stacja-editor";

const CLOUD_PATH = "M17.8 46h28.4a9.4 9.4 0 0 0 1.6-18.7A13 13 0 0 0 23 23.3 10.7 10.7 0 0 0 17.8 46Z";
const CLOUD_GLYPH = '<g class="wi-cloud"><path d="' + CLOUD_PATH + '" fill="#9dc9ff" stroke="#f4f8ff" stroke-width="2.2" stroke-linejoin="round"/></g>';
const SUN_GLYPH = '<g class="wi-sun"><g class="wi-rays" style="transform-origin:32px 32px">' +
  '<path d="M32 9.5v5M32 49.5v5M9.5 32h5M49.5 32h5M16.1 16.1l3.5 3.5M44.4 44.4l3.5 3.5M47.9 16.1l-3.5 3.5M20.1 43.9l-3.5 3.5" fill="none" stroke="#ffc247" stroke-width="3" stroke-linecap="round"/>' +
  '</g><circle class="wi-sun-core" cx="32" cy="32" r="9" fill="#ffc247" stroke="#ffd77a" stroke-width="1.2"/></g>';
const SUN_SMALL_GLYPH = '<g class="wi-sun"><g class="wi-rays" style="transform-origin:43px 20px">' +
  '<path d="M43 7.2V11M43 29v3.8M30.2 20H34M52 20h3.8M34 11l2.7 2.7M49.3 26.3 52 29M52 11l-2.7 2.7M36.7 26.3 34 29" fill="none" stroke="#ffc247" stroke-width="2.5" stroke-linecap="round"/>' +
  '</g><circle class="wi-sun-core" cx="43" cy="20" r="6.2" fill="#ffc247" stroke="#ffd77a" stroke-width="1"/></g>';
const MOON_GLYPH = '<g class="wi-moon">' +
  '<path d="M40.5 12.5A19.5 19.5 0 1 0 51 42.8 16 16 0 0 1 40.5 12.5Z" fill="#ffc247" stroke="#ffe09a" stroke-width="1.5" stroke-linejoin="round"/>' +
  '<path class="wi-star wi-star1" d="M45 10.5l1.1 2.6 2.6 1.1-2.6 1.1-1.1 2.6-1.1-2.6-2.6-1.1 2.6-1.1Z" fill="#ffe9ad"/>' +
  '<path class="wi-star wi-star2" d="M53 20l.7 1.7 1.7.7-1.7.7-.7 1.7-.7-1.7-1.7-.7 1.7-.7Z" fill="#ffe9ad"/>' +
  '</g>';

const ICON_MARKUP = {
  sun: SUN_GLYPH,
  moon: MOON_GLYPH,
  partly: SUN_SMALL_GLYPH + CLOUD_GLYPH,
  "partly-night": '<g transform="translate(23 -7) scale(.68)">' + MOON_GLYPH + "</g>" + CLOUD_GLYPH,
  cloud: '<g opacity=".55" transform="translate(10 -5) scale(.62)"><path d="' +
    "M14 36.5h24a7.5 7.5 0 0 0 1.3-14.9A10.3 10.3 0 0 0 18.6 18.2 8.6 8.6 0 0 0 14 36.5Z" +
    '" fill="#7eb4ed" stroke="#d7e7f8" stroke-width="2.4" stroke-linejoin="round"/></g>' + CLOUD_GLYPH,
  rain: CLOUD_GLYPH + '<g fill="none" stroke="#69c0ff" stroke-width="3.4" stroke-linecap="round">' +
    '<path class="wi-drop wi-d1" d="M23.5 48.5l-1.4 9"/><path class="wi-drop wi-d2" d="M32 48.5l-1.4 9"/>' +
    '<path class="wi-drop wi-d3" d="M40.5 48.5l-1.4 9"/></g>',
  pour: CLOUD_GLYPH + '<g fill="none" stroke="#69c0ff" stroke-width="3.2" stroke-linecap="round">' +
    '<path class="wi-drop wi-d1" d="M20 48l-2 11"/><path class="wi-drop wi-d2" d="M28 48l-2 11"/>' +
    '<path class="wi-drop wi-d3" d="M36 48l-2 11"/><path class="wi-drop wi-d4" d="M44 48l-2 11"/></g>',
  snow: CLOUD_GLYPH + '<g fill="none" stroke="#dcf3ff" stroke-width="1.9" stroke-linecap="round">' +
    '<g class="wi-flake wi-f1" style="transform-origin:24px 52px"><path d="M24 48v8M20.5 50l7 4M27.5 50l-7 4"/></g>' +
    '<g class="wi-flake wi-f2" style="transform-origin:32px 53px"><path d="M32 49v8M28.5 51l7 4M35.5 51l-7 4"/></g>' +
    '<g class="wi-flake wi-f3" style="transform-origin:40px 52px"><path d="M40 48v8M36.5 50l7 4M43.5 50l-7 4"/></g></g>',
  sleet: CLOUD_GLYPH + '<g fill="none" stroke="#69c0ff" stroke-width="3.4" stroke-linecap="round">' +
    '<path class="wi-drop wi-d1" d="M23 48.5l-1.4 9"/><path class="wi-drop wi-d3" d="M41 48.5l-1.4 9"/></g>' +
    '<g class="wi-flake wi-f2" style="transform-origin:32px 53px" fill="none" stroke="#dcf3ff" stroke-width="1.9" stroke-linecap="round">' +
    '<path d="M32 49v8M28.5 51l7 4M35.5 51l-7 4"/></g>',
  fog: '<g transform="translate(0 -2)">' + CLOUD_GLYPH + "</g>" +
    '<g fill="none" stroke="#cfe0ef" stroke-width="2.5" stroke-linecap="round">' +
    '<path class="wi-fog-line wi-fl1" d="M14 50h34"/><path class="wi-fog-line wi-fl2" d="M10 56h43"/><path class="wi-fog-line wi-fl3" d="M17 62h28"/></g>',
  storm: CLOUD_GLYPH + '<path class="wi-bolt" d="M32.5 45 26 56h5.4l-2.3 8.5L38 53h-5.5l2.8-8Z" fill="#ffd447" stroke="#ffd447" stroke-width="1.2" stroke-linejoin="round"/>',
  hail: CLOUD_GLYPH + '<g fill="#e9f6ff"><circle class="wi-hail wi-h1" cx="24" cy="52.5" r="2.3"/><circle class="wi-hail wi-h2" cx="32" cy="55" r="2.3"/><circle class="wi-hail wi-h3" cx="40" cy="52.5" r="2.3"/></g>',
  wind: '<g fill="none" stroke="#b9d7f5" stroke-width="2.7" stroke-linecap="round">' +
    '<path class="wi-wind-line wi-wl1" d="M11 24h22a5 5 0 1 0-4.4-7.4"/><path class="wi-wind-line wi-wl2" d="M9 34h31a5.5 5.5 0 1 1-5 7.6"/><path class="wi-wind-line wi-wl3" d="M15 44h17a4.5 4.5 0 1 1-4 6.6"/></g>',
  exceptional: CLOUD_GLYPH + '<circle cx="48" cy="17" r="8" fill="#ff9d2e"/><path d="M48 12.4v5.8M48 20.8v.4" fill="none" stroke="#181818" stroke-width="2.4" stroke-linecap="round"/>',
};

function weatherIcon(kind) {
  const key = ICON_MARKUP[kind] ? kind : "cloud";
  return '<svg class="wi wi-' + key + '" viewBox="0 0 64 64" fill="none" aria-hidden="true">' +
    ICON_MARKUP[key] + "</svg>";
}

const STRIP_ICON_PATHS = {
  wind: '<path d="M3.4 7.8h8.3a2.3 2.3 0 1 0-2.1-3.3" stroke="#8fd4ff"/><path d="M3.4 12h13.3a2.4 2.4 0 1 1-2.2 3.4" stroke="#d4f0ff"/><path d="M3.4 16h6.4a1.9 1.9 0 1 1-1.7 2.7" stroke="#62bcff"/>',
  humidity: '<path d="M10.2 2.8c3.1 4.1 5.1 6.6 5.1 9.2a5.1 5.1 0 0 1-10.2 0c0-2.6 2-5.1 5.1-9.2Z" fill="#4fb3ff"/><path d="M7.8 12.7a2.9 2.9 0 0 0 2.4 3" stroke="#d6f0ff"/><circle cx="18.1" cy="6.4" r="2.1" fill="#8fd4ff"/>',
  pressure: '<circle cx="12" cy="12" r="8.2" stroke="#8fd4ff"/><path d="M7.1 15.8h9.8" stroke="#5db6ff"/><path d="M12 12l3.8-3.3" stroke="#ff9d2e" stroke-width="2.4"/><circle cx="12" cy="12" r="1.5" fill="#ffd166" stroke="none"/>',
  sunrise: '<path d="M3 18.2h18" stroke="#5db8ff"/><path d="M6.9 18.2a5.1 5.1 0 0 1 10.2 0" fill="#ffc247" stroke="#ffd166"/><path d="M12 4.2V8.8M9.3 6.7 12 4l2.7 2.7" stroke="#ffb020" stroke-width="2.2"/><path d="M5.5 13.2l1.5 1.1M18.5 13.2l-1.5 1.1" stroke="#ffd166"/>',
  sunset: '<path d="M3 18.2h18" stroke="#6f8cff"/><path d="M6.9 18.2a5.1 5.1 0 0 1 10.2 0" fill="#ff9d5c" stroke="#ffb26b"/><path d="M12 10V5.4M9.3 7.9 12 10.6l2.7-2.7" stroke="#ff7a59" stroke-width="2.2"/><path d="M5.5 13.2l1.5 1.1M18.5 13.2l-1.5 1.1" stroke="#ffb26b"/>',
  air: '<path d="M19.2 4.8c-7.3.2-12.4 3.8-12.4 9.1 0 3 2.3 5.3 5.2 5.3 4.6 0 7.4-5.6 7.2-14.4Z" fill="currentColor" fill-opacity=".22" stroke="currentColor"/><path d="M5.3 20.4c2.8-4.6 6.5-7.6 11.4-9.7M10.4 15.6l.2-3.4M13.4 13.1l.1-3.1" stroke="currentColor"/>',
};

function stripIcon(name) {
  return '<svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    (STRIP_ICON_PATHS[name] || "") + "</svg>";
}

function aqiInfo(value) {
  if (!Number.isFinite(value)) return { cls: "aq-none", label: "brak danych" };
  if (value <= 50) return { cls: "aq-good", label: "dobra" };
  if (value <= 100) return { cls: "aq-moderate", label: "umiarkowana" };
  return { cls: "aq-bad", label: "zła" };
}

function windArrowSvg(deg) {
  const rotation = Number.isFinite(deg) ? (deg + 180) % 360 : 0;
  return '<svg class="wind-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="transform:rotate(' +
    rotation.toFixed(1) + 'deg);transform-origin:50% 50%">' +
    '<path d="M12 20V5M6.5 10.5 12 5l5.5 5.5"/></svg>';
}

const CONDITION_ICON = {
  clear: "sun",
  sunny: "sun",
  "clear-night": "moon",
  partlycloudy: "partly",
  cloudy: "cloud",
  rainy: "rain",
  pouring: "pour",
  hail: "hail",
  lightning: "storm",
  "lightning-rainy": "storm",
  snowy: "snow",
  "snowy-rainy": "sleet",
  fog: "fog",
  windy: "wind",
  "windy-variant": "wind",
  exceptional: "exceptional",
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
const DAYS_SHORT = ["NIEDZ.", "PON.", "WT.", "ŚR.", "CZW.", "PT.", "SOB."];
const MONTHS = ["stycznia", "lutego", "marca", "kwietnia", "maja", "czerwca", "lipca", "sierpnia", "września", "października", "listopada", "grudnia"];
const MONTHS_SHORT = ["sty", "lut", "mar", "kwi", "maj", "cze", "lip", "sie", "wrz", "paź", "lis", "gru"];
const COMPASS = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"];
const DIR_DEG = {
  N: 0, NNE: 22.5, NE: 45, ENE: 67.5, E: 90, ESE: 112.5, SE: 135, SSE: 157.5,
  S: 180, SSW: 202.5, SW: 225, WSW: 247.5, W: 270, WNW: 292.5, NW: 315, NNW: 337.5,
};

const VIEW_KEYS = ["station", "daily", "sensors"];
const VIEW_ALIASES = { hourly: "station", "24h": "station", week: "daily" };

const DEFAULTS = {
  view: "station",
  show_seconds: true,
  show_sparkline: true,
  show_sun: true,
  hour_count: 8,
  day_count: 5,
  chart_height: 104,
  temp_size: 76,
  clock_size: 148,
  font_size: 14,
  air_quality: "",
  sun_entity: "sun.sun",
};

const STYLE = `
:host {
  display: block;
  --ps-u: min(1px, 0.1667vh);
  --ps-gap: calc(6 * var(--ps-u));
  --ps-radius: calc(13 * var(--ps-u));
  --ps-bg: #181818;
  --ps-card: #1c1c1c;
  --ps-card-hi: #222222;
  --ps-line: #2d2d2d;
  --ps-text: #f5f5f5;
  --ps-muted: #c7c9cb;
  --ps-dim: #9da0a3;
  --ps-warm: #ff9d2e;
  --ps-cool: #5489bb;
  --ps-precip: #8fd4ff;
  --ps-grid: rgba(255, 255, 255, .10);
  --ps-temp-size: 76px;
  --ps-clock-size: 148px;
  --ps-chart: calc(104 * var(--ps-u));
  --ps-body-font: 14px;
  --ps-font: min(var(--ps-body-font), 2.4vh);
  --ps-title-size: calc(14 * var(--ps-u));
  --ps-sensor-size: calc(42 * var(--ps-u));
  --ps-spark: calc(24 * var(--ps-u));
}
* { box-sizing: border-box; }
.panel {
  background: var(--ps-bg);
  color: var(--ps-text);
  font-family: var(--paper-font-body1_-_font-family, "Inter", "Segoe UI", system-ui, -apple-system, sans-serif);
  font-size: var(--ps-font);
  padding: calc(5 * var(--ps-u)) calc(13 * var(--ps-u)) calc(5 * var(--ps-u));
  border-radius: var(--ha-card-border-radius, calc(13 * var(--ps-u)));
  -webkit-font-smoothing: antialiased;
  overflow: hidden;
}
.hero { display: flex; flex-direction: column; }
.hero-main {
  display: flex;
  align-items: center;
  column-gap: calc(18 * var(--ps-u));
}
.hero-left {
  min-width: 0;
  flex: 1 1 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
}
.now-main {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: calc(14 * var(--ps-u));
}
.now-icon { font-size: calc(36 * var(--ps-u)); line-height: 0; flex: none; }
.now-icon svg { width: 2.15em; height: 2.15em; display: block; }
.now-temp {
  font-size: min(var(--ps-temp-size), 13.5vh, 9vw);
  font-weight: 600;
  line-height: .95;
  letter-spacing: -.02em;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.now-temp .unit {
  font-size: .38em;
  vertical-align: super;
  letter-spacing: 0;
  color: var(--ps-muted);
  font-weight: 400;
  margin-left: .08em;
}
.now-cond {
  padding-left: 0;
  font-size: calc(15.5 * var(--ps-u));
  line-height: 1.2;
  color: #c6c8ca;
  margin-top: calc(3 * var(--ps-u));
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.hero-date { flex: 0 0 auto; text-align: center; }
.hero-right { flex: 0 0 auto; min-width: 0; text-align: right; }
.clock {
  font-size: min(var(--ps-clock-size), 20.5vh, 13.5vw);
  font-weight: 700;
  line-height: .92;
  letter-spacing: -.04em;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  color: #f4f4f4;
}
.clock .sec { font-size: .84em; color: #d6d6d6; }
.clock-weekday {
  color: #bdbfc1;
  font-size: calc(16 * var(--ps-u));
  line-height: 1.05;
  text-transform: uppercase;
  letter-spacing: .03em;
  font-weight: 400;
}
.clock-date {
  color: #bdbfc1;
  font-size: calc(16 * var(--ps-u));
  line-height: 1.15;
  letter-spacing: .01em;
}
.sensor-bar {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: calc(8 * var(--ps-u));
  margin-top: calc(8 * var(--ps-u));
}
.sensor-chip {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: calc(9 * var(--ps-u));
  min-width: 0;
  height: calc(52 * var(--ps-u));
  padding: 0 calc(8 * var(--ps-u));
  background: #1f1f1f;
  border: 1px solid #2c2c2c;
  border-radius: calc(5 * var(--ps-u));
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .03);
  overflow: hidden;
}
.strip-icon {
  display: block;
  flex: none;
  width: calc(29 * var(--ps-u));
  height: calc(29 * var(--ps-u));
  color: #8fd4ff;
}
.strip-icon svg { display: block; width: 100%; height: 100%; overflow: visible; }
.strip-val {
  color: #f2f3f4;
  font-size: calc(22 * var(--ps-u));
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
.strip-unit {
  margin-left: .24em;
  color: var(--ps-muted);
  font-size: .62em;
  font-weight: 400;
  letter-spacing: .01em;
}
.sensor-chip.aq-good,
.sensor-chip.aq-moderate,
.sensor-chip.aq-bad {
  border-color: var(--aq-border);
  background: linear-gradient(180deg, var(--aq-soft), rgba(24, 24, 24, .08));
}
.sensor-chip.aq-good { --aq: #4fd67a; --aq-border: rgba(79, 214, 122, .55); --aq-soft: rgba(79, 214, 122, .17); }
.sensor-chip.aq-moderate { --aq: #ffd23f; --aq-border: rgba(255, 210, 63, .55); --aq-soft: rgba(255, 210, 63, .16); }
.sensor-chip.aq-bad { --aq: #ff5d5d; --aq-border: rgba(255, 93, 93, .6); --aq-soft: rgba(255, 93, 93, .17); }
.sensor-chip.aq-good .strip-icon, .sensor-chip.aq-good .strip-val,
.sensor-chip.aq-moderate .strip-icon, .sensor-chip.aq-moderate .strip-val,
.sensor-chip.aq-bad .strip-icon, .sensor-chip.aq-bad .strip-val { color: var(--aq); }
.sensor-chip.aq-good .strip-unit, .sensor-chip.aq-moderate .strip-unit,
.sensor-chip.aq-bad .strip-unit { color: var(--aq); opacity: .8; }
.sensor-chip.aq-none .strip-icon { color: #7f93a6; }
.sensor-chip.aq-none .strip-val { color: var(--ps-dim); }
.forecast-panel { margin-top: calc(2 * var(--ps-u)); }
.empty { color: var(--ps-dim); font-size: var(--ps-font); padding: 10px 2px; }
.fc-chart { --ps-chart-font: min(var(--ps-chart-label, calc(24 * var(--ps-u))), 4.2vh); }
.fc-row { display: grid; align-items: center; }
.fc-times { margin-top: calc(1 * var(--ps-u)); }
.fc-time {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  height: calc(28 * var(--ps-u));
  font-size: calc(14.5 * var(--ps-u));
  line-height: 1.05;
  color: #c9cbcd;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.fc-days .fc-time { font-size: calc(15.5 * var(--ps-u)); color: #eef0f1; font-weight: 500; letter-spacing: .015em; }
.fc-daymark { font-size: .78em; color: #b8babc; margin-bottom: calc(1 * var(--ps-u)); }
.fc-plot {
  position: relative;
  height: var(--ps-chart);
  margin-top: calc(2 * var(--ps-u));
  border-bottom: 1px solid rgba(255, 255, 255, .24);
  border-right: 1px solid var(--ps-grid);
  background-image: linear-gradient(to right, var(--ps-grid) 1px, transparent 1px);
  background-size: calc(100% / var(--ps-cols)) 100%;
}
.fc-line { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; pointer-events: none; z-index: 2; }
.fc-bars, .fc-precip { position: absolute; inset: 0; display: grid; pointer-events: none; }
.fc-bars { align-items: end; z-index: 1; }
.pbar-cell { height: 100%; display: flex; align-items: flex-end; justify-content: center; }
.pbar-cell i { display: block; width: 64%; border-radius: calc(2 * var(--ps-u)) calc(2 * var(--ps-u)) 0 0; background: var(--ps-precip); opacity: .92; }
.fc-precip { z-index: 6; }
.precip-cell { position: relative; }
.precip-box {
  position: absolute;
  left: 50%;
  bottom: calc(-1 * var(--ps-u));
  transform: translateX(-50%);
  border: 1.5px solid var(--ps-precip);
  border-radius: calc(2 * var(--ps-u));
  background: var(--ps-bg);
  color: #ffffff;
  font-size: var(--ps-chart-font);
  font-weight: 500;
  line-height: 1;
  padding: 0 calc(4.5 * var(--ps-u));
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
  box-shadow: 0 0 0 1px rgba(24, 24, 24, .65);
}
.fc-dot {
  position: absolute;
  width: calc(6 * var(--ps-u));
  height: calc(6 * var(--ps-u));
  border-radius: 50%;
  transform: translate(-50%, -50%);
  background: var(--dot-color, var(--ps-warm));
  z-index: 3;
  pointer-events: none;
}
.temp-pill {
  position: absolute;
  transform: translate(-50%, -50%);
  z-index: 5;
  border: 1.5px solid var(--ps-warm);
  border-radius: calc(2 * var(--ps-u));
  background: var(--ps-bg);
  color: #f8f8f8;
  font-size: var(--ps-chart-font);
  font-weight: 500;
  line-height: 1;
  padding: 0 calc(4.5 * var(--ps-u));
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
  box-shadow: 0 0 0 1px rgba(24, 24, 24, .65);
}
.temp-tag {
  position: absolute;
  z-index: 4;
  font-size: var(--ps-chart-font);
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
  transform: translate(-50%, -50%);
}
.temp-tag.warm { color: var(--ps-warm); }
.temp-tag.cool { color: var(--ps-cool); }
.temp-tag.tag-high { transform: translate(-50%, -112%); }
.temp-tag.tag-low { transform: translate(-50%, 22%); }
.fc-icons { margin-top: calc(2 * var(--ps-u)); }
.fc-ico {
  display: flex;
  align-items: center;
  justify-content: center;
  height: calc(48 * var(--ps-u));
  font-size: calc(45 * var(--ps-u));
}
.fc-ico svg { width: 1em; height: 1em; overflow: visible; }
.fc-winds { margin-top: calc(0 * var(--ps-u)); }
.fc-wind {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: calc(4 * var(--ps-u));
  height: calc(19 * var(--ps-u));
  color: #d4d6d8;
  font-size: calc(14.5 * var(--ps-u));
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.wind-arrow { display: inline-flex; width: calc(14 * var(--ps-u)); height: calc(14 * var(--ps-u)); flex: none; color: #eceeef; }
.wind-arrow .wind-svg { width: 100%; height: 100%; display: block; }
.wind-unit { font-size: .82em; color: #b9bbbd; margin-left: calc(1 * var(--ps-u)); }
.tiles { margin-top: calc(5 * var(--ps-u)); }
.grid-2 { display: grid; grid-template-columns: 1.05fr 1fr; gap: var(--ps-gap); }
.grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--ps-gap); }
.card {
  background: linear-gradient(180deg, var(--ps-card-hi), var(--ps-card));
  border: 1px solid var(--ps-line);
  border-radius: var(--ps-radius);
  padding: calc(9 * var(--ps-u)) calc(12 * var(--ps-u)) calc(9 * var(--ps-u));
  box-shadow: 0 6px 18px rgba(0, 0, 0, .35);
  min-width: 0;
}
.card-title {
  font-size: var(--ps-title-size);
  letter-spacing: .07em;
  text-transform: uppercase;
  color: var(--ps-dim);
  margin-bottom: calc(2 * var(--ps-u));
  display: flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.card-title svg { width: 1.35em; height: 1.35em; }
.sensor-val {
  font-size: var(--ps-sensor-size);
  font-weight: 300;
  line-height: 1.04;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.sensor-val .unit { font-size: .5em; color: var(--ps-muted); margin-left: 3px; }
.sensor-sub {
  font-size: calc(12.5 * var(--ps-u));
  line-height: 1.18;
  color: var(--ps-dim);
  margin-top: calc(1 * var(--ps-u));
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.meta-grid {
  display: grid;
  grid-template-columns: auto 1fr auto 1fr;
  gap: calc(5 * var(--ps-u)) 12px;
  font-size: var(--ps-font);
  margin-top: calc(8 * var(--ps-u));
}
.meta-grid .k { color: var(--ps-dim); }
.meta-grid .v { text-align: right; color: #ffffff; font-variant-numeric: tabular-nums; }
.spark { display: block; width: 100%; height: var(--ps-spark); margin-top: calc(2 * var(--ps-u)); }
.wi { display: block; overflow: visible; }
.wi g { transform-box: view-box; }
.wi-rays { animation: ps-spin 22s linear infinite; }
.wi-sun-core { animation: ps-pulse 3.6s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
.wi-cloud { animation: ps-cloud 5s ease-in-out infinite alternate; }
.wi-moon { animation: ps-moon 4.5s ease-in-out infinite alternate; transform-box: fill-box; transform-origin: center; }
.wi-star { animation: ps-twinkle 2.4s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
.wi-star2 { animation-delay: -1.1s; }
.wi-drop { animation: ps-drop 1.35s ease-in infinite; }
.wi-d1 { animation-delay: -0.1s; }
.wi-d2 { animation-delay: -0.55s; }
.wi-d3 { animation-delay: -0.95s; }
.wi-d4 { animation-delay: -0.35s; }
.wi-flake { animation: ps-flake 2.2s ease-in-out infinite; }
.wi-f2 { animation-delay: -.7s; }
.wi-f3 { animation-delay: -1.3s; }
.wi-fog-line { animation: ps-fog 2.8s ease-in-out infinite; }
.wi-fl2 { animation-delay: -.8s; }
.wi-fl3 { animation-delay: -1.5s; }
.wi-bolt { animation: ps-flash 2.8s ease-in-out infinite; }
.wi-hail { animation: ps-hail 1.7s ease-in infinite; }
.wi-h2 { animation-delay: -.55s; }
.wi-h3 { animation-delay: -1.05s; }
.wi-wind-line { stroke-dasharray: 64; animation: ps-wind 2.8s ease-in-out infinite; }
.wi-wl2 { animation-delay: -.8s; }
.wi-wl3 { animation-delay: -1.5s; }
@keyframes ps-spin { to { transform: rotate(360deg); } }
@keyframes ps-pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.08); } }
@keyframes ps-cloud { from { transform: translateX(-.9px); } to { transform: translateX(.9px); } }
@keyframes ps-moon { from { transform: translateY(-.6px) rotate(-2deg); } to { transform: translateY(.7px) rotate(2deg); } }
@keyframes ps-twinkle { 0%, 100% { opacity: .35; transform: scale(.8); } 50% { opacity: 1; transform: scale(1.15); } }
@keyframes ps-drop {
  0% { transform: translateY(-2px); opacity: 0; }
  25% { opacity: 1; }
  100% { transform: translateY(8px); opacity: 0; }
}
@keyframes ps-flake {
  0%, 100% { transform: translateY(-1.5px) rotate(0deg); opacity: .55; }
  50% { transform: translateY(3px) rotate(35deg); opacity: 1; }
}
@keyframes ps-fog {
  0%, 100% { transform: translateX(-2.5px); opacity: .45; }
  50% { transform: translateX(2.5px); opacity: 1; }
}
@keyframes ps-flash {
  0%, 86%, 100% { opacity: 1; }
  89%, 93% { opacity: .2; }
}
@keyframes ps-hail {
  0% { transform: translateY(-2px); opacity: 0; }
  25% { opacity: 1; }
  100% { transform: translateY(7px); opacity: 0; }
}
@keyframes ps-wind {
  0% { stroke-dashoffset: 64; opacity: .25; }
  45% { opacity: 1; }
  100% { stroke-dashoffset: -64; opacity: .25; }
}
@media (prefers-reduced-motion: reduce) {
  .wi * { animation: none !important; }
}
@media (max-width: 900px) {
  .clock { font-size: min(var(--ps-clock-size), 22vh, 11vw); }
}
@media (max-width: 720px) {
  .hero-main { flex-wrap: wrap; justify-content: center; row-gap: 8px; }
  .hero-left, .hero-date, .hero-right { flex: 1 1 100%; }
  .sensor-bar { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .grid-2, .grid-3 { grid-template-columns: 1fr; }
}
`;

const fmt1 = (n) => (Number.isFinite(n) ? n.toFixed(1).replace(".", ",") : "—");
const fmtNum = (n) => (Number.isFinite(n) ? (Math.round(n * 10) / 10).toString().replace(".", ",") : "—");
const fmtTempTick = (n) => (Number.isFinite(n) ? fmt1(n) + "°" : "—");
const esc = (v) => String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const hhmm = (d) => String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");

function conditionIcon(state, night) {
  const base = CONDITION_ICON[state] || "cloud";
  if (!night) return base;
  if (base === "sun") return "moon";
  if (base === "partly") return "partly-night";
  return base;
}

function conditionLabel(state) {
  return CONDITION_LABEL[state] || (state ? state.replace(/-/g, " ") : "—");
}

function compass(deg) {
  if (!Number.isFinite(deg)) return "";
  const idx = Math.round((((deg % 360) + 360) % 360) / 22.5) % 16;
  return COMPASS[idx];
}

function parseBearing(value) {
  if (typeof value === "number" && Number.isFinite(value)) return ((value % 360) + 360) % 360;
  if (value === null || value === undefined) return null;
  const text = String(value).trim();
  if (!text) return null;
  if (/^-?\d+(\.\d+)?$/.test(text)) {
    const num = parseFloat(text);
    return Number.isFinite(num) ? ((num % 360) + 360) % 360 : null;
  }
  const key = text.toUpperCase().replace(/[^A-Z]/g, "");
  return DIR_DEG[key] !== undefined ? DIR_DEG[key] : null;
}

function fmtPrecip(value) {
  if (!Number.isFinite(value) || value <= 0) return "";
  const num = value >= 10 ? String(Math.round(value)) : fmt1(value);
  return num + " mm";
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
    const requested = VIEW_ALIASES[config.view] || config.view;
    this._view = VIEW_KEYS.indexOf(requested) >= 0 ? requested : DEFAULTS.view;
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
    return 12;
  }

  _applySizes() {
    const c = this._config;
    this.style.setProperty("--ps-temp-size", Number(c.temp_size) + "px");
    this.style.setProperty("--ps-clock-size", Number(c.clock_size) + "px");
    this.style.setProperty("--ps-chart", "calc(" + Number(c.chart_height) + " * var(--ps-u))");
    this.style.setProperty("--ps-body-font", Number(c.font_size) + "px");
  }

  _autoAirQualityId(states) {
    const list = states || {};
    const candidates = Object.keys(list).filter((id) => {
      if (!/^(sensor|air_quality)\./.test(id)) return false;
      const st = list[id];
      const attrs = (st && st.attributes) || {};
      if (attrs.device_class === "aqi") return true;
      return /(air_quality_index|(^|_)aqi($|_))/i.test(id);
    });
    if (!candidates.length) return null;
    const score = (id) => {
      const st = list[id] || {};
      const attrs = st.attributes || {};
      return (attrs.device_class === "aqi" ? 4 : 0) +
        (/iqair|airvisual/i.test(id) || /iqair|airvisual/i.test(String(attrs.friendly_name || "")) ? 2 : 0) +
        (/air_quality_index|aqi/i.test(id) ? 1 : 0);
    };
    candidates.sort((a, b) => score(b) - score(a));
    return candidates[0];
  }

  _airQualityValue() {
    const states = (this._hass && this._hass.states) || {};
    const read = (id) => {
      const st = id ? states[id] : null;
      if (!st) return null;
      const value = parseFloat(st.state);
      return Number.isFinite(value) ? value : null;
    };
    const configured = this._config && this._config.air_quality;
    if (configured) {
      const value = read(configured);
      if (value !== null) return value;
    }
    return read(this._autoAirQualityId(states));
  }

  _watched(states) {
    const c = this._config || {};
    const list = [c.entity, c.temp, c.humid, c.press, c.dew_point, c.windspeed, c.winddir, c.uv,
      c.air_quality, c.indoor_temp, c.indoor_humid, c.indoor_battery,
      c.indoor2_temp, c.indoor2_humid, c.indoor2_battery, c.sun_entity];
    const auto = this._autoAirQualityId(states || (this._hass && this._hass.states) || {});
    if (auto) list.push(auto);
    return list.filter(Boolean);
  }

  _changed(a, b) {
    const aStates = (a && a.states) || {};
    const bStates = (b && b.states) || {};
    const ids = new Set(this._watched(aStates).concat(this._watched(bStates)));
    for (const id of ids) {
      if (aStates[id] !== bStates[id]) return true;
    }
    return false;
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

  _windDegrees() {
    const c = this._config;
    const st = this._state(c.winddir);
    if (st) {
      const deg = parseBearing(st.state);
      if (deg !== null) return deg;
    }
    const weather = this._state(c.entity);
    return parseBearing(weather && weather.attributes ? weather.attributes.wind_bearing : null);
  }

  _windDir() {
    const c = this._config;
    const st = this._state(c.winddir);
    if (st && st.state && st.state !== "unknown" && st.state !== "unavailable") {
      return parseBearing(st.state) !== null && /^-?\d+(\.\d+)?$/.test(String(st.state).trim())
        ? compass(parseBearing(st.state))
        : st.state;
    }
    const deg = this._windDegrees();
    return deg !== null ? compass(deg) : "";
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

  _isNightAt(date) {
    const st = this._state(this._config.sun_entity);
    if (!st || !st.attributes) return false;
    const rise = st.attributes.next_rising ? new Date(st.attributes.next_rising) : null;
    const set = st.attributes.next_setting ? new Date(st.attributes.next_setting) : null;
    if (!rise || !set || isNaN(rise) || isNaN(set)) return false;
    const mins = (d) => d.getHours() * 60 + d.getMinutes();
    const r = mins(rise);
    const s = mins(set);
    const t = mins(date);
    if (r === s) return false;
    if (r < s) return t < r || t >= s;
    return t < r && t >= s;
  }

  _isNightNow() {
    const st = this._state(this._config.sun_entity);
    return Boolean(st && st.state === "below_horizon");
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
      windDeg: this._windDegrees(),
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
      airQuality: this._airQualityValue(),
    };
  }

  _hourlyModel() {
    const c = this._config;
    const count = Math.max(2, Number(c.hour_count) || DEFAULTS.hour_count);
    const list = (this._hourly || []).filter((item) =>
      !item.datetime || new Date(item.datetime).getTime() >= Date.now() - 3600 * 1000).slice(0, count);
    return list.map((item) => {
      const at = item.datetime ? new Date(item.datetime) : null;
      const validAt = Boolean(at && !isNaN(at));
      const night = validAt ? this._isNightAt(at) : false;
      return {
        time: validAt ? String(at.getHours()).padStart(2, "0") + ":00" : "",
        dayMark: validAt && at.getHours() === 0 ? at.getDate() + " " + MONTHS_SHORT[at.getMonth()] : "",
        t: item.temperature,
        icon: conditionIcon(item.condition, night),
        rain: Number.isFinite(item.precipitation) ? item.precipitation : 0,
        wind: Number.isFinite(item.wind_speed) ? item.wind_speed : NaN,
        windDeg: parseBearing(item.wind_bearing),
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
        short: at ? DAYS_SHORT[at.getDay()] : "—",
        icon: conditionIcon(item.condition, false),
        min: Number.isFinite(item.templow) ? item.templow : item.temperature,
        max: item.temperature,
        prob: Number.isFinite(item.precipitation_probability) ? item.precipitation_probability : null,
        rain: Number.isFinite(item.precipitation) ? item.precipitation : 0,
        wind: Number.isFinite(item.wind_speed) ? item.wind_speed : NaN,
        windDeg: parseBearing(item.wind_bearing),
      };
    }).filter((item) => Number.isFinite(item.min) && Number.isFinite(item.max));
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
      this._render();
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
    const body = this._view === "daily"
      ? this._dailyView(model, this._dailyModel())
      : this._view === "sensors"
        ? this._sensorsView(model)
        : this._stationView(model, this._hourlyModel());
    this.shadowRoot.innerHTML =
      "<style>" + STYLE + "</style>" +
      '<div class="panel">' + body + "</div>";
    this._tickClock();
  }

  _header(model) {
    const icon = conditionIcon(model.condition, this._isNightNow());
    const seconds = this._config.show_seconds ? '<span class="sec clock-sec">:--</span>' : "";
    return '<header class="hero">' +
      '<div class="hero-main">' +
      '<div class="hero-left">' +
      '<div class="now-main">' +
      '<div class="now-icon">' + weatherIcon(icon) + "</div>" +
      '<div class="now-temp">' + fmt1(model.temp) + '<span class="unit">' + esc(model.tempUnit) + "</span></div>" +
      "</div>" +
      '<div class="now-cond">' + esc(conditionLabel(model.condition)) + "</div>" +
      "</div>" +
      '<div class="hero-date">' +
      '<div class="clock-weekday">&nbsp;</div>' +
      '<div class="clock-date">&nbsp;</div>' +
      "</div>" +
      '<div class="hero-right">' +
      '<div class="clock"><span class="clock-time">--:--</span>' + seconds + "</div>" +
      "</div>" +
      "</div>" +
      this._sensorBar(model) +
      "</header>";
  }

  _sensorBar(model) {
    const wind = Number.isFinite(model.wind) ? fmtNum(model.wind) : "—";
    const humidity = Number.isFinite(model.humidity) ? String(Math.round(model.humidity)) : "—";
    const pressure = Number.isFinite(model.pressure) ? fmtNum(model.pressure) : "—";
    const windUnit = model.windUnit || "km/h";
    const level = aqiInfo(model.airQuality);
    const unit = (value, suffix) => esc(value) + '<span class="strip-unit">' + esc(suffix) + "</span>";
    const chip = (cls, icon, valueMarkup, title) =>
      '<div class="sensor-chip' + (cls ? " " + cls : "") + '" title="' + esc(title) + '">' +
      '<span class="strip-icon">' + stripIcon(icon) + "</span>" +
      '<span class="strip-val">' + valueMarkup + "</span></div>";
    const chips = [
      chip("", "wind",
        Number.isFinite(model.wind) ? unit(wind, windUnit) : "—",
        "Wiatr: " + (Number.isFinite(model.wind) ? wind + " " + windUnit + (model.windDir ? " " + model.windDir : "") : "brak danych")),
      chip("", "humidity",
        Number.isFinite(model.humidity) ? unit(humidity, "%") : "—",
        "Wilgotność: " + (Number.isFinite(model.humidity) ? humidity + " %" : "brak danych")),
      chip("", "pressure", esc(pressure),
        "Ciśnienie: " + (Number.isFinite(model.pressure) ? pressure + " " + (model.pressureUnit || "hPa") : "brak danych")),
    ];
    if (this._config.show_sun) {
      chips.push(chip("", "sunrise", esc(model.rise || "—"), "Wschód słońca: " + (model.rise || "—")));
      chips.push(chip("", "sunset", esc(model.set || "—"), "Zachód słońca: " + (model.set || "—")));
    }
    const aqiText = Number.isFinite(model.airQuality) ? String(Math.round(model.airQuality)) : "—";
    const aqiValue = Number.isFinite(model.airQuality) ? unit(aqiText, "AQI") : "— " + '<span class="strip-unit">AQI</span>';
    chips.push(chip(level.cls, "air", aqiValue,
      "Jakość powietrza: " + level.label + (Number.isFinite(model.airQuality) ? " (AQI " + aqiText + ")" : "")));
    return '<div class="sensor-bar" style="grid-template-columns:repeat(' + chips.length + ',minmax(0,1fr))">' +
      chips.join("") + "</div>";
  }

  _chartVars(count, labelBase) {
    return "--ps-cols:" + count + ";--ps-chart-label:calc(" + labelBase.toFixed(2) + " * var(--ps-u))";
  }

  _windCell(item, decimals, showUnit, unit) {
    if (!Number.isFinite(item.wind) && item.windDeg === null) {
      return '<span class="wind-val">—</span>';
    }
    const arrow = item.windDeg !== null
      ? '<span class="wind-arrow">' + windArrowSvg(item.windDeg) + "</span>"
      : "";
    const speed = Number.isFinite(item.wind)
      ? (decimals ? fmt1(item.wind) : String(Math.round(item.wind)))
      : "—";
    const unitLabel = showUnit === false ? "" : '<span class="wind-unit">' + esc(unit || "km/h") + "</span>";
    return arrow + '<span class="wind-val">' + esc(speed) + "</span>" + unitLabel;
  }

  _hourlyCard(hourly, windUnit) {
    if (hourly.length < 2) {
      return '<section class="forecast-panel"><div class="empty">Brak danych prognozy godzinowej dla tej encji pogody.</div></section>';
    }
    const n = hourly.length;
    const temps = hourly.map((item) => item.t);
    const min = Math.min(...temps);
    const max = Math.max(...temps);
    const span = Math.max(max - min, 2.4);
    const rains = hourly.map((item) => item.rain);
    const rainMax = Math.max(...rains, 0);
    const hasRain = rainMax > 0;
    const yTop = hasRain ? 24 : 34;
    const yBottom = hasRain ? 54 : 64;
    const yOf = (value) => yTop + (1 - (value - min) / span) * (yBottom - yTop);
    const xOf = (index) => ((index + 0.5) / n) * 100;
    const cols = "grid-template-columns:repeat(" + n + ",1fr)";
    const labelBase = n <= 8 ? 24 : n <= 9 ? 21 : n <= 10 ? 19 : 16;

    const pts = hourly.map((item, index) => [xOf(index), yOf(item.t)]);
    const path = smoothPath(pts);
    const dots = hourly.map((item, index) =>
      '<span class="fc-dot" style="left:' + xOf(index).toFixed(3) + "%;top:" + yOf(item.t).toFixed(2) + '%;--dot-color:var(--ps-warm)"></span>'
    ).join("");
    const pills = hourly.map((item, index) =>
      '<span class="temp-pill" style="left:' + xOf(index).toFixed(3) + "%;top:" + yOf(item.t).toFixed(2) + '%">' +
      fmtTempTick(item.t) + "</span>"
    ).join("");
    const bars = hourly.map((item) => {
      if (!item.rain || !hasRain) return '<div class="pbar-cell"></div>';
      const h = Math.max(6, (item.rain / rainMax) * 22);
      return '<div class="pbar-cell"><i style="height:' + h.toFixed(2) + '%"></i></div>';
    }).join("");
    const precip = hourly.map((item) => {
      const label = fmtPrecip(item.rain);
      return '<div class="precip-cell">' + (label ? '<span class="precip-box">' + label + "</span>" : "") + "</div>";
    }).join("");
    const times = hourly.map((item) =>
      '<div class="fc-time">' +
      (item.dayMark ? '<span class="fc-daymark">' + esc(item.dayMark) + "</span>" : "") +
      "<span>" + esc(item.time) + "</span></div>"
    ).join("");
    const icons = hourly.map((item) => '<div class="fc-ico">' + weatherIcon(item.icon) + "</div>").join("");
    const winds = hourly.map((item) => '<div class="fc-wind">' + this._windCell(item, true, false, windUnit) + "</div>").join("");

    return '<section class="forecast-panel">' +
      '<div class="fc-chart" style="' + this._chartVars(n, labelBase) + '">' +
      '<div class="fc-row fc-times" style="' + cols + '">' + times + "</div>" +
      '<div class="fc-plot">' +
      '<div class="fc-bars" style="' + cols + '">' + bars + "</div>" +
      '<svg class="fc-line" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' +
      '<path d="' + path + '" fill="none" stroke="var(--ps-warm)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke" />' +
      "</svg>" +
      dots + pills +
      '<div class="fc-precip" style="' + cols + '">' + precip + "</div>" +
      "</div>" +
      '<div class="fc-row fc-icons" style="' + cols + '">' + icons + "</div>" +
      '<div class="fc-row fc-winds" style="' + cols + '">' + winds + "</div>" +
      "</div>" +
      "</section>";
  }

  _dailyCard(daily, windUnit) {
    if (!daily.length) {
      return '<section class="forecast-panel"><div class="empty">Brak danych prognozy dziennej dla tej encji pogody.</div></section>';
    }
    const n = daily.length;
    const low = Math.min(...daily.map((day) => day.min));
    const high = Math.max(...daily.map((day) => day.max));
    const span = Math.max(high - low, 2.2);
    const yTop = 27;
    const yBottom = 46;
    const yValue = (value) => yTop + (1 - (value - low) / span) * (yBottom - yTop);
    const yMax = daily.map((day) => yValue(day.max));
    const yMin = daily.map((day) => yValue(day.min));
    const sep = 12;
    for (let i = 0; i < n; i++) {
      if (yMin[i] - yMax[i] < sep) {
        const mid = (yMax[i] + yMin[i]) / 2;
        let a = mid - sep / 2;
        let b = mid + sep / 2;
        if (a < 24) { a = 24; b = a + sep; }
        if (b > 58) { b = 58; a = b - sep; }
        yMax[i] = a;
        yMin[i] = b;
      }
    }
    const rains = daily.map((day) => day.rain);
    const rainMax = Math.max(...rains, 0);
    const hasRain = rainMax > 0;
    const xOf = (index) => ((index + 0.5) / n) * 100;
    const cols = "grid-template-columns:repeat(" + n + ",1fr)";
    const labelBase = n <= 6 ? 24 : 20;

    const ptsMax = daily.map((day, i) => [xOf(i), yMax[i]]);
    const ptsMin = daily.map((day, i) => [xOf(i), yMin[i]]);
    const pathMax = smoothPath(ptsMax);
    const pathMin = smoothPath(ptsMin);
    const dotsHigh = daily.map((day, i) =>
      '<span class="fc-dot" style="left:' + xOf(i).toFixed(3) + "%;top:" + yMax[i].toFixed(2) + '%;--dot-color:var(--ps-warm)"></span>'
    ).join("");
    const dotsLow = daily.map((day, i) =>
      '<span class="fc-dot" style="left:' + xOf(i).toFixed(3) + "%;top:" + yMin[i].toFixed(2) + '%;--dot-color:var(--ps-cool)"></span>'
    ).join("");
    const tags = daily.map((day, i) =>
      '<span class="temp-tag warm tag-high" style="left:' + xOf(i).toFixed(3) + "%;top:" + yMax[i].toFixed(2) + '%">' + fmtTempTick(day.max) + "</span>" +
      '<span class="temp-tag cool tag-low" style="left:' + xOf(i).toFixed(3) + "%;top:" + yMin[i].toFixed(2) + '%">' + fmtTempTick(day.min) + "</span>"
    ).join("");
    const bars = daily.map((day) => {
      if (!day.rain || !hasRain) return '<div class="pbar-cell"></div>';
      const h = Math.max(6, (day.rain / rainMax) * 21);
      return '<div class="pbar-cell"><i style="height:' + h.toFixed(2) + '%"></i></div>';
    }).join("");
    const precip = daily.map((day) => {
      const label = fmtPrecip(day.rain);
      return '<div class="precip-cell">' + (label ? '<span class="precip-box">' + label + "</span>" : "") + "</div>";
    }).join("");
    const names = daily.map((day) => '<div class="fc-time">' + esc(day.short) + "</div>").join("");
    const icons = daily.map((day) => '<div class="fc-ico">' + weatherIcon(day.icon) + "</div>").join("");
    const winds = daily.map((day) => '<div class="fc-wind">' + this._windCell(day, false, true, windUnit) + "</div>").join("");

    return '<section class="forecast-panel">' +
      '<div class="fc-chart" style="' + this._chartVars(n, labelBase) + '">' +
      '<div class="fc-row fc-times fc-days" style="' + cols + '">' + names + "</div>" +
      '<div class="fc-plot">' +
      '<div class="fc-bars" style="' + cols + '">' + bars + "</div>" +
      '<svg class="fc-line" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' +
      '<path d="' + pathMax + '" fill="none" stroke="var(--ps-warm)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke" />' +
      '<path d="' + pathMin + '" fill="none" stroke="var(--ps-cool)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke" />' +
      "</svg>" +
      dotsHigh + dotsLow + tags +
      '<div class="fc-precip" style="' + cols + '">' + precip + "</div>" +
      "</div>" +
      '<div class="fc-row fc-icons" style="' + cols + '">' + icons + "</div>" +
      '<div class="fc-row fc-winds" style="' + cols + '">' + winds + "</div>" +
      "</div>" +
      "</section>";
  }

  _indoorTiles() {
    const c = this._config;
    const battery = (id) => {
      const value = this._num(id, NaN);
      return Number.isFinite(value) ? " · bateria " + Math.round(value) + " %" : "";
    };
    const range = (id, suffix) => {
      const series = this._history[id] || [];
      if (series.length < 2) return "";
      return "min " + Math.round(Math.min.apply(null, series)) + suffix +
        " / maks " + Math.round(Math.max.apply(null, series)) + suffix + " (24 h)";
    };
    const tiles = [];
    const add = (title, id, fallbackUnit, digits, color, sub) => {
      if (!id) return;
      const unit = this._unit(id, fallbackUnit);
      const suffix = unit === "%" ? " %" : " " + unit;
      const value = this._num(id, NaN);
      tiles.push('<article class="card">' +
        '<div class="card-title">' + esc(title) + "</div>" +
        '<div class="sensor-val">' +
        (digits ? fmt1(value) : Number.isFinite(value) ? Math.round(value) : "—") +
        '<span class="unit">' + esc(unit) + "</span></div>" +
        '<div class="sensor-sub">' + esc(sub(suffix) || "czujnik wewnętrzny") + "</div>" +
        (c.show_sparkline ? sparkline(this._history[id] || [], color) : "") +
        "</article>");
    };
    const name = c.indoor_name || "Salon";
    const name2 = c.indoor2_name || "Sypialnia";
    add(name + " · temperatura", c.indoor_temp, "°C", true, "#ffffff",
      () => "czujnik wewnętrzny" + battery(c.indoor_battery));
    add(name + " · wilgotność", c.indoor_humid, "%", false, "#c8c8c8",
      (suffix) => range(c.indoor_humid, suffix));
    add(name2 + " · temperatura", c.indoor2_temp, "°C", true, "#ffffff",
      () => "czujnik wewnętrzny" + battery(c.indoor2_battery));
    add(name2 + " · wilgotność", c.indoor2_humid, "%", false, "#c8c8c8",
      (suffix) => range(c.indoor2_humid, suffix));
    if (!tiles.length) {
      return '<article class="card"><div class="card-title">Czujnik wewnętrzny</div>' +
        '<div class="empty">Wybierz encję w edytorze karty (pole „Czujnik wewnętrzny”).</div></article>';
    }
    return '<div class="grid-3 tiles" style="grid-template-columns:repeat(' + tiles.length + ',1fr)">' +
      tiles.join("") + "</div>";
  }

  _stationView(model, hourly) {
    return this._header(model) +
      this._hourlyCard(hourly, model.windUnit) +
      this._indoorTiles();
  }

  _dailyStats(daily) {
    const warmest = daily.reduce((a, b) => (b.max > a.max ? b : a));
    const coldest = daily.reduce((a, b) => (b.min < a.min ? b : a));
    const rain = daily.reduce((sum, day) => sum + (day.rain || 0), 0);
    const stats = [
      { title: "Najcieplejszy dzień", value: fmt1(warmest.max) + " °C", sub: warmest.day },
      { title: "Najzimniejsza noc", value: fmt1(coldest.min) + " °C", sub: coldest.day },
      { title: "Suma opadów", value: rain.toFixed(1).replace(".", ",") + " mm", sub: daily.length === 1 ? "na 1 dzień" : "na " + daily.length + " dni" },
    ];
    return '<div class="grid-3 tiles">' + stats.map((stat) =>
      '<article class="card"><div class="card-title">' + stat.title + "</div>" +
      '<div class="sensor-val">' + esc(stat.value) + "</div>" +
      '<div class="sensor-sub">' + esc(stat.sub) + "</div></article>").join("") + "</div>";
  }

  _dailyView(model, daily) {
    if (!daily.length) {
      return this._header(model) +
        '<section class="forecast-panel"><div class="empty">Brak danych prognozy dziennej dla tej encji pogody.</div></section>';
    }
    return this._header(model) +
      this._dailyCard(daily, model.windUnit) +
      this._dailyStats(daily);
  }

  _sensorsView(model) {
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
    push("Jakość powietrza", Number.isFinite(model.airQuality) ? Math.round(model.airQuality) + " AQI" : null);
    push("Wschód", model.rise);
    push("Zachód", model.set);

    return this._indoorTiles() +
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
    const weekday = root.querySelector(".clock-weekday");
    const date = root.querySelector(".clock-date");
    if (time) time.textContent = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");
    if (sec) sec.textContent = ":" + String(now.getSeconds()).padStart(2, "0");
    if (weekday) weekday.textContent = DAYS[now.getDay()];
    if (date) date.textContent = now.getDate() + " " + MONTHS[now.getMonth()];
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
  air_quality: "Jakość powietrza (AQI, np. IQAir)",
  sun_entity: "Encja słońca",
  indoor_name: "Nazwa pierwszego pokoju",
  indoor_temp: "Temperatura wewnątrz",
  indoor_humid: "Wilgotność wewnątrz",
  indoor_battery: "Bateria czujnika w pierwszym pokoju",
  indoor2_name: "Nazwa drugiego pokoju",
  indoor2_temp: "Temperatura w drugim pokoju",
  indoor2_humid: "Wilgotność w drugim pokoju",
  indoor2_battery: "Bateria czujnika w drugim pokoju",
  forecast_hourly: "Sensor prognozy godzinowej",
  forecast_daily: "Sensor prognozy dziennej",
  view: "Widok karty",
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
  "temp", "humid", "press", "dew_point", "windspeed", "winddir", "uv", "air_quality",
  "indoor_temp", "indoor_humid", "indoor_battery", "indoor2_temp", "indoor2_humid", "indoor2_battery",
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

const VIEW_OPTIONS = [
  { value: "station", label: "24 godziny (wykres godzinowy)" },
  { value: "daily", label: "5 dni (prognoza dzienna)" },
  { value: "sensors", label: "Czujniki" },
];

const LOOK_SCHEMA = [
  { name: "view", selector: { select: { options: VIEW_OPTIONS, mode: "dropdown" } } },
  { name: "show_seconds", selector: { boolean: {} } },
  { name: "show_sun", selector: { boolean: {} } },
  { name: "show_sparkline", selector: { boolean: {} } },
  { name: "hour_count", selector: { number: { min: 3, max: 12, step: 1, mode: "box" } } },
  { name: "day_count", selector: { number: { min: 1, max: 7, step: 1, mode: "box" } } },
  { name: "chart_height", selector: { number: { min: 40, max: 200, step: 2, mode: "box", unit_of_measurement: "px" } } },
  { name: "temp_size", selector: { number: { min: 30, max: 140, step: 2, mode: "box", unit_of_measurement: "px" } } },
  { name: "clock_size", selector: { number: { min: 40, max: 180, step: 2, mode: "box", unit_of_measurement: "px" } } },
  { name: "font_size", selector: { number: { min: 10, max: 24, step: 0.5, mode: "box", unit_of_measurement: "px" } } },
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
      description: "Dashboard stacji pogodowej 1024×600: warunki, zegar, wykres 24 h / 5 dni, animowane ikony i czujniki wewnętrzne.",
      preview: false,
      documentationURL: "https://github.com/piotrum/ha-weather-station",
    });
  }
}
