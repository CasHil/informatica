# Werkblad M2.8: Meer dingen tegelijk doen

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Bij deze opdrachten gebruik je de map `materiaal/`. Je programma draait in Thonny (of een andere editor) met de nagebootste micro:bit `sim_microbit.py` (die ken je uit M1.1) en `taken_wereld.py`. Na 7 seconden stopt het programma en komt er een rapport met drie dingen: hoe vaak de lamp wisselde, hoe lang er tussen twee wissels zat, en wat er met elke knopdruk gebeurde.

De knop wordt drie keer ingedrukt: van 2203 tot 3200 ms, van 4105 tot 4200 ms en van 5207 tot 6400 ms. De noodstop moet binnen 100 ms reageren.

## Opdracht 1: de klok van de lamp (samen)

De lamp wisselt om de `KNIPPER = 500` ms. Elke ronde duurt 10 ms. Bij het begin is `laatste_knipper` 0. Vul de spoortabel in. Rij a doe ik voor, rij b doen we samen.

| | nu | nu min laatste_knipper | minstens 500? | wisselt de lamp? | laatste_knipper daarna |
| --- | --- | --- | --- | --- | --- |
| a | 490 | 490 | nee | nee | 0 |
| b | 500 | | | | |
| c | 510 | | | | |
| d | 1000 | | | | |
| e | 1010 | | | | |

**f. (traceren)** Het programma had even iets anders te doen en kijkt pas weer bij `nu` is 1760. Wisselt de lamp? Hoe vaak? Wat wordt `laatste_knipper`? ........

## Opdracht 2: drie programma's vergelijken (Python, basis en verdieping)

Draai `taken_1_slaap.py`, `taken_2_klok.py` en `taken_3_trage_sensor.py`. Schrijf op wat het rapport zegt.

| | taken_1_slaap | taken_2_klok | taken_3_trage_sensor |
| --- | --- | --- | --- |
| lamp: aantal wissels | | | |
| lamp: tijd tussen twee wissels | | | |
| knop 2203 tot 3200 ms | | | |
| knop 4105 tot 4200 ms | | | |
| knop 5207 tot 6400 ms | | | |

**a. (uitleggen)** Welk programma mist een knopdruk helemaal? Waarom? ........

**b. (uitleggen)** In `taken_3_trage_sensor.py` zit de lamp soms 1000 ms in dezelfde stand. Waardoor? ........

**c. (uitleggen)** Wat is in de code het belangrijkste verschil tussen `taken_1_slaap.py` en `taken_2_klok.py`? ........

## Opdracht 3: een taak erbij (Python, basis)

Voeg aan `taken_2_klok.py` een derde taak toe: elke 3000 ms laat het programma met `print(nu)` zien hoe laat het is. Je hebt drie dingen nodig: een vaste waarde bovenaan (`PRINTEN = 3000`), een `laatste_print` en een `if` in de lus die doet wat de lamp ook doet.

**a. (schrijven)** Schrijf de drie nieuwe stukjes code op. ........

**b. (traceren)** Draai het programma. Wat wordt er geprint? Wat zegt het rapport nu over de knop? ........

**c. (uitleggen)** Waarom verandert het gedrag van de knop niet, ook al heeft het programma een taak erbij? ........

## Opdracht 4: de trage sensor zonder te wachten (Python, verdieping)

Open `taken_3_trage_sensor.py`. De sensor heeft 750 ms nodig. Pas het programma aan, zonder `sleep(750)`, zodat alle drie de knopdrukken op tijd worden gezien. Je hebt een toestand nodig (`meting_bezig`) en het moment waarop de meting begon (`start_meting`). Kijk pas in `taken_4_toestand.py` als je vastzit.

**a. (schrijven)** Welke twee stukken code zet je op de plek van `sleep(750)`? Schrijf ze in woorden of in code. ........

**b. (traceren)** Wat zegt het rapport van jouw oplossing over de knop en de lamp? ........

**c. (uitleggen)** In `taken_4_toestand.py` staat `laatste_meting = start_meting`. Wat gebeurt er met de tijd tussen twee metingen als je daar `laatste_meting = nu` van maakt? ........

## Opdracht 5: past het wel? (papier, verdieping)

Een programma heeft vier taken in elke ronde als ze aan de beurt zijn: de lamp (1 ms), een meting (30 ms), een schermtaak (60 ms) en de knop (0 ms). Aan het eind van de ronde doet het programma `sleep(10)`. De noodstop moet binnen 100 ms reageren.

**a.** Wat is de langste ronde? ........

**b.** Past dat binnen 100 ms? ........

**c.** Geef twee manieren om het wel te laten passen. ........

**d.** De meeste rondes duren maar 11 ms. Waarom reken je toch met de langste? ........

**e.** `KNIPPER` is 505 ms, elke ronde duurt 10 ms en je zet `laatste_knipper = nu`. Hoe lang zit er gemiddeld tussen twee wissels? Wat is het als je `laatste_knipper = laatste_knipper + KNIPPER` doet? ........

## Opdracht 6 (extra, micro:bit)

Heb je een micro:bit? Zet `taken_2_klok.py` erop (Mu of de online editor). Linksboven knippert de lamp, rechtsonder gaat een lampje aan als je knop A indrukt. Druk kort, druk heel kort. Haal daarna `sleep(10)` weg en kijk of er iets verandert, en zet er `sleep(1000)` neer.

**a.** Wat zie je bij `sleep(1000)`? ........

**b.** Wat zie je bij een heel korte knopdruk als de sleep 10 ms is? ........
