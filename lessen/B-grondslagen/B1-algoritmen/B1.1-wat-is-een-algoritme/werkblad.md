# Werkblad B1.1: Wat is een algoritme?

Naam: ............................................  Klas: ..............

**Dit leer je.** Je schrijft stappen zo op dat een computer ze kan uitvoeren, en controleert ze.

> **Een algoritme** is een stappenplan met drie eisen:
>
> 1. Elke stap is precies: je kunt hem maar op één manier uitvoeren.
> 2. Het werkt voor elke invoer: het geeft altijd de goede uitvoer.
> 3. Het stopt altijd.
>
> De **invoer** is waar het algoritme mee begint, de **uitvoer** is wat eruit komt. Bij een algoritme spreek je af welke invoer mag. "Elke invoer" betekent: elke invoer die mag.

Bij opdracht 1 en 4 gebruik je het wisselgeld-algoritme. De invoer is een bedrag in centen, een veelvoud van 5. In de la liggen munten van 200, 100, 50, 20, 10 en 5 cent.

1. Neem de grootste munt.
2. Zolang er nog iets terug moet:
3. &nbsp;&nbsp;&nbsp;&nbsp;Past de munt? Geef hem en trek hem af.
4. &nbsp;&nbsp;&nbsp;&nbsp;Past hij niet? Neem de volgende munt.

Een munt past als hij niet groter is dan wat er nog terug moet.

## Opdracht 1: wisselgeld voor 190 cent

Voer het wisselgeld-algoritme uit voor 190 cent. Vul een regel in voor elke munt die je bekijkt. Schrijf bij "past hij?" ja of nee. Regel 1 en 2 vul je samen met de klas in.

| | nog terug | munt in de hand | past hij? | gegeven |
| --- | --- | --- | --- | --- |
| 1 | 190 | 200 | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |
| 6 | | | | |
| 7 | | | | |
| 8 | | | | |

Uitvoer: ............................................

## Opdracht 2: algoritme of niet?

Vul de tabel onder **d** in met ja of nee. Schrijf bij nee ook de eis die ontbreekt en een invoer waarbij het misgaat. Is een stap niet precies? Schrijf dan in de laatste kolom welk woord je op meer manieren kunt uitvoeren.

**a.** Het grootste getal in een lijst vinden: kijk naar het eerste getal. Dat is het grootste.

**b.** Tot 10 tellen: begin bij 1. Tel er steeds 2 bij op. Stop als je bij 10 bent.

**c.** Je kamer opruimen: ruim alles op wat rondslingert.

**d.** Bepalen of een heel getal even is: deel het door 2. Is de rest 0, zeg dan "even". Anders zeg je "oneven".

| | algoritme? | welke eis ontbreekt? | invoer waarbij het misgaat |
| --- | --- | --- | --- |
| a | | | |
| b | | | |
| c | | | |
| d | | | |

## Opdracht 3: een ander algoritme uitvoeren

De invoer is twee hele getallen `a` en `b`, allebei groter dan 0.

1. Zolang `a` en `b` niet gelijk zijn:
2. &nbsp;&nbsp;&nbsp;&nbsp;Trek het kleinste getal af van het grootste. De uitkomst komt in de plaats van het grootste getal.
3. De uitvoer is `a`.

**a.** Vul de spoortabel in voor `a` = 12 en `b` = 18. Eén ronde is één keer stap 2. Je hebt misschien niet alle rijen nodig.

| ronde | a | b |
| --- | --- | --- |
| start | 12 | 18 |
| 1 | | |
| 2 | | |
| 3 | | |

Uitvoer: ........

**b.** (havo) Vul de spoortabel in voor `a` = 21 en `b` = 15.

| ronde | a | b |
| --- | --- | --- |
| start | 21 | 15 |
| | | |
| | | |
| | | |
| | | |

Uitvoer: ........

**c.** (vwo) Wat gebeurt er met `a` = 0 en `b` = 5? Welke eis gaat dan mis?

............................................................

**d.** (extra) Voer het algoritme uit voor 24 en 9, en voor 35 en 14. Wat rekent dit algoritme uit?

## Opdracht 4: het algoritme in Python

Tel de regels van boven af: regel 1 is `def`, regel 11 is `return`.

```python
def wisselgeld(bedrag):
    munten = [200, 100, 50, 20, 10, 5]
    terug = []
    i = 0
    while bedrag > 0:
        if munten[i] <= bedrag:
            terug.append(munten[i])
            bedrag = bedrag - munten[i]
        else:
            i = i + 1
    return terug
```

**a.** Schrijf bij elke stap de regel(s) die erbij horen.

| stap in woorden | regel(s) |
| --- | --- |
| 1. Neem de grootste munt. | |
| 2. Zolang er nog iets terug moet: | |
| 3. Past de munt? Geef hem en trek hem af. | |
| 4. Past hij niet? Neem de volgende munt. | |
| de uitvoer | |

**b.** Wat printen deze twee regels?

```python
print(wisselgeld(65))
print(wisselgeld(245))
```

Eerste regel: ....................  Tweede regel: ....................

**c.** (vwo) Leg uit wat er bij `wisselgeld(3)` gebeurt. Schrijf erbij of 3 een gewoon geval, een randgeval of ongeldige invoer is. Een randgeval is invoer die nog net mag. Ongeldige invoer mag niet.

............................................................

**d.** Typ de functie over op de computer en controleer je antwoord bij b. Schrijf op wat de functie geeft bij 0 en bij 5. Geen computer? Loop de regels met de hand na.

Bij 0: ....................  Bij 5: ....................

## Opdracht 5: pseudocode en flowchart

**Pseudocode** schrijft een algoritme op met vaste woorden zoals `ZOLANG`, `ALS` en `ANDERS`, zonder de regels van een programmeertaal. De pijl `←` betekent "wordt".

**a.** Hier staat het wisselgeld-algoritme als pseudocode, met vier gaten. Vul ze in.

```text
invoer: bedrag
i ← 0
ZOLANG ................
    ALS munten[i] ........ bedrag
        geef munten[i]
        bedrag ← ................
    ................
        i ← i + 1
uitvoer: de gegeven munten
```

> **Zo teken je een flowchart.**
>
> | vorm | betekenis |
> | --- | --- |
> | afgeronde balk | begin of einde |
> | parallellogram (scheef) | invoer of uitvoer |
> | rechthoek | een opdracht |
> | ruit | een vraag met ja en nee |
>
> Een pijl die terugloopt naar een ruit, is een herhaling.

**b.** In de flowchart van het wisselgeld is "past de munt?" een ruit. Welke regel van de pseudocode hoort bij die ruit? En welke regel hoort bij de rechthoek op de nee-tak?

Ruit: ....................  Rechthoek: ....................

**c.** Schrijf het algoritme van opdracht 3 als pseudocode, op een los papier. Tip: stap 2 heeft twee gevallen. Is `a` het grootst, of `b`?

**d.** Teken de flowchart van het algoritme van opdracht 3 op een los papier.

## Opdracht 6: andere munten (vwo)

Een ander land heeft munten van 4, 3 en 1 cent.

**a.** Verander de lijst in de functie in `[4, 3, 1]`. Welke munten geeft het algoritme bij 6 cent?

............................................................

**b.** Zoek een manier om 6 cent met minder munten te geven.

............................................................

**c.** Het doel is wisselgeld met zo weinig mogelijk munten. Leg uit welke eis het algoritme met deze munten niet haalt.

............................................................

**d.** Schrijf het algoritme van opdracht 3 als Python-functie `aftrekken(a, b)` die de uitvoer teruggeeft. Test hem met 12 en 18, en met twee getallen die al gelijk zijn. Geen computer? Schrijf de functie op papier.

## Opdracht 7: het algoritme van een video-app (extra)

Een video-app kiest welke video je hierna ziet. Daar zit een algoritme achter.

**a.** Noem drie dingen die de invoer kunnen zijn.

............................................................

**b.** Schrijf op wat de uitvoer is.

............................................................

**c.** Leg uit waarom het voor jou lastig is om te controleren of dit algoritme voor elke invoer doet wat het belooft.

............................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Kijk naar de eerste twee kolommen: hoeveel moet er nog terug, en is de munt groter?
- **Opdracht 1, hint 2.** Regel 1: 200 is groter dan 190, dus hij past niet. Op regel 2 pak je de volgende munt.
- **Opdracht 2, hint 1.** Loop de drie eisen langs: precies, elke invoer, stopt altijd.
- **Opdracht 2, hint 2.** Probeer bij a een paar lijsten uit. Klopt de uitvoer elke keer?
- **Opdracht 2, hint 3.** Schrijf bij b de getallen op die je telt.
- **Opdracht 3, hint 1.** Welk getal is nu het grootst? Alleen dat getal verandert.
- **Opdracht 3, hint 2.** Ronde 1 bij a: 18 is groter, dus `b` wordt 18 - 12.
- **Opdracht 3, hint 3.** Kijk bij d door welke getallen je 24 en 9 allebei kunt delen.
- **Opdracht 4, hint 1.** Zoek per stap het woord `while`, `if` of `else`.
- **Opdracht 4, hint 2.** Houd bij b bij wat er nog terug moet. Begin met de munt van 200.
- **Opdracht 4, hint 3.** Bij c: tel hoe vaak `i` omhoog gaat en kijk hoe lang de lijst is.
- **Opdracht 5, hint 1.** Vergelijk de pseudocode met het stappenplan bovenaan, regel voor regel.
- **Opdracht 5, hint 2.** Het eerste gat is de vraag van stap 2: wanneer ga je door?
- **Opdracht 5, hint 3.** Bij c begin je met `invoer: a, b`. Daarna komt `ZOLANG`.
- **Opdracht 6, hint 1.** Volg bij a gewoon de regels: past 4 in 6?
- **Opdracht 6, hint 2.** Bij b: schrijf op welke andere manieren je met deze munten 6 cent maakt.
- **Opdracht 6, hint 3.** Lees bij c het doel: wat moet er zo klein mogelijk zijn?
- **Opdracht 7, hint 1.** Wat weet de app van wat jij eerder deed?
- **Opdracht 7, hint 2.** Zoek bij c: wat kun jij niet zien van de app?
