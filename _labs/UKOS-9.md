---
layout: lab
course: UKOS
type: stacjonarne
lab_nr: 9
subject: WordPress na własnym serwerze
description: Stawiamy WordPressa i przygotowujemy stronę dnia otwartego
---

## Mamy LAMP-a. Postawmy na nim WordPressa

Na [poprzednich zajęciach](https://mhyla.com/ukos-8/) wrzuciliśmy do katalogu Apache plik `lab.html`. Gdyby jakieś hipotetyczne koło naukowe opublikowało w ten sposób program dnia otwartego, każda zmiana sali (a na tej uczelni czasem takie zmiany dzieją się magicznie bez powodu) oznaczałaby, że ktoś musi wejść na serwer i poprawić HTML. Dzisiaj zrobimy to tak, żeby organizator mógł sam zalogować się przez przeglądarkę, poprawić program albo dorzucić zdjęcie.

Wykorzystamy do tego **WordPressa**. To CMS (*Content Management System*), czyli system zarządzania treścią. Zainstalujemy go na serwerze, a potem przygotujemy stronę wydarzenia. Pracujemy na tej samej wirtualce z działającym LAMP-em. 

### Osobna baza i użytkownik dla WordPressa

W poprzednim labie użytkownik `labuser` mógł odczytywać komunikaty z bazy `laboratorium`. WordPress musi też tworzyć tabele i zapisywać w nich wpisy. Przygotujmy dla niego własną bazę i konto.

W terminalu uruchom MySQL.

```bash
sudo mysql
```

Poniższe polecenia wpisz już w MySQL. Zamiast `TWOJE_HASLO` podaj własne hasło, zostawiając apostrofy. Za chwilę wpiszesz to samo hasło w przeglądarce.

```sql
CREATE DATABASE wordpress;
CREATE USER 'wpuser'@'localhost' IDENTIFIED BY 'TWOJE_HASLO';
GRANT ALL ON wordpress.* TO 'wpuser'@'localhost';
EXIT;
```

Zwróć uwagę na `wordpress.*`. Daliśmy aplikacji uprawnienia do wszystkich tabel w jej własnej bazie. Tabele utworzy już sam instalator.

### Skąd Apache weźmie pliki?

Pamiętasz, gdzie leży `lab.html`? Obok niego pojawi się teraz katalog `wordpress`. W terminalu Lubuntu pobierz polską wersję WordPressa i rozpakuj ją w katalogu Apache.

```bash
cd
wget https://pl.wordpress.org/latest-pl_PL.zip
sudo unzip latest-pl_PL.zip -d /var/www/html
```

Samo `cd` przenosi nas do katalogu domowego. Opcja `-d` wskazuje, gdzie rozpakować pliki. Jeśli system zgłosi, że nie zna polecenia `unzip`, doinstaluj je przez `sudo apt install unzip` i powtórz ostatnie polecenie.

Jeszcze jedna rzecz. Instalator musi zapisać konfigurację w katalogu WordPressa, a później będziemy przesyłać zdjęcia przez przeglądarkę. Na naszej wirtualce Apache działa na koncie `www-data`. Ustawmy to konto jako właściciela obu potrzebnych katalogów.

```bash
cd /var/www/html/wordpress
sudo chown www-data . wp-content
```

Kropka oznacza bieżący katalog, czyli `wordpress`. W nim instalator zapisze konfigurację, a w `wp-content` WordPress utworzy miejsce na nasze zdjęcia.

### Pierwsze uruchomienie

Otwórz `http://localhost/wordpress/` i przejdź do formularza połączenia z bazą. Większość odpowiedzi już znasz.

| Pole w instalatorze | Co wpisujemy |
| --- | --- |
| Nazwa bazy danych | `wordpress` |
| Nazwa użytkownika | `wpuser` |
| Hasło | Twoje hasło z polecenia `CREATE USER` |
| Adres serwera bazy danych | Zostaw `localhost` |
| Prefiks tabel | Zostaw `wp_` |

Zatwierdź dane i kliknij **Uruchom instalację**. Na następnym ekranie podaj tytuł witryny `Dzień otwarty koła naukowego`, wymyśl login administratora i zapisz jego hasło. Jako adres e-mail na potrzeby ćwiczenia możesz podać `organizator@example.org`. Dokończ instalację i zaloguj się do kokpitu.

Po co nam dwa konta? Konta `wpuser` używa **WordPress**, kiedy łączy się z MySQL. Konta administratora używasz **ty**, kiedy logujesz się do panelu pod adresem `http://localhost/wordpress/wp-admin/`.

## Robimy stronę dnia otwartego

W programie wydarzenia przydadzą nam się dwie rzeczy. **Strona** będzie dobrym miejscem na program i dane kontaktowe. **Wpis** wykorzystamy na aktualność, na przykład komunikat o zmianie sali.

1. W **Ustawienia → Ogólne** wybierz strefę czasową **Warszawa**. W **Ustawienia → Bezpośrednie odnośniki** wybierz **Prosty** i zapisz zmiany. Takie odnośniki zadziałają na naszym Apache bez dodatkowej konfiguracji.
2. Wejdź w **Strony → Dodaj nową**. Nadaj stronie tytuł `Dzień otwarty`, podaj termin oraz miejsce wydarzenia, a program zapisz jako listę dwóch punktów. Kliknij **Opublikuj** i potwierdź. W ten sam sposób dodaj stronę `Kontakt` z informacją, gdzie uczestnik ma się zgłosić.
3. W **Ustawienia → Czytanie** wybierz **statyczną stronę** i jako stronę główną wskaż `Dzień otwarty`. Zapisz zmiany. Otwórz `http://localhost/wordpress/` w drugiej karcie. Czy pod tym adresem widać już twój program?
4. W **Wpisy → Dodaj nowy** utwórz aktualność `Zmiana sali`. Podaj nowy numer sali. Przyciskiem **+** dodaj blok **Obraz**, wybierz **Prześlij** i wskaż niewielki plik JPG lub PNG z wirtualki. Może to być zrzut ekranu z programem wydarzenia. Opublikuj wpis.
5. Otwórz opublikowany wpis i skopiuj jego adres. Wróć do edycji strony `Dzień otwarty`, dopisz „Sprawdź zmianę sali”, zaznacz ten tekst i wciśnij `Ctrl+K`. Wklej adres, zatwierdź klawiszem Enter i zapisz stronę. Teraz otwórz stronę główną w oknie prywatnym. Czy jako uczestnik wydarzenia możesz przejść od programu do komunikatu i zobaczyć zdjęcie?

### A gdzie się to wszystko zapisało?

W poprzednim labie cała treść strony mieściła się w jednym pliku HTML. A gdzie szukać naszego zdjęcia? W terminalu wyświetl zawartość katalogu przesłanych plików, razem z podkatalogami.

```bash
ls -R /var/www/html/wordpress/wp-content/uploads
```

Odszukaj nazwę swojego obrazu. Teraz poszukajmy tytułu wpisu. Zaloguj się do bazy kontem WordPressa.

```bash
mysql -u wpuser -p wordpress
```

W MySQL wykonaj kolejno trzy polecenia.

```sql
SHOW TABLES;
SELECT post_title, post_type FROM wp_posts WHERE post_status = 'publish';
EXIT;
```

Które z twoich tytułów mają typ `page`, a który ma typ `post`? Gdybyśmy teraz skopiowali na inną maszynę sam katalog `/var/www/html/wordpress`, zabralibyśmy ze sobą zdjęcie. Co jeszcze trzeba przenieść, żeby na nowej maszynie dało się przeczytać komunikat o zmianie sali?

### Jeszcze pięć minut? Oddajemy głos autorowi

W **Użytkownicy → Dodaj nowego** utwórz konto `reporter` z rolą **Autor**. Podaj inny adres e-mail niż przy administratorze, np. `reporter@example.org`, i zapisz hasło. W oknie prywatnym wejdź na `http://localhost/wordpress/wp-admin/`, zaloguj się jako reporter i opublikuj wpis `Fotorelacja z wydarzenia`.

Porównaj menu reportera z menu administratora. Czy autor może dodawać własne wpisy? Czy może zmienić stronę główną w ustawieniach? I czy do dodania reportera musieliśmy jeszcze raz wykonać `CREATE USER` w MySQL?
