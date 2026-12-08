# Antwoorden M2.8: Meer dingen tegelijk doen

Alle getallen komen uit de rapporten van `materiaal/` (`sim_microbit.py` van M1.1 met `taken_wereld.py`, 7000 ms).

## Opdracht 1

| | nu | nu min laatste_knipper | minstens 500? | wisselt de lamp? | laatste_knipper daarna |
| --- | --- | --- | --- | --- | --- |
| a | 490 | 490 | nee | nee | 0 |
| b | 500 | 500 | ja | ja | 500 |
| c | 510 | 10 | nee | nee | 500 |
| d | 1000 | 500 | ja | ja | 1000 |
| e | 1010 | 10 | nee | nee | 1000 |

- f. (T2) 1760 min 1000 is 760, dat is minstens 500: de lamp wisselt, één keer. De wissel die bij 1500 hoorde, komt 260 ms te laat. `laatste_knipper` wordt 1760, niet 1500: de volgende wissel is pas bij 2260.

Niveau van a tot en met e: (T1).

Veelgemaakte fouten:

- Bij c `500` als verschil: de leerling vergeet dat `laatste_knipper` bij b is bijgewerkt.
- Bij d `laatste_knipper` blijft 500: bijwerken vergeten (zelfde fout als moment 1 antwoord B).
- Bij f twee wissels: de leerling denkt dat het programma de gemiste wissel inhaalt. Het programma kijkt alleen naar het verschil met de laatste keer.

## Opdracht 2

| | taken_1_slaap | taken_2_klok | taken_3_trage_sensor |
| --- | --- | --- | --- |
| lamp: aantal wissels | 14 | 13 | 11 |
| lamp: tijd tussen twee wissels | 500 tot 500 ms | 500 tot 500 ms | 500 tot 1000 ms |
| knop 2203 tot 3200 ms | gezien na 797 ms (te laat) | gezien na 7 ms (op tijd) | gezien na 567 ms (te laat) |
| knop 4105 tot 4200 ms | gemist | gezien na 5 ms (op tijd) | gemist |
| knop 5207 tot 6400 ms | gezien na 793 ms (te laat) | gezien na 3 ms (op tijd) | gezien na 3 ms (op tijd) |

- a. (T1) De druk van 4105 tot 4200 ms wordt door `taken_1_slaap.py` en `taken_3_trage_sensor.py` gemist. Bij taken_1 kijkt het programma maar één keer per seconde naar de knop (bij 4000 en 5000 ms); de druk valt tussen die twee blikken. Bij taken_3 zit het programma tussen 4000 en 4770 ms in `sleep(750)` en ziet het de druk van 100 ms niet.
- b. (T2) Als de sensor meet (`sleep(750)`), blijft de lamp in dezelfde stand tot de meting klaar is. Daarna wisselt hij pas. Bijvoorbeeld rond 3780 en 4780 ms: 1000 ms ertussen.
- c. (T2) In `taken_1_slaap.py` slaapt het programma 500 ms achter elkaar. In `taken_2_klok.py` kijkt het steeds op de klok (`running_time()`) en houdt het bij wanneer de lamp voor het laatst wisselde; de enige `sleep` is 10 ms.

## Opdracht 3

a. (T2) Bovenaan: `PRINTEN = 3000` en `laatste_print = running_time()`. In de lus:

```python
    if nu - laatste_print >= PRINTEN:
        print(nu)
        laatste_print = nu
```

(Zet de `if` bijvoorbeeld voor `if button_a.is_pressed():`.)

b. (T1) Er komt `3000` en `6000` te staan, daarna het rapport. De knop is ongewijzigd: 7, 5 en 3 ms.

c. (I) Het programma kijkt elke ronde naar de knop, ook als een andere taak aan de beurt is. De nieuwe taak (een print) duurt vrijwel niets, dus de ronde blijft kort. Alleen een taak die lang duurt, maakt de knop trager.

## Opdracht 4

- a. (I) In plaats van `sleep(750)`: (1) als de meting niet bezig is en 2000 ms voorbij: onthoud `start_meting = nu` en zet `meting_bezig = True`; (2) als de meting bezig is en 750 ms voorbij: lees de meting en zet `meting_bezig = False`. Het voorbeeld staat in `taken_4_toestand.py`.
- b. (T1) Alle drie de knopdrukken zijn op tijd gezien (7, 5 en 3 ms) en de lamp wisselt steeds na 500 ms (500 tot 500 ms). Er zijn drie metingen klaar.
- c. (I) Met `laatste_meting = nu` begint de volgende meting 2000 ms na het einde van de vorige, dus 2750 ms na de start. De meting gebeurt dan langzamer dan de bedoeling. Met `start_meting` blijft de tijd tussen twee starts 2000 ms.

## Opdracht 5

- a. (T1) 1 + 30 + 60 + 10 = 101 ms.
- b. (T1) Nee, net niet: 101 is meer dan 100.
- c. (I) Twee mogelijkheden: de `sleep` korter maken (5 ms geeft 96 ms), of de schermtaak opknippen in twee stukken van 30 ms in verschillende rondes (langste ronde dan 1 + 30 + 30 + 10 = 71 ms). Ook de meting op een andere ronde plannen dan de schermtaak kan, maar dan moet je de rondes goed uitlijnen.
- d. (I) Een noodstop moet altijd op tijd zijn, ook als alle taken in dezelfde ronde aan de beurt zijn. Een gemiddelde zegt niets over het slechtste geval, en dat is waar een deadline over gaat (M2.3).
- e. (I) Met `laatste_knipper = nu` wisselt de lamp bij 510, 1020, 1530 ms: gemiddeld 510 ms ertussen, want het programma kijkt alleen elke 10 ms en bewaart de extra 5 ms niet. Met `laatste_knipper = laatste_knipper + KNIPPER` bij 510, 1010, 1520 ms en gemiddeld 505 ms: het gemiste stukje wordt meegenomen. Dat drift heet: de klok loopt steeds een beetje achter.

## Opdracht 6

(T1) Niet op een echte micro:bit geprobeerd (nakijken). Verwachting: bij `sleep(1000)` blijft de lamp een seconde in dezelfde stand en reageert knop A pas na hooguit een seconde of helemaal niet bij een korte druk. Bij `sleep(10)` reageert het noodstoplampje bij elke druk, ook een heel korte.

## Exit-ticket

1. (R) Doel 1. Elke druk die korter is dan 2 seconden en die tussen twee blikken valt, mist het programma. Veelgemaakt fout antwoord: "een druk van 2 seconden of langer" of "niets, want de knop onthoudt het".
2. (T1) Doel 2. 600 is minstens 500, dus de lamp wisselt. `laatste_knipper` wordt 2600. Veelgemaakte foute antwoorden: `laatste_knipper` blijft 2000 (bijwerken vergeten) en de lamp wisselt niet.
3. (T2) Doel 3. Onthoud wanneer de meting begon en zet de toestand op bezig. Kijk elke ronde of 800 ms voorbij zijn. Zo ja: lees de meting en zet de toestand terug op rust. Geen sleep(800). Veelgemaakt fout antwoord: een kortere `sleep` (bijvoorbeeld `sleep(100)`), waardoor de knop nog steeds blind is.

## Wisbordvragen in het deck

| Moment | Vraag | Goed |
| --- | --- | --- |
| 0 | sleep(1000), druk van 0,2 seconde | C (misschien helemaal niet) |
| 1 | nu 1340, laatste_knipper 800 | A (lamp wisselt, laatste wordt 1340) |
| 2 | hoeveel laatste-variabelen | B (2) |
| 3 | één keer per seconde bekeken | D (1000 ms) |
| 4 | taak A rekent 40 ms | B (nee, de knop wacht) |
