# Werkblad K4.1: Waarom chips van telefoon tot supercomputer verschillen

Naam: ............................................  Klas: ..............

**Dit leer je.** Je kiest een chip die past bij een apparaat en legt uit waarom.

Een **kern** is een processor op de chip. De **kloksnelheid** zegt hoeveel slagen per seconde een kern doet: 1 GHz is een miljard slagen. We rekenen met een eenvoudig model, niet met metingen.

## Opdracht 1: ontwerp de chip

Schrijf per ronde eerst je keuze en je voorspelde tijd op. Eén kern op 1 GHz doet de taak in 100; minder is sneller. Vul de rest in als de uitslag op het bord staat.

| ronde | apparaat en taak | mijn kernen en GHz | mijn voorspelde tijd | mijn echte tijd | de beste keuze (kernen, GHz) en tijd |
| --- | --- | --- | --- | --- | --- |
| 1 | telefoon (5 W), goed te verdelen | | | | |
| 2 | telefoon (5 W), bijna alles na elkaar | | | | |
| 3 | laptop (30 W), bijna alles na elkaar | | | | |

**a.** Leg uit waarom de beste keuze van ronde 1 wint.

.................................................................................................

**b.** Vergelijk ronde 1 en 2. Leg uit waarom de beste keuze niet hetzelfde is.

.................................................................................................

**c.** Wint één chip in alle drie de rondes? Wat zegt dat over de vraag "wat is de beste chip?"

.................................................................................................

## Opdracht 2: kies een chip voor een apparaat

> **De drie vragen.** Wat is de grens (energie, warmte, prijs)? Is het werk te verdelen? Welke instructies zijn echt nodig?

Vul de tabel in. De eerste regel is een voorbeeld; de feitenkaart staat op de achterkant.

| apparaat | grens | werk (te verdelen?) | keuze |
| --- | --- | --- | --- |
| slimme deurbel | batterij van maanden, klein, goedkoop | een foto per keer, één ding tegelijk, niet te verdelen | één of twee kernen, lage klok, kleine instructieset |
| supercomputer (weermodel) | | | |
| telefoon | | | |
| server van een webwinkel | | | |
| thermostaat | | | |

## Opdracht 3: rekenen met het model

Het model: **tijd = 100 : klok × ((1 − p) + p : kernen)** en **vermogen = 0,25 × kernen × klok × klok × klok** (in watt). p is het deel van het werk dat je kunt verdelen: 0,9 betekent 90%, 0,1 betekent 10%.

Laptop: hoogstens 30 W. Drie chips:

| chip | kernen | klok (GHz) | vermogen (W) | tijd, p is 0,9 | tijd, p is 0,1 |
| --- | --- | --- | --- | --- | --- |
| A | 4 | 3 | 27 | 10,8 | 30,8 |
| B | 8 | 2 | | | |
| C | 1 | 4 | | | |

Rij A is voorgedaan: 100 : 3 × (0,1 + 0,9 : 4) = 33,3 × 0,325 = 10,8.

**a.** Vul rij B en C in. Welke chips passen binnen 30 W?

.................................................................................................

**b.** Welke chip is het snelst bij p is 0,9? En bij p is 0,1?

.................................................................................................

**c.** Je weet niet welk werk je laptop gaat doen: p is even vaak 0,9 als 0,1. Reken per chip het gemiddelde van de twee tijden uit. Welke chip kies je?

.................................................................................................

## Opdracht 4: de grens van kernen (vwo)

Met p is 0,9 en één klok van 1 GHz: tijd = 100 × (0,1 + 0,9 : kernen).

**a.** Wat is de tijd bij 1, 2, 4, 8 en 64 kernen?

.................................................................................................

**b.** Wat is de kortste tijd die je kunt halen, ook met een miljoen kernen? Welk deel van het werk bepaalt dat?

.................................................................................................

**c.** Wat betekent dit voor een supercomputer met miljoenen kernen? Welke eis stelt dat aan het werk?

.................................................................................................

## Opdracht 5: `MAAL` en klokslagen (vwo)

In een eerdere les bouwde je 5 × x met `LAAD` en vier keer `TEL`. Zonder `TOON` en `STOP` is dat `LAAD 12`, vier keer `TEL 12`, `BEWAAR 13`: zes instructies. Een chip met `MAAL` (A wordt A × de inhoud van een cel) doet het in drie: `LAAD 12`, `MAAL 14`, `BEWAAR 13`. Neem aan dat elke instructie één slag van de klok kost, behalve `MAAL`: die kost m slagen.

**a.** Hoeveel slagen kost het programma zonder `MAAL`? En met `MAAL`, uitgedrukt in m?

.................................................................................................

**b.** Bij welke waarden van m is het programma met `MAAL` sneller?

.................................................................................................

**c.** Bij 10 × x is het programma zonder `MAAL`: `LAAD`, negen keer `TEL`, `BEWAAR`. Bij welke waarden van m is `MAAL` nu sneller?

.................................................................................................

**d.** Wanneer heeft een chipontwerper dus reden om `MAAL` toe te voegen?

.................................................................................................

## Opdracht 6: transistors en een fietsslot

Neem aan dat het aantal transistors op een chip elke twee jaar verdubbelt.

**a.** Hoeveel verdubbelingen zijn er tussen 2000 en 2020?

.................................................................................................

**b.** Een chip uit 2000 had ongeveer 42 miljoen transistors. Hoeveel verwacht je dan in 2020?

.................................................................................................

**c.** Een chip uit 2020 had ongeveer 16 miljard transistors. Hoe goed klopt je verwachting?

.................................................................................................

**d.** Een bedrijf ontwerpt een chip voor een slim fietsslot. Welke chip kies je? Gebruik de drie vragen, in vier of vijf zinnen.

.................................................................................................

## Opdracht 7: kernen of kloksnelheid? (extra)

Gebruik het model van opdracht 3. Vergelijk vier kernen op 2 GHz met één kern op 4 GHz.

**a.** Bij welke p zijn ze even snel? Laat je berekening zien.

.................................................................................................

**b.** Reken bij die p het vermogen van allebei uit. Welke chip kies je?

.................................................................................................

**c.** Bestaat er een p waarbij vier kernen op 1 GHz sneller zijn dan één kern op 4 GHz? Leg uit.

.................................................................................................

## Feitenkaart

Afgeronde ordes van grootte, voor opdracht 2.

| apparaat | kernen | klok | vermogen van de chip | opmerking |
| --- | --- | --- | --- | --- |
| microcontroller (thermostaat, sensor) | 1 | tientallen MHz | milliwatts | kilobytes geheugen, jaren op een batterij |
| slim horloge | 1 tot 2 | rond 1 GHz | minder dan 1 W | klein, batterij van dagen |
| telefoon | 6 tot 10 | 2 tot 4 GHz | een paar watt | meestal ARM, veel verschillende kernen |
| laptop | 4 tot 16 | 3 tot 5 GHz | 15 tot 60 W | x86 of ARM |
| server | tientallen tot ruim honderd | 2 tot 4 GHz | 150 tot 400 W per chip | veel gebruikers tegelijk, veel geheugen |
| supercomputer | miljoenen (met grafische chips) | rond 2 GHz | miljoenen watts voor de hele machine | taken die extreem goed te verdelen zijn |

ARM en x86 zijn namen van instructiesets. 1 MHz is een miljoen slagen per seconde.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Kijk welk deel van het werk je kunt verdelen. Wat doen de extra kernen?
- **Opdracht 1, hint 2.** Een hogere kloksnelheid kost veel vermogen. Wat blijft er dan over voor kernen?
- **Opdracht 2, hint 1.** Begin bij de grens. Hangt het apparaat aan een batterij of aan het stopcontact?
- **Opdracht 2, hint 2.** Zoek het apparaat op de feitenkaart. Kies daarna of het werk te verdelen is.
- **Opdracht 3, hint 1.** Doe rij B net als rij A. Vul eerst 8 en 2 in.
- **Opdracht 3, hint 2.** Tijd van B bij p is 0,9: begin met 100 : 2 = 50.
- **Opdracht 4, hint 1.** Vul in de formule steeds een ander aantal kernen in.
- **Opdracht 4, hint 2.** Wat blijft er over van 0,9 : kernen als kernen heel groot is?
- **Opdracht 5, hint 1.** Tel de instructies. Eentje kost niet 1 slag maar m slagen.
- **Opdracht 5, hint 2.** Schrijf achter elke instructie hoeveel slagen hij kost en tel op. Vergelijk dan de twee programma's.
- **Opdracht 6, hint 1.** Hoe vaak past twee jaar in twintig jaar?
- **Opdracht 6, hint 2.** Verdubbel 42 miljoen zo vaak als je bij a vond. Op de rekenmachine kan dat met een macht van 2.
- **Opdracht 7, hint 1.** Schrijf voor allebei de tijd op met p erin.
- **Opdracht 7, hint 2.** Zet de twee tijden onder elkaar. Wat moet gelden als ze even snel zijn?
