# Zakres i kroki

| Slajd | Scena | Kroki wewnątrz slajdu |
| --- | --- | --- |
| 1 | Łączenie… | 1: obie usługi niedostępne |
| 2 | Spotkanie odwołane. Problem nie. | 1: zależności; 2: puenta |
| 3 | Dziwne, u mnie działa | 1–4: pojedyncze dopowiedzenia; 5: czysty tytuł |
| 4 | Nie wszystko można cofnąć | 1: fotografia / placeholder; 2: data i lot |
| 5 | Produkcja ma silniki rakietowe | 1: zapłon i wznoszenie; 2: wyjątek; 3: rozpad |
| 6 | Przyczyna: za duża liczba | 1: 40 000 i int16; 2: zatrzymanie na krawędzi; 3: wyjątek |
| 7 | Dziwne, na Ariane 4 działało | 1: przeniesienie kodu; 2: założenie; 3: inne warunki; 4: puenta |
| 8 | Spokojnie. Jest zapasowy. | 1: zapas; 2: ten sam kod; 3: wspólna awaria, zapas pierwszy; 4: dymek; 5: wniosek |
| 9 | Ta funkcja nie była już potrzebna | 1: NIE; 2: TAK; 3: humorystyczny komentarz |
| 10 | Sprawdzone. Ale gdzie? | 1: pytanie; 2–4: hasła; 5: zapowiedź Marsa |

Łącznie 10 slajdów i 43 stany: 14 we wstępie, 29 w części Ariane. Po zakończeniu krótkiej animacji scena czeka na kolejny krok. Nie ma dalszego rozdziału o Marsie ani notatek prelegenta.

Wykorzystano fragmenty reveal.js i lokalne SVG. Ruchy wewnątrz scen obsługuje CSS. Auto-Animate nie dodaje tu korzyści: kolejne stany nie są osobnymi slajdami. Nie powielamy scen tylko dla mechanizmu przejścia.

Ponowne wejście nie odtwarza zakończonej sekwencji. Aby powtórzyć ruch, należy cofnąć jego krok i przejść do przodu. Sekwencja startu trwa około 2 sekund. Animacja kolejności awarii jest poglądowa i nie odtwarza historycznych odstępów.
