# Dokumentacja Techniczna: Włochy & Chorwacja 2027 – Planer Wyjazdu i Porównywarka Kempingów

Niniejszy dokument stanowi wyczerpującą dokumentację techniczną i biznesową aplikacji internetowej wspomagającej organizację, kalkulację budżetu i logistykę wyjazdu wakacyjnego do Włoch i Chorwacji w czerwcu/lipcu 2027 roku.

---

## 1. Założenia Biznesowe i Logistyczne

1. **Cel i Profil Wyjazdu:**
   - **Uczestnicy:** 2 zaprzyjaźnione rodziny, łącznie 8 osób (4 dorosłych + 4 dzieci).
   - **Zakwaterowanie:** 2 niezależne domki holenderskie (mobile home) 2- lub 3-sypialniowe z klimatyzacją i zadaszonym tarasem.
   - **Punkt startu i mety:** Piastów / Pruszków (woj. mazowieckie, węzeł A2/S2/A1).
   - **Okres wyjazdu:** Druga połowa czerwca / początek lipca 2027 roku.
2. **Elastyczne Formuły Urlopu:**
   - **Pętla 2-etapowa (`isMultiStageEnabled = true`):**
     - **Trasa A:** `Jezioro Garda (Etap 1)` ➔ `Transfer A15/Cisa (~275 km)` ➔ `Piza / Wybrzeże Toskanii (Etap 2)` ➔ `Powrót z Pizy (~1 480 km)`.
     - **Trasa B:** `Jezioro Garda (Etap 1)` ➔ `Transfer A4 (~160 km)` ➔ `Wenecja / Cavallino (Etap 2)` ➔ `Powrót z Wenecji (~1 240 km)`.
     - **Trasa C:** `Jezioro Garda (Etap 1)` ➔ `Transfer przez Triest/Słowenię (~350 km)` ➔ `Chorwacja / Istria (Etap 2)` ➔ `Powrót z Istrii (~1 240 km)`.
   - **Pobyt stacjonarny 1-etapowy (`isMultiStageEnabled = false`):** Cały urlop (10–14 nocy) spędzany wyłącznie nad Jeziorem Garda (lub innym wybranym kempingu).
3. **Harmonogram Tranzytu i Okna Przyjazdowe:**
   - **Start z Piastowa:** Piątek 18.06.2027, godz. 21:30.
   - **Przyjazd na kemping Etapu 1:** Sobota 19.06.2027 w oknie godz. 12:00–14:00 (omijanie porannych zatorów, rejestracja na recepcji, obiad, wejście do domku o 15:00).
   - **Wyjazd powrotny z Pizy:** Sobota wieczorem (ok. 18:30–19:30).
   - **Przyjazd do Polski:** Niedziela przed południem (ok. 10:00–11:30).

---

## 2. Architektura Oprogramowania

Aplikacja została zaprojektowana w architekturze **Multi-Page Application (MPA)** w oparciu o czyste technologie webowe (Vanilla JavaScript ES6+, HTML5, CSS3), bez zewnętrznych frameworków i bundlerów, zoptymalizowana pod hosting Jamstack (Azure Static Web Apps / GitHub Pages).

### Drzewo plików projektu:
```text
├── index.html                   # Entry point z natychmiastowym przekierowaniem
├── garda_kempingi_2027_1.html   # Widok regionu: Jezioro Garda
├── pisa.html                   # Widok regionu: Piza & Wybrzeże Toskanii
├── venice.html                 # Widok regionu: Wenecja & Riwiera Adriatyku
├── istria.html                 # Widok regionu: Chorwacja (Półwysep Istria)
├── sardynia.html               # Widok regionu: Sardynia (opcja zawieszona w UI)
├── rezerwacje.html             # Menadżer rzeczywistych rezerwacji, kosztów i voucherów
├── metodologia_cen.html        # Raport metodologiczny i status monitoringu NBP
├── dokumentacja.html           # Kompletna dokumentacja techniczna w formacie HTML
├── ai_integracja.html          # Analiza i plany integracji z LLM (Gemini Flash 0 zł)
├── katalog_regionow.html       # Katalog stałych tras oraz baza wygenerowanych regionów AI
├── regions/                    # Podkatalog na podstrony generowane przez AI (zdeployowane na GitHub Pages)
│   ├── austria_karyntia_jeziora.html  # Austria: Karyntia (Faaker See, Pressegger See)
│   ├── balaton.html                   # Węgry: Balaton (Siófok, Zamárdi)
│   ├── bari_apulia.html               # Włochy: Wybrzeże Bari & Monopoli
│   ├── lazurowe_wybrzeze.html         # Francja: Lazurowe Wybrzeże i Prowansja
│   ├── slowenia_bled.html             # Słowenia: Jezioro Bled i Alpy Julijskie
│   ├── szwajcaria-maggiore.html       # Szwajcaria: Jezioro Maggiore (Tenero, Locarno)
│   └── wlochy_apulia.html             # Włochy: Apulia, Brindisi & Gargano
├── README.md                   # Dokumentacja ogólna projektu
├── staticwebapp.config.json    # Konfiguracja nagłówków i routingu Azure SWA
├── css/
│   └── style.css               # Wspólny arkusz stylów i design system
├── js/
│   ├── data.js                 # Model danych obiektów, transferów i opłat
│   ├── routing.js              # Moduł kalkulacji tras, odległości geodezyjnych, opłat i paliwa
│   ├── wizard.js               # Kreator planu wyjazdu, wyszukiwarka regionów i podgląd na żywo
│   ├── bookings.js             # Silnik kalkulatora i zapisu rezerwacji (rezerwacje.html)
│   ├── ai_service.js           # Niezależny moduł integracji z darmowym modelem Gemini Flash (0 zł)
│   └── app.js                  # Silnik aplikacji, kalkulatory, Leaflet, UI
├── data/
│   ├── live_prices.json        # Dzienny snapshot cenowy i kursu EUR/PLN
│   └── prices_history.json     # Chronologiczne archiwum notowań
├── scripts/
│   ├── ai_add_region.js        # Asystent CLI Node.js generujący nowe regiony z Gemini Flash
│   ├── ai_generate_route.js    # Silnik generowania macierzy tras, transferów i analizy logistycznej AI
│   ├── fetch_prices.js         # Skrypt Node.js odpytujący API NBP
│   ├── test_links.py           # Tester linków w Pythonie (SSPI, Soft-404, UTF-8)
│   ├── test_links.sh           # Tester linków w Bashu (cURL, trap Ctrl+C)
│   └── test_links.ps1          # Tester linków w PowerShell (-UseDefaultCredentials)
└── .github/workflows/
    ├── update_prices.yml       # Aktualizacja kursów NBP w dni robocze (11:30 UTC / po publikacji)
    └── link_health_check.yml   # Cotygodniowy health-check linków kempingów (poniedziałki 06:00 UTC)
```

---

## 3. Szczegółowy Opis Modułów Aplikacji

### A. Kreator Planu Wyjazdu i Dynamiczny Planer Tras (`js/wizard.js` + `js/routing.js`)
- Uruchamia się automatycznie przy pierwszej wizycie (flaga `localStorage.getItem('trip_wizard_completed')`).
- Zrealizowany jako samodzielny moduł `TripWizard` w `js/wizard.js` współpracujący z silnikiem logistycznym `TripRouting` w `js/routing.js`.
- Pozwala skonfigurować:
  1. **Wyszukiwarkę regionów:** natychmiastowe filtrowanie wszystkich destynacji w `REGIONS_DATA` (zarówno oficjalnego CORE, jak i kierunków wygenerowanych przez AI: Balaton, Istria, Bled, Karyntia, Bari, Szwajcaria, Lazurowe Wybrzeże).
  2. **Formułę podróży:** Objazdowa 2-etapowa (`isMultiStageEnabled = true`) vs Stacjonarna 1-etapowa (`isMultiStageEnabled = false`).
  3. **Dowolne zestawienie etapów:** Etap 1 i Etap 2 wybierane z pełnej listy lub z szybkich pętli (*Garda ➔ Piza*, *Garda ➔ Wenecja*, *Garda ➔ Istria*, *Balaton ➔ Istria*, *Garda ➔ Apulia/Bari*).
  4. **Podgląd trasy na żywo (Live Route Preview):** natychmiastowa estymacja całkowitego kilometrażu pętli, odległości transferu, szacowanych opłat drogowych i kosztu paliwa.
  5. **Łączny czas urlopu i podział nocy:** dynamiczny suwak (`range`) z przeliczaniem dat zameldowania, wymeldowania i powrotu do Polski.
- Po zatwierdzeniu automatycznie synchronizuje stan i przekierowuje na odpowiednią stronę docelową (obsługa ścieżek głównych i podkatalogu `regions/`).

### B. Pasek Nawigacji i Kontroli Pętli Urlopowej
- Wyświetla kontekstowy znacznik **„Jesteś tutaj”**, wskazujący oglądany etap.
- Prezentuje dynamiczne daty pobytu, transferu i powrotu do Polski.
- Umożliwia zmianę łącznego czasu trwania urlopu bez otwierania modala za pomocą selektora w pasku.
- Pasek kontrolny (`.control-bar` z selektorem nocy i standardu Eurocamp) wyświetla się wyłącznie w zakładce głównej (`tab-map`), a przy przejściu na tabelę, ranking, trendy czy trasę jest automatycznie ukrywany w celu zachowania czystego widoku.
- **Jednoliniowy pasek opcji (`.control-bar-single-line`):** Wdrożony na wszystkich podstronach głównych (Garda, Piza, Wenecja, Istria, Sardynia) oraz alternatywnych w `regions/`. Zapewnia układ horyzontalny: od lewej kontrola pobytu (`.nights-control`), pośrodku standard domku (`.tier-control-row`), po prawej koszty i kurs NBP (`.control-bar-costs`), z płynnym zawijaniem na ekranach `< 990px`.

### C. Matryca Standardów Eurocamp i Dynamiczny Pricing
Aplikacja uwzględnia 4 standardy domków holenderskich:
- **Classic (-12%):** wariant ekonomiczny, tradycyjne wykończenie, węższe łóżka.
- **Comfort ⭐ (Rekomendowany Sweet Spot, -6%):** 2 sypialnie, klimatyzacja w cenie, pełnowymiarowa lodówka z zamrażarką, zadaszony drewniany taras.
- **Azure Lounge (Benchmark 1.0x):** duże przeszklenia, łóżko małżeńskie 160×200 cm, obszerny taras Lounge z sofą narożną.
- **Premium (+25%):** segment luksusowy, zmywarka do naczyń, ekspres Nespresso, grill.

#### Źródła stawek bazowych w EUR (`minEur` i `maxEur` w `js/data.js`):
- **Kempingi z oferty Eurocamp:** taryfikatory hurtowe European Camping Group (ECG), Roan i Albatross Reisen na drugą połowę czerwca. Eurocamp dzierżawi wieloletnie sektory parceli (allotment) i operuje na własnej flocie domków, eliminując 15–20% prowizji pośredników OTA (Booking.com).
- **Kempingi spoza Eurocamp (Direct):** oficjalne silniki rezerwacyjne sieci resortów (Human Company – *Hu Park Albatros*, Baia Holiday – *Piccola Gardiola*, *Isuledda*) oraz cenniki publikowane przez recepcje i ich profile na Booking.com.
- **Harmonogram cen na lato 2027:** Eurocamp otwiera oficjalną przedsprzedaż na sezon 2027 w formule *Early Booking* (rabaty przedsprzedażowe do 25%) **jesienią 2026 roku** (wrzesień – listopad). Wówczas referencyjne widełki w `data.js` zostaną zastąpione ostatecznymi stawkami z systemu rezerwacyjnego.

### D. Model Sezonowości Cenowej (Progi Turnusowe)
W przypadku Etapu 2 (Piza) daty pobytu przesuwają się na koniec czerwca i początek lipca. Algorytm `getStageDatesAndSeason(nights)` bada każdą dobę pobytu:
- Doby do 25 czerwca: współczynnik bazowy `1.0`.
- Doby od 26 do 30 czerwca (początek wakacji w Europie Zachodniej): współczynnik `1.18` (+18%).
- Doby w lipcu: współczynnik `1.45` (+45%).
Aplikacja wylicza średni ważony mnożnik i odpowiednio koryguje stawki, informując o tym użytkownika dedykowanym banerem ostrzegawczym.

### E. Porównanie z Rynkiem (Eurocamp vs Booking / Recepcja)
Dla każdego kempingu z oferty Eurocamp aplikacja pobiera mnożnik `directFactor` (zazwyczaj +8% do +15%) i w funkcji `calcPrices()` w `js/app.js` wylicza w czasie rzeczywistym:
- Rynkowy koszt rezerwacji bezpośredniej przez Booking.com lub recepcję resortu.
- Szacowaną kwotę oszczędności przy wczesnej rezerwacji u touroperatora na 1 domek oraz łącznie na 2 domki (8 osób).
- **Wzór kalkulacji pobytu w kodzie:**
  $$\text{Cena 1 doby} = \text{Stawka bazowa} \times \text{Mnożnik standardu} \times \text{Średni ważony mnożnik sezonu}$$
  $$\text{Koszt pobytu EUR} = \text{Cena 1 doby} \times \text{Liczba nocy}$$
  $$\text{Koszt pobytu PLN} = \text{Koszt pobytu EUR} \times \text{Kurs średni EUR/PLN (NBP)}$$
- **Dynamiczne Linki Rezerwacyjne (`getDynamicBookingUrl`):** Na podstawie wyliczonego w czasie rzeczywistym harmonogramu pobytu funkcja wstrzykuje parametry dat zameldowania i wymeldowania (`arrivalDate`/`departureDate` w Eurocamp, `checkin`/`checkout` w Booking.com oraz `checkIn`/`checkOut` w `mybookingsite.io`), dzięki czemu przejście do kempingu Etapu 2 (np. Istria, Piza) automatycznie uwzględnia datę zakończenia pobytu nad Gardą.
- **Higiena Interfejsu Zakładek:** Pasek kontrolny `.control-bar` (wybór nocy, standardu i kurs waluty) jest aktywny wyłącznie w widoku `tab-map` – przy przełączaniu na tabelę, ranking, trendy czy trasę jest ukrywany, zapewniając czytelny widok.

### F. Interaktywna Mapa (Leaflet.js)
- Wykorzystuje podkład kafelków **Esri World Street Map** z fallbackiem do iframe OpenStreetMap.
- Indywidualne pinezki `L.divIcon` o dedykowanej kolorystyce i numeracji spójnej z kartami bocznymi.
- Wyskakujące okienka popup z podsumowaniem kosztów dla 1 i 2 domków oraz przyciskami przejścia do pełnej kalkulacji.

### G. Wyszukiwarka Pełnotekstowa i Cross-Regionalna
- Przeszukuje pola: `name`, `city`, `desc`, `tag`, `unit`, `verdict`, `extras`.
- Filtruje symultanicznie karty w zakładce mapy oraz wiersze w tabeli porównawczej.
- W przypadku wpisania nazwy innego regionu (np. będąc na Gardzie użytkownik wpisze *„Wenecja”* lub *„Albatros”*), wyszukiwarka wyświetla interaktywny baner przekierowujący na odpowiednią podstronę.

### H. Algorytm Rankingu Opłacalności (Scoring)
- Baza wyjściowa każdego kempingu wynosi **100 punktów**.
- **Punkty ujemne (kary):**
  - Obowiązkowa, narzucona opłata za sprzątanie (np. -25 pkt).
  - Zamrożenie kaucji zwrotnej (np. -10 pkt).
  - Płatna pościel (-2 pkt, symboliczna waga, gdyż rodzina przywozi własną z domu).
- **Punkty dodatnie (bonusy):**
  - Klimatyzacja wliczona w cenę domku (+12 do +18 pkt).
  - Własna infrastruktura aquaparku w cenie (+14 do +18 pkt).
  - Bezpośrednie wyjście na plażę lub promenadę (+8 do +16 pkt).

### I. Logistyka Trasy, Paliwa i Opłat Drogowych (`js/routing.js`)
- **Niezależny silnik tranzytowy (`TripRouting`):** Oblicza odległości geodezyjne algorytmem Haversine z uwzględnieniem współczynnika krętości dróg autostradowych (`haversineDistanceKm`) dla dowolnych kombinacji etapów podróży.
- **Kalkulator ETA:** bada godzinę wyjazdu i czas jazdy, klasyfikując ruch (poranny zator, szczyt turnusowy w sobotę, okno check-in 12:00–14:00, cisza nocna).
- **Kalkulacja trasy i powrotu:** Dynamiczne wyliczanie pętli dla dowolnych regionów (Polska ➔ Etap 1 ➔ Etap 2 ➔ Polska lub pobyt stacjonarny Polska ⇄ Region).
- **Dynamiczna Macierz Tras ($N \times (N-1)$):**
  - System automatycznie wykrywa liczbę $N$ aktywnych regionów w `REGIONS_DATA`.
  - Dla $N = 10$ generuje 90 transferów i 10 tras stacjonarnych (100 kombinacji).
  - Dodanie w dowolnej chwili nowych kierunków (np. Grecja, Holandia, Dania, Hiszpania) automatycznie rozszerza macierz o kolejne permutacje bez modyfikacji logiki bazowej.
  - **Polecenia operacyjne CLI (`scripts/ai_generate_route.js`):**
    - `node scripts/ai_generate_route.js --matrix` – inspekcja wszystkich permutacji tras stacjonarnych i transferowych.
    - `node scripts/ai_generate_route.js --full-matrix --save` – natychmiastowe przeliczenie dystansów (Haversine × 1.32), winiet i korytarzy autostradowych z bezpośrednim zapisem do `js/data.js`.
    - `node scripts/ai_generate_route.js --full-matrix --ai-enrich --limit=5` – interaktywne odpytanie Gemini Flash z zamaskowanym wprowadzaniem klucza (`*`), automatycznym retry przy przeciążeniach serwerów i 5-sekundowym throttlingiem chroniącym darmowy limit 15 RPM.
  - **Dodawanie nowych regionów (`scripts/ai_add_region.js`):**
    - `node scripts/ai_add_region.js "<Nazwa Regionu>" --save` – generuje strukturę danych kempingów i tras, dopisuje wpis do `js/data.js` oraz tworzy gotową podstronę w `regions/<klucz>.html` (klucz podawany interaktywnie z maskowaniem `*` lub parametrem `--key`).
  - **Publikacja produkcyjna:** `git add . && git commit -m "..." && git pull --rebase origin main && git push origin main` ➔ GitHub Pages publikuje zmiany w ok. 30–60 sek.
- **Poradnik taniego tankowania:**
  - Krok 1: Tankowanie do pełna w Polsce (A1 MOP Mszana/Gorzyczki).
  - Krok 2: Bezwzględny brak tankowania w Czechach (wysokie marże autostradowe, odcinek to tylko ~215 km).
  - Krok 3: Unikanie stacji przy autostradzie w Austrii (narzut 0,35–0,45 €/l). Wskazanie zjazdów na stacje miejskie w Villach/Arnoldstein przed granicą włoską.
  - Krok 4: Tankowanie we Włoszech wyłącznie na stanowiskach *Self* (unikanie droższego *Servito*).

### J. Moduł Rzeczywistych Rezerwacji (`rezerwacje.html` + `js/bookings.js`)
- **Zarządzanie potwierdzonymi rezerwacjami:** Pozwala wybrać kemping z bazy `REGIONS_DATA` lub wpisać własny obiekt, wybrać operatora (Eurocamp, Booking.com, Recepcja bezpośrednia, Roan), standard domku oraz zapisać numer rezerwacji/vouchera.
- **Dwukierunkowa synchronizacja kalendarza:** Zmiana daty check-in lub check-out automatycznie przelicza liczbę nocy i vice versa (`syncNightsFromDates`, `syncDatesFromNights`).
- **Automatyczne rozszerzenie na pełny urlop (tryb 1-etapowy):** Wyłączenie opcji 2-etapowej automatycznie rozszerza rezerwację w domku 1 do pełnych 14 nocy (19.06–03.07.2027) i przelicza koszty sezonowe, a ponowne włączenie przywraca podział 6 + 8 nocy.
- **Walidacja spójności dat i nocy w czasie rzeczywistym (`validateBookingsAndDates`):** Wykrywa błędy chronologii (`checkout <= checkin`), rozbieżności między kalendarzem a liczbą nocy, luki oraz nakładanie się rezerwacji między etapami z opcją automatycznej korekty jednym kliknięciem.
- **Elastyczność walutowa:** Obsługa wprowadzania cen za domek w EUR lub PLN z natychmiastowym przeliczeniem według kursu NBP.
- **Dynamiczne szacowanie stawek (brak rezerwacji):** Jeśli pole *Nr rezerwacji / voucher* jest puste, aplikacja automatycznie podstawia estymację kosztu z silnika metodologii (`estimateSitePriceEur`) na podstawie wybranego kempingu z `REGIONS_DATA`, standardu domku, liczby nocy oraz sezonowości. Wpisanie numeru rezerwacji przełącza stan na `🟢 Potwierdzona rezerwacja`.
- **Dashboard finansowy (Podział na 1 rodzinę):**
  - **Koszt dla 1 rodziny (1 domek + 1 auto + polisa):** Główny, wyróżniony kafelek sumujący 1 domek z etapu 1 + 1 domek z etapu 2 + opłaty klimatyczne + paliwo, winiety i ubezpieczenie turystyczne na rodzinę.
  - **Zaliczki i dopłaty:** Zliczanie sumy wpłaconych zaliczek oraz salda pozostałego do dopłaty wraz z terminami wymagalności.
  - **Adaptacyjny licznik dopłat (`#due-countdown-box`):** Oblicza różnicę dni do terminu płatności (`getDaysUntil`, `formatDaysLeft`) i dynamicznie dostosowuje kolorystykę alertu: czerwony (pilne ≤ 7 dni lub po terminie), żółty (ostrzeżenie ≤ 30 dni), niebieski (bezpieczny) oraz zielony (wszystkie opłaty uregulowane w 100%).
  - **Dwupoziomowy koszt na 1 osobę (3 vs 4 osoby):** Niezależne wyliczenie stawki za *Tylko noclegi (domek)* oraz *Łącznie (noclegi + transport + polisa)* wraz z natychmiastowym porównaniem wariantów dla 3 i 4 osób.
  - **Eksport i Import JSON:** Pełna kopia zapasowa danych planera do pliku tekstowego JSON pozwalająca przenieść konfigurację na inny komputer lub telefon.
- **Eksport i komunikacja:** Przycisk *„📲 Kopiuj podsumowanie na WhatsApp”* generujący sformatowaną wiadomość tekstową ze szczegółami obu etapów i kosztami do wysłania drugiej rodzinie.
- **Autozapis stanu:** Pełna serializacja formularza w `localStorage.getItem('trip_actual_bookings_data')`.
- **Odporność UI:** Pola cenowe zdefiniowane w klasie `.price-input-group` z `min-width: 0` eliminują ryzyko nakładania się selektora walut na sąsiednie kolumny siatki; linki nawigacyjne i pigułki etapów mają jawnie zdefiniowane style `:link` i `:visited`, co zapobiega zlewaniu się tekstu z ciemnym tłem paska nawigacji.

### K. Architektura i Procedura Testowania Linków Rezerwacyjnych
W katalogu `scripts/` znajdują się skrypty automatycznej walidacji linków z `js/data.js`:
1. **`test_links.py` (Python 3):**
   - **Technologia:** Python 3 (urllib + cURL SSPI fallback).
   - **Autoryzacja korporacyjna:** Wykrywa firmowe ProxySG (`http://proxysg.corp.plusnet:80`) i automatycznie deleguje zapytania do systemowego cURL z flagami `--proxy-anyauth -U :` (Windows SSPI / Kerberos / NTLM zalogowanego użytkownika domenowego bez podawania hasła).
   - **Kodowanie:** Bezpieczny odczyt strumienia bajtów w UTF-8 z `errors='replace'`, eliminujący błąd `UnicodeDecodeError (CP-1250)` występujący w systemie Windows przy analizie wielobajtowych znaków w HTML.
   - **Detekcja Soft-404:** Nie ogranicza się do statusów HTTP 200–399. Bada tag `<title>` oraz obecność fraz błędu w 3 językach (*„Strona nie istnieje”*, *„Page not found”*, *„Pagina non trovata”*, *„Błąd 404”*).
   - **Czyste przerwanie (Ctrl+C):** Przechwytuje `KeyboardInterrupt`, wypisuje podsumowanie i natychmiast zwalnia konsolę.
   - **Zakres:** Testuje 20 aktywnych kempingów (5 × Garda, 5 × Piza, 5 × Wenecja, 5 × Istria) z pominięciem zawieszonego regionu Sardynii, wypisując w każdym wierszu znacznik `[Region: ...]`.
2. **`test_links.sh` (Bash / cURL):**
   - Używa natywnego cURL z Git Bash z flagą `trap ... INT` dla natychmiastowego przerwania pętli klawiszem Ctrl+C oraz ekstrakcją tytułu strony.
3. **`test_links.ps1` (PowerShell):**
   - Używa `Invoke-WebRequest -UseDefaultCredentials -Proxy $proxyUrl`.
4. **Automatyzacja CI/CD (`link_health_check.yml`):** Uruchamiana w każdy poniedziałek o 06:00 UTC w GitHub Actions. W razie wykrycia niedostępności którejkolwiek oferty zwraca kod błędu i generuje powiadomienie e-mail.

### L. Narzędzie GitHub CLI (`gh`) – Konfiguracja w Sieci Firmowej i Obsługa CI/CD
Do lokalnego zarządzania procesami GitHub Actions z konsoli (PowerShell / Git Bash) wykorzystywany jest oficjalny klient `gh`:

1. **Instalacja (Windows / winget):**
   ```powershell
   winget install --id GitHub.cli
   ```
2. **Trwała konfiguracja Git Bash (`~/.bashrc`):**
   ```bash
   # Dopisanie ścieżki i firmowego proxy
   echo 'export PATH="$PATH:/c/Program Files/GitHub CLI"' >> ~/.bashrc
   echo 'export HTTP_PROXY="http://proxysg.corp.plusnet:80"' >> ~/.bashrc
   echo 'export HTTPS_PROXY="http://proxysg.corp.plusnet:80"' >> ~/.bashrc
   source ~/.bashrc
   ```
3. **Autoryzacja konta domenowego / przeglądarki:**
   ```bash
   gh auth login
   ```
4. **Przydatne komendy operacyjne:**
   - Wywołanie aktualizacji NBP: `gh workflow run update_prices.yml --ref main`
   - Wywołanie health-checku linków: `gh workflow run link_health_check.yml --ref main`
   - Sprawdzenie listy ostatnich uruchomień: `gh run list --workflow=update_prices.yml`
   - Odczyt podsumowania zadania: `gh run view <RUN_ID>`
   - Analiza pełnego logu zadania: `gh run view <RUN_ID> --log`
   - Podgląd na żywo w przeglądarce: `gh run view <RUN_ID> --web`
   - Oczekiwanie na zakończenie z podglądem na żywo: `gh run watch`

### M. Adaptacja Mobilna i Dotykowa (RWD & Mobile UX)
- **Responsywna mapa:** Na ekranach `< 900px` wysokość kontenera mapy została zoptymalizowana do `38vh` (min. 260px, max. 420px), co eliminuje pułapkę blokowania pionowego scrollowania strony przez dotknięcie kafelków mapy.
- **Płynne menu dotykowe:** Paski nawigacyjne `.region-nav` oraz `.tabs-nav` posiadają `-webkit-overflow-scrolling: touch` i ukryty pasek przewijania, gwarantując naturalne przesuwanie kciukiem.
- **Elastyczność tabletowa:** Układ `.layout` operuje na elastycznych kolumnach `minmax(330px, 390px) minmax(0, 1fr)`, zapobiegając ucinaniu kart na urządzeniach typu iPad (768–1024px).
- **Wsparcie Safe Area:** Formularze i okna modalne uwzględniają `env(safe-area-inset-bottom)` dla nowoczesnych smartfonów z belką nawigacyjną.
- **Siatka modala na wąskich ekranach:** Klasa `.wizard-choice-grid` na ekranach < 500px automatycznie przełącza się na 1 kolumnę z powiększonymi przyciskami dotykowymi min. 44px.

### N. Architektura Modułu AI i Integracji z LLM (Gemini Flash)
- **Bezkosztowy model (Free Tier):** Integracja bazuje na modelu `gemini-3.8-flash` dostępnym w Google AI Studio z darmowym limitem do 1 500 zapytań dziennie i brakiem wymogu podpinania karty płatniczej.
- **Klient w przeglądarce (`js/ai_service.js`):** Samodzielny moduł używający Structured Outputs (`responseMimeType: "application/json"`), który na podstawie zapytania użytkownika generuje kompletny obiekt regionu z kalkulacją odległości z Piastowa i Gardy, opłatami i listą kempingów.
- **Asystent CLI (`scripts/ai_add_region.js`):** Narzędzie konsolowe Node.js generujące gotowe obiekty JSON do rozszerzania `js/data.js` bez zewnętrznych zależności npm.
- **Izolacja w podkatalogu `regions/` i wdrożenie produkcyjne:** Wszystkie wygenerowane podstrony (`regions/*.html`: Balaton, Karyntia, Bari, Lazurowe Wybrzeże, Bled, Maggiore, Apulia) są w 100% zintegrowane i opublikowane na GitHub Pages. Zapewniają poprawną nawigację względną (`../`) do zasobów bazowych, brak błędów 404 w wyszukiwarce międzyregionalnej oraz płynną współpracę z modułami `js/routing.js` i `js/wizard.js`.
- **Odporność i brak regresji:** Moduły AI są całkowicie odseparowane od krytycznej ścieżki `app.js` i `data.js`, eliminując ryzyko błędów dla istniejących widoków.

---

## 4. Architektura Monitoringu Cen i Kursu Walut

```text
[GitHub Actions CRON: 11:30 UTC (pon–pt) · Node.js 24]
              │
              ▼
[Node.js: scripts/fetch_prices.js] ──► [API NBP Tabela A: /rates/a/eur/last/2/]
              │
              ├─► Pobiera aktualny kurs i różnicę vs wczoraj
              ├─► Przelicza koszty monitorowanych kempingów
              ├─► Zapisuje: data/live_prices.json
              └─► Dopisuje do archiwum: data/prices_history.json
              │
              ▼
[Git Auto-Commit: github-actions[bot]]
```

### Horyzont Czasowy i Zasady Śledzenia Historii:
- **Archiwum bezterminowe (`data/prices_history.json`):**
  - **Brak limitu dni:** Bot nie ucina historii (dane gromadzone są w trybie append z deduplikacją tego samego dnia roboczego od grudnia 2026 r. aż do samego wyjazdu w lipcu 2027 r.).
  - **Zawartość wpisu:** Oficjalna data NBP, kurs EUR/PLN oraz snapshot wyliczonych cen 7-dniowych dla wszystkich 9 monitorowanych obiektów.
- **Bieżąca delta wskaźnika (`data/live_prices.json`):**
  - Przechowuje porównanie z **ostatnich 2 notowań roboczych (Dziś vs Wczoraj)**.
  - Wylicza różnicę kursową (`diff_rate`), zmianę kosztu pobytu w PLN (`diff_pln`) i EUR (`diff_eur`) oraz procentową zmianę (`change_pct`).
  - Baner na `metodologia_cen.html` klasyfikuje trend: `taniej` (zielony), `drożej` (czerwony) lub `bez_zmian` (neutralny).

### Prezentacja Historii w Interfejsie (`metodologia_cen.html`):
- **Tabela 14 ostatnich notowań:** Zestawia datę, oficjalny kurs EUR/PLN, dzienną deltę kursową (ze strzałkami i kolorystyką) oraz przeliczone ceny 7-dniowego pobytu dla 3 kluczowych resortów (*Hu Park Albatros*, *Camping Bella Italia*, *Marina di Venezia*).
- **Architektura dwupoziomowego pobierania danych w tabeli:**
  1. Próba odczytu z `data/prices_history.json` (jeśli zawiera co najmniej 14 wpisów).
  2. Bezpośredni fallback do endpointu publicznego API NBP (`https://api.nbp.pl/api/exchangerates/rates/a/eur/last/15/?format=json`) – pobiera 15 ostatnich kursów, wylicza 14 pełnych delt dziennych i dynamicznie renderuje wiersze tabeli.

### Mechanizm Odczytu w Przeglądarce:
1. Aplikacja próbuje odczytać `data/live_prices.json`.
2. Jeśli plik jest niedostępny (np. otwieranie lokalne przez protokół `file:///`), następuje automatyczny fallback bezpośrednio do publicznego endpointu NBP (`https://api.nbp.pl/api/exchangerates/rates/a/eur/last/2/?format=json`), który nie posiada blokad CORS.
3. Pobrana wartość kursu trafia do `localStorage.getItem('nbp_eur_rate')`, dzięki czemu wszystkie widoki w aplikacji prezentują identyczną, spójną stawkę.

---

## 5. Zmienne Stanu w `localStorage`

| Klucz | Typ | Opis |
| :--- | :--- | :--- |
| `trip_wizard_completed` | `boolean` | Flaga określająca, czy użytkownik przeszedł wstępną konfigurację w modalu onboardingu. |
| `trip_multi_stage_enabled` | `boolean` | `true` = trasa 2-etapowa, `false` = pobyt stacjonarny w jednym miejscu. |
| `trip_total_vacation_nights` | `number` | Łączna liczba nocy urlopu we Włoszech (domyślnie 14, zakres 10–14). |
| `trip_route_plan` | `string` | Wybrana pętla: `'garda_pisa'`, `'garda_venice'` lub `'garda_istria'`. |
| `trip_stage1_region` | `string` | Identyfikator regionu dla Etapu 1 (np. `'garda'`, `'balaton'`). |
| `trip_stage2_region` | `string` | Identyfikator regionu dla Etapu 2 (np. `'pisa'`, `'istria'`, `'bari_apulia'`). |
| `trip_stage1_nights` | `number` | Liczba nocy spędzanych na Etapie 1 (Garda / Wenecja). |
| `trip_stage2_nights` | `number` | Liczba nocy spędzanych na Etapie 2 (Piza). |
| `eurocamp_tier` | `string` | Wybrany standard domku: `'classic'`, `'comfort'`, `'azure'`, `'premium'`. |
| `garda_nights` | `number` | Liczba nocy w bieżącym widoku regionu. |
| `nbp_eur_rate` | `number` | Ostatnio zsynchronizowany kurs EUR/PLN z NBP. |
| `garda_route_day` | `string` | Dzień wyjazdu z Polski (`'fri'` / `'sat'`). |
| `garda_route_time` | `string` | Godzina wyjazdu (domyślnie `'21:30'`). |
| `garda_route_duration` | `number` | Szacowany czas jazdy w godzinach (14, 15 lub 16). |
| `garda_fuel_consumption` | `number` | Średnie spalanie w l/100 km (domyślnie 7.0). |
| `garda_fuel_price_pln` | `number` | Cena litra paliwa w PLN (domyślnie 6.65). |
| `garda_fuel_price_eur` | `number` | Cena litra paliwa w EUR (domyślnie 1.55). |
| `trip_actual_bookings_data` | `string` (JSON) | Obiekt z danymi potwierdzonych rezerwacji kempingów, voucherów, opłat i transportu z `rezerwacje.html`. |

### Architektura Izolacji Danych i Model Wielodostępności (Client-Side Multi-Tenancy):
- **Niezależność konfiguracji użytkowników:** Aplikacja działa w modelu *Local-First / Zero-Backend*. Każda osoba (np. Paweł, Jan, Tomek), która otwiera stronę na swoim urządzeniu (smartfonie, laptopie), posiada własną, całkowicie odizolowaną piaskownicę `localStorage` przypisaną do domeny zgodnie ze standardem *Same-Origin Policy*.
- **Brak współdzielonej bazy danych:** Serwer GitHub Pages / Azure SWA jedynie serwuje statyczne pliki (HTML, JS, CSS, JSON). Nie przyjmuje, nie przetwarza ani nie składuje danych formularzy, co gwarantuje pełną prywatność i brak ryzyka nadpisania kalkulacji jednej rodziny przez drugą.
- **Scenariusze brzegowe i dobre praktyki:**
  - *Współdzielenie urządzenia:* Jeśli dwie osoby korzystają z tego samego komputera i tego samego profilu przeglądarki, będą dzielić ten sam stan `localStorage`. Rozwiązaniem jest korzystanie z osobnych profili przeglądarki (np. profil „Jan”, profil „Tomek”) lub własnych urządzeń mobilnych.
  - *Tryb incognito / prywatny:* Zamknięcie karty incognito czyści `localStorage`. Zaleca się otwieranie aplikacji w standardowym oknie przeglądarki w celu zachowania ciągłości kalkulacji.
- **Wymiana danych między rodzinami:** Zamiast skomplikowanego backendu z kontami i hasłami, transfer ustaleń pomiędzy uczestnikami wyjazdu realizowany jest asynchronicznie za pomocą wbudowanego generatora raportów (*„📲 Kopiuj podsumowanie na WhatsApp”* na podstronie `rezerwacje.html`).

---

## 6. Wytyczne Dotyczące Bezpieczeństwa i Rozwoju

1. **Odporność na błędy parsowania:** Wszystkie wywołania `localStorage` muszą być zabezpieczone blokami `try...catch`, aby zapobiec awarii skryptu w trybie incognito lub przy restrykcyjnych politykach cookies.
2. **Single Source of Truth dla kursów walut:** Wartość `EUR_PLN` nie może być duplikowana jako niezależna stała w różnych plikach – jest inicjalizowana z cache'u NBP i synchronizowana przez `syncLiveExchangeRate()`.
3. **Ochrona przed pętlami przekierowań:** Przekierowanie w `index.html` oraz w kreatorze wyjazdu sprawdza zgodność `targetRegion !== regionKey` przed wywołaniem zmiany lokalizacji.
4. **Nagłówki bezpieczeństwa:** Plik `staticwebapp.config.json` definiuje rygorystyczne nagłówki `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN` oraz wymuszenie HTTPS przez `Strict-Transport-Security`.
5. **Higiena Git i obsługa błędu `cannot pull with rebase: You have unstaged changes`:**
   - **Przyczyna błędu:** Występuje, gdy zacommitowano tylko część plików (np. selektywny `git add <plik1> <plik2>`), a w katalogu roboczym pozostały inne zmodyfikowane pliki robocze. Git odmawia wykonania `rebase` na nieczystym drzewie roboczym.
   - **Zasada tworzenia commitów:** Przed wykonaniem `git pull --rebase` katalog roboczy musi być w 100% czysty. Należy stosować:
     - **Wariant A (zalecany – włączenie wszystkich zmian do commitu):**
       ```bash
       git add .
       git commit -m "..."
       git pull --rebase origin main
       git push origin main
       ```
     - **Wariant B (jeśli celowo commitujemy tylko część plików):**
       ```bash
       git stash
       git pull --rebase origin main
       git stash pop
       ```

---

## 7. Wdrożenie na Azure Static Web Apps (Procedura na jutro)

Aplikacja kwalifikuje się w 100% do bezpłatnego planu **Azure Static Web Apps (Free Tier)** – zerowe koszty utrzymania, 100 GB darmowego transferu miesięcznie i darmowy certyfikat SSL od Microsoftu.

### Krok po kroku w portalu Azure (`portal.azure.com`):
1. **Tworzenie zasobu:** Wyszukaj **Static Web Apps** ➔ Kliknij **Create**.
2. **Podstawowe dane:**
   - **Subscription / Resource Group:** wybierz swoją grupę zasobów.
   - **Plan type:** `Free` (0 zł).
   - **Region:** `West Europe` lub `North Europe`.
3. **Połączenie z repozytorium:**
   - **Source:** `GitHub`.
   - Autoryzuj konto i wybierz repozytorium projektu oraz gałąź `main`.
4. **Ustawienia kompilacji (Build Presets):**
   - **Build Presets:** `Custom` (brak bundlerów/frameworków).
   - **App location:** `/`
   - **Api location:** *(pozostaw puste)*
   - **Output location:** *(pozostaw puste lub wpisz `/`)*
5. **Weryfikacja wygenerowanego workflow w GitHubie:**
   W `.github/workflows/azure-static-web-apps-*.yml` upewnij się, że ustawione jest pominięcie budowania:
   ```yaml
   app_location: "/"
   api_location: ""
   output_location: ""
   skip_app_build: true
   ```
6. **Uprawnienia bota cenowego:** W repozytorium GitHub (**Settings ➔ Actions ➔ General ➔ Workflow permissions**) włącz opcję **Read and write permissions**, aby bot NBP mógł commitować zaktualizowany `live_prices.json`.