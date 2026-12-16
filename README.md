# Stacja pogodowa — dashboard Home Assistant

Ciemny panel ścienny na ekran 7″ 1024 × 600 px w układzie ze zdjęcia: karta bieżących warunków,
duży zegar z datą, wykres godzinowy z „pigułkami” temperatury + ikony i opady, prognoza 5-dniowa
oraz Twoje czujniki wewnętrzne.

## Co jest w paczce

| Plik | Do czego |
|---|---|
| `preview/index.html` | Podgląd wizualny (statyczny, dane demonstracyjne). Otwórz dwuklikiem w przeglądarce — nic nie instalujesz. |
| `pogoda-dashboard.yaml` | Gotowa konfiguracja dashboardu (3 widoki: Stacja / 5 dni / Czujniki). |
| `templates.yaml` | Sensory szablonowe z prognozą Met.no (godzinową i dzienną) — potrzebne do wykresów. |
| `themes/pogoda-panel.yaml` | Motyw HA pod panel 1024 × 600 / 169 ppi: mniejsze karty, ikony i typografia (sekcja 8). |
| `docs/preview/*.png` | Zrzuty makiety przy 1024 × 600 i 800 × 480 (niżej). |

Zakładki w podglądzie: **Stacja**, **5 dni**, **Czujniki**. Nad makietą są przyciski
**800×480 / 1024×600 · 7″ / 1280×800**, przełącznik **Kiosk** i **miernik mieszczenia się**, który
podaje, ile pikseli wysokości zajmuje widok i ile zostało zapasu. Makieta renderuje się dokładnie
w oknie wybranej rozdzielczości, z innymi rozmiarami ikon, wykresu i paddingów (sekcja 8).

## Zrzuty ekranu

Renderowane w Chromium z `preview/index.html` przy **1024 × 600 px** (panel 7″, 169 ppi), skala 2×
dla ostrości. To jest dokładnie ten układ, który zobaczysz na panelu — te same proporcje, paddingi
i rozmiary czcionek, tylko dane demonstracyjne.

**Stacja** — z nagłówkiem i paskiem bocznym HA (560 px na treść):

![Widok Stacja przy 1024 × 600](docs/preview/panel7-stacja.png)

**Stacja w kiosku** — bez pasków HA, pełne 600 px wysokości:

![Widok Stacja w trybie kiosk](docs/preview/panel7-kiosk-stacja.png)

**5 dni**:

![Widok 5 dni](docs/preview/panel7-5-dni.png)

**Czujniki**:

![Widok Czujniki](docs/preview/panel7-czujniki.png)

**Dla porównania 800 × 480** (preset `compact`, 5″):

![Widok Stacja przy 800 × 480](docs/preview/panel5-stacja.png)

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


## 8. Panel 7" 1024 × 600 (Raspberry Pi)

### Panel referencyjny

Ten wariant jest dostrojony pod konkretny ekran: **1024 × 600 px, 169 ppi** — czyli 6,06 × 3,55 cala
(przekątna 7"). Warto znać dwie konsekwencje tej gęstości:

- **1 px ≈ 0,150 mm**, czyli 1 mm ≈ 6,65 px. Gęstość 169 ppi jest 1,76× wyższa niż referencyjne
  96 ppi w CSS, więc tekst o tym samym numerze `px` jest tu fizycznie mniejszy niż na laptopie —
  dlatego liczby (temperatura, zegar) są duże, a etykiety nie schodzą poniżej ~11 px.
- **Wysokość jest dobrem rzadkim.** Nagłówek HA (38 px) i pasek boczny (50 px) zostawiają na treść
  ~974 × 560 px. Kiosk (bez pasków) daje pełne 1024 × 600 px. Cały dashboard jest tak policzony,
  żeby w obu wariantach obejść się **bez przewijania**.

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

### Podgląd: presety, kiosk i miernik

Nad makietą (nie w środku — żeby same nie zajmowały wysokości) są przyciski
**800×480 / 1024×600 · 7″ / 1280×800**, przełącznik **Kiosk** i **miernik mieszczenia się**.
Każdy preset to zestaw zmiennych CSS (`--temp-size`, `--clock-size`, `--chart`, `--pad`, `--gap`,
`--spark`, `--radius`, `--*-font`, `--side-w`, `--topbar-h`) — podmiana liczb w jednym miejscu
przeskalowuje całą makietę.

- **Kiosk** ukrywa w makiecie pasek boczny i nagłówek HA — dokładnie to, co robi `kiosk-mode`.
- **Miernik** podaje `zajęte / dostępne px` dla aktywnego widoku. Zielony = mieści się, czerwony =
  treść się przewija. To jest ten sam pomiar, którym strojone były wartości poniżej.

Zmierzone zapasy (widok **Stacja**, reszta widoków ma ich znacznie więcej):

| Preset | Z nagłówkiem HA | Kiosk |
|---|---|---|
| 800 × 480 | 435 / 448 px (13 px zapasu) | 435 / 478 px (43 px) |
| **1024 × 600 · 7″** | **536 / 560 px (24 px)** | **536 / 598 px (62 px)** |
| 1280 × 800 | 719 / 750 px (31 px) | 719 / 798 px (79 px) |

Jeśli miernik pokaże u Ciebie inną liczbę `dostępne` niż w tabeli, to znaczy, że przeglądarka na
panelu skaluje stronę — patrz „Skalowanie w przeglądarce" niżej.

### Motyw `pogoda-panel`

1. Zapisz `themes/pogoda-panel.yaml` jako `/config/themes/pogoda-panel.yaml`.
2. W `configuration.yaml`:

   ```yaml
   frontend:
     themes: !include_dir_merge_named themes
   ```

3. Restart HA, potem **na panelu**: Profil (nazwa użytkownika w pasku bocznym) → **Motyw** →
   `pogoda-panel`. Motyw jest per użytkownik, więc telefon i komputer zostają bez zmian.

Co robi: `--ha-card-padding-scale: 0.6`, `--mdc-icon-size: 17px`, typografia pod 169 ppi
(`--ha-font-size-m: 12.5px`, `-l: 14px`, `-xl: 17px`), niższy nagłówek (38 px), promień kart 13 px
i kolory z makiety. Wartości są zsynchronizowane z presetem `panel7` w podglądzie.

### Co jeszcze zostało dostrojone pod 600 px

W `pogoda-dashboard.yaml` (inaczej karty same zjadają wysokość):

| Ustawienie | Było | Jest | Dlaczego |
|---|---|---|---|
| `.clock { font-size }` | 78 px | 54 px | 78 px + data + wiersz metadanych nie mieścił się w 600 px |
| wykres godzinowy `chart.height` | 200 px | 118 px | pole wykresu + etykiety godzin + pigułki = 118 px |
| wykres 5-dniowy `chart.height` | 230 px | 196 px | zostawia miejsce na 3 karty statystyk pod spodem |
| `border-radius` kart (`card_mod`) | 18 px | 13 px | zgodność z motywem i mniejszą kartą |

### Skalowanie w przeglądarce (najczęstsza pułapka)

Panel 1024 × 600 ma sens tylko wtedy, gdy przeglądarka oddaje stronie **1024 px szerokości**.
Sprawdź to na panelu w konsoli (`window.innerWidth`) albo po prostu odczytaj `dostępne` z miernika:

- `dostępne ≈ 560` przy 1024 × 600 → jest idealnie (nagłówek HA widoczny).
- `dostępne ≈ 598` → tryb kiosk, też dobrze.
- `dostępne` wyraźnie mniejsze (np. 430) → przeglądarka skaluje stronę (zoom ≠ 100 %). W Fully
  Kiosk Browser ustaw *Web content zoom* 100 %, a w Chromium nie podnoś
  `--force-device-scale-factor` powyżej 1 — inaczej 1024 px fizyczne zamieni się w ~585 px CSS
  i dashboard będzie musiał się przewijać.

### Dopieszczenie pojedynczych kart

Gdy motyw to za mało (np. za duży zegar albo etykiety na wykresie), dopisz `card_mod` do karty:

```yaml
card_mod:
  style: |
    ha-card { --mdc-icon-size: 15px; }
    .clock { font-size: 48px; }
    .apexcharts-datalabel { font-size: 10px; }
```

Zwiększasz `--chart` w podglądzie → tę samą wartość wpisz w `chart.height` karty, żeby makieta
i HA zostały spójne.

### Kiosk na panelu

- `kiosk-mode` (HACS) albo `browser_mod`: ukrycie paska bocznego i nagłówka daje ~38 px więcej
  wysokości i 50 px więcej szerokości.
- Fully Kiosk Browser: *Web content zoom* 100 %, *Fullscreen*, wyłączony wygaszacz.
- Adres z sekcji 5A: `http://<twoj-ha>:8123/pogoda-stacja/0`.

## Czego nie ma w tej wersji

Radar opadów, ostrzeżenia meteo, łuk słońca i faza księżyca — nie były wybrane. Dopisuję je na życzenie.
