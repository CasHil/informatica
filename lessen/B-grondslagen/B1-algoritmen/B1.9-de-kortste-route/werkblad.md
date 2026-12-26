# Werkblad B1.9: De kortste route vinden

Naam: ............................................  Klas: ..............

> **Een graaf** bestaat uit **knopen** (de plaatsen) en **kanten** (de verbindingen ertussen). In deze les hoort bij elke kant ook een **gewicht** (het getal bij een kant: minuten, meters, euro's). Twee knopen met een kant ertussen zijn **buren**.

> **Zo werkt het algoritme van Dijkstra.** Je houdt per knoop de **afstand** bij (de kortste route vanaf het begin die je tot nu toe kent) en de knoop waar je vandaan komt (**via**).
>
> 1. Zet het begin vast met afstand 0.
> 2. Werk de buren bij van de knoop die je net vastzette, behalve buren die al vastliggen. Is afstand + gewicht korter dan wat er staat, of staat er nog niets? Schrijf dan de nieuwe afstand en via op.
> 3. Zet van alle knopen die nog niet vastliggen die met de kleinste afstand vast. Ga terug naar stap 2, tot alles vastligt.
> 4. Lees de route van achter naar voren af met via.

## Opdracht 1: de kortste route op kaart 3

De kanten van kaart 3: A–B 5, A–D 2, B–C 9, B–D 2, C–F 2, C–E 9, D–E 4, E–F 3. Begin in A.

Schrijf in elke cel de afstand met via erachter, bijvoorbeeld 5 (A). Een punt (·) betekent: nog onbekend. Verbetert een afstand, streep de oude dan door.

| ronde | vastgezet | B | C | D | E | F |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | A (0) | | | | | |
| 2 | | | | | | |
| 3 | | | | | | |
| 4 | | | | | | |
| 5 | | | | | | |
| 6 | | | | | | |

**a.** Hoe ver is F van A? Via welke knopen loopt de route?

**b.** Een klasgenoot neemt bij elke knoop de kortste kant naar een knoop waar hij nog niet was. Hoe lang wordt zijn route van A naar F?

## Opdracht 2: de kortste route op kaart 4

De kanten van kaart 4: A–B 9, A–C 3, B–C 1, B–D 9, C–E 2, D–E 3, D–F 4, E–G 4, F–G 7. Begin in A. Teken de kaart eerst zelf als dat helpt.

| ronde | vastgezet | B | C | D | E | F | G |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | A (0) | | | | | | |
| 2 | | | | | | | |
| 3 | | | | | | | |
| 4 | | | | | | | |
| 5 | | | | | | | |
| 6 | | | | | | | |
| 7 | | | | | | | |

**a.** Vul de tabel in.

**b.** Wat is de kortste route van A naar F, en hoe lang is hij?

**c.** Neem bij elke knoop de kortste kant naar een knoop waar je nog niet was, van A tot F. Hoe lang is die route?

**d.** Wat laat je antwoord bij c zien over "steeds de kortste kant nemen"?

## Opdracht 3: een negatief gewicht (vwo)

Drie plaatsen A, B en C. De gewichten zijn euro's: A–B kost 3 en A–C kost 4. Op de rit van C naar B krijg je 3 euro terug, dus die kant heeft gewicht −3. Je mag hem alleen van C naar B gebruiken.

**a.** Voer het algoritme uit vanaf A. Welke afstand krijgt B?

**b.** Wat is de echte kortste route van A naar B, en hoe lang is hij?

**c.** In de les zag je waarom je de dichtstbijzijnde knoop mag vastzetten: een andere route loopt eerst langs een knoop die minstens zo ver is, en is dus niet korter. Waarom klopt dat hier niet?

**d.** Waarom klopt het wel als alle gewichten 0 of meer zijn?

## Opdracht 4: een graaf in het echt

**a.** Noem drie situaties waarin een graaf past. Zeg bij elke situatie wat de knopen, de kanten en de gewichten zijn.

**b.** Een school heeft vijf plekken: A (ingang), B, C, D (kantine) en E (aula). De gangen in meters: A–B 20, A–C 35, B–C 10, B–D 40, C–D 15, C–E 30, D–E 20. Teken de graaf en zoek met een tabel de kortste route van A naar E.

## Opdracht 5: alle routes proberen (vwo)

Een kaart bestaat uit n ruiten achter elkaar. In elke ruit kun je bovenlangs of onderlangs.

**a.** Vul in hoeveel routes er zijn. Bij n = 1 zijn het er 2.

| n | 1 | 2 | 3 | 10 | 30 |
| --- | --- | --- | --- | --- | --- |
| routes | | | | | |

**b.** Een computer bekijkt 1 miljoen routes per seconde. Hoe lang duurt het om alle routes te bekijken bij n = 30? En bij n = 50 (2⁵⁰ routes, ongeveer 1,1 · 10¹⁵)?

**c.** Bij n ruiten heeft de kaart 3n + 1 knopen. Hoeveel rondes heeft Dijkstra hoogstens nodig bij n = 50?

**d.** Wat zegt dat over alle routes proberen tegenover Dijkstra?

## Opdracht 6: Dijkstra in Python (extra)

Open het bestand `kortste_route.py`. Het is het algoritme van de les, met de kaart van A naar F uit het begin van de les. De graaf staat erin als dictionary: bij elke knoop staan zijn buren met het gewicht.

**a.** Wat print het programma? Voorspel het eerst en controleer het dan.

**b.** Voeg een kant toe tussen A en F met gewicht 10, in beide richtingen. Verandert de kortste route?

**c.** Zet de graaf van opdracht 2 in het programma. Wat is de route van A naar F?
