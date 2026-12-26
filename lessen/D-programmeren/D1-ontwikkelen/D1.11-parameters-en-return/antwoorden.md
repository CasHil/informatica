# Antwoorden D1.11: Functies met parameters en return

Alle code is uitgevoerd met Python 3.15 en alle uitkomsten zijn daarmee nagekeken. De foutmeldingen zijn in oudere versies van Python 3 gelijk.

## Opdracht 1

**a.** (T1)

| aanroep | wordt vervangen door |
| --- | --- |
| `plus_drie(4)` | `7` |
| `plus_drie(10)` | `13` |
| `plus_drie(4) * 2` | `7 * 2`, en dat is `14` |

**b.** (T1) Drie dingen veranderen: de naam, de parameter en de berekening.

```python
def kwadraat(x):
    return x * x
```

Ook goed: `return x ** 2`.

**c.** (T1) `25`. `print(kwadraat(3) + kwadraat(4))` wordt `print(9 + 16)`.

**d.** (T1) Alleen de naam en de berekening veranderen: de twee parameters blijven.

```python
def gemiddelde(a, b):
    return (a + b) / 2
```

**e.** (T1) `7.5`.

**f.** (T2) Met `print` in plaats van `return` in de functie komt er dit op het scherm:

```text
7.5
None
```

De functie print zelf 7.5 en geeft niets terug. Op de plek van de aanroep komt `None`, en dat print het programma daarna. Wie alleen `7.5` schrijft, ziet het verschil tussen `print` en `return` nog niet; wie twee keer `7.5` schrijft, denkt dat wat geprint is ook terugkomt.

Veelgemaakte fouten:

- `print` in de functie in plaats van `return`. Bij c komt er dan `9` en `16` op het scherm en daarna een `TypeError`, omdat Python `None + None` moet uitrekenen. Vraag: "Wat komt er terug op de plek van de aanroep?"
- Bij d `return a + b / 2`: dat geeft `10.5`, want delen gaat voor plus (D1.4). Haakjes zetten.
- Bij e `7,5` met een komma: Python schrijft een punt.
- De parameter tussen aanhalingstekens (`def kwadraat("x")`): een parameter is een naam van een vakje, geen tekst.

## Opdracht 2

**a.** (T1) Niets. De functie geeft 10 terug, maar het programma doet niets met die waarde. Er staat nergens `print`.

**b.** (T1) `10`. De functie print zelf.

**c.** (T1)

```text
10
None
```

De functie print 10. Er staat geen `return`, dus op de plek van de aanroep komt `None`. Dat gaat het vakje `antwoord` in en wordt daarna geprint.

**d.** (T1) `11`. In `antwoord` zit 10, en `10 + 1` is 11.

**e.** (T1) Eerst `10` en daarna een foutmelding: `TypeError: unsupported operand type(s) for +: 'NoneType' and 'int'`.

**f.** (T2) In `antwoord` zit `None`, en bij `None` kun je geen 1 optellen. Met de uitkomst van een functie die print kun je dus niet verder rekenen.

Veelgemaakte fouten: bij a `10` (de leerling denkt dat `return` ook iets laat zien), bij c twee keer `10` (de leerling denkt dat wat geprint is, ook teruggegeven wordt).

## Opdracht 3

**a. en c.** (T1)

```python
def oppervlakte(lengte, breedte):
    return lengte * breedte

def omtrek(lengte, breedte):
    return 2 * (lengte + breedte)

print(oppervlakte(3, 5))    # 15
print(omtrek(4, 5))         # 18
```

Ook goed bij c: `return lengte + lengte + breedte + breedte` of `return 2 * lengte + 2 * breedte`.

**b.** (T1)

```python
totaal = oppervlakte(4, 5) + oppervlakte(3, 3)
print(totaal)
```

Dit print `29`: de twee aanroepen worden 20 en 9.

**d.** (T2) Een goede oplossing:

```python
lengte = float(input("Lengte? "))
breedte = float(input("Breedte? "))
print("Oppervlakte:", oppervlakte(lengte, breedte))
print("Omtrek:", omtrek(lengte, breedte))
```

Met `int()` in plaats van `float()` is ook goed.

**e.** (I) Buiten de functies. Dan kun je de functies ook gebruiken met getallen die ergens anders vandaan komen, zoals bij b. Een functie die zelf om invoer vraagt, kun je alleen gebruiken als er iemand achter het toetsenbord zit.

## Opdracht 4

**a.** (T1)

```python
def oordeel(cijfer):
    if cijfer >= 5.5:
        return "voldoende"
    else:
        return "onvoldoende"

print(oordeel(7.2))    # voldoende
print(oordeel(5.4))    # onvoldoende
print(oordeel(5.5))    # voldoende
```

Let op `>=`: met `>` is 5.5 een onvoldoende.

**b.** (T2)

```text
groot
klein
```

**c.** (I) Bij `return` stopt de functie meteen. Bij `test(15)` voert Python `return "groot"` uit en verlaat de functie. De regel `return "klein"` komt dan niet meer aan de beurt.

**d.** (I) `return` beëindigt ook de functie. Het doet dus twee dingen: een waarde teruggeven en de functie stoppen.

**e.** (T2) `2`.

**f.** (T2) De regel `print("klaar")`. Die staat na de `return`.

## Opdracht 5

**a.** (T2)

```text
dubbel(plus_een(3))
dubbel(4)
8
```

```text
plus_een(dubbel(3))
plus_een(6)
7
```

```text
dubbel(dubbel(dubbel(1)))
dubbel(dubbel(2))
dubbel(4)
8
```

**b.** (T2)

```python
def machine(x):
    return plus_een(dubbel(x))
```

Controle: `machine(2)` is 5, `machine(4)` is 9, `machine(10)` is 21.

**c.** (T2) Ja.

**d.** (I) Eerst plus één en dan verdubbelen geeft bij 3 de uitkomst 8, eerst verdubbelen en dan plus één geeft 7. Bij wiskunde is dat het verschil tussen 2(x + 1) en 2x + 1.

## Opdracht 6

**a.** (T2)

```python
def m1(x):
    return x * 3

def m2(x):
    return x * x

def m3(a, b):
    return 2 * a + b
```

Controle `m3`: 2 · 2 + 3 = 7, 2 · 1 + 5 = 7, 2 · 4 + 0 = 8. De namen van de parameters mogen anders zijn.

**b.** (T2) Er komt `21.0` op het scherm, en daarna een foutmelding: `TypeError: unsupported operand type(s) for +: 'int' and 'NoneType'`.

**c.** (T2) `None`. De functie print de btw, maar geeft niets terug.

**d.** (T2) Verander `print` in `return`:

```python
def btw(prijs):
    return prijs * 0.21
```

Nu print het programma `121.0`.

## Opdracht 7

**a. en b.** (T2)

```python
import random

def vergelijk(gok, geheim):
    if gok < geheim:
        return "hoger"
    elif gok > geheim:
        return "lager"
    else:
        return "goed"

geheim = random.randint(1, 100)
antwoord = ""
while antwoord != "goed":
    gok = int(input("Jouw gok? "))
    antwoord = vergelijk(gok, geheim)
    print(antwoord)
```

`vergelijk(50, 73)` geeft `hoger`: de gok is te laag, dus het geheime getal is hoger.

**c.** (I) De functie beslist alleen. Wat er op het scherm komt, bepaalt het programma dat de functie aanroept. Voor een Engelse versie hoef je alleen de regel met `print` aan te passen, de functie blijft gelijk. Zo kun je de functie ook gebruiken in een programma dat helemaal niets print, bijvoorbeeld een dat zelf raadt.

**d.** (I) Steeds het middelste getal van wat nog kan. Elke poging valt ongeveer de helft af, dus na hoogstens 7 pogingen is het geraden.

## Exit-ticket

1. (T1, doel 1) Een goed antwoord:

   ```python
   def drievoud(x):
       return x * 3
   ```

   Veelgemaakte antwoorden: `print(x * 3)` in plaats van `return` (de leerling ziet het verschil nog niet, doel 3) en `return` niet ingesprongen.

2. (T1, doel 2) `7`. `drievoud(2)` wordt 6, daarna staat er `print(6 + 1)`. Veelgemaakte antwoorden: 6 (de `+ 1` vergeten) en een foutmelding of `None` (`print` en `return` door elkaar).

3. (R, doel 3) Goed is elk antwoord met deze kern: `print` zet iets op het scherm (voor de mens), `return` geeft een waarde terug aan het programma, zodat je er verder mee kunt rekenen of hem kunt bewaren. Veelgemaakte antwoorden: "ze doen hetzelfde" en "`return` laat het ook zien".

4. Eigen antwoord, geen label. Gebruik deze antwoorden voor de start van D1.12.
