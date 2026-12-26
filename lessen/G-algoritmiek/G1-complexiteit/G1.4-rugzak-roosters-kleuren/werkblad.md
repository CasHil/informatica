# Werkblad G1.4: Rugzak, rooster en kleuren: meer moeilijke problemen

Naam: ............................................  Klas: ..............

Je mag bij alle opdrachten een rekenmachine gebruiken.

> **Afspraak.** Een computer kijkt 10⁹ kandidaten per seconde na. Een **kandidaat** is een mogelijke oplossing, goed of niet: een rugzak, een kleuring of een rooster.

## Opdracht 1: knopen kleuren

Werk samen met je buur. Twee knopen met een lijn (kant) ertussen krijgen een andere kleur. Je hebt de kleuren 1, 2 en 3.

![Figuur 1](figuur-1.svg)

**a.** Geef elke knoop van figuur 1 een kleur, zonder botsingen. Schrijf het cijfer bij de letter.

**b.** Kan het ook met twee kleuren? Welke drie knopen laten zien waarom niet?

![Figuur 2: A2 betekent dat knoop A kleur 2 heeft](figuur-2.svg)

**c.** In figuur 2 botsen twee knopen. Verander de kleur van één knoop, zodat er geen botsing meer is. Welke knoop krijgt welke kleur?

## Opdracht 2: rugzak, kleuren of geen van beide?

Vul de tabel in. Schrijf **R** (rugzak), **K** (kleuren) of **G** (geen van beide: dit is snel op te lossen).

| | Situatie | R, K of G? | Waarom? |
| --- | --- | --- | --- |
| a | Een koerier neemt hoogstens 20 kilo mee. Elk pakket heeft een gewicht en een vergoeding. Hij wil zoveel mogelijk verdienen. | | |
| b | Een school zet twaalf proefwerken in vijf tijdsloten. Wie twee vakken doet, kan niet twee proefwerken tegelijk maken. | | |
| c | Je zoekt één naam in een alfabetische lijst van een miljoen namen. | | |
| d | Een festival verdeelt zes podia over vier radiofrequenties. Podia die dicht bij elkaar staan, mogen niet dezelfde frequentie hebben. | | |
| e | Een bakker zet taarten in een vitrine van 30 cm breed. Elke taart heeft een breedte en een winst. Hij wil de meeste winst. | | |
| f | Je sorteert een lijst van 500 getallen van klein naar groot. | | |

## Opdracht 3: nakijken

De rugzak mag hoogstens 10 kilo wegen.

| voorwerp | tent | slaapzak | kookset | eten | waterfles | regenjas | camera | boek |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| kilo | 4 | 3 | 2 | 3 | 2 | 1 | 1 | 2 |
| punten | 9 | 7 | 5 | 8 | 6 | 4 | 5 | 3 |

**a.** Je neemt de tent, de slaapzak en de kookset mee. Past dat? Hoeveel kilo en hoeveel punten is het?

**b.** Je neemt de tent, het eten, de waterfles en het boek mee. Past dat?

**c.** Je kijkt één rugzak na door elk voorwerp te bekijken: dat telt als één stap. Hoeveel stappen kost het als er 8 voorwerpen zijn? En bij 1000 voorwerpen?

**d.** Hoe groeit het werk van nakijken met het aantal voorwerpen n?

Een rooster voor zes toetsen: wi (wiskunde), na (natuurkunde), sk (scheikunde), ec (economie), bi (biologie) en in (informatica). Een leerling kan niet twee toetsen tegelijk maken. Sam maakt wi, na en sk. Noor maakt wi en ec. Daan maakt na en bi. Yara maakt sk, bi en ec. Lotte maakt bi en in. Finn maakt ec en in.

| tijdslot 1 | tijdslot 2 | tijdslot 3 |
| --- | --- | --- |
| wi, in | na, ec | sk, bi |

**e.** Klopt dit rooster? Zo nee: wie heeft een probleem?

**f.** Stel dat je bij elke leerling al zijn toetsen opzoekt in het rooster. Hoe vaak zoek je dan in totaal een toets op?

## Opdracht 4: hoeveel kandidaten?

**a.** Bij n voorwerpen zijn er 2ⁿ rugzakken. Vul de tabel in.

| voorwerpen | 10 | 15 | 20 |
| --- | --- | --- | --- |
| rugzakken | | | |

**b.** Elke knoop krijgt één van drie kleuren. Vul de tabel in.

| knopen | 5 | 10 |
| --- | --- | --- |
| kleuringen | | |

**c.** Hoeveel keer zoveel kleuringen zijn er als er één knoop bij komt?

**d.** Een rugzak met 50 voorwerpen heeft 2⁵⁰ ≈ 1,1 · 10¹⁵ kandidaten. Hoeveel dagen duurt het om ze allemaal na te kijken?

**e.** Hoeveel minuten duurt het om alle kleuringen van 25 knopen met drie kleuren na te kijken?

## Opdracht 5: waarom zo veel? (vwo)

**a.** Leg uit waarom er bij n voorwerpen precies 2ⁿ rugzakken zijn. Gebruik de woorden "erin" en "eruit".

**b.** Een leerling zegt: "Ik geef knoop A altijd kleur 1. Dat scheelt een heleboel." Hoeveel kleuringen blijven er dan over bij 8 knopen? Hoeveel keer minder is dat?

**c.** Hoeveel jaar duurt alles proberen met deze truc bij 40 knopen? Is dat haalbaar?

## Opdracht 6: de tijd meten in Python

Je docent geeft je het bestand `rugzak.py`. Open het in je programmeeromgeving. Het programma probeert alle rugzakken en meet de tijd.

**a.** Voorspel eerst: hoeveel rugzakken probeert het programma bij 18 voorwerpen? En hoeveel keer zoveel tijd kosten twee voorwerpen erbij, denk je?

**b.** Draai het programma en vul de tijden in.

| voorwerpen | 10 | 12 | 14 | 16 | 18 |
| --- | --- | --- | --- | --- | --- |
| seconden | | | | | |

**c.** Hoeveel keer zoveel tijd kosten twee voorwerpen erbij, ongeveer? Klopt dat met je voorspelling?

**d.** Schat hoe lang het programma over 24 voorwerpen doet. Draai het niet: reken het uit.
