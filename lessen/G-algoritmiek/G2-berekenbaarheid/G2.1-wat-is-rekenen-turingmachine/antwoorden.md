# Antwoorden G2.1: De Turingmachine: wat is rekenen?

Alle uitkomsten zijn nagerekend met `turing.py`.

## Opdracht 1

**a.** `11111`: vijf enen, met lege vakjes aan beide kanten.

**b.** 8 stappen: q0 leest drie keer een 1, q0 leest + (schrijft 1, naar q1), q1 leest twee keer een 1, q1 leest een leeg vakje (naar links, naar q2), q2 leest 1 (wist hem, naar stop).

**c.** 3 + 2 = 5, met enen: drie enen en twee enen worden vijf enen. De machine wist niet dat hij optelde.

Veelgemaakte fouten: de plus niet vervangen door een 1, of de laatste 1 niet wissen (dan staan er zes enen: 3 + 3). Wie de toestand niet bijhoudt, kiest de verkeerde rij; laat de leerling de toestand naast de strook schrijven.

## Opdracht 2

**a.**

| stap | toestand | de kop leest | schrijft | ga | nieuwe toestand | band daarna |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | q0 | 1 | 1 | → | q0 | 1+11 |
| 2 | q0 | + | 1 | → | q1 | 1111 |
| 3 | q1 | 1 | 1 | → | q1 | 1111 |
| 4 | q1 | 1 | 1 | → | q1 | 1111 |
| 5 | q1 | _ | _ | ← | q2 | 1111 |
| 6 | q2 | 1 | _ | → | stop | 111 |

**b.** `111` (1 + 2 = 3).

## Opdracht 3

**a.**

| stap | toestand | de kop leest | schrijft | ga | nieuwe toestand | band daarna |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | q0 | 1 | 1 | → | q0 | 11+11 |
| 2 | q0 | 1 | 1 | → | q0 | 11+11 |
| 3 | q0 | + | 1 | → | q1 | 11111 |
| 4 | q1 | 1 | 1 | → | q1 | 11111 |
| 5 | q1 | 1 | 1 | → | q1 | 11111 |
| 6 | q1 | _ | _ | ← | q2 | 11111 |
| 7 | q2 | 1 | _ | → | stop | 1111 |

**b.** 2 + 2 = 4.

## Opdracht 4

**a.**

| strook | stop of vast? | na hoeveel stappen? | band na afloop |
| --- | --- | --- | --- |
| + | stop | 3 | leeg (0 + 0 = 0): de plus wordt een 1, en die wordt weer gewist |
| 1+1+1 | vast | 3 | 111+1 (q1 leest +: geen regel) |
| 1*1 | vast | 1 | 1*1 (q0 leest *: geen regel) |
| 11+ | stop | 5 | 11 (2 + 0 = 2) |

**b.** `q0 _ _ ← stop` (of met `→`; de richting maakt hier niet uit). Wie opmerkt dat de machine dan bij een strook zonder plus niet meer optelt, heeft goed nagedacht.

## Opdracht 5

**a.**

| niveau | wat je opschrijft | hoeveel opdrachten of stappen? |
| --- | --- | --- |
| Python | `print(2 + 2)` | 1 opdracht |
| machinetaal | LAAD 7, TEL 8, BEWAAR 9, STOP (cel 7 en 8 bevatten 2) | 4 opdrachten |
| Turingmachine | 11+11 wordt 1111 | 7 stappen (opdracht 3) |

**b.** Python: kort en leesbaar, en de uitvoerder kent getallen en optellen al. Je hoeft de kleine stappen niet zelf te bedenken.

**c.** De machine is zo klein en eenvoudig dat je er precies over kunt redeneren: wat kan hij en wat niet. Een echte computer heeft daar te veel onderdelen voor. En toch kan deze eenvoudige machine alles uitrekenen wat een gewone computer kan, alleen veel trager. Wat hij niet kan, kan een computer dus ook niet. Wie alleen "omdat het de eerste was" schrijft, mist het kleine en precieze.

## Opdracht 6 (vwo)

**a.** a + b + 3. Controle: 3 + 2 geeft 8 (opdracht 1), 1 + 2 geeft 6 (opdracht 2) en 11+11 kost 7 stappen. De machine leest a enen, één plus, b enen en één leeg vakje, en wist dan één 1.

**b.** 1000 + 1000 + 3 = 2003 stappen.

**c.** Ongeveer twee keer zoveel stappen. Dat is lineaire groei (G1.1, B1.7).

**d.** Voor wat je kunt uitrekenen niet: een computer die meteen bij elk vakje kan, rekent hetzelfde uit, alleen sneller. Voor het aantal stappen wel: de machine moet lopen. Dit is de gedachte achter de stelling van Church en Turing: alles wat je met een algoritme kunt beschrijven, kan een Turingmachine ook. Het is een these, geen bewezen stelling.

## Opdracht 7

**a.** Verwacht: `11111` na 8 stappen (opdracht 1). Uitvoer: `band na afloop: 11111__ na 8 stappen`. De twee lege vakjes (`_`) aan het eind zijn de gewiste 1 en het vakje dat erbij kwam toen de kop voorbij de band liep.

**b.** 2 + 3: `band na afloop: 11111__ na 8 stappen`.

**c.** `Vast: geen regel voor q0 en _`, en daarna `band na afloop: 111_ na 3 stappen`.

**d.**

```python
omkeren = {
    "q0": {"0": ["1", "rechts", "q0"], "1": ["0", "rechts", "q0"], "_": ["_", "links", "stop"]},
}
band, stappen = draai(omkeren, ["1", "0", "1", "1"])
print("band na afloop:", als_tekst(band), "na", stappen, "stappen")
```

Uitvoer: `band na afloop: 0100_ na 5 stappen`. De richting bij de stopregel maakt niet uit. Veelgemaakte fout: geen regel voor `_`; dan loopt de machine na 4 stappen vast.

**e.** (extra) Ja. Bijvoorbeeld `q0 _ _ → q0` op een lege strook. Rechts is elk vakje leeg, dus dezelfde regel past altijd weer en `stop` komt nooit. In Python: `draai({"q0": {"_": ["_", "rechts", "q0"]}}, [])`. Stop het programma met Ctrl + C.

## Exit-ticket

1. `11`, na 5 stappen (doel 1). Veelgemaakt: `111` (de laatste 1 niet gewist), `1+1` en 4 of 6 stappen.
2. "In q1, bij een 1: schrijf een 1, ga naar rechts, blijf in q1." Past er geen regel, dan loopt de machine vast (doel 2). Veelgemaakt: "dan stopt de machine".
3. Bijvoorbeeld: `print(3 + 2)` is één opdracht en de uitvoerder kent optellen; de machine heeft acht kleine stappen nodig en hoeft niets van getallen te weten (doel 3). "De machine is trager" is niet fout, maar gaat niet over niveaus.
