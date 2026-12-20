# Stacja pogodowa — karta Home Assistant na panel 7″

Grafitowy panel ścienny na ekran **1024 × 600 px** (7″, 169 ppi) w jednej karcie Lovelace:
warunki bieżące z Twoich czujników, duży zegar z datą, wykres **24 godziny** lub **7 dni**
z „pigułkami” temperatur, słupkami i ramkami opadów, animowanymi kolorowymi ikonami pogodowymi
oraz strzałkami i wartościami wiatru. Pod nagłówkiem jest pasek kolorowych ikon i wartości:
wiatru, wilgotności, ciśnienia, wschodu i zachodu słońca oraz jakości powietrza AQI z IQAir
(zielony — dobra, żółty — umiarkowana, czerwony — zła). Pełne zestawienie czujników zewnętrznych
(wilgotność, ciśnienie, punkt rosy, UV, wschód/zachód, kierunek i prędkość wiatru) jest w widoku **Czujniki**.

Kartę konfiguruje się **w edytorze wizualnym** — wybierasz encje z listy w UI, bez ręcznego
wklejania YAML-a. Prognozę pobiera sama przez akcję `weather.get_forecasts`, więc nie potrzebujesz
sensorów szablonowych, `apexcharts-card`, `clock-weather-card`, `weather-chart-card` ani `card-mod`.

## Zrzuty ekranu

Renderowane z karty `custom:pogoda-stacja` w ramce 1:1 (1024 × 600 px, skala 2×) z danymi
demonstracyjnymi. Karta w Home Assistant renderuje ten sam układ — te same proporcje, paddingi
i rozmiary czcionek.

**24 godziny — z nagłówkiem i paskiem bocznym HA:**

![Widok 24 godziny przy 1024 × 600](docs/preview/panel7-stacja.png)

**24 godziny w kiosku** — bez pasków HA, pełne 600 px wysokości:

![Widok 24 godziny w trybie kiosk](docs/preview/panel7-kiosk-stacja.png)

**7 dni:**

![Widok 7 dni](docs/preview/panel7-7-dni.png)

**Czujniki:**

![Widok Czujniki](docs/preview/panel7-czujniki.png)

**Dla porównania 800 × 480** (5″):

![Widok 24 godziny przy 800 × 480](docs/preview/panel5-stacja.png)

## Co jest w paczce

| Plik | Do czego |
|---|---|
| `hacs.json` | Manifest HACS/Marketplace — repo instaluje się jako **Dashboard**. |
| `dist/ha-weather-station.js` | Karta `custom:pogoda-stacja` + edytor wizualny. To cała logika panelu. |
| `dist/themes/pogoda-panel.yaml` | Motyw HA pod panel 1024 × 600 / 169 ppi (opcjonalny). |
| `preview/index.html` | Podgląd karty w ramce o rozdzielczości panelu (dane demonstracyjne). |
| `preview/frame.html` | Ramka podglądu renderująca prawdziwą kartę z `dist/` (1024 × 600, 800 × 480, kiosk). |
| `docs/preview/*.png` | Zrzuty podglądu (wyżej). |

Katalog `dist/` to **dokładnie to, co instaluje HACS**.

## Instalacja przez HACS / Marketplace

### 0. Metadane repozytorium (raz, po stronie GitHuba)

HACS wymaga od repozytorium **opisu** i **topics**:

- opis: `Karta Home Assistant na panel 7" 1024×600 (169 ppi): warunki, zegar, wykres 24 h / 7 dni, animowane ikony i czujniki wewnętrzne.`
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
i widok (`24 godziny`, `7 dni`, `Czujniki`) w edytorze → **Zapisz**.

Karta nie ma paska zakładek — jeden panel HA pokazuje jeden widok. Dla trzech widoków zrób trzy
zakładki dashboardu, każda z własną kartą i innym `view`.

W trybie YAML to samo wygląda tak:

```yaml
type: custom:pogoda-stacja
entity: weather.forecast_dom
view: station          # 24 godziny (wykres godzinowy)
indoor_name: Salon
indoor_temp: sensor.temperatura_salon
indoor_humid: sensor.wilgotnosc_salon
indoor2_name: Sypialnia
indoor2_temp: sensor.temperatura_sypialnia
indoor2_humid: sensor.wilgotnosc_sypialnia
indoor_battery: sensor.bateria_czujnik_salon
indoor2_battery: sensor.bateria_czujnik_sypialnia
```

## Konfiguracja karty

Wszystkie encje poza `entity` są opcjonalne. Jeśli pole zostanie puste, karta użyje atrybutu
z encji pogody (np. `temperature`, `humidity`, `pressure`, `wind_speed`).

### Paleta

Grafitowe tło i jasny tekst, kolor pojawia się na wykresach oraz w animowanych ikonach:

| Element | Kolor |
|---|---|
| Tło karty | `#181818` |
| Tła kafli czujników | gradient `#222222 → #1c1c1c`, obramowanie `#2d2d2d` |
| Tekst główny | `#f5f5f5` |
| Tekst drugorzędny | `#c7c9cb`, etykiety `#9da0a3` |
| Linia i etykiety temperatury maksymalnej / godzinowej | `#ff9d2e` (pomarańczowy) |
| Linia i etykiety temperatury minimalnej | `#5489bb` (niebieski) |
| Słupki i ramki opadów | `#8fd4ff` (jasnoniebieski) |
| Pigułki temperatury na wykresie 24 h | ciemne tło, obramowanie `#ff9d2e`, biały tekst |
| Ikony pogodowe | animowane SVG: słońce `#ffc247`, chmury `#9dc9ff` z białą obwódką, opady `#69c0ff`, śnieg `#dcf3ff`, burza `#ffd447` |
| Pasek czujników | tła kafelków `#1f1f1f`, obramowanie `#2c2c2c`, ikony kolorowe: wiatr `#8fd4ff`/`#62bcff`, wilgotność `#4fb3ff`, ciśnienie `#8fd4ff` + igła `#ff9d2e`, wschód `#ffc247`, zachód `#ff9d5c` |
| Jakość powietrza (AQI) | ikona i wartość: dobra ≤50 `#4fd67a`, umiarkowana 51–100 `#ffd23f`, zła >100 `#ff5d5d` |

Animacje ikon (obrót promieni słońca, kołysanie chmury/księżyca, spadające krople i płatki,
przesuwająca się mgła, błysk pioruna, linie wiatru) są wyłączane przy
`prefers-reduced-motion: reduce`.

### Encje

| Nazwa | Typ | Domyślnie | Opis |
|---|---|---|---|
| `entity` | string | **wymagane** | Encja z domeny `weather.*` (stan + atrybuty + prognoza). |
| `temp` | string | — | Czujnik temperatury zewnętrznej (zamiast modelu). |
| `humid` | string | — | Czujnik wilgotności zewnętrznej. |
| `press` | string | — | Czujnik ciśnienia. |
| `dew_point` | string | — | Czujnik punktu rosy. |
| `windspeed` | string | — | Czujnik prędkości wiatru. |
| `winddir` | string | — | Kierunek wiatru — w stopniach albo tekstowo (`SW`, `S-SW`). |
| `uv` | string | — | Czujnik indeksu UV. |
| `air_quality` | string | auto | Encja AQI (np. IQAir/AirVisual). Gdy puste, karta sama wybiera sensor z `device_class: aqi` albo o nazwie zawierającej `air_quality_index`/`aqi`. |
| `sun_entity` | string | `sun.sun` | Encja słońca (wschód/zachód, dzień/noc dla ikon godzinowych). |
| `indoor_name` | string | `Salon` | Etykieta pierwszego pokoju. |
| `indoor_temp` / `indoor_humid` | string | — | Czujniki pierwszego pokoju. |
| `indoor_battery` | string | — | Encja baterii czujnika z pierwszego pokoju (dopisuje „bateria 92 %” pod temperaturą). |
| `indoor2_name` | string | `Sypialnia` | Etykieta drugiego pokoju. |
| `indoor2_temp` / `indoor2_humid` | string | — | Czujniki drugiego pokoju. |
| `indoor2_battery` | string | — | Encja baterii czujnika z drugiego pokoju. |
| `forecast_hourly` / `forecast_daily` | string | — | Sensory z prognozą w atrybutach — tylko jeśli nie chcesz, żeby karta wołała `weather.get_forecasts`. |

### Wygląd

| Nazwa | Typ | Domyślnie | Opis |
|---|---|---|---|
| `view` | string | `station` | Który widok pokazuje karta: `station` („24 godziny” — nagłówek, wykres godzinowy i kafle czujników), `daily` („7 dni” — nagłówek, wykres dzienny i kafle statystyk) albo `sensors` (kafle czujników + stacja zewnętrzna). Działają też aliasy `hourly`/`24h` (dla `station`) i `week` (dla `daily`). Karta nie ma zakładek — widok wybierasz raz w konfiguracji i robisz osobny panel na każdy widok. |
| `show_seconds` | boolean | `true` | Sekundy na zegarze (ten sam duży krój, lekko przygaszone). |
| `show_sun` | boolean | `true` | Wschód i zachód słońca na pasku czujników. |
| `show_sparkline` | boolean | `true` | Wykresy 24 h w kaflach czujników (wymagają historii w Recorderze). |
| `hour_count` | number | `8` | Ile godzin na wykresie 24 h (3–12). |
| `day_count` | number | `7` | Ile dni w prognozie dziennej (1–7). |
| `chart_height` | number | `104` | Wysokość pola wykresu w px (skaluje się z wysokością panelu). |
| `temp_size` | number | `76` | Maksymalny rozmiar temperatury bieżącej w px. |
| `clock_size` | number | `148` | Maksymalny rozmiar zegara w px. |
| `font_size` | number | `14` | Bazowy rozmiar tekstu w px (pozostałe elementy skalują się od niego). |

Domyślne wartości są pod czytanie z 3 m. Zegar jest największym elementem i jest **pogrubiony**
(przy prawej krawędzi), temperatura bieżąca drugim i również **pogrubiona** (wycentrowana w lewym
obszarze nagłówka), pomiędzy nimi data, a kafle czujników mają powiększone wartości i opisy.
Pasek czujników ma 6 kafelków w jednym rzędzie (wysokość 52 px, ikony 29 px, wartości 22 px).
Wykresy automatycznie dobierają największą czcionkę etykiet temperatur i opadów, jaka mieści się
w kolumnach: przy 1024 × 600 to **24 px** przy 8 godzinach lub 5 dniach oraz **20 px**
przy 7 dniach (przy 9–12 godzinach czcionka zmniejsza się stopniowo).
Jeśli na Twoim panelu jest za dużo lub za mało miejsca, zmień `clock_size`, `temp_size`
i `chart_height` — reszta układu dostosowuje się sama.

Jednostki (°C, hPa, km/h) karta bierze z atrybutów encji pogody albo z `unit_of_measurement`
wybranego czujnika. Jednostka wiatru z prognozy jest brana z encji pogody.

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
- **Wysokość jest dobrem rzadkim.** Nagłówek HA i pasek boczny zjadają ~38 px wysokości i ~50 px
  szerokości. Kiosk daje karcie pełne 1024 × 600 px.

Przy 1024 × 600 (3 kafle czujników z wykresami 24 h i paskiem czujników) widok „24 godziny”
ma ~517 px wysokości, a z nagłówkiem HA zajmuje ~533 z 562 px dostępnych w podglądzie
(zapas ~29 px, brak przewijania). W kiosku ten sam widok zajmuje ~533 z 600 px (zapas ~67 px).
„7 dni” ma ~491 px, czyli ~507 px z nagłówkiem HA. Na 800 × 480 (5″) „24 godziny” zajmuje
~420 z 442 px użytecznych. Rozmiary są ograniczone od góry przez `vh`/`vw`: zegar
`min(clock_size, 20,5 vh, 13,5 vw)` (na węższych ekranach `11 vw`), temperatura
`min(temp_size, 13,5 vh, 9 vw)`, a odstępy, ikony, wykresy i kafle skalują się przez `--ps-u`
(`min(1 px, 0,1667 vh)`).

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

Jeśli po włączeniu kiosku karta jest za niska lub za wysoka, dostrój `chart_height`, `clock_size`,
`temp_size` i `font_size` — edytor pokazuje zmiany na żywo.

## Podgląd projektu (bez Home Assistanta)

`preview/index.html` to podgląd, który renderuje **prawdziwą kartę** z `dist/ha-weather-station.js`
w ramce `iframe` o dokładnej rozdzielczości panelu (dzięki temu `vh` i skala działają 1:1 jak
w Home Assistant). Nie łączy się z HA — dane pogody, prognoza i historia są symulowane.
Nad ramką są przyciski **800×480 / 1024×600 · 7″ / 1280×800**, przełącznik widoków
**24 godziny / 7 dni / Czujniki**, **Kiosk** i miernik mieszczenia się w wysokości.

Samą ramkę można też otworzyć bezpośrednio, np.
`preview/frame.html?view=station&kiosk=1` albo `preview/frame.html?view=daily&kiosk=0`.

Podgląd na żywo: <https://piotrum.github.io/ha-weather-station/preview/index.html>

## Czego nie ma w tej wersji

Radar opadów, ostrzeżenia meteo, łuk słońca i faza księżyca. Dopisuję je na życzenie.
