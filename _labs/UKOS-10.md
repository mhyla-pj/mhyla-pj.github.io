---
layout: lab
course: UKOS
type: stacjonarne
lab_nr: 10
subject: Użytkownicy, grupy i serwer FTP
description: Prawy do lewego
---
Cały lab napisany jest do pracy na uczelnianej infrastrukturze

## Jak skopiować plik na jakiś inny komputer?

Czasem może się zdarzyć, że potrzebujemy uzyskać dostęp do plików znajdujących się na innym komputerze - dla przykładu, serwerze, na którym hostowana jest nasza strona. Czasem może się zdarzyć sytuacja, w ktorej w domu zorientujemy się że wyjątkowo cenny projekt na zajęcia grzecznie leży sobie na uczelnianym dysku Z:, a my akurat niefortunnie, nie jesteśmy na uczelni. 

Dostęp do takich plików możemy uzyskać przy pomocy **FTP** (*File Transfer Protocol*), czyli protokołu służącego do przesyłania plików. Serwerem będzie u nas `vsftpd`, a jako klienta użyjemy, dla ułatwienia, **Midnight Commandera** (MC). MC jest przyjemny, bo tak naprawdę, żeby przerzucić plik z jednego komputera na drugi, wystarczy wcisnąć **F5**. Najwięcej roboty będziemy mieli z doprowadzeniem do sytuacji, w której wystarczy wcisnąć F5.

## Setup wstępny

Zacząć musimy od konfiguracji port-forwardingu. Naszym celem jest bowiem udostępnianie stawianego przez nas serwera FTP "na zewnątrz" -  tak abyście wy mogli podłączyć się z FTP prowadzącego, a on z waszym. Pierwszym krokiem będzie jednak skonfigurowanie przekierowania portów na testowym przykładzie. Stawiana przez nas na poprzednich zajęciach aplikacja hostowana jest lokalnie, na porcie 80. 

W Virtualbox, w ustawieniach maszyny w zakładce "Sieć" należy wybrać "Przekierowania portów" - to skieruje nas do menu, w którym należy wprowadzić odpowiednie przekierowania. 

| Pole | Wartość |
|---|---|
| Nazwa | Apache |
| Protokół | TCP |
| IP gospodarza | x.x.x.x |
| Port gospodarza | 8080 |
| IP gościa | pozostaw puste |
| Port gościa | 80 |

Zwrócić należy uwagę, że pole IP gospodarza u każdego będzie inne. Adres swojego komputera znaleźć można wykonując w `cmd` Windowsa polecenie `ipconfig`

Uruchamiamy swojego linuxa w VirtualBoxie. 

```bash
sudo apt update
sudo apt install vsftpd mc
```

## Jako kto jestem zalogowany?

Otwórzcie terminal w Lubuntu i wykonajcie dwa polecenia.

```bash
whoami
id
```

Pierwsze wyświetli wasz login. Drugie pokaże jeszcze m.in. numer użytkownika (`uid`), numer jego grupy podstawowej (`gid`) i listę grup, do których należy. Zobaczcie, czy na tej liście macie `sudo`.

Za chwilę będziemy chcieli sprawdzić, czy dwóch użytkowników może wejść do tego samego katalogu. Zacznijmy od sprawdzenia, czy ktoś już na tej maszynie założył konta o nazwach `lab1` i `lab2`.

```bash
id lab1
id lab2
```

Jeżeli w obu przypadkach dostaliście informację, że nie ma takiego użytkownika, to świetnie. Zaraz będzie. Jeżeli któreś konto już istnieje, zgłoście to prowadzącemu przed dalszą pracą.

> Zwykły FTP przesyła login, hasło i zawartość pliku jawnym tekstem. Dlatego pracujemy wyłącznie w sieci ćwiczeniowej. Wymyślcie dwa różne hasła tylko na te zajęcia. Hasła do swoich prywatnych i uczelnianych kont zostawcie w spokoju.

```bash
sudo adduser lab1
sudo adduser lab2
```

Hasło wpisujemy dwukrotnie. Podczas wpisywania hasła terminal może nie wyświetlać nawet gwiazdek. Pytania o dane osobowe możecie przeklikać Enterem i potwierdzić na końcu. Zapamiętajcie, które hasło jest czyje.

```bash
ls /home
grep '^lab1:' /etc/passwd
id lab1
```

Który fragment wiersza w `/etc/passwd` odpowiada numerowi `uid` z wyniku `id lab1`? A gdzie widać katalog domowy tego użytkownika?

## Trochę prywatności

W `/srv/ukos` utworzymy trzy katalogi. Każdy z użytkowników dostanie swój prywatny katalog, a do trzeciego, o bardzo wyszukanej nazwie `common`, wpuścimy obu.

```bash
sudo mkdir -p /srv/ukos
cd /srv/ukos
sudo chown root:root /srv/ukos
sudo chmod 755 /srv/ukos
sudo mkdir lab1 lab2 common
ls -l
```

Czy właścicielem katalogu `lab1` jest użytkownik `lab1`? No właśnie. Równie dobrze moglibyśmy ten katalog nazwać `jajco`.

```bash
sudo chown lab1 lab1
sudo chown lab2 lab2
sudo chmod 700 lab1 lab2
ls -l
```

Pierwsze `lab1` w poleceniu `chown` to nazwa użytkownika, drugie to nazwa katalogu. Z kolei `700` daje właścicielowi pełne prawa, a grupie i pozostałym użytkownikom nie daje żadnych.

Sprawdźmy, czy to w ogóle działa. Opcja `-u` pozwala nam wykonać jedno polecenie jako wskazany użytkownik. Nie trzeba się za każdym razem wylogowywać z Lubuntu.

```bash
sudo -u lab1 whoami
sudo -u lab1 touch lab1/test.txt
sudo -u lab2 ls lab1
whoami
```

Przy trzecim poleceniu powinniśmy dostać odmowę dostępu. **Nie poprawiajcie tego.** Przy czwartym powinniście już widzieć swój zwykły login.

### Wspólne, czyli czyje?

```bash
sudo addgroup exchange
sudo usermod -aG exchange lab2
sudo chgrp exchange common
sudo chmod 2770 common
ls -ld wspolne
```

Założyliśmy grupę `exchange`, dopisaliśmy do niej użytkownika `lab2` i przypisaliśmy tej grupie katalog. W `-aG` literka `a` jest dość istotna. Chcemy dopisać grupę do tych, które użytkownik już ma. Bez niej moglibyśmy mu przy okazji zabrać pozostałe grupy dodatkowe.

Z końcówki `770` wynika, że w katalogu mogą pracować właściciel i grupa. Ta dwójka z przodu ustawia na katalogu tzw. **setgid**. Dzięki temu nowe pliki będą dostawały grupę katalogu. Za chwilę zobaczymy, po co nam to było.

```bash
sudo -u lab2 touch common/od_lab2.txt
sudo -u lab1 touch common/od_lab1.txt
```

Jednemu wyszło, drugiemu nie. Czemu?

```bash
id lab2
id lab1
```

Do grupy `exchange` dopisaliśmy na razie tylko użytkownika `lab2`. Dopiszmy do niej również `lab1` i powtórzmy dokładnie to samo polecenie, przy którym przed chwilą dostaliśmy odmowę.

```bash
sudo usermod -aG exchange lab1
sudo -u lab1 touch common/od_lab1.txt
sudo ls -l common
```

Porównajmy właścicieli i grupy obu plików. Czy musieliśmy jeszcze raz wykonać `chmod`? Czemu?

## No dobrze, a gdzie ten FTP?

Na chwilę wróćmy do katalogu domowego. Konfiguracja serwera będzie w `/etc`. Najpierw przygotujmy listę użytkowników, których wpuścimy na nasz serwer.

```bash
cd
sudo nano /etc/vsftpd.ukos
```

W pliku wpisujemy całe dwie linijki. Bez haseł.

```text
lab1
lab2
```

Oryginalny plik konfiguracyjny ma sporo komentarzy. Zostawimy go sobie do poczytania na długie zimowe wieczory. Zmienimy mu nazwę i utworzymy własny. **Pierwsze polecenie wykonujemy tylko przy pierwszej konfiguracji.**

```bash
sudo mv -n /etc/vsftpd.conf /etc/vsftpd.conf.oryginal
sudo nano /etc/vsftpd.conf
```

W drugiej linijce podajcie **własny adres z drugiej karty**. Nie wpisujcie tam `/24`. W tym pliku nie robimy spacji po obu stronach znaku `=`.

```ini
listen=YES
listen_address=192.168.77.11
anonymous_enable=NO
local_enable=YES
write_enable=YES
local_umask=007
chroot_local_user=YES
local_root=/srv/ukos
userlist_enable=YES
userlist_deny=NO
userlist_file=/etc/vsftpd.ukos
pam_service_name=vsftpd
secure_chroot_dir=/var/run/vsftpd/empty
pasv_min_port=40000
pasv_max_port=40009
xferlog_enable=YES
```

Co my tu właściwie ustawiliśmy?

- `listen_address` wskazuje adres, na którym serwer ma czekać na połączenia. Domyślny port FTP to **21**.
- Logowanie anonimowe wyłączyliśmy. Hasła lokalnych użytkowników sprawdzi system. Zwróćcie uwagę na `userlist_deny=NO`. W tej konfiguracji plik z dwiema linijkami zawiera listę osób, które **wpuszczamy**. To, że ktoś ma konto w Linuksie, jeszcze nie wystarczy.
- `write_enable` pozwala serwerowi przyjmować pliki. To, gdzie konkretnie uda się je zapisać, nadal zależy od uprawnień w Linuksie. `local_umask=007` przy tworzeniu pliku odbiera prawa pozostałym użytkownikom.
- Dzięki `local_root` i `chroot_local_user` po zalogowaniu przez FTP zobaczymy nasz `/srv/ukos` jako `/`. Wyżej już nie wejdziemy. Sam `/srv/ukos` należy do roota. Gdyby użytkownik `lab1` mógł zapisywać pliki bezpośrednio w tym katalogu, nasz serwer odmówiłby mu logowania. Pisać będziemy dopiero w podkatalogach.
- FTP ma tę ciekawą właściwość, że jednym połączeniem umawiamy się, co chcemy przesłać, a drugim to przesyłamy. W trybie pasywnym na to drugie połączenie zostawiliśmy serwerowi porty od `40000` do `40009`. Nawet lista plików w katalogu wymaga przesłania danych.

Zapisujemy plik i uruchamiamy serwer.

```bash
sudo systemctl restart vsftpd
systemctl is-active vsftpd
sudo ss -tlpn | grep vsftpd
```

Chcemy zobaczyć `active`, a niżej **swój adres z końcówką `:21`**. Jeżeli nie widzicie jednego lub drugiego, to na 98% gdzieś wcześniej nastąpiła literówka. W razie czego, log:

```bash
sudo journalctl -u vsftpd
```

Po poprawkach powtórzcie `restart` i oba sprawdzenia. Zaczekajcie, aż druga osoba też będzie miała działający serwer.

## Łączenie z FTP

Utwórzcie u siebie plik `test.txt`. Nazwa ma być u wszystkich taka sama, za to do środka wpiszcie coś swojego. Jeżeli wszyscy przepiszecie treść od prowadzącego, to za chwilę bardzo trudno będzie nam ustalić, czy cokolwiek się przekopiowało.

```bash
mkdir -p ~/ukos10
cd ~/ukos10
echo "A-47" > test.txt
chmod 660 test.txt
mc
```

MC potrafi przy kopiowaniu zachować uprawnienia pliku źródłowego. Ustawiliśmy je tak, żeby po drugiej stronie plik mogli przeczytać właściciel i grupa. Samo `mc` uruchamiamy ze swojego zwykłego konta.

**Teraz wymieńcie się adresami serwerów i hasłami do konta `lab1`.** 

1. W lewym oknie znajdźcie `test.txt`. Klawiszem **Tab** przejdźcie do prawego okna.
2. Wpiszcie na dole w MC poniższe polecenie z adresem **drugiej osoby**. Tak, łącznie z `cd`. Nie wychodźcie do Basha.

   ```text
   cd ftp://lab1@192.168.77.12/
   ```

3. Dopiero gdy MC zapyta o hasło, podajcie hasło do konta `lab1` na drugiej maszynie. Powinny pojawić się katalogi `lab1`, `lab2` i `wspolne`.
4. Wejdźcie do `lab1`. Powinien tam leżeć `proba.txt`. Wróćcie przez `..` i spróbujcie wejść do `lab2`. Widać go na liście, a wejść się nie da. I bardzo dobrze.
5. Wejdźcie w prawym oknie do `wspolne`. Wróćcie **Tabem** do lewego okna, podświetlcie `test.txt` i wciśnijcie **F5**. Sprawdźcie, czy na końcu ścieżki docelowej jest `/wspolne/`, i zatwierdźcie kopiowanie.

Nie zamykajcie jeszcze MC. Na **swojej** wirtualce otwórzcie drugi terminal. Kiedy druga osoba powie, że już wysłała plik, porównajcie zawartość obu plików i zajrzyjcie do logu serwera.

```bash
cat ~/ukos10/test.txt
sudo -u lab2 cat /srv/ukos/wspolne/test.txt
sudo ls -l /srv/ukos/wspolne/test.txt
sudo tail -n 10 /var/log/vsftpd.log
```

Macie teraz na swojej maszynie dwa pliki o nazwie `test.txt`. **Który z nich właśnie wysłaliście, a który do was przyszedł?** Odczytajcie drugiej osobie zawartość tego drugiego. Zgadza się?

Odszukajcie w logu `OK UPLOAD`. Porównajcie adres nadawcy z adresem drugiej wirtualki. Zwróćcie też uwagę na właściciela pliku. Dlaczego jest nim `lab1`, skoro druga osoba utworzyła ten plik na swoim zwykłym koncie?

### A w drugą stronę?

W drugim terminalu, na własnej maszynie, zróbcie kopię **otrzymanego** pliku. Tym razem wykonajcie tę operację jako `lab2`.

```bash
sudo -u lab2 cp /srv/ukos/common/test.txt /srv/ukos/common/kopia.txt
sudo ls -l /srv/ukos/common
```

Kto jest właścicielem oryginału, a kto kopii? Porównajcie też grupy obu plików. Zaczekajcie, aż druga osoba zrobi u siebie to samo.

Wróćcie do pierwszego terminala i wyjdźcie z MC przez **F10**, żeby zamknąć poprzednie połączenie. Uruchomcie MC jeszcze raz.

```bash
cd ~/ukos10
mc
```

Wymieńcie się hasłami do konta `lab2`. W prawym oknie połączcie się ponownie z **drugą maszyną**. Pamiętajcie o podstawieniu jej adresu IP.

```text
cd ftp://lab2@192.168.77.12/
```

Wejdźcie do `lab2`, wróćcie poziom wyżej i spróbujcie wejść do `lab1`. Co się zmieniło? Przejdźcie do `wspolne`, podświetlcie po prawej `kopia.txt` i wciśnijcie **F5**. Tym razem kopiujemy z prawej na lewą. Wyjdźcie z MC.

```bash
cd ~/ukos10
cat test.txt
cat kopia.txt
diff -s test.txt kopia.txt
```

Wysłaliśmy plik na drugi komputer, ktoś go tam skopiował, a my pobraliśmy kopię na swój. Oba pliki powinny mieć teraz identyczną zawartość. `diff` pokaże nam ewentualne różnice, a dzięki opcji `-s` odezwie się również wtedy, kiedy żadnych różnic nie znajdzie.
