# Antwoorden G2.1: Wat is rekenen? De Turingmachine

Alle uitkomsten zijn met een simulator in Python nagerekend (ook `turing.py`).

## Opdracht 0

**0a.** (T1) `11111`: vijf enen (de band is daarna 1 1 1 1 1 met lege vakjes aan beide kanten).

**0b.** (T1) 8 stappen. Het verloop (toestand voor de stap, wat de kop las): q0 las 1, q0 las 1, q0 las 1, q0 las + (schrijft 1, naar q1), q1 las 1, q1 las 1, q1 las leeg (naar q2, links), q2 las 1 (schrijft leeg, naar stop).

**0c.** (T2) 3 + 2 = 5, in streepjes: drie enen en twee enen worden vijf enen. Belangrijker: de machine wist niet dat het optellen was.

Veelgemaakte fouten: de plus wordt niet vervangen door een 1 (dan eindigt de strook op 111+11 met een gat), of de laatste 1 wordt niet gewist (zes enen: 3 + 3). Een leerling die de toestand niet bijhoudt, kiest de verkeerde rij: laat hem de toestand op de kop schrijven.

## Opdracht 1

**1a.** (T1) Strook 1+11.

| stap | toestand | de kop leest | schrijft | ga | nieuwe toestand | band daarna |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | q0 | 1 | 1 | → | q0 | 1+11 |
| 2 | q0 | + | 1 | → | q1 | 1111 |
| 3 | q1 | 1 | 1 | → | q1 | 1111 |
| 4 | q1 | 1 | 1 | → | q1 | 1111 |
| 5 | q1 | _ | _ | ← | q2 | 1111 |
| 6 | q2 | 1 | _ | → | stop | 111 |

**1b.** (T1) `111` na 6 stappen (1 + 2 = 3).

## Opdracht 2

**2a.** (T1) Strook 11+11.

| stap | toestand | de kop leest | schrijft | ga | nieuwe toestand | band daarna |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | q0 | 1 | 1 | → | q0 | 11+11 |
| 2 | q0 | 1 | 1 | → | q0 | 11+11 |
| 3 | q0 | + | 1 | → | q1 | 11111 |
| 4 | q1 | 1 | 1 | → | q1 | 11111 |
| 5 | q1 | 1 | 1 | → | q1 | 11111 |
| 6 | q1 | _ | _ | ← | q2 | 11111 |
| 7 | q2 | 1 | _ | → | stop | 1111 |

**2b.** (T1) `1111` na 7 stappen: 2 + 2 = 4.

## Opdracht 3

**3a tot en met 3d.** (T2) Elke strook is een nieuwe situatie.

| Strook | stop of vast? | na hoeveel stappen? | band na afloop |
| --- | --- | --- | --- |
| a  + | stop | 3 | leeg (0 + 0 = 0): q0 leest +, schrijft 1, q1 leest leeg, q2 leest 1 en wist hem |
| b  111 | vast | 3 | 111 (q0 leest een leeg vakje: geen regel) |
| c  1*1 | vast | 1 | 1*1 (q0 leest *: geen regel) |
| d  11+ | stop | 5 | 11 (2 + 0 = 2) |

**3e.** (I) `q0 _ _ ← stop` (of `→`; de richting maakt hier niet uit). De machine stopt dan bij een leeg vakje in q0 en laat de enen staan. Let op: dit verandert ook wat de machine doet bij een strook zonder plus; dat is geen optellen meer. Wie het opmerkt, heeft goed nagedacht.

## Opdracht 4

**4a.** (T1)

| niveau | wat je opschrijft | werk voor 2 + 2 |
| --- | --- | --- |
| Python | `print(2 + 2)` | 1 opdracht |
| machinetaal | LAAD 7, TEL 8, BEWAAR 9, STOP (cel 7 en 8 bevatten 2) | 4 opdrachten |
| Turingmachine | 11+11 wordt 1111 | 7 stappen (opdracht 2) |

**4b.** (T2) Python (een hoog niveau): kort, leesbaar en je hoeft de stappen niet zelf te bedenken; de uitvoerder kent getallen en optellen al.

**4c.** (I) De machine is zo klein en eenvoudig dat je er precies over kunt redeneren: wat kan hij en wat niet. Dat kan bij een volledige computer niet, want die heeft te veel onderdelen. Daarom is het het standaardmodel van rekenen (Turing, 1936). Een leerling die alleen "omdat het de eerste was" schrijft, heeft het kleine-en-precieze nog niet.

## Opdracht 5 (vwo)

**5a.** (T2) 3 + 2: a + b + 3 = 8 (opdracht 0). 1 + 2: 6 (opdracht 1). 2 + 2: 7 (opdracht 2). Reden: a keer lezen en lopen, één keer de plus, b keer lezen, één keer het lege vakje, één keer het wissen.

**5b.** (I) 1000 + 1000: 2003 stappen. Verdubbelen van a en b geeft ongeveer twee keer zoveel stappen: lineair (G1.1 en B1.7), want het aantal stappen is a + b + 3.

**5c.** (I) Voor wat je kunt uitrekenen niet: een computer die direct bij elk vakje kan, doet hetzelfde als een machine die erheen loopt, alleen sneller. Voor het aantal stappen wel: de machine moet een afstand lopen. Dit is de gedachte achter de stelling van Church en Turing: elke berekening die je met een algoritme kunt beschrijven, kan een Turingmachine ook doen. Het is een these, geen bewezen stelling.

## Opdracht 6 (huiswerk)

**6a.** (T1) `band na afloop: 11111__ na 8 stappen`. Er staan twee lege vakjes (`_`) achter de enen: de laatste 1 is gewist en er is één vakje bijgekomen aan de rechterkant.

**6b.** (T1) 2 + 3: `11111__` na 8 stappen (2 + 3 + 3).

**6c.** (T2) De melding is "Vast: geen regel voor q0 en _" en het programma geeft de band terug met de enen en de stappen.

**6d.** (T2)

```python
omkeren = {
    "q0": {"0": ["1", "rechts", "q0"], "1": ["0", "rechts", "q0"], "_": ["_", "links", "stop"]},
}
```

Test op `["1", "0", "1", "1"]` geeft `0100_` na 5 stappen. De richting bij de stop-regel maakt niet uit. Fout: een regel voor `_` vergeten (de machine loopt vast na 4 stappen).

## Exit-ticket

1. (T1) `11`, na 5 stappen (doel 1). Veelgemaakte antwoorden: `111` (de laatste 1 niet gewist), `1+1` (alleen gekeken) en 4 of 6 stappen (een stap te weinig of te veel geteld).
2. (T1) "In q1, bij een 1: schrijf een 1, ga naar rechts, blijf in q1." Past er geen regel, dan loopt de machine vast (doel 2). Veelgemaakte antwoorden: "dan stopt de machine" (stop en vastlopen verward) en een regel die bij een andere toestand hoort.
3. (T2) Bijvoorbeeld: `print(3 + 2)` is één opdracht en de uitvoerder kent optellen; de machine heeft er acht kleine stappen voor en hoeft niets van getallen te kennen (doel 3). Antwoorden als "de machine is trager" zijn niet fout, maar beantwoorden de vraag over niveaus niet.

## Controlemomenten in het deck (voor de docent)

- Moment 1 (slide 11): rij 3, q1 1 1 → q1: antwoord D.
- Moment 2 (slide 13): na twee stappen is de band 111 en de toestand q1: antwoord B.
- Moment 3 (slide 15): 1111 loopt vast na 4 stappen: antwoord A.
- Moment 4 (slide 17): op het laagste niveau meer en kleinere stappen: antwoord B.
- Moment 5 (slide 18): na stap 6 staat er 111 en is de machine in stop.
