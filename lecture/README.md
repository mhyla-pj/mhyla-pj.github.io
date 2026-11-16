# Dziwne, u mnie działa

Dwadzieścia jeden slajdów do 45-minutowego wykładu Michała Hyli, PJATK Gdańsk: czteroslajdowy wstęp (około 3 min) oraz sześć slajdów o Ariane 5, lot 501 (około 5–6 min). Dalej: rozwinięcie Mars Climate Orbiter i wejście w Knight Capital. Bez notatek i interfejsu sterowania. Zachowano formaty projektu: automatycznie 16:9 lub 4:3, zależnie od proporcji okna; próg przełączenia to 3:2.

Oprawa: ciemna zieleń, statyczny deseń z zer i jedynek, lokalne fonty Manrope i JetBrains Mono. Ilustracyjne okna macOS mają kolorowe kropki oraz lokalne ikony Outlooka i Teams.

## Otwieranie i sterowanie

Otwórz **`index.html` w przeglądarce**. Node.js, instalacja pakietów i serwer nie są potrzebne. Pokaz nie pobiera zasobów z internetu.

- **→ / spacja / PageDown** — następny krok; **← / PageUp** — poprzedni.
- Aby powtórzyć sekwencję ruchu, cofnij jej krok i przejdź do przodu. Sam powrót na slajd pokazuje ustalony stan.
- **F** — pełny ekran; **Home / End** — początek / koniec.
- Każda scena czeka na prowadzącego. Dwadzieścia jeden slajdów ma łącznie 97 stanów, w tym stany początkowe. Krótkie animacje po kroku zatrzymują się przed następnym.

## Ilustracja Ariane

Slajd po przycisku „Cofnij” odsłania lokalną grafikę `assets/ariane-5.svg`, a kolejny krok datę i oznaczenie lotu. Nie wymaga dostarczenia fotografii.

## Hosting i PDF

Wgraj razem `index.html`, `src/`, `assets/` i `vendor/`, zachowując ich strukturę. Dołącz `SOURCES.md` i licencje. Ścieżki są względne; można użyć podkatalogu, np. `/wyklad/`.

W tym repozytorium prezentacja jest publikowana pod `/lecture/` razem ze stroną Jekylla przez `.github/workflows/jekyll.yml`. Jekyll kopiuje `lecture/index.html` i zasoby jako pliki statyczne; osobne `npm run build` nie jest potrzebne. Zachowaj plik HTML bez front matter, aby nie nakładać na niego szablonu strony. Katalog `lecture/vendor/` wraz z licencją musi być dodany do Gita. Główna reguła `.gitignore` wyklucza tylko `/vendor/` w katalogu głównym (gemy Ruby), aby nie pomijać biblioteki prezentacji. Workflow sprawdza obecność plików reveal.js w wyniku budowania przed publikacją.

Drukuj z przeglądarki do PDF, z włączonymi tłami. Arkusz druku pokazuje czytelne stany podsumowujące i czysty slajd tytułowy; bez nakładania etapów animacji. Opcjonalnie dopisz `?print-pdf` do adresu przed otwarciem drukowania. PDF wymaga sprawdzenia na docelowej przeglądarce.

## Prace nad plikami

Opcjonalne narzędzia, Node.js 22+: `npm run check`, `npm run build` (komplet do publikacji w `dist/`), `npm run dev` lub `npm run preview` (localhost:8000). Zależności są już lokalne.

Zakres i ograniczenia przeprowadzonych kontroli: [docs/weryfikacja.md](docs/weryfikacja.md).


## Mars i licznik Knight Capital

Rozwinięto istniejącą planszę Marsa; całość liczy obecnie 21 slajdów i 97 stanów. Wszystkie materiały tej części są prostymi, lokalnymi SVG/HTML/CSS. Nie dodano bibliotek ani zdalnych zasobów.

Licznik uruchamia się osobnym krokiem po ujawnieniu straty. **Alt+Shift+K** przełącza start/pauzę, **Alt+Shift+X** zeruje i zatrzymuje. Skróty działają tylko przy widocznym liczniku i nie zmieniają slajdu. Po resecie start wymaga skrótu. Cofnięcie przed startowy krok lub wyjście z Knight zatrzymuje pomiar; powrót zachowuje wynik i wymaga ręcznego wznowienia. Ukrycie karty i drukowanie także pauzują licznik.

Komponent `src/knight-counter.js` korzysta z `performance.now()`: wywołania odświeżania nie stanowią zegara. Wskazanie aktualizuje się co sekundę. Czas jest przechowywany z ułamkami sekund, a kwota wyświetlana dla ukończonych sekund. Limit wynosi 2700 sekund / 460 mln USD; podpis wyjaśnia, że jest to ilustracja średniego tempa.

Przyszłe slajdy tej części oznacz `data-knight="part"`. Wspólny komponent automatycznie zmaleje do prawego górnego rogu; zarezerwuj tam miejsce. Przejście Knight → Knight zachowuje bieżący pomiar. Żadna treść tych przyszłych slajdów nie została dodana. Wydruk pokazuje statyczne `460 mln USD / 45 min`. Nie renderowano PDF ani nie uruchamiano testów przeglądarkowych.

`npm run check` obejmuje testy zegara ze sterowanym czasem, w tym przekroczenie 45 minut bez oczekiwania.


## Dalsza część Knight Capital

Dodano sześć scen po startowym liczniku: szybkość, wdrożenie 7/8, znacznik i Power Peg, analogia krzeseł, sprawnie działający błędny system oraz finał z zatrzymaniem licznika. Poprzednich 15 slajdów nie zmieniono. Całość: 21 slajdów / 97 stanów.

Na pięciu pierwszych scenach wspólny licznik działa w zarezerwowanym prawym górnym rogu. W finale `data-knight="final"` wraca na środek. Pierwszy krok go pauzuje, drugi odsłania osobny bilans historyczny, trzeci ukrywa liczby, czwarty przechodzi do zapowiedzi cudzych danych. Nie dodano części Equifax. Cofanie nie resetuje ani nie wznawia pomiaru; dotychczasowe skróty pozostają dostępne, gdy licznik jest widoczny.

Nowe zasoby: autorskie `assets/knight-server.svg` i `assets/chair.svg`. Animowane serwery mają tę samą grafikę osadzoną inline, co działa również przez `file://`. Sekwencje są skończone i resetowane dotychczasowym mechanizmem po wyjściu. Bez nowych bibliotek.

### Zakończenie i opcjonalny epilog

Część Southwest rozwija istniejącą planszę lotniska. Na schemacie A → B → C drugi krok zatrzymuje opowieść przed odpowiedzią; kolejny ujawnia brak załogi. Plansza FAA jest osobnym slajdem (`#/faa-epilog`). Aby ją pominąć, przejdź bezpośrednio do finału przez adres `index.html#/final` (tak samo w podkatalogu hostingu). Wszystkie kroki nadal obsługuje standardowa nawigacja reveal.js.

### Uzupełnienia po porównaniu ze skryptem

Prezentacja ma 36 slajdów i 149 stanów. Dodano wyjaśnienie błędnego odczytu diagnostyki Ariane, oś czasu Equifaxu i dwa kroki dotyczące barier bezpieczeństwa Knight Capital. Poprawiono otwarcie Southwest, schemat planu załogi i przejście do tablicy zadań. Otoczenie slajdów ma jednolity kolor `#080e0b`.

Nie dodano skrótów pomijania części ani nie zmieniono istniejących kroków wskazanych w analizie jako punkt 4.
