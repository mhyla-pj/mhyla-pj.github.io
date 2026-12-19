# VPN i Tor · Propozycja rozszerzenia do 22 slajdów

[Podgląd czterech animacji](propozycja.html) działa na tym samym serwerze co wykład. Strzałki zmieniają krok, a S otwiera notatki. Numeracja poniżej dotyczy proponowanej wersji. W obecnym wykładzie ćwiczenie o Bitcoinie znajdziesz w notatkach slajdu 12, w minutach 95–98.

## Jak poprowadzić pokaz

Przed odsłonięciem zasłoń wynik i poproś o konkretną prognozę. Który numer portu? Jaki adres docelowy? Który węzeł zna ten klucz? Po odsłonięciu daj komuś na sali wskazać pole na ekranie, które rozstrzyga pytanie.

Powtarzaj żądanie `POST /wiadomosci` w trzech wariantach połączenia. W każdym porównaj to, co wyszło z przeglądarki, to, co widać na danym odcinku sieci, i to, co zachował serwis. Wyjaśnij, że to porównanie możliwych tras. W sprawie 001 była jedna publikacja.

## Plan na 120 minut

| Minuty | Slajd | Obraz i pytanie do sali |
| --- | --- | --- |
| 00–03 | 1 | Zostaw log wiadomości 417. Zapisz na tablicy dwie hipotezy o autorze. |
| 03–07 | 2 | Pokaż wpis „kormorana”. Przełączaj widok między czytelnikiem, serwisem i operatorem. Kto może przeczytać wpis w drodze do serwisu? |
| 07–10 | 3 | Rozłóż przykładowe HTTPS po TCP na części. Przeglądarka tworzy POST, TLS chroni treść, TCP i IP dodają porty i adresy. Pozostaw widoczne dane z nagłówków. |
| 10–13 | 4 | Dwa łącza wysyłają dane do tego samego serwera. CGNAT nadaje im wspólny adres i różne porty. Przy każdej zmianie dopisz wiersz do tablicy mapowań. |
| 13–16 | 5 | [Powrót odpowiedzi](propozycja.html). Daj sali wybrać A lub B. Prześledź port 51824 od serwera do właściwego łącza. Co się stanie z możliwością odtworzenia trasy, gdy mapowanie wygaśnie? |
| 16–20 | **LIVE A** | Dwa terminale na wirtualce. Studenci przewidują zmianę portu, potem porównują wynik curl z logiem serwera. Po pokazie wróć na 6. |
| 20–24 | 6 | Wyślij żądanie bez VPN. Wstrzymaj ruch na łączu operatora. Które pola można odczytać? Co dociera do aplikacji po zakończeniu TLS? |
| 24–30 | 7 | [Pakiet WireGuard](propozycja.html#/1). Zamknij pakiet do 192.0.2.80 w datagramie do 203.0.113.20. Przy bramie usuń opakowanie. Kto po raz pierwszy odczyta ścieżkę żądania? |
| 30–35 | 8 | Wyłącz HTTPS na schemacie, zostaw VPN. Przywróć HTTPS i porównaj widoczność z zapisem w logach. Przeznacz ostatnią minutę na przykład PureVPN z obecnego slajdu 11. |
| 35–40 | 9 | [Budowa obwodu Tora](propozycja.html#/2). Odsłaniaj kolejne odcinki i klucze G, M, E. Ile połączeń z przekaźnikami wychodzi bezpośrednio z klienta w tym obwodzie? |
| 40–44 | 10 | Przejdź do widoku Guard, Middle i Exit. Zasłoń wszystko poza sąsiadami danego węzła. Kto widzi IP klienta, kto łączy się z serwisem? |
| 44–48 | 11 | Na danych TLS zbuduj warstwy w kolejności Exit, Middle, Guard. Przesuwaj komórkę przez obwód. Każdy węzeł zdejmuje własną warstwę. |
| 48–51 | 12 | Odwróć kierunek. Exit nakłada swoją warstwę na dane odpowiedzi, następnie robią to Middle i Guard. Klient usuwa je w kolejności G, M, E. Kto kończy TLS po stronie klienta? |
| 51–55 | 13 | Zmień zwykłą witrynę na usługę onion. Pokaż zaproszenie i dwa obwody do punktu spotkania. Którędy biegną dane po przyjęciu zaproszenia? |
| 55–65 | **LIVE B** | Przeglądarka, VPN i Tor Browser. Przed każdą zmianą grupa przewiduje IP, cookie i licznik. Po pokazie wróć na 14. |
| 65–69 | 14 | Animuj odpowiedź z `Set-Cookie`, zapis w profilu i kolejne żądanie z `Cookie`. Zmień IP bez zmiany profilu, potem usuń cookie. Jak serwis rozpoznaje powrót? |
| 69–73 | 15 | Odsłaniaj w tabeli wizyt sesje S7 i S9 oraz konto K2. Które wizyty da się powiązać na każdym etapie? |
| 73–79 | 16 | Przelicz CET na UTC. Dopiero po niezależnym pomiarze wyrównaj znaczniki. Dodaj inne połączenia. Które hipotezy nadal pasują? |
| 79–85 | **LIVE C** | Odczytaj metadane załącznika, następnie wzoru. Po pokazie wróć na 17. |
| 85–89 | 17 | Zestaw dwa pliki z tym samym polem Author. Pokaż kopiowanie metadanych ze wzoru. Porównaj to z powtórzonym pseudonimem altoid i dodatkowym materiałem ze sprawy Silk Road. |
| 89–94 | 18 | Rozrysuj dwie transakcje BTC według ćwiczenia poniżej. Który zapis pozwala połączyć obie transakcje? |
| 94–99 | 19 | [OxyMonster i Dream Market](propozycja.html#/3). Pokaż profil, 17 transakcji i grupę 15. Przed nazwiskiem zapytaj, jakie dane muszą pochodzić spoza łańcucha bloków. |
| 99–105 | 20 | Wróć do osi czasu w sprawie Harvardu. Studenci formułują wniosek przed ujawnieniem wieczornego przyznania się do autorstwa. |
| 105–115 | 21 | Dziennik wiadomości 417. Odsłoń rodzaje adresów, sesje i dopiero na końcu uwierzytelnienie A81 na K17. W parach opracujcie alternatywną hipotezę. |
| 115–120 | 22 | Przywróć samo pytanie otwierające. Po dwóch minutach pokaż wniosek i wróć do odpowiedzi z tablicy. |

## Jak poprowadzić ćwiczenie z Bitcoinem

Użyj jawnie fikcyjnych danych, oddzielonych od sprawy Valleriusa. Litery A i B zastępują długie identyfikatory transakcji. Kwoty są w satoshi.

1. Pokaż dwa wyjścia transakcji A. Wyjście nr 0 ma 40 000 sat, a wyjście nr 1 ma 60 000 sat.
2. Odsłoń wejście transakcji B z odwołaniem do A, wyjście nr 1. Poproś o wskazanie właściwej kwoty. Narysuj ciągłą strzałkę od 60 000 sat do wejścia B.
3. B ma jedno wejście i dwa wyjścia po 45 000 i 14 000 sat. Co stało się z 1000 sat? To opłata wynikająca z różnicy sum. Które wyjście jest resztą? Same kwoty tego nie rozstrzygają.
4. Dopiero teraz dopisz przy jednym wyjściu fikcyjną informację z ewidencji usługi o przypisaniu wpłaty do konta. Użyj przerywanej linii. Czy znamy osobę, która zleciła płatność?

Przy przejściu do Dream Market usuń fikcyjne kwoty. W rzeczywistej sprawie 15 z 17 dotyczy liczby analizowanych transakcji wychodzących. Nie wynika z tego udział w wartości transferów ani liczba osób. Adres BTC i adres IP pełnią różne funkcje. Zmiana trasy sieciowej nie zmienia opublikowanych odwołań między transakcjami.

## Materiały do przygotowania

- [Translacja adresów i portów, RFC 3022](https://www.rfc-editor.org/rfc/rfc3022.html#section-2.2) oraz [dane potrzebne w logach, RFC 6302](https://www.rfc-editor.org/rfc/rfc6302.html).
- [Enkapsulacja w WireGuard](https://www.wireguard.com/), [budowa obwodu Tora](https://spec.torproject.org/tor-spec/creating-circuits.html), [komórki w obu kierunkach](https://spec.torproject.org/tor-spec/routing-relay-cells.html) i [stan przeglądarki](https://support.torproject.org/tor-browser/features/managing-identities/).
- [Wejścia i wyjścia transakcji BTC](https://developer.bitcoin.org/devguide/transactions.html), [US v. Vallerius, dokument 37, s. 3](https://images.law.com/contrib/content/uploads/documents/392/19380/vallerius-deny.pdf#page=3) oraz [opis 15 z 17 transakcji z przytoczeniem pkt 40–41](https://www.bleepingcomputer.com/news/legal/dark-web-drug-vendor-pleads-guilty-after-feds-traced-his-bitcoin-transactions/).
