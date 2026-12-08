# Werkblad B1.9: De kortste route

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Een **graaf** bestaat uit **knopen** (de plaatsen), **kanten** (de wegen ertussen) en **gewichten** (het getal bij een kant: minuten, meters, euro's). Twee knopen met een kant ertussen zijn **buren**.

Zo werkt het algoritme van Dijkstra. Je houdt per knoop de **afstand** bij (de lengte van de kortste route vanaf het begin die je tot nu toe kent) en via welke knoop je daar komt (**via**).

1. Zet het begin vast met afstand 0.
2. Werk de buren bij van de knoop die je net vastzette (buren die al vastliggen sla je over): is afstand + gewicht korter dan wat er staat, of staat er nog niets? Schrijf het nieuwe getal en via op.
3. Zet de knoop met de kleinste afstand van wat nog niet vastligt vast. Terug naar 2, tot alles vastligt.
4. Lees de route van achter naar voren af met via.

## Opdracht 1: samen kaart 3

De kaart staat op het bord: A–B 5, A–D 2, B–C 9, B–D 2, C–F 2, C–E 9, D–E 4, E–F 3. Begin in A. Schrijf in elke cel de afstand en tussen haakjes via, bijvoorbeeld 5 (A). Een kruisje betekent: nog onbekend. Als een afstand verbetert, streep je de oude door. Ronde 1 doen we samen.

| ronde | vast gezet | B | C | D | E | F |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | A (0) | | | | | |
| 2 | | | | | | |
| 3 | | | | | | |
| 4 | | | | | | |
| 5 | | | | | | |
| 6 | | | | | | |

**a.** Hoe ver is F van A? Via welke knopen loopt de route?

**b.** Een klasgenoot neemt steeds de kortste kant naar een nieuwe knoop. Hoe lang wordt zijn route van A naar F?

## Opdracht 2: kaart 4 (havo en vwo)

De kaart staat op het bord (slide 16). Teken hem zelf over als dat helpt: A–B 9, A–C 3, B–C 1, B–D 9, C–E 2, D–E 3, D–F 4, E–G 4, F–G 7. Begin in A.

| ronde | vast gezet | B | C | D | E | F | G |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | A (0) | | | | | | |
| 2 | | | | | | | |
| 3 | | | | | | | |
| 4 | | | | | | | |
| 5 | | | | | | | |
| 6 | | | | | | | |
| 7 | | | | | | | |

**a.** Maak de tabel af.

**b.** Wat is de kortste route van A naar F, en hoe lang is hij?

**c.** Neem steeds de kortste kant naar een nieuwe knoop, van A tot F. Hoe lang is die route? Wat laat dat zien?

## Opdracht 3: wat als een gewicht negatief is? (vwo)

Drie plaatsen A, B en C. De gewichten zijn euro's: A–B kost 3, A–C kost 4. Op de rit van C naar B loopt een actie waarbij je 3 euro terugkrijgt, dus het gewicht is −3. Die kant mag je alleen van C naar B gebruiken.

**a.** Voer het algoritme uit vanaf A. Zet je B vast voordat je vanuit C verder kijkt? Welke afstand krijgt B?

**b.** Wat is de echte kortste route van A naar B?

**c.** Welke zin uit de les (waarom de dichtstbijzijnde knoop vastligt) klopt hier niet meer? Waarom klopt die zin wel bij gewichten van 0 of meer?

## Opdracht 4: een graaf in het echt (huiswerk; 4b is voor vwo extra)

**a.** Noem drie situaties waarbij een graaf past. Zeg bij elke situatie wat de knopen, de kanten en het gewicht zijn.

**b.** Een school heeft vijf plekken: A (ingang), B, C, D (kantine) en E (aula). Gangen in meters: A–B 20, A–C 35, B–C 10, B–D 40, C–D 15, C–E 30, D–E 20. Teken de graaf, maak de tabel (teken die zelf) en geef de kortste route van A naar E.

## Opdracht 5: alle routes proberen? (vwo, huiswerk)

Een kaart bestaat uit n ruiten achter elkaar. In elke ruit kun je bovenlangs of onderlangs.

**a.** Hoeveel routes zijn er voor n = 1, 2 en 3? En voor n = 10 en n = 30?

**b.** Een computer bekijkt 1 miljoen routes per seconde. Hoe lang duurt het om alle routes te bekijken bij n = 30? En bij n = 50 (2⁵⁰ routes, ongeveer 1,1 · 10¹⁵)?

**c.** Bij n ruiten heeft de kaart 3n + 1 knopen. Hoeveel rondes (knopen vastzetten) heeft Dijkstra hoogstens nodig bij n = 50? Wat zegt dat over de twee manieren?

## Opdracht 6: Dijkstra in Python (extra)

Open het bestand `kortste_route.py`. Het is het algoritme van de les, met de eerste kaart van de les (van A naar F) als dictionary: bij elke knoop staan zijn buren met het gewicht. Hoe je een graaf in een programma opslaat, leer je later (B2.4). Nu hoef je het alleen te lezen en uit te voeren.

**a.** (traceren) Voorspel de uitvoer. Draai het programma en controleer.

**b.** (schrijven) Voeg een kant toe tussen A en F met gewicht 10, in beide richtingen. Verandert de kortste route?

**c.** (schrijven) Maak de graaf van opdracht 2 en bepaal de route van A naar F.
