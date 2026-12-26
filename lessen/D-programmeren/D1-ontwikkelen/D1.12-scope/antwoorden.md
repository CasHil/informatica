# Antwoorden D1.12: Scope: welke variabelen een functie kan zien

Alle code is uitgevoerd met Python 3.15 en alle uitkomsten zijn daarmee nagekeken. De tekst van een foutmelding kan per versie iets verschillen; dat staat erbij waar het speelt.

## Opdracht 1

**a.** (T2)

```text
Binnen: 16
Buiten: 15
```

**b.** (T2) Een foutmelding op regel 5: `NameError: name 'totaal' is not defined`.

**c.** (T2) `10`

**d.** (I) Goed is elke zin met deze kern: de variabelen van een functie zijn van de functie alleen. Wat de functie in haar eigen variabelen doet, verandert niets aan de variabelen daarbuiten, en buiten de functie kun je er niet bij.

Bij a, b en c gaat het om de voorspelling, niet om het goede antwoord. De meeste leerlingen voorspellen `Buiten: 16`, `7` en `11`. Dat is de bedoeling: de verrassing maakt de regel nodig.

## Opdracht 2

**a.** (T1)

| moment | vakjes van het hoofdprogramma | kader van `korting` |
| --- | --- | --- |
| net na regel 5 | `prijs` 20 | bestaat nog niet |
| net na regel 2 | `prijs` 20 | `prijs` 15 |
| net na regel 6 | `prijs` 20, `nieuw` 15 | bestaat niet meer |

Uitvoer: `20 15`

**b.** (T2)

| moment | vakjes van het hoofdprogramma | kader van `wissel` |
| --- | --- | --- |
| net na regel 7 | `a` 1, `b` 2 | bestaat nog niet |
| net na regel 4 | `a` 1, `b` 2 | `a` 2, `b` 1, `hulp` 1 |
| net na regel 8 | `a` 1, `b` 2 | bestaat niet meer |

Uitvoer: `1 2`. In het kader is er netjes gewisseld, maar dat kader is weg. In het hoofdprogramma is niets veranderd, en de functie geeft niets terug.

**c.** (T2) Uitvoer: `4 8`. Regel 6 roept de functie aan en krijgt 8 terug, maar doet daar niets mee. Regel 7 doet hetzelfde en bewaart de 8 in `antwoord`. Het vakje `getal` van het hoofdprogramma blijft 4.

Veelgemaakte fouten:

- Bij a `15 15`: de leerling denkt dat er maar één vakje `prijs` is.
- Bij b `2 1`: de leerling denkt dat de functie de vakjes van het hoofdprogramma wisselt. Laat de twee kaders naast elkaar tekenen.
- Bij c `8 16`: de leerling denkt dat de functie het globale vakje `getal` verandert, twee keer. `8 8`: alleen de eerste keer. `4 16`: de leerling denkt dat de uitkomst van regel 6 ergens bewaard blijft.
- In de tabel het kader laten staan na de aanroep. Vraag: "Is de functie nog bezig?"

## Opdracht 3

**a.** (T1) `50`. De functie maakt een eigen vakje `score` met 0 erin. Dat verdwijnt. Het globale vakje `score` blijft 50.

**b.** (T1) Een foutmelding op regel 5: `NameError: name 'groet' is not defined`. Het vakje `groet` zat in het kader van de functie, en dat kader is al weg. In het hoofdprogramma bestaat geen vakje `groet`.

**c.** (T1) `1 6`. In het kader wordt `a` 6 en die waarde gaat terug naar `b`. Het globale vakje `a` blijft 1.

**d.** (T2) `Yara`. De functie heeft zelf geen vakje `naam`. Python kijkt dan bij het hoofdprogramma, en daar bestaat `naam` op het moment van de aanroep. Het werkt, maar aan `toon()` zie je niet wat de functie gaat laten zien. Beter is `toon(naam)` met een parameter.

## Opdracht 4

**a.** (T1) `NameError: name 'totaal' is not defined`.

**b.** (T1) Regel 5.

**c.** (T2) `totaal` is een lokale variabele van `bereken_totaal`. Het vakje zit in het kader van de functie. Als de functie klaar is, verdwijnt het kader met het vakje erin. Het hoofdprogramma heeft zelf geen vakje `totaal`.

**d.** (T1)

```python
def bereken_totaal(prijs, aantal):
    totaal = prijs * aantal
    return totaal

totaal = bereken_totaal(3, 4)
print("Je betaalt", totaal)
```

De twee plekken: `return totaal` in de functie, en `totaal =` voor de aanroep. De naam bij de aanroep mag ook anders zijn, bijvoorbeeld `bedrag = bereken_totaal(3, 4)`. Korter mag ook: `return prijs * aantal`.

**e.** (T2) Daan vangt de waarde niet op. De functie geeft 12 terug, maar regel 4 doet er niets mee. Het vakje `totaal` van de functie is nog steeds weg. Er moet `totaal = bereken_totaal(3, 4)` staan. De foutmelding staat nu op regel 6, omdat het programma een regel langer is.

## Opdracht 5

**a.** (T1)

```text
10
0
```

De functie print 10, maar het vakje `punten` blijft 0.

**b.** (T1) `punten` en `bonus`.

**c.** (T2)

```python
def geef_bonus(punten, bonus):
    return punten + bonus

punten = 0
bonus = 10
punten = geef_bonus(punten, bonus)
print(punten)
```

Dit print `10`.

**d.** (I) Aan `punten = geef_bonus(punten, bonus)` zie je wat de functie nodig heeft (de punten en de bonus) en waar de uitkomst blijft (in `punten`). Aan `geef_bonus()` zie je geen van beide: je moet de functie zelf lezen om te weten welke vakjes ze gebruikt.

**e.** (T1) `UnboundLocalError: cannot access local variable 'teller' where it is not associated with a value`, op regel 4. In Python 3.10 en ouder luidt de tekst `local variable 'teller' referenced before assignment`.

**f.** (I) In de functie staat een toekenning aan `teller`. Daardoor is `teller` in de hele functie een lokaal vakje. Python rekent eerst de rechterkant uit, `teller + 1`, en kijkt daarvoor in het lokale vakje. Dat is nog leeg. Het globale vakje `teller` doet niet meer mee.

**g.** (T2) Zonder `global`:

```python
def tel(teller):
    return teller + 1

teller = 0
teller = tel(teller)
print(teller)
```

Dit print `1`. Met `global teller` als eerste regel van de functie werkt het oorspronkelijke programma ook, maar dan verandert de functie een vakje van het hoofdprogramma zonder dat je dat aan de aanroep ziet. Dat vermijden we.

## Opdracht 6

**a.** (T1) `25`

**b.** (T2) Er zijn twee kaders. Onderop het kader van `som_kwadraten` met `x` 3 en `y` 4. Daarbovenop het kader van `kwadraat` met `x` 4. Het eerste kader van `kwadraat`, met `x` 3, is dan al verdwenen; de 9 die het teruggaf, onthoudt Python op regel 5.

**c.** (T2) Bij regel 7 (de aanroep van `som_kwadraten`) en bij regel 5 (de aanroep van `kwadraat`).

**d.** (T2) Het vakje `x` in het bovenste kader, dat van `kwadraat`, met de waarde 4.

**e.** (I) Een functie kijkt altijd eerst in haar eigen kader. In het kader van een andere functie kan ze niet kijken.

**f.** (T2)

```text
3
2
1
```

**g.** (T2) Op het hoogste punt liggen er vier kaders van `aftellen` op de stapel, met in `n` de waarden 3, 2, 1 en 0. Het bovenste (met 0) print niets, want `0 > 0` is niet waar. Daarna verdwijnen de kaders een voor een, van boven naar beneden. Een functie die zichzelf aanroept heet recursief; dat komt terug in D1.28.

**h.** (I) Op het scherm komt `1`, `2`, `3`, onder elkaar. Elke aanroep wacht met printen tot de aanroep erboven klaar is. Het bovenste kader met een print is dat met `n` 1, dus die print eerst.

## Opdracht 7

**a.** (T1) `NameError: name 'naam' is not defined`, op de laatste regel.

**b.** (T2) De functie geeft `"Daan"` terug, maar het programma vangt de waarde niet op. Het vakje `naam` van de functie is na de aanroep weg.

**c.** (T1) `naam = maak_naam()` in plaats van `maak_naam()`.

**d.** (T1) `5 6`.

**e.** (T2) Nee. Elke aanroep heeft een eigen kader met een eigen vakje `uitkomst`.

**f.** (I) Je hoeft niet te weten welke namen een ander in een functie gebruikt. Jouw `uitkomst` en die van je klasgenoot zijn verschillende vakjes. Zonder lokale variabelen zou elke naam in het hele programma uniek moeten zijn, en zou een nieuwe functie een bestaande stuk kunnen maken.

**g.** (I) Drie vakjes `getal`: een in het hoofdprogramma en een in elk kader.

```python
def binnen():
    getal = 3
    print(getal)

def midden():
    getal = 2
    print(getal)
    binnen()
    print(getal)

getal = 1
print(getal)
midden()
print(getal)
```

## Exit-ticket

1. (T1, doel 1) `7`. De functie maakt een eigen vakje `getal` met 100 erin, in haar eigen kader. Dat kader verdwijnt als de functie klaar is. Het vakje `getal` van het hoofdprogramma is nooit veranderd. Veelgemaakt antwoord: `100`, de leerling denkt dat er één vakje is.

2. (T1, doel 2) Laat de functie de waarde teruggeven met `return`, en vang die waarde op bij de aanroep, bijvoorbeeld `totaal = bereken()`. Half goed: alleen "return gebruiken" zonder het opvangen. Veelgemaakt antwoord: `print` in de functie zetten, of `global` gebruiken.

3. (R, doel 3) Een functie krijgt gegevens via haar parameters en geeft de uitkomst terug met `return`. Veelgemaakte antwoorden: "via globale variabelen" en "met `print`".

4. Eigen antwoord, geen label. Gebruik deze antwoorden voor de start van D1.13.
