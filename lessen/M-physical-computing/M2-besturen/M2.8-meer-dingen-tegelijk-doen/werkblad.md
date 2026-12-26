# Werkblad M2.8: Meer taken tegelijk op één processor

Naam: ............................................  Klas: ..............

**Dit leer je.** Je laat één programma een lamp bedienen en tegelijk op een knop letten.

> **De programma's.** Je docent geeft je de bestanden. Ze draaien in Thonny of een andere editor, met de nagebootste micro:bit `sim_microbit.py` (die ken je al) en `taken_wereld.py`. Na 7 seconden stopt het programma en geeft een rapport: hoe vaak de lamp wisselde, hoe lang er tussen twee wissels zat en wat er met elke knopdruk gebeurde.
>
> De knop wordt drie keer ingedrukt: van 2203 tot 3200 ms, van 4105 tot 4200 ms en van 5207 tot 6400 ms. De noodstop moet binnen 100 ms reageren.

## Opdracht 1: de klok van de lamp volgen

De lamp wisselt om de `KNIPPER = 500` ms. Elke ronde duurt 10 ms. Bij het begin is `laatste_knipper` 0. Rij a is al ingevuld. Vul rij b tot en met e van de spoortabel in.

| | nu | nu min laatste_knipper | minstens 500? | wisselt de lamp? | laatste_knipper daarna |
| --- | --- | --- | --- | --- | --- |
| a | 490 | 490 | nee | nee | 0 |
| b | 500 | | | | |
| c | 510 | | | | |
| d | 1000 | | | | |
| e | 1010 | | | | |

Na rij e heeft het programma even iets anders te doen. Het kijkt pas weer bij `nu` is 1760.

**f.** Doe dezelfde rekenstappen als in de tabel. Hoe vaak wisselt de lamp bij `nu` is 1760? ........

**g.** Wat wordt `laatste_knipper`? ........

## Opdracht 2: drie programma's vergelijken

**a.** Schrijf eerst op welke van de drie programma's volgens jou de knopdruk van 4105 tot 4200 ms missen: ........ Draai dan `taken_1_slaap.py`, `taken_2_klok.py` en `taken_3_trage_sensor.py`. Vul de tabel in met wat het rapport zegt.

| | taken_1_slaap | taken_2_klok | taken_3_trage_sensor |
| --- | --- | --- | --- |
| lamp: aantal wissels | | | |
| lamp: tijd tussen twee wissels | | | |
| knop 2203 tot 3200 ms | | | |
| knop 4105 tot 4200 ms | | | |
| knop 5207 tot 6400 ms | | | |

**b.** Welke programma's missen de knopdruk van 4105 tot 4200 ms, en klopte je voorspelling? ........

**c.** Leg uit waarom `taken_1_slaap.py` die knopdruk mist. ........

**d.** In `taken_3_trage_sensor.py` blijft de lamp soms 1000 ms in dezelfde stand. Leg uit waardoor. ........

**e.** Beschrijf het belangrijkste verschil in de code tussen `taken_1_slaap.py` en `taken_2_klok.py`. ........

**f.** Zet in `taken_2_klok.py` `KNIPPER` op 250 en draai het programma. Hoe vaak wisselt de lamp nu, en wat zegt het rapport over de knop? ........

## Opdracht 3: een taak toevoegen (basis)

Voeg aan `taken_2_klok.py` een derde taak toe: elke 3000 ms laat het programma met `print(nu)` zien hoe laat het is. Je hebt drie dingen nodig: een vaste waarde bovenaan (`PRINTEN = 3000`), een `laatste_print` en een `if` in de lus die doet wat de lamp ook doet.

**a.** Schrijf de drie nieuwe stukjes code op. ........

**b.** Draai het programma. Wat wordt er geprint? ........

**c.** Wat zegt het rapport nu over de knop? ........

**d.** Leg uit waarom de knop even snel blijft, ook al heeft het programma een taak erbij. ........

## Opdracht 4: de trage sensor zonder te wachten (verdieping)

Open `taken_3_trage_sensor.py`. De sensor heeft 750 ms nodig. Pas het programma zonder `sleep(750)` aan, zodat alle drie de knopdrukken op tijd worden gezien. Je hebt een toestand nodig (`meting_bezig`) en het moment waarop de meting begon (`start_meting`). Kijk pas in `taken_4_toestand.py` als je vastzit.

**a.** Schrijf in woorden of in code de twee stukken op die op de plek van `sleep(750)` komen. ........

**b.** Draai jouw oplossing. Wat zegt het rapport over de knop en de lamp? ........

**c.** In `taken_4_toestand.py` staat `laatste_meting = start_meting`. Wat gebeurt er met de tijd tussen twee metingen als je daar `laatste_meting = nu` van maakt? ........

## Opdracht 5: de rondetijd uitrekenen (verdieping)

Dit doe je op papier. Een programma heeft vier taken die elke ronde iets doen als ze aan de beurt zijn: de lamp (1 ms), een meting (30 ms), een schermtaak (60 ms) en de knop (0 ms). Aan het eind van de ronde doet het programma `sleep(10)`. De noodstop moet binnen 100 ms reageren.

**a.** Reken uit hoe lang de langste ronde duurt. ........

**b.** Past dat binnen 100 ms? ........

**c.** Geef twee manieren om het wel te laten passen. ........

**d.** De meeste rondes duren maar 11 ms. Leg uit waarom je toch met de langste rekent. ........

**e.** `KNIPPER` is 505 ms, elke ronde duurt 10 ms en je zet `laatste_knipper = nu`. Hoe lang zit er gemiddeld tussen twee wissels? ........

**f.** Hoe lang is dat als je `laatste_knipper = laatste_knipper + KNIPPER` doet? ........

## Opdracht 6: de taken op de micro:bit (extra)

Zet `taken_2_klok.py` op de micro:bit, met Mu of de online editor. Linksboven knippert de lamp. Druk je op knop A, dan gaat rechtsonder een lampje aan, en dat blijft aan. Druk een keer kort, druk op de resetknop achterop en druk daarna heel kort. Reset vóór elke nieuwe poging. Vervang dan `sleep(10)` door `sleep(1000)`.

**a.** Wat zie je bij een heel korte knopdruk als de sleep 10 ms is? ........

**b.** Wat zie je bij `sleep(1000)`? ........

**c.** (extra, op de computer) Zet in `taken_2_klok.py` een sleep van meer dan 100 ms. Bestaat er zo'n sleep waarbij toch alle drie de drukken op tijd worden gezien? Zou je die veilig noemen? ........

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Gebruik de `laatste_knipper` van de rij erboven, niet die van het begin.
- **Opdracht 1, hint 2.** Bij f: kijk in het programma hoe vaak de `if` van de lamp in één ronde draait.
- **Opdracht 2, hint 1.** Bij c en d: zoek in het programma de langste `sleep`. Wanneer begint en eindigt die?
- **Opdracht 2, hint 2.** Bij e: leg de twee bestanden naast elkaar en zoek in allebei naar `sleep`.
- **Opdracht 3, hint 1.** Zoek in het programma alle regels over de lamp. Welke heb je voor de printtaak ook nodig?
- **Opdracht 4, hint 1.** Teken eerst de toestanden rust en bezig. Wanneer ga je van de ene naar de andere?
- **Opdracht 4, hint 2.** De eerste regel begint zo: `if not meting_bezig and ...:`
- **Opdracht 5, hint 1.** Bij a: welke taken kunnen in dezelfde ronde aan de beurt zijn?
- **Opdracht 5, hint 2.** Bij e en f: de lus kijkt op 10, 20, 30 ms. Schrijf de eerste drie wissels op.
- **Opdracht 6, hint 1.** Druk zo kort als je kunt, en doe dat een paar keer.
- **Opdracht 6, hint 2.** Bij c: probeer een paar waarden tussen 100 en 150. Kijk ook hoe lang de kortste druk duurt.
