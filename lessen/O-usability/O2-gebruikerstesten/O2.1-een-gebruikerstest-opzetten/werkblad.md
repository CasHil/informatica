# Werkblad O2.1: Een gebruikerstest opzetten

Naam: ............................................  Klas: ..............

**Dit leer je.** Je maakt een plan om mensen een app te laten uitproberen, zonder iets te verklappen.

> **Fietsklik.** Met de app Fietsklik huur je een deelfiets bij een station. Het scherm "Fiets huren" is nieuw. De app is voor mensen die voor het eerst in een stad zijn, zoals bezoekers en toeristen, en die de app nog nooit gebruikten. Een testplan heeft vijf vakken: **vraag, testers, taak, draaiboek** (wat je tegen elke tester zegt) en **proefronde** (een test vooraf met één persoon).

## Opdracht 1: schrijf de taak

Je wilt morgenochtend om acht uur een fiets bij het station. Schrijf een taak voor de tester: een doel in een situatie, zonder woorden van het scherm.

...............................................................................................

...............................................................................................

Controleer: staat er een doel en een situatie in? En geen woord van een knop of menu, zoals huur, reserveer of scan? Het woord fiets mag wel.

## Opdracht 2: het testplan van Fietsklik

**a.** Schrijf de testvraag. Zet erin: wie, welke taak, wanneer het gelukt is en bij hoeveel testers.

Havo mag deze zin invullen: Kunnen ............................................ binnen ............ zonder hulp ............................................? Gelukt bij ............ van de ............ testers.

...............................................................................................

**b.** Schrijf op wie je test.

Wie: ...............................................................

Hoeveel: ..........................................................

Waar vind je ze: ...................................................

**c.** Je vindt die testers niet. Met wie test je dan wel, en wat schrijf je daarover in je verslag?

...............................................................................................

**d.** Schrijf de taak die je aan de tester geeft. Je mag je taak van opdracht 1 gebruiken.

...............................................................................................

**e.** Schrijf het draaiboek: vier zinnen die je tegen elke tester precies hetzelfde zegt. Havo mag beginnen met: "Ik test de app, niet jou."

1. ...............................................................................................
2. ...............................................................................................
3. ...............................................................................................
4. ...............................................................................................

**f.** Met wie doe je de proefronde? Noem twee dingen die je ervan wilt leren.

...............................................................................................

...............................................................................................

## Opdracht 3: hoeveel testers? (vwo)

Ziet één tester een probleem met kans p, dan vinden n testers het met kans 1 − (1 − p)^n. Gemiddeld is p = 0,31, maar niet elk probleem is even makkelijk te vinden.

**a.** Vul de tabel in voor n = 5. Rond af op hele procenten.

| probleem | p | kans dat 5 testers het vinden |
| --- | --- | --- |
| zit op het beginscherm: bijna iedereen ziet het | 0,50 | |
| een gemiddeld probleem | 0,31 | 84% |
| zit achter iets wat je zelden doet: 1 op de 10 testers ziet het | 0,10 | |

**b.** Wat betekent je tabel voor de zin "vijf testers is genoeg"? Schrijf het op in één zin.

...............................................................................................

**c.** Dit Python-programma zoekt hoeveel testers je minstens nodig hebt om een probleem met kans `p` met een kans van minstens 0,8 te vinden:

```python
p = 0.31
n = 1
while 1 - (1 - p) ** n < 0.8:
    n = n + 1
print(p, n)
```

Voorspel eerst wat dit programma print: ............ Draai het daarna om te controleren. Pas het daarna aan met een `for`-lus zodat het hetzelfde print voor `p = 0.5`, `0.31`, `0.1` en `0.05`.

## Opdracht 4: een proefronde thuis

Doe de proefronde met iemand thuis, zonder app, op papier:

1. Lees je vier zinnen uit het draaiboek voor.
2. Geef je taak van opdracht 2d en vraag: "Wat zou je gaan doen?"
3. Schrijf op wat je ziet en hoort: waarnemingen, geen oordelen.

Wat verander je daarna aan je testplan? Noem twee dingen.

...............................................................................................

...............................................................................................

## Opdracht 5: kan een taak toch mislukken? (extra)

**a.** Bestaat er een taak met een doel en zonder schermwoorden die je test toch verpest? Schrijf er een.

...............................................................................................

**b.** Wat gaat er mis, en hoe had de proefronde dat kunnen laten zien?

...............................................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Begin met "Je ..." en vertel wat de tester wil en waarom juist dan.
- **Opdracht 2, hint 1.** Kijk in het kader voor wie de app bedoeld is. Dat heb je nodig bij a en b.
- **Opdracht 2, hint 2.** Bij e: wat wil jij zelf horen voordat iemand meekijkt terwijl je iets probeert?
- **Opdracht 3, hint 1.** Vul bij a voor p het getal uit de rij in en reken eerst 1 − p uit.
- **Opdracht 3, hint 2.** Bij c: volg de lus met n = 1, 2, 3 en schrijf steeds de kans op.
- **Opdracht 4, hint 1.** Schrijf tijdens de proef alleen op wat de ander doet en letterlijk zegt.
- **Opdracht 5, hint 1.** Lees je taak eens als iemand die je bedoeling niet kent. Wat zou die allemaal kunnen doen?
