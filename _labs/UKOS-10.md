---
layout: lab
course: UKOS
type: stacjonarne
lab_nr: 10
subject: Użytkownicy, grupy i serwer FTP
description: Prawy do lewego
---

## Jak skopiować plik na jakiś inny komputer?

Chciałbym, żeby osoba siedząca obok mogła mi wrzucić na dysk jakiś plik. Alternatywnie, chciałbym umieścić jakiś plik na swoim serwerze. Chciałbym też decydować, do których katalogów będzie mógł wejść z zewnątrz jakiś użytkownik i w których będzie mógł coś zapisać. A najlepiej, żeby nikt nikomu nie musiał podawać żadnych (albo zbyt wielu) haseł. Da się?

Zrealizujemy to przy pomocy **FTP** (*File Transfer Protocol*), czyli protokołu służącego do przesyłania plików. Serwerem będzie u nas `vsftpd`, a jako klienta użyjemy **Midnight Commandera** (MC). MC jest przyjemny, bo tak naprawdę, żeby przerzucić plik z jednego komputera na drugi, wystarczy wcisnąć **F5**. Najwięcej roboty będziemy mieli z doprowadzeniem do sytuacji, w której wystarczy wcisnąć F5.

**Dobierzcie się w pary.** Każde z was stawiać dzisiaj będzie serwer na swojej wirtualce i łączy się z serwerem drugiej osoby.

## Setup wstępny

Uruchomcie Ubuntu w VirtualBoxie. Póki mamy dostęp do Internetu, zainstalujmy sobie oba programy.

```bash
sudo apt update
sudo apt install vsftpd mc
sudo systemctl disable --now vsftpd
ip -br -4 addr
```

Właśnie wyłączyliśmy serwer, który przed chwilą zainstalowaliśmy. Pakiet przy instalacji potrafi go od razu uruchomić, a my chcemy najpierw ustalić, komu pozwolimy się logować. Włączymy go sobie ręcznie.

Porównajcie ostatni wynik. Ile osób w tej sali ma adres `10.0.2.15`? Przy domyślnych ustawieniach VirtualBoxa może się okazać, że wszyscy. Każda wirtualka ma swój własny NAT. Spróbujcie teraz wytłumaczyć komputerowi, że chodzi wam o to `10.0.2.15` dwa krzesła dalej.

Zapiszcie nazwę karty, przy której jest ten adres, np. `eth0`. **Wyłączcie Ubuntu** z menu systemu. **Nie zapisujemy stanu maszyny!**

### Dokładamy drugą kartę sieciową

W VirtualBoxie wybieramy naszą maszynę, następnie **Ustawienia → Sieć**. Kartę 1 zostawiamy w spokoju. W zakładce **Karta 2** zaznaczamy **Włącz kartę sieciową** i sprawdzamy, czy zaznaczone jest też **Virtual Cable Conected**. Jeśli widać tylko część opcji należy przełączyć widok ustawień na zaawansowany.

Od tego momentu musimy trzymać kciuki, że trafiłem z konfiguracją sieciową na uczelni.

### Dwa komputery w wydzielonej sieci z automatycznym przydzielaniem adresów

W polu **Podłączona do** wybieramy **Mostkowana karta sieciowa** (*Bridged Adapter*). Z listy poniżej wybierzcie fizyczną kartę podłączoną do sieci wskazanej przez prowadzącego. Po uruchomieniu Lubuntu sprawdźcie, jakie adresy dostały obie maszyny.

```bash
ip -br -4 addr
```

Interesuje nas adres przy **nowej** karcie, np. `enp0s8`. Jeżeli go nie ma albo zaczyna się od `169.254.` - dajcie znać. 

### Który adres jest czyj?

Wyświetlcie adresy obu kart na swojej wirtualce.

```bash
ip -br -4 addr
```

Zapiszcie sobie **mój adres IP** i **adres IP drugiej osoby**. Bierzemy adresy z drugiej karty, bez ukośnika i tego, co po nim. Na przykład tak wyglądałaby moja ściąga, gdybym pracował na maszynie A.

| Do czego użyję adresu? | Przykładowy adres |
| --- | --- |
| Mój serwer ma na tym adresie czekać na połączenia | `192.168.77.11` |
| Pod ten adres będę wysyłał pliki | `192.168.77.12` |

Druga osoba musi zamienić te adresy miejscami. Przy mostkowaniu możecie mieć zupełnie inne numery. Podstawiajcie swoje w dalszej części instrukcji.

Sprawdźmy, czy odezwie się **druga maszyna**.

```bash
ping -c 3 192.168.77.12
```

Poproście drugą osobę, żeby sprawdziła to samo w drugą stronę. Jeśli obie maszyny odpowiadają, jedziemy dalej. Jeśli nie, porównajcie adresy i ustawienia kart z prowadzącym. Instalowanie jeszcze raz serwera FTP nic tu nie pomoże.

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

W `/srv/ukos` utworzymy trzy katalogi. Każdy z użytkowników dostanie swój prywatny katalog, a do trzeciego, o bardzo wyszukanej nazwie `wspolne`, wpuścimy obu.

```bash
sudo mkdir -p /srv/ukos
cd /srv/ukos
sudo chown root:root /srv/ukos
sudo chmod 755 /srv/ukos
sudo mkdir lab1 lab2 wspolne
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
sudo -u lab1 touch lab1/proba.txt
sudo -u lab2 ls lab1
whoami
```

Przy trzecim poleceniu powinniśmy dostać odmowę dostępu. **Nie poprawiajcie tego.** Przy czwartym powinniście już widzieć swój zwykły login.

### Wspólne, czyli czyje?

```bash
sudo addgroup wymiana
sudo usermod -aG wymiana lab2
sudo chgrp wymiana wspolne
sudo chmod 2770 wspolne
ls -ld wspolne
```

Założyliśmy grupę `wymiana`, dopisaliśmy do niej użytkownika `lab2` i przypisaliśmy tej grupie katalog. W `-aG` literka `a` jest dość istotna. Chcemy dopisać grupę do tych, które użytkownik już ma. Bez niej moglibyśmy mu przy okazji zabrać pozostałe grupy dodatkowe.

Z końcówki `770` wynika, że w katalogu mogą pracować właściciel i grupa. Dwójka z przodu ustawia na katalogu tzw. **setgid**. Dzięki temu nowe pliki będą dostawały grupę katalogu. Za chwilę zobaczymy, po co nam to było.

```bash
sudo -u lab2 touch wspolne/od_lab2.txt
sudo -u lab1 touch wspolne/od_lab1.txt
```

Jednemu wyszło, drugiemu nie. Zanim przeczytacie dalej, spróbujcie ustalić dlaczego.

```bash
id lab2
id lab1
```

Do grupy `wymiana` dopisaliśmy na razie tylko użytkownika `lab2`. Dopiszmy do niej również `lab1` i powtórzmy dokładnie to samo polecenie, przy którym przed chwilą dostaliśmy odmowę.

```bash
sudo usermod -aG wymiana lab1
sudo -u lab1 touch wspolne/od_lab1.txt
sudo ls -l wspolne
```

Porównajcie właścicieli i grupy obu plików. Czy musieliśmy jeszcze raz wykonać `chmod`? A swoją drogą, dlaczego do ostatniego `ls` mogło nam być potrzebne `sudo`, skoro to my ten katalog utworzyliśmy?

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

W nano zapisujemy przez **Ctrl+O**, potwierdzamy nazwę pliku Enterem i wychodzimy przez **Ctrl+X**.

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
sudo ss -ltnp | grep vsftpd
```

Chcemy zobaczyć `active`, a niżej **swój adres z końcówką `:21`**. Jeżeli nie widzicie jednego lub drugiego, sprawdźcie adres w drugiej linijce konfiguracji i zajrzyjcie do dziennika.

```bash
sudo journalctl -u vsftpd -n 15 --no-pager
```

Po poprawkach powtórzcie `restart` i oba sprawdzenia. Zaczekajcie, aż druga osoba też będzie miała działający serwer.

## Lewy i Prawy

Utwórzcie u siebie plik `test.txt`. Nazwa ma być u wszystkich taka sama, za to do środka wpiszcie coś swojego. Jeżeli wszyscy przepiszecie moje `A-47`, to za chwilę bardzo trudno będzie nam ustalić, czy cokolwiek się przekopiowało.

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
sudo -u lab2 cp /srv/ukos/wspolne/test.txt /srv/ukos/wspolne/kopia.txt
sudo ls -l /srv/ukos/wspolne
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

## To teraz sami

Przygotujcie na swoim serwerze katalog, z którego obaj użytkownicy będą mogli pobierać pliki. Żaden z nich nie powinien móc dodać tam nowego pliku, zmienić zawartości istniejącego ani go skasować.

1. W `/srv/ukos` utwórzcie katalog `do_pobrania`. Skopiujcie do niego otrzymany plik `wspolne/test.txt`, nadając kopii nazwę `dane.txt`.
2. Właścicielem katalogu i kopii ma być `root`, a grupą `wymiana`. Pozostali użytkownicy nie mają do nich dostępu. Zastanówcie się osobno nad prawami do katalogu i do pliku.
3. Poproście drugą osobę, żeby przez FTP pobrała `do_pobrania/dane.txt` i spróbowała wysłać do tego samego katalogu swój `test.txt`. Sprawdźcie oba konta. Przy zmianie użytkownika wyjdźcie z MC i uruchomcie go ponownie. Pobrany plik możecie za drugim razem zapisać pod inną nazwą.
4. Pokażcie prowadzącemu pobrany plik, nieudaną próbę wysłania pliku i uprawnienia po stronie serwera. Jak sprawdzicie właściciela samego katalogu, a nie tego, co się w nim znajduje?

Podpowiedź dla tych, którym wyszła połowa zadania. Które uprawnienie pozwala zmienić **treść** pliku, a które pozwala usunąć jego **nazwę z katalogu**?

## Zanim sobie pójdziecie

Obie osoby wychodzą z MC. Po sprawdzeniu zadania wyłączcie serwer i zablokujcie oba ćwiczeniowe hasła. Konta, grupa i katalogi mogą zostać na maszynie.

```bash
sudo systemctl stop vsftpd
sudo passwd -l lab1
sudo passwd -l lab2
systemctl is-active vsftpd
```

Tym razem chcemy zobaczyć `inactive`. Wyłączcie Lubuntu. W ustawieniach VirtualBoxa wyłączcie **kartę 2**. Na tym koniec.
