# Werkblad J1.2: Functioneel, functies zonder bijwerkingen

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Een **bijwerking** is alles wat een functie doet buiten zijn `return`: een meegegeven lijst veranderen, een globale variabele veranderen, iets tonen of opslaan. Een **zuivere** functie geeft bij dezelfde invoer altijd dezelfde uitkomst en heeft geen bijwerkingen.

## Opdracht 1: naamkaartjes tekenen (havo, 4 minuten)

```python
namen = ["Sam", "Noor"]

def voeg_toe(lijst, naam):
    lijst.append(naam)
    return len(lijst)

aantal = voeg_toe(namen, "Yara")
print(aantal)
print(namen)
```

**a.** (traceren) Teken het geheugen na de aanroep: de rij vakjes en welke namen eraan hangen (`namen`, `lijst`, `naam`, `aantal`).

**b.** (traceren) Wat print het programma?

**c.** (uitleggen) Heeft `voeg_toe` een bijwerking? Welke?

## Opdracht 2: zuiver of niet? (uitleggen; havo en vwo, 5 minuten)

Schrijf Z (zuiver) of N (niet zuiver). Schrijf bij N de reden.

| | Functie | Z of N | Reden |
| --- | --- | --- | --- |
| a | `def kwadraat(x): return x * x` | | |
| b | `def toon(x): print(x)` | | |
| c | `def voeg_toe(lijst, x): lijst.append(x)` | | |
| d | `def kleinste(lijst): return min(lijst)` | | |
| e | `def keer(lijst): lijst.reverse(); return lijst` | | |
| f | `def gooi(): return random()` (na `from random import random`) | | |

## Opdracht 3: zuiver maken in Python (havo huiswerk, vwo a in de les)

**a.** (schrijven) Herschrijf `voeg_toe` uit opdracht 2c zodat hij zuiver is: hij geeft een nieuwe lijst terug en verandert de oude niet. Test:

```python
a = [1, 2]
b = voeg_toe(a, 3)
print(a)
print(b)
```

Voorspel eerst de uitvoer. Controleer daarna.

**b.** (schrijven) Herschrijf `keer` uit opdracht 2e zodat de lijst die je meegeeft ongemoeid blijft. Je mag `lijst[::-1]` gebruiken (de lijst achterstevoren) of een nieuwe lijst opbouwen. Test met `z = [1, 2, 3]` en print daarna `z`.

**c.** (uitleggen) Hieronder staat een functie die zelf een lijst maakt en daar `append` op doet:

```python
def kwadrateer(lijst):
    resultaat = []
    for getal in lijst:
        resultaat.append(getal * getal)
    return resultaat
```

Is deze functie zuiver? Leg uit waarom `resultaat.append` hier geen probleem is.

## Opdracht 4: sorteren en tonen (vwo, huiswerk)

**a.** (traceren) Voorspel, controleer daarna:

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

Welke van de twee, `sort` en `sorted`, is zuiver?

**b.** (schrijven) Deze functie rekent en toont tegelijk:

```python
def toon_gemiddelde(cijfers):
    gemiddelde = sum(cijfers) / len(cijfers)
    print("Gemiddelde:", gemiddelde)
```

Splits hem in een zuivere functie `gemiddelde(cijfers)` en één regel daarbuiten die toont. Waarom is dat handig voor het testen?

**c.** (uitleggen) Een programma kan niet alleen uit zuivere functies bestaan. Waarom niet? Waar zet je de bijwerkingen dan?

## Opdracht 5: extra, drie zuivere functies samenstellen (schrijven)

Maak drie zuivere functies en combineer ze:

- `alleen_even(lijst)` geeft een nieuwe lijst met alleen de even getallen;
- `kwadrateer(lijst)` geeft een nieuwe lijst met de kwadraten;
- `som(lijst)` geeft het totaal.

Bereken de som van de kwadraten van de even getallen in `[1, 2, 3, 4, 5, 6]` in één regel: `print(som(kwadrateer(alleen_even(getallen))))`. Wat valt je op aan de volgorde waarin je de functies schrijft en de volgorde waarin ze werken?
