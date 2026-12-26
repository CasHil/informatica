# Antwoorden E1.3: Hoe een processor je programma uitvoert

## Opdracht 1

**a.** (T1) LAAD 8 geeft A = 7; TEL 9 geeft 7 + 5 = 12; AFTREK 10 geeft 12 - 3 = 9; BEWAAR 11 zet 9 in cel 11. Antwoord: **9**.

**b.** (T1) A = 9; 9 + 4 = 13; 13 - 6 = 7; cel 11 wordt **7**.

**c.** (T1) Het getal waarmee je rekent (A) en het nummer van de cel met de volgende opdracht (de teller). Wie ook de opdracht zelf of de stand van het geheugen opschrijft, heeft het ook goed.

**d.** (T2) Acht keer: vijf keer voor een opdracht (cel 0 tot en met 4, STOP meegeteld) en drie keer voor een getal (cel 8, 9 en 10). Daarnaast één keer "Zet 9 in cel 11." Meer dan de helft van het verkeer met het geheugen is dus opdrachten ophalen.

## Opdracht 2

**a.** (T1)

| stap | opdracht (uit cel) | teller na ophalen | teller na uitvoeren | A | wat verandert er in het geheugen? |
| --- | --- | --- | --- | --- | --- |
| 1 | LAAD 7 (cel 0) | 1 | 1 | 6 | |
| 2 | TEL 7 (cel 1) | 2 | 2 | 12 | |
| 3 | SPRING 4 (cel 2) | 3 | 4 | 12 | |
| 4 | BEWAAR 9 (cel 4) | 5 | 5 | 12 | cel 9 wordt 12 |
| 5 | STOP (cel 5) | 6 | 6 | 12 | |

Veelgemaakte fouten: bij stap 3 teller 3 na uitvoeren (de sprong vergeten); bij stap 4 teller 4 na ophalen (de +1 vergeten); LAAD 8 toch uitvoeren, dan komt er 50 in cel 9.

**b.** (T1) 12.

**c.** (T2) LAAD 8 in cel 3. De sprong zet de teller op 4, dus cel 3 wordt nooit opgehaald.

## Opdracht 3

**a.** (T1)

| stap | opdracht | teller na ophalen | A |
| --- | --- | --- | --- |
| 1 | LAAD 8 | 1 | 5 |
| 2 | TEL 8 | 2 | 10 |
| 3 | TEL 8 | 3 | 15 |
| 4 | BEWAAR 9 | 4 | 15 |
| 5 | STOP | 5 | 15 |

**b.** (T1) 15.

**c.** (T1) 5 (cel 0 tot en met 4).

**d.** (T2) 7, want 3 × 7 = 21.

## Opdracht 4

**a.** (I) 0. BEWAAR 10 staat vooraan, toen A nog 0 was. Daarna rekent de machine 12 + 5 = 17 uit, maar die uitkomst wordt niet bewaard. Kim moet BEWAAR 10 na TEL 9 zetten: LAAD 8, TEL 9, BEWAAR 10, STOP. Dan komt er 17 in cel 10.

**b.** (T2) cel 0: LAAD 8, cel 1: AFTREK 9, cel 2: BEWAAR 10, cel 3: STOP. Cel 10 wordt 7. Dit is Kims verbeterde programma met AFTREK in plaats van TEL.

## Opdracht 5

**a.** (I) **8**. Ronde 1: A = 1, dan 2, cel 8 wordt 2. Ronde 2: cel 8 wordt 4. Ronde 3: cel 8 wordt 8.

**b.** (I) Nee. SPRING 0 gaat altijd terug naar het begin, dus cel 4 wordt nooit opgehaald. Cel 8 blijft verdubbelen (16, 32, …).

**c.** (I) Een sprong die alleen springt als iets waar is, bijvoorbeeld "spring als A 0 is". In Python lijkt dat op `if` of `while`.

**d.** (I) De teller haalt het getal op alsof het een opdracht is. De machine doet dan iets wat niemand bedoeld heeft. Wie een getal kan schrijven op een plek waar later een opdracht wordt opgehaald, bepaalt dus wat de processor doet; zo werken sommige aanvallen. Een goed antwoord noemt dat de processor het verschil tussen opdracht en getal alleen kent via de teller.

## Opdracht 6

**a.** (T1)

```text
A: 9 teller: 5
9
```

**b.** (T2) Ja: dezelfde opdrachten en dezelfde getallen (7, 5, 3). De teller staat op 5, omdat STOP in cel 4 stond en de teller bij het ophalen één verder ging.

**c.** (T1) 10 + 5 - 3 = 12:

```text
A: 12 teller: 5
12
```

**d.** (I) De teller blijft 0. De machine haalt steeds cel 0 op (LAAD 8) en komt nooit bij STOP. Het programma stopt niet en print niets.

## Opdracht 7

**a.** (R) De besturing haalt de opdracht op en bepaalt wat er gebeurt. De rekeneenheid rekent, bijvoorbeeld optellen en aftrekken.

**b.** (R) Allebei in het werkgeheugen, in dezelfde rij cellen. Handig: een ander programma draaien is alleen andere inhoud in het geheugen zetten; de machine blijft hetzelfde. Dit heet de Von Neumann-architectuur.

**c.** (I) Opdrachten en getallen gaan over dezelfde bus. De processor kan niet tegelijk een opdracht ophalen en een getal lezen, dus soms wacht hij. Dat knelpunt heet de Von Neumann-bottleneck.

**d.** (I) Winst: de processor kan tegelijk een opdracht ophalen en een getal lezen. Moeilijker: een programma is dan niet meer gewoon gegevens. Een nieuw programma laden kost een aparte weg. Ook kun je de ruimte niet vrij verdelen tussen opdrachten en getallen. Dit heet de Harvard-architectuur.

## Exit-ticket

1. (R) Doel 1. Ophalen, decoderen, uitvoeren. De teller wijst naar de cel met de volgende opdracht en gaat bij het ophalen één verder.
2. (T1) Doel 2. LAAD 5: A = 4; TEL 5: A = 8; BEWAAR 6: cel 6 wordt 8. Veelgemaakte antwoorden: 4 (de TEL vergeten) en 9 (4 + 5: het adres als getal).
3. (T1) Doel 3. De teller wordt 7; de volgende opdracht komt uit cel 7. Veelgemaakte fout: "naar de volgende cel".
4. Eigen antwoord.
