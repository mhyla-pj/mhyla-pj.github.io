# Zbuduj prezentację „VPN i Tor. Kto wysłał wiadomość nr 417?” w Reveal.js

Pracujesz jako programista frontendu i projektant wizualizacji do wykładu z kryminalistyki cyfrowej. Przygotuj w bieżącym projekcie kompletną, działającą prezentację po polsku dla studentów informatyki. Prowadzący będzie wyświetlać ją na projektorze, opowiadać, zadawać pytania i trzykrotnie przełączać się do terminala lub przeglądarki. Całość trwa 120 minut.

Przeczytaj do końca ten dokument. Zawiera kompletny scenariusz, dane ćwiczenia, kolejność odsłaniania treści, źródła i instrukcje dla prowadzącego. Nie potrzebujesz historii rozmowy ani dodatkowego pliku ze scenariuszem.

**Zrealizuj zadanie w plikach.** Sprawdź strukturę repozytorium i obowiązujące instrukcje, zaimplementuj prezentację, uruchom ją, obejrzyj, popraw zauważone błędy i przetestuj. Zakończ dopiero po wykonaniu dostępnych prac. Użyj własnego osądu przy szczegółach wizualnych. Nie zatrzymuj się po przedstawieniu koncepcji lub makiety.

## 1. Zakres i rezultat

- Wykorzystaj prawdziwe Reveal.js wraz z mechanizmem fragmentów i widokiem prezentera. Zachowaj istniejące konwencje projektu. Jeśli repozytorium zawiera inne materiały, wybierz dla tej prezentacji osobny katalog, np. `vpn-tor/`. Zachowaj zmiany użytkownika.
- W pustym projekcie wystarczą semantyczny HTML, CSS i zwykły JavaScript. Preferuj prostą strukturę z `index.html`, własnym arkuszem stylów, skryptem inicjalizującym i lokalnymi zasobami. Zależności przypnij do sprawdzonej wersji lub użyj już dostępnej kopii Reveal.js. Zachowaj licencje.
- Przygotuj katalog, który po skopiowaniu na drugi komputer można wyświetlić bez Internetu przez prosty lokalny serwer HTTP. Pliki Reveal.js, wtyczka notatek, fonty i grafiki mają być dostępne lokalnie. Podczas wykładu nie mogą być potrzebne CDN, zewnętrzne API, zdalne fonty ani instalacja pakietów. Linki bibliograficzne w notatkach mogą prowadzić do Internetu.
- W `README.md` opisz przygotowanie i uruchomienie, wskaż właściwy katalog, dokładne polecenie i lokalny URL. Dodaj krótką instrukcję sterowania, otwarcia notatek i przejść do pokazów na żywo. Jeśli stosujesz proces budowania, przygotuj też wynik gotowy do skopiowania.
- W zakres wchodzą prezentacja, notatki i instrukcja. Pokazy A, B i C przeprowadza prowadzący poza prezentacją. Nie twórz dodatkowego backendu, plików do analizy ani plansz „Demo”. Nie publikuj projektu, nie wdrażaj go na serwer publiczny i nie zmieniaj ustawień sieciowych.

## 2. Reżyseria wykładu

Głównym motywem jest pojedynczy wpis w dzienniku aplikacji. Publiczność widzi go na początku, analizuje ślady i wraca do tego samego zapisu w finale. Na slajdach 1 i 14 użyj identycznego wiersza, typografii i wyróżnienia. Na slajdzie 15 powtórz pytanie z początku i odsłoń wniosek dopiero na żądanie.

- Dokładnie **15 poziomych slajdów**, po jednym głównym `<section>` pod `.reveal .slides`. Slajd 1 jest zarazem okładką i początkiem sprawy. Slajd 15 kończy wykład. Pomiń agendę, przerywniki, dodatkowe warianty tych samych plansz i slajd z podziękowaniem.
- Treść w cytatach scenariusza, krótkie tytuły, podpisy diagramów, wybrane dane i tabele są przeznaczone dla sali. Pytanie otwierające ma być mocniejsze wizualnie od nazwy wykładu. Jeżeli tytuł i cytat mówią to samo, pokaż tę myśl tylko raz.
- Wskazówki „Na sali”, „Klik”, czasy, odpowiedzi, instrukcje przełączania okien i klucz ćwiczenia umieszczaj wyłącznie w notatkach. Odsłaniaj odpowiedź na ekranie tylko w miejscach, w których przewiduje to scenariusz. Nie umieszczaj na slajdach numerów źródeł w postaci surowych znaczników Markdown.
- Oddziel fikcyjną sprawę 001 od rzeczywistych spraw na slajdach 11–13. W slajdzie 2 zilustruj perspektywy na przykładzie innego wpisu użytkownika „kormoran”. Powiązanie wiadomości 417 z kontem K17 pozostaje ukryte do ostatniego kroku slajdu 14. Tabela na slajdzie 9 jest niezależnym przykładem.
- Zachowaj wszystkie wartości istotne dla ćwiczenia, zwłaszcza godziny, IP, identyfikatory, porty, numer wiadomości i relacje między wpisami. W fikcyjnych danych stosuj wyłącznie adresy dokumentacyjne. Nie dodawaj szczegółów spraw historycznych, których nie potwierdzają podane materiały.

## 3. Kierunek wizualny

Zaprojektuj oszczędną prezentację techniczną do dużej sali. Każdy slajd powinien mieć jeden wyraźny punkt skupienia. Wykorzystaj dużą typografię, kontrast, wolne miejsce i precyzyjnie narysowane schematy. Ogranicz tekst, żeby można było rozpoznać sens planszy z ostatniego rzędu.

- Format 16:9. Proponowane wymiary projektu to 1600 × 900. Zacznij od marginesu około 5%, tytułów 54–68 px, zwykłego tekstu 34–40 px i etykiet diagramów około 28–32 px. Dostosuj po obejrzeniu slajdów. Poprawiaj układ przed zmniejszeniem pisma.
- Ciemnogranatowe tło, ciepła biel tekstu, błękit dla trasy sieciowej i bursztyn dla aktualnie analizowanego śladu. Dla logów i adresów użyj kroju o stałej szerokości. Zadbaj o polskie znaki. Wyraźnie odróżniaj cyfry 0 i 1 od liter O i I.
- Wykorzystuj bezpośrednie podpisy przy obiektach, wspólne osie i wyrównane kolumny. Istotna zmiana ma być zauważalna także bez rozróżniania kolorów. Użyj np. klamry, obrysu lub zmiany rodzaju linii.
- Zrezygnuj z kafelków przypominających panel administracyjny, ozdobnych ramek, neonowych efektów, zdjęć hakerów, animowanego tła i emoji. Logi i tabele mają pozostać zaznaczalnym tekstem. Rysunki sieci wykonaj jako własne, edytowalne SVG z `viewBox`, krótkim opisem i unikalnymi identyfikatorami. Każde połączenie powinno mieć poprawne końce i omijać napisy.
- W slajdach 4–7 utrzymuj stałe współrzędne laptopa i serwisu WWW. Wyróżnij zasięg tunelu VPN i zasięg HTTPS dwoma odrębnymi oznaczeniami. Przy przejściu do Tora zachowaj punkty odniesienia. Na slajdzie 7 po zdjęciu trzech warstw pozostaw widoczny rdzeń TLS. Na slajdzie 8 pokaż odrębne role punktu wprowadzającego i punktu spotkania.

## 4. Nawigacja i animacje

Każde naciśnięcie klawisza „Dalej” ma ujawniać odpowiedź, zmieniać stan schematu lub przechodzić do kolejnego slajdu. Prowadzący decyduje, jak długo grupa ogląda dany stan. Bez automatycznego przewijania i zapętlonych animacji.

- Użyj natywnych fragmentów Reveal.js. Elementy zmieniające się równocześnie powinny mieć taki sam `data-fragment-index`. Kolejne kolumny tabel odsłaniaj grupami bez przesuwania reszty treści. Zachowuj miejsce ukrytych komórek.
- Do przejść między pokrewnymi slajdami wykorzystaj `data-auto-animate` i wspólne `data-id`, jeśli poprawiają ciągłość. Ruch wewnątrz SVG wykonaj przez CSS i stan fragmentów. Jeśli potrzebujesz JavaScriptu, wyprowadzaj pełny stan z aktualnego slajdu i kroku, aby cofanie i ponowne wejście dawały przewidywalny wynik.
- Przejścia powinny trwać około 300–450 ms. Po ustaniu animacji treść musi pozostać czytelna. Obsłuż `prefers-reduced-motion` bez utraty kolejnych stanów. Nie zastępuj natywnej obsługi klawiatury Reveal.js własnym globalnym mechanizmem.
- Włącz obsługę adresów slajdów i widok prezentera. Upewnij się, że strzałki i spacja obsługują zwykłą nawigację, a powrót z innego okna pozostawia właściwy stan. Unikaj pustych przejść, w których zmienia się wyłącznie dekoracja.

Liczba kroków po wejściu na poszczególne slajdy powinna wynosić odpowiednio:

```text
Slajd       01 02 03 04 05 06 07 08 09 10 11 12 13 14 15
Kroki        0  2  2  3  2  2  3  2  2  3  2  2  2  3  1
```

Daje to 15 stanów początkowych i 31 kroków wewnątrz slajdów. Kilka elementów odsłanianych jednym kliknięciem liczy się jako jeden krok.

## 5. Notatki i poprawność

Każdy slajd ma mieć własne `<aside class="notes">` z zakresem minut, krótkimi wskazówkami do mówienia po polsku, pytaniem do grupy, oczekiwanym kierunkiem odpowiedzi i instrukcją kolejnych odsłonięć. Przypisz do slajdów właściwe odnośniki z listy źródeł. Na slajdach 11–13 zachowaj też krótkie źródła na ekranie. Parafrazy oznacz jako streszczenia, nie jako cytaty.

Do końca notatek na slajdach 3, 8 i 10 dołącz odpowiednio pokaz A, B i C. Podaj czas, przygotowanie, komendy lub czynności, oczekiwaną obserwację, wariant awaryjny i numer slajdu, od którego należy wznowić prezentację. Przy pokazie A możesz użyć jako wariantu awaryjnego zapisanego przykładu dwóch połączeń z różnymi portami źródłowymi.

Pilnuj rozróżnień istotnych dla kryminalistyki. Możliwość obserwacji danych i ich zachowanie w logu to osobne ustalenia. Połączenie, sesja, konto, urządzenie i konkretna osoba wymagają odrębnych podstaw do identyfikacji. W przykładzie z czasem pokaż niezależny pomiar rozbieżności zegara. W sprawie Harvardu podaj godzinę odbioru wiadomości jako przybliżoną. Nie dopowiadaj dokładnej godziny połączenia studenta z Torem.

## 6. Sprawdzenie przed oddaniem

1. Uruchom gotową wersję przez HTTP. W zwykłej przeglądarce lub przez Playwright sprawdź liczbę slajdów, notatek i kolejnych stanów. Przejdź do końca i wróć. Zwróć uwagę na slajdy 7, 10, 13, 14 i 15, zwłaszcza na ponowne ukrycie odpowiedzi.
2. Obejrzyj zrzuty widoku projektora w 1366 × 768 oraz 1920 × 1080. Sprawdź początek i koniec każdej planszy oraz wszystkie pośrednie stany ważnych animacji. Sprawdź, czy napisy nie nachodzą na strzałki, tabele się nie przesuwają, nic nie wystaje poza kadr i treść nie jest ucinana. Popraw wykryte problemy i powtórz test.
3. Sprawdź działanie przy zablokowanych żądaniach zewnętrznych, z dozwolonym lokalnym serwerem. Sprawdź konsolę przeglądarki, zasoby oraz widok prowadzącego. Upewnij się, że treść notatek nie jest wyświetlana publiczności.
4. W odpowiedzi końcowej podaj po polsku ścieżkę do wyniku, polecenie uruchomienia, adres lokalny, skróty klawiaturowe i krótką informację o testach. Wymień rzeczy, które prowadzący musi mieć do pokazów. Wskaż uczciwie każdą kontrolę, której nie udało się wykonać.

---

## Scenariusz do zaimplementowania

## Pomysł na wykład

Zacznij od jednego wpisu z dziennika aplikacji. Poproś salę o hipotezę i zapisz ją na tablicy. Przez pierwszą godzinę zmieniaj drogę tego samego żądania do serwera. W drugiej sprawdź ze studentami, które ślady pozwalają połączyć zdarzenia. W finale wróć do pierwszego wpisu i poproś o jedno zdanie, które student podpisałby w opinii.

Wiadomość nr 417, konta, adresy, godziny i dokumenty ćwiczeniowe są fikcyjne. Slajdy 11–13 dotyczą trzech rzeczywistych spraw. Warto rozdzielić oba rodzaje materiałów widocznym podpisem.

## Plan zajęć

| Minuty | Ekran | Przebieg |
|---|---|---|
| 00–10 | 1–2 | Wiadomość nr 417. Prywatność, pseudonimowość i anonimowość |
| 10–20 | 3 i pokaz A | NAT, CGNAT i zapis połączenia w terminalu |
| 20–35 | 4–5 | Pakiet w tunelu VPN i granice widoczności HTTPS |
| 35–55 | 6–8 | Obwód Tora, warstwy szyfrowania i usługa onion |
| 55–65 | Pokaz B | VPN i Tor Browser. Adres IP, obwód i stan przeglądarki |
| 65–85 | 9–10 i pokaz C | Sesje, korelacja czasu, metadane załącznika |
| 85–105 | 11–13 | Ryan Lin, Ross Ulbricht i Eldo Kim |
| 105–120 | 14–15 | Analiza logów i sformułowanie wniosku |

## Jak czytać scenariusz

Tytuł slajdu i tekst w cytacie to treść dla studentów. Etykiety pojawiają się bezpośrednio przy elementach diagramu. Pozostałe wskazówki są dla prowadzącego. Jeden klik odsłania grupę powiązanych informacji. Wejście na slajd pokazuje od razu pierwszy sensowny obraz.

- **Kompozycja.** Format 16:9. Ciemny granat, jasny tekst, błękitna trasa sieciowa i bursztynowe wyróżnienie badanego pola. Wyróżnienie zawsze ma też obrys, podkreślenie lub podpis. W logach użyj cyfr o stałej szerokości.
- **Stałe punkty.** Na slajdach 4–7 po lewej zawsze stoi ten sam laptop, po prawej ten sam serwis WWW. W tym samym miejscu po prawej pojawia się IP widoczne w logu. Na slajdzie 8 zmienia się także rodzaj usługi.
- **Sterowanie.** Zwykle wystarczą jeden lub dwa kroki. Trzy kroki zostaw dla przebiegu szyfrowania i finałowego ćwiczenia. Każdy stan ma pozostać czytelny po zatrzymaniu na kilka minut.
- **Przejście do systemu.** Po slajdach 3, 8 i 10 przełącz okno. Po pokazach wróć odpowiednio na slajdy 4, 9 i 11. Nie dodawaj plansz z napisem „Demo”.

## Slajdy i pokazy

### 01. VPN i Tor (00–03 min)

> **Kto wysłał wiadomość nr 417?**  
> `12:04:08 UTC   203.0.113.20   POST /wiadomosci   201`  
> Sprawa 001, dane fikcyjne

**Obraz.** Pod dużym pytaniem jeden czytelny wiersz z dziennika aplikacji. Na slajdzie 14 umieść ten wiersz nad tabelą, w tym samym miejscu. Bez animacji.

**Na sali.** „Administrator forum przesłał nam ten wycinek. O jaką jedną informację poprosilibyście go w pierwszej kolejności?” Zapisz dwie odpowiedzi. Jeśli ktoś poprosi o dane właściciela IP, zostaw tę propozycję do końca zajęć.

### 02. Anonimowy dla kogo? (03–10 min)

> **Czytelnik** widzi podpis „kormoran”.  
> **Serwis** rozpoznaje konto.  
> **Operator sieci** obserwuje połączenie.

**Obraz.** Na środku krótki post z podpisem „kormoran”. Od niego prowadzą trzy linie do oddzielnych obserwatorów. Przy operatorze pokaż mały fragment ruchu do serwera, bez treści posta. To przykład zwykłego połączenia HTTPS.

**Klik 1.** Odsłoń widok serwisu z numerem konta `K17`. **Klik 2.** Dodaj perspektywę operatora z adresem docelowym i godziną. Uczestnicy mogą porównać, co wie każda strona.

**Na sali.** Omów prywatność treści, powtarzalność pseudonimu i anonimowość względem wskazanego obserwatora. „Czytelnik rozpoznaje autora kolejnego wpisu po podpisie. Co jeszcze musi ustalić, żeby poznać jego nazwisko?” Zaznacz, że to ilustracja pojęć. Powiązanie konkretnej wiadomości z kontem wymaga wpisu w logach.

### 03. Ilu abonentów korzysta z jednego IP? (10–16 min)

> `12:01:00 UTC   198.51.100.10   TCP`  
> **Którego pola brakuje?**

**Obraz.** Dwaj abonenci A i B, u każdego domowy router. Oba łącza prowadzą do jednego urządzenia CGNAT u operatora, dalej do wspólnego serwera. Pokaż różnicę między grupą urządzeń w domu i grupą abonentów operatora.

**Klik 1.** Dwie linie wychodzące do tego samego serwera otrzymują wspólny adres `198.51.100.10`. **Klik 2.** Przy liniach pojawiają się publiczne porty źródłowe `51824` i `53110`. W pierwszym wierszu ujawnij `:51824` i podświetl trasę A.

**Na sali.** W tym przykładzie operator ma odpowiedni zapis mapowania. Pokaż, dlaczego potrzebne są czas, strefa, protokół i port źródłowy, czasem również dane celu. Omów zmianę przydziału adresu w czasie. Zakończ pytaniem „Wskazaliśmy łącze A. Kto siedział przy laptopie?”. Źródło [1].

### Pokaz A. Co naprawdę trafia do logu? (16–20 min)

**Poza prezentacją.** Dwa terminale obok siebie. W pierwszym uruchom serwer w pustym katalogu, w drugim wyślij dwa żądania. Ten pokaz działa lokalnie i ilustruje porty oraz format logu. Na interfejsie pętli zwrotnej nie zachodzi pokazana wcześniej translacja CGNAT.

**Terminal serwera**

```bash
cd "$(mktemp -d)"
python3 -m http.server 8000 --bind 127.0.0.1
```

**Terminal klienta**  
Uruchom to samo polecenie dwukrotnie. Długą część z formatem można przygotować w historii terminala.

```bash
curl -sS -o /dev/null \
  -w 'klient %{local_ip}:%{local_port}   serwer %{remote_ip}:%{remote_port}\n' \
  http://127.0.0.1:8000/
```

**Pytanie przed drugim wywołaniem.** „Który z tych portów może teraz się zmienić?”

**Wynik.** Port serwera pozostaje równy `8000`. Kolejne połączenia zwykle dostają różne porty źródłowe. W domyślnym logu tego serwera widać adres klienta bez jego portu. Wskaż różnicę między danymi dostępnymi podczas połączenia a tym, co zachowało się w pliku. Zatrzymaj serwer przez Ctrl+C. Wróć na slajd 4. Źródła [2–3].

### 04. Gdzie kończy się tunel VPN? (20–28 min)

> **Tunel VPN**  od urządzenia do bramy VPN  
> **HTTPS**  od przeglądarki do serwisu

**Obraz.** Laptop po lewej, sieć operatora w środku, serwer WWW po prawej. Nad trasą biegnie cienka ciągła linia HTTPS. W dolnej części jest miejsce na powiększony przekrój pakietu.

**Klik 1.** Na trasie pojawia się brama VPN. Grubsza półprzezroczysta osłona sięga od laptopa do bramy. Przy operatorze widać adres bramy jako cel zewnętrznego pakietu.

**Klik 2.** Pokaż przekrój na przykładzie WireGuard. Podpisz zewnętrzne nagłówki IP i UDP oraz zaszyfrowany pakiet wewnętrzny z danymi TLS. To schemat warstw, bez proporcji bajtowych.

**Klik 3.** Zaznacz koniec osłony przy bramie. Za bramą pakiet traci zewnętrzną warstwę VPN, a zarys tunelu na wcześniejszym odcinku pozostaje widoczny. Linia HTTPS biegnie dalej do serwisu. W logu WWW pojawia się `203.0.113.20`, adres wyjściowy z przykładu.

**Na sali.** Rozdziel funkcje tunelowania, szyfrowania i wyjścia do Internetu. Przykład dotyczy konsumenckiego VPN z pełnym tunelem i translacją na wyjściu. Przy firmowym VPN część ruchu może nadal korzystać z lokalnej trasy. Źródła [4–6].

### 05. Kto widzi żądanie POST? (28–35 min)

> `POST /wiadomosci`  
> **Co widzi operator? Co widzi brama VPN? Co zapisze serwis?**

**Obraz.** Zachowaj trasę ze slajdu 4. Pod odpowiednimi miejscami diagramu umieść poniższe trzy krótkie podpisy. Pełne zdanie z pytaniami może zniknąć po pierwszym kliknięciu.

| Operator dostępu | Brama VPN | Serwis WWW |
|---|---|---|
| Połączenie z bramą VPN | IP klienta i IP celu | IP wyjścia i treść żądania |

**Klik 1.** Pokaż równocześnie trzy odpowiedzi dla HTTPS w tunelu. **Klik 2.** Na chwilę przełącz schemat na HTTP. Na odcinku za bramą ujawnia się `POST /wiadomosci`. Zapytaj, na którym odcinku treść stała się czytelna.

**Na sali.** Załóż prawidłowo zestawione połączenie TLS między przeglądarką a serwisem, bez pośrednika kończącego TLS, oraz ruch i DNS objęte tunelem. IP klienta przy bramie oznacza adres źródłowy widoczny dla tej bramy. Zwróć uwagę na różnicę między możliwością obserwacji i faktycznym prowadzeniem logów. Źródła [4–5].

### 06. Jak Tor buduje obwód do strony WWW? (35–42 min)

> **Guard**  węzeł wejściowy  
> **Middle**  węzeł pośredni  
> **Exit**  węzeł wyjściowy

**Obraz.** Zachowaj laptop i zwykłą witrynę HTTPS z poprzedniego slajdu. Pomiędzy nimi umieść trzy węzły. Każdy dostaje nazwę przy swojej pozycji. Trasa ma pięć punktów łącznie z końcami.

**Klik 1.** Zaznacz sąsiadów węzła wejściowego. Podpis przy nim brzmi „Zna IP klienta”. **Klik 2.** Przenieś wyróżnienie na wyjście. Pokaż „Zna cel połączenia” i adres widoczny w logu serwisu `192.0.2.30`.

**Na sali.** Wskaż, że pośrednik zna sąsiednie węzły. Przyjmij typowy trójelementowy obwód bez mostka i dodatkowego VPN. Wyjaśnij rolę względnie stałego węzła wejściowego. Tor Browser kieruje przez Tor swój ruch, pozostałe aplikacje mogą korzystać z innych tras. Źródła [7–9].

### 07. Co odsłania każda warstwa? (42–49 min)

> **Co może odczytać węzeł wyjściowy?**

**Obraz.** Na górze pozostaje trasa ze slajdu 6. Pod nią duże powiększenie danych wysyłanych w już zbudowanym obwodzie. W środku wyróżnij rdzeń `TLS`. Wokół niego trzy podpisane warstwy Tora. Każda warstwa ma też inny typ obrysu.

**Trzy kliknięcia.** Kolejno podświetl Guard, Middle i Exit. Z każdym krokiem usuń jedną zewnętrzną warstwę. Po ostatnim kroku pozostaje `TLS`. Zatrzymaj obraz i daj sali chwilę na odpowiedź.

**Na sali.** „Gdybym teraz zajrzał do danych przekazywanych przez wyjście, czy zobaczyłbym treść posta?” Przy prawidłowym HTTPS treść odczyta dopiero usługa kończąca TLS. Rysunek jest modelem logicznym szyfrowania danych w kierunku serwera. Tor przesyła strumienie w komórkach, więc unikaj przedstawienia go jako trzech tuneli IP włożonych w siebie. Źródła [5, 7–8].

### 08. Gdzie jest wyjście przy adresie .onion? (49–55 min)

> **Klient**  i  **usługa onion**  
> **Punkt spotkania**  (rendezvous point)

**Obraz.** Po lewej klient, po prawej usługa. Zachowaj wizualną symetrię obu stron. W górnej części diagramu wydziel punkt wprowadzający. Pośrodku zostaw miejsce na punkt spotkania.

**Klik 1.** Pokaż obwód klienta do wybranego punktu spotkania, a linią przerywaną zaznacz przekazanie zaproszenia przez punkt wprowadzający. **Klik 2.** Usługa zestawia własny obwód do punktu spotkania. Wygaś ścieżkę zaproszenia. Zostają oba obwody i połączenie wewnątrz Tora.

**Na sali.** Wyjaśnij krótko rolę deskryptora i punktu wprowadzającego. Każdy łuk oznacza cały obwód. Ruch do usługi onion nie wychodzi przez Exit do publicznego WWW. Przed przełączeniem okna uprzedź, że pokaz dotyczy zwykłej strony HTTPS, dzięki czemu będzie można obserwować adres wyjścia. Źródło [10].

### Pokaz B. Czy nowy obwód oznacza nową sesję? (55–65 min)

**Poza prezentacją.** Przygotuj przed zajęciami zwykłą przeglądarkę, klienta VPN oraz Tor Browser. Użyj własnej strony testowej dostępnej z Internetu przez HTTPS. Na stronie wystarczą adres widziany przez serwer, losowy identyfikator demonstracyjny w cookie pierwszej strony i licznik wizyt dla tego identyfikatora. Strona powinna nadawać nowy identyfikator tylko przy braku cookie. Nie pokazuj tokenów uwierzytelniających ani kont osobistych.

| Minuty | Czynność | Co ma zauważyć sala |
|---|---|---|
| 55–57 | Otwórz stronę w zwykłej przeglądarce i odśwież | Identyfikator zostaje, licznik rośnie. |
| 57–59 | Włącz przygotowany VPN, ponownie odśwież | Serwer zwykle widzi inny adres. W tym samym profilu cookie pozostaje. |
| 59–61 | Wyłącz VPN. Otwórz tę samą stronę w Tor Browser i rozwiń widok obwodu | Osobny profil ma własne cookie. Widać węzły na trasie. |
| 61–63 | Wybierz „New Tor Circuit for this Site” | Porównaj obwód i cookie. Nowy obwód zachowuje stan tej strony. |
| 63–65 | Wybierz „New Identity”, wróć na stronę | Przeglądarka czyści cookies. Strona wydaje nowy identyfikator. |

**Przed zmianą obwodu.** Poproś o głosowanie, czy licznik zacznie od jedynki. Zwróć uwagę, że zmiana obwodu nie gwarantuje zmiany adresu wyjścia. Po otwarciu innej przeglądarki zmienił się również profil. To dwa różne eksperymenty.

**Przygotowanie.** Otwórz prezentację w osobnym oknie zwykłej przeglądarki. Funkcja „New Identity” zamyka karty i okna Tor Browser. Sprawdź wcześniej dostępność strony z sieci uczelnianej. Gdy przed stroną działa pośrednik, zweryfikuj, jaki adres rzeczywiście wyświetla aplikacja. Źródło [11].

**Wariant bez własnego hostingu lub dostępu do Tora.** W zwykłej przeglądarce otwórz dwie odrębne sesje na lokalnej stronie demonstracyjnej albo użyj dwóch czystych profili. Pokaż, jak zmienia się cookie po odświeżeniu i po wyczyszczeniu danych witryny. Dla części sieciowej wykorzystaj wcześniej zapisane widoki obwodu i wyników albo poniższe fikcyjne odczyty w edytorze tekstu. Połączenie z `localhost` nie pokaże publicznego adresu wyjściowego.

| Przykładowy stan | Adres widziany przez WWW | Cookie demonstracyjne | Licznik |
|---|---|---|---:|
| Zwykła przeglądarka | 198.51.100.10 | P7 | 1 |
| Ten sam profil z VPN | 203.0.113.20 | P7 | 2 |
| Tor Browser | 192.0.2.30 | T4 | 1 |
| Inny obwód, ta sama strona | 192.0.2.44 | T4 | 2 |
| Nowa tożsamość | 192.0.2.51 | T9 | 1 |

### 09. Po czym serwis łączy wizyty? (65–72 min)

> **Czy to ta sama sesja? Czy to ta sama osoba?**

**Obraz.** Pod pytaniem umieść trzy wiersze z oddzielnego, fikcyjnego przykładu. Zachowaj tylko cztery pola.

| Wizyta | IP widoczne w serwisie | Sesja | Konto |
|---|---|---|---|
| 1 | 198.51.100.10 | S7 | K2 |
| 2 | 203.0.113.20 | S7 | K2 |
| 3 | 203.0.113.20 | S9 | K2 |

**Klik 1.** Po głosowaniu odsłoń kolumnę sesji i obejmij jedną klamrą dwa pola `S7`. **Klik 2.** Odsłoń konto `K2` we wszystkich wierszach. Po każdym odsłonięciu zapytaj, co teraz można stwierdzić z większą pewnością.

**Na sali.** Wyjaśnij różnicę między identyfikatorem w cookie, sesją rozpoznawaną przez serwer i kontem po uwierzytelnieniu. Dla kontrastu podaj dwie podobnie skonfigurowane przeglądarki w sali komputerowej. Zbieżność języka, wersji i parametrów ekranu ma inną wartość niż zapis aplikacji o konkretnej sesji. Omów krótko ograniczenia fingerprintingu i ochronę stosowaną przez Tor Browser. Źródła [11–12].

**Ustnie, jeśli grupa pyta o wycieki.** Rozdziel ruch aplikacji poza tunelem, drogę zapytań DNS i obsługę IPv6. Za każdym razem nazwij obserwatora i informację, którą otrzymał. Samo zapytanie DNS nie ujawnia treści wpisu. Do dalszej dyskusji wystarczy jedno pytanie „Czy klient poczty na tym laptopie korzysta z tej samej trasy co Tor Browser?”.

### 10. Czy te dwa zdarzenia były równoczesne? (72–79 min)

> **Aplikacja**  `12:04:08 UTC`  publikacja wiadomości 417  
> **Sieć uczelni**  `13:04:14 CET`  połączenie z bramą VPN

**Obraz.** Dwie poziome osie, po jednym znaczniku. Obie dotyczą 16 grudnia tego samego roku. Na wejściu zegary mają odrębne podpisy, a punkty nie są jeszcze wyrównane.

**Klik 1.** Po przeliczeniu CET na UTC dolny podpis zmienia się na `12:04:14 UTC`. Na wspólnej skali pokaż różnicę sześciu sekund.

**Klik 2.** Ujawnij niezależny pomiar zegara rejestratora sieciowego. „Zegar spieszył się o 6 s”. Przesuń dolny punkt na `12:04:08 UTC`. Oryginalny zapis zostaw w mniejszym podpisie.

**Klik 3.** Dodaj dwa inne połączenia w tym samym przedziale. Zapytaj, czy wcześniejsza hipoteza nadal jest równie mocna.

**Na sali.** Samo dopasowanie czasu nie wskazuje autora żądania. Pomiar przesunięcia musi pochodzić z niezależnego źródła. Nie dobieramy go do oczekiwanej tezy. Zapytaj, czy zapis połączenia z bramą opisuje to samo zdarzenie, co utworzenie wiadomości. Wykorzystaj ten fragment jako ćwiczenie z oceny logów, bez przypisywania ruchu konkretnej osobie.

### Pokaz C. Kto jest autorem załącznika? (79–85 min)

**Poza prezentacją.** W terminalu przejdź do katalogu z dwoma przygotowanymi, fikcyjnymi PDF-ami. Pierwszy to załącznik do wiadomości nr 417. Drugi to wzór udostępniony całej grupie. Oba mają różne tytuły i to samo pole `Author` o wartości `Pracownia 204`. Na Linuksie polecenie `pdfinfo` znajdziesz w pakiecie `poppler-utils`. Przed zajęciami wyeksportuj oba dokumenty i sprawdź wartości pól.

**Najpierw pokaż tylko załącznik.**

```bash
pdfinfo zalacznik.pdf | grep -E '^(Title|Author|Creator|Producer):'
```

„Czy w opinii możemy już napisać, w jakiej sali powstał dokument?” Poproś o uzasadnienie. Dopiero teraz pokaż wzór.

```bash
pdfinfo wzor.pdf | grep -E '^(Title|Author|Creator|Producer):'
```

**Wniosek.** Pole autora może pochodzić z ustawień programu lub ze wzoru. Zbieżność metadanych dopuszcza kilka wyjaśnień. Nie rozstrzyga też, kto przesłał załącznik. Źródło [13].

**Wariant bez przygotowanych plików.** W edytorze tekstu pokaż dwa krótkie, jawnie przykładowe odczyty. Odsłoń drugi po odpowiedziach sali.

| Pole | zalacznik.pdf | wzor.pdf |
|---|---|---|
| Title | Raport 417 | Wzór raportu |
| Author | Pracownia 204 | Pracownia 204 |

## Trzy sprawy z akt

W każdym przypadku pokaż najpierw jedno ustalenie. Daj studentom czas na wskazanie ograniczenia tego śladu. Następnie odsłoń materiał, który wpłynął na ocenę sprawy. U dołu każdego slajdu umieść krótki odsyłacz do dokumentu. Pełne adresy pozostaw w notatkach.

### 11. Ryan Lin i PureVPN (85–91 min)

> **Jakie informacje połączyły dom i miejsce pracy?**  
> USA, 2017 r.

**Obraz.** Dwa punkty podpisane „Łącze domowe” oraz „Sieć pracodawcy”. Obie linie dochodzą do jednego pola z pytajnikiem.

**Klik 1.** W polu pojawia się „Ten sam klient usługi VPN”. **Klik 2.** Obok pokaż oddzielny ślad „Zbliżone czasy dostępu do kont”.

**Na sali.** Według oświadczenia agenta w sprawie cyberstalkingu PureVPN powiązał dwa źródłowe adresy IP z tym samym klientem. Śledczy zestawiali to z zapisami dostępu do kont. Zapytaj, co można ustalić na podstawie danych połączeń bez znajomości treści wiadomości. Ogranicz wniosek do zapisów opisanych w aktach z 2017 r.

**Stopka.** *United States v. Lin, oświadczenie agenta FBI, pkt 52.* Źródło [14].

### 12. Ross Ulbricht i Silk Road (91–98 min)

> **Ile mówi powtórzony pseudonim?**  
> `altoid`

**Obraz.** Dwa fragmenty osi czasu. U góry publiczne wpisy na forach. U dołu materiały z laptopa i konta pocztowego. Zamiast zrzutów całych witryn użyj krótkich polskich opisów z zaznaczeniem, że to streszczenie.

**Klik 1.** Przy pierwszym wpisie o Silk Road i przy późniejszym ogłoszeniu podkreśl `altoid`. Przy ogłoszeniu odsłoń „Adres e-mail powiązany z Ulbrichtem”. Zatrzymaj się na pytanie o możliwość skopiowania pseudonimu.

**Klik 2.** W dolnej części zestaw „Zapis rozmowy DPR o podróży” z „Planem podróży w poczcie Ulbrichta”. To konkretne porównanie opisane przez sąd apelacyjny.

**Na sali.** Wyjaśnij, że DPR to Dread Pirate Roberts, pseudonim administratora. Oddziel publiczny trop od dowodów z urządzenia. Zapytaj, czy pojedyncza zgodność planów podróży wystarczyłaby do takiego samego wniosku. Zwróć uwagę na szerszy materiał opisany w orzeczeniu.

**Stopka.** *WIRED, 2013. United States v. Ulbricht, sąd apelacyjny, 2017.* Źródła [15–16].

### 13. Harvard, 16 grudnia 2013 r. (98–105 min)

> **Kto wysłał wiadomości, które uczelnia odebrała około 8:30?**

**Obraz.** W górnej połowie oś poranka. Przedział niepewności podpisany „W tych godzinach student użył Tora” kończy się przed znacznikiem „Około 8:30, odbiór e-maili”. Wyraźnie zaznacz, że dokument podaje przedział, w którym nastąpiło użycie Tora. Nie sugeruj ciągłej sesji ani dokładnej godziny połączenia.

**Klik 1.** Pokaż dwa zdania. „Nadawca użył Guerrilla Mail przez Tor. Eldo Kim korzystał z Tora w uczelnianym Wi-Fi w poprzedzających godzinach”. Zatrzymaj prezentację. Zapytaj, jaką opinię można napisać tylko na tej podstawie.

**Klik 2.** Dopiero po dyskusji dodaj poniżej „Wieczorem Kim przyznał się do autorstwa wiadomości”. Wróć do hipotez podanych przez studentów.

**Na sali.** Według agenta FBI student chciał uniknąć egzaminu o 9:00. W dokumencie nie podano, że był jedynym użytkownikiem Tora na uczelni ani że uczelnia odtworzyła trasę konkretnej wiadomości. Nie rysuj linii łączącej urządzenie bezpośrednio z wiadomościami.

**Stopka.** *United States v. Kim, oświadczenie Thomasa M. Daltona, pkt 5 i 8–12.* Źródło [17].

## Zakończenie

### 14. Sprawa 001. Które wpisy można połączyć? (105–115 min)

> **Kto wysłał wiadomość nr 417?**  
> Dziennik aplikacji, 16 grudnia, czas UTC. Dane fikcyjne.

**Obraz na wejściu.** Wróć do wiersza z pierwszego slajdu. Wyróżnij go na tle pozostałych zdarzeń w tabeli. Początkowo zakryj tylko kolumnę sesji i informacje o rodzaju adresu. Skróty sesji są unikalne w tym ćwiczeniu.

| Czas UTC | IP | Sesja | Zdarzenie |
|---|---|---|---|
| 12:01:00 | 198.51.100.10 | A81 | Otwarcie edytora |
| **12:04:08** | **203.0.113.20** | **A81** | **Publikacja nr 417** |
| 12:07:00 | 203.0.113.20 | B91 | Odczyt nr 417 |
| 12:09:00 | 192.0.2.30 | C11 | Odczyt nr 417 |
| 12:12:00 | 192.0.2.30 | C12 | Odczyt nr 417 |

**105–107.** Daj studentom minutę na samodzielny wybór pary wpisów, a potem zbierz dwie odpowiedzi. Poproś o kryterium wyboru.

**Klik 1, 107–109.** Odsłoń podpisy rodzajów adresów w kolejności „Operator dostępu”, „Wyjście VPN”, „Wyjście Tora”. W przykładzie dotyczą chwili zdarzenia. Wskaż zwłaszcza publikację i odczyt z tego samego IP.

**Klik 2, 109–112.** Odsłoń identyfikatory sesji. Zaznacz klamrą dwa pola `A81`. „Czy ktoś zmienia swoją pierwszą odpowiedź? Co dokładnie ją zmieniło?”

**Klik 3, 112–115.** Dodaj pod tabelą wyciąg z rejestru aplikacji. „W chwili publikacji sesja A81 była uwierzytelniona na koncie K17 (kormoran)”. Przypomnij też, że załącznik i powszechnie dostępny wzór miały takie samo pole autora. Poproś pary o jedno zdanie do opinii i jedną hipotezę alternatywną.

**Klucz dla prowadzącego.** Log łączy otwarcie edytora i publikację przez tę samą sesję. Wspólny adres wyjściowy nie rozstrzyga, kto odczytał wiadomość. Różne identyfikatory mogą należeć do sesji tej samej osoby. Zmiana IP w A81 jest zgodna z przejściem na VPN, ale same zapisy nie pokazują, kto uruchomił klienta VPN ani kto obsługiwał urządzenie. Ustalona sesja może być otwarta na współdzielonym komputerze.

### 15. Co wpiszesz do opinii? (115–120 min)

> **Kto wysłał wiadomość nr 417?**

**Obraz.** Pod pytaniem duża przestrzeń na jedno zdanie. Przez pierwsze dwie minuty zostaw na ekranie wyłącznie pytanie. Przypomnij odpowiedzi z tablicy z początku wykładu.

**Jeden klik.** Odsłoń proponowany wniosek.

> Aplikacja zarejestrowała publikację wiadomości nr 417 w sesji A81, powiązanej w tym czasie z kontem K17. Dostępne zapisy nie pozwalają ustalić, kto obsługiwał urządzenie.

**Ostatnie pytanie do sali.** „Jaki dodatkowy ślad pomógłby odróżnić właściciela konta od osoby, która zastała otwartą sesję w pracowni?”. Przykładowe odpowiedzi to niezależny zapis pracy na stanowisku i artefakty lokalnego edytora z właściwego czasu. Każda wymaga sprawdzenia, co rzeczywiście potwierdza.

## Źródła do notatek

1. [RFC 6302, Logging Recommendations for Internet-Facing Servers, sekcje 2–3](https://www.rfc-editor.org/rfc/rfc6302.html)
2. [Python, http.server, uruchamianie serwera lokalnego](https://docs.python.org/3/library/http.server.html)
3. [curl, opcja --write-out oraz pola local_port i remote_port](https://curl.se/docs/manpage.html)
4. [EFF, Choosing the VPN That's Right for You](https://ssd.eff.org/module/choosing-vpn-thats-right-you)
5. [EFF, What Should I Know About Encryption?](https://ssd.eff.org/module/what-should-i-know-about-encryption)
6. [WireGuard, opis enkapsulacji pakietów IP](https://www.wireguard.com/)
7. [Tor Specifications, A short introduction to Tor](https://spec.torproject.org/intro/index.html)
8. [Tor Project, Tor cryptographic keys](https://support.torproject.org/about-tor/how-tor-works/key-management/)
9. [Tor Project, Understanding guard relays](https://support.torproject.org/tor-browser/security/guard-relay/) i [Tor Browser best practices](https://support.torproject.org/tor-browser/security/using-tb-safely/)
10. [Tor Project, How do Onion Services work?](https://community.torproject.org/onion-services/overview/)
11. [Tor Project, Managing identities](https://support.torproject.org/tor-browser/features/managing-identities/)
12. [Tor Project, Fingerprinting protections](https://support.torproject.org/tor-browser/features/fingerprinting-protections/)
13. [Ubuntu, dokumentacja pdfinfo](https://manpages.ubuntu.com/manpages/noble/man1/pdfinfo.1.html)
14. [United States v. Lin, oświadczenie agenta, pkt 52, PDF](https://www.justice.gov/d9/press-releases/attachments/2017/10/06/lin_affidavit_complaint_0.pdf)
15. [WIRED, A guide to the Silk Road shutdown, publiczne wpisy i pseudonim](https://www.wired.com/story/silk-road-guide/)
16. [United States v. Ulbricht, 2nd Circuit, 2017, opis materiału z laptopa i poczty](https://law.justia.com/cases/federal/appellate-courts/ca2/15-1815/15-1815-2017-05-31.html)
17. [United States v. Kim, oświadczenie agenta Thomasa M. Daltona, s. 2–4, PDF](https://assets1.cbsnewsstatic.com/i/cbslocal/wp-content/uploads/sites/3859903/2013/12/kim-1.pdf)

Dokumentacja Reveal.js zawiera opisy [fragmentów](https://revealjs.com/fragments/), [animacji przejść między slajdami](https://revealjs.com/auto-animate/) i [widoku prowadzącego](https://revealjs.com/speaker-view/).
