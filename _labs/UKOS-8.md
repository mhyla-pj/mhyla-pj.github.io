---
layout: lab
course: UKOS
type: [ stacjonarne, niestacjonarne ]
lab_nr: 8
subject: LAMP stack
description: Stos lamp, znaczy się
---

Większość stron internetowych, z których na co dzień korzystamy pozwala na znacznie więcej, niż jedyne wyświetlanie wcześniej przygotowanego tekstu. Sklepy mogą pokazywać aktualne ceny produktów, GAKKO pokazuje nam nasze oceny, serwisy społecznościowe pozwalają na publikowanie swoich myśli a Trójmiasto.pl pozwala podzielić się informacjami o korkach w mieście. 

Obsługa takich funkcji wymaga oprogramowania, które odbierze żądanie użytkownika, wykona odpowiednie operacje, odczyta lub zapisze dane i przygotuje odpowiedź. Jednym ze sposobów zbudowania takiego środowiska jest **LAMP** Stack.

Nazwa **LAMP** pochodzi od czterech współpracujących elementów: 
- Linux 
- Apache 
- MySQL
- PHP. 
 
Słowo *stack*, czyli stos, oznacza tutaj zestaw technologii, które wspólnie zapewniają środowisko działania aplikacji internetowej. LAMP nie jest pojedynczym programem — każdy jego składnik pełni określoną funkcję.

**Linux** jest podstawą całego środowiska - zarządza zasobami komputera, uruchamia procesy, przechowuje pliki i zapewnia komunikację sieciową.

**Apache** jest serwerem WWW. Będzie nasłuchiwał żądań przesyłanych przez przeglądarki i będzie na nie, zgodnie z protokołem HTTP odpowiadał. Może udostępniać gotowe pliki (np. HTML), ale w przypadku stron dynamicznych będzie współpracował ze środowiskiem, w którym wykonywany będzie kod aplikacji.

**MySQL** to RDBMS, czyli system zarządzania bazą danych. Będzie odpowiadać za trwałe przechowywanie i udostępnianie informacji (danych) znajdujących w bazie. Dane użytkowników, komentarze, ceny produktów, full zestaw. 

**PHP** służyć będzie do realizacji logiki aplikacji po stronie serwera - kod PHP może dla przykładu: przetwarzać formularze, walidować logowanie, czy pobierać dane z bazy danych. 

LAMP możemy zatem opisać jako dość prostą architekturę aplikacji webowej z podziałem odpowiedzialności, ponieważ każdy z jego komponentów będzie miał swój "odcinek", za który odpowiada. Przeglądarka stanowi część kliencką: prezentuje interfejs i wysyła żądania. Apache zapewnia ich obsługę po stronie serwera. PHP realizuje reguły działania aplikacji, a MySQL przechowuje jej dane. Linux zapewnia środowisko, w którym te elementy pracują i się ze sobą dogadują.

>Po otwarciu strony produktu przeglądarka wysyła żądanie do Apache. Serwer uruchamia odpowiedni kod PHP, który odczytuje z MySQL nazwę produktu, jego cenę i dostępność. Następnie PHP przygotowuje dokument HTML, a Apache przesyła go do przeglądarki. Przy składaniu zamówienia kod aplikacji może dodatkowo sprawdzić poprawność danych i zapisać zamówienie w bazie. Nie każde żądanie wymaga jednak wykonania PHP i połączenia z MySQL — np. gotowy obraz Apache może udostępnić bezpośrednio.

Wspomniany podział rozwiązuje kilka podstawowych problemów związanych z tworzeniem aplikacji internetowych. 
- Oddziela dane od kodu i wyglądu strony, dzięki czemu zmiana ceny produktu nie wymaga ręcznej edycji dokumentu HTML. 
- Zapewnia trwałość i wspólny dostęp do informacji, z których może korzystać wielu użytkowników. 
- Przenosi logikę aplikacji na serwer, gdzie można sprawdzać uprawnienia i poprawność operacji niezależnie od interfejsu przeglądarki.


## Przechodzimy do setupu. "L" już mamy, teraz "A"

Zacząć należy - tak jak zwykle - od początku. Komponent "L" z **LAMP** stack już mamy - pracujemy na maszynie wirtualnej. Na szuflandii wszystkie te komponenty są już zainstalowane oraz mamy nad nimi absolutnie zerową kontrolę. Najpierw uruchomimy zwykłą stronę statyczną, dzięki czemu będziemy mogli sprawdzić działanie serwera i podstawową obsługę żądań. 

Pierwszym krokiem będzie aktualizacja listy pakietów:

```bash
sudo apt update
```

To dość oczywisty krok - chcemy pracować na najnowszych wersjach aplikacji, które będziemy instalować.


Następnie musimy zainstalować serwer:

```bash
sudo apt install apache2
```

Apache będzie działać jako usługa systemowa, czyli niejako program uruchomiony w tle - nie odpali nam jednak żadnego okienka ani nie zablokuje terminala. Aby sprawdzić stan usługi:

```bash
systemctl status apache2
```

`systemctl` jest poleceniem, które pozwoli nam na podgląd statusu usług systemowych oraz zarządzanie nimi. 

Może się zdarzyć, że usługa będzie zatrzymana, opisana jako *Inactive* lub *Stopped*. W takim wypadku należy ją uruchomić:

```bash
sudo systemctl start apache2
```

Kiedy mamy już uruchomionego Apache możemy przetestować jego działanie - w tym celu należy odwiedzić w przeglądarce naszej maszyny wirtualnej adres `http://localhost/`

Powinna się naszym oczom ukazać strona powitalna Apache. Nazwa `localhost` oznacza urządzenie, na ktorym działa przeglądarka - nasza strona nie jest jeszcze udostępniona na świat, dostępna jest jedynie z naszej maszyny. 
Prefiks `http://` oznacza wybrany protokół komunikacji sieciowej. Przy takim protokole przeglądarka domyślnie łączy się z portem 80. I to na tym porcie wystawiony jest serwer Apache, który oczekuje na nasze Requesty. 

### Tworzenie własnej witryny

Domyślnie Apache udostępnia pliki z katalogu `/var/www/html`. Sprawdźmy jego zawartość:

```bash
ls -la /var/www/html
```

Powinniśmy tam znaleźć plik `index.html`, który zawiera stronę powitalną Apache. Nazwa ta jest jedną z nazw rozpoznawanych jako strona domyślna katalogu - dzięki temu nie trzeba jej dopisywać do adresu w przeglądarce. 

Przygotujemy teraz nasz własny plik:

```bash
sudo nano /var/www/html/lab.html
```

Uruchomienie tego jako `sudo` jest w tym wypadku konieczne, ponieważ zapisujemy plik w katalogu systemowym

```html
<!doctype html>
<html lang="pl">
<head>
    <meta charset="utf-8">
    <title>Laboratorium LAMP</title>
</head>
<body>
    <h1>Mój pierwszy serwer WWW</h1>
    <p>Ta strona jest udostępniana przez Apache na Ubuntu (albo lUbuntu, zależy).</p>
    <p>A UKOS to najlepszy przedmiot~</p>
</body>
</html>
```

Tę treść umieść w tym nowoutworzonym pliku. Po zapisaniu możemy odwiedzić naszą stronę pod adresem `http://localhost/lab.html`. Gdy zmienimy treść w jednym z akapitów i zapiszemy plik ta zmiana zostanie natychmiast odbita na stronie - wystarczy ją odświeżyć.

## Dodajemy „M” — instalacja i przygotowanie MySQL

Apache potrafi już udostępniać pliki naszej strony - teraz potrzebne nam jest miejsce, w którym będziemy mogli przechowywać wszelkie potrzebne dane, z których korzystać będzie aplikacja. W **LAMP** Stacku taką funkcję pełnić będzie baza danych MySQL. 

Jeden serwer MySQL może obsługiwać wiele baz danych. W każdej z nich możemy tworzyć tabele, których kolumny opisują przechowywane informacje, a wiersze zawierają konkretne wpisy. Przykładowo tabela produktów mogłaby zawierać kolumny z identyfikatorem, nazwą i ceną, a każdy wiersz opisywałby jeden produkt.

Zaczniemy od instalacji serwera MySQL:

```bash
sudo apt install mysql-server
```

Po zakończeniu, podobnie jak w wypadku Apache należy sprawdzić stan usługi i, jeśli nie jest włączona, uruchomić ją. 

```bash
systemctl status mysql
# jeśli potrzebne
sudo systemctl start mysql
```

Aby zarządzać znajdującymi się na serwerze bazami należy się z nim najpierw połączyć:

```bash
sudo mysql
```

W tym miejscu warto rozróżnić dwa programy: serwer *MySQL* przechowuje dane i obsługuje operacje, natomiast **klient** *mysql* pozwala przesyłać do niego polecenia z terminala.

Po połączeniu (w domyślnej konfiguracji hasło inne niż roota nie powinno być potrzebne) widzieć powinniśmy MySQL-owy znak zachęty:

```bash
mysql>
```

Od tego momentu pracujemy wewnątrz terminala mysql, nie basha - nie działać będą tutaj takie polecenia jak `ls`, czy `sudo`. To nie jest przedmiot o bazach danych(to na następnym semestrze), ale kilka podstaw musimy omówić.

Polecenia kończymy średnikiem `;` - jeśli tego nie zrobimy, to klient zwykle wyświetli -> i zaczeka na dalszą część instrukcji. Możesz wtedy dopisać średnik i nacisnąć Enter. Niedokończoną instrukcję można anulować przez wpisanie \c i zatwierdzenie Enterem.

### Tworzenie bazy i zapełnianie jej danymi

Utwórz bazę o nazwie `laboratorium`:

```sql
CREATE DATABASE laboratorium CHARACTER SET utf8mb4;
```

Wyświetl dostępne bazy:

```sql
SHOW DATABASES;
```

Na liście powinna pojawić się nasza baza. Użyjmy jej:

```sql
USE laboratorium
```

Następnie utworzymy tabelę, która będzie przechowywała komunikaty:

```sql
CREATE TABLE komunikaty (
    id INT PRIMARY KEY AUTO_INCREMENT,
    tresc VARCHAR(255) NOT NULL
);
```

Utworzymy tym poleceniem jedną **tabelę**, która będzie przechowywała dane zorganizowane w dwóch **kolumnach**. 

| Kolumna | Znaczenie |
|---|---|
| `id` | Liczbowy identyfikator wpisu. `PRIMARY KEY` zapewnia jego jednoznaczność, a `AUTO_INCREMENT` automatycznie nadaje kolejne wartości. |
| `tresc` | Tekst o długości do 255 znaków. `NOT NULL` oznacza, że kolumna nie może przyjąć wartości `NULL`, oznaczającej brak wartości. |

Sprawdźmy teraz, czy tabela powstała i jaka jest jej zawartość:

```sql
SHOW TABLES;
DESCRIBE komunikaty;
```

`SHOW TABLES` pokazuje tabele w wybranej bazie, natomiast DESCRIBE przedstawia ich kolumny i właściwości. Teraz dodamy kilka komunikatów:

```sql
INSERT INTO komunikaty (tresc)
VALUES ('Pozdrowienia z bazy danych MySQL!');
```

To polecenie doda nam jeden - warto zwrócić uwagę, że tabela ma dwie kolumny, ale dodajemy wartości tylko do jednej - `id` jest automatycznie inkrementowane i samo się uzupełni.


```sql
INSERT INTO komunikaty (tresc)
VALUES  ('Jakiś komunikat'),
        ('Inny komunikat'),
        ('Jest 2:15, nie mam pomysłów na mądrzejsze rzeczy');
```

Odczytajmy teraz zawartość naszej tabeli. Poniższe polecenie pokaże nam wszystkie kolumny i rekordy z tabeli komunikaty:

```sql
SELECT * FROM komunikaty;
```

Możemy też pobrać treść tylko jednego komunikatu:

```sql 
SELECT tresc FROM komunikaty WHERE id = 1;
```

Musimy utworzyć konto dla naszej aplikacji. Do tej pory pracujemy jako administrator, ale aplikacja nie powinna mieć pełnych uprawnień do bazy - jedyne uprawnienia jakie musimy jej nadać to te, które są jej potrzebne:

```sql 
CREATE USER 'labuser'@'localhost'
IDENTIFIED BY 'Lab2026!Baza';
```

Tworzymy użytkownika labuser, który będzie łączył się lokalnie. Podane hasło wykorzystujemy na potrzeby ćwiczenia - będzie potrzebne również w konfiguracji PHP.

**Konto MySQL jest niezależne od konta Linuksa**. Utworzenie labuser nie tworzy użytkownika, którym można zalogować się do Ubuntu, czy na czym wy tam pracujecie.

Nadajmy prawa odczytu:

```sql
GRANT SELECT ON laboratorium.*
TO 'labuser'@'localhost';
```

SELECT pozwala odczytywać dane, a zapis laboratorium.* określa zakres uprawnienia: wszystkie tabele w bazie laboratorium. Nasza pierwsza aplikacja będzie tylko wyświetlała komunikat, więc taki zakres wystarczy.


Warto również sprawdzić, czy nasze poczynania zadziałały, czy może wystąpił gdzieś błąd, który przeoczyliśmy. W tym celu należy zakończyć sesję admina:

```sql
EXIT;
```

... i po powrocie do linuksa od razu zalogować się jako nowy użytkownik:

```bash
mysql -u labuser -p laboratorium
```

Po zalogowaniu należy wybrać bazę, sprawdzić czy zadziała nam `SELECT` i czy na pewno nie możemy dodać nic nowego do bazy. Jeśli tak jest, to osiągnęliśmy sukces, mamy gdzie przechowywać dane naszej aplikacji.



## Segment "P", czyli pehap.

Mamy już serwer WWW oraz bazę danych. Dodamy teraz **PHP**, które wykona kod aplikacji po stronie serwera i umożliwi wyświetlenie komunikatu odczytanego z MySQL.

**1. Instalacja PHP**

W terminalu **L**inuxa wykonaj:

```bash
sudo apt install php libapache2-mod-php php-mysql
sudo systemctl restart apache2
```

Instalujemy środowisko PHP, moduł pozwalający Apache wykonywać skrypty PHP oraz rozszerzenie do komunikacji z MySQL. Restart Apache jest konieczny, aby `libapache2-mod-php` się uruchomiło.

**2. Sprawdzenie wykonywania kodu**

Utwórz plik:

```bash
sudo nano /var/www/html/test.php
```

Wpisz:

```php
<?php
echo '<h1>PHP działa!</h1>';
echo '<p>Wylosowana liczba: ' . random_int(1, 1000000) . '</p>';
```

Zapisz go i otwórz w przeglądarce:

```text
http://localhost/test.php
```

Odśwież stronę kilka razy — jeśli nic nie skaszaniliśmy, to liczba powinna się zmieniać. PHP wykonuje kod podczas obsługi kolejnych żądań.

Następnie wybierz **„Wyświetl źródło strony”**. Zobaczysz wygenerowany HTML i liczbę, ale nie kod PHP. Do przeglądarki trafił wynik wykonania skryptu.

**3. Odczyt komunikatu z MySQL**

Utwórz kolejny plik:

```bash
sudo nano /var/www/html/baza.php
```

Wprowadź poniższy kod. Jeśli ktoś wykazał się wolną wolą i ustawił w kroku **MySQL** inne hasło użytkownika `labuser`, zmienić je należy również tutaj.

```php
<?php
$pdo = new PDO(
    'mysql:host=localhost;dbname=laboratorium;charset=utf8mb4',
    'labuser',
    'Lab2026!Baza',
    [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
);

$wynik = $pdo->query(
    'SELECT tresc FROM komunikaty WHERE id = 1'
);

$komunikat = $wynik->fetchColumn();
?>
<!doctype html>
<html lang="pl">
<head>
    <meta charset="utf-8">
    <title>Laboratorium LAMP</title>
</head>
<body>
    <h1>Komunikat z bazy danych</h1>
    <p><?= htmlspecialchars($komunikat, ENT_QUOTES, 'UTF-8') ?></p>
</body>
</html>
```

Ten wybitny kawałek kodu, któremu nie będziemy poświecali zbyt wiele uwagi tworzy połączenie z bazą przy użyciu **PDO**, wykonuje zapytanie SQL i pobiera treść komunikatu. Następnie umieszcza wynik w dokumencie HTML. Funkcja `htmlspecialchars()` natomiast pozwala wyświetlić pobrany tekst bez traktowania go jako znaczników HTML. 

Otwórz:

```text
http://localhost/baza.php
```

Powinien pojawić się komunikat zapisany jako pierwszy w poprzedniej części ćwiczenia.

**4. Zmiana danych bez edycji strony**

W terminalu zaloguj się jako administrator MySQL:

```bash
sudo mysql
```

Zmień komunikat:

```sql
UPDATE laboratorium.komunikaty
SET tresc = 'Cały LAMP działa — ten tekst pochodzi z MySQL!'
WHERE id = 1;

EXIT;
```

Odśwież stronę `baza.php`. Powinna wyświetlić nową treść, mimo że nie zmienialiśmy pliku PHP ani nie restartowaliśmy Apache.

Właśnie sprawdziliśmy współpracę wszystkich elementów: **Apache odebrał żądanie, PHP odczytało dane z MySQL i przygotowało odpowiedź, a Linux zapewnił środowisko działania tych programów.**

Jeżeli strona zgłasza błąd, sprawdź stan usług i ostatnie wpisy w logu:

```bash
systemctl is-active apache2 mysql
sudo tail -n 30 /var/log/apache2/error.log
```

Porównaj też nazwę bazy, użytkownika i hasło w skrypcie z wartościami użytymi podczas konfiguracji MySQL.

TO WSZYSTKO!

