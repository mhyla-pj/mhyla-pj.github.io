# VPN i Tor. Kto wysłał wiadomość nr 417?

Scenariusz prowadzącego · 120 minut · 22 slajdy. Pogrubione wskazówki służą prowadzącemu. Pozostały tekst można mówić wprost. Przy każdym „Klik” naciśnij → raz. Po ostatnim kroku przejdź do następnej planszy. Przy pokazach A, B i C najpierw przełącz okno, pozostawiając slajd w ostatnim stanie.

**Wirtualka** · A po 5 (16–20 min), B po 13 (55–65 min), C po 16 (79–85 min). Przygotowanie opisuje [README](README.md).

## 01 · 00–03 min · Kto wysłał wiadomość nr 417?

### Wejście

**00–01 · Wskaż kolejno czas, adres, POST i 201. Zostaw na tablicy miejsce na dwie hipotezy.**

Dzień dobry. Dzisiaj jesteście zespołem, który ma podpisać opinię w sprawie jednego wpisu na forum. Wiadomość ma numer 417. Administrator przesyła nam dokładnie tyle, ile widzicie na ekranie. Po dwóch godzinach wrócimy do tego samego wiersza. Będziemy musieli odpowiedzieć na pytanie, kto wysłał wiadomość. Wolno nam napisać, że czegoś nie wiemy, ale wtedy trzeba będzie dokładnie określić, gdzie kończy się nasza wiedza.

Przeczytajmy zapis na głos. Dwunasta cztery i osiem sekund według zegara aplikacji, w czasie UTC. Dalej adres, który aplikacja zapisała jako źródło żądania. Metoda POST, ścieżka ukośnik wiadomości. Kod odpowiedzi 201 oznacza, że serwer zgłasza utworzenie zasobu. Czy widzicie gdzieś w tym wierszu numer 417? Właśnie. Na razie to administrator mówi nam, której wiadomości dotyczy wpis.

**01–03 · Daj 20 sekund na indywidualną odpowiedź. Zbierz dwie propozycje, zapisz je dosłownie i zachowaj do slajdu 22.**

Możecie poprosić administratora o jedną dodatkową informację. Co wybieracie? I ważniejsze pytanie, co spodziewacie się dzięki niej ustalić?

Jeśli ustalimy, do kogo należy ten adres, czy będziemy mogli już wpisać nazwisko do opinii? A jeśli dostaniemy poprzedni i następny wiersz dziennika, po czym poznamy, że dotyczą tej samej osoby?

Zachowajmy obie odpowiedzi. Wszystkie dane w sprawie 001 są fikcyjne. W trakcie wykładu będziemy też zaglądać do rzeczywistych akt. Za każdym razem wyraźnie zaznaczę, kiedy zmieniamy sprawę. Zaczniemy od znacznie prostszego wpisu.

Źródła · [RFC 6302, § 2–3](https://www.rfc-editor.org/rfc/rfc6302.html)

## 02 · 03–07 min · Anonimowy dla kogo?

### Wejście

**Wskaż dymek, potem oko po lewej. To osobny wpis.**

Ktoś zapytał na forum, kiedy są zajęcia. Czytelnik widzi podpis „kormoran”. Załóżmy, że wczoraj przeczytał pięć innych wypowiedzi z takim podpisem. Podnieście rękę, jeśli uważacie, że autor pozostaje anonimowy dla czytelnika. Teraz ręka do góry, jeśli czytelnik potrafi rozpoznać kolejny wpis tej samej postaci.

Da się uzasadnić obie odpowiedzi. Mogę zbudować sobie obraz czyichś zainteresowań, pamiętać, z kim dyskutuje, i nadal nie znać jego nazwiska. Tę powtarzalność daje pseudonim. Jeśli forum pozwala każdemu wpisać dowolny podpis, mogę też pomylić dwie osoby. Co zmieni się, jeśli spojrzymy na ten wpis od strony aplikacji?

### Klik 1/2

**Wskaż K17. Zapytaj o różnicę między podpisem a identyfikatorem.**

Serwis rozpoznaje konto K17. Załóżmy, że nazwa widoczna przy wpisie może się zmieniać, a wewnętrzny numer konta jest stały. Kormoran może jutro zmienić nazwę na „mewa”. Po czym administrator połączy oba wpisy? Po numerze konta, jeśli zachował przypisanie obu publikacji.

Odwróćmy przykład. Dwie osoby korzystają ze wspólnego konta koła naukowego. Mamy jeden numer, a autorów może być kilku. Numer konta rozwiązał problem zmiany podpisu. Pytanie o osobę przy klawiaturze pozostaje otwarte. I jeszcze jedno. Ten zapis dotyczy pytania o zajęcia. Co łączy je z numerem 417? Na tym etapie niczego takiego nie pokazaliśmy.

### Klik 2/2

**Przenieś wskaźnik na dolną linię. Daj sali chwilę na odczytanie dwóch pól.**

Operator widzi połączenie o 10:21 UTC do adresu kończącego się ósemką. Przyjmujemy zwykłe, poprawnie zestawione HTTPS bez VPN. Czy operator może odczytać z przesyłanej treści pytanie o zajęcia? Tu działa szyfrowanie między przeglądarką a serwisem. Jeśli post stanie się publiczny, operator jako czytelnik może wejść na forum i go przeczytać. Zmieniła się rola, w której zdobył informację.

Rozdzieliliśmy trzy pytania. Kto może przeczytać treść w drodze? Kto może połączyć dwa zdarzenia? Kto potrafi przypisać je człowiekowi? Kiedy słyszycie „ta usługa zapewnia anonimowość”, dopowiedzcie zawsze „wobec kogo i na podstawie jakich obserwacji?”. Zaraz zajrzymy do środka pojedynczego żądania.

Źródła · [EFF o szyfrowaniu](https://ssd.eff.org/module/what-should-i-know-about-encryption) · [Obwód Tora](https://spec.torproject.org/intro/index.html)

## 03 · 07–10 min · Jak żądanie trafia do sieci?

### Wejście

**Wskaż żądanie po prawej. Od tej chwili porównuj możliwe trasy tej samej operacji.**

Klikam „Opublikuj”. W przeglądarce powstaje żądanie HTTP. POST to metoda, a ukośnik wiadomości to ścieżka w serwisie. Oprócz tego mamy nagłówki, być może cookie, i treść wiadomości. Wybrałem tu HTTPS z TCP. Istnieją też inne warianty, chociażby HTTP/3. Na ekranie powiększamy wybrane pola. Jedno żądanie może w praktyce zająć wiele pakietów.

Gdybyście patrzyli na łącze, czy spodziewalibyście się zobaczyć właśnie ten napis?

### Klik 1/3

**Przesuń wskaźnik od napisu TLS do zakreskowanego pola.**

Przeglądarka uzgodniła z serwisem klucze i sprawdziła jego certyfikat. TLS chroni przesyłane dane przed odczytem i niezauważoną zmianą po drodze. Z punktu widzenia kogoś na łączu zniknęła nawet ścieżka. Długość przesyłanych danych i chwile transmisji wciąż można obserwować. Co teraz pozwoli systemowi dostarczyć ten strumień do odpowiedniej aplikacji?

### Klik 2/3

**Pokaż oba porty. Poproś o odwrócenie ich kolejności dla odpowiedzi.**

TCP daje aplikacji uporządkowany strumień bajtów. Dla tego połączenia system klienta wybrał port 51824, a serwer słucha na 443. Jeżeli odpowiedź popłynie tym samym połączeniem, jaki będzie port docelowy po stronie klienta? Tak, 51824. W drodze powrotnej role źródła i celu zamienią się miejscami.

### Klik 3/3

**Obrysuj dolną klamrę. Wskaż adres i zapytaj, czego brakuje na uproszczonym rysunku.**

Na zewnątrz mamy IP. Pokazuję tylko cel, 192.0.2.80. W nagłówku jest także adres źródłowy. Razem z portami i nazwą protokołu mamy pięć informacji opisujących przepływ w danym miejscu i czasie. Port 443 podpowiada nam typową usługę, ale sam numer nie gwarantuje działania TLS.

Zachowajcie w pamięci 51824. Teraz wprowadzimy drugiego abonenta. Co się stanie, jeśli jego komputer wybierze dokładnie taki sam numer?

Źródła · [EFF o szyfrowaniu](https://ssd.eff.org/module/what-should-i-know-about-encryption) · [Obwód Tora](https://spec.torproject.org/intro/index.html) · [RFC 6302, § 2–3](https://www.rfc-editor.org/rfc/rfc6302.html) · [Python http.server](https://docs.python.org/3/library/http.server.html) · [curl --write-out](https://curl.se/docs/manpage.html) · [TLS 1.3, RFC 8446](https://www.rfc-editor.org/rfc/rfc8446.html)

## 04 · 10–13 min · Ilu abonentów korzysta z jednego IP?

### Wejście

**Prześledź tor od telefonu i laptopa do routera A, następnie od obu routerów do CGNAT.**

Zacznijmy w mieszkaniu A. Telefon i laptop mają własne adresy w sieci lokalnej. Domowy router może tłumaczyć adresy i porty, gdy przekazuje ruch dalej. Taki mechanizm często nazywamy w skrócie NAT. Tam, gdzie istotne są też porty, precyzyjniejszy termin to NAPT.

Spójrzcie na mieszkanie B. U drugiego abonenta dzieje się coś podobnego. Dalej obie drogi zbiegają się u operatora. To kolejne miejsce translacji, tym razem w skali wielu abonentów. Stąd nazwa Carrier-Grade NAT, w skrócie CGNAT. Obie przeglądarki łączą się równocześnie z tym samym serwisem.

### Klik 1/2

**Wskaż wspólny adres na obu trasach i wiersz u góry. Zrób głosowanie A, B lub za mało danych.**

Serwer widzi 198.51.100.10 po obu stronach rysunku. Znalazłem ten adres w logu o 12:01. Gdyby to był cały zachowany zapis, czy potrafilibyście wybrać abonenta? Sam adres pasuje do obu. Załóżmy nawet, że operator potrafi nam powiedzieć, którym abonentom udostępniał ten adres w tej sekundzie. Nadal są dwie możliwości.

Które pole z poprzedniego slajdu rozdziela równoczesne połączenia do tego samego celu? Uważajcie, obaj klienci rozmawiają z portem 443.

### Klik 2/2

**Prowadź palec od portu w logu przez górną linię do routera A.**

Po stronie publicznej widzimy 51824 i 53110. Pierwsze połączenie zachowało w naszym przykładzie numer z poprzedniego rysunku. Translator może też nadać inny numer. Właśnie dlatego w analizie musimy powiedzieć, po której stronie urządzenia odczytano port.

Jeśli operator ma odpowiedni zapis mapowania, możemy porównać adres, port publiczny, TCP i czas ze strefą. W zależności od sposobu translacji potrzebne będą też dane celu. Tutaj odtworzyliśmy drogę do łącza A. Sprawdźmy tę odpowiedź w drugą stronę, dokładnie tak, jak musi to zrobić urządzenie, kiedy wracają dane.

Źródła · [RFC 6302, § 2–3](https://www.rfc-editor.org/rfc/rfc6302.html) · [Python http.server](https://docs.python.org/3/library/http.server.html) · [curl --write-out](https://curl.se/docs/manpage.html)

## 05 · 13–16 min · Do kogo wróci odpowiedź na port 51824?

### Wejście

**Wskaż żółty pakiet po prawej. Poproś o wskazanie A lub B z pamięci.**

Serwer dostał żądanie i wysyła odpowiedź. Z punktu widzenia serwera cel to teraz wspólny publiczny adres i port 51824. Czy serwer musi wiedzieć, że w mieszkaniu A mamy router, telefon i laptop? Nie. Odpowiada drugiemu końcowi połączenia, tak jak go widzi. Kto w takim razie wykona następny wybór?

### Klik 1/3

**Pokaż dwa wiersze mapowania. Daj 10 sekund na wybór.**

To uproszczony wycinek aktywnej tablicy. Ograniczyłem go do TCP, jednej chwili i jednego serwera. W rzeczywistej tablicy po drugiej stronie byłyby adresy i porty, a litery A i B pomagają nam śledzić łącza. Gdy połączenia powstawały, translator zachował oba przypisania. Poszukajcie teraz numeru z żółtego pola.

### Klik 2/3

**Zatrzymaj obraz przy obramowanym wierszu.**

Pasuje pierwszy wiersz. Translator zmieni adres i port docelowy zgodnie z mapowaniem i przekaże dane dalej. Za chwilę domowy router może wykonać analogiczny krok dla konkretnego urządzenia. Który z tych dwóch etapów opisuje nasza tabela?

### Klik 3/3

**Wskaż A. Poproś o rozdzielenie działania sieci teraz i analizy po tygodniu.**

Dotarliśmy do łącza. To wystarcza do przekazania odpowiedzi na tym odcinku. Wyobraźcie sobie jednak, że wracam z pytaniem po tygodniu. Wpis mógł już wygasnąć, a port zostać użyty ponownie. Potrzebuję historycznego zapisu z odpowiedniego czasu. Jeżeli takiego zapisu nie ma, nie odtworzę go ze stanu dzisiejszego.

Za chwilę pokażę wam na dwóch terminalach, jak łatwo ważne pole może zniknąć z dokumentacji działającego połączenia.

**Pokaz A · 16–20 min · Przełącz na wirtualkę. Dwa terminale obok siebie. Powiększ czcionkę. W lewym uruchom serwer w pustym katalogu.**

```
cd "$(mktemp -d)"
python3 -m http.server 8000 --bind 127.0.0.1
```

Oba programy działają na tej samej maszynie. Adres 127.0.0.1 prowadzi z powrotem do niej. Tutaj zobaczycie porty i logowanie. CGNAT został na rysunku. Popatrzcie na lewą stronę. Na którym porcie czeka serwer?

**17–18 · W prawym terminalu wykonaj raz. Wskaż oba końce.**

```
curl -sS -o /dev/null \
  -w 'klient %{local_ip}:%{local_port}   serwer %{remote_ip}:%{remote_port}\n' \
  http://127.0.0.1:8000/
```

Curl odrzucił treść odpowiedzi i wypisał adresy z portami. Odczytajcie na głos numer klienta. Spróbujcie odnaleźć ten sam numer w wierszu, który właśnie dopisał serwer po lewej. Który port może się zmienić, kiedy uruchomię curl jeszcze raz?

**18–19 · Powtórz polecenie klienta strzałką w górę i Enter. Daj 20 sekund na porównanie.**

Serwer nadal słucha na 8000. Kolejne uruchomienie klienta zwykle dostaje inny port źródłowy. Jeśli numer się powtórzył, mamy dobry przykład tego, dlaczego sam numer nie jest trwałym identyfikatorem. Sprawdźcie, co zachował serwer. W domyślnym formacie tego logu mam adres klienta, metodę, ścieżkę i wynik. Brakuje portu klienta. Połączenie działało, chociaż po fakcie w logu zabrakło nam pola do porównania.

**Awaryjnie pokaż w edytorze fikcyjne wyniki. Ostatnie dwa wiersze to skrót logu.**

```
127.0.0.1:51824 → 127.0.0.1:8000
127.0.0.1:53110 → 127.0.0.1:8000
127.0.0.1  GET /  200
127.0.0.1  GET /  200
```

**19–20 · Zatrzymaj serwer na 8000 przez Ctrl+C. Wróć do prezentacji. Jedno → otwiera slajd 6.**

Zapamiętajcie różnicę między tym, co było potrzebne w chwili transmisji, a tym, co po niej pozostało. Teraz wstawimy między klienta a stronę jeszcze jedno urządzenie.

Źródła · [RFC 3022, pkt 2.2](https://www.rfc-editor.org/rfc/rfc3022.html#section-2.2) · [RFC 6302, § 2–3](https://www.rfc-editor.org/rfc/rfc6302.html) · [Python http.server](https://docs.python.org/3/library/http.server.html) · [curl --write-out](https://curl.se/docs/manpage.html)

## 06 · 20–24 min · Gdzie kończy się tunel VPN?

### Wejście

**20–21 · Wskaż końce cienkiej linii HTTPS. Poproś o odtworzenie układu z pamięci.**

Wróćmy do przeglądarki. Jeszcze nie włączyłem VPN. Adres docelowy pakietu prowadzi do serwisu WWW. Po drodze jest sieć operatora. Które pole mógłbym w niej zobaczyć, a które odczytam dopiero po stronie aplikacji? Operator może odczytać z nagłówka adres docelowy. Ścieżkę żądania chroni TLS.

Wskażcie, gdzie zaczyna się i kończy ochrona oznaczona kłódką. Zapamiętajcie te dwa punkty. Za chwilę zmieni się trasa. Sprawdźcie, czy razem z nią przesuną się końce HTTPS.

### Klik 1/3

**21–22 · Pokaż początek i koniec szerokiego pasa, następnie adres pod operatorem.**

Włączam klienta VPN. Przyjmijmy, że wybraliśmy pełny tunel i także zapytania DNS idą tą drogą. System ma wirtualny interfejs sieciowy. Reguły routingu kierują do niego pakiet przeznaczony dla serwisu. Program VPN musi jeszcze dostarczyć ten pakiet do bramy. Dlatego na fizycznym łączu widzimy teraz jako cel 203.0.113.20.

Czy ten adres to serwis z forum? To adres bramy. W firmie administrator może ustawić inne reguły i kierować tędy wyłącznie ruch do wybranych sieci. Samo świecące się oznaczenie VPN nie odpowiada więc na pytanie o trasę konkretnej aplikacji.

### Klik 2/3

**22–23 · Przeczytaj dolny przekrój od lewej. Porównaj TCP ze slajdu 3 z UDP tutaj.**

Na dole mamy przykład WireGuard. Pojawia się IP, potem UDP, a głębiej ukryty jest cały wcześniejszy pakiet IP. Ktoś może teraz zapytać, jak to możliwe, że nasza strona używa TCP, skoro na ekranie jest UDP. To są opisy dwóch różnych poziomów. UDP służy tutaj do dostarczenia danych WireGuard do drugiego końca tunelu. W środku nadal przenosimy pakiet z segmentem TCP.

Narysowałem wybrane pola. Pomijamy pola własne protokołu WireGuard i rzeczywiste długości. Co musi zrobić brama, aby pakiet mógł ruszyć do serwisu?

### Klik 3/3

**23–24 · Wskaż koniec tunelu, ciągłość HTTPS i IP w logu.**

Brama weryfikuje i odszyfrowuje dane tunelu, odzyskuje pakiet i kieruje go dalej. W naszej usłudze przy wyjściu odbywa się także translacja adresu źródłowego. Strona zapisuje adres wyjścia. Tu dla prostoty jest taki sam jak adres wejściowy bramy. W innych konfiguracjach adresy mogą się różnić.

Mamy trzy osobne czynności. Opakowanie pozwala dostarczyć pakiet do bramy. Szyfrowanie chroni go po drodze. Translacja decyduje, jakie źródło zobaczy serwis w tym przykładzie. Prześledźmy jeszcze raz pojedynczy pakiet, tym razem zatrzymując go w każdym punkcie.

Źródła · [EFF o VPN](https://ssd.eff.org/module/choosing-vpn-thats-right-you) · [EFF o szyfrowaniu](https://ssd.eff.org/module/what-should-i-know-about-encryption) · [WireGuard](https://www.wireguard.com/)

## 07 · 24–30 min · Dlaczego operator widzi inny adres?

### Wejście

**24–25 · Wskaż żółty znacznik i oba adresy. Poproś dwie osoby o odczytanie końcówek.**

Na górze są dwie różne maszyny. Brama kończy się dwudziestką, serwer osiemdziesiątką. Na dole widzicie pakiet, który został skierowany do wirtualnego interfejsu. Dokąd ma ostatecznie trafić? Do osiemdziesiątki. Porty i dane TLS nadal są częścią tego pakietu.

Zagrajmy w operatora. Interesuje was tylko to, co zaraz przejdzie po fizycznym łączu. Który adres zapiszecie w polu celu? Pokażcie jeden palec za bramą, dwa za serwisem. Za chwilę poproszę kogoś o uzasadnienie na podstawie rysunku.

### Klik 1/4

**25–26 · Odsłoń opakowanie. Poproś osobę z sali o wskazanie nagłówka, według którego pracuje router.**

Wewnętrzny adres wciąż istnieje. Został zaszyfrowany razem z resztą pakietu. To, co widać po lewej, jest nowym nagłówkiem. Urządzenie po drodze musi móc zdecydować, dokąd wysłać datagram. Wybiera trasę na podstawie widocznego adresu bramy.

Spróbujcie teraz odtworzyć ścieżkę do forum wyłącznie z pól, które widzicie. Czy znajdziecie tutaj choćby słowo „wiadomosci”? Czy wiemy, czy to wysłanie formularza, czy odczyt strony? Dla różnych działań w przeglądarce adres zewnętrzny może być dokładnie taki sam.

### Klik 2/4

**26–27 · Zatrzymaj znacznik przy operatorze. Zbierz trzy obserwacje i jedną hipotezę.**

Z perspektywy operatora widzimy transmisję do 203.0.113.20. Można obserwować również momenty wysyłania datagramów, ich długości i kierunki. Jeżeli wiem z innego źródła, że pod tym adresem działa usługa VPN, mogę tę wiedzę zestawić z zapisem połączenia. To dodatkowa informacja o adresie.

Student z tyłu sali mógłby zapytać, czy po bardzo dużej liczbie bajtów rozpoznam film. Co jeszcze mogło spowodować taki ruch? Aktualizacja programu, synchronizacja zdjęć, pobranie materiałów z zajęć. Obserwacja wielkości transferu dopuszcza kilka wyjaśnień. Poszukajmy punktu, w którym można odczytać więcej.

### Klik 3/4

**27–29 · Pokaż zmianę adresu pod bramą. Daj parom 30 sekund na ułożenie odpowiedzi.**

Co właśnie wróciło na ekran? Adres 192.0.2.80, TCP i TLS. Brama zna adres źródłowy, z którego dochodzą do niej datagramy klienta, oraz docelowy adres odzyskanego pakietu. Jeśli przed klientem jest CGNAT, tym pierwszym adresem może być publiczny adres współdzielony.

Porozmawiajcie przez chwilę z osobą obok. Jedna osoba odpowiada na pytanie, czy brama potrafi skierować pakiet do właściwego serwera. Druga odpowiada, czy potrafi z tego pakietu przeczytać treść wpisu. Każda ma wskazać jedno pole na ekranie, które uzasadnia odpowiedź.

Dla pierwszego pytania mamy docelowy IP. Dla drugiego wciąż widzimy TLS. Klucze, którymi brama otworzyła dane WireGuard, służą do obsługi tunelu. Przeglądarka uzgodniła ochronę HTTPS z innym partnerem. Dlatego zakończenie jednego szyfrowania pozostawia drugie.

### Klik 4/4

**29–30 · Przesuń uwagę na serwis. Zapytaj o log przed następnym slajdem.**

Teraz jesteśmy po stronie usługi kończącej TLS. Wraca czytelne żądanie POST. Serwis może z niego odczytać ścieżkę, nagłówki i zawartość formularza. Czy za tydzień odczytamy z dziennika całą treść wiadomości? Wróćcie myślą do terminala. To zależy od tego, co zapisano. Aplikacja może przechowywać wiadomość w bazie, a w dzienniku HTTP tylko metodę, ścieżkę i kod odpowiedzi.

Zróbmy doświadczenie kontrolne. Zmienimy dokładnie jedną rzecz i sprawdzimy, komu przybędzie informacji.

Źródła · [WireGuard, enkapsulacja IP](https://www.wireguard.com/)

## 08 · 30–35 min · Kto widzi żądanie POST?

### Wejście

**30–31 · Podziel salę na operatora, bramę i serwis. Daj grupom 20 sekund.**

Każdy zespół ma jedno zdanie. Powiedzcie, jaki adres widzicie i czy możecie przeczytać POST. Zakładamy prawidłowe HTTPS do serwisu, pełny tunel i brak dodatkowego urządzenia, które kończyłoby po drodze TLS. Zacznijmy od operatora, potem brama, na końcu serwis. Jeśli mówicie „widzę IP”, dopowiedzcie czyje.

### Klik 1/5

**31–32 · Odczytaj trzy kolumny. Poproś o poprawienie odpowiedzi, w których zabrakło właściciela adresu.**

Operator widzi klienta łączącego się z bramą. Brama może zestawić źródło tunelu z celem wewnętrznego pakietu. Serwis widzi adres wyjścia i własne żądanie po zakończeniu TLS. Czy wszystkie trzy miejsca dysponują już kompletną historią działania użytkownika? Nie wiemy nawet, czy prowadzą trwałe dzienniki.

Teraz w modelu zamieniamy HTTPS na zwykłe HTTP. VPN zostaje. Który zespół jako pierwszy w drodze od laptopa uzyska dostęp do treści?

### Klik 2/5

**32–33 · Prześledź przerywaną linię od bramy do serwisu.**

Treść pojawia się na bramie po zdjęciu ochrony VPN. Dalej na trasie do serwisu przesyłamy jawne HTTP. Operator na pierwszym odcinku wciąż widzi zaszyfrowane dane tunelu. Zwróćcie uwagę, jak precyzyjnie możemy teraz wskazać odcinek, na którym zmienia się poufność. Czy ktoś, kto używa VPN, może zrezygnować z HTTPS bez zmiany poziomu ochrony? Wskażcie miejsce, które rozstrzyga tę kwestię.

### Klik 3/5

**33–34 · Przywróć HTTPS. Zapytaj, jakie dane nadal mogłyby połączyć dwie wizyty.**

Kłódka wróciła. Załóżmy, że rano korzystam z usługi VPN z domu, po południu z sieci w pracy. Za każdym razem uwierzytelniam się u tego samego dostawcy. Czy do powiązania tych połączeń potrzebna jest mu treść tego, co piszę na forum? Jakie dwie informacje wystarczyłyby do postawienia hipotezy o wspólnym użytkowniku usługi?

### Klik 4/5

**34–34:30 · Wskaż oba źródła i środek diagramu. Zmieniamy sprawę.**

W oświadczeniu agenta FBI w sprawie Ryana Lina z 2017 roku opisano, że PureVPN powiązał dwa źródłowe adresy IP z tym samym klientem usługi. Jeden dotyczył łącza domowego, drugi sieci pracodawcy. Jakiego ustalenia nadal nam brakuje, gdy pytamy o konkretną osobę przy komputerze?

### Klik 5/5

**34:30–35 · Wskaż zegar. Zakończ przykład na tym kroku.**

Śledczy zestawiali też czasy dostępu do kont. To odrębna przesłanka. Opisujemy informacje dostępne w tej sprawie w 2017 roku. Dzisiejszą politykę dostawcy trzeba byłoby sprawdzić osobno. Na naszym schemacie VPN jedna brama miała szczególnie dobry widok. Co się zmieni, jeżeli podzielimy zadania między kilka węzłów?

Źródła · [EFF o VPN](https://ssd.eff.org/module/choosing-vpn-thats-right-you) · [EFF o szyfrowaniu](https://ssd.eff.org/module/what-should-i-know-about-encryption) · [US v. Lin, pkt 52 (PDF)](https://www.justice.gov/d9/press-releases/attachments/2017/10/06/lin_affidavit_complaint_0.pdf)

## 09 · 35–40 min · Czy klient łączy się bezpośrednio z Exit?

### Wejście

**35–36 · Wskaż K, potem trzy kółka. Poproś trzy osoby o przyjęcie ról G, M i E.**

Zostawiamy VPN. Na tym rysunku laptop korzysta z Tor Browser, a celem będzie zwykła strona WWW. Na razie strony nawet nie narysowałem. Najpierw klient Tora ma zbudować obwód. Pokażę typowy przykład z trzema przekaźnikami, bez mostka i dodatkowego VPN.

Wyobraźcie sobie, że chcę uzgodnić z trzema osobami na sali trzy różne zestawy kluczy. Zależy mi jednak na tym, żeby tylko pierwsza osoba dostała połączenie bezpośrednio ode mnie. Jak mogę przekazać wiadomość trzeciej osobie? Co powinna zrobić pierwsza? Wysłuchajmy pomysłu, a potem porównamy go z komunikatami na rysunku.

### Klik 1/3

**36–37 · Wskaż CREATE2 i obie litery G pod węzłami.**

Zaczynamy od węzła wejściowego, czyli Guard. Klient wybiera trasę, korzystając z informacji o przekaźnikach w sieci Tor. Do pierwszego przekaźnika wysyła komunikat CREATE2, który rozpoczyna uzgadnianie kluczy dla tego odcinka obwodu. Wraca odpowiedź. Pokazuję stan po zakończeniu tej wymiany.

Litera G pojawiła się w dwóch miejscach. Pokażcie je. Klient i Guard dysponują odpowiadającym sobie materiałem kryptograficznym. W rzeczywistości mamy między innymi oddzielne klucze dla obu kierunków. Skracam je do jednej litery. Co powinienem zrobić teraz, jeżeli nie chcę nawiązywać bezpośredniego połączenia z drugim przekaźnikiem?

### Klik 2/3

**37–38:30 · Najpierw pokaż żółte EXTEND2, potem niebieskie CREATE2. Poproś osobę M o wskazanie bezpośredniego sąsiada.**

Proszę pierwszy węzeł o rozszerzenie obwodu. Ta prośba to EXTEND2. Przenosi między innymi dane potrzebne do rozpoczęcia uzgadniania kluczy z następnym węzłem. Guard wysyła CREATE2 do Middle. Odpowiedź wraca przez Guard do klienta.

Ważne są tu dwa pytania. Kto przekazał wiadomość do Middle? Guard. Kto uzgodnił z Middle nowy zestaw kluczy obwodu? Klient. Znajdźcie M na ekranie. Mamy tę literę pod klientem i pod Middle. Przekazanie wiadomości uzgadniającej klucz nie daje automatycznie pośrednikowi tego klucza.

Wyobraźcie sobie teraz, że dokładamy Exit. Do kogo ma dotrzeć kolejna prośba o rozszerzenie? Pokażcie palcem węzeł, który będzie musiał wysłać następne CREATE2.

### Klik 3/3

**38:30–40 · Prześledź dolną strzałkę do M i górną od M do E. Policz z grupą zestawy kluczy.**

Żółta strzałka biegnie przez gotową część obwodu, więc komunikat przechodzi przez Guard i dociera do Middle. To Middle kontaktuje się z Exit. Klient kończy uzgadnianie przez zbudowaną trasę. Proszę teraz trzy osoby o odczytanie liter pod własnymi węzłami. Ja jako klient mam G, M oraz E. Każdy z was ma swój zestaw.

Ile z tych trzech przekaźników otrzymało bezpośrednie połączenie z mojego laptopa w tym obwodzie? Jeden. Ile zestawów kluczy uzgodnił klient? Trzy. Ta różnica za chwilę wyjaśni nam cały rysunek z warstwami.

Mamy obwód i możemy za jego pośrednictwem otworzyć strumień do strony. Teraz do rysunku dołożę serwis. Zapamiętajcie, kto rozmawiał bezpośrednio z kim.

Źródła · [Specyfikacja Tora, budowa obwodu](https://spec.torproject.org/tor-spec/creating-circuits.html)

## 10 · 40–44 min · Co wie każdy z trzech węzłów?

### Wejście

**40–41 · Zasłoń ręką skrajne punkty i wskaż trzy przekaźniki.**

Na rysunku widzimy całość, bo jesteśmy autorami schematu. Każdy przekaźnik ma lokalny widok. Poproszę trzy osoby z poprzedniego ćwiczenia, żeby mówiły wyłącznie o swoim fragmencie połączenia. Jakie dwa urządzenia znajdują się bezpośrednio po waszych stronach? I czy z samej roli w obwodzie znacie jednocześnie adres źródłowy klienta oraz adres serwera?

### Klik 1/3

**41–42 · Odczytaj sąsiadów Guard. Wskaż pierwszy odcinek.**

Guard dostaje połączenie z adresu klienta widocznego po drodze przez Internet. To może być wspólny adres operatora. Dalej ma kontakt z Middle. Dla tej transmisji widzi też rytm i ilość danych.

Dlaczego klient używa względnie stałego węzła wejściowego? Gdyby przy każdym otwarciu strony losował wejście spośród wszystkich możliwych przekaźników, z czasem pokazałby swój adres wielu różnym operatorom węzłów. Ograniczona grupa wejść zmniejsza tę ekspozycję. Czy to daje gwarancję, że wybrane wejście jest godne zaufania? Takiej gwarancji nie mamy.

### Klik 2/3

**42–43 · Wskaż obie wyróżnione strzałki przy Middle.**

Pośrodku mamy przekaźnik z kontaktami do Guard i do Exit. Który z tych sąsiadów jest laptopem? Żaden. Który jest naszym forum? Też żaden. Middle przyjmuje dane na jednym połączeniu i przekazuje je na drugim. Posiada również lokalną informację pozwalającą mu skojarzyć odcinki obwodu.

Czy to oznacza, że czasu transmisji nie da się już z niczym porównać? Czas nadal płynie i ruch nadal można mierzyć. Oceniając możliwości obserwatora, trzeba jeszcze zapytać, w ilu miejscach dysponuje on pomiarami.

### Klik 3/3

**43–44 · Wskaż Exit, serwis i IP pod serwisem. Porównaj z końcówką .20 dla VPN.**

Exit dostaje dane od Middle i zestawia połączenie do zwykłego serwisu WWW. Tutaj zna cel. W naszym przykładzie forum zapisuje 192.0.2.30, czyli adres wyjścia. Forum nadal może rozpoznać użytkownika, który się zalogował.

Zauważcie też zakres działania programu. Uruchomiliśmy Tor Browser. Czy równolegle działający klient poczty na tym laptopie na pewno wysyła dane tą samą trasą? Sama obecność przeglądarki niczego takiego nie przesądza. Wróćmy do POST. Co dokładnie przechodzi przez ręce naszej trójki?

Źródła · [Obwód Tora](https://spec.torproject.org/intro/index.html) · [Klucze Tora](https://support.torproject.org/about-tor/how-tor-works/key-management/) · [Guard](https://support.torproject.org/tor-browser/security/guard-relay/) · [Praktyki Tor Browser](https://support.torproject.org/tor-browser/security/using-tb-safely/)

## 11 · 44–48 min · Co odsłania każda warstwa?

### Wejście

**44–45 · Wskaż złoty rdzeń. Poproś o przewidzenie kolejności. Jeśli masz tablicę, zapisz TLS i zostaw miejsce na trzy nawiasy.**

Przeglądarka przygotowała dane HTTPS. Tor przenosi bajty strumienia w porcjach nazywanych komórkami. Na dole rysuję logicznie ochronę danych w jednej takiej porcji. Rozmiary warstw są umowne. Przypomnijcie sobie z VPN cały wewnętrzny pakiet IP. Tutaj śledzimy dane strumienia.

Chcę, żeby pierwszy węzeł mógł wykonać pierwszy krok, a ostatni krok przypadł wyjściu. Od którego klucza muszę zacząć u siebie? Zapiszcie na kartce trzy litery w kolejności szyfrowania.

### Klik 1/6

**Wskaż kropkowany obrys.**

Zaczynam od E. Skoro Exit ma usunąć swoją warstwę jako ostatni, jego warstwa musi znaleźć się najbliżej danych TLS. Kto dysponuje pasującym kluczem? Klient oraz Exit. Na tym etapie wszystko nadal dzieje się na laptopie.

### Klik 2/6

**Przejdź do linii przerywanej.**

Teraz używam M. Chronię wynik poprzedniej operacji. Po usunięciu tej warstwy w środku pozostanie jeszcze ochrona przeznaczona dla Exit. Gdybym już teraz oddał tę porcję do Guard, jakiego klucza by mu brakowało?

### Klik 3/6

**Wskaż ciągły obrys. Poproś grupę o odczytanie od zewnątrz do środka.**

Dodaję G. Kolejność wykonywanych u mnie operacji to E, M, G. Od zewnątrz widzicie G, M, E. Dopiero tak przygotowane dane wysyłam do pierwszego węzła. Osoba grająca Guard ma prawo usunąć jeden obrys. Który?

### Klik 4/6

**Przenieś wskaźnik na Guard, następnie na pozostałe dwa obrysy.**

Guard wykorzystuje swój klucz. Co ma przed sobą? Dane nadal chronione dla Middle i Exit. Z lokalnego stanu obwodu wie, gdzie je przekazać. Czy na tym etapie widać ścieżkę żądania? Spójrzcie, ile obrysów jeszcze zostało.

### Klik 5/6

**Wskaż Middle i kropkowaną linię.**

Middle wykonuje odpowiadającą mu operację. Przekazuje wynik do Exit. Została ostatnia warstwa Tora. Często właśnie tutaj pojawia się skrót myślowy, że po ostatnim odszyfrowaniu zawsze przeczytamy treść. Co przewidujecie w naszym przykładzie?

### Klik 6/6

**Zatrzymaj obraz na TLS na 15 sekund. Poproś o odpowiedź także dla HTTP.**

Exit zdjął ostatnią warstwę Tora. Nad trasą wciąż widać kłódkę, a na dole TLS. Przy poprawnym HTTPS treść posta odczyta dopiero serwis. Gdyby to było zwykłe HTTP, wyjście miałoby dostęp do jawnej treści. Teraz forum odpowiada. Kto nałoży warstwy w drugą stronę, skoro serwis WWW w ogóle nie uczestniczył w uzgadnianiu G, M i E?

Źródła · [EFF o szyfrowaniu](https://ssd.eff.org/module/what-should-i-know-about-encryption) · [Obwód Tora](https://spec.torproject.org/intro/index.html) · [Klucze Tora](https://support.torproject.org/about-tor/how-tor-works/key-management/) · [Komórki Tora](https://spec.torproject.org/tor-spec/routing-relay-cells.html)

## 12 · 48–51 min · Kto szyfruje odpowiedź w drodze powrotnej?

### Wejście

**48–49 · Zacznij od prawej. Poproś grupę o śledzenie kierunku grotów.**

Serwis obsłużył żądanie. Połączenie HTTPS działa w obu kierunkach. Zaszyfrowana odpowiedź wraca do węzła Exit. Na poprzednim slajdzie klient miał wszystkie trzy zestawy kluczy, więc mógł przygotować wszystkie warstwy przed wysłaniem. Czy Exit może zrobić to samo? Które klucze ma u siebie?

### Klik 1/5

**Wskaż Exit i pierwszy obrys.**

Exit ma własny zestaw i używa klucza dla kierunku powrotnego. Zabezpiecza porcję danych odpowiedzi, którą przekaże do Middle. Nadal nie musiał poznać treści odpowiedzi HTTPS.

### Klik 2/5

**Pokaż Middle i drugi obrys.**

Middle dodaje własną warstwę. Znów przypomnijcie sobie, kto ma odpowiadający jej klucz. Klient. Czy Middle potrzebuje klucza Exit, żeby wykonać swoją operację? Wystarcza mu otrzymany ciąg bajtów i jego własny stan obwodu.

### Klik 3/5

**Zatrzymaj się przy Guard. Daj sali 10 sekund na podanie kolejności.**

Guard dodaje trzecią warstwę. Na ekranie mamy kształt znany z poprzedniego slajdu, ale teraz powstał w trzech różnych miejscach. Dane wracają do laptopa. Jaką kolejność usuwania warstw zapiszecie dla klienta?

### Klik 4/5

**Wskaż podkreślony komputer i pozostający rdzeń.**

Klient Tora usuwa kolejno G, M i E, używając kluczy dla tego kierunku. Odzyskane dane trafiają do właściwego strumienia przeglądarki. Czy w tej chwili sam mechanizm Tora przekazał nam już wynik operacji HTTP? Został ostatni krok po stronie aplikacji.

### Klik 5/5

**50–51 · Wskaż kod 201. Nawiąż do otwarcia.**

Przeglądarka sprawdza i odszyfrowuje dane TLS. Dla przykładowego HTTP/1.1 widzimy 201 Created. Pamiętacie tę liczbę z pierwszego wiersza? Tak może wyglądać wynik operacji widziany przez klienta. Sam kod odpowiedzi jest zgodny z każdą z omawianych tras. Nie ustaliliśmy nim, której użyto w sprawie 001.

Co stanie się z prawą częścią rysunku, jeśli usługa też działa w sieci Tor?

Źródła · [EFF o szyfrowaniu](https://ssd.eff.org/module/what-should-i-know-about-encryption) · [Obwód Tora](https://spec.torproject.org/intro/index.html) · [Klucze Tora](https://support.torproject.org/about-tor/how-tor-works/key-management/) · [Komórki Tora](https://spec.torproject.org/tor-spec/routing-relay-cells.html)

## 13 · 51–55 min · Gdzie jest wyjście przy adresie .onion?

### Wejście

**51–52 · Wskaż klienta, usługę i punkt wprowadzający. Zapytaj, czego brakuje w porównaniu ze slajdem 10.**

Tym razem po prawej jest usługa z adresem kończącym się na .onion. Chciałbym dotrzeć do niej, choć nie znam publicznego adresu IP jej serwera. Jak dostarczyć wiadomość komuś, kto nie podaje adresu swojej maszyny?

Usługa, kiedy się przygotowuje, zestawia obwody do wybranych punktów wprowadzających. Publikuje w sieci Tor podpisany opis, czyli deskryptor. Klient, który zna adres onion, może uzyskać i sprawdzić opis, a z niego dowiedzieć się, którędy przekazać zaproszenie. Na rysunku wybraliśmy jeden z takich punktów. Od tej chwili pojedynczy łuk może oznaczać cały wielowęzłowy obwód.

### Klik 1/2

**52–53:30 · Najpierw wskaż dolny łuk, potem przerywaną linię u góry. Poproś o rozdzielenie dwóch ról.**

Klient wybiera przekaźnik, który będzie punktem spotkania. Zestawia do niego obwód i przygotowuje losową wartość pozwalającą skojarzyć oczekujące spotkanie. Teraz trzeba jeszcze zaprosić usługę. Spójrzcie na górną drogę. Za pośrednictwem punktu wprowadzającego klient przekazuje usłudze chronioną wiadomość z informacjami potrzebnymi do spotkania.

Który element wybrała wcześniej usługa, a który klient? Usługa przygotowała punkty wprowadzające. Klient wybrał punkt spotkania. To podobne do sytuacji, w której wiadomość z miejscem spotkania przekazujemy przez sekretariat. Po rozpoczęciu rozmowy nie musimy dyktować sekretariatowi każdego zdania. Którędy spodziewacie się zobaczyć właściwe dane?

### Klik 2/2

**53:30–55 · Obrysuj oba dolne łuki. Wskaż wygaszoną ścieżkę zaproszenia.**

Usługa buduje własny obwód do punktu spotkania. Ten może połączyć obie części. Klient i usługa uzgadniają ochronę komunikacji między sobą. Punkt spotkania przekazuje dane. Na schemacie nie ma odcinka od Exit do zwykłego WWW. Czy do takiego połączenia potrzebujemy adresu wyjścia, który przed chwilą widzieliśmy w logu forum? Nie ma tu takiej roli.

Wróćmy teraz do zwykłej witryny HTTPS. Robię to celowo, żebyśmy mogli obserwować, jaki adres widzi publiczny serwer. Postawmy hipotezę. Jeśli zmienię obwód, czy strona zacznie liczyć wizyty od początku?

**Pokaz B · 55–65 min · Przełącz na wirtualkę. Użyj własnej strony HTTPS pokazującej IP, losowe demonstracyjne cookie i licznik dla tego cookie. Bez danych osobistych. Prezentacja pozostaje poza Tor Browser. Zapisuj trzy kolumny na tablicy.**

**55–57 · Otwórz stronę w czystym profilu zwykłej przeglądarki. Odczytaj trzy wartości. Odśwież raz.**

Lewą kolumnę nazwę IP, środkową identyfikator, prawą licznik. Litery i liczby przepisuję z ekranu, wystarczy krótki fragment identyfikatora demonstracyjnego. To losowa etykieta naszej strony. Nie jesteśmy zalogowani. Co przewidujecie po odświeżeniu?

Sprawdźmy. Strona rozpoznała powrót. Mamy kolejny odczyt i tę samą etykietę. W następnej próbie zostawiam otwartą tę samą kartę. Która z kolumn powinna zareagować na włączenie VPN? Proszę pokazać numer kolumny na palcach.

**57–59 · Włącz przygotowany VPN. Odśwież tę samą stronę w tym samym profilu. Porównaj IP i cookie. Przy braku zmiany IP odnotuj wynik bez dopowiadania przyczyny.**

Spójrzmy najpierw na adres. Zwykle zobaczymy wyjście VPN. Teraz odczytajcie środkową kolumnę. Co dokładnie zrobiłem, żeby zmienić stan przeglądarki? Nie czyściłem danych witryny i nie zmieniałem profilu. Serwis mógł dostać ten sam identyfikator pomimo nowej trasy. Jeżeli adres nie uległ zmianie, w tej próbie brakuje potwierdzenia zmiany widocznego wyjścia. Nie będę jej zakładał.

Za chwilę uruchomię inną przeglądarkę. Spróbujcie wymienić dwie rzeczy, które zmienią się jednocześnie.

**59–61 · Wyłącz VPN. Przejdź do Tor Browser, otwórz tę samą stronę i widok obwodu dla witryny. Pokaż wejście, środek i wyjście.**

Odnajdźcie trójkę z naszej animacji. Wróćmy do kolumn. Porównujemy nową trasę i osobny profil przeglądarki. Jeśli widzimy inny identyfikator, czy możemy już powiedzieć, że to nowa trasa usunęła poprzedni? Zmieniliśmy dwie rzeczy jednocześnie. Poprzedni identyfikator może spokojnie pozostać w zwykłej przeglądarce. Potrzebujemy próby, w której profil pozostanie ten sam.

**61–63 · Zbierz głosy przed użyciem „New Tor Circuit for this Site” dla bieżącej witryny. Po przeładowaniu porównaj obwód i wszystkie kolumny.**

Kto stawia na licznik od jedynki, a kto na dalszy ciąg? Zmieniam obwód tej witryny. Zapiszmy wynik. Samo odtworzenie obwodu pozostawia dane strony w profilu. Adres wyjściowy może się zmienić, ale ten sam węzeł może też pojawić się ponownie. Zwróćcie uwagę, że nie obiecywałem trzech różnych nazw przekaźników. Gdzie spodziewaliście się względnej stałości? Przy wejściu.

**63–65 · Uprzedź, że „New Identity” zamknie wszystkie okna i karty Tor Browser. Użyj tylko przygotowanej sesji pokazowej. Otwórz tę samą stronę ponownie.**

Teraz wybieram nową tożsamość. Tor Browser czyści między innymi cookies. Strona powinna przydzielić nowy identyfikator, a nasz licznik zacząć od jedynki. Czy poprzednie zapisy zniknęły też z serwera? Program po stronie klienta wyczyścił własny stan. Zobaczmy za chwilę, jak dokładnie ten stan wędrował w żądaniach.

**Awaryjnie użyj dwóch czystych profili, odświeżenia i czyszczenia danych witryny. Bez sieci pokaż poniższe fikcyjne odczyty po jednym w edytorze. Localhost nie pokaże publicznego IP. Licznik w przykładzie uwzględnia pierwsze odświeżenie.**

```
Profil        198.51.100.10  P7  1
Odświeżenie   198.51.100.10  P7  2
VPN           203.0.113.20   P7  3
Tor Browser   192.0.2.30     T4  1
Nowy obwód    192.0.2.44     T4  2
Tożsamość     192.0.2.51     T9  1
```

**Wróć do prezentacji. Jedno → otwiera slajd 14.**

Źródła · [Usługi onion](https://community.torproject.org/onion-services/overview/) · [Zarządzanie tożsamością](https://support.torproject.org/tor-browser/features/managing-identities/)

## 14 · 65–69 min · Jak serwis rozpoznaje powrót?

### Wejście

**65–66 · Wskaż GET i pusty profil. Porównaj z tablicą.**

Teraz odtworzymy doświadczenie w skrócie. Pomijam dodatkowe odświeżenie przed włączeniem VPN i używam krótkich fikcyjnych identyfikatorów. Pierwsze żądanie wysyłamy z czystego profilu. Czy na tym etapie serwis znajdzie w nim swój poprzedni identyfikator? To pierwsza wizyta, więc go jeszcze nie ma.

W którym kierunku powinna teraz popłynąć wiadomość nadająca identyfikator? Wskażcie początek i koniec strzałki. Pamiętajcie, że tu oglądamy HTTP na końcach połączenia HTTPS.

### Klik 1/4

**Pokaż Set-Cookie i oba wystąpienia P7. Rozróżnij licznik od identyfikatora.**

Serwis wybiera losową wartość. Zapisuje po swojej stronie, że P7 pojawiło się raz. W odpowiedzi HTTP przesyła nagłówek Set-Cookie. Przeglądarka, jeśli reguły na to pozwalają, zachowa tę wartość wraz z regułami jej użycia. Tu pokazuję tylko nazwę i wartość.

Czy w tym przykładzie przeglądarka dostała także informację, że ma zwiększać licznik? Popatrzcie na przesłany nagłówek. Licznik pozostaje u nas po stronie serwera. Teraz włączamy VPN.

### Klik 2/4

**Wskaż odwrotny kierunek i brak słowa Set. Porównaj IP z poprzednim krokiem.**

Przeglądarka sprawdza, czy do tego żądania pasuje zapisane cookie. Adres witryny się nie zmienił. W odpowiednim kontekście dołącza nagłówek Cookie z P7. Zwróćcie uwagę, że do odesłania wartości nie trzeba było wpisywać loginu. Serwis odszukuje dotychczasowy rekord i podnosi licznik do dwóch.

Kto na rysunku pamiętał P7? Obie strony. Teraz pozostawiam trasę przez VPN, ale usuwam cookie w przeglądarce.

### Klik 3/4

**Zatrzymaj żądanie bez cookie. Poproś o trzy prognozy.**

Adres wyjścia nadal kończy się dwudziestką. Jaką wartość dostanie klient? Jaki licznik pokaże strona? Co stanie się ze starym rekordem P7? Założyliśmy, że ta konkretna aplikacja używa do liczenia wyłącznie losowego cookie. Nie zgaduje tożsamości na podstawie IP.

### Klik 4/4

**Wskaż P9 i licznik 1. Zapytaj, co zmieniłoby zalogowanie.**

Strona przydziela P9. Dla tej etykiety jest to pierwsza wizyta. Poprzedni rekord może nadal istnieć po stronie serwera. Gdyby teraz ktoś zalogował się na swoje dotychczasowe konto, pojawiłoby się kolejne możliwe powiązanie. Sprawdźmy, jak wyglądałoby to w dzienniku aplikacji.

Źródła · [Zarządzanie tożsamością](https://support.torproject.org/tor-browser/features/managing-identities/) · [Fingerprinting](https://support.torproject.org/tor-browser/features/fingerprinting-protections/) · [HTTP cookies, RFC 6265](https://www.rfc-editor.org/rfc/rfc6265.html)

## 15 · 69–73 min · Czy to ta sama sesja? Czy to ta sama osoba?

### Wejście

**69–70 · To niezależny przykład. Poproś o wybór pary wizyt i uzasadnienie jednym polem.**

Mamy trzy wizyty. Na razie znacie tylko adres widziany przez serwis. Które dwie wizyty najchętniej połączylibyście ze sobą? Pokażcie numery. Najbardziej rzuca się w oczy powtórzenie adresu w drugim i trzecim wierszu. Co mogłoby je wyjaśnić? Jeden użytkownik, wspólne wyjście VPN, wspólne łącze. Pamiętacie, jak wiele urządzeń może schować się za jednym adresem.

Gdybym zamiast tego powiedział, że pierwsze dwie wizyty należą do tej samej sesji, co musielibyście zobaczyć, żeby mi uwierzyć?

### Klik 1/2

**70–71:30 · Wskaż klamrę S7, potem S9.**

Aplikacja rozpoznała w pierwszych dwóch wierszach tę samą sesję. IP się zmieniło. To pasuje do eksperymentu, który wykonaliśmy. W trzecim wierszu adres pozostał ten sam co w drugim, a aplikacja odnotowała sesję S9. W naszym ćwiczeniu skróty oznaczają jednoznaczne identyfikatory.

Czy S9 wymaga drugiego człowieka? Mogę otworzyć na własnym komputerze dwa różne profile. Każdy może mieć odrębne dane serwisu. Pamiętajcie też o różnicy między wartością przenoszoną w cookie a sesją. W prostym modelu wartość służy do odszukania stanu, który serwer przechowuje u siebie. Nie każde cookie oznacza sesję użytkownika. Nasz licznik był tylko demonstracją mechanizmu.

### Klik 2/2

**71:30–73 · Odczytaj wspólne konto. Poproś o dwa scenariusze zgodne z całą tabelą.**

We wszystkich trzech przypadkach serwis przypisał sesję do konta K2. Jeden scenariusz to osoba, która zmieniła trasę, a potem zalogowała się w drugim profilu. Drugi to współdzielone konto i dwie osoby. Oba pasują do tabeli.

A gdybym dodał, że oba komputery mają ten sam język, rozdzielczość i wersję przeglądarki? Rozejrzyjcie się po pracowni. Jak wiele stanowisk może mieć identyczną konfigurację? Próba rozpoznawania przeglądarki po zestawie cech to fingerprinting. Tor Browser stara się ograniczać różnice, które można w ten sposób wykorzystać. Taki zestaw cech trzeba oceniać w kontekście populacji. Wróćmy do wiadomości 417. Dostaliśmy drugi dziennik, tym razem z sieci uczelni.

Źródła · [Zarządzanie tożsamością](https://support.torproject.org/tor-browser/features/managing-identities/) · [Fingerprinting](https://support.torproject.org/tor-browser/features/fingerprinting-protections/)

## 16 · 73–79 min · Czy te dwa zdarzenia były równoczesne?

### Wejście

**73–74:30 · Wskaż opisy osi i datę. Daj 30 sekund na zapisanie obu godzin w UTC.**

Na górze jest serwis z publikacją naszej wiadomości. Na dole urządzenie w sieci uczelni zarejestrowało połączenie z bramą VPN. Oba zdarzenia dotyczą 16 grudnia tego samego roku. Zanim zaczniecie liczyć, przeczytajcie, co oznacza znacznik na każdej osi. Jeden dotyczy działania aplikacji. Drugi pochodzi z obserwacji ruchu sieciowego.

Mam dwie propozycje od zespołu. Pierwsza mówi, że zdarzenia dzieli ponad godzina. Druga, że niemal się pokrywają. Nie głosujcie jeszcze. Zapiszcie na kartce obie godziny w jednej strefie i obliczcie różnicę. Który podpis wymaga przeliczenia?

### Klik 1/3

**74:30–76 · Pokaż sześć działek i poproś o odczytanie kolejności.**

CET to w tym przykładzie UTC plus jedna godzina. Od trzynastej odejmuję godzinę, zostają dwunasta cztery i czternaście sekund. Publikacja nastąpiła według górnego zegara o dwunastej cztery i osiem sekund. Różnica wynosi sześć sekund. Na razie znacznik sieciowy jest późniejszy.

Czy mogę powiedzieć, że zegar sieciowy spieszył się dokładnie o sześć sekund, ponieważ wtedy dane dobrze by do siebie pasowały? To byłoby wbudowanie naszego oczekiwania w wynik. Jaki pomiar przekonałby was, że urządzenie rzeczywiście się spieszyło? Poszukajmy niezależnego punktu odniesienia, najlepiej z czasu bliskiego zdarzeniu. Kto chciałby wyjaśnić, dlaczego pomiar zrobiony miesiąc później byłby mniej użyteczny?

### Klik 2/3

**76–77:30 · Odczytaj informację u dołu. Pokaż oryginał zachowany pod osią.**

Teraz dostajemy wynik osobnego porównania rejestratora z wiarygodnym zegarem UTC. Przyjmujemy, że pomiar odnosi się do badanego okresu i że górny zegar jest wiarygodny. Rejestrator spieszył się o sześć sekund. Który znak wybieramy? Odejmujemy sześć. Zapis źródłowy zostawiam obok, żeby ktoś inny mógł powtórzyć obliczenie.

Znaczniki się pokryły z dokładnością pokazaną na ekranie. Jakie zdanie wolno teraz napisać? Zdarzenia są zgodne czasowo w granicach naszego pomiaru. Wciąż nie wiemy, czy połączenie z bramą przenosiło właśnie to żądanie. Nawet przy wspólnym zegarze transmisja i zapis po stronie aplikacji mogą nastąpić w różnych chwilach.

### Klik 3/3

**77:30–79 · Pokaż białe punkty. Poproś o jedną informację pozwalającą rozróżnić kandydatów.**

Dostaliśmy pełniejszy fragment logu. W pobliżu są dwa inne połączenia. Jak zmieniłaby się lista kandydatów, gdyby niepewność pomiaru obejmowała sekundę w każdą stronę? Sprawdźcie, ile kropek mieści się wtedy w przedziale. Czy któraś z nich ma numer wiadomości albo identyfikator sesji aplikacji?

Możemy szukać bardziej szczegółowego powiązania, na przykład zapisu aplikacji o konkretnej sesji. Na razie administrator przekazał nam jeszcze załącznik. Za chwilę zobaczymy w nim pole, które wygląda na wyjątkowo pomocne, bo wprost nazywa się „autor”.

**Pokaz C · 79–85 min · Przejdź na wirtualkę do katalogu z fikcyjnymi PDF-ami. Potrzebujesz pdfinfo z pakietu poppler-utils. Wyczyść widok terminala. Na razie pokaż tylko pierwsze polecenie.**

```
pdfinfo zalacznik.pdf | grep -E '^(Title|Author|Creator|Producer):'
```

Spójrzmy na tytuł i autora. Tytuł brzmi „Raport 417”. W polu autora widzimy „Pracownia 204”. Pozostałe pola, jeśli występują, mogą opisywać program, w którym przygotowano dokument, i narzędzie, które wytworzyło PDF. Co właściwie potwierdza wiersz Author? Spróbujcie napisać jedno zdanie, które będzie zgodne z tym, co odczytaliśmy.

**80–82 · Zostaw odczyt. W parach daj 45 sekund na dwa różne wyjaśnienia. Zbierz odpowiedzi przed pokazaniem wzoru.**

Kto z was chciałby teraz sprawdzić, kto był w sali 204? Co musielibyśmy założyć, żeby właśnie tę salę uznać za miejsce powstania dokumentu? Czy ktokolwiek z was widział kiedyś w ustawieniach edytora nazwę firmy, uczelni albo osoby, która instalowała program?

Spróbujmy przewidzieć wynik dla pliku, który dostała cała grupa jeszcze przed rozpoczęciem pracy. Jeśli wartość pochodzi z szablonu, czego spodziewamy się w polu Author? A co powinno być inne, jeżeli ktoś faktycznie przygotował nowy raport?

**82–84 · Pokaż drugi wynik pod pierwszym, pozostawiając widoczne oba tytuły i oba pola Author.**

```
pdfinfo wzor.pdf | grep -E '^(Title|Author|Creator|Producer):'
```

Teraz tytuł to „Wzór raportu”. W polu autora znowu mamy „Pracownia 204”. Przeczytajmy oba wyniki jak dwie osobne obserwacje. Tytuły się różnią. Autor jest wpisany tak samo. Czy ktoś, kto pracował w domu na kopii tego wzoru, mógł uzyskać taki sam wynik? Tak, jeśli program zachował właściwości dokumentu. Czy to już dowodzi, że dokładnie tak powstał nasz załącznik? Do tego potrzebowalibyśmy historii zmian albo dodatkowych materiałów.

**Awaryjnie pokaż w edytorze po jednym odczycie. Zaznacz, że to dane fikcyjne.**

```
Title: Raport 417
Author: Pracownia 204
Title: Wzór raportu
Author: Pracownia 204
```

**84–85 · Wskaż zgodność pola i poproś o poprawienie zdania sprzed trzech minut.**

Oddzielmy teraz trzy role. Kto ustawił właściwości dokumentu, kto napisał jego treść i kto przesłał załącznik? Mogły to być trzy różne osoby. Zachowajcie swoje poprawione zdanie. Wrócimy do niego na końcu.

**Wróć do prezentacji. Jedno → otwiera slajd 17.**

Źródła · [RFC 6302, § 2–3](https://www.rfc-editor.org/rfc/rfc6302.html) · [pdfinfo](https://manpages.ubuntu.com/manpages/noble/man1/pdfinfo.1.html)

## 17 · 85–89 min · Czy autor pliku pracował w sali 204?

### Wejście

**85–86 · Wskaż oba pliki. Poproś o odczytanie dwóch różnych zdań z ćwiczenia.**

Po lewej wzór dostępny dla całej grupy, po prawej raport. Jak brzmiała wasza pierwsza odpowiedź, zanim zobaczyliście drugi dokument? Jak brzmi teraz? Dobre zdanie mogłoby wyglądać tak. W załączniku i we wzorze pole autora ma tę samą wartość. Źródło tej wartości w załączniku pozostaje do ustalenia.

### Klik 1/4

**Wskaż pytajnik nad strzałką.**

Strzałka przedstawia możliwość skopiowania właściwości. Zgodność pól może mieć wspólne źródło. Gdy policzę ją jako dwa niezależne potwierdzenia obecności autora w pracowni, przecenię siłę tej informacji. Co się stanie, jeżeli zamiast nazwy pracowni dwukrotnie zobaczymy rzadki pseudonim?

### Klik 2/4

**86–87 · Przejdź do rzeczywistej sprawy Silk Road. Wskaż pierwszy wpis na górnej osi.**

Zostawiamy pliki z naszego ćwiczenia. Ten ekran streszcza dwa rodzaje materiału ze sprawy Rossa Ulbrichta. Zaczynam od publicznego tropu opisanego przez WIRED. Przy wpisie o Silk Road pojawia się pseudonim altoid. Zapiszcie go w pamięci. Teraz pojawia się kolejne ogłoszenie. Po czym próbowalibyście ustalić, czy warto je porównać z pierwszym wpisem?

### Klik 3/4

**87–88 · Wskaż podkreślenia i opis adresu e-mail.**

Mamy drugi raz altoid. Przy późniejszym ogłoszeniu pojawił się adres poczty powiązany z Ulbrichtem. To daje konkretny kierunek sprawdzania. Czy osoba, która przeczytała poprzedni wpis, mogła skopiować widoczny podpis? Czy wiemy z samego napisu, że w obu miejscach sprawdzono uprawnienie do tego samego konta?

Jeżeli odpowiedź brzmi „nie wiemy”, to jakiego rodzaju dodatkowego materiału byście szukali? Pomyślcie o informacji, której zwykły czytelnik forum nie poznałby z samej strony.

### Klik 4/4

**88–89 · Przenieś uwagę na dolną oś. Rozdziel relację prasową od orzeczenia.**

Sąd apelacyjny omawiał między innymi zestawienie rozmowy DPR o podróży z planem podróży w poczcie Ulbrichta. DPR to Dread Pirate Roberts, pseudonim administratora. Tutaj mamy już konkretną treść z materiału na urządzeniu i informację z konta pocztowego.

Czy sama zbieżność jednego planu podróży wystarczyłaby do rozstrzygnięcia całej sprawy? Sąd dysponował szerszym materiałem. Dla nas ważna jest różnica między powtórzonym publicznym podpisem a porównaniem informacji pochodzących z różnych miejsc. Za chwilę zobaczymy przykład, w którym samo powiązanie dwóch zapisów da się odczytać z bardzo dużą precyzją, a pytanie o człowieka dalej pozostanie otwarte.

Źródła · [WIRED (2013)](https://www.wired.com/story/silk-road-guide/) · [US v. Ulbricht (2017)](https://law.justia.com/cases/federal/appellate-courts/ca2/15-1815/15-1815-2017-05-31.html) · [RFC 6302, § 2–3](https://www.rfc-editor.org/rfc/rfc6302.html) · [pdfinfo](https://manpages.ubuntu.com/manpages/noble/man1/pdfinfo.1.html)

## 18 · 89–94 min · Jak powiązać dwie transakcje?

### Wejście

**89–90 · To fikcyjne transakcje. Wskaż litery A i B, następnie indeksy 0 i 1. Daj 20 sekund na wybór kwoty.**

Weźmy dwie transakcje w sieci Bitcoin. Zastąpiłem ich długie identyfikatory literami A i B. Kwoty są w satoshi. Jeden bitcoin to sto milionów satoshi. W tym ćwiczeniu nie potrzebujemy kursu ani wartości w złotych.

Transakcja A utworzyła dwa wyjścia. Każde określa kwotę i warunki, które trzeba spełnić, żeby później wydać tę wartość. Dopóki takie wyjście pozostaje niewydane, spotkacie się ze skrótem UTXO. W transakcji B widzimy jedno wejście. Przeczytajcie A, dwukropek, jeden. Którą kwotę wydaje B? Najpierw każdy wybiera sam.

### Klik 1/4

**90–91 · Prześledź odwołanie od wejścia B wstecz do A, następnie strzałkę w przód.**

Numerujemy od zera. Wyjście numer jeden jest drugie na liście. Ma 60 tysięcy satoshi. Wejście wskazuje konkretną wcześniejszą transakcję i numer jej wyjścia. Dlatego możemy narysować ciągłą linię. Nie musieliśmy zgadywać na podstawie podobnej kwoty, tej samej godziny ani powtórzonej nazwy.

Czy pierwsze wyjście, 40 tysięcy, też zostało wykorzystane przez B? Nie. Nie widzimy takiego odwołania. Żeby określić jego dalszy los, musielibyśmy sprawdzić inne transakcje.

### Klik 2/4

**91–92 · Pokaż nowe wyjścia. Daj 20 sekund na rachunek i zapytaj, które wyjście jest resztą.**

Transakcja B wydaje całe wskazane wyjście i tworzy dwa nowe. Jedno o wartości 45 tysięcy, drugie 14 tysięcy. Dodajcie je do siebie. Czy zgadza się z wejściem? Ile brakuje? Jeśli ktoś chce powiedzieć, że mniejsza kwota to reszta, poproszę za chwilę o uzasadnienie.

### Klik 3/4

**92–93 · Wskaż równanie, potem wróć do obu kwot.**

Mamy 59 tysięcy na wyjściach i 60 tysięcy na wejściu. Tysiąc satoshi to opłata transakcyjna. W tym przykładzie obliczyliśmy ją z różnicy. A co z resztą? Mogłem płacić 45 tysięcy i zachować 14. Mogłem płacić 14 i zachować 45. Oba nowe wyjścia mogły też być płatnościami do różnych odbiorców. Te liczby nie wybierają za nas właściwej interpretacji.

Spójrzcie teraz na cały rysunek i znajdźcie nazwisko. W którym polu mielibyśmy go szukać?

### Klik 4/4

**93–94 · Prześledź przerywaną linię od 45 000 do konta Z3.**

Dostaliśmy osobną ewidencję fikcyjnej usługi. Według niej wpłatę zaksięgowano na koncie Z3. Ta relacja ma inne źródło niż odwołanie między transakcjami. Dlatego zmieniłem linię na przerywaną. Czy ustaliliśmy, kto zlecił płatność? Ustaliliśmy, któremu kontu usługa przypisała wpłatę. Osobę przy urządzeniu musielibyśmy ustalić osobno.

Teraz usuwam fikcyjne kwoty i konto Z3. W następnej sprawie będziemy liczyć transakcje, a nie dodawać ich wartości.

Źródła · [Wejścia i wyjścia transakcji BTC](https://developer.bitcoin.org/devguide/transactions.html)

## 19 · 94–99 min · W którym miejscu pojawia się nazwisko?

### Wejście

**94–95 · Wskaż nazwę profilu. Zadaj pytanie i zostaw chwilę na odpowiedzi.**

Załóżmy, że Tor doskonale spełnił swoje zadanie. Nikt nie odtworzył trasy od mojego komputera do serwisu. Czy mimo to ktoś może powiązać moją aktywność z nazwiskiem? Wróćmy do rozróżnienia między drogą przesyłania danych a informacjami, które sami publikujemy.

W sprawie Dream Market użytkownik występujący jako OxyMonster podał adres Bitcoin do wpłat napiwków. Z którego źródła wiemy, że akurat ten pseudonim był związany z adresem? Z profilu na forum. Spójrzcie na pierwszą przerywaną linię. Samo odczytanie transakcji nie podałoby nam podpisu z profilu.

### Klik 1/3

**95–96 · Pokaż 17 punktów. Poproś o określenie jednostki i kierunku.**

Każdy punkt oznacza jedną z siedemnastu analizowanych transakcji wychodzących z adresu przeznaczonego na napiwki. Dlaczego podkreślam kierunek? Pytanie dotyczy tego, dokąd później przemieszczały się środki. Siedemnaście punktów nie oznacza siedemnastu darczyńców. Układ punktów także nie koduje kwot ani czasu.

Przypomnijcie sobie odwołanie A do wyjścia numer jeden. Powiązania między transakcjami pozostają publicznie sprawdzalne. Na którym etapie będziemy musieli skorzystać z dodatkowej wiedzy o tym, do kogo należą poszczególne portfele?

### Klik 2/3

**96–97:30 · Obrysuj trzy rzędy po pięć. Zatrzymaj się przed nazwiskiem i zbierz dwa wnioski.**

Według śledczych piętnaście z siedemnastu transakcji wychodzących prowadziło do portfeli w serwisie LocalBitcoins. To ustalenie opisane w materiałach sprawy. Sama nazwa serwisu też wymaga przypisania adresów do usługi. Nie odczytaliśmy jej z pola przeznaczonego na nazwę przedsiębiorstwa w transakcji.

Czy wiemy, że przesłano tam piętnaście siedemnastych całej wartości? Mogły to być zupełnie różne kwoty. Co z dwoma pozostałymi punktami? Z tego zestawienia nie wyciągamy o nich dalszych wniosków.

Teraz sformułujcie dwa zdania. Pierwsze o kierunku przepływu środków, drugie o tym, czego potrzeba do wskazania człowieka. Które zdanie moglibyście napisać, mając wyłącznie publiczny zapis transakcji?

### Klik 3/3

**97:30–99 · Wskaż ostatnią przerywaną linię i dopiero teraz przeczytaj nazwisko.**

W materiałach sprawy śledczy powiązali te portfele z Galem Valleriusem. Dokument sądowy opisuje też porównanie stylu i składni wpisów OxyMonster z publikacjami Valleriusa w mediach społecznościowych. To kolejne źródło informacji. Nie będę dopowiadał, jakimi konkretnie procedurami serwis zweryfikował dane, bo pokazane materiały nie są do tego potrzebne.

Zróbmy jeszcze jeden test. Gdybym wkleił w swoim profilu adres do wpłat należący do uczelnianego koła, czy osoba dysponująca jego środkami automatycznie stałaby się autorem moich wypowiedzi? Musielibyśmy osobno sprawdzić, kto kontrolował profil i jak był wykorzystywany adres.

To jest odpowiedź na pytanie o Tor. Zmiana trasy nie zmienia opublikowanych zależności między transakcjami. W następnej sprawie zobaczymy odwrotną trudność. Będziemy wiedzieć o użyciu Tora w konkretnej sieci, ale zabraknie nam bezpośredniej relacji z wiadomością.

Źródła · [US v. Vallerius, dok. 37, s. 3](https://images.law.com/contrib/content/uploads/documents/392/19380/vallerius-deny.pdf#page=3) · [BleepingComputer, przytoczone pkt 40–41](https://www.bleepingcomputer.com/news/legal/dark-web-drug-vendor-pleads-guilty-after-feds-traced-his-bitcoin-transactions/) · [Opracowanie Departamentu Sprawiedliwości USA](https://www.justice.gov/usao/page/file/1106771/dl#page=107)

## 20 · 99–105 min · Kto wysłał wiadomości, które uczelnia odebrała około 8:30?

### Wejście

**99–101 · Wskaż kreskowany przedział i pojedynczy znacznik. Daj 30 sekund na zapisanie tego, czego o czasie nie wiadomo.**

Jest 16 grudnia 2013 roku. Harvard otrzymuje około ósmej trzydzieści wiadomości e-mail z groźbami. Na osi zaznaczyłem moment odbioru. Jak precyzyjnie możemy go opisać? Zauważcie słowo „około”. Nie mamy podstaw, żeby automatycznie zamieniać je na ósmą trzydzieści i zero sekund. Chwila odbioru też może być inna niż chwila wysłania.

Przyjrzyjcie się kreskowanemu fragmentowi. Dokument opisuje użycie Tora w godzinach poprzedzających odbiór wiadomości. Ten prostokąt oznacza zakres naszej niewiedzy o dokładnym czasie. Jeżeli narysowałbym tam ciągłą linię sesji, co bym zasugerował? Że znam chwilę rozpoczęcia, zakończenia i czas trwania. Tego nie ustaliliśmy.

Zapiszcie po jednej rzeczy, której brakuje wam do powiązania obu informacji. Za moment dołożymy nazwę usługi i nazwisko.

### Klik 1/2

**101–103:30 · Przeczytaj dwa zdania. W parach daj minutę na napisanie opinii. Zbierz dwie przed kolejnym kliknięciem.**

Zgodnie z oświadczeniem agenta nadawca skorzystał z Guerrilla Mail za pośrednictwem Tora. Eldo Kim korzystał z Tora w uczelnianym Wi-Fi w godzinach poprzedzających odbiór. Proszę teraz o opinię ograniczoną do tych dwóch zdań. Jedna osoba w parze pisze wniosek, druga sprawdza każde słowo pod kątem tego, czy jest na ekranie informacja, która je uzasadnia.

Czy ktoś napisał, że był jedynym użytkownikiem Tora na uczelni? Pokażcie źródło tego „jedynym”. Dokument nie daje nam takiej informacji. Czy mamy zapis, że uczelnia odtworzyła trasę konkretnej wiadomości od komputera do serwisu? Tego również tu nie ma.

Co możemy powiedzieć? Obserwacja daje powód do sprawdzenia hipotezy. Możliwe jest też, że ktoś używał Tora do innej czynności. Zostawcie swoje zdanie bez zmian. Za chwilę dostaniecie informację innego rodzaju.

### Klik 2/2

**103:30–105 · Wskaż zdanie na dole. Poproś o ponowne przeczytanie pierwotnej opinii.**

Według oświadczenia agenta wieczorem Kim przyznał się do autorstwa wiadomości. W dokumencie opisano też motyw związany z chęcią uniknięcia egzaminu o dziewiątej. Który element właśnie zmienił waszą ocenę? Informacja o przyznaniu się. Co zmieniło się w samych danych z poranka? Ani jedna godzina i ani jeden zapis sieciowy.

To, że później poznaliśmy zakończenie, nie zwiększa precyzji wcześniejszego pomiaru. Za chwilę wrócimy do naszego forum. Tym razem żadnego dodatkowego przyznania się nie będzie. Dostaniecie dziennik i będziecie musieli sami zdecydować, pod czym jesteście gotowi się podpisać.

Źródła · [US v. Kim, pkt 5 i 8–12 (PDF)](https://assets1.cbsnewsstatic.com/i/cbslocal/wp-content/uploads/sites/3859903/2013/12/kim-1.pdf)

## 21 · 105–115 min · Kto wysłał wiadomość nr 417?

### Wejście

**105–107 · Wróć do wiersza z okładki. Daj pełną minutę ciszy na wybór pary wpisów. Zbierz dwa uzasadnienia.**

Sprawa 001. Znowu jesteśmy w naszym fikcyjnym przykładzie. U góry macie ten sam zapis, który przysłał administrator. Teraz pod spodem dostajemy pięć zdarzeń. Wyróżniony wiersz wskazuje już wprost publikację numer 417. Przeczytajcie godziny i działania po prawej.

Każdy wybiera dwa zdarzenia, które jego zdaniem najlepiej do siebie pasują. Obok zapisuje kryterium. Jeśli chcecie, możecie wybrać publikację i odczyt. Możecie też wybrać dwa zupełnie inne zdarzenia. Na razie pracujemy osobno. Macie minutę.

**Po minucie zapisz na tablicy dwie pary godzin i zastosowane kryteria. Gdy wszyscy wybrali tę samą parę, zaproponuj edytor i publikację jako konkurencyjną hipotezę.**

Kto połączył dwunastą cztery z dwunastą siedem? Ten sam adres, ta sama wiadomość. Kto połączył otwarcie edytora z publikacją? Tu z kolei przemawia kolejność działań. A co łączy ostatnie dwa wiersze? Zatrzymajcie pierwsze odpowiedzi. Za każdym następnym razem będziemy sprawdzać, czy nowa informacja dotyczy akurat waszego kryterium.

### Klik 1/3

**107–109 · Odsłoń klasy adresów. Przejdź po kolumnie od góry. Zbierz przykład różnych osób pod jednym adresem.**

Dodajemy informacje o funkcji tych adresów w chwili zdarzeń. Pierwszy zapis dotyczy operatora dostępu. Przy publikacji widzimy wyjście VPN. Trzy minuty później ktoś odczytał wiadomość z tego samego adresu wyjściowego. Dwa ostatnie odczyty przyszły z wyjścia Tora.

Teraz proszę osobę, która połączyła publikację i odczyt po adresie, o obronę swojego stanowiska. Co pozostało prawdziwe? Oba zdarzenia miały wspólny adres widoczny przez forum. Co mogłoby tłumaczyć ten obraz przy dwóch różnych użytkownikach? Wspólna brama wyjściowa i translacja, którą przed chwilą widzieliśmy.

Spójrzmy na dwa ostatnie odczyty. Czy z identycznego wyjścia wynika, że użyto tego samego obwodu Tora? Serwis widzi połączenie z wyjścia. Nie mamy od niego wewnętrznego identyfikatora obwodu. Zastanówcie się też nad pierwszą parą. Czy zmiana adresu pomiędzy edytorem a publikacją wyklucza tę samą przeglądarkę? Przypomnijcie sobie nasz pokaz z włączaniem VPN.

### Klik 2/3

**109–112 · Zacznij od klamry A81. Zostaw 30 sekund na korektę wyboru. Poproś o wskazanie pary o tym samym IP i różnych sesjach.**

Teraz aplikacja podaje sesje. W tym ćwiczeniu każdy skrót jednoznacznie oznacza jedną sesję. Powtarza się A81. Odczytajcie czynności po prawej, do których prowadzi klamra. Otwarcie edytora o 12:01 oraz publikacja o 12:04:08. Zmienił się adres, a aplikacja zachowała ciągłość sesji. Kto zmienia pierwszą odpowiedź? Które dokładnie pole ją zmieniło?

Przejdźmy w dół. Odczyt o 12:07 ma B91. Wspólny adres z publikacją pozostaje faktem, ale aplikacja rozróżnia sesje. Ostatnie dwa wiersze mają C11 i C12. Czy potrafimy teraz policzyć ludzi? Policzmy najpierw to, co faktycznie zapisano. Pięć zdarzeń. Trzy różne adresy. Cztery identyfikatory sesji. Ile osób? Spróbujcie pokazać mi, z której kolumny wzięlibyście tę liczbę.

Wyobraźcie sobie, że otwieram wpis na laptopie i na telefonie. Dwie sesje, jedna osoba. A teraz wyobraźcie sobie komputer w sali, od którego wstałem bez wylogowania. Sesja jedna, ale przy klawiaturze mogła usiąść druga osoba. Obie sytuacje pokazują, dlaczego samo liczenie sesji nie daje liczby ludzi.

Za chwilę dostaniecie ostatnią informację. Zwróćcie uwagę, jakiego odcinka czasu dotyczy.

### Klik 3/3

**112–115 · Wskaż zapis pod tabelą. Daj parom 90 sekund na zdanie do opinii oraz scenariusz alternatywny. Zbierz dwa warianty.**

W chwili publikacji sesja A81 była uwierzytelniona na koncie K17, oznaczonym jako kormoran. Skąd wiemy to teraz? Z rejestru aplikacji odnoszącego się do konkretnej chwili. Wcześniej widzieliśmy ten pseudonim przy pytaniu o zajęcia. Sam ten wcześniejszy widok nie pozwalał przypisać wiadomości 417 do konta.

Wróćcie w parach do swojej hipotezy. Jedna osoba układa możliwie precyzyjne zdanie o publikacji. Druga ma wymyślić inną sytuację, która zostawiłaby takie same zapisy. Uwzględnijcie załącznik i powszechnie dostępny wzór. Oba miały wpisane „Pracownia 204”. Czy to rozwiązuje problem osoby przy stanowisku?

**Po pracy w parach poproś o opis alternatywy bez przesądzania, że faktycznie się wydarzyła.**

Jedna wersja to właściciel konta, który sam otworzył edytor, zmienił trasę i kliknął „Opublikuj”. Druga to ktoś, kto zastał otwartą sesję. W obu wersjach serwis może zobaczyć A81 i K17. Zmiana adresu pasuje do przejścia na VPN, ale dziennik nie wskazuje osoby, która go uruchomiła. Czy mamy dowód, że autor tekstu był też osobą, która nacisnęła przycisk? Zachowajcie odpowiedź. Teraz schowam tabelę.

Źródła · [RFC 6302, § 2–3](https://www.rfc-editor.org/rfc/rfc6302.html) · [Zarządzanie tożsamością](https://support.torproject.org/tor-browser/features/managing-identities/) · [pdfinfo](https://manpages.ubuntu.com/manpages/noble/man1/pdfinfo.1.html)

## 22 · 115–120 min · Kto wysłał wiadomość nr 417?

### Wejście

**115–117 · Zostaw samo pytanie przez dwie minuty. Wskaż odpowiedzi z tablicy. Poproś dwie osoby o odczytanie wniosków. Wstrzymaj ostatni klik.**

Wróciliśmy do pierwszego pytania. Na początku poprosiłem was o jedną informację od administratora. Przeczytajmy obie odpowiedzi z tablicy. Co rzeczywiście dałaby nam pierwsza? Do jakiego miejsca doszlibyśmy z drugą? Gdybyśmy znali tylko właściciela adresu wyjściowego, czy wiedzielibyśmy, kto siedział przy komputerze?

Teraz każdy ma chwilę na ostatnią korektę. W waszym zdaniu podkreślcie podmiot i czasownik. Jeżeli napisaliście „użytkownik wysłał”, sprawdźcie, co uprawnia was do wskazania użytkownika. Jeśli napisaliście „aplikacja zarejestrowała”, wskażcie konkretny zapis, który moglibyśmy dołączyć do opinii. Posłuchajmy dwóch wersji.

### Klik 1/1

**117–120 · Odsłoń wniosek. Przeczytaj go w całości. Po ostatnim pytaniu zostaw 30 sekund na odpowiedzi. Zakończ na tym ekranie.**

Aplikacja zarejestrowała publikację wiadomości numer 417 w sesji A81, powiązanej w tym czasie z kontem K17. Dostępne zapisy nie pozwalają ustalić, kto obsługiwał urządzenie.

Pierwsze zdanie wykorzystuje to, co udało się potwierdzić. Jest mocniejsze niż ogólne stwierdzenie, że wiadomość przyszła z jakiegoś VPN. Potrafimy wskazać konkretne zdarzenie, sesję, a nawet konto. Drugie zdanie mówi dokładnie, czego jeszcze brakuje. W tym miejscu proponuję ostatnie pytanie. Jaki ślad pomógłby odróżnić właściciela konta od osoby, która zastała otwartą sesję w pracowni?

Jeśli proponujecie rejestr logowania do stanowiska, zapytam, czy osoba, która się zalogowała, przez cały czas była przy komputerze. Jeśli proponujecie lokalny zapis edytora, zapytam, czy pokazuje utworzenie treści, jej późniejszą zmianę, czy samo otwarcie dokumentu. Jeśli proponujecie informację o obecności w sali, zapytam jeszcze o konkretny komputer i właściwy czas. Każdy z tych śladów może pomóc odróżnić nasze wersje. Każdy odpowiada na trochę inne pytanie.

Kiedy następnym razem usłyszycie, że ktoś „został rozpoznany po IP”, wróćcie do naszego pierwszego wiersza. Kto go zapisał? Co widział w tym miejscu sieci? Który zapis pozwolił przejść od adresu do sesji, od sesji do konta, a od konta do człowieka? W sprawie 417 umiemy pokazać dwa takie przejścia. Ostatnie pozostaje otwarte.

Źródła · [RFC 6302, § 2–3](https://www.rfc-editor.org/rfc/rfc6302.html) · [Zarządzanie tożsamością](https://support.torproject.org/tor-browser/features/managing-identities/)
