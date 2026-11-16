# Weryfikacja — 16.11.2026

## Wykonane kontrole

- `npm run check`: 10 slajdów, 43 stany, sekwencje fragmentów 1 / 2 / 5 / 2 / 3 / 3 / 4 / 5 / 3 / 5. Sumy kontrolne potwierdzają niezmienność pierwszych czterech sekcji HTML.
- Kontrola zasobów lokalnych, względnych ścieżek i odwołań wewnątrz SVG. Weryfikator rozwiązuje adresy dla `file://` i przykładowego podkatalogu HTTP; nie jest to test uruchomionego hostingu.
- Sprawdzenie obu fontów, licencji, polskich glifów i zgodności osadzonego fontu z jego plikiem TTF.
- Model DOM ćwiczy wszystkie kroki w przód i wstecz, anulowanie wyzwalaczy animacji po wyjściu, ponowne wejście bez odtwarzania ruchu oraz ponowienie po cofnięciu i nowym kroku do przodu. Sprawdza konfiguracje 1920 × 1080, 1024 × 768, 1600 × 1000 i 1280 × 1024, ograniczony ruch oraz cykl przygotowania druku.
- `node --check`: składnia własnych skryptów. `npm run build`: komplet w `dist/`.
- Kontrola struktury HTML i SVG, zgodności `dist/` z plikami źródłowymi oraz zachowania pliku `AGENTS.md`.

Nowe animacje są skończonymi animacjami CSS uruchamianymi tylko po kroku do przodu. Nie używają timerów JavaScript. Selektory wymagają aktywnego slajdu i wyzwalacza kroku. Wyjście usuwa wyzwalacz i wyłącza animacje CSS; powrót pokazuje stan ustalony. Przy zmianie ograniczenia ruchu lub rozpoczęciu drukowania wyzwalacze także są usuwane.

To test logiki własnej synchronizacji w minimalnym modelu DOM, a nie test całej biblioteki reveal.js ani silnika renderowania.

## Ograniczenia środowiska

Próby uruchomienia Chrome w trybie headless kończą się kodem 134. Serwer lokalny jest blokowany (`listen EPERM`). Nie ma osobnego narzędzia sterowania przeglądarką.

**Nie wykonano:** oglądania zrzutów, testów klawiatury i pilota z rzeczywistym reveal.js, pomiaru skoków układu, kontroli nakładania się tekstów w renderze, kontroli konsoli, testu offline, testu hostingu ani eksportu PDF. Lokalne zasoby i arkusz wydruku są przygotowane, ale nie oznacza to przeprowadzenia tych testów.

## Próba na docelowym komputerze

Otworzyć `index.html`, odłączyć sieć i przejść 43 stany strzałkami oraz PageDown/PageUp. Na każdym nowym slajdzie cofnąć wszystkie kroki. Podczas wznoszenia i rozpadania wyjść ze slajdu, wrócić, następnie cofnąć i ponowić krok. Sprawdzić, że ruch się zatrzymuje i nic nie odtwarza się samoczynnie po powrocie. Powtórzyć w obu proporcjach i z ograniczonym ruchem.

Na hostingu sprawdzić kopię w podkatalogu i konsolę. PDF powinien mieć 10 czytelnych stron: końcowe stany wstępu, czysty tytuł, sześć stanów podsumowujących Ariane, bez nakładania etapów.

Wcześniejsza plansza nadal nie ma lokalnej fotografii `assets/ariane-501.jpg` i zachowuje jawny placeholder. Ta część wstępu nie była zmieniana.


## Rozszerzenie Mars / Knight

Zgodnie z późniejszą instrukcją nie podejmowano prób uruchomienia przeglądarki i nie renderowano PDF. Kontrole programowe obejmują 15 slajdów / 67 stanów, cofanie, wyzwalacze animacji i lokalność zasobów. Pierwszych dziewięć sekcji pozostaje identycznych; dziesiąta jest rozszerzoną, istniejącą planszą Marsa.

Test zegara ze sterowanym czasem obejmuje start/pauzę, zachowanie ułamków sekund, długą pauzę, opuszczenie części, powrót bez automatycznego restartu, ręczne wznowienie, reset i ograniczenie do 45 minut / 460 mln USD. Nie oczekuje 45 minut. Model DOM nie zastępuje testu renderowania ani rzeczywistego pilota.


## Sześć scen Knight — kontrola przyrostowa

Sprawdzono nowe sekwencje 2 / 3 / 4 / 5 / 6 / 4, strukturę HTML, nowe SVG i składnię adaptera. Sumy kontrolne potwierdzają niezmienność 15 wcześniejszych sekcji. Zarezerwowano prawy górny obszar, ograniczono obszar lawiny krzeseł i sprawdzono współrzędne stref w obu proporcjach. Nie jest to pomiar renderowanych glifów ani wizualne potwierdzenie braku kolizji.

Test integracji licznika obejmuje zachowanie czasu i kwoty przy zmianie wielkości, ciągłość Knight → Knight, pauzę pierwszym krokiem finału, wznowienie skrótem, ukrycie przy pytaniu i cofanie bez restartu. Dotychczasowy test zegara nadal obejmuje limit czasu bez czekania. Nie wykonywano szerokiego ponownego testowania pozostałych części, testów przeglądarkowych ani renderowania PDF.
