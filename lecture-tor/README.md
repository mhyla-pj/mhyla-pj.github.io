# VPN i Tor. Kto wysłał wiadomość nr 417?

Wykład po polsku na 120 minut. Prezentacja ma 15 slajdów i 31 ręcznie odsłanianych kroków. Pokazy A, B i C odbywają się poza prezentacją.

W notatkach slajdu 12 znajdziesz ćwiczenie o Bitcoinie na minuty 95–98. [Plan rozszerzenia do 22 slajdów](Rozszerzenie.md) ma osobny [podgląd czterech animacji](propozycja.html) z 13 krokami. Otwórz go na tym samym serwerze pod adresem [http://127.0.0.1:8080/propozycja.html](http://127.0.0.1:8080/propozycja.html).

## Uruchomienie bez internetu

Skopiuj cały katalog `lecture-tor/`. Do wyświetlenia wystarczą `index.html` oraz katalogi `assets/`, `src/` i `vendor/` z zachowaniem struktury. Przygotuj komputer z Pythonem 3 i aktualną przeglądarką, np. Chrome. Nie trzeba instalować pakietów ani budować strony Jekylla.

Z katalogu głównego repozytorium wykonaj

```sh
cd lecture-tor
python3 -m http.server 8080 --bind 127.0.0.1
```

Jeśli terminal jest już w `lecture-tor/`, wykonaj tylko drugie polecenie. Otwórz [http://127.0.0.1:8080/](http://127.0.0.1:8080/) w zwykłej przeglądarce. Pozostaw serwer włączony do końca zajęć. Potem zatrzymaj go przez `Ctrl+C`. Port 8000 jest przeznaczony dla pokazu A.

## Sterowanie i projektor

Ustaw rozszerzony pulpit. Na projektor przenieś okno ze slajdami, a na własnym ekranie zostaw podgląd prowadzącego. Przy pierwszym użyciu zezwól przeglądarce na otwarcie dodatkowego okna z adresu lokalnego.

| Klawisz | Działanie |
| --- | --- |
| → lub spacja | Następne odsłonięcie lub slajd |
| ← lub Shift + spacja | Poprzedni krok |
| S | Widok prowadzącego z notatkami, zegarem i podglądem |
| F / Esc | Wejście na pełny ekran / wyjście |
| B | Wygaszenie obrazu lub powrót |

Slajdy mają proporcje 16∶9. Przy systemowym ograniczeniu ruchu treść odsłania się bez przejść. Adres w pasku przeglądarki zapisuje również krok. Po zmianie kadru odczekaj sekundę przed skopiowaniem adresu. W adresach Reveal.js numeracja zaczyna się od zera. [Pierwszy kadr ćwiczenia końcowego](http://127.0.0.1:8080/#/13) to slajd 14.

## Przygotowanie pokazów

Otwórz potrzebne okna przed wykładem. Po ostatnim odsłonięciu wskazanego slajdu przełącz aplikację przez `Alt+Tab` lub `⌘+Tab`. Po pokazie wróć do okna slajdów i naciśnij → jeden raz. Polecenia, oczekiwane obserwacje i warianty awaryjne znajdziesz na końcu notatek do slajdów 3, 8 i 10.

| Pokaz | Przejście | Przygotowanie |
| --- | --- | --- |
| A · 16–20 min | 3 → 4 | Dwa terminale, Python 3, `curl`, pusty katalog i wolny port 8000. Po pokazie zatrzymaj tylko serwer na 8000. |
| B · 55–65 min | 8 → 9 | Zwykła przeglądarka, VPN, Tor Browser, internet i własna strona HTTPS pokazująca IP, losowe cookie demonstracyjne i licznik wizyt. Sprawdź dostęp z uczelni. „New Identity” zamyka okna Tor Browser, więc slajdy trzymaj w zwykłej przeglądarce. |
| C · 79–85 min | 10 → 11 | `pdfinfo` oraz dwa fikcyjne dokumenty `zalacznik.pdf` i `wzor.pdf`. Sprawdź różne tytuły i wspólną wartość pola `Author` równą `Pracownia 204`. |

Bez dostępu do sieci w pokazie B wykorzystaj zapisane widoki albo fikcyjne odczyty z notatek. Adres lokalny prezentacji nie pokaże publicznego IP wyjścia. Linki do publikacji w notatkach wymagają internetu dopiero przy otwarciu.

## Edycja i licencje

- `index.html` zawiera slajdy, tabele, notatki oraz źródła. Scenariusz znajduje się w `Prompt_Codex_Revealjs_VPN_i_Tor.md`.
- `src/diagrams.js` rysuje autorskie SVG. Współrzędne odnoszą się do obszaru 1600 × 900. `src/style.css` odpowiada za układ i animacje, a `src/main.js` za konfigurację Reveal.js.
- `vendor/reveal/` zawiera Reveal.js 5.2.1 z wtyczką Notes i licencją MIT. W `assets/fonts/` znajdują się lokalne fonty Manrope i JetBrains Mono oraz ich licencje SIL OFL.

Po zmianach przejdź w obu kierunkach przez wszystkie 46 stanów. Sprawdź widok prezentera i oba rozmiary projektora (1366 × 768 oraz 1920 × 1080) przy zablokowanych żądaniach zewnętrznych. Podczas cofania na slajdach 14 i 15 odpowiedzi powinny się ponownie ukryć.
