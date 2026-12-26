# Antwoorden L1.4: Drukte op het netwerk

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

**b.** (T1) **4**.

Uitwerking van tik 2: de rij heeft 2 van 5 plekken, dus plek voor 3. Van de 5 passen er 3, dus 2 vallen weg. De rij is dan 5, de router stuurt 3, er blijven 2. De wachttijd is (5 min 1) gedeeld door 3 is 1 (naar beneden afgerond). In tik 4 past alles (2 + 2 = 4); er blijft 1 over, wachttijd (4 min 1) gedeeld door 3 is 1. In tik 5 staan er 3 (1 + 2) en gaan ze allemaal weg: wachttijd 0. In tik 6 stuurt de router maar 2, want er zijn er maar 2.

Veelgemaakte fouten: het verlies in tik 2 en 3 vergeten omdat de rij na het versturen niet vol is (de volgorde is: eerst binnen, dan wegvallen), en de pakketjes in de rij bij het verlies meetellen.

**c.** (T1) Router 2 per tik, 4 plekken, binnen 3 per tik.

| tik | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| komt binnen | 3 | 3 | 3 | 3 | 3 | 3 |
| valt weg | 0 | 0 | 1 | 1 | 1 | 1 |
| verstuurd | 2 | 2 | 2 | 2 | 2 | 2 |
| blijft in de rij | 1 | 2 | 2 | 2 | 2 | 2 |
| wachttijd (tikken) | 1 | 1 | 1 | 1 | 1 | 1 |

**d.** (T2) Vanaf tik 3 is de rij steeds even vol (2 na het versturen) en valt er elke tik 1 weg: het netwerk is in evenwicht, maar met verlies. De wachttijd verandert niet meer.

## Opdracht 2

Router 2 per tik, 6 plekken, elke afzender 1 per tik.

**a.** (T2) Met 2 afzenders komen er 2 per tik binnen en gaan er 2 uit. De rij is steeds leeg (0) en er valt niets weg.

**b.** (T2) Met 5 plekken en 3 afzenders:

| tik | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| komt binnen | 3 | 3 | 3 | 3 | 3 | 3 |
| valt weg | 0 | 0 | 0 | 1 | 1 | 1 |
| blijft in de rij | 1 | 2 | 3 | 3 | 3 | 3 |
| wachttijd (tikken) | 1 | 1 | 2 | 2 | 2 | 2 |

Voor het eerst valt er iets weg in tik 4: de rij heeft dan 3 van 5 en er komen 3 bij, plek voor 2.

**c.** (T2) **Tik 3**. Na tik 1 is de rij 2, na tik 2 is die 4; in tik 3 is er plek voor 2 van de 4.

**d.** (T2) **2** per tik.

**e.** (vwo) (T2) **Tik 9**. De rij groeit elke tik met 1 tot 8; dan is er plek voor 2 en komen er 3.

**f.** (vwo) (T2) **4 tikken**: 9 pakketjes vóór het laatste, 9 gedeeld door 2 is 4, naar beneden afgerond.

**g.** (vwo) (I) Beter: het verlies begint later. Slechter: elk pakketje wacht langer, 4 tikken in plaats van 2. Een grotere rij stelt het verlies uit en vergroot de vertraging; het lost niet op dat er te veel binnenkomt. (Dit effect heet in de praktijk "bufferbloat"; de les gebruikt het woord niet.)

## Opdracht 3

**a.** (T2) Voorbeeld van een goed antwoord: "Een volle rij blijft vol, want er komt meer binnen dan er uitgaat. Als de afzenders het verloren pakketje opnieuw sturen, komt er nog meer bij, dus er valt nog meer weg." Het antwoord noemt dat opnieuw sturen meetelt als extra aanbod en dat de rij vol blijft. Wie schrijft "opnieuw sturen is slecht", heeft het idee nog niet: het probleem is dat er te veel wordt gestuurd. Het opnieuw sturen zelf is nodig, anders mist de ontvanger een stuk.

**b.** (T2) De wachtrij in de router raakt vol. Pakketjes moeten wachten (vertraging: het gesprek loopt achter), en als de rij vol is, valt er iets weg (verlies: het beeld hapert). Alle drie de woorden moeten in het antwoord staan.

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

**a.** (T2)

| | Sam | Noor | verschil |
| --- | --- | --- | --- |
| begin | 4 | 12 | 8 |
| na 1 keer verlies | 2 | 6 | 4 |
| na 2 keer verlies | 1 | 3 | 2 |
| na 3 keer verlies | 1 | 1 | 0 |

Na de derde keer blijft Sam op 1: de helft van 1 is 0, maar het is minstens 1.

**b.** (I) Niets: allebei tellen ze er 1 bij op, dus het verschil blijft gelijk.

**c.** (I) Het verschil wordt ook de helft: van 8 naar 4. Elke keer verlies halveert dus het verschil.

**d.** (I) Nee. Als beiden 1 erbij doen of 1 afhalen, blijft het verschil gelijk (behalve als iemand op 1 blijft staan). Wie veel stuurde, blijft veel sturen en wie weinig stuurde, blijft weinig. Alleen halveren, waarbij een groot getal meer daalt dan een klein getal, brengt ze samen. Dit is de reden dat de regel "één erbij, de helft bij verlies" eerlijk uitpakt.

## Opdracht 6

**a.** (T1) `tik 6 verstuurd 2 rij 0 verloren 4`.

**b.** (T1) Het programma drukt zes regels af:

```
tik 1 verstuurd 3 rij 2 verloren 0
tik 2 verstuurd 3 rij 2 verloren 2
tik 3 verstuurd 3 rij 2 verloren 4
tik 4 verstuurd 3 rij 1 verloren 4
tik 5 verstuurd 3 rij 0 verloren 4
tik 6 verstuurd 2 rij 0 verloren 4
```

**c.** (T2) Het verlies is in totaal 1 (in tik 3) in plaats van 4.

**d.** (T2) De wachttijd wordt langer, want de rij is langer: na tik 2 staat de rij op 4 en na tik 3 op 5. Vergelijk opdracht 2g.

**e.** (T1) Ronde 3 drukt `3 4 10 14` af: Sam 4, Noor 10, samen 14 (meer dan 12, dus daarna halveren). De hele uitvoer:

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

**f.** (vwo) (T2) Voeg `yara = 5` toe, maak `totaal = sam + noor + yara`, en voeg `yara = max(1, yara // 2)` en `yara = yara + 1` toe op de goede plekken.

**g.** (vwo) (I) Het gaat in ronde 1, 4 en 8 mis (totaal 15, 13 en 15). Met drie afzenders groeit het totaal met 3 per ronde in plaats van 2, dus het verlies komt vaker en elke afzender haalt een kleiner stuk van de verbinding. De uitvoer van de eerste acht rondes (ronde, Sam, Noor, Yara, totaal):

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

## Opdracht 7

**a.** (T2)

| ronde | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Sam | 2 | 1 | 1 | 2 | 1 | 2 | 3 |
| Noor | 8 | 4 | 2 | 3 | 1 | 2 | 3 |
| Yara | 8 | 8 | 8 | 8 | 8 | 8 | 8 |

Sam en Noor komen nooit hoger dan een paar pakketjes. Yara houdt er 8.

**b.** (I) Dan stuurt niemand minder. Er komen elke ronde veel meer dan 12 pakketjes aan, dus er valt steeds veel weg. Zonder afspraak die iedereen volgt, is iedereen slechter af.

**c.** (I) Bijvoorbeeld: elke zender een eigen rij geven en om de beurt uit elke rij sturen, of het eerst pakketjes weggooien van wie het meest stuurt. Goed is elk idee waarbij de router per zender kijkt.

## Exit-ticket

1. (T1) Doel 1. De rij is na tik 1 gelijk aan **4** (6 binnen, 2 verstuurd). Het laatste pakketje heeft 5 pakketjes voor zich: 5 gedeeld door 2 is 2, naar beneden afgerond, dus **2 tikken** wachttijd. Veelgemaakte antwoorden: rij 6 (de verstuurde pakketjes niet afgetrokken) en wachttijd 5 of 6 (pakketjes geteld in plaats van tikken).
2. (T2) Doel 2. Het opnieuw sturen telt mee als extra aanbod. Er komt dan nog meer binnen dan de router kan doorgeven, dus de rij blijft vol en er valt nog meer weg. Alleen minder sturen lost het op. Veelgemaakte antwoorden: "het helpt wel, want alles komt dan aan" en "de rij is te klein".
3. (T1) Doel 3. Bij succes **9** (één erbij). Bij verlies **4** (de helft). Veelgemaakte antwoorden: 8 of 10 bij succes, 7 of 6 bij verlies (eerst één afgehaald in plaats van gehalveerd).
