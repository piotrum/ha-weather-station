# Stacja pogodowa — karta Home Assistant na panel 7″

Ciemny panel ścienny na ekran **1024 × 600 px** (7″, 169 ppi) w jednej karcie Lovelace:
warunki bieżące z Twoich czujników, zegar z datą, wykres godzinowy z „pigułkami” temperatury
i opadami, prognoza 5-dniowa oraz czujniki wewnętrzne.

Kartę konfiguruje się **w edytorze wizualnym** — wybierasz encje z listy w UI, bez ręcznego
wklejania YAML-a. Prognozę pobiera sama przez akcję `weather.get_forecasts`, więc nie potrzebujesz
sensorów szablonowych, `apexcharts-card`, `clock-weather-card` ani `card-mod`.

## Zrzuty ekranu

Renderowane z makiety układu w Chromium przy 1024 × 600 px (skala 2×). Karta w Home Assistant
renderuje ten sam układ — te same proporcje, paddingi i rozmiary czcionek.

**Stacja** — z nagłówkiem i paskiem bocznym HA:

![Widok Stacja przy 1024 × 600](docs/preview/panel7-stacja.png)

**Stacja w kiosku** — bez pasków HA, pełne 600 px wysokości:

![Widok Stacja w trybie kiosk](docs/preview/panel7-kiosk-stacja.png)

**5 dni**:

![Widok 5 dni](docs/preview/panel7-5-dni.png)

**Czujniki**:

![Widok Czujniki](docs/preview/panel7-czujniki.png)

**Dla porównania 800 × 480** (5″):

![Widok Stacja przy 800 × 480](docs/preview/panel5-stacja.png)

## Co jest w paczce

| Plik | Do czego |
|---|---|
| `hacs.json` | Manifest HACS/Marketplace — repo instaluje się jako **Dashboard**. |
| `dist/ha-weather-station.js` | Karta `custom:pogoda-stacja` + edytor wizualny. To cała logika panelu. |
| `dist/themes/pogoda-panel.yaml` | Motyw HA pod panel 1024 × 600 / 169 ppi (opcjonalny). |
| `preview/index.html` | Statyczna makieta układu z danymi demonstracyjnymi (nie łączy się z HA). |
| `docs/preview/*.png` | Zrzuty makiety (wyżej). |

Katalog `dist/` to **dokładnie to, co instaluje HACS**.

## Instalacja przez HACS / Marketplace

### 0. Metadane repozytorium (raz, po stronie GitHuba)

HACS wymaga od repozytorium **opisu** i **topics**:

- opis: `Karta Home Assistant na panel 7" 1024×600 (169 ppi): warunki, zegar, wykres godzinowy, prognoza i czujniki wewnętrzne.`
- topics: `home-assistant`, `hacs`, `lovelace`, `dashboard`, `theme`, `weather`

### 1. Dodaj repozytorium

- **Home Assistant 2026.11+ (Marketplace):** Ustawienia → **Marketplace** → menu ⋮ →
  **Repozytoria własne** → URL `https://github.com/piotrum/ha-weather-station`, typ **Dashboard**.
- **Home Assistant do 2026.10 (HACS):** HACS → menu ⋮ → **Custom repositories** → ten sam URL,
  kategoria **Dashboard**.

### 2. Zainstaluj

Otwórz repozytorium → **Zainstaluj**. HACS kopiuje zawartość `dist/`:

```
/config/www/community/ha-weather-station/
├── ha-weather-station.js
└── themes/pogoda-panel.yaml
```

Po instalacji **przeładuj przeglądarkę** (albo Ustawienia → Pulpit → Przeładuj zasoby), żeby
karta pojawiła się na liście kart. Nie trzeba restartować Home Assistanta.

### 3. Dodaj kartę

Dashboard → **Dodaj kartę** → wyszukaj **Stacja pogodowa (panel 7")** → wybierz encję pogody
w edytorze → **Zapisz**.

W trybie YAML to samo wygląda tak:

```yaml
type: custom:pogoda-stacja
entity: weather.forecast_dom
indoor_name: Salon
indoor_temp: sensor.temperatura_salon
indoor_humid: sensor.wilgotnosc_salon
indoor2_name: Sypialnia
indoor2_temp: sensor.temperatura_sypialnia
indoor2_humid: sensor.wilgotnosc_sypialnia
```

## Konfiguracja karty

Wszystkie encje poza `entity` są opcjonalne. Jeśli pole zostanie puste, karta użyje atrybutu
z encji pogody (np. `temperature`, `humidity`, `pressure`, `wind_speed`).

### Encje

| Nazwa | Typ | Domyślnie | Opis |
|---|---|---|---|
| `entity` | string | **wymagane** | Encja z domeny `weather.*` (stan + atrybuty + prognoza). |
| `temp` | string | — | Czujnik temperatury zewnętrznej (zamiast modelu). |
| `humid` | string | — | Czujnik wilgotności zewnętrznej. |
| `press` | string | — | Czujnik ciśnienia. |
| `dew_point` | string | — | Czujnik punktu rosy. |
| `windspeed` | string | — | Czujnik prędkości wiatru. |
| `winddir` | string | — | Kierunek wiatru — w stopniach albo tekstowo (`SW`). |
| `uv` | string | — | Czujnik indeksu UV. |
| `sun_entity` | string | `sun.sun` | Encja słońca (wschód/zachód). |
| `indoor_name` | string | `Salon` | Etykieta pierwszego pokoju. |
| `indoor_temp` / `indoor_humid` | string | — | Czujniki pierwszego pokoju. |
| `indoor2_name` | string | `Sypialnia` | Etykieta drugiego pokoju. |
| `indoor2_temp` / `indoor2_humid` | string | — | Czujniki drugiego pokoju. |
| `forecast_hourly` / `forecast_daily` | string | — | Sensory z prognozą w atrybutach — tylko jeśli nie chcesz, żeby karta wołała `weather.get_forecasts`. |

### Wygląd

| Nazwa | Typ | Domyślnie | Opis |
|---|---|---|---|
| `show_tabs` | boolean | `true` | Zakładki Stacja / 5 dni / Czujniki wewnątrz karty. `false` pokazuje samą Stację. |
| `show_seconds` | boolean | `true` | Sekundy na zegarze. |
| `show_sun` | boolean | `true` | Wschód i zachód słońca pod zegarem. |
| `show_sparkline` | boolean | `true` | Wykresy 24 h w kartach czujników (wymagają historii w Recorderze). |
| `hour_count` | number | `8` | Ile godzin na wykresie godzinowym (3–12). |
| `day_count` | number | `5` | Ile dni w prognozie dziennej (1–7). |
| `chart_height` | number | `70` | Wysokość pola wykresu w px. |
| `temp_size` | number | `40` | Rozmiar temperatury w px. |
| `clock_size` | number | `54` | Rozmiar zegara w px. |
| `font_size` | number | `11.5` | Bazowy rozmiar tekstu w px. |

Jednostki (°C, hPa, km/h) karta bierze z atrybutów encji pogody albo z `unit_of_measurement`
wybranego czujnika.

## Motyw `pogoda-panel` (opcjonalny)

Motyw zmienia wygląd **samego Home Assistanta** (nagłówek, pasek boczny, promienie kart
wbudowanych). Karta nie zależy od motywu.

1. Po instalacji przez HACS plik jest w `/config/www/community/ha-weather-station/themes/`.
2. W `configuration.yaml`:

   ```yaml
   frontend:
     themes: !include_dir_merge_named www/community/ha-weather-station/themes
   ```

   Jeśli masz już klucz `frontend: themes:`, skopiuj `pogoda-panel.yaml` do `/config/themes/`
   zamiast dodawać drugi klucz.
3. Restart HA, potem **na panelu**: Profil → Motyw → `pogoda-panel`.

Motyw jest per użytkownik, więc telefon i komputer zostają bez zmian.

## Panel 7″ 1024 × 600

Panel referencyjny: **1024 × 600 px, 169 ppi** — 6,06 × 3,55 cala (przekątna 7″). Warto znać dwie
konsekwencje tej gęstości:

- **1 px ≈ 0,150 mm** (1 mm ≈ 6,65 px). Gęstość 169 ppi jest 1,76× wyższa niż referencyjne 96 ppi
  w CSS, więc tekst o tym samym numerze `px` jest fizycznie mniejszy niż na laptopie. Dlatego
  liczby (temperatura, zegar) są duże, a karta ma osobne pola `temp_size` / `clock_size` / `font_size`.
- **Wysokość jest dobrem rzadkim.** Nagłówek HA i pasek boczny zjadają ~40 px wysokości i ~50 px
  szerokości. Kiosk daje karcie pełne 1024 × 600 px.

### Rozdzielczość panelu przez SSH

```bash
cat /sys/class/graphics/fb0/virtual_size     # np. 1024,600
cat /sys/class/graphics/fb0/modes            # np. U:1024x600p-0
```

Działa też na HAOS. Gdy Pi ma pulpit:

```bash
xrandr --current | grep ' connected'                       # X11
wlr-randr                                                  # Wayland / labwc (Pi OS Bookworm)
tvservice -s                                               # stary firmware Pi
for f in /sys/class/drm/card*-*/modes; do echo "== $f"; head -1 "$f"; done
```

### Skalowanie w przeglądarce (najczęstsza pułapka)

Panel 1024 × 600 ma sens tylko wtedy, gdy przeglądarka oddaje stronie **1024 px szerokości**.
Sprawdź na panelu `window.innerWidth`:

- `1024` → jest idealnie.
- Wyraźnie mniej (np. 585) → przeglądarka skaluje stronę (zoom ≠ 100 %, albo
  `--force-device-scale-factor` > 1). W Fully Kiosk Browser ustaw *Web content zoom* 100 %.

### Kiosk na panelu

- `kiosk-mode` (HACS) albo `browser_mod`: ukrycie paska bocznego i nagłówka daje karcie pełne
  1024 × 600 px.
- Fully Kiosk Browser: *Web content zoom* 100 %, *Fullscreen*, wyłączony wygaszacz.
- Motyw ciemny: Profil → Motyw → `pogoda-panel` (albo dowolny własny).

Jeśli po włączeniu kiosku karta jest za niska lub za wysoka, dostrój `chart_height` i `font_size` —
edytor pokazuje zmiany na żywo.

## Podgląd projektu (bez Home Assistanta)

`preview/index.html` to **statyczna makieta** układu z danymi demonstracyjnymi — otwórz ją
dwuklikiem w przeglądarce. Nie łączy się z HA i nie renderuje prawdziwej karty; służy do oceny
proporcji i kolorów oraz do porównania przy zmianach wyglądu. Nad makietą są przyciski
**800×480 / 1024×600 · 7″ / 1280×800**, przełącznik **Kiosk** i miernik mieszczenia się w wysokości.

Podgląd na żywo: <https://piotrum.github.io/ha-weather-station/preview/index.html>

## Czego nie ma w tej wersji

Radar opadów, ostrzeżenia meteo, łuk słońca i faza księżyca. Dopisuję je na życzenie.
