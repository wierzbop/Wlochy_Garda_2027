# 🇮🇹 Włochy & Chorwacja 2027 – Planer Wyjazdu, Porównywarka Kempingów i Menedżer Rezerwacji

Kompleksowa aplikacja webowa wspomagająca organizację, logistykę, optymalizację kosztową oraz bieżące zarządzanie rezerwacjami i budżetem wakacyjnego wyjazdu do Włoch i Chorwacji (Jezioro Garda, Wenecja/Adriatyk, Piza/Toskania, Istria) w terminie **18.06 – 04.07.2027**.

🌐 **Wersja live (GitHub Pages):** [https://wierzbop.github.io/Wlochy_Garda_2027/](https://wierzbop.github.io/Wlochy_Garda_2027/)

---

## 🎯 Założenia Logistyczne i Profil Grupy

- **Uczestnicy:** 2 zaprzyjaźnione rodziny, łącznie 8 osób (4 dorosłych + 4 dzieci).
- **Pojazdy:** 2 samochody osobowe.
- **Punkt startu i mety:** Piastów / Pruszków (woj. mazowieckie, węzeł A2/S2/A1).
- **Zakwaterowanie:** 2 niezależne, w pełni wyposażone domki holenderskie (mobile home) 2- lub 3-sypialniowe z klimatyzacją, aneksem kuchennym i zadaszonym tarasem.
- **Formuły podróży:**
  - **Trasa 2-etapowa (Objazdowa):**
    - **Wariant A:** Jezioro Garda (6 nocy) ➔ A15/Cisa (~275 km) ➔ Piza & Wybrzeże Toskanii (8 nocy) ➔ powrót z Pizy (~1 480 km).
    - **Wariant B:** Jezioro Garda (6 nocy) ➔ autostrada A4 (~160 km) ➔ Wenecja & Riwiera Adriatyku (8 nocy) ➔ powrót z Wenecji (~1 240 km).
    - **Wariant C:** Jezioro Garda (6 nocy) ➔ Triest/Słowenia (~350 km) ➔ Chorwacja · Istria (8 nocy) ➔ powrót z Istrii (~1 240 km).
  - **Pobyt stacjonarny 1-etapowy:** Pełne 10–14 nocy spędzane wyłącznie nad Jeziorem Garda (dojazd i powrót: 2 × ~1 315 km).
- **Harmonogram tranzytu:** Start w piątek 18.06.2027 o 21:30 z Piastowa, dojazd nad Gardę w sobotę w oknie 12:00–14:00 (omijanie porannych korków i gotowość na odbiór kluczy o 15:00). Powrót z Włoch/Chorwacji w sobotę wieczorem, przyjazd do Polski w niedzielę przed południem.

---

## 🚀 Kluczowe Funkcjonalności Aplikacji

### 1. Interaktywny Kreator Planu i Dynamiczny Planer Tras (`js/wizard.js`)
- Dynamiczny kreator z wyszukiwarką regionów (`#wz-region-search`), przyciskami szybkich pętli (*Balaton ➔ Istria*, *Garda ➔ Bari* itp.) oraz podglądem na żywo estymowanych kilometrów, winiet i paliwa.
- **Jednoliniowy pasek kontrolny (`.control-bar-single-line`):** Ujednolicony układ opcji na wszystkich podstronach – od lewej selektor długości pobytu, pośrodku standard domku Eurocamp, po prawej estymacja kosztów i kurs walut NBP.

### 2. Porównywarka Cen i Standardów Eurocamp vs Booking.com
- Prezentacja stawek dla 4 standardów Eurocamp: **Classic (-12%)**, **Comfort ⭐ (Rekomendowany Sweet Spot, -6%)**, **Azure Lounge (1.0x)** oraz **Premium (+25%)**.
- Model sezonowości (`getStageDatesAndSeason`): dynamiczne ważenie stawek z uwzględnieniem skoku cenowego po 25 czerwca (+18%) i w lipcu (+45%).
- Wyliczanie szacowanych oszczędności przy wczesnej rezerwacji hurtowej u touroperatorów vs stawki bezpośrednie na Booking.com.
- Generowanie bezpośrednich linków do rezerwacji z automatycznie przekazywanymi parametrami check-in i check-out powiązanymi z datą zakończenia Etapu 1 na Gardzie.

### 3. Interaktywne Mapy Kwaterunku (Leaflet.js)
- Precyzyjne lokalizacje kempingów z numeracją pinezek, kartami bocznymi i dymkami popup zawierającymi pełne wyliczenie kosztów dla 1 i 2 domków.

### 4. Algorytm Scoringu Opłacalności (Ranking)
- Wyjściowa pula 100 pkt. Kary za ukryte opłaty (obowiązkowe sprzątanie, zamrożenie kaucji), bonusy za darmową klimatyzację, parki wodne w cenie i bezpośredni dostęp do plaż.

### 5. Logistyka Trasy, Paliwa i Opłat Drogowych (`js/routing.js`)
- Asystent ETA klasyfikujący godziny przyjazdu (okna zatorów, szczyt turnusowy, cisza nocna na kempingu).
- Silnik `TripRouting` dynamicznie wyliczający odległości geodezyjne (Haversine), czas tranzytu, opłaty drogowe i koszty paliwa dla dowolnej pętli 2-etapowej lub pobytu stacjonarnego.
- **Skalowalna macierz tras:** Automatyczne mapowanie relacji między wszystkimi $N$ regionami w `REGIONS_DATA` ($N \times (N-1)$ transferów). Zapewnia natychmiastową obsługę nowo dodanych kierunków (np. Grecja, Holandia, Dania).
- Kalkulator paliwa dla pełnej pętli (~3 070 – 3 115 km) oraz koszty winiet (Czechy, Austria) i bramek autostradowych (Włochy).
- Przewodnik oszczędnego tankowania (omijanie drogich stacji autostradowych w Austrii i Czechach, zjazdy miejskie w Villach/Arnoldstein, tankowanie wyłącznie *Self* we Włoszech).

### 6. Menedżer Rzeczywistych Rezerwacji (`rezerwacje.html`)
- Wprowadzanie potwierdzonych kempingów (z bazy lub spoza listy), numerów voucherów, standardów i operatorów.
- Rozliczanie rzeczywistych kosztów noclegów w EUR/PLN, wpłaconych zaliczek, terminów dopłat, opłat dodatkowych oraz kosztów transportu i polisy ubezpieczeniowej na rodzinę.
- **Tryb szacunków wg metodologii vs rezerwacja:** automatyczne wyliczanie stawek wg bazy wiedzy dopóki nie wprowadzono numeru rezerwacji/vouchera.
- **Automatyczne rozszerzenie na pełny urlop:** wyłączenie 2. etapu automatycznie rozszerza pobyt w domku 1 do pełnych 14 nocy (19.06 – 03.07) wraz z walidacją spójności dat i nocy w czasie rzeczywistym.
- **Dynamiczne odliczanie terminu dopłaty:** adaptacyjny alert (zielony/żółty/czerwony) wyliczający liczbę dni pozostałych do terminu uregulowania reszty kwoty.
- **Dashboard z priorytetem 1 rodziny (1 domek + 1 auto + polisa):** rozbicie kosztu na 1 osobę na *Tylko noclegi (domek)* oraz *Łącznie (z transportem i polisą)* z wyborem liczby osób (2, 3, 4, 5) oraz jednoczesnym porównaniem wariantów 3 os. vs 4 os.
- **Kopia zapasowa (Backup JSON):** przyciski eksportu i importu pełnego stanu planera do pliku `.json`.
- Autozapis w `localStorage` oraz funkcja generowania i kopiowania gotowego raportu na WhatsApp.

### 7. Automatyczny Monitoring Kursu EUR/PLN (NBP)
- Codzienny workflow GitHub Actions (`.github/workflows/update_prices.yml`) pobierający oficjalny kurs średni z API NBP Tabela A i zapisujący snapshot do `data/live_prices.json` oraz `data/prices_history.json`.
- Dynamiczny fallback w przeglądarce bezpośrednio do endpointu NBP w przypadku pracy offline / lokalnej.

---

## 📂 Struktura Projektu

```text
├── index.html                   # Entry point z natychmiastowym przekierowaniem
├── garda_kempingi_2027_1.html   # Widok regionu: Jezioro Garda
├── pisa.html                    # Widok regionu: Piza & Wybrzeże Toskanii
├── venice.html                  # Widok regionu: Wenecja & Riwiera Adriatyku
├── istria.html                  # Widok regionu: Chorwacja (Półwysep Istria)
├── sardynia.html                # Widok regionu: Sardynia (opcja zawieszona)
├── ai_integracja.html           # Generator i analiza integracji z AI (Gemini Flash 0 zł)
├── katalog_regionow.html        # Baza wiedzy i katalog regionów (CORE + AI)
├── regions/                     # Podkatalog ze zdeployowanymi podstronami kierunków alternatywnych / AI
│   ├── austria_karyntia_jeziora.html  # Austria (Faaker See / Hermagor)
│   ├── balaton.html                   # Węgry (Jezioro Balaton)
│   ├── bari_apulia.html               # Włochy (Wybrzeże Bari & Monopoli)
│   ├── lazurowe_wybrzeze.html         # Francja (Fréjus / Lazurowe Wybrzeże)
│   ├── slowenia_bled.html             # Słowenia (Jezioro Bled)
│   ├── szwajcaria-maggiore.html       # Szwajcaria (Jezioro Maggiore)
│   └── wlochy_apulia.html             # Włochy (Apulia / Brindisi)
├── rezerwacje.html              # Menedżer rzeczywistych rezerwacji i kosztów
├── metodologia_cen.html         # Raport metodologiczny, benchmarki i status NBP
├── staticwebapp.config.json     # Konfiguracja Azure Static Web Apps (routing i nagłówki)
├── README.md                    # Niniejsza dokumentacja ogólna
├── GEMINI.md                    # Szczegółowa dokumentacja techniczno-architektoniczna
├── css/
│   └── style.css                # Wspólny arkusz stylów, komponenty i responsywność
├── js/
│   ├── data.js                  # Model danych kempingów, parametrów tras i opłat
│   ├── routing.js               # Silnik kalkulacji tras, odległości geodezyjnych, opłat i paliwa
│   ├── wizard.js                # Kreator planu wyjazdu, wyszukiwarka regionów i podgląd na żywo
│   ├── app.js                   # Główny silnik aplikacji, filtry, Leaflet, modal wizard
│   └── bookings.js              # Silnik formularza i kalkulatora rezerwacji
├── data/
│   ├── live_prices.json         # Dzienny snapshot cenowy i kursu EUR/PLN
│   └── prices_history.json      # Chronologiczne archiwum notowań kursów
├── scripts/
│   ├── ai_generate_route.js     # Generator macierzy tras, transferów i analiz logistycznych AI
│   └── fetch_prices.js          # Skrypt Node.js odpytujący API NBP (dla GitHub Actions)
└── .github/workflows/
    ├── update_prices.yml        # Aktualizacja kursów NBP w dni robocze (11:30 UTC / po publikacji)
    └── link_health_check.yml    # Cotygodniowy health-check linków kempingów (poniedziałki 06:00 UTC)
```

---

## 🛠️ Technologie

- **Frontend:** Czysty Vanilla JavaScript (ES6+), semantyczny HTML5, nowoczesny CSS3 (Grid, Flexbox, CSS Variables).
- **Mapy:** Leaflet.js z podkładem Esri World Street Map.
- **Format danych:** JSON.
- **API Zewnętrzne:** Narodowy Bank Polski (NBP Web API).
- **CI/CD & Hosting:** GitHub Actions (CRON), GitHub Pages / Azure Static Web Apps.

---

## 💻 Uruchomienie Lokalne

Projekt nie wymaga instalowania żadnych zależności npm do działania w przeglądarce:

1. Sklonuj repozytorium:
   ```bash
   git clone https://github.com/wierzbop/Wlochy_Garda_2027.git
   cd Wlochy_Garda_2027
   ```
2. Otwórz plik `index.html` w dowolnej przeglądarce lub uruchom lokalny serwer HTTP (np. wtyczką *Live Server* w VS Code lub przez Pythona):
   ```bash
   python -m http.server 8000
   ```
   i wejdź na `http://localhost:8000`.

3. *(Opcjonalnie)* Test ręcznego pobierania kursów NBP przez Node.js:
   ```bash
   node scripts/fetch_prices.js
   ```

---

## 🤖 Obsługa GitHub Actions przez GitHub CLI (`gh`)

### 1. Instalacja w systemie Windows
```powershell
winget install --id GitHub.cli
```

### 2. Konfiguracja PATH i firmowego Proxy w Git Bash (`~/.bashrc`)
W środowisku firmowym (np. Polsat Plus) ruch konsolowy wymaga przekierowania na bramę ProxySG oraz dopisania ścieżki instalacyjnej `gh`:
```bash
echo 'export PATH="$PATH:/c/Program Files/GitHub CLI"' >> ~/.bashrc
echo 'export HTTP_PROXY="http://proxysg.corp.plusnet:80"' >> ~/.bashrc
echo 'export HTTPS_PROXY="http://proxysg.corp.plusnet:80"' >> ~/.bashrc
source ~/.bashrc
```

### 3. Jednorazowe logowanie
```bash
gh auth login
```
Wybierz: `GitHub.com` ➔ `HTTPS` ➔ `Set up gh as your Git credential helper` ➔ `Login with a web browser`. Wklej wyświetlony kod jednorazowy w przeglądarce.

### 4. Wywoływanie zadań i podgląd logów w terminalu
- **Ręczne uruchomienie pobierania kursów NBP:**
  ```bash
  gh workflow run update_prices.yml --ref main
  ```
- **Ręczne uruchomienie walidacji linków kempingów:**
  ```bash
  gh workflow run link_health_check.yml --ref main
  ```
- **Podgląd ostatnich uruchomień workflow:**
  ```bash
  gh run list --workflow=update_prices.yml
  ```
- **Szczegóły wykonania i logi konkretnego zadania:**
  ```bash
  gh run view <RUN_ID>          # skrótowy status i lista zadań
  gh run view <RUN_ID> --log    # pełne logi w konsoli
  gh run view <RUN_ID> --web    # otwarcie widoku w przeglądarce
  ```

---

## 📋 Przechowywanie Danych Użytkownika (`localStorage`)

Aplikacja działa w pełni po stronie klienta – wszystkie wybory (standardy, długości pobytów, dane wpisane w formularzu rezerwacji) są bezpiecznie zapamiętywane w pamięci przeglądarki pod kluczami:
- `trip_actual_bookings_data` – stan formularza rzeczywistych rezerwacji.
- `trip_wizard_completed` – flaga zakończenia konfiguracji początkowej.
- `trip_multi_stage_enabled`, `trip_total_vacation_nights`, `trip_stage1_region`, `trip_stage2_region`, `trip_route_plan`, `trip_stage1_nights`, `trip_stage2_nights` – konfiguracja etapów i regionów podróży.
- `eurocamp_tier` – preferowany standard domku.
- `nbp_eur_rate` – ostatnio pobrany kurs walutowy.

### 🔒 Prywatność i Niezależność Konfiguracji (Wielodostępność bez Logowania)
- **Dlaczego Jan nie widzi danych Tomka ani Pawła?** Aplikacja działa w modelu *Local-First / Zero-Backend*. Wszystkie parametry (długości etapów, stawki paliwa, standardy, wpisane zaliczki i numery voucherów) zapisują się **wyłącznie w lokalnej pamięci podręcznej przeglądarki danego urządzenia**.
- **Brak centralnej bazy danych:** Strona jest serwowana statycznie. Serwer nie zbiera ani nie składuje danych formularzy – każdy użytkownik na swoim telefonie lub komputerze posiada w 100% niezależny egzemplarz planera.
- **Kiedy dane mogłyby się wymieszać?** Wyłącznie w sytuacji, gdy dwie osoby usiądą do tego samego fizycznego komputera i otworzą tę samą przeglądarkę na wspólnym profilu. Aby tego uniknąć, wystarczy używać własnych telefonów lub odrębnych profili przeglądarki.
- **Uwaga na tryb incognito:** Otwarcie strony w oknie prywatnym powoduje usunięcie wpisanych danych po zamknięciu karty. Zaleca się korzystanie ze zwykłego okna.
- **Wymiana ustaleń między rodzinami:** Gotowe parametry i podsumowanie kosztów można przekazać drugiej rodzinie jednym kliknięciem za pomocą przycisku **„📲 Kopiuj podsumowanie na WhatsApp”** w menedżerze rezerwacji.

---

## 🧭 Obsługa Generatorów AI i Macierzy Tras z Konsoli (CLI)

Aplikacja umożliwia lokalne generowanie nowych destynacji oraz zarządzanie macierzą połączeń tranzytowych przy użyciu darmowych modeli Gemini Flash (0 zł):

### 1. Generowanie nowego regionu (np. Grecja, Holandia, Dania)
```bash
# Skrypt zapyta o klucz API z bezpiecznym maskowaniem gwiazdkami (*):
node scripts/ai_add_region.js "Grecja Półwysep Chalkidiki" --save
```

### 2. Generowanie i aktualizacja Pełnej Macierzy Tras ($N \times (N-1)$)
```bash
# 1. Podgląd listy wszystkich dostępnych relacji w konsoli:
node scripts/ai_generate_route.js --matrix

# 2. Błyskawiczny zapis pełnej macierzy relacji korytarzowych do js/data.js:
node scripts/ai_generate_route.js --full-matrix --save

# 3. Wzbogacenie opisów tras przez Gemini Flash (bezpieczne maskowanie klucza gwiazdkami, ochrona limitu 15 RPM):
node scripts/ai_generate_route.js --full-matrix --ai-enrich --limit=5
```

---

## 📄 Licencja

Projekt prywatny stworzony na potrzeby organizacji wyjazdu rodzinnego.