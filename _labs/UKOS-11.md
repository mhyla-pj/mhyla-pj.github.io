---
layout: lab
course: UKOS
type: stacjonarne
lab_nr: 11
subject: Samba i montowanie systemów plików
description: To w której sali mamy te zajęcia?
---

Na poprzednich zajęciach narobiliśmy się całkiem sporo, żeby w końcu móc przesłać pliki ze swojego komutera na serwer. Da się jednak odrobinę prościej. Powiedzmy, że pobrałem sobie z serwera plik. Poprawiłem w nim literówkę, zapisałem, zamknąłem edytor i tyle. **Czy moje zmiany zostały zapisane na serwerze?**

A gdybym tak mógł odpalić `nano`, otworzyć plik na serwerze i po prostu go tam wyedytować i zapisać? Oraz, skąd `nano` ma wiedzieć, jak się połączyć z serwerem?

Dzisiaj serwerem i klientem będzie **ta sama wirtualka z Lubuntu**. Ustawienia VirtualBoxa zostawiamy w spokoju. Otwórzcie terminal na swoim zwykłym koncie i sprawdźcie, co nam zostało z poprzednich zajęć.

```bash
whoami
id lab1
id lab2
ls -ld /srv/ukos/exchange
```

## Gdzie jest dysk C?

Jak podłączę do komputera z Windowsem pendrive'a, to mogę dostać np. dysk `E:`. Jak podłączę do niego jeszcze jeden, to pewnie dostanę `F:`. A gdzie w Linuksie kończy się jeden dysk i zaczyna drugi?

```bash
lsblk -o NAME,SIZE,TYPE,FSTYPE,MOUNTPOINT
df -h /
findmnt -T /
```

W wyniku pierwszego polecenia znaleźć możemy dysk (`disk`), a pod nim jego partycje (`part`). U nas dysk jest wirtualny. Możemy go podzielić na kilka części, czyli partycji, i na każdej z nich założyć inny system plików. Przy której pozycji w ostatniej kolumnie jest `/`? Jakiego typu jest tam system plików?

`df` pokazuje nam - między innymi - ile miejsca mamy jeszcze do dyspozycji. Opcja `-h` oszczędza nam liczenia zer. Z kolei `findmnt -T` przyjmuje ścieżkę i pozwala sprawdzić, z którego systemu plików w tym miejscu korzystamy. Zaraz będziemy mu trzy razy podawać dokładnie tę samą ścieżkę.

### W której sali mamy UKOS?

Utwórzcie w `/mnt` katalog i umieśćcie w nim plik z numerem sali. Poniższe polecenia wykonujemy z katalogu domowego.

```bash
cd
sudo mkdir /mnt/ukos
echo 101 | sudo tee /mnt/ukos/sala.txt
cat /mnt/ukos/sala.txt
findmnt -T /mnt/ukos
```

Program `tee` wypisuje na ekran to, co dostał na wejściu, i przy okazji zapisuje to do pliku. Zwróćcie uwagę, po której stronie potoku znajduje się `sudo`. Który z tych dwóch programów musi mieć prawo do utworzenia pliku w katalogu należącym do roota?

Teraz zrobimy sobie mały, tymczasowy system plików. Zanim wykonacie ostatnie polecenie, spróbujcie zgadnąć, co wyświetli.

```bash
sudo mount -t tmpfs -o size=10M tmpfs /mnt/ukos
findmnt -T /mnt/ukos
df -h /mnt/ukos
ls -la /mnt/ukos
```

**Gdzie jest `sala.txt`?** Przecież nie było po drodze żadnego `rm`.

Jeśli nadal widzicie plik, sprawdźcie, czy w wyniku `findmnt` przy `/mnt/ukos` pojawił się `tmpfs`. Dopóki nie uda się zamontować `tmpfs`, nie wpisujcie kolejnego numeru sali, bo nadpiszecie pierwszy.

W Linuksie możemy wziąć system plików i wskazać katalog, od którego chcielibyśmy oglądać jego zawartość. Nazywamy to **montowaniem**, a katalog, w którym to zrobiliśmy, to **punkt montowania**. U nas jest nim `/mnt/ukos`. Do takich chwilowych eksperymentów przydaje się właśnie `/mnt`. Pendrive'a zamontowanego automatycznie przez środowisko graficzne w Lubuntu szukałbym w `/media`.

Po `-t` podaliśmy typ systemu plików. [`tmpfs`](https://man7.org/linux/man-pages/man5/tmpfs.5.html) korzysta z pamięci operacyjnej i w razie potrzeby może też skorzystać z przestrzeni wymiany. Po `-o` podaliśmy opcję ograniczającą jego rozmiar do 10 MiB. Ile z tego faktycznie zajęliśmy? Sprawdźcie w wyniku `df`.

No dobrze, skoro pliku nie ma, to zróbmy go jeszcze raz. Przy okazji zmienimy salę.

```bash
echo 202 | sudo tee /mnt/ukos/sala.txt
cat /mnt/ukos/sala.txt
sudo umount /mnt/ukos
cat /mnt/ukos/sala.txt
```

Tak, **`umount`**. Mnie też tam brakuje jednego `n`.

Który numer wrócił? Pierwszy plik cały czas leżał na dysku. Dopóki mieliśmy w tym miejscu zamontowany `tmpfs`, pod tą samą ścieżką widzieliśmy zawartość innego systemu plików. Po odmontowaniu naszego `tmpfs` jego zawartość przepadła. Zapamiętajcie to sobie, bo pod koniec zajęć sprawdzimy, co się stanie przy odmontowaniu dysku sieciowego.

## No dobrze, a gdzie ta Samba?

Jeżeli kiedykolwiek w Windowsie korzystaliście z dysku sieciowego, np. `Z:`, to całkiem możliwe, że korzystaliście już z **SMB** (*Server Message Block*). To protokół, przy pomocy którego można m.in. udostępniać pliki i drukarki. **Samba** to zestaw programów, dzięki którym możemy sobie taki serwer uruchomić na Linuksie. Drukarek na szczęście dzisiaj nie konfigurujemy.

```bash
sudo apt update
sudo apt install samba smbclient cifs-utils
sudo systemctl disable --now smbd nmbd
```

Podobnie jak ostatnio, dopiero co zainstalowaliśmy serwer i już go wyłączamy. `--now` zatrzymuje usługi od razu, a `disable` wyłącza ich automatyczny start przy rozruchu. Serwer plików, czyli `smbd`, uruchomimy sobie za chwilę. Usługa `nmbd`, zajmująca się m.in. obsługą nazw NetBIOS, nie będzie nam potrzebna.

### Przecież ja już mam użytkownika lab1

```bash
id lab1
sudo pdbedit -L
```

Pierwsze polecenie twierdzi, że mamy takiego użytkownika. Drugie wyświetla listę użytkowników Samby. Znaleźliście go tam?

Pod koniec poprzednich zajęć zablokowaliśmy obu użytkownikom hasła w Linuksie. Tak zostawiamy. Samba ma [swoją bazę haseł](https://ubuntu.com/server/docs/how-to/samba/share-access-controls/). Dodajmy do niej oba istniejące konta. Wymyślcie dwa różne hasła na potrzeby ćwiczenia.

```bash
sudo smbpasswd -a lab1
sudo smbpasswd -a lab2
sudo pdbedit -L
```

Porównajcie liczbę po pierwszym dwukropku przy `lab1` z wynikiem `id lab1`. Będziemy się logowali hasłem ustawionym w Sambie, a kiedy przyjdzie do zapisania czegoś na dysku, będzie miało znaczenie, co wolno temu użytkownikowi w Linuksie.

### Co udostępniamy?

Jak zwykle oryginalny plik konfiguracyjny zostawimy sobie do poczytania. **Pierwsze polecenie wykonujemy tylko przy pierwszej konfiguracji.**

```bash
sudo mv -n /etc/samba/smb.conf /etc/samba/smb.conf.oryginal
sudo nano /etc/samba/smb.conf
```

Wpiszcie do pliku następującą konfigurację.

```ini
[global]
    interfaces = 127.0.0.1
    bind interfaces only = yes
    smb ports = 445
    inherit permissions = yes

[wspolne]
    path = /srv/ukos/wspolne
    valid users = @wymiana
    read only = no
```

- W `[global]` ustawiamy rzeczy wspólne dla całego serwera. Chcemy, żeby `smbd` czekał na połączenia tylko na adresie `127.0.0.1`, na porcie TCP `445`. Pod tym adresem nasza wirtualka łączy się sama ze sobą.
- `inherit permissions` przyda nam się, kiedy jeden użytkownik utworzy plik, a drugi będzie chciał go poprawić. Nowe pliki odziedziczą po katalogu uprawnienia do odczytu i zapisu. Pamiętacie jeszcze, co zrobiliśmy na poprzednich zajęciach, żeby dziedziczyły też grupę?
- `[wspolne]` to nazwa **udziału**, czyli tego, co zobaczy klient. `path` wskazuje, gdzie na dysku serwera leżą pliki. To, że na końcu ścieżki też jest `wspolne`, jest wyłącznie wynikiem mojej niesłychanej kreatywności.
- `@wymiana` oznacza grupę. Kogo próbowalibyśmy wpuścić, gdybyśmy pominęli małpę?
- `read only = no` pozwala nam również zapisywać. Za chwilę sprawdzimy, czy to wystarczy.

Zapiszcie plik (**Ctrl+O**, Enter) i wyjdźcie z edytora (**Ctrl+X**). Zanim uruchomimy serwer, sprawdźmy, co Samba z tego zrozumiała.

```bash
testparm -s
```

Odszukajcie `Loaded services file OK` i sekcję `[wspolne]`. Jeżeli po drodze pojawiło się `Unknown parameter`, poprawcie literówkę, nawet jeżeli niżej jest `OK`. Samba potrafi zignorować linijkę, której nie rozumie. A czy `testparm` sprawdził, że `lab1` może w tym katalogu utworzyć plik?

```bash
sudo systemctl start smbd
systemctl is-active smbd
sudo ss -ltnp | grep smbd
```

Szukamy `active` i `127.0.0.1:445`. Jeżeli usługa nie wstała, zajrzyjcie do dziennika.

```bash
sudo journalctl -u smbd -n 15 --no-pager
```

## Lewy i prawy, tym razem bez okienek

Przygotujmy sobie plik do wysłania. Na razie w naszym katalogu domowym.

```bash
mkdir -p ~/ukos11
cd ~/ukos11
echo 303 > plan.txt
smbclient -L 127.0.0.1 -U lab1
```

Podajcie hasło, które przed chwilą ustawiliście użytkownikowi `lab1` w Sambie. Na liście udziałów odszukajcie `wspolne`. Jeżeli poniżej pojawi się `SMB1 disabled -- no workgroup available`, możecie to zostawić w spokoju. Lista, o którą nam chodziło, jest powyżej.

```bash
smbclient //127.0.0.1/wspolne -U lab1
```

Po dwóch ukośnikach podajemy adres serwera, a po kolejnym nazwę udziału. Gdzie się podziało `/srv/ukos`?

> Jeżeli zobaczycie `NT_STATUS_LOGON_FAILURE`, sprawdźcie login i hasło do Samby. Przy `NT_STATUS_BAD_NETWORK_NAME` porównajcie nazwę po ostatnim ukośniku z tym, co wpisaliście w nawiasach kwadratowych w `smb.conf`.

**Poniższe polecenia wpisujemy dopiero wtedy, kiedy pojawi się `smb: \>`.** Samego `smb: \>` nie przepisujemy.

```text
ls
put plan.txt sala.txt
ls
get sala.txt kopia.txt
exit
```

`put` wysyła plik, `get` go pobiera. W obu przypadkach pierwsza nazwa mówi, co bierzemy, a druga, jak to nazwiemy po drugiej stronie. Po `exit` jesteśmy z powrotem w Bashu.

```bash
ls
diff -s plan.txt kopia.txt
sudo ls -l /srv/ukos/wspolne/sala.txt
sudo cat /srv/ukos/wspolne/sala.txt
```

Ile mamy w tej chwili plików z numerem `303`? Który z nich należy do `lab1`? A do której grupy? To właśnie za dziedziczenie grupy odpowiadał bit **setgid**, czyli nasze `s` w uprawnieniach do katalogu.

Sprawdźcie jeszcze, czy grupa `wymiana` może w tym pliku pisać. Jeżeli w drugiej trójce znaków brakuje `w`, sprawdźcie `inherit permissions`. Po poprawieniu konfiguracji zrestartujcie `smbd` i nadajcie grupie prawo zapisu w już utworzonym pliku. Pamiętacie, jak to zrobić przy pomocy `chmod`?

No dobrze, tylko ja na początku prosiłem, żeby nie trzeba było kopiować plików, a my właśnie skopiowaliśmy plik dwa razy.

## Spróbujmy jeszcze raz. Bez kopiowania

Wróćcie do katalogu domowego i sprawdźcie, w której sali mamy zajęcia.

```bash
cd
cat /mnt/ukos/sala.txt
id -u
echo $UID
```

Zamontujmy nasz udział dokładnie tam, gdzie na początku zajęć montowaliśmy `tmpfs`. Poniżej jest jedno długie polecenie. Po przecinkach nie wstawiamy spacji.

```bash
sudo mount -t cifs //127.0.0.1/wspolne /mnt/ukos -o username=lab1,uid=$UID,forceuid,dir_mode=0700,file_mode=0600
```

Jeżeli `sudo` zapyta o hasło, podajecie swoje. Kiedy o hasło do udziału zapyta `mount.cifs`, podajecie hasło Samby użytkownika `lab1`.

```bash
findmnt -T /mnt/ukos -o SOURCE,FSTYPE,TARGET
df -h /mnt/ukos
cat /mnt/ukos/sala.txt
```

Tym razem w kolumnie `SOURCE` powinniście widzieć `//127.0.0.1/wspolne`, a w pliku numer `303`. Jeżeli nadal jest `101`, **nie poprawiajcie go ręcznie**. Sprawdźcie, czy polecenie `mount` się udało.

### Kto tu właściwie jest właścicielem?

```bash
whoami
ls -l /mnt/ukos/sala.txt
sudo ls -l /srv/ukos/wspolne/sala.txt
```

Wypisaliśmy informacje o tym samym pliku. Zgadza się właściciel?

- `-t cifs` pozwala nam zamontować udział SMB. Potrzebny do tego program [`mount.cifs`](https://manpages.ubuntu.com/manpages/noble/man8/mount.cifs.8.html) zainstalowaliśmy razem z pakietem `cifs-utils`.
- `username=lab1` mówi, jako kto logujemy się do serwera.
- `uid=$UID,forceuid` mówi klientowi, żeby w zamontowanym katalogu pokazywał nas jako właściciela. Bash jeszcze przed uruchomieniem `sudo` wstawił w miejsce `$UID` numer naszego użytkownika.
- `dir_mode` i `file_mode` określają w tym montowaniu prawa do katalogów i plików po stronie klienta. Stąd możemy sobie otworzyć plik w edytorze bez `sudo`. Serwer dalej będzie sprawdzał, co wolno użytkownikowi `lab1`.

No, wreszcie.

```bash
nano /mnt/ukos/sala.txt
```

Zmieńcie `303` na `304`, zapiszcie i zamknijcie edytor. Możecie też otworzyć menedżer plików w Lubuntu, wcisnąć **Ctrl+L**, wpisać `/mnt/ukos` i zajrzeć do pliku stamtąd.

```bash
sudo cat /srv/ukos/wspolne/sala.txt
cat ~/ukos11/plan.txt
cat ~/ukos11/kopia.txt
```

W których plikach został stary numer sali? A ile razy kazaliśmy `nano` logować się do Samby?

Edytor otworzył plik tak samo, jak otwierał nam skrypty Basha na początku semestru. To system operacyjny wie, że pod `/mnt/ukos` zamontowaliśmy udział SMB i że zapis trzeba przekazać serwerowi. Dlatego nie musieliśmy szukać w `nano` opcji „Wyślij na serwer”.

### A gdyby tak zalogować się jako lab2?

Zamknijcie okno menedżera plików. Jeżeli weszliście w terminalu do `/mnt/ukos`, wyjdźcie z niego. Dotyczy to również pozostałych terminali. Inaczej przy odmontowaniu możecie zobaczyć `target is busy`.

```bash
cd
sudo umount /mnt/ukos
cat /mnt/ukos/sala.txt
sudo cat /srv/ukos/wspolne/sala.txt
```

Wróciło `101`. A co się stało z `304`? Czym to odmontowanie różni się od tego z początku zajęć?

Wciśnijcie kilka razy strzałkę w górę, znajdźcie nasze przydługie polecenie `mount` i zmieńcie w nim **tylko** `lab1` na `lab2`.

```bash
sudo mount -t cifs //127.0.0.1/wspolne /mnt/ukos -o username=lab2,uid=$UID,forceuid,dir_mode=0700,file_mode=0600
```

Tym razem podajcie hasło Samby użytkownika `lab2`. Sprawdźcie, kogo widzi serwer, i dopiszcie drugą linijkę do pliku.

```bash
sudo smbstatus -b
cat /mnt/ukos/sala.txt
echo "Wejście od podwórka" >> /mnt/ukos/sala.txt
sudo cat /srv/ukos/wspolne/sala.txt
sudo ls -l /srv/ukos/wspolne/sala.txt
sudo umount /mnt/ukos
```

Czy po dopisaniu drugiej linijki plik zmienił właściciela? Które trzy znaki z wyniku `ls -l` odpowiadają za to, że `lab2` mógł ją dopisać?

## Pozwoliłem mu, a on dalej nie może

W naszym wspólnym katalogu utwórzcie podkatalog, do którego obaj użytkownicy będą mogli wejść, ale żaden nie będzie mógł w nim niczego utworzyć.

```bash
cd /srv/ukos
sudo mkdir wspolne/blokada
sudo chown root:wymiana wspolne/blokada
sudo chmod 2750 wspolne/blokada
sudo ls -ld wspolne wspolne/blokada
```

Czym różnią się uprawnienia grupy do tych dwóch katalogów? Sprawdźmy, co z tego wynika dla `lab1`, na razie bez udziału Samby.

```bash
sudo -u lab1 touch wspolne/lokalnie.txt
sudo -u lab1 touch wspolne/blokada/lokalnie.txt
```

Jeżeli drugie polecenie zwróciło `Permission denied`, to świetnie. **Nie poprawiajcie tego.**

```bash
cd ~/ukos11
sudo nano /etc/samba/smb.conf
```

Na samym końcu pliku **dopiszcie** jeszcze jeden udział. Dotychczasowy `[wspolne]` zostawcie w spokoju.

```ini
[podglad]
    path = /srv/ukos/wspolne
    valid users = @wymiana
    read only = yes
    browseable = no
```

Porównajcie obie linijki z `path`. Tak ma być. Zapiszcie plik i wyjdźcie z edytora.

```bash
testparm -s
sudo systemctl restart smbd
smbclient -L 127.0.0.1 -U lab1
```

Widać `podglad`? Za chwilę spróbujemy do niego wejść. Najpierw połączcie się ze znanym już udziałem.

```bash
smbclient //127.0.0.1/wspolne -U lab1
```

W kliencie Samby wykonajcie kolejno poniższe polecenia. Zwróćcie uwagę, przy którym `mkdir` dostaniecie odmowę.

```text
mkdir pierwsza_proba
ls
cd blokada
mkdir druga_proba
exit
```

A teraz spróbujmy wejść do udziału, którego przed chwilą nie było na liście.

```bash
smbclient //127.0.0.1/podglad -U lab1
```

```text
ls
get sala.txt z_podgladu.txt
mkdir trzecia_proba
cd blokada
mkdir czwarta_proba
exit
```

```bash
cat z_podgladu.txt
```

Skąd się tu wziął katalog `pierwsza_proba`, skoro założyliśmy go w innym udziale? Czy ustawienie `browseable = no` to dobry sposób na zabezpieczenie plików przed kimś, kto zna nazwę udziału?

Uzupełnijcie sobie ostatnie dwie kolumny. Przy każdej nieudanej próbie ustalcie, gdzie trzeba byłoby coś zmienić. W `smb.conf`? W uprawnieniach do katalogu w Linuksie? W obu miejscach?

| Próba | Udział | Gdzie tworzymy katalog? | Udało się? | Co ogranicza zapis? |
| --- | --- | --- | --- | --- |
| 1 | `wspolne` | od razu po zalogowaniu | | |
| 2 | `wspolne` | w `blokada` | | |
| 3 | `podglad` | od razu po zalogowaniu | | |
| 4 | `podglad` | w `blokada` | | |

Podpowiedź do ostatniego wiersza. Gdybym teraz zmienił w `[podglad]` wyłącznie `read only` na `no`, to którą z czterech prób właśnie bym powtórzył?

## To teraz sami

Przygotujcie w `/srv/ukos` trzy nowe katalogi i udostępnijcie każdy z nich pod taką samą nazwą, jaką ma na dysku. Poniżej macie rozpiskę, co komu ma być wolno przez SMB.

| Udział | `lab1` | `lab2` |
| --- | --- | --- |
| `materialy` | odczyt i zapis | tylko odczyt |
| `wymiana` | odczyt i zapis | odczyt i zapis |
| `prywatne` | odczyt i zapis | brak dostępu do udziału |

Zacznijcie od uprawnień w Linuksie. Pamiętajcie, do kogo należą katalogi utworzone przy pomocy `sudo mkdir`. Potem dopiszcie odpowiednie sekcje do `smb.conf`, sprawdźcie konfigurację i zrestartujcie usługę.

Jedna podpowiedź. Jeżeli w udziale tylko do odczytu chcielibyście zrobić dla kogoś wyjątek, zainteresujcie się opcją `write list`. Uruchomcie `man smb.conf`, wpiszcie `/write list` i wciśnijcie Enter. Kolejne wyniki wyszukiwania znajdziecie pod `n`, wyjście pod `q`. Możecie też zajrzeć do [dokumentacji Samby](https://www.samba.org/samba/docs/current/man-html/smb.conf.5.html). A przy `prywatne` przypomnijcie sobie, jak przed chwilą weszliśmy do `podglad`.

Pokażcie mi, że działa.

1. Jako `lab1` umieśćcie plik w `materialy`. Jako `lab2` pobierzcie go i spróbujcie wysłać do tego samego udziału inny plik.
2. Zamontujcie udział `wymiana` w `/mnt/ukos` jako `lab1`. Utwórzcie w nim plik ze swoim imieniem. Odmontujcie udział, zamontujcie go jako `lab2` i dopiszcie do **tego samego pliku** drugą linijkę. Pokażcie mi obie linijki i właściciela pliku po stronie serwera.
3. Połączcie się bezpośrednio z `//127.0.0.1/prywatne` jako `lab1`, wrzućcie tam plik i wyjdźcie. Spróbujcie wejść jako `lab2`. Chcę zobaczyć jedno udane połączenie i jedną odmowę. Wpisanie złego hasła się nie liczy.

## Zanim sobie pójdziecie

Wyjdźcie z `smbclient` poleceniem `exit`, zamknijcie edytory i okna z otwartym udziałem. Sprawdźcie, co jest zamontowane w `/mnt/ukos`.

```bash
cd
findmnt -M /mnt/ukos
```

Tym razem użyliśmy `-M`. Pytamy, czy **dokładnie ten katalog** jest punktem montowania. Jeżeli zobaczycie tam udział, odmontujcie go.

```bash
sudo umount /mnt/ukos
```

Kiedy `findmnt -M /mnt/ukos` niczego już nie wypisuje, zablokujcie oba konta w Sambie, zatrzymajcie serwer i na koniec sprawdźcie jeszcze jedną rzecz.

```bash
sudo smbpasswd -d lab1
sudo smbpasswd -d lab2
sudo systemctl stop smbd
systemctl is-active smbd
cat /mnt/ukos/sala.txt
```

Serwer ma być `inactive`. A w której sali mamy zajęcia?
