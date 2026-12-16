# Stacja pogodowa — dashboard Home Assistant

Ciemny panel na tablet ścienny (1024 × 600) w układzie ze zdjęcia: karta bieżących warunków,
duży zegar z datą, wykres godzinowy z „pigułkami” temperatury + ikony i opady, prognoza 5-dniowa
oraz Twoje czujniki wewnętrzne.

## Co jest w paczce

| Plik | Do czego |
|---|---|
| `preview/index.html` | Podgląd wizualny (statyczny, dane demonstracyjne). Otwórz dwuklikiem w przeglądarce — nic nie instalujesz. |
| `pogoda-dashboard.yaml` | Gotowa konfiguracja dashboardu (3 widoki: Stacja / 5 dni / Czujniki). |
| `templates.yaml` | Sensory szablonowe z prognozą Met.no (godzinową i dzienną) — potrzebne do wykresów. |
| `themes/pogoda-panel.yaml` | Motyw dla małego ekranu dotykowego: mniejsze karty, ikony i typografia (sekcja 8). |

Zakładki w podglądzie: **Stacja**, **5 dni**, **Czujniki**. Obok zakładek są przyciski
**800×480 / 1024×600 / 1280×800** — makieta renderuje się wtedy dokładnie w takim oknie, z innymi
rozmiarami ikon, wykresu i paddingów (sekcja 8).

## 1. Podgląd

Otwórz `preview/index.html` w przeglądarce. Zegar chodzi na żywo, reszta to dane przykładowe.
Podgląd nie łączy się z Home Assistantem — po wgraniu YAML-a identyczny układ renderują karty HA.

Podgląd jest **makietą**: odtwarza układ, kolory i wykresy, ale nie renderuje prawdziwych kart
Lovelace (to web components HA, które potrzebują backendu i Twoich encji). Wierny podgląd 1:1
dostajesz dopiero w Home Assistancie — patrz sekcja 5A.

## 2. Karty HACS

Zainstaluj przez HACS → Frontend:

- `clock-weather-card` (karta pogody + zegar + prognoza dzienna)
- `apexcharts-card` (wykres godzinowy jako ciągła linia + zakres min/max na 5 dni)
- `mini-graph-card` (wykresy czujników wewnętrznych)
- `weather-chart-card` (opcjonalnie — tylko jeśli chcesz ikony pogody i opady pod osią)
- `card-mod` (zaokrąglenia i ciemne tło; opcjonalnie — bez niego dashboard też działa, tylko wygląda bardziej domyślnie)

Po instalacji: **Ustawienia → Pulpit → Przeładuj**.

## 3. Prognoza godzinowa i dzienna

Met.no (wbudowana integracja **Forecast**) jest darmowe i nie wymaga klucza API. Jego encja
`weather` nie udostępnia prognozy bezpośrednio w atrybutach, dlatego `templates.yaml` tworzy dwa
sensory z prognozą w atrybutach.

1. Zapisz `templates.yaml` jako `/config/templates.yaml`.
2. W `configuration.yaml` dodaj:

   ```yaml
   template: !include templates.yaml
   ```

3. Sprawdź konfigurację i zrestartuj HA.
4. Powstaną: `sensor.met_no_prognoza_godzinowa` i `sensor.met_no_prognoza_dzienna`.

Alternatywy dla Met.no: **Open-Meteo** (HACS, darmowe, bez klucza, ma prognozę godzinową) albo
Twoja stacja (Ecowitt / Weather Underground / Ambient / Tempest) — wtedy bieżące wartości pochodzą
z czujników, a prognoza nadal z Met.no.

## 4. Podmień encje

W `pogoda-dashboard.yaml` wyszukaj `ZMIEN` (Ctrl+F) i uzupełnij:

| Encja w pliku | Co wpisać |
|---|---|
| `weather.forecast_dom` | Twoja encja pogody (`Narzędzia deweloperskie → Stany → weather.`) |
| `sensor.temperatura_zewnetrzna` | czujnik temperatury zewnętrznej (stacja) |
| `sensor.wilgotnosc_zewnetrzna` | czujnik wilgotności zewnętrznej |
| `sensor.temperatura_salon` | czujnik temperatury wewnątrz |
| `sensor.wilgotnosc_salon` | czujnik wilgotności wewnątrz |
| `sensor.temperatura_sypialnia` | drugi czujnik wewnętrzny (opcjonalnie) |
| `sensor.met_no_prognoza_godzinowa` / `_dzienna` | zostaw, jeśli sensorom z pkt. 3 nie zmienisz nazw |

Widok 1 używa `temperature_sensor` i `humidity_sensor` w karcie pogody — dzięki temu obok
prognozy widzisz odczyt z **Twojego** czujnika, nie z modelu.

## 5. Wgranie dashboardu

### A. Prawdziwy Lovelace (tryb YAML) — wierny podgląd 1:1

Ten wariant renderuje dashboard dokładnie tak, jak zrobi to Home Assistant, bo renderuje go sam
frontend HA. Plik zostaje jeden: skopiuj `pogoda-dashboard.yaml` do `/config/pogoda-dashboard.yaml`
i dopisz w `configuration.yaml`:

```yaml
lovelace:
  mode: storage          # pozostałe dashboardy zostają edytowalne z UI
  dashboards:
    pogoda-stacja:
      mode: yaml
      title: Stacja pogodowa
      icon: mdi:weather-partly-cloudy
      show_in_sidebar: true
      filename: pogoda-dashboard.yaml
```

Potem **Narzędzia deweloperskie → YAML → Sprawdź konfigurację**, restart HA i wejdź na:

- komputer: `http://<twoj-ha>:8123/pogoda-stacja/0`
- iPad / tablet: `http://<twoj-ha>:8123/pogoda-stacja/0?kiosk` (ukrycie paska bocznego wymaga karty
  `kiosk-mode` lub `browser_mod`; bez nich widok i tak otworzy się na pełnym ekranie po „Dodaj do
  ekranu początkowego”)

Uwaga: w trybie YAML zmiany robisz **tylko w pliku** — edytor z UI nie zapisze tych widoków.

### B. Szybki wklejony dashboard (tryb storage)

Dashboard → **Edytuj** → menu (⋮) → **Edytor surowy** → wklej całość `pogoda-dashboard.yaml` → Zapisz.
Wygodne do eksperymentów, ale wersje rozjeżdżają się z plikiem w repo.

## 6. Wykres godzinowy — ciągła linia i co można zmienić

Wykres godzinowy to `custom:apexcharts-card` z serią `type: area` i `curve: smooth`, dlatego
temperatura rysuje się jako jedna ciągła linia (jak na wykresach czujników z `mini-graph-card`),
a wartości siedzą w pigułkach przy punktach. Opady to druga seria (`type: line`) na ukrytej osi.

Co warto pokręcić:

| Opcja | Efekt |
|---|---|
| `graph_span: 8h` | szerokość okna czasu (np. `12h`, `24h`) |
| `curve: smooth` | linia gładka; `curve: straight` daje odcinki, `curve: stepline` schodki |
| `type: area` | wypełnienie pod linią; `type: line` zostawia samą kreskę |
| `show: datalabels: true` | pigułki z wartościami przy punktach |
| `fill.gradient.opacityFrom` | intensywność wypełnienia (0 – brak, 1 – pełne) |

### Jeśli chcesz z powrotem ikony pogody pod osią

Dołóż drugą kartę pod wykresem — `weather-chart-card` renderuje godziny, ikony i opady
w milimetroch:

```yaml
type: custom:weather-chart-card
entity: weather.forecast_dom
show_main: false
show_temperature: false
show_precipitation: true
```

Jeśli któraś opcja karty nie istnieje w Twojej wersji, usuń tylko tę linię — reszta zostaje.

## 7. Tablet na ścianie

- **Fully Kiosk Browser** (Android) albo `browser_mod`: tryb kiosk, ukryj pasek boczny i górny.
- Motyw ciemny: Profil → Motyw → ciemny; dashboard nie ustawia własnego motywu, żeby nie
  nadpisywać Twojego.
- 1024 × 600: układ jest dwukolumnowy u góry i pełnej szerokości u dołu — dokładnie jak na zdjęciu.
- Wyłącz wygaszanie ekranu i ustaw odświeżanie strony po restarcie HA.


## 8. Mały ekran dotykowy (Raspberry Pi)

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

`virtual_size` podaje `szerokość,wysokość` w pikselach — to wartość, pod którą dobieramy skalę.

### Motyw `pogoda-panel`

1. Zapisz `themes/pogoda-panel.yaml` jako `/config/themes/pogoda-panel.yaml`.
2. W `configuration.yaml`:

   ```yaml
   frontend:
     themes: !include_dir_merge_named themes
   ```

3. Restart HA, potem **na panelu**: Profil (nazwa użytkownika w pasku bocznym) → **Motyw** →
   `pogoda-panel`. Motyw jest per użytkownik, więc telefon i komputer zostają bez zmian.

Co robi: `--ha-card-padding-scale: 0.65`, `--mdc-icon-size: 18px`, mniejsza typografia
(`--ha-font-size-*`), niższy nagłówek (44 px), promień kart 14 px i kolory z makiety.

### Dopieszczenie pojedynczych kart

Gdy motyw to za mało (np. za duży zegar albo etykiety na wykresie), dopisz `card_mod` do karty:

```yaml
card_mod:
  style: |
    ha-card { --mdc-icon-size: 16px; }
    .clock { font-size: 54px; }
    .apexcharts-datalabel { font-size: 10px; }
```

Na ekranie 800 × 480 zegar z sekundami bywa zbyt szeroki — wtedy w karcie zegara usuń sekundy,
ustaw `time_format: 24` i zmniejsz `.clock`, albo przenieś zegar nad kartę pogody (jeden wiersz
`type: grid`, `columns: 1`).

### Kiosk na tablecie

- `kiosk-mode` (HACS) albo `browser_mod`: ukrycie paska bocznego i nagłówka zostawia ~40 px
  więcej wysokości, co na 480 px ma znaczenie.
- Fully Kiosk Browser: *Web content zoom* 100 %, *Fullscreen*.
- Adres z sekcji 5A: `http://<twoj-ha>:8123/pogoda-stacja/0`.

## Czego nie ma w tej wersji

Radar opadów, ostrzeżenia meteo, łuk słońca i faza księżyca — nie były wybrane. Dopisuję je na życzenie.
