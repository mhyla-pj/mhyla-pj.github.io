# Oprawa wstępu

Ciemny pulpit informatyczny. Tło `#080e0b`, jasny tekst `#eef5ef`, zielony `#7adca5` dla normalnego działania, bursztyn `#e4ba72` dla oczekiwania i czerwień `#ef8c85` dla błędów. Lokalny, statyczny SVG z zerami i jedynkami jest wyraźniejszy przy krawędziach i cichszy pod tekstem. Nie przewija się i nie miga.

Lokalny Manrope dla zdań i nagłówków oraz JetBrains Mono dla tytułu, komunikatów i dopowiedzeń. Oba fonty mają polskie znaki. Tytuł 112–124 px, komunikaty okien 30 px, puenta 51 px w siatce szerokości 1440 px. Odstępy bezpieczne po 80 px. Format 16:9 ma wysokość 810 px, 4:3 — 1080 px. Wariant klasyczny rozsuwa sceny w pionie.

Okna na pierwszym slajdzie mają ciemne paski tytułów, trzy kolorowe kropki, zaokrąglenia, dyskretny cień i duże kolorowe ikony usług. Podobny pasek zdobi kafelek spotkania na slajdzie drugim. Kropki są wyłącznie ilustracją. Okna nie udają autentycznych zrzutów ekranu; reszta pokazu nie dostaje interfejsu do klikania.

Przejścia 450–600 ms. Ciągły ruch tylko w dwóch wymaganych, subtelnych wskaźnikach ładowania; zatrzymują się w stanie błędu i poza aktywnym slajdem. `prefers-reduced-motion` wyłącza cały ruch.

Cztery dopowiedzenia mają wspólny, absolutnie pozycjonowany obszar. Wydruk pomija cały ten obszar i pokazuje końcowe stany scen 1, 2 i 4. Fotografia / placeholder zajmuje pełny slajd; delikatna ciemna nakładka służy czytelności daty. Placeholder nie udaje zdjęcia.

## Część Ariane — slajdy 5–10

Wstęp pozostaje nietknięty. Nowe sceny korzystają z osobnego `src/ariane.css`, z selektorami ograniczonymi do `.ariane-part`. Na scenach wyjaśniających jednolita, ciemna warstwa wycisza binarny deseń. Typografia monospace, nagłówki około 53 px, krótkie puenty 38–43 px, statusy modułów 57 px.

Autorskie SVG: Ariane 5 z korpusem, ostrołukową osłoną, dwoma bocznymi członami, płomieniem i dymem; smuklejsza Ariane 4 z czterema bocznymi członami; ilustracyjna tarcza Marsa. Rakieta bez twarzy i kończyn. Ilustracje nie mają skali i nie są rekonstrukcją techniczną.

Wznoszenie trwa 2 sekundy, rozpad 1,35 sekundy, pozostałe ruchy zwykle 300–600 ms. Sekwencja awarii trwa krótko i pokazuje zapas przed głównym, bez sugerowania pomiaru historycznego czasu. Brak pętli i timerów. Po wyjściu animacje są anulowane, a przy ograniczeniu ruchu zostają same zmiany stanów. Kolejność awarii jest również zapisana tekstem.

W PDF: okno wyjątku, liczba zatrzymana przed polem i komunikat, przeniesiony kod z założeniem, obydwa moduły w błędzie, oba wiersze NIE/TAK i komentarz, wreszcie czysta zapowiedź Marsa. Etapy nie nakładają się na siebie.
