# Werkblad K4.1: Van telefoon tot supercomputer

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Een **kern** is een processor op de chip. De **kloksnelheid** zegt hoeveel slagen per seconde een kern doet (1 GHz is een miljard slagen). In de les gebruiken we een eenvoudig model, geen meting.

## Opdracht 1: ontwerp de chip (individueel, daarna klassikaal)

Per ronde schrijf je eerst jouw keuze op en je voorspelling van de tijd (een kern op 1 GHz doet de taak in 100; minder is sneller). Daarna kijk je naar de uitslag.

| ronde | apparaat en taak | mijn kernen en GHz | mijn voorspelde tijd | mijn echte tijd | de beste keuze (kernen, GHz) en tijd |
| --- | --- | --- | --- | --- | --- |
| 1 | telefoon (5 W), goed te verdelen | | | | |
| 2 | telefoon (5 W), bijna alles na elkaar | | | | |
| 3 | laptop (30 W), bijna alles na elkaar | | | | |

**a.** In ronde 1 wint een chip met veel langzame kernen. Waarom helpen extra kernen hier?

.................................................................................................

**b.** In ronde 2 wint dezelfde telefoon met andere keuzes. Waarom?

.................................................................................................

**c.** Is er één chip die in alle drie de rondes wint? Wat betekent dat voor de vraag "wat is de beste chip"?

.................................................................................................

## Opdracht 2: kies een chip voor een apparaat

Gebruik de drie vragen: Wat is de grens (energie, warmte, prijs)? Is het werk te verdelen? Welke instructies zijn echt nodig? De feitenkaart staat op de achterkant. De eerste regel is een voorbeeld.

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

**a.** Rij A is voorgedaan: 100 : 3 × (0,1 + 0,9 : 4) = 33,3 × 0,325 = 10,8. Vul rij B en C in. Welke chips passen binnen 30 W?

.................................................................................................

**b.** Welke chip is het snelst bij p is 0,9? En bij p is 0,1?

.................................................................................................

**c.** (Huiswerk.) Je weet niet welk werk je laptop straks gaat doen (p is 0,9 of 0,1, even vaak). Welke chip kies je? Reken het gemiddelde van de twee tijden uit en leg uit.

.................................................................................................

## Opdracht 4: de grens van kernen (vwo)

Met p is 0,9 en één klok van 1 GHz: tijd = 100 × (0,1 + 0,9 : kernen).

**a.** Wat is de tijd bij 1, 2, 4, 8 en 64 kernen?

.................................................................................................

**b.** Wat is de kortste tijd die je ooit kunt halen, ook met een miljoen kernen? Welk deel van het werk bepaalt dat?

.................................................................................................

**c.** Wat betekent dit voor een supercomputer met miljoenen kernen? Welke eis stelt dat aan het werk?

.................................................................................................

## Opdracht 5: `MAAL` en klokslagen (vwo)

In K3.1 bouwde je 5 × x met `LAAD` en vier keer `TEL`. Zonder `TOON` en `STOP` is dat `LAAD 12`, vier keer `TEL 12`, `BEWAAR 13`: zes instructies. Een chip met `MAAL` doet het in drie: `LAAD 12`, `MAAL 14`, `BEWAAR 13`. Neem aan dat elke instructie één klokslag kost, behalve `MAAL`: die kost m slagen.

**a.** Hoeveel slagen kost het programma zonder `MAAL`? En met `MAAL`, uitgedrukt in m?

.................................................................................................

**b.** Bij welke waarden van m is het programma met `MAAL` sneller?

.................................................................................................

**c.** Hoe zit het bij 10 × x (zonder `MAAL`: `LAAD`, negen keer `TEL`, `BEWAAR`)? Wat volgt daaruit voor de vraag of een chipontwerper `MAAL` toevoegt?

.................................................................................................

## Opdracht 6: huiswerk (ook opdracht 3c)

**a.** De eerste microprocessor (1971) had 2300 transistors. Neem aan dat het aantal elke twee jaar verdubbelt. Hoeveel verdubbelingen zijn er tussen 2000 en 2020? Een chip uit 2000 had ongeveer 42 miljoen transistors. Hoeveel zou je in 2020 verwachten? Een chip uit 2020 had ongeveer 16 miljard. Hoe goed klopt de verwachting?

.................................................................................................

**b.** Een bedrijf ontwerpt een chip voor een slim fietsslot. Beschrijf in vier of vijf zinnen welke chip je kiest, met de drie vragen (grens, werk, instructies).

.................................................................................................

## Feitenkaart (achterkant)

Afgeronde ordes van grootte, gebruikt voor opdracht 2. Nakijken in het lesplan.

| apparaat | kernen | klok | vermogen van de chip | opmerking |
| --- | --- | --- | --- | --- |
| microcontroller (thermostaat, sensor) | 1 | tientallen MHz | milliwatts | kilobytes geheugen, jaren op een batterij |
| slim horloge | 1 tot 2 | rond 1 GHz | minder dan 1 W | klein, batterij van dagen |
| telefoon | 6 tot 10 | 2 tot 4 GHz | een paar watt | meestal ARM, veel verschillende kernen |
| laptop | 4 tot 16 | 3 tot 5 GHz | 15 tot 60 W | x86 of ARM |
| server | tientallen tot ruim honderd | 2 tot 4 GHz | 150 tot 400 W per chip | veel gebruikers tegelijk, veel geheugen |
| supercomputer | miljoenen (met grafische chips) | 2 tot 3 GHz | miljoenen watts voor de hele machine | taken die extreem goed te verdelen zijn |
