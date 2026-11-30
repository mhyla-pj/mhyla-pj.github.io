---
layout: lab
course: UKOS
type: stacjonarne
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


### Przechodzimy do setupu. "L" już mamy, teraz "A"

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



