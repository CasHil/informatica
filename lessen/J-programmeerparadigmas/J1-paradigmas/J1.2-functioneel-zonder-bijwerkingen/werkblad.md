# Werkblad J1.2: Functioneel programmeren: functies zonder bijwerkingen

Naam: ............................................  Klas: ..............

**Dit leer je.** Je leert functies schrijven waarvan je precies weet wat ze doen.

> **Bijwerking en zuiver.** Een **bijwerking** is alles wat een functie naast zijn `return` doet en wat je buiten de functie merkt: een meegegeven lijst veranderen, een globale variabele veranderen, iets tonen of iets opslaan. Een **zuivere** functie geeft bij dezelfde invoer altijd dezelfde uitkomst en heeft geen bijwerkingen.

## Opdracht 1: teken de naamkaartjes (havo)

```python
namen = ["Sam", "Noor"]

def voeg_toe(lijst, naam):
    lijst.append(naam)
    return len(lijst)

aantal = voeg_toe(namen, "Yara")
print(aantal)
print(namen)
```

**a.** Schrijf op wat het programma print.

Uitvoer: .....................................

**b.** Teken het geheugen vlak vóór `return`: de rij vakjes en de namen die dan bestaan. Welke van de namen `namen`, `lijst`, `naam` en `aantal` hangen aan de rij, en welke bestaat nog niet? Een naam is een kaartje aan een rij vakjes, en twee namen kunnen aan dezelfde rij hangen. Controleer daarna je antwoord bij a.

&nbsp;

&nbsp;

**c.** Welke bijwerking heeft `voeg_toe`?

.............................................................................................

## Opdracht 2: kies zuiver of niet

Schrijf achter elke functie Z (zuiver) of N (niet zuiver). Schrijf bij N de reden.

| | Functie | Z of N | Reden |
| --- | --- | --- | --- |
| a | `def kwadraat(x): return x * x` | | |
| b | `def toon(x): print(x)` | | |
| c | `def voeg_toe(lijst, x): lijst.append(x)` | | |
| d | `def kleinste(lijst): return min(lijst)` | | |
| e | `def keer(lijst): lijst.reverse(); return lijst` | | |
| f | `def gooi(): return random()` (na `from random import random`) | | |

`lijst.reverse()` draait de lijst zelf om. `random()` geeft een willekeurig getal tussen 0 en 1.

## Opdracht 3: maak functies zuiver

**a.** Herschrijf `voeg_toe` uit opdracht 2c zodat hij zuiver is: hij geeft een nieuwe lijst terug en verandert de oude niet. Typ je functie op de computer. Voorspel dan de uitvoer van deze test en controleer die:

```python
a = [1, 2]
b = voeg_toe(a, 3)
print(a)
print(b)
```

Ik voorspel: ..................... en .....................

**b.** Herschrijf `keer` uit opdracht 2e zodat de lijst die je meegeeft niet verandert. Je mag `lijst[::-1]` gebruiken (de lijst achterstevoren) of zelf een nieuwe lijst opbouwen. Test met `z = [1, 2, 3]` en print daarna `z`.

`z` is daarna: .....................................

**c.** Deze functie maakt zelf een lijst en doet daar `append` op:

```python
def kwadrateer(lijst):
    resultaat = []
    for getal in lijst:
        resultaat.append(getal * getal)
    return resultaat
```

Is deze functie zuiver? Leg uit waarom `resultaat.append` hier geen bijwerking is.

.............................................................................................

## Opdracht 4: vergelijk sort en sorted (vwo)

**a.** Voorspel wat dit programma print. Controleer het daarna.

```python
x = [3, 1, 2]
y = x.sort()
print(x)
print(y)

p = [3, 1, 2]
q = sorted(p)
print(p)
print(q)
```

**b.** Welke van de twee is zuiver: `sort` of `sorted`?

.............................................................................................

**c.** Deze functie rekent en toont tegelijk:

```python
def toon_gemiddelde(cijfers):
    gemiddelde = sum(cijfers) / len(cijfers)
    print("Gemiddelde:", gemiddelde)
```

Splits hem in een zuivere functie `gemiddelde(cijfers)` en één regel daarbuiten die het gemiddelde toont.

**d.** Waarom is die splitsing handig bij het testen?

.............................................................................................

**e.** Een programma kan niet alleen uit zuivere functies bestaan. Leg uit waarom niet, en waar je de bijwerkingen dan zet.

.............................................................................................

## Opdracht 5: stel drie zuivere functies samen (extra)

Schrijf drie zuivere functies:

- `alleen_even(lijst)` geeft een nieuwe lijst met alleen de even getallen;
- `kwadrateer(lijst)` geeft een nieuwe lijst met de kwadraten;
- `som(lijst)` geeft het totaal.

Bereken met `getallen = [1, 2, 3, 4, 5, 6]` in één regel de som van de kwadraten van de even getallen: `print(som(kwadrateer(alleen_even(getallen))))`.

**a.** Vergelijk de volgorde waarin je de functies opschrijft met de volgorde waarin ze werken. Wat valt je op?

.............................................................................................

**b.** Verwissel `kwadrateer` en `alleen_even` in je regel. Voorspel eerst of de uitkomst verandert. Geldt dat voor elke lijst met gehele getallen? Leg uit.

.............................................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Krijgt `lijst` een kopie, of hangt hij aan dezelfde rij als `namen`?
- **Opdracht 1, hint 2.** Teken eerst één rij met `Sam` en `Noor`. Hang daar `namen` aan.
- **Opdracht 2, hint 1.** Vraag twee dingen: altijd dezelfde uitkomst? Verandert of toont er iets buiten de functie?
- **Opdracht 3, hint 1.** Bij a: hoe maakte `met_extra` een nieuwe rij?
- **Opdracht 3, hint 2.** Begin met `def voeg_toe(lijst, x):` en daaronder `return`.
- **Opdracht 3, hint 3.** Bij c: wie kon `resultaat` al zien voordat de functie begon?
- **Opdracht 4, hint 1.** Bij a: kijk apart naar `x` en naar `y`. Wat geeft `sort` terug en wat doet hij met `x`?
- **Opdracht 4, hint 2.** Bij c: de eerste functie eindigt met `return`, niet met `print`.
- **Opdracht 5, hint 1.** Begin elke functie met een lege lijst, of met `totaal = 0`.
- **Opdracht 5, hint 2.** Bij b: is het kwadraat van een even getal even? En van een oneven getal?

