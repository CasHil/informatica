# Antwoorden L1.4: Wat gebeurt er als het druk wordt?

Alle tabellen zijn met een kort Python-programma nagerekend (de router en de afzenders van opdracht 6).

## Opdracht 1

**a.** (T1) Router 3 per tik, 5 plekken, binnen 5, 5, 5, 2, 2, 2.

| tik | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| komt binnen | 5 | 5 | 5 | 2 | 2 | 2 |
| valt weg | 0 | 2 | 2 | 0 | 0 | 0 |
| verstuurd | 3 | 3 | 3 | 3 | 3 | 2 |
| blijft in de rij | 2 | 2 | 2 | 1 | 0 | 0 |
| wachttijd (tikken) | 1 | 1 | 1 | 1 | 0 | 0 |

Totaal weggevallen: **4**.

Uitwerking van tik 2: de rij heeft 2 van 5 plekken, dus plek voor 3. Van de 5 passen er 3, dus 2 vallen weg. De rij is dan 5, de router stuurt 3, er blijven 2. De wachttijd is (5 min 1) gedeeld door 3 is 1 (naar beneden afgerond). In tik 4 past alles (2 + 2 = 4); er blijft 1 over, wachttijd (4 min 1) gedeeld door 3 is 1. In tik 5 staan er 3 (1 + 2) en gaan ze allemaal weg: wachttijd 0. In tik 6 stuurt de router maar 2, want er zijn er maar 2.

Veelgemaakte fouten: het verlies in tik 2 en 3 vergeten omdat de rij na het versturen niet vol is (de volgorde: eerst binnen, dan wegvallen); de pakketjes in de rij bij het verlies meetellen.

**b.** (T1) Router 2 per tik, 4 plekken, binnen 3 per tik.

| tik | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| komt binnen | 3 | 3 | 3 | 3 | 3 | 3 |
| valt weg | 0 | 0 | 1 | 1 | 1 | 1 |
| verstuurd | 2 | 2 | 2 | 2 | 2 | 2 |
| blijft in de rij | 1 | 2 | 2 | 2 | 2 | 2 |
| wachttijd (tikken) | 1 | 1 | 1 | 1 | 1 | 1 |

Vanaf tik 3 is de rij steeds even vol (2 na het versturen) en valt er elke tik 1 weg: het netwerk is in evenwicht, maar met verlies. De wachttijd verandert niet meer.

## Opdracht 2

Router 2 per tik, 6 plekken, elke afzender 1 per tik.

**a.** (T2) Met 2 afzenders komen er 2 per tik binnen en gaan er 2 uit. De rij is steeds leeg (0) en er valt niets weg.

**b.** (T2) Met 3 afzenders:

| tik | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| komt binnen | 3 | 3 | 3 | 3 | 3 | 3 |
| valt weg | 0 | 0 | 0 | 0 | 1 | 1 |
| blijft in de rij | 1 | 2 | 3 | 4 | 4 | 4 |
| wachttijd (tikken) | 1 | 1 | 2 | 2 | 2 | 2 |

Voor het eerst valt er iets weg in **tik 5**: de rij heeft dan 4 van 6 en er komen 3 bij, plek voor 2.

**c.** (T2) Met 4 afzenders valt er vanaf **tik 3** iets weg, **2 per tik**. In tik 1 is de rij 2 na het versturen, in tik 2 is die 4, dan is er plek voor 2 en vallen er 2 van de 4 weg.

**d.** (I) Met 10 plekken en 3 afzenders valt er pas in **tik 9** iets weg (de rij groeit elke tik met 1 tot 8, dan is er plek voor 2 en komen er 3). De wachttijd is dan **4 tikken** (9 pakketjes voor het laatste pakketje, 9 gedeeld door 2 is 4, naar beneden afgerond). Beter: het verlies begint later. Slechter: elk pakketje wacht langer, 4 tikken in plaats van 2. Een grotere rij stelt het verlies uit en vergroot de vertraging; het lost niet op dat er te veel binnenkomt. (Dit effect heet in de praktijk "bufferbloat"; de les gebruikt het woord niet.)

## Opdracht 3

**a.** (T2) Voorbeeld van een goed antwoord: "Een volle rij blijft vol, want er komt meer binnen dan er uitgaat. Als de afzenders het verloren pakketje opnieuw sturen, komt er nog meer bij, dus er valt nog meer weg." Het antwoord noemt dat opnieuw sturen meetelt als extra aanbod en dat de rij vol blijft. Wie schrijft "opnieuw sturen is slecht", heeft het idee nog niet: het probleem is dat er te veel wordt gestuurd. Het opnieuw sturen zelf is nodig, anders mist de ontvanger een stuk.

**b.** (T2) Er staat een wachtrij in de router die vol raakt: pakketjes moeten wachten (vertraging, het gesprek loopt achter) en als de rij vol is, valt er iets weg (verlies, het beeld hapert). Beide woorden moeten in het antwoord staan.

## Opdracht 4

Capaciteit 10, start Sam 1 en Noor 7. **a.** (T1)

| ronde | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Sam | 1 | 2 | 3 | 1 | 2 | 3 | 4 | 2 |
| Noor | 7 | 8 | 9 | 4 | 5 | 6 | 7 | 3 |
| samen | 8 | 10 | 12 | 5 | 7 | 9 | 11 | 5 |
| verlies? | nee | nee | ja | nee | nee | nee | ja | nee |

**b.** (T1) In ronde **3** en ronde **7**.

**c.** (I) Zodra het totaal boven de 10 komt, halveren beiden, en samen zakken ze ver onder de capaciteit. Daarna groeien ze langzaam (samen 2 per ronde) tot ze er weer overheen gaan.

Veelgemaakte fouten: in ronde 2 verlies noteren (10 is niet meer dan 10, het past precies); bij het halveren van 9 het antwoord 5 geven in plaats van 4 (naar beneden afgerond); in ronde 8 weer één erbij doen in plaats van de helft nemen na het verlies van ronde 7.

## Opdracht 5

**a.** (T2) Sam 4 en Noor 12, verlies: Sam 2, Noor 6, verschil 4. Weer verlies: Sam 1, Noor 3, verschil 2. Weer verlies: Sam 1 (de helft van 1 is 0, maar het blijft minstens 1), Noor 1, verschil 0.

**b.** (I) Een erbij voor beiden verandert het verschil niet (beiden tellen er 1 bij op). Halveren maakt het verschil ook de helft: het verschil tussen 12 en 4 is 8, tussen 6 en 2 is 4. Elke verliesronde halveert dus het verschil.

**c.** (I) Nee. Als beiden 1 erbij doen of 1 afhalen, blijft het verschil gelijk (behalve als iemand op 1 blijft staan). Wie veel stuurde, blijft veel sturen en wie weinig stuurde, blijft weinig. Alleen halveren, waarbij een groot getal meer daalt dan een klein getal, brengt ze samen. Dit is de reden dat de regel "één erbij, de helft bij verlies" eerlijk uitpakt.

## Opdracht 6

**a.** (T1) Het programma drukt zes regels af. De laatste is `tik 6 verstuurd 2 rij 0 verloren 4`.

```
tik 1 verstuurd 3 rij 2 verloren 0
tik 2 verstuurd 3 rij 2 verloren 2
tik 3 verstuurd 3 rij 2 verloren 4
tik 4 verstuurd 3 rij 1 verloren 4
tik 5 verstuurd 3 rij 0 verloren 4
tik 6 verstuurd 2 rij 0 verloren 4
```

**b.** (T2) Met `plekken = 8` is het verlies in totaal 1 (in tik 3), in plaats van 4. De rij is langer, dus de wachttijd van het laatste pakketje is langer: de rij is nu na tik 2 al 4 en na tik 3 5. Vergelijk opdracht 2d.

**c.** (T1) Ronde 3 drukt `3 4 10 14` af: Sam 4, Noor 10, samen 14 (meer dan 12, dus daarna halveren). De hele uitvoer:

```
1 2 8 10
2 3 9 12
3 4 10 14
4 2 5 7
5 3 6 9
6 4 7 11
7 5 8 13
8 2 4 6
```

**d.** (I) Met Yara erbij (`yara = 5`, regels `yara = max(1, yara // 2)` en `yara = yara + 1` toegevoegd, en `totaal = sam + noor + yara`) gaat het in ronde 1, 4 en 8 mis (totaal 15, 13 en 15). Met drie afzenders groeit het totaal met 3 per ronde in plaats van 2, dus het verlies komt vaker en elke afzender haalt een kleiner stuk van de verbinding. De uitvoer van de eerste acht rondes (ronde, Sam, Noor, Yara, totaal):

```
1 2 8 5 15
2 1 4 2 7
3 2 5 3 10
4 3 6 4 13
5 1 3 2 6
6 2 4 3 9
7 3 5 4 12
8 4 6 5 15
```

## Exit-ticket

1. (T1) Doel 1. De rij is na tik 1 gelijk aan **2** (4 binnen, 2 verstuurd). Het laatste pakketje heeft 3 pakketjes voor zich: 3 gedeeld door 2 is 1, dus **1 tik** wachttijd. Veelgemaakte antwoorden: rij 4 (de verstuurde pakketjes niet afgetrokken) en wachttijd 2 of 4 (pakketjes geteld in plaats van tikken).
2. (T2) Doel 2. Het opnieuw sturen telt mee als extra aanbod. Er komt dan nog meer binnen dan de router kan doorgeven, dus de rij blijft vol en er valt nog meer weg. Alleen minder sturen lost het op. Veelgemaakte antwoorden: "het helpt wel, want alles komt dan aan" en "de rij is te klein".
3. (T1) Doel 3. Bij succes **9** (één erbij). Bij verlies **4** (de helft). Veelgemaakte antwoorden: 8 of 10 bij succes, 7 of 6 bij verlies (eerst één afgehaald in plaats van gehalveerd).
