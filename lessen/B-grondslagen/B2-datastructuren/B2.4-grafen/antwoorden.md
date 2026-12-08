# Antwoorden B2.4: Grafen

## Opdracht 1

**a.** (T1) Vanaf Tim.

| uit de wachtrij | nieuwe buren | wachtrij daarna |
| --- | --- | --- |
| Tim | Lieke | Lieke |
| Lieke | Yara, Mees | Yara, Mees |
| Yara | Noor | Mees, Noor |
| Mees | Daan | Noor, Daan |
| Noor | Sam | Daan, Sam |
| Daan | geen | Sam |
| Sam | geen | leeg |

Volgorde: **Tim, Lieke, Yara, Mees, Noor, Daan, Sam**. Lieke brengt Yara en Mees in de rij, Yara brengt Noor, Mees brengt Daan, Noor brengt Sam. Bij Daan en Sam is niemand nieuw.

**b.** (T1) Vanaf Yara.

| uit de wachtrij | nieuwe buren | wachtrij daarna |
| --- | --- | --- |
| Yara | Noor, Lieke | Noor, Lieke |
| Noor | Sam, Mees | Lieke, Sam, Mees |
| Lieke | Tim | Sam, Mees, Tim |
| Sam | Daan | Mees, Tim, Daan |
| Mees | geen | Tim, Daan |
| Tim | geen | Daan |
| Daan | geen | leeg |

Volgorde: **Yara, Noor, Lieke, Sam, Mees, Tim, Daan**.

Veelgemaakte fouten: nieuwe buren vooraan zetten (stapel); buren in alfabetische volgorde pakken; een buur die al bezocht is toch weer in de rij zetten.

## Opdracht 2

**a.** (T1)

```python
vriendengroep = {
    "Eva": ["Bo"],
    "Bo": ["Eva", "Fenna", "Ravi"],
    "Fenna": ["Bo", "Ravi"],
    "Ravi": ["Bo", "Fenna", "Jip"],
    "Jip": ["Ravi"],
}
```

Een andere volgorde in een lijst is ook goed. Een kant moet bij beide knopen staan. Tel de namen in alle lijsten samen: dat moeten er 10 zijn (5 kanten, elk twee keer).

Veelgemaakte fout: een kant maar bij één van de twee knopen zetten (wel Jip bij Ravi, niet Ravi bij Jip).

**b.** (T1)

| | Eva | Bo | Fenna | Ravi | Jip |
| --- | --- | --- | --- | --- | --- |
| **Eva** | 0 | 1 | 0 | 0 | 0 |
| **Bo** | 1 | 0 | 1 | 1 | 0 |
| **Fenna** | 0 | 1 | 0 | 1 | 0 |
| **Ravi** | 0 | 1 | 1 | 0 | 1 |
| **Jip** | 0 | 0 | 0 | 1 | 0 |

10 enen, 5 kanten (elke kant staat twee keer). De diagonaal is 0: niemand is buur van zichzelf. De matrix is symmetrisch.

## Opdracht 3

**a.** (T1) Matrix: 600 × 600 = 360 000 vakjes. Lijsten: 600 × 10 = 6 000 plekken. De lijsten zijn 60 keer kleiner.

**b.** (T2) Een klas van 20 waarin bijna iedereen elkaar kent: hoogstens 20 × 19 = 380 plekken in de lijsten, 20 × 20 = 400 vakjes in de matrix. Dat scheelt bijna niets, en de matrix beantwoordt "zijn x en y vrienden?" met één vakje. Dus de matrix. (Lijsten ook goed, mits de redenering met getallen klopt.)

**c.** (I) Matrix: n × n vakjes. Lijsten: n × d plekken. Ze zijn even groot als d ongeveer n is, dus als bijna iedereen met iedereen verbonden is. Bij d veel kleiner dan n winnen de lijsten, met een factor n gedeeld door d.

## Opdracht 4

Vanaf Lars:

| uit de wachtrij | nieuwe buren | wachtrij daarna |
| --- | --- | --- |
| Lars | Mila, Jesse | Mila, Jesse |
| Mila | Fenna | Jesse, Fenna |
| Jesse | geen | Fenna |
| Fenna | Kai | Kai |
| Kai | Lot, Sem | Lot, Sem |
| Lot | Roos | Sem, Roos |
| Sem | geen | Roos |
| Roos | geen | leeg |

**a.** (T1) Lars, Mila, Jesse, Fenna, Kai, Lot, Sem, Roos.

**b.** (T1) Rondes: Lars 0; Mila en Jesse 1; Fenna 2; Kai 3; Lot en Sem 4; Roos 5. Roos ligt het verst, op 5 kanten (bijvoorbeeld Lars, Mila, Fenna, Kai, Lot, Roos). De ronde van een knoop is de ronde van de knoop die hem in de wachtrij zette, plus 1.

Veelgemaakte fout: Jesse in ronde 2 zetten omdat hij als derde uit de wachtrij komt. De ronde is het aantal kanten vanaf Lars, niet de plaats in de volgorde.

**c.** (T2) Vanaf Roos: Roos, Lot, Sem, Kai, Fenna, Mila, Jesse, Lars. De rondes zijn nu: Lot en Sem 1, Kai 2, Fenna 3, Mila en Jesse 4, Lars 5. Lars staat nu het verst weg, ook op 5 kanten. De afstand tussen twee knopen is in beide richtingen gelijk.

## Opdracht 5

**a.** (T1) `['Tim', 'Lieke', 'Yara', 'Mees', 'Noor', 'Daan', 'Sam']` (nagelopen met Python 3.13). Het is de volgorde van opdracht 1a: de lijst bezocht vult zich in dezelfde volgorde waarin de knopen in de wachtrij komen, en dus ook eruit gaan.

**b.** (I) Zonder `if` komt elke buur altijd in de wachtrij, ook als hij al bezocht is. Bij `{"A": ["B"], "B": ["A"]}` zet A de B in de rij, B zet A in de rij, enzovoort: de wachtrij raakt nooit leeg en het programma stopt niet. Bezocht voorkomt dat een knoop twee keer in de rij komt, en zorgt ervoor dat de lus stopt.

**c.** (T2)

```python
def afstanden(graaf, start):
    afstand = {start: 0}
    wachtrij = [start]
    while len(wachtrij) > 0:
        knoop = wachtrij.pop(0)
        for buur in graaf[knoop]:
            if buur not in afstand:
                afstand[buur] = afstand[knoop] + 1
                wachtrij.append(buur)
    return afstand
```

Voor Tim geeft dit `{'Tim': 0, 'Lieke': 1, 'Yara': 2, 'Mees': 2, 'Noor': 3, 'Daan': 3, 'Sam': 4}`. De dictionary vervangt de lijst bezocht: de sleutels zijn de bezochte knopen, en de waarden de rondes.

## Opdracht 6

**a.** (T1) `wegen["B"]["D"]` is 5. De buren van C zijn A, B en D. De route A, B, D is 4 + 5 = 9 lang.

**b.** (I) Nee. De vier routes: A, B, D = 4 + 5 = 9; A, C, D = 2 + 8 = 10; A, C, B, D = 2 + 1 + 5 = 8; A, B, C, D = 4 + 1 + 8 = 13. De kortste is A, C, B, D met lengte 8, en die heeft drie kanten. Breedte eerst vindt een route met de minste kanten (twee: A, B, D of A, C, D), niet de route met het kleinste totaalgewicht. Daarvoor heb je het algoritme van Dijkstra uit B1.9 nodig: steeds de dichtstbijzijnde knoop vastzetten en de buren bijwerken.

## Opdracht 7

(T2)

```python
def meeste_vrienden(graaf):
    beste = None
    for knoop in graaf:
        if beste is None or len(graaf[knoop]) > len(graaf[beste]):
            beste = knoop
    return beste
```

Voor `vrienden` geeft dit `"Noor"` (3 buren; Mees en Lieke hebben er ook 3). Bij gelijke stand houdt de functie de eerste die hij tegenkwam, omdat `>` strikt is.

## Exit-ticket

1. (T1, doel 1) `{"Eva": ["Bo"], "Bo": ["Eva", "Fenna", "Ravi"], "Fenna": ["Bo", "Ravi"], "Ravi": ["Bo", "Fenna"]}`. De volgorde in een lijst mag anders zijn. Veelgemaakte fouten: een kant maar bij één van de twee knopen zetten (bijvoorbeeld Eva bij Bo, maar Bo niet bij Eva); een lijst met paren opschrijven in plaats van een dictionary.
2. (T2, doel 2) Dictionary van lijsten. Matrix: 10 000 × 10 000 = 100 000 000 vakjes. Lijsten: 10 000 × 20 = 200 000 plekken. Veelgemaakte fouten: kiezen voor de matrix zonder te rekenen, of 10 000 × 20 voor de matrix en 10 000 × 10 000 voor de lijsten (de twee omgedraaid).
3. (T1, doel 3) Eva, Bo, Fenna, Ravi. Veelgemaakte fouten: Eva, Bo, Ravi, Fenna (de buren van Bo in een andere volgorde dan in de dictionary), of alfabetisch (Bo, Eva, Fenna, Ravi): de start is Eva, en de volgorde van de lijst telt.
4. Wat snap je nog niet helemaal? (geen label)
