# Antwoorden J1.2: Functioneel programmeren: functies zonder bijwerkingen

Alle code is uitgevoerd met Python 3.13; de uitkomsten kloppen ook met 3.11.

## Opdracht 1

**a.** (T1)

```
3
['Sam', 'Noor', 'Yara']
```

**b.** (T1) Vlak vóór `return`: één rij vakjes met `"Sam"`, `"Noor"` en `"Yara"`. Aan die rij hangen de kaartjes `namen` (hoofdprogramma) en tijdens de aanroep ook `lijst`. `naam` is een apart vakje met `"Yara"`. `aantal` bestaat nog niet: het krijgt pas na `return` de waarde 3.

**c.** (T1) Ja: de lijst `namen` van de aanroeper is veranderd. Dat is een bijwerking.

Veelgemaakte fout bij a: `['Sam', 'Noor']` als tweede regel. Dan denkt de leerling dat de functie een kopie van de lijst krijgt. Laat slide 4 nog eens zien.

## Opdracht 2

| | Z of N | Reden |
| --- | --- | --- |
| a (T1) | Z | Rekent alleen |
| b (T1) | N | Toont iets: een bijwerking |
| c (T1) | N | Verandert de lijst van de aanroeper |
| d (T1) | Z | Geeft alleen een uitkomst; `min` verandert niets |
| e (T1) | N | `reverse` keert de meegegeven lijst om. De aanroeper ziet het ook |
| f (T2) | N | Dezelfde aanroep geeft elke keer iets anders; niet zuiver, ook al verandert er niets in het geheugen |

## Opdracht 3

**a.** (T1)

```python
def voeg_toe(lijst, x):
    return lijst + [x]

a = [1, 2]
b = voeg_toe(a, 3)
print(a)    # [1, 2]
print(b)    # [1, 2, 3]
```

**b.** (T2)

```python
def keer(lijst):
    return lijst[::-1]

z = [1, 2, 3]
print(keer(z))   # [3, 2, 1]
print(z)         # [1, 2, 3]
```

Een leerling zonder `[::-1]` mag een lus gebruiken: `resultaat = []`, dan `for getal in lijst: resultaat.insert(0, getal)`, en `return resultaat`. Ook goed.

**c.** (I) Ja, zuiver. De lijst `resultaat` is van de functie zelf. Niemand buiten de functie kan hem zien voordat hij klaar is, dus `append` erop verandert niets wat van buiten komt. De lijst `lijst` blijft ongemoeid.

## Opdracht 4

**a.** (T1)

```
[1, 2, 3]
None
[3, 1, 2]
[1, 2, 3]
```

**b.** (T1) `sorted`. `sort` verandert de lijst zelf (bijwerking) en geeft `None` terug; `sorted` maakt een nieuwe lijst.

**c.** (T2)

```python
def gemiddelde(cijfers):
    return sum(cijfers) / len(cijfers)

print("Gemiddelde:", gemiddelde([7, 5, 8, 6, 9]))   # Gemiddelde: 7.0
```

**d.** (T2) Je kunt `gemiddelde` testen zonder naar het scherm te kijken: `gemiddelde([7, 5, 8, 6, 9]) == 7.0`.

**e.** (I) Een programma moet iets doen met de buitenwereld: invoer lezen, iets tonen, iets opslaan. Dat zijn bijwerkingen. Je zet ze aan de rand van het programma (de invoer, het tonen), en houdt de kern zuiver.

## Opdracht 5 (T2)

```python
def alleen_even(lijst):
    nieuw = []
    for getal in lijst:
        if getal % 2 == 0:
            nieuw.append(getal)
    return nieuw

def kwadrateer(lijst):
    nieuw = []
    for getal in lijst:
        nieuw.append(getal * getal)
    return nieuw

def som(lijst):
    totaal = 0
    for getal in lijst:
        totaal = totaal + getal
    return totaal

getallen = [1, 2, 3, 4, 5, 6]
print(som(kwadrateer(alleen_even(getallen))))   # 56
```

**a.** (T2) Tussenresultaten: `alleen_even` geeft `[2, 4, 6]`, `kwadrateer` geeft `[4, 16, 36]`, `som` geeft 56. De functies werken van binnen naar buiten: wat je het laatst schrijft, werkt het eerst. Omdat alle drie zuiver zijn, kun je elke functie apart testen en ze zonder verrassingen aan elkaar koppelen.

**b.** (I) Nee, de uitkomst blijft 56. `alleen_even(kwadrateer(getallen))` geeft ook `[4, 16, 36]`. Het geldt voor alle gehele getallen: het kwadraat van een even getal is even, en dat van een oneven getal is oneven. Omwisselen mag dus hier, maar niet bij elke twee functies.

## Exit-ticket

1. (R) Een bijwerking is alles wat een functie naast zijn `return` doet en wat je buiten de functie merkt. Drie soorten: een meegegeven lijst veranderen, een globale variabele veranderen, iets tonen (`print`) of opslaan. Veelgemaakte fouten: "een fout in de functie" of alleen `print` noemen.
2. (T1) Nee, die functie verandert de lijst van de aanroeper. Zuivere versie: `def f(l): return l + [len(l)]`. Veelgemaakte fouten: "ja, want er staat geen `print`", of `l.append(len(l))` houden en `return l` toevoegen (de oude lijst is dan nog steeds veranderd).
3. Eigen antwoord, geen label.
