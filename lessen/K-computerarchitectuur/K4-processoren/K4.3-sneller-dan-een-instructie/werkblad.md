# Werkblad K4.3: Snellere processors: pijplijn en meer kernen

Naam: ............................................  Klas: ..............

**Dit leer je.** Je rekent uit hoe een processor sneller klaar is door slim te plannen.

## Opdracht 1: Plan de wasserette

Werk samen met je buur. Er zijn vier ladingen was. Elke lading wordt eerst **gewassen** (W), dan **gedroogd** (D), dan **opgevouwen** (O). Elke stap duurt een uur. Er is één wasmachine, één droger en één persoon die opvouwt. Elk van de drie doet één lading tegelijk.

**a.** Plan het zo dat alles zo snel mogelijk klaar is. Schrijf in elk uur de letter van de stap. Laat een vak leeg als er niets gebeurt.

| | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| lading 1 | | | | | | | | | | | | |
| lading 2 | | | | | | | | | | | | |
| lading 3 | | | | | | | | | | | | |
| lading 4 | | | | | | | | | | | | |

**b.** Hoeveel uur duurt jouw planning? ........

**c.** Hoeveel uur duurt het als je elke lading helemaal afmaakt voordat je aan de volgende begint? ........

**d.** Schrijf op wat de wasmachine in uur 5 doet.

.................................................................................................

**e.** Je hebt 10 ladingen. Hoeveel uur duurt het met jouw planning? ........

## Opdracht 2: Tel de klokslagen van een lus

> **De pijplijn.** Elke stap van een instructie (ophalen, decoderen, uitvoeren) kost een klokslag. Een sprong die de machine neemt, kost 2 klokslagen extra. Dan geldt:
>
> **klokslagen = instructies + 2 + 2 × genomen sprongen**
>
> Een genomen sprong is een sprong waarbij de machine echt naar een andere cel gaat.

Dit is het productprogramma met de lus, uit de les over sprongen en lussen. In cel 13 staat het aantal en in cel 15 het getal. Cel 14 bevat 1. De uitkomst komt in cel 12.

| cel | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **getal** | 113 | 1008 | 314 | 413 | 112 | 215 | 412 | 500 | 0 |
| **instructie** | LAAD 13 | SPRING0 8 | AFTREK 14 | BEWAAR 13 | LAAD 12 | TEL 15 | BEWAAR 12 | SPRING 0 | STOP |

`SPRING 0` springt altijd naar cel 0. `SPRING0 8` springt alleen naar cel 8 als A nul is.

Bij 4 keer 2 is het aantal 2 en het getal 4. De machine voert dan 19 instructies uit.

**a.** Schrijf elke sprong op die de machine bij 4 keer 2 neemt (van welke cel naar welke cel).

.................................................................................................

**b.** Reken uit hoeveel klokslagen 4 keer 2 kost. ........

**c.** Reken uit hoeveel klokslagen het zonder pijplijn kost (3 per instructie). ........

Bij 7 keer 3 is het aantal 3 en het getal 7. De machine voert dan 27 instructies uit.

**d.** Hoeveel sprongen neemt de machine bij 7 keer 3? ........

**e.** Reken uit hoeveel klokslagen 7 keer 3 kost. ........

## Opdracht 3: Teken het tijdschema van een sprong

Dit stukje programma staat in cel 0 tot en met 6:

| cel | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **instructie** | LAAD 13 | SPRING 4 | AFTREK 14 | BEWAAR 13 | TEL 15 | BEWAAR 12 | STOP |

De machine voert cel 0, 1, 4, 5 en 6 uit. Cel 1 springt naar cel 4.

Teken het tijdschema. Schrijf in elk vak O (ophalen), D (decoderen) of U (uitvoeren). Zet een X in elk vak van een instructie die de machine ophaalt of decodeert en daarna weggooit.

| | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| cel 0 LAAD 13 | | | | | | | | | |
| cel 1 SPRING 4 | | | | | | | | | |
| cel 2 AFTREK 14 | | | | | | | | | |
| cel 3 BEWAAR 13 | | | | | | | | | |
| cel 4 TEL 15 | | | | | | | | | |
| cel 5 BEWAAR 12 | | | | | | | | | |
| cel 6 STOP | | | | | | | | | |

**a.** Hoeveel klokslagen duurt het stukje volgens je schema? ........

**b.** Controleer je antwoord met de formule van opdracht 2. ........

**c.** Hoeveel klokslagen zou het zonder pijplijn duren? ........

**d.** Hoeveel klokslagen zou het met pijplijn maar zonder sprong duren (dezelfde 5 instructies achter elkaar)? ........

## Opdracht 4: Verdeel taken over kernen

Er zijn vijf rekentaken:

- P = 8 − 3
- Q = 2 × 6
- R = 7 + 1
- S = P + Q
- T = S + R

Elke taak kost één tijdvak. Een taak mag pas beginnen als de taken waarop hij wacht klaar zijn.

**a.** Schrijf op welke taken op welke andere taken wachten.

.................................................................................................

**b.** Hoeveel tijdvakken kost het met één kern? ........

**c.** Verdeel de taken over twee kernen. Schrijf per tijdvak op welke taken je doet.

.................................................................................................

**d.** Hoeveel tijdvakken kost het met 100 kernen? ........

**e.** Leg uit waarom het niet sneller kan dan je antwoord bij d.

.................................................................................................

## Opdracht 5: Reken met een processor die gokt (verdieping)

> **Gokken.** De machine gokt bij elke SPRING dat hij springt, en bij elke SPRING0 dat hij niet springt. Klopt de gok, dan kost de sprong niets extra. Klopt de gok niet, dan kost hij 2 klokslagen. Neem aan dat de machine al bij het ophalen ziet dat het een sprong is, en waarheen.

Gebruik het programma van opdracht 2.

**a.** Bij welke sprong gokt de machine bij 4 keer 2 fout? .................................

**b.** Hoe vaak gokt de machine bij 4 keer 2 fout? ........

**c.** Reken uit hoeveel klokslagen 4 keer 2 nu kost. Zonder gokken waren het er 27. ........

**d.** Reken uit hoeveel klokslagen 7 keer 3 nu kost. Zonder gokken waren het er 37. ........

**e.** Een lus gaat 100 keer rond. Hoe vaak gokt de machine fout? ........

**f.** Leg uit waarom deze gok slim is voor lussen.

.................................................................................................

## Opdracht 6: Reken klokslagen uit met Python

De lijst `spoor` bevat de cellen die de machine achter elkaar uitvoert. Voor 4 keer 2 is dat `[0, 1, 2, 3, 4, 5, 6, 7, 0, 1, 2, 3, 4, 5, 6, 7, 0, 1, 8]`. De machine heeft gesprongen als de volgende cel niet `spoor[i] + 1` is.

```python
def klokslagen(spoor):
    sprongen = 0
    for i in range(len(spoor) - 1):
        if spoor[i + 1] != ....:
            sprongen = ....
    return len(spoor) + 2 + 2 * ....
```

**a.** Maak de functie af.

**b.** Voorspel wat `klokslagen([0, 1, 4, 5, 6])` geeft. Controleer het daarna met Python. ........

**c.** Het spoor voor 7 keer 3 is `list(range(8)) * 3 + [0, 1, 8]` (`* 3` herhaalt de lijst 0 tot en met 7 drie keer). Wat geeft `klokslagen` ervoor? Vergelijk met opdracht 2e. ........

**d.** Een lus gaat 10 keer rond: `list(range(8)) * 10 + [0, 1, 8]`. Hoeveel klokslagen kost dat? ........

**e.** Hoeveel klokslagen kost dezelfde lus zonder pijplijn (3 per instructie)? ........

**f.** Hoeveel keer sneller is de pijplijn? ........

## Opdracht 7: hoeveel keer sneller kan de lus worden? (extra)

De lus van opdracht 2 gaat n keer rond. De machine voert dan 8n + 3 instructies uit.

**a.** Schrijf de klokslagen met pijplijn op als formule met n, zonder gokken.

.................................................................................................

**b.** Bestaat er een n waarbij de pijplijn minstens 2,5 keer sneller is dan geen pijplijn? Leg uit.

.................................................................................................

**c.** Beantwoord vraag b nog een keer voor de gokkende processor van opdracht 5.

.................................................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Kijk per uur welke van de drie niets doet.
- **Opdracht 1, hint 2.** Wanneer is de wasmachine weer vrij? Wat kan dan al?
- **Opdracht 2, hint 1.** Een sprong telt alleen als de machine echt naar een andere cel gaat.
- **Opdracht 2, hint 2.** Loop de lus na. Kijk bij `SPRING0 8` of A nul is.
- **Opdracht 3, hint 1.** Elke klokslag haalt de machine de volgende cel op. Ook na de sprong?
- **Opdracht 3, hint 2.** Zoek de klokslag waarin `SPRING 4` wordt uitgevoerd. Welke cellen zitten er dan al achter?
- **Opdracht 4, hint 1.** Kijk bij elke taak of er een letter van een andere taak in staat.
- **Opdracht 4, hint 2.** Welke taken hoeven op niets te wachten, en welke daarvan houden een andere taak op?
- **Opdracht 5, hint 1.** Loop de sprongen van opdracht 2 na. Wat gokt de machine, wat gebeurt er echt?
- **Opdracht 5, hint 2.** Alleen een foute gok telt mee als sprong in de formule.
- **Opdracht 6, hint 1.** Vergelijk de volgende cel met `spoor[i] + 1`.
- **Opdracht 6, hint 2.** Wat moet er met `sprongen` gebeuren als die twee verschillen?
- **Opdracht 7, hint 1.** Hoe vaak springt de machine bij 2 rondes, en bij 3 rondes?
- **Opdracht 7, hint 2.** Reken de factor uit bij n = 2, n = 10 en n = 100.
