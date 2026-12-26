# Werkblad D1.20: Leesbare code schrijven

Naam: ............................................  Klas: ..............

**Dit leer je.** Je schrijft een programma zo op dat een ander het snel snapt.

> **De vijf vragen voor leesbare code.**
>
> 1. Kan ik bij elke naam zeggen wat het is, zonder de rest te lezen? Een variabele zegt wat erin zit; een functie begint met een werkwoord.
> 2. Staat elk getal met een betekenis bovenaan als constante, in hoofdletters?
> 3. Staat boven elke functie één zin commentaar die zegt wat hij doet? Ander commentaar zegt alleen wat je niet aan de code ziet.
> 4. Is de opbouw constanten, functies, hoofdprogramma, met witregels ertussen?
> 5. Geeft het programma nog dezelfde uitvoer? Voer na elke verandering uit.

Zo ziet een leesbaar programma eruit:

```python
PRIJS_PER_KAARTJE = 12.50
GROEP_VANAF = 10
GROEPSKORTING = 15

# Geeft terug wat een bestelling kost, in euro's.
def bereken_totaal(aantal, prijs):
    totaal = aantal * prijs
    if aantal >= GROEP_VANAF:
        # één korting per groep, niet per kaartje
        totaal = totaal - GROEPSKORTING
    return totaal

print(bereken_totaal(12, PRIJS_PER_KAARTJE))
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

**c.** Zoek het getal met een betekenis. Schrijf de regel op die er een constante van maakt.

............................................................

**d.** Schrijf het hele programma opnieuw op, met je nieuwe namen en in de vaste opbouw. Zet boven de functie één zin commentaar.

............................................................................

............................................................................

............................................................................

............................................................................

............................................................................

............................................................................

............................................................................

............................................................................

............................................................................

............................................................................

............................................................................

............................................................................

............................................................................

**e.** Wat moet je programma printen?  ..............

## Opdracht 2: nuttig, overbodig of fout? (havo)

**a.** Is het commentaar nuttig, overbodig (niet nodig, want de code zegt het al) of fout? Schrijf in een paar woorden waarom.

| | commentaar en code | nuttig, overbodig of fout? | waarom? |
| --- | --- | --- | --- |
| 1 | `# tel 1 op bij score`<br>`score = score + 1` | | |
| 2 | `# een schooljaar heeft 40 lesweken`<br>`lessen = lessen_per_week * 40` | | |
| 3 | `# 10% korting`<br>`prijs = prijs * 0.8` | | |
| 4 | `# Geeft True terug als de leeftijd 18 of hoger is.`<br>`def is_volwassen(leeftijd):` | | |
| 5 | `# hier begint de lus`<br>`for cijfer in cijfers:` | | |
| 6 | `# de kassa kent geen halve centen`<br>`bedrag = round(bedrag, 2)` | | |

`round(x, 2)` rondt `x` af op twee cijfers achter de komma.

**b.** Nummer 2 kan ook zonder commentaar. Schrijf de regels code op die dat doen.

............................................................................

............................................................................

**c.** Leg uit waarom fout commentaar erger is dan geen commentaar.

............................................................................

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

**b.** Typ het programma over op de computer en gebruik meteen betere namen. Zet de vier constanten bovenaan en houd de vaste opbouw aan.

**c.** Voer je programma uit. Print het nog steeds `21` en `53`? Zo niet: wat heb je behalve de namen veranderd?

**d.** Zet boven de functie één zin commentaar die zegt wat de functie doet. Zet bij de helm één regel commentaar die zegt wat je niet aan de code ziet.

**e.** De dagprijs wordt 10 euro. Schrijf eerst op hoeveel regels je moet veranderen en wat het programma dan print. Voer daarna uit.

............................................................................

## Opdracht 4: de randen van leesbaar (vwo)

Python heeft een eigen plek voor de zin die zegt wat een functie doet: de eerste regel van het blok, tussen drie dubbele aanhalingstekens. Dat heet een docstring.

```python
def bereken_huur(dagen, met_helm):
    """Geeft terug wat het huren van een fiets kost, in euro's."""
    totaal = dagen * DAGPRIJS
```

**a.** Maak van het commentaar boven je functie uit opdracht 3 een docstring. Zet onderaan `help(bereken_huur)` en voer uit. Schrijf op wat Python laat zien.

............................................................................

**b.** Schrijf op wat het verschil is tussen een docstring en commentaar achter een `#`.

............................................................................

**c.** In `k` zit `True` of `False`. Welke naam is het best: `helm`, `met_helm` of `helm_ja_nee`? Lees `if ...:` hardop met elke naam en leg je keuze uit.

............................................................................

**d.** Iemand schrijft `totaal = dagen * DAGPRIJS` en zet tien regels later het gemiddelde per dag in hetzelfde vakje `totaal`. Leg uit wat erger is: een naam van één letter of een naam die niet klopt.

............................................................................

**e.** Zet onder je constanten de regel `DAGPRIJS = 12` en voer uit. Schrijf op of Python een foutmelding geeft, en wat de hoofdletters dus wel en niet doen.

............................................................................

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

**b.** Zoek het getal met een betekenis. Schrijf de regel met de constante op.

............................................................................

**c.** Schrijf boven elke functie één zin commentaar die zegt wat de functie doet.

............................................................................

............................................................................

**d.** Schrijf het hele programma opnieuw, op een los blaadje of op de computer. Loop daarna de vijf vragen na.

## Opdracht 6: netjes en toch fout (extra)

**a.** Schrijf een functie die de vragen 1 tot en met 4 haalt, maar een lezer toch op het verkeerde been zet. Laat een klasgenoot voorspellen wat eruit komt en voer dan uit.

**b.** Bedenk een zesde vraag voor het lijstje bovenaan die zo'n fout wel vindt.

............................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Kijk waar elk vakje zijn waarde krijgt. Wat zit erin?
- **Opdracht 1, hint 2.** `p` is een lijst met getallen die met 18 worden vergeleken. Wat stellen die getallen voor?
- **Opdracht 2, hint 1.** Lees eerst alleen de code. Weet je door het commentaar daarna iets nieuws?
- **Opdracht 2, hint 2.** Reken bij elk getal na of het commentaar klopt met de code.
- **Opdracht 3, hint 1.** Zoek elk getal en elke letter terug in de tekst boven de code.
- **Opdracht 3, hint 2.** De 9 is de prijs van een dag. Een goede naam is `DAGPRIJS`.
- **Opdracht 4, hint 1.** Bij a: de docstring komt op de eerste regel onder `def`, ingesprongen.
- **Opdracht 4, hint 2.** Bij c: welke naam klinkt na `if` als een gewone zin?
- **Opdracht 5, hint 1.** Begin bij de onderste vier regels. Wat gaat er in `a`, en wat komt eruit?
- **Opdracht 5, hint 2.** `x` is één vraag uit de lijst `v`. Hoe heten ze dan?
- **Opdracht 6, hint 1.** Wat controleren de vragen 1 tot en met 4, en wat niet?
- **Opdracht 6, hint 2.** Schrijf eerst een nette functie. Verander daarna iets wat geen van de vier vragen ziet.
