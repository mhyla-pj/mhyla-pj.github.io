# Źródła i prawa do materiałów

Stan na 16.11.2026. Pokaz obejmuje cztery slajdy wstępu oraz sześć slajdów o Ariane 5, lot 501, zakończonych zapowiedzią Marsa.

## Ilustracja Ariane 5

Na slajdzie otwierającym część Ariane wykorzystano własną, lokalną grafikę `assets/ariane-5.svg`: centralny korpus, osłona ładunku i dwa boczne człony. Jest to uproszczona ilustracja, bez skali i bez rekonstrukcji fotografii historycznej. Fotografia nie jest potrzebna.

Data 4 czerwca 1996 i oznaczenie lotu: [ESA, omówienie raportu komisji Ariane 501](https://www.esa.int/Newsroom/Press_Releases/Ariane_501_-_Presentation_of_Inquiry_Board_report).

## Font — dołączony lokalnie

- **Manrope**, plik zmienny `assets/fonts/manrope-variable.ttf`, wagi 200–800, znaki polskie.
- Źródło: [google/fonts — ofl/manrope/Manrope[wght].ttf](https://github.com/google/fonts/blob/main/ofl/manrope/Manrope%5Bwght%5D.ttf).
- Autorzy: The Manrope Project Authors; copyright 2018.
- SIL Open Font License 1.1, pełny tekst: `assets/fonts/OFL-Manrope.txt`.
- Plik pozyskany przez GitHub, SHA blobu: `75274da58537d6123b14f2cd0c355ad4681fc2b3`. Bez modyfikacji.
- Arkusz `assets/fonts/manrope.css` zawiera ten sam font osadzony jako dane. Dzięki temu pokaz otwierany przez `file://` nie zależy od obsługi CORS dla zewnętrznych plików fontów. Źródłowy TTF i licencja są dołączone osobno.

## Biblioteka i grafika

- reveal.js, oficjalny tag [5.2.1](https://github.com/hakimel/reveal.js/tree/5.2.1), licencja MIT w `vendor/reveal/LICENSE`. Nie dołączono wtyczki notatek.
- Okna aplikacji, zielony wzór binarny i schemat zależności są autorskimi ilustracjami SVG/HTML/CSS. Okna są stylizowane na macOS; kolorowe kropki są dekoracją. Nie są zrzutami ekranów ani techniczną rekonstrukcją awarii.
- Nazwy Outlook, Teams i Microsoft 365 identyfikują usługi. Teksty oraz datowanie sceny listopadowej pochodzą z briefu; nie dodano własnej chronologii, statystyk ani przyczyny incydentu.

## JetBrains Mono — lokalny font uzupełniający

- Plik `assets/fonts/jetbrains-mono-variable.ttf`, wagi 100–800, polskie znaki.
- Źródło: [google/fonts — JetBrains Mono](https://github.com/google/fonts/blob/main/ofl/jetbrainsmono/JetBrainsMono%5Bwght%5D.ttf), blob `aa310be8b717fe3774f9444dd89d5f4101cc6d10`.
- Autorzy: The JetBrains Mono Project Authors, copyright 2020. Licencja SIL OFL 1.1 w `assets/fonts/OFL-JetBrainsMono.txt`.
- Lokalny arkusz `assets/fonts/jetbrains-mono.css` osadza ten sam font jako dane, także do otwierania przez `file://`.

## Ikony usług — lokalne pliki SVG

- **Outlook:** [homarr-labs/dashboard-icons — microsoft-outlook.svg](https://github.com/homarr-labs/dashboard-icons/blob/main/svg/microsoft-outlook.svg), blob `4ea9b1883a2550845162704e430b182f6b1b4db6`. Plik lokalny: `assets/icons/microsoft-outlook.svg`. Licencja repozytorium Apache 2.0 została dołączona jako `assets/icons/LICENSE-dashboard-icons.txt`.
- **Teams:** [gilbarbara/logos — microsoft-teams.svg](https://github.com/gilbarbara/logos/blob/main/logos/microsoft-teams.svg), blob `cae37a138148e7d39ec072c1fc4c8601c4c6d12c`. Plik lokalny: `assets/icons/microsoft-teams.svg`. Tekst CC0 1.0 z repozytorium: `assets/icons/LICENSE-logos-CC0.txt`.
- Oznaczenia usług pozostają znakami Microsoft; służą identyfikacji przedstawianych aplikacji. Dołączenie licencji repozytoriów nie przenosi praw do znaków towarowych. Grafiki są zapisane lokalnie i nie pobierają zasobów podczas pokazu.


## Ariane 5, lot 501 — raport i ilustracje

Źródło pierwotne: [Ariane 5 Flight 501 Failure — Report by the Inquiry Board, kopia UCL/MSSL](https://www.mssl.ucl.ac.uk/www_plasma/missions/cluster/about_cluster/cluster1/ariane5rep.php), sprawdzone 16.11.2026. Sekcje 2.2, 3.1(e–f, m–p) i zalecenie R1 wspierają wyjaśnienia konwersji, wspólnego błędu zapasu i układu aktywnego, zmienionych warunków oraz zbędnego działania funkcji przygotowania.

- Wyjątek powstał przy konwersji wartości 64-bitowej zmiennoprzecinkowej do 16-bitowej liczby całkowitej ze znakiem. Nie przedstawiamy zawijania licznika. `40 000` jest wyłącznie przykładem dydaktycznym; nie jest wartością BH z lotu. Maksimum `32 767` dotyczy tego typu całkowitego.
- „GŁÓWNY” i „ZAPASOWY” to uproszczone określenia aktywnego i rezerwowego układu odniesienia inercyjnego (SRI), nie dwóch komputerów pokładowych OBC. Zapas zawiódł pierwszy. Czas animacji nie odtwarza odstępów historycznych.
- Funkcja przygotowania układu inercyjnego służyła przed startem; nie była potrzebna podczas lotu Ariane 5. Wspólny kod przeniósł założenia niedopasowane do nowego profilu lotu.

Autorskie materiały lokalne: `assets/ariane-5.svg`, `assets/ariane-4.svg`, `assets/mars-teaser.svg`. Ariane 4 ma poglądowo cztery smukłe człony boczne, Ariane 5 dwa szersze. Sylwetki nie są rysunkami konstrukcyjnymi ani porównaniem wymiarów. W animowanych scenach Ariane 5 osadzono tę samą grafikę bezpośrednio w HTML, aby poruszać jej elementami i uniknąć zależności od zewnętrznego SVG `<use>` w trybie `file://`.

Okno wyjątku, dymek „To do kogo teraz?”, etykieta założenia oraz komentarz „Zostaw, przecież nie przeszkadza” są ilustracją dydaktyczną i humorem prowadzącego. Nie są historycznymi cytatami ani odwzorowaniem interfejsu. Ruch i rozpad rakiety nie rekonstruują dokładnego przebiegu katastrofy. Mars to autorska zapowiedź kolejnej historii, bez informacji o Mars Climate Orbiter.


## Mars Climate Orbiter i wejście Knight Capital

Zakres tekstów i fakty dla tej części pochodzą z dostarczonego briefu; w tej zmianie nie pobierano materiałów ani nowych zależności. Materiały odniesienia: [NASA, raport MCO, faza I](https://discovery.larc.nasa.gov/PDF_FILES/MCO_report_2.pdf) oraz [SEC, komunikat 2013-222 o Knight Capital](https://www.sec.gov/newsroom/press-releases/2013-222). W tej zmianie nie otwierano ich ponownie. Jednostki impulsu to lbf·s (funt-siła × sekunda) i N·s (niutonosekunda). Wartość 10 jest przykładowa; 10 lbf·s to w przybliżeniu 44,5 N·s. Temperatury są analogią dydaktyczną, a nie przyczyną utraty sondy; „wrzątek” odnosi się do zwykłych warunków ciśnienia atmosferycznego.

Sonda i dwa tory to autorskie schematy bez skali, rzeczywistych wysokości i rekonstrukcji lotu. Nie pokazujemy uderzenia ani eksplozji. Data utraty kontaktu: 23 września 1999. Ilustracja średniego tempa Knight używa podanej bazy 460 mln USD / 45 minut, nie udaje rzeczywistych notowań ani dokładnego przebiegu strat; tekst straty zachowuje „ponad 460 mln”.


## Sześć dalszych scen Knight Capital

Fakty i podpisy podano zgodnie z briefem; dokument referencyjny pozostaje [postanowienie SEC 70694](https://www.sec.gov/Archives/edgar/data/1569391/000119312513401173/d613486dex101.htm), punkty 12–17. W tej zmianie nie pobierano materiałów. Ponad 4 mln wykonanych transakcji i 154 spółki to stałe wielkości całego incydentu, nie wskazania licznika. Przeniesienie znacznika i pominięty serwer pokazują uproszczony mechanizm uruchomienia Power Peg.

Serwery, krzesła i STOP są autorskimi SVG. Zakup krzeseł jest analogią, nie rekonstrukcją transakcji. Licznik nadal ilustruje średnie tempo, a bilans historyczny jest od niego oddzielony. Sekwencja siedmiu aktualizacji jest ilustracyjna, nie odtwarza rzeczywistego czasu wdrażania.

## Finał: Southwest i FAA

- Southwest: dane i uproszczenia dydaktyczne według scenariusza prowadzącego. Schematy załóg, zadań i skali odlotów są ilustracjami, nie rekonstrukcją konkretnych rotacji.
- FAA, „Nationwide Ground Stop: Questions and Answers”, 15 listopada 2026: https://www.faa.gov/newsroom/nationwide-ground-stop-questions-and-answers — potwierdza wstrzymanie odlotów 13 listopada, bezpieczne lądowania oraz wznowienie ruchu tego samego dnia. Dostęp: 16 listopada 2026.
- Wszystkie nowe ilustracje to własne lokalne SVG/CSS.

## Uzupełnienia według skryptu prowadzącego

- Rozwinięcie łańcucha awarii Ariane: wyjątek → diagnostyka odczytana jako dane lotu → błędne sterowanie, według raportu komisji (sekcja 2.2) i `docs/Dziwne_u_mnie_dziala_skrypt.md`. Schemat jest uproszczeniem, bez telemetrii.
- Oś czasu Equifaxu (marzec: 48 godzin na poprawkę; koniec lipca: wykrycie podejrzanego ruchu) i zalecane bariery Knight Capital pochodzą z tego samego skryptu. Bariery są wnioskami dydaktycznymi, nie prezentacją wdrożonych wówczas zabezpieczeń.
