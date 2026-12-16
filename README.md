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

Zakładki w podglądzie: **Stacja**, **5 dni**, **Czujniki**.

## 1. Podgląd

Otwórz `preview/index.html` w przeglądarce. Zegar chodzi na żywo, reszta to dane przykładowe.
Podgląd nie łączy się z Home Assistantem — po wgraniu YAML-a identyczny układ renderują karty HA.

## 2. Karty HACS

Zainstaluj przez HACS → Frontend:

- `clock-weather-card` (karta pogody + zegar + prognoza dzienna)
- `weather-chart-card` (wykres godzinowy: ikony, temperatura, opady)
- `mini-graph-card` (wykresy czujników wewnętrznych)
- `apexcharts-card` (zakres min/max na 5 dni)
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

Dashboard → **Edytuj** → menu (⋮) → **Edytor surowy** → wklej całość `pogoda-dashboard.yaml` → Zapisz.

## 6. Jeśli któraś opcja karty nie zadziała

Karty z HACS zmieniają nazwy opcji między wersjami. Jeśli po zapisaniu karta pokaże błąd
„unknown option”, usuń tylko tę jedną linię — reszta zostaje. Najczęściej dotyczy to
`show_main` / `show_precipitation` w `weather-chart-card`.

### Wariant zapasowy wykresu godzinowego (bez weather-chart-card)

Wklej jako zwykłą kartę, zamiast `custom:weather-chart-card`:

```yaml
type: custom:apexcharts-card
graph_span: 8h
span:
  start: hour
  offset: "-1h"
header:
  show: false
now:
  show: true
  color: "#f0b74f"
series:
  - entity: sensor.met_no_prognoza_godzinowa
    name: Temperatura
    type: line
    curve: stepline
    stroke_width: 2
    color: "#7f93a8"
    show:
      datalabels: true
    data_generator: |
      return entity.attributes.forecast
        .filter((f) => new Date(f.datetime) >= new Date(new Date().setMinutes(0, 0, 0)))
        .slice(0, 9)
        .map((f) => [new Date(f.datetime).getTime(), f.temperature]);
apex_config:
  dataLabels:
    enabled: true
    background:
      enabled: true
      borderRadius: 4
      foreColor: "#e4eefa"
      borderWidth: 1
      borderColor: "#7e91a6"
    style:
      fontSize: 11px
  grid:
    show: false
  xaxis:
    labels:
      datetimeFormatter:
        hour: "HH:mm"
```

Ikony pogody i opady pod osią daje `weather-chart-card`; w wariancie apexcharts zostaje sam
wykres z wartościami.

## 7. Tablet na ścianie

- **Fully Kiosk Browser** (Android) albo `browser_mod`: tryb kiosk, ukryj pasek boczny i górny.
- Motyw ciemny: Profil → Motyw → ciemny; dashboard nie ustawia własnego motywu, żeby nie
  nadpisywać Twojego.
- 1024 × 600: układ jest dwukolumnowy u góry i pełnej szerokości u dołu — dokładnie jak na zdjęciu.
- Wyłącz wygaszanie ekranu i ustaw odświeżanie strony po restarcie HA.

## Czego nie ma w tej wersji

Radar opadów, ostrzeżenia meteo, łuk słońca i faza księżyca — nie były wybrane. Dopisuję je na życzenie.
