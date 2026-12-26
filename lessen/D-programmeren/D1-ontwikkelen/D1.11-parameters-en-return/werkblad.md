# Werkblad D1.11: Functies met parameters en return

Naam: ............................................  Klas: ..............

**Dit leer je.** Je leert een stukje code maken dat met steeds andere getallen werkt.

> **Zo werkt een functie met parameters en return**
>
> ```python
> def dubbel(x):          # x is een parameter: een vakje van de functie
>     return x * 2        # return geeft een waarde terug aan de aanroep
>
> print(dubbel(4) + 1)    # 4 is het argument. dubbel(4) wordt 8, dus hier staat print(8 + 1)
>
> getal = 10
> print(dubbel(getal))    # 20: de 10 gaat in x. De namen mogen verschillen
> ```
>
> - Een **parameter** is een vakje van de functie. Het wordt bij elke aanroep gevuld.
> - Een **argument** is de waarde die je bij de aanroep tussen de haakjes zet.
> - Bij meer parameters telt de volgorde: het eerste argument gaat in de eerste parameter.
> - `return` geeft een waarde terug. Die waarde komt op de plek van de aanroep.
> - `print` zet iets op het scherm. `return` geeft iets terug aan het programma. Een functie zonder `return` geeft `None` terug: er is geen waarde. Print je dat, dan staat het woord `None` op het scherm. Rekenen met `None` kan niet: dan stopt Python met een foutmelding.

## Opdracht 1: bouw je eigen machines

Vraag a doen we samen. Vraag b en c doe je met je buur, d tot en met f alleen.

**a.** Vul de tabel in.

```python
def plus_drie(getal):
    return getal + 3
```

| aanroep | wordt vervangen door |
| --- | --- |
| `plus_drie(4)` | |
| `plus_drie(10)` | |
| `plus_drie(4) * 2` | |

**b.** Pas de functie uit a aan tot `kwadraat(x)`. Die geeft `x` keer `x` terug. Schrijf de nieuwe functie op.

```python
def ..........................
    ..........................
```

**c.** Wat print `print(kwadraat(3) + kwadraat(4))`? ..........

**d.** Pas deze functie aan tot `gemiddelde(a, b)`. Die geeft het gemiddelde van twee getallen terug. Schrijf de nieuwe functie op.

```python
def som(a, b):
    return a + b
```

```python
def ..........................
    ..........................
```

**e.** Wat print `print(gemiddelde(6, 9))`? ..........

**f.** Stel dat er in je functie `gemiddelde` een `print` staat in plaats van `return`. Wat komt er dan op het scherm bij `print(gemiddelde(6, 9))`?

..............................................................................

## Opdracht 2: print of return? (havo)

Doe deze opdracht op papier. Schrijf bij elk programma op wat er op het scherm komt. Komt er niets, schrijf dan "niets".

**a.**

```python
def dubbel(x):
    return x * 2

dubbel(5)
```

..............................................................................

**b.**

```python
def dubbel(x):
    print(x * 2)

dubbel(5)
```

..............................................................................

**c.**

```python
def dubbel(x):
    print(x * 2)

antwoord = dubbel(5)
print(antwoord)
```

..............................................................................

**d.**

```python
def dubbel(x):
    return x * 2

antwoord = dubbel(5)
print(antwoord + 1)
```

..............................................................................

**e.** Bij programma c verander je de laatste regel in `print(antwoord + 1)`. Wat komt er dan op het scherm?

..............................................................................

**f.** Leg uit waarom.

..............................................................................

## Opdracht 3: de kamer

Doe deze opdracht op de computer.

**a.** Schrijf een functie `oppervlakte(lengte, breedte)` die de oppervlakte van een rechthoek teruggeeft. Test met `print(oppervlakte(3, 5))`. Er moet `15` op het scherm komen.

**b.** Een huis heeft een kamer van 4 bij 5 meter en een kamer van 3 bij 3 meter. Reken de totale oppervlakte uit met twee aanroepen in één som:

```python
totaal = .......................... + ..........................
print(totaal)
```

**c.** Schrijf een functie `omtrek(lengte, breedte)`. Test met `print(omtrek(4, 5))`. Er moet `18` op het scherm komen.

**d.** Maak er een programma van dat de gebruiker om de lengte en de breedte vraagt. Het programma laat de oppervlakte en de omtrek zien.

**e.** Staan de `input()`-regels in je functies of erbuiten? Leg uit waarom. Denk aan opdracht b: wat gebeurt er als `input()` in de functie staat?

..............................................................................

..............................................................................

## Opdracht 4: een functie die kiest (vwo)

**a.** Schrijf een functie `oordeel(cijfer)` die de tekst `"voldoende"` teruggeeft als het cijfer 5.5 of hoger is, en anders `"onvoldoende"`. Test met 7.2, 5.4 en 5.5.

**b.** Voorspel wat dit programma print. Typ het daarna over en kijk of je gelijk had.

```python
def test(x):
    if x > 10:
        return "groot"
    return "klein"

print(test(15))
print(test(3))
```

..............................................................................

**c.** In het programma van b staat geen `else`. Waarom print `test(15)` dan niet ook `klein`?

..............................................................................

**d.** Wat doet `return` dus nog meer dan een waarde teruggeven?

..............................................................................

**e.** Wat print dit programma?

```python
def proef(x):
    return x + 1
    print("klaar")

print(proef(1))
```

..............................................................................

**f.** Welke regel van het programma bij e wordt nooit uitgevoerd? ..........

## Opdracht 5: machines koppelen (vwo)

```python
def dubbel(x):
    return x * 2

def plus_een(x):
    return x + 1
```

**a.** Reken uit zoals Python: begin bij de binnenste aanroep en schrijf elke stap op een nieuwe regel.

```text
dubbel(plus_een(3))
```

```text
plus_een(dubbel(3))
```

```text
dubbel(dubbel(dubbel(1)))
```

**b.** Bij wiskunde heb je functies gezien zoals f(x) = 2x + 1. Schrijf een functie `machine(x)` die hetzelfde doet als de tweede machine uit de les: 2 wordt 5, 4 wordt 9 en 10 wordt 21. Gebruik alleen `dubbel` en `plus_een`.

```python
def ..........................
    ..........................
```

**c.** Maakt het uit in welke volgorde je twee machines koppelt? ..........

**d.** Leg je antwoord bij c uit met je antwoorden bij a.

..............................................................................

## Opdracht 6: raad de machine, en een fout

**a.** Schrijf bij elke tabel een functie die erbij past.

| `m1`: erin | eruit |
| --- | --- |
| 1 | 3 |
| 2 | 6 |
| 5 | 15 |

| `m2`: erin | eruit |
| --- | --- |
| 2 | 4 |
| 3 | 9 |
| 5 | 25 |

| `m3`: erin (twee getallen) | eruit |
| --- | --- |
| 2 en 3 | 7 |
| 1 en 5 | 7 |
| 4 en 0 | 8 |

Dit programma moet de prijs met btw uitrekenen. Bij 100 euro moet er `121.0` op het scherm komen.

```python
def btw(prijs):
    print(prijs * 0.21)

totaal = 100 + btw(100)
print(totaal)
```

**b.** Wat komt er op het scherm als je het programma start?

..............................................................................

**c.** Wat zit er op de plek van `btw(100)` als de functie klaar is? ..........

**d.** Verbeter het programma door één woord te veranderen. Schrijf de verbeterde functie op.

```python
def ..........................
    ..........................
```

## Opdracht 7: hoger of lager (extra)

In D1.9 maakte je het spel "raad het getal". Schrijf een functie `vergelijk(gok, geheim)` die een van de drie teksten `"hoger"`, `"lager"` of `"goed"` teruggeeft.

**a.** Test de functie los: `print(vergelijk(50, 73))` moet `hoger` laten zien.

**b.** Gebruik de functie in je spel. De lus stopt als de functie `"goed"` teruggeeft.

**c.** De functie print zelf niets. Waarom is dat handig als je het spel later iets anders wilt laten zeggen, bijvoorbeeld in het Engels?

..............................................................................

**d.** Nu raadt de computer een getal van 1 tot en met 100, met jouw functie `vergelijk`. Welk getal moet hij steeds kiezen? Hoeveel pogingen heeft hij dan hoogstens nodig?

..............................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Vul eerst het getal in op de plek van `getal`. Wat komt er terug?
- **Opdracht 1, hint 2.** Bij d blijven `a` en `b` staan. Hoe reken jij een gemiddelde uit?
- **Opdracht 2, hint 1.** Kijk per programma of er ergens een `print` wordt uitgevoerd.
- **Opdracht 2, hint 2.** Bij c: wat komt er in `antwoord`? Lees in het kader wat een functie zonder `return` teruggeeft.
- **Opdracht 3, hint 1.** Welke twee waarden gaan erin, en welke som komt eruit?
- **Opdracht 3, hint 2.** Begin met `def oppervlakte(lengte, breedte):`. De volgende regel begint met `return`.
- **Opdracht 4, hint 1.** Welke twee gevallen zijn er bij a? Denk aan `if` en `else`.
- **Opdracht 4, hint 2.** Volg `test(15)` regel voor regel. Wat doet Python direct na `return`?
- **Opdracht 5, hint 1.** Zoek de binnenste aanroep. Reken die eerst uit en schrijf de regel opnieuw op.
- **Opdracht 5, hint 2.** Bij `dubbel(plus_een(3))` begin je met `plus_een(3)`. Dat is 4.
- **Opdracht 6, hint 1.** Kijk per tabel naar één rij. Controleer je idee daarna bij de andere rijen.
- **Opdracht 6, hint 2.** Bij b: wat geeft `btw(100)` terug? Kijk of er `return` staat.
- **Opdracht 7, hint 1.** Welke drie gevallen kunnen er zijn als je `gok` met `geheim` vergelijkt?
- **Opdracht 7, hint 2.** Begin met `if gok < geheim:`. Is het geheime getal dan hoger of lager?
