# Werkblad G1.4: Rugzak, rooster en kleuren: meer moeilijke problemen

Naam: ............................................  Klas: ..............

**Dit leer je.** Je kijkt na of een oplossing mag en telt hoeveel oplossingen er kunnen zijn.

Je mag bij alle opdrachten een rekenmachine gebruiken.

> **Afspraak.** Een computer kijkt 10⁹ kandidaten per seconde na. Een **kandidaat** is een mogelijke oplossing, goed of niet: een rugzak, een kleuring of een rooster.

## Opdracht 1: knopen kleuren

Werk samen met je buur. Twee knopen met een lijn (kant) ertussen krijgen een andere kleur. Je hebt de kleuren 1, 2 en 3.

![Figuur 1](figuur-1.svg)

**a.** Geef elke knoop van figuur 1 een kleur, zonder botsingen. Schrijf het cijfer bij de letter.

**b.** Kan het ook met twee kleuren? Schrijf de drie knopen op die laten zien waarom niet: ........

![Figuur 2: A2 betekent dat knoop A kleur 2 heeft](figuur-2.svg)

**c.** In figuur 2 botsen twee knopen. Verander de kleur van één knoop, zodat er geen botsing meer is. Schrijf op: knoop ........ krijgt kleur ........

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

**c.** Je kijkt een rugzak na. Elk voorwerp bekijken is één stap. Hoeveel stappen zijn het bij 8 voorwerpen, en bij 1000?

**d.** Hoe groeit het werk van nakijken met het aantal voorwerpen n?

Een rooster voor zes toetsen: wi (wiskunde), na (natuurkunde), sk (scheikunde), ec (economie), bi (biologie) en in (informatica). Een leerling kan niet twee toetsen tegelijk maken. Sam maakt wi, na en sk. Noor maakt wi en ec. Daan maakt na en bi. Yara maakt sk, bi en ec. Lotte maakt bi en in. Finn maakt ec en in.

| tijdslot 1 | tijdslot 2 | tijdslot 3 |
| --- | --- | --- |
| wi, in | na, ec | sk, bi |

**e.** Klopt dit rooster? Zo nee: wie heeft een probleem?

**f.** Je controleert het rooster per leerling en zoekt elke toets van die leerling op. Hoe vaak zoek je in totaal een toets op?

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

## Opdracht 7: en met twee kleuren? (extra)

Neem een grote graaf met duizend knopen. Je hebt nu maar twee kleuren. Bedenk een methode die snel zegt of het kan, zonder alles te proberen. Hoeveel werk kost jouw methode ongeveer?

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Welke knoop heeft de meeste buren? Begin daar.
- **Opdracht 1, hint 2.** Geef D kleur 1. Geef daarna A, een buur van D, een andere kleur.
- **Opdracht 2, hint 1.** Is er een maximum en een opbrengst? Of zijn er dingen die niet samen mogen?
- **Opdracht 2, hint 2.** Ken je al een snelle manier uit een eerdere les? Dan is het G.
- **Opdracht 3, hint 1.** Tel bij a en b eerst alleen de kilo's op.
- **Opdracht 3, hint 2.** Bij e: zoek per leerling de tijdsloten van zijn toetsen op. Staat er een tijdslot dubbel?
- **Opdracht 4, hint 1.** Elk voorwerp erbij verdubbelt het aantal rugzakken.
- **Opdracht 4, hint 2.** Bij d: deel door 10⁹ voor seconden, en daarna door 86 400 voor dagen.
- **Opdracht 5, hint 1.** Hoeveel keuzes heb je voor het eerste voorwerp? En voor het tweede?
- **Opdracht 5, hint 2.** Bij b: als A vastligt, hoeveel knopen mag je nog kiezen?
- **Opdracht 6, hint 1.** Bij c: deel de tijd bij 18 voorwerpen door die bij 16.
- **Opdracht 6, hint 2.** Bij d: van 18 naar 24 is drie keer twee erbij.
- **Opdracht 7, hint 1.** Geef één knoop kleur 1. Welke kleur moeten zijn buren dan krijgen?
- **Opdracht 7, hint 2.** Kleur daarna de buren van die buren. Wat merk je als het niet kan?
