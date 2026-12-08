# Werkblad G1.5: Goed genoeg

Naam: ______________________  Klas: __________

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Reken met de afstandstabel hieronder. Kleine afrondverschillen (0,1 of 0,2) in je lengte zijn niet erg.

![De kaart met negen steden](kaart.svg)

**Afstandstabel** (één hokje is één afstandseenheid op de kaart)

| | A | B | C | D | E | F | G | H | I |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **A** |  | 4,1 | 1,0 | 3,2 | 5,7 | 5,1 | 5,0 | 3,6 | 6,4 |
| **B** | 4,1 |  | 4,0 | 5,0 | 3,0 | 2,2 | 3,2 | 4,5 | 5,1 |
| **C** | 1,0 | 4,0 |  | 4,1 | 5,0 | 5,4 | 4,2 | 4,5 | 7,1 |
| **D** | 3,2 | 5,0 | 4,1 |  | 7,6 | 4,5 | 7,3 | 1,0 | 4,1 |
| **E** | 5,7 | 3,0 | 5,0 | 7,6 |  | 5,1 | 1,0 | 7,3 | 8,1 |
| **F** | 5,1 | 2,2 | 5,4 | 4,5 | 5,1 |  | 5,4 | 3,6 | 3,0 |
| **G** | 5,0 | 3,2 | 4,2 | 7,3 | 1,0 | 5,4 |  | 7,1 | 8,2 |
| **H** | 3,6 | 4,5 | 4,5 | 1,0 | 7,3 | 3,6 | 7,1 |  | 3,2 |
| **I** | 6,4 | 5,1 | 7,1 | 4,1 | 8,1 | 3,0 | 8,2 | 3,2 |  |

## Opdracht 1: zoek een korte ronde (in de les, voor de uitleg)

Begin en eindig in A, bezoek elke stad één keer. Je hebt twee minuten.

**1a.** Schrijf je route als letters: A, ......................................, A

**1b.** Tel de afstanden uit de tabel op. Lengte: ................

## Opdracht 2: de rugzak met een gulzige regel (in de les)

Rugzak van 10 kilo uit G1.4.

| voorwerp | kg | punten | punten per kilo |
| --- | --- | --- | --- |
| tent | 4 | 9 | |
| slaapzak | 3 | 7 | |
| kookset | 2 | 5 | |
| eten | 3 | 8 | |
| waterfles | 2 | 6 | |
| regenjas | 1 | 4 | |
| camera | 1 | 5 | |
| boek | 2 | 3 | |

**2a.** Vul de laatste kolom in (punten gedeeld door kilo, op twee decimalen).

**2b.** Neem steeds het voorwerp met de meeste punten per kilo, zolang het nog past. Schrijf op wat je meeneemt, het gewicht en de punten.

**2c.** De beste rugzak heeft 30 punten. Hoeveel procent van het beste heb jij?

## Opdracht 3: de gulzige route, vanaf een andere stad

**3a.** Voer de gulzige regel uit vanaf stad E: ga steeds naar de dichtstbijzijnde stad die je nog niet had. Schrijf de route op.

**3b.** Hoe lang is de ronde (met de terugweg naar E)?

**3c.** De beste ronde is 21,8. Hoeveel procent langer is jouw ronde?

**3d.** Een klasgenoot begint in H en krijgt de route H, D, A, C, B, F, I, E, G, terug naar H. Hoe lang is die ronde, en hoeveel procent langer dan de beste?

## Opdracht 4: hoe goed is goed genoeg?

| Probleem | Regel | Uitkomst | Beste | Hoeveel procent van, of langer dan, het beste? |
| --- | --- | --- | --- | --- |
| rugzak | meeste punten eerst | 24 punten | 30 punten | a |
| rugzak | meeste punten per kilo | 28 punten | 30 punten | b |
| negen steden | gulzig vanaf A | 28,3 | 21,8 | c |
| negen steden | gulzig vanaf H | 30,5 | 21,8 | d |

**4a.** Vul a tot en met d in. Zeg erbij of het "van het beste" of "langer dan het beste" is.

**4b.** Bij 20 steden kan niemand alle rondes proberen. Hoe kun je dan toch zeggen of je route goed is?

## Opdracht 5: kruisingen weghalen

Teken de route van opdracht 3d (H, D, A, C, B, F, I, E, G) op de kaart.

**5a.** De kanten C–B en G–H kruisen. Haal ze weg en maak er twee nieuwe van door het stuk ertussen om te keren. Welke route krijg je? Hoe lang is hij?

**5b.** In die nieuwe route kruisen E–I en F–B. Ruil ze. Welke route krijg je, hoe lang is hij, en zie je nog een kruising?

**5c.** Is dit de beste route? Hoeveel procent langer is hij dan 21,8? Wat zegt dit over "geen kruisingen meer"?

## Opdracht 6 (vwo): wanneer gaat gulzig mis?

**6a.** Een rugzak van 10 kilo. Voorwerp X: 6 kg, 10 punten. Voorwerp Y: 5 kg, 8 punten. Voorwerp Z: 5 kg, 8 punten. Wat levert "meeste punten per kilo" op? Wat is de beste rugzak? Hoeveel procent van het beste is dat?

**6b.** De gulzige route bekijkt bij 1000 steden ongeveer 1000 × 1000 afstanden. De computer doet 10⁹ stappen per seconde. Hoe lang duurt dat?

**6c.** Alle routes proberen bij 25 steden: 24!/2 routes, ongeveer 3,1 × 10²³. Hoeveel jaar bij 10⁹ routes per seconde (neem 3 × 10⁷ seconden per jaar)?

## Opdracht 7 (huiswerk, met een computer): `rondes.py`

Open `rondes.py` (staat in de digitale leeromgeving). Het programma bouwt de gulzige route, probeert alle routes en vergelijkt.

**7a.** Draai het. Klopt de uitkomst met wat je op papier vond?

**7b.** Maak onderaan een lus `for begin in steden:` die de gulzige route vanaf elke stad uitrekent en de lengte print. Welke begin geeft de kortste?

**7c.** Hoeveel gulzige routes zijn even kort als de beste? Wat zou je met dit idee kunnen doen bij 20 steden, zonder alles te proberen?

## Exit-ticket (inleveren bij de deur)

1. Je staat in H. Nog niet bezocht: B 4,5, D 1,0, F 3,6. Waar gaat de gulzige regel heen?
2. Gulzig 24, het beste is 30. Hoeveel procent van het beste?
3. Je haalt een kruising weg. Wat gebeurt er met de lengte? Wanneer stop je?
