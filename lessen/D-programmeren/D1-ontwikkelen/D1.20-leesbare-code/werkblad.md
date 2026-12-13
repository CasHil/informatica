# Werkblad D1.20: Leesbare code

Naam: ............................................  Klas: ..............

> **Zo maak je code leesbaar.**
>
> - Een **variabele** krijgt een naam die zegt wat erin zit: `aantal`, `leeftijden`.
> - Een **functie** krijgt een naam die zegt wat hij doet, met een werkwoord: `bereken_totaal`.
> - Een getal met een betekenis wordt een **constante**: een naam in hoofdletters, bovenaan. `GROEPSKORTING = 15`.
> - **Commentaar** zegt wat je niet aan de code ziet: wat een functie doet, of waarom iets zo moet.
> - De **opbouw** is altijd: constanten, functies, hoofdprogramma, met een witregel ertussen.
>
> Voer na elke verandering het programma uit. De uitvoer moet gelijk blijven.

```python
GROEP_VANAF = 10
GROEPSKORTING = 15

# Geeft terug wat een bestelling kost, in euro's.
def bereken_totaal(aantal, prijs):
    totaal = aantal * prijs
    if aantal >= GROEP_VANAF:
        # één korting per groep, niet per kaartje
        totaal = totaal - GROEPSKORTING
    return totaal

print(bereken_totaal(12, 12.50))
```

## Opdracht 1: knap dit programma op

Dit programma telt hoeveel mensen 18 jaar of ouder zijn. Het print `3`.

```python
1  def g(l):
2      n = 0
3      for i in l:
4          if i >= 18:
5              n = n + 1
6      return n
7  p = [15, 22, 17, 30, 18]
8  print(g(p))
```

**a.** Geef elke variabele een betere naam.

| oude naam | wat zit erin? | nieuwe naam |
| --- | --- | --- |
| `l` | | |
| `i` | | |
| `n` | | |
| `p` | | |

**b.** Geef de functie `g` een betere naam, met een werkwoord.

Nieuwe naam: ............................................

**c.** Welk getal in dit programma heeft een betekenis? Schrijf de regel op die er een constante van maakt.

............................................................

**d.** Schrijf het hele programma opnieuw op, met je nieuwe namen en in de vaste opbouw. Zet boven de functie één zin commentaar.

**e.** Wat moet je programma printen?  ..............

## Opdracht 2: nuttig, overbodig of fout? (havo)

**a.** Is het commentaar nuttig, overbodig of fout? Schrijf in een paar woorden waarom.

| | commentaar en code | nuttig, overbodig of fout? | waarom? |
| --- | --- | --- | --- |
| 1 | `# tel 1 op bij score`<br>`score = score + 1` | | |
| 2 | `# een schooljaar heeft 40 lesweken`<br>`lessen = lessen_per_week * 40` | | |
| 3 | `# 10% korting`<br>`prijs = prijs * 0.8` | | |
| 4 | `# Geeft True terug als de leeftijd 18 of hoger is.`<br>`def is_volwassen(leeftijd):` | | |
| 5 | `# hier begint de lus`<br>`for cijfer in cijfers:` | | |
| 6 | `# de kassa kent geen halve centen`<br>`bedrag = round(bedrag, 2)` | | |

**b.** Bij nummer 2 kan het ook zonder commentaar. Hoe?

**c.** Leg uit waarom fout commentaar erger is dan geen commentaar.

## Opdracht 3: de fietsverhuur

Een fiets huren kost 9 euro per dag. Een helm erbij kost één keer 3 euro. Wie langer dan 5 dagen huurt, krijgt 10 euro korting. Dit programma print `21` en `53`.

```python
def h(d, k):
    t = d * 9
    if k:
        t = t + 3
    if d > 5:
        t = t - 10
    return t
print(h(2, True))
print(h(7, False))
```

**a.** Bedenk voor elke naam en elk getal een nieuwe naam.

| oude naam of getal | nieuwe naam |
| --- | --- |
| `h` | |
| `d` | |
| `k` | |
| `t` | |
| `9` | |
| `3` | |
| `5` | |
| `10` | |

**b.** Typ het programma over op de computer, meteen met je nieuwe namen. Zet de vier constanten bovenaan en houd de vaste opbouw aan.

**c.** Voer je programma uit. Print het nog steeds `21` en `53`? Zo niet: wat heb je behalve de namen veranderd?

**d.** Zet boven de functie één zin commentaar die zegt wat de functie doet. Zet bij de helm één regel commentaar die zegt wat je niet aan de code ziet.

**e.** De dagprijs wordt 10 euro. Hoeveel regels moet je veranderen? En wat print het programma dan? Voorspel eerst en voer daarna uit.

## Opdracht 4: de randen van leesbaar (vwo)

Python heeft een eigen plek voor de zin die zegt wat een functie doet: de eerste regel van het blok, tussen drie dubbele aanhalingstekens. Dat heet een docstring.

```python
def bereken_huur(dagen, met_helm):
    """Geeft terug wat het huren van een fiets kost, in euro's."""
    totaal = dagen * DAGPRIJS
```

**a.** Maak van het commentaar boven je functie uit opdracht 3 een docstring. Zet onderaan `help(bereken_huur)` en voer uit. Wat laat Python zien?

**b.** Wat is dus het verschil tussen een docstring en commentaar achter een `#`?

**c.** In `k` zit `True` of `False`. Welke naam is het best: `helm`, `met_helm` of `helm_ja_nee`? Lees `if ...:` hardop met elke naam en leg je keuze uit.

**d.** Iemand schrijft `totaal = dagen * DAGPRIJS` en zet tien regels later het gemiddelde per dag in hetzelfde vakje `totaal`. Wat is erger: een naam van één letter, of een naam die niet klopt? Leg uit.

**e.** Zet onder je constanten de regel `DAGPRIJS = 12` en voer uit. Geeft Python een foutmelding? Wat betekenen de hoofdletters dus wel, en wat niet?

## Opdracht 5: knap de quiz op

Dit is de quiz uit de vorige les. Met de antwoorden `8` en `x` print hij `Voldoende`, want de helft goed of meer is voldoende.

```python
def a(v):
    s = 0
    for x in v:
        b = input(x["tekst"] + " ")
        if b == x["antwoord"]:
            s = s + 1
    return s
def c(s, n):
    if s >= n * 0.5:
        return "Voldoende"
    else:
        return "Nog even oefenen"
q = [{"tekst": "Hoeveel bits zitten er in een byte?", "antwoord": "8"},
     {"tekst": "Welk woord start een functie?", "antwoord": "def"}]
p = a(q)
print(c(p, len(q)))
```

**a.** Vul de tabel in.

| oude naam | wat is het? | nieuwe naam |
| --- | --- | --- |
| `a` | | |
| `v` | | |
| `s` | | |
| `x` | | |
| `b` | | |
| `c` | | |
| `n` | | |
| `q` | | |
| `p` | | |

**b.** Welk getal heeft een betekenis? Schrijf de regel met de constante op.

**c.** Schrijf boven elke functie één zin commentaar die zegt wat de functie doet.

**d.** Schrijf het hele programma opnieuw, op papier of op de computer. Controleer het met het kader bovenaan dit werkblad.

## Opdracht 6: je eigen cijferrapport (extra)

**a.** Open je cijferrapport van D1.19. Er staan drie getallen met een betekenis in. Welke?

**b.** Knap het programma op met het kader bovenaan dit werkblad. Voer na elke verandering uit.
