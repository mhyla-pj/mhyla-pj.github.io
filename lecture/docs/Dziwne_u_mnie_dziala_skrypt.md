# Dziwne, u mnie działa
## Czyli o największych porażkach w historii informatyki

**Michał Hyla · PJATK Gdańsk**

Tekst do wygłoszenia. Nawiasy kwadratowe oznaczają kliknięcie, zmianę planszy albo pauzę. W tabeli są orientacyjne czasy na próbę z pilotem, razem z animacjami i reakcjami sali.

| Minuta | Część |
|---|---|
| 00:00–03:00 | Outlook i Teams |
| 03:00–09:00 | Ariane 5 |
| 09:00–13:00 | Mars Climate Orbiter |
| 13:00–19:00 | Knight Capital |
| 19:00–24:00 | Equifax |
| 24:00–29:00 | Maersk i NotPetya |
| 29:00–36:00 | Southwest |
| 36:00–40:00 | FAA i finał |
| 40:00–45:00 | Zapas na tempo i reakcje |

Jeśli po Ariane jesteś około czterech minut za planem, użyj przejścia bezpośrednio do Knight Capital. Gdy zabraknie czasu pod sam koniec, przejdź z Southwest do krótkiego finału.

---

## 1. Outlook i Teams

[Outlook się synchronizuje, Teams próbuje połączyć ze spotkaniem. Daj ekranowi kilka sekund.]

Nie wiem, czy też mieliście ostatnio problem z Outlookiem i Teamsem. Jeżeli tak, to mam dobrą wiadomość. Tym razem restartowanie routera nie było waszym obowiązkiem.

Przy takiej awarii przechodzimy przez kilka etapów. Najpierw odświeżamy. Potem odświeżamy jeszcze raz, ale bardziej stanowczo. Następnie sprawdzamy internet, najlepiej otwierając stronę, która kompletnie nie jest nam potrzebna do pracy.

W końcu pytamy kogoś obok: „Tobie też nie działa?”.

[Klik · „Usługa niedostępna”.]

I to jest moment ulgi. Nadal nie możemy pracować, ale przynajmniej mamy świadka.

Kiedy jednocześnie siadają Outlook i Teams, pojawia się też pewien problem filozoficzny. Jak poinformować wszystkich o awarii, skoro zwykle robimy to mailem albo na Teamsie?

Przez chwilę można dostrzegać zalety. Znika spotkanie, które mogło być mailem. A ponieważ mail też nie działa, problem wydaje się rozwiązany kompleksowo.

[Przejdź do „Spotkanie odwołane. Problem nie.”]

Tylko że ktoś właśnie czeka na potwierdzenie zamówienia. Ktoś obiecał oddzwonić do klienta, a potrzebne informacje ma w poczcie. Ktoś ma podjąć decyzję i nawet nie wie, czy wszyscy dostali najnowszą wersję dokumentu.

[Odsłoń trzy zależności, potem puentę.]

Firma nadal ma biuro, ludzi i komputery. Ma też kalendarz pełen zadań, którymi nagle trudno się zająć.

[Przejdź na tytuł.]

Dzisiejszy wykład nazywa się „Dziwne, u mnie działa — czyli o największych porażkach w historii informatyki”.

Pierwsza część to zdanie, które usłyszał chyba każdy, kto kiedykolwiek zgłaszał problem z komputerem. Najgorsze jest to, że często jest prawdziwe.

[Odsłaniaj dopowiedzenia zgodnie z wyliczeniem.]

„U mnie działa” może oznaczać: działało wczoraj. Działa na moich danych. Działa, kiedy korzysta z tego jedna osoba. Albo działało na poprzedniej rakiecie.

[Pauza. Wygasz dopowiedzenie.]

Do rakiety zaraz przejdziemy. Po drodze zobaczymy błędy, które po wyjaśnieniu brzmią wręcz banalnie. Za duża liczba. Nie te jednostki. Pominięta aktualizacja.

Łatwo wtedy powiedzieć: „Jak można było tego nie zauważyć?”. Mnie ciekawi, co miało się wydarzyć, kiedy ktoś jednak tego nie zauważy. Gdzie był ostatni moment, w którym dało się jeszcze powstrzymać skutki?

[Przejdź do przycisku „Cofnij”.]

Większość z nas po pomyłce może nacisnąć „cofnij”. Kiedy siada Outlook, można zrobić sobie kawę i poczekać.

[Odsłoń rakietę.]

Rakieta, która właśnie wystartowała, ma trochę mniej elastyczne podejście do przerw technicznych.

[Odsłoń datę i oznaczenie lotu.]

## 2. Ariane 5 · lot 501

4 czerwca 1996 roku. Kourou w Gujanie Francuskiej. Na stanowisku startowym stoi Ariane 5, gotowa do swojego pierwszego lotu.

Za tym momentem stoją lata projektowania, budowy i testów. Tysiące decyzji muszą się złożyć na to, żeby bardzo ciężki obiekt najpierw oderwał się od Ziemi, a potem poleciał w odpowiednim kierunku.

[Przejdź do animowanej rakiety.]

W informatyce zwykle cieszymy się, kiedy projekt wreszcie trafia na produkcję. Tutaj produkcja ma silniki rakietowe.

[Klik · zapłon i wznoszenie. Daj animacji się skończyć.]

Około czterdziestu sekund od początku sekwencji lotu rakieta rozpada się i zostaje zniszczona. To lot bezzałogowy. Rakieta i jej ładunek zostają utracone.

[Odsłoń okno wyjątku, potem rozpad. Pauza. Przejdź do pytania „Co zawiodło?”.]

Człowiek szuka przyczyny odpowiednio dużej do efektu. Silnik? Paliwo? Konstrukcja?

[Odsłoń liczbę i pole.]

Zaczęło się od liczby. Była za duża dla formatu, do którego program próbował ją przepisać.

Wyobraźcie sobie formularz z dwiema kratkami na wiek. Lat dwadzieścia? Mieści się. Dziewięćdziesiąt dziewięć? Jeszcze działa. Przychodzi stulatek i nagle zmienia się z klienta w przypadek testowy.

W komputerze też wybieramy, ile miejsca i jaki format przeznaczymy na liczbę. W Ariane program przenosił wartość z formatu zmiennoprzecinkowego, zajmującego 64 bity, do 16-bitowej liczby całkowitej ze znakiem. Największa dodatnia liczba w tym drugim formacie to 32 767.

[Przesuń przykładowe „40 000” do pola. Odsłoń „Poza zakresem”.]

Czterdzieści tysięcy to nasz przykład. Spróbujmy ją tu włożyć. Nie mieści się. W rakiecie taka próba wywołała wyjątek. Program wykrył, że operacji nie da się wykonać w przewidziany sposób.

I tu robi się ciekawie. Układ nawigacyjny przerwał pracę. Komputer sterujący dostał od niego dane diagnostyczne i odczytał ich fragment tak, jakby zawierał informacje o locie. Wydał polecenia, które odchyliły rakietę od toru.

Wyobraźcie sobie, że prosicie nawigację o kierunek, a ona odpowiada kodem błędu. Człowiek może przeczytać „błąd”. Komputer sterujący w tej sytuacji potraktował odpowiedź jak wskazówkę, co ma zrobić.

[Przejdź do Ariane 4 i Ariane 5.]

Dlaczego wcześniej działało? Bo oprogramowanie pochodziło z Ariane 4. Tam warunki lotu były inne i ta wartość mieściła się w zakresie.

[Przenieś moduł, potem odsłoń etykietę z założeniem.]

Używanie sprawdzonego kodu ma sens. Razem z kodem przejmujemy jednak jego założenia. „Ta wartość nigdy nie będzie większa”. „Ten plik zawsze będzie istniał”. „Użytkownik przecież tego nie kliknie”. To ostatnie jest szczególnie odważne.

W pierwszej fazie lotu Ariane 5 wartość związana z ruchem rakiety wzrosła bardziej, niż przewidywało stare założenie. „U mnie działa” było całkiem trafne. Wystarczyło dopisać „na Ariane 4”.

[Odsłoń „Inne warunki lotu” i puentę. Przejdź do układu głównego.]

W tym momencie powinniście mi przerwać. Przecież to rakieta. Gdzie jest system zapasowy?

[Odsłoń zapasowy. Zostaw chwilę.]

Jest. I robi dokładnie to samo.

[Odsłoń „Ten sam kod”, następnie awarię obu układów i dymek rakiety.]

Zapasowy zawiódł nawet odrobinę wcześniej. Gdy komputer potrzebował przełączyć się na drugi układ, ten już nie działał.

Druga sztuka sprzętu pomaga, gdy w pierwszej przepali się jakiś element. Tutaj obie dostały podobne dane i zareagowały zgodnie z tą samą wadliwą instrukcją.

[Przejdź do funkcji przedstartowej.]

A teraz szczegół, który najbardziej lubię w tej historii. Funkcja, w której wystąpił wyjątek, przygotowywała układ nawigacyjny do startu. Co robiła na tym etapie lotu dla Ariane 5?

[Odsłoń „Potrzebna podczas lotu: NIE”, po pauzie „Nadal uruchomiona: TAK”.]

Pracowała dalej, bo takie zachowanie zostało po poprzedniej wersji. Na Ariane 4 miało uzasadnienie w procedurze przygotowania do startu. W Ariane 5 dało programowi dodatkową okazję do zatrzymania układu, od którego zależał lot.

[Odsłoń puentę slajdu, potem przejdź do „W jakich warunkach?”.]

Komisja wskazała też na testy. Układu nawigacyjnego nie sprawdzono w warunkach odwzorowujących tę część lotu Ariane 5. Później badacze użyli danych z lotu i odtworzyli tę samą awarię.

Kiedy więc ktoś mówi, że moduł jest sprawdzony, następne pytanie brzmi: w jakich warunkach?

[Odsłoń Marsa, jeśli grasz pełną wersję.]

**Przejście z Marsem.** W Ariane liczba nie zmieściła się w przewidzianym formacie. W następnej historii komputer przyjął liczbę bez najmniejszej skargi. Kłopot w tym, co uznał, że ta liczba oznacza.

**Przejście bez Marsa.** W Ariane dwa układy zawiodły, bo robiły to samo. Na Wall Street za chwilę zobaczymy, ile może kosztować jeden serwer, który robi coś innego niż siedem pozostałych. [Przeskocz do planszy Knight Capital i zadaj pytanie widoczne na ekranie.]

## 3. Mars Climate Orbiter · 1999

[Na planszy z Marsem pojawia się sonda.]

Jest rok 1999. Mars Climate Orbiter ma badać atmosferę Marsa z orbity. Trzeba wysłać urządzenie w kosmos, przez wiele miesięcy utrzymywać z nim kontakt i prowadzić je w stronę planety, która sama jest w ruchu. Trochę więcej zachodu niż przy wysłaniu komuś pinezki.

[Odsłoń datę, potem „Brak kontaktu”.]

23 września sonda rozpoczyna manewr wejścia na orbitę. Sygnał znika wcześniej, niż oczekiwano. Kontakt już nie wraca.

Śledztwo prowadzi do oprogramowania na Ziemi. Zanim do niego zajrzymy, mam jedno pytanie.

[Przejdź do wielkiego „100”.]

Czy sto to dużo?

[Poczekaj na odpowiedź.]

Zależy czego. Sto złotych za samochód to podejrzanie mało. Sto złotych za kawę to już lokal z konceptem. A sto stopni?

[Odsłoń Celsjusza, potem porównanie z Fahrenheitem i puentę.]

W Celsjuszach przy zwykłym ciśnieniu mamy wrzątek. W Fahrenheitach niecałe trzydzieści osiem stopni Celsjusza. Ta sama liczba. Bardzo różne pomysły na kąpiel.

[Przejdź do nadawcy i odbiorcy.]

W przypadku sondy chodziło o impuls silników. W uproszczeniu: jak mocno i jak długo silnik popchnął sondę. Po takich manewrach zespół na Ziemi potrzebował danych, żeby wyliczyć dalszy tor lotu.

Jeden program zapisywał impuls w funtach-siła razy sekunda. Program nawigacyjny oczekiwał niutonosekund, zgodnie z ustalonym wymaganiem.

[Odsłoń „10 lbf·s”, wyślij „10”, pokaż „Odebrano ✓”.]

Weźmy przykładową dziesiątkę. Nadawca zapisuje dziesięć w swojej jednostce. Odbiorca czyta „dziesięć” i interpretuje ją w jednostce, której oczekuje. Dane dotarły. Znaczenie nie.

[Odsłoń „≈ 44,5 N·s”.]

Po przeliczeniu wyszłoby około czterdziestu czterech i pół. To spora różnica jak na liczbę, która po obu stronach wyglądała tak porządnie.

[Przejdź do zielonych potwierdzeń i odsłaniaj je jedno po drugim.]

Program może spokojnie przyjąć dane, wykonać obliczenia i zapisać wynik. Może go nawet podać z sześcioma miejscami po przecinku. A sześć miejsc po przecinku wygląda bardzo profesjonalnie.

[Odsłoń oba tory, a następnie „Precyzja ≠ poprawność”.]

Kiedy nawigacja źle uwzględnia skutki manewrów, jej wyliczenia rozmijają się z rzeczywistością. Sonda znalazła się na trajektorii prowadzącej zbyt blisko Marsa i misję utracono.

Jednostka była częścią umowy między programami. Jedna strona tej umowy nie spełniła. Kontrole nie wychwyciły tego na czas. Gdy testujemy cały taki proces, możemy wziąć znaną wartość, przepuścić ją od nadawcy do końcowego obliczenia i sprawdzić, czy wynik zgadza się z tym, czego oczekujemy z fizyki.

[Przejdź do „OK ✓”. Odsłaniaj przykłady.]

To działa podobnie tu, na Ziemi. Złote i grosze. Dzień i miesiąc albo miesiąc i dzień. Sekundy i milisekundy. Dane przyjęte, zielony status wyświetlony. Zostaje pytanie, czy obie strony rozumieją to samo.

[Odsłoń końcowe pytanie i przejdź do Knight Capital.]

No dobrze, loty kosmiczne są trudne. Zajmijmy się czymś prostszym. Na przykład kupowaniem i sprzedawaniem akcji. Co najgorszego może zrobić bardzo szybki komputer, który ma dostęp do pieniędzy?

## 4. Knight Capital · Wall Street

[Odsłoń „45 minut · ponad 460 mln dolarów”.]

Firma Knight Capital potrzebowała około czterdziestu pięciu minut na udzielenie odpowiedzi. Czyli mniej więcej tyle, ile trwa nasz wykład.

[Uruchom licznik. Zostaw go na chwilę w centrum.]

Rozłóżmy 460 milionów dolarów równomiernie na 45 minut. Wychodzi około 170 tysięcy dolarów na sekundę. Licznik pokazuje średnie tempo. Rzeczywiste transakcje przebiegały nierównomiernie.

[Odczekaj dwie sekundy i spójrz na licznik.]

Chwila niezręcznej ciszy jeszcze nigdy nie była tak droga.

[Przejdź do „Szybkość jest zaletą”. Licznik idzie do rogu.]

Jest 1 sierpnia 2012 roku. Knight Capital obsługuje zlecenia giełdowe. Ktoś chce kupić albo sprzedać akcje, system przekazuje zlecenie na rynek. W tej branży szybkość ma znaczenie. Komputer może obsłużyć mnóstwo zleceń, zanim człowiek zdąży przeczytać pierwsze powiadomienie.

[Uruchom przepływ zleceń i odsłoń dopowiedzenie.]

Dopóki robi właściwą rzecz, to ogromna zaleta.

[Przejdź do ośmiu serwerów. Uruchom aktualizację siedmiu ikon, potem odsłoń „7/8” i „*Prawie”.]

Przed otwarciem rynku firma wdraża nową wersję programu. System pracuje na ośmiu serwerach. Aktualizacja trafia na siedem. Na kolokwium całkiem przyzwoity wynik.

Na pominiętym serwerze nadal jest stara funkcja o nazwie Power Peg. Od lat jej nie używano. Pamiętacie funkcję przedstartową z Ariane? W rakiecie kod pracował za długo. Tu dawno nieużywany kod dostał nową okazję do działania.

[Przejdź do dwóch serwerów. Wyślij obie paczki.]

W systemie było krótkie oznaczenie, znacznik dodawany do zlecenia. Kiedyś uruchamiał Power Peg. Nowa wersja używała tego samego znacznika do czegoś innego.

Zmieniliście w firmie instrukcję obsługi czerwonego przycisku. Dawniej uruchamiał maszynę, teraz ma drukować raport. Wymieniliście instrukcję na siedmiu stanowiskach. W ósmym pokoju właśnie rusza maszyna.

[Odsłoń nową obsługę i ścieżkę do Power Peg.]

Na ósmy serwer trafiły zlecenia z nowym znaczeniem znacznika. Serwer zrozumiał je po staremu. Co gorsza, funkcja, którą uruchomił, straciła kiedyś mechanizm pozwalający jej zatrzymać się po wykonaniu zamówienia.

[Przejdź do „Kup 10 krzeseł”.]

Zamawiacie dziesięć krzeseł. Przychodzi dziesięć. Co powinien zrobić system?

[Poczekaj na odpowiedź. Pokaż wykonane zamówienie, potem następną dziesiątkę.]

On nadal zamawia.

[Uruchom lawinę. Odsłoń znak STOP.]

Dostawca przyjmuje kolejne zamówienia. Krzesła przyjeżdżają. Ktoś w końcu pyta, czy wykupiliśmy sklep meblowy.

[Zamień krzesła na zlecenia.]

Zamiast krzeseł mamy akcje. A dostawcą jest rynek, który przyjmuje kolejne zlecenia z prędkością komputera.

[Przejdź do zielonych potwierdzeń. Odsłoń puentę, potem „Ponad 4 mln” i „154”.]

Komputery działały. Działało połączenie. Giełda przyjmowała zlecenia. Można mieć zielono w kilku miejscach naraz i nadal mieć bardzo zły dzień.

W około 45 minut wykonano ponad cztery miliony transakcji dotyczących akcji 154 spółek. Firma została z ogromnymi pozycjami, których wcale nie chciała zajmować. Kiedy je zamknęła, strata przekroczyła 460 milionów dolarów.

[Odsłoń „Dlaczego nikt tego nie zatrzymał?”.]

Po fakcie wiemy, gdzie zajrzeć. Zespół, który reagował na awarię, musiał dopiero ustalić, skąd biorą się zlecenia. Giełda nie robiła przerwy na diagnostykę.

Dlatego taki system potrzebuje limitów działających szybciej od człowieka. Można sprawdzić zgodność wersji przed dopuszczeniem serwera do pracy. Można też zablokować wysyłanie kolejnych zleceń po przekroczeniu ustalonej wartości. Taki limit ma znaczenie dopiero wtedy, kiedy system sam reaguje. Jeżeli tylko wyśle powiadomienie, nadal ścigamy się z maszyną, tyle że tym razem z powiadomieniem na ekranie. Pierwsza kontrola ma przechwycić źle wdrożony program. Druga daje szansę ograniczyć straty już w trakcie.

[Przejdź do finału tej części. Licznik powiększa się.]

Przez te kilka minut my tylko rozmawialiśmy. Przy takim średnim tempie wyszłoby już…

[Odczytaj kwotę. Klik · zatrzymaj licznik. Pokaż obok rzeczywisty bilans.]

A tam program przez cały ten czas miał dostęp do rynku.

[Odsłoń pytanie „Co to zatrzyma?”.]

Gdy oddajemy mu prawo do działania bardzo szybko, dobrze też ustalić, co ma prawo go zatrzymać.

[Odsłoń „Własne pieniądze / cudze dane”.]

Knight Capital stracił własne pieniądze. Następna firma zgromadziła coś, z czym dużo trudniej się rozstać. Informacje o cudzym życiu.

## 5. Equifax · 2017

[Przejdź do Equifaxu. Licznik znika.]

Wyobraźcie sobie, że w Stanach staracie się o kredyt. Bank może zajrzeć do raportu przygotowanego przez taką firmę jak Equifax. Chce wiedzieć, jakie macie zobowiązania i czy spłacacie je w terminie.

[Odsłoń raport.]

Możecie nigdy nie odwiedzić strony Equifaxu, a firma i tak może dużo o was wiedzieć. I to jest akurat część, która działała świetnie.

[Przejdź do okna wiadomości.]

Marzec 2017 roku. Do firmy dociera ostrzeżenie. W oprogramowaniu używanym do budowy aplikacji internetowych znaleziono poważną lukę. Poprawka już jest gotowa.

Zespół bezpieczeństwa rozsyła wiadomość. Instrukcja mówi, żeby zainstalować poprawkę w ciągu 48 godzin. Ile osób dostało tego maila?

[Klik · „400+ odbiorców” i „Wysłano ✓”.]

Ponad czterysta. A teraz pytanie za czterysta punktów. Czy wiadomość dostała osoba odpowiedzialna za ten konkretny fragment systemu?

[Pauza. Odsłoń bursztynowy wiersz.]

Według amerykańskiego regulatora — nie.

To jest moment, w którym przycisk „Odpowiedz wszystkim” mógłby się wreszcie na coś przydać.

[Przejdź do skanu. Klik · skan i status zakończenia.]

Firma uruchomiła też kontrolę. Skan miał znaleźć pozostawione podatne oprogramowanie. Skończył pracę i tutaj niczego nie zgłosił.

[Odsłoń „Luka nadal obecna”.]

Skaner był źle skonfigurowany. Portal Equifaxu nadal używał wersji z luką. Wyobraźcie sobie zespół, który widzi wysłaną instrukcję i zakończony skan. Ma dwa powody, żeby przejść do następnego zadania. Wciąż brakuje odpowiedzi na pytanie o stan tego jednego portalu.

W marcu dali sobie 48 godzin. Mija kwiecień. Maj. Czerwiec. Dopiero pod koniec lipca zespół bezpieczeństwa zauważa podejrzany ruch.

[Podświetl połączenie z kolejnymi bazami.]

Do tego czasu napastnicy zdążyli dostać się przez portal do sieci firmy. Niewystarczające oddzielenie systemów i dostępne dane logowania administratora ułatwiły im dotarcie do kolejnych baz. Dostęp do jednej aplikacji powinien się kończyć tam, gdzie kończą się jej potrzeby. Tutaj skutki sięgnęły znacznie dalej.

[Twarde cięcie do liczby. Pauza.]

Około 147 milionów osób dotkniętych wyciekiem.

[Odsłoń rodzaje danych.]

Wśród informacji były nazwiska, daty urodzenia i amerykańskie numery Social Security, używane między innymi do identyfikacji w sprawach finansowych.

Jak wycieknie hasło, możemy ustawić nowe.

[Podkreśl „Daty urodzenia”.]

Przy dacie urodzenia dział wsparcia ma trochę gorsze pole manewru.

Ktoś może spróbować się pod was podszyć długo po naprawieniu portalu. W 2019 roku ogłoszono ugodę przewidującą co najmniej 575 milionów dolarów. To rachunek, który można wystawić firmie. Osoba, której dane wyciekły, wciąż może się zastanawiać, kto ma ich kopię.

[Pauza.]

Gdybym zadał Equifaxowi jedno pytanie, brzmiałoby ono: pokażcie mi, po czym poznaliście, że ten konkretny portal został zaktualizowany. Maila do czterystu osób już widzieliśmy.

[Przejdź do raportu i odsłoń „Brak dostępu”.]

Dotąd pytaliśmy, co się dzieje, kiedy ktoś nieuprawniony ma dostęp do danych. Teraz odwróćmy sytuację. Przychodzicie do pracy i to wy nie możecie dostać się do własnych systemów.

[Odsłoń port i nazwę.]

A pod bramą stoją ciężarówki. W porcie czekają kontenery. Ktoś musi ustalić, który wydać i komu. Jesteśmy w Maersku.

## 6. Maersk i NotPetya · 27 czerwca 2017

[Zostań na porcie. Ciężarówka podjeżdża.]

Kierowca ma odebrać jeden kontener. Pokazuje numer i czeka, aż ktoś powie mu, gdzie podjechać. Za bramą stoi wiele rzędów bardzo podobnych stalowych pudeł.

Pracownik terminala musi ustalić trzy rzeczy. Gdzie stoi właściwy kontener? Czy można go wydać? Czy ten kierowca ma prawo go odebrać?

[Odsłoń kartę i po kolejnym kliknięciu utratę dostępu.]

W zwykły dzień odpowiedzi są w systemie. Dzisiaj mamy plac, dźwig, kierowcę i wciąż trzy pytania.

[Odsłoń datę i status terminali.]

27 czerwca 2017 roku Maerska dotyka atak NotPetya. Złośliwe oprogramowanie rozprzestrzenia się po sieciach w wielu krajach. Na ekranie zaatakowanego komputera pojawia się żądanie okupu. Można pomyśleć: dobrze, płacimy i odzyskujemy dostęp. Tutaj nawet zapłacenie nie pozwalało odzyskać plików. Żądanie okupu było przykrywką dla ich zniszczenia.

Systemy Maerska przestają działać w wielu lokalizacjach. Firma wyłącza też część własnych usług, żeby ograniczyć atak. Zakłócenia docierają do terminali w różnych portach.

[Odsłoń zielony status statków.]

Maersk publikuje komunikat. Statki mogą manewrować, mają łączność, załogi są bezpieczne. To dobra wiadomość. Dla naszego kierowcy nic się jeszcze nie zmieniło. Nadal czeka przy szlabanie.

[Zbliż kadr. Odsłoń papierową kartę.]

Firma wprowadza ręczne obejścia. Wróćmy do naszego przykładu. Załóżmy, że pracownik ma lokalną listę i potrafi znaleźć właściwy kontener.

[Odhacz lokalizację i zgodę.]

Teraz ustala, czy można go wydać. Kiedy ma zgodę, ciężarówka może wyjechać.

[Odhacz wydanie. Pozwól ciężarówce odjechać.]

Ktoś musi zapisać, że kontener wyjechał. Później ten zapis musi trafić do systemu.

[Odsłoń stary wpis „Na placu”.]

Jeśli go tam nie będzie, następny pracownik zobaczy „Na placu”. Będzie mógł wysłać drugiego kierowcę po ten sam kontener i poprowadzić krótki wykład pod tytułem „Dziwne, u mnie jest”.

[Pauza.]

Tryb awaryjny pozwala pracować, kiedy system jest niedostępny. Musi też zostawić po sobie wiarygodny zapis. Kiedy komputery wrócą, ktoś będzie musiał odtworzyć to, co naprawdę stało się przez ostatnie godziny czy dni.

Z kopiami zapasowymi jest podobnie. Fajnie mieć kopię. Ile zajmie doprowadzenie jej do stanu, w którym pracownik terminala znów może z niej skorzystać? Do tego potrzeba infrastruktury, działających usług i ludzi, którzy sprawdzili, czy całość ruszy razem.

[Twarde cięcie do kwoty. Odsłoń składniki.]

Maersk oszacował straty na 250–300 milionów dolarów. To między innymi utracone przychody, odbudowa IT i dodatkowe koszty operacyjne.

Kiedy patrzę na taki terminal, chciałbym wiedzieć, czy ludzie przećwiczyli choćby wydanie jednego kontenera bez dostępu do głównego systemu. Pierwsza próba z kolejką ciężarówek pod bramą to dość ambitny scenariusz szkoleniowy.

[Wróć do portu i zamień go na lotnisko.]

Przesiądźmy się do samolotu. Tam też potrzebujemy znaleźć właściwy sprzęt i ludzi, którzy mają go obsłużyć. Dodajmy burzę śnieżną i pasażerów, którzy na święta chcą zdążyć do domu.

[Odsłoń „Southwest Airlines · grudzień 2022”.]

## 7. Southwest Airlines · grudzień 2022

[Samolot stoi przy rękawie.]

Przed chwilą próbowaliśmy wydać kontener. Na lotnisku mamy podobne zadanie, tylko kontener miał tę zaletę, że nie kończył mu się czas pracy.

Jest grudzień 2022 roku. W Stanach zbliżają się święta. Przez kraj przechodzi zimowa burza Elliott. Linie odwołują loty. Southwest też.

Wyobraźcie sobie, że jesteście już na lotnisku. Za szybą widzicie swój samolot. Pogoda się poprawiła. Walizka nadana, kawa kupiona za kwotę, która miała być budżetem na cały wyjazd.

I właśnie wtedy dowiadujecie się, że lot odwołano.

[Klik · „ODWOŁANY”. Pauza.]

Co tu jeszcze może nie pasować?

[Przejdź do A, B i C.]

Weźmy trzy lotniska. W A mamy samolot i załogę. W B czeka drugi samolot. Ta sama załoga ma najpierw polecieć z A do B, przesiąść się i obsłużyć rejs z B do C.

[Klik · pokaż plan. Po wyjaśnieniu odwołaj A → B. Zostaw widoczne B → C.]

Burza odwołuje pierwszy lot. Na lotnisku B pogoda jest już lepsza. Samolot stoi przy bramce. Pasażerowie są na miejscu. Czy możemy lecieć do C?

[Poczekaj kilka sekund. Klik · podświetl załogę w A i pokaż „Brak załogi” w B.]

Załoga nadal jest w A. Odwołaliśmy jeden lot, a właśnie straciliśmy obsadę następnego.

Możemy poszukać zastępstwa. Trzeba wiedzieć, gdzie jest druga załoga i ile czasu pracy jej zostało. Jeśli ściągniemy ją z C, wypada jeszcze sprawdzić, co miała zrobić w C. I wtedy ktoś z C prawdopodobnie zadzwoni z pytaniem, gdzie jest jego załoga.

Przy dwóch lotach można to rozrysować na tablicy. Spróbujcie dla setek zmian, kiedy w trakcie układania planu znowu dzwoni telefon.

[Przejdź do tablicy zadań.]

Southwest opisał to w swoim raporcie. Odwołania przychodziły falami, często tuż przed planowanym odlotem. Zespoły zajmujące się samolotami i załogami coraz częściej musiały układać plan ręcznie. Przepływ informacji między nimi też okazał się za wolny. Jeden zespół może już wiedzieć, że samolot zmienia lotnisko. Drugi nadal układa grafik, w którym ten samolot czeka na załogę w poprzednim miejscu. Dopóki informacja do niego nie dotrze, obie osoby mogą wykonywać swoją pracę poprawnie i układać dwa plany, których razem nie da się wykonać.

[Klik · jedno zadanie znika, dochodzą trzy. Daj animacji wybrzmieć.]

Zanim uporali się z jedną zmianą, pojawiały się następne. Z punktu widzenia osoby układającej plan odpowiedź może być poprawna w chwili, kiedy zaczynasz ją wpisywać, i nieaktualna, zanim ją zapiszesz.

W Maersku pracownik mógł ręcznie wydać jeden kontener i już miał obsłużonego kierowcę. W Southwest znalezienie obsady dla jednego rejsu mogło zostawić inny bez obsady. Za każdym razem trzeba patrzeć, co decyzja robi reszcie rozkładu.

[Przejdź do paska „≈ 4 000”.]

Kiedy coś się zawiesi, ktoś zwykle proponuje restart. Southwest zrobił coś w tym stylu z rozkładem całej linii.

[Klik · „≈ 1 500 dziennie”.]

W świątecznym szczycie linia wykonywała około czterech tysięcy odlotów dziennie. Od 27 grudnia ograniczyła tę liczbę do około półtora tysiąca przez kilka dni. Zespoły mogły poprzenosić samoloty i załogi tam, gdzie będą potrzebne. Czasem trzeba było przestawić sam samolot, żeby kolejnego dnia miał skąd wystartować.

Żeby wyjść z serii odwołań, trzeba było z góry zdjąć z rozkładu kolejne loty. W ten sposób linia odzyskała czas na ułożenie wykonalnego planu.

[Klik · twarde cięcie do „16 900”. Pauza przed wypowiedzeniem liczby.]

W całym świątecznym kryzysie odwołano 16 900 lotów.

[Klik · „Ponad 2 mln pasażerów”.]

Według amerykańskiego Departamentu Transportu ponad dwa miliony pasażerów utknęło w podróży. Część dowiedziała się o odwołaniu dopiero na lotnisku. Kiedy próbowali skontaktować się z obsługą, trafiali na zajęte linie i długie kolejki. Równolegle z rozkładem trzeba było ustalić, gdzie są ich bagaże, jak zmienić bilety i jak zwrócić pieniądze.

Dla tych pasażerów pytanie o działanie systemu do planowania miało bardzo prostą formę.

Czy dzisiaj wrócę do domu?

[Pauza. Jeśli czas się kończy, przejdź do krótkiego finału.]

## 8. FAA · epilog

[Przejdź do widoku pasa. Samolot czeka.]

W Southwest jedna linia próbowała odzyskać własny rozkład. Co, jeśli usterka dotyczy infrastruktury, z której korzystają wszyscy przewoźnicy?

13 listopada 2026 roku w Stanach Zjednoczonych pojawił się problem w sieci telekomunikacyjnej Federalnej Administracji Lotnictwa, czyli FAA. Zakłócił część komunikacji z samolotami i przesył danych z radarów.

[Klik · „Starty wstrzymane”. Pozwól zakończyć się animacji lądowania.]

FAA wstrzymała odloty w skali kraju. Samoloty, które były już w powietrzu, mogły lądować. Kontrolerzy nadal mieli do dyspozycji część kanałów łączności i danych radarowych.

Pasażer widzi to samo, co przed chwilą. Siedzi przy bramce i czeka. Tu kolejność zdarzeń jest szczególnie ważna. Najpierw pojawił się problem techniczny. Potem ktoś podjął decyzję o wstrzymaniu startów, dopóki sytuacja się nie ustabilizuje.

[Klik · „Odloty wznowione”.]

Wtedy odloty wznowiono. W opanowaniu sytuacji pomogło to, co wciąż było dostępne: działające kanały łączności i procedura pozwalająca ograniczyć ruch.

## 9. Finał

[Przejdź na ostatnią planszę z kompozycją tytułu. Na razie bez pytania.]

Zaczęliśmy od Outlooka i Teamsa. Kiedy przestały działać, przez chwilę można było sprawdzać, czy przypadkiem nie wysiadło Wi-Fi. Potem była rakieta, w której zapasowy układ miał tę samą wadę co główny. Był też giełdowy komputer, który bardzo sprawnie wysyłał zlecenia, chociaż powinien był już dawno skończyć. I wreszcie lotnisko, gdzie ktoś świadomie powiedział: na razie nikt następny nie startuje.

Weźcie dowolny system, przy którym kiedyś będziecie pracować. Pomyślcie o osobie, która o siódmej rano musi z niego skorzystać. Co ona zobaczy, jeśli system się pomyli? Czy będzie wiedziała, że coś poszło źle? Czy będzie miała jak dokończyć pracę?

To są pytania, które da się zadać dużo wcześniej. Najlepiej, zanim zacznie się kolejka pod bramą.

[Klik · „Co zrobimy, kiedy przestanie?”.]

Jeżeli po tym wykładzie usłyszycie „Dziwne, u mnie działa”, możecie odpowiedzieć: „Świetnie. Pokaż mi jeszcze, co zrobimy, kiedy przestanie”.

[Pauza.]

Dziękuję.

### Krótki finał bez planszy FAA

[Po „Czy dzisiaj wrócę do domu?” przejdź prosto do tytułu.]

Zaczęliśmy od niedziałającej poczty. Kończymy z człowiekiem na lotnisku, który po prostu chce wrócić do domu. Następnym razem, gdy usłyszycie „Dziwne, u mnie działa”, zapytajcie, co będzie mógł zrobić człowiek po drugiej stronie ekranu, kiedy przestanie.

[Odsłoń pytanie. Pauza.]

Dziękuję.

---

## Źródła do przygotowania

- Outlook i Teams — [Reuters, 14 listopada 2026](https://live.euronext.com/en/financial-news/microsoft-restores-service-outlook-and-teams-after-global-outage).
- Ariane 5 — [raport komisji badającej lot 501](https://www.mssl.ucl.ac.uk/www_plasma/missions/cluster/about_cluster/cluster1/ariane5rep.php), części 2.1–2.3 i wnioski.
- Mars Climate Orbiter — [NASA/JPL o błędzie jednostek](https://www.jpl.nasa.gov/news/mars-climate-orbiter-team-finds-likely-cause-of-loss/) i [raport zespołu JPL](https://ntrs.nasa.gov/citations/20060043364).
- Knight Capital — [ustalenia SEC](https://www.sec.gov/files/litigation/admin/2013/34-70694.pdf), zwłaszcza punkty 12–20.
- Equifax — [ustalenia FTC](https://www.ftc.gov/business-guidance/blog/2019/07/575-million-equifax-settlement-illustrates-security-basics-your-business) i [komunikat o ugodzie](https://www.ftc.gov/news-events/news/press-releases/2019/07/equifax-pay-575-million-part-settlement-ftc-cfpb-states-related-2017-data-breach).
- Maersk — [komunikat po ataku](https://investor.maersk.com/da/news-releases/news-release-details/cyber-attack-update), [raport roczny](https://investor.maersk.com/static-files/42159a0b-a2e7-4386-988d-3d3e40f864e6) i [opis NotPetya w akcie oskarżenia](https://www.justice.gov/archives/opa/press-release/file/1328521/dl?inline=).
- Southwest — [podsumowanie przewoźnika](https://www.southwest.com/swa-resources/pdfs/corporate-commitments/SW_FinalSummary_ActionPlan_3-30.pdf) i [komunikat Departamentu Transportu USA](https://www.transportation.gov/briefing-room/dot-penalizes-southwest-airlines-140-million-2022-holiday-meltdown).
- ATC — [komunikat FAA z 15 listopada 2026](https://www.faa.gov/newsroom/nationwide-ground-stop-questions-and-answers).
