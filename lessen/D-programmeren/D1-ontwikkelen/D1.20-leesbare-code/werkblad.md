# Werkblad D1.20: Leesbare code

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Dit heb je nodig

Lees dit pas na de twee programma's op het bord.

- **Variabele:** de naam zegt wat er in het vakje zit. `aantal`, `prijs`, `leeftijden`.
- **Functie:** de naam zegt wat de functie doet en begint met een werkwoord. `bereken_totaal`, `tel_onvoldoendes`.
- **Constante:** een getal met een betekenis krijgt een naam in hoofdletters, bovenaan. `GROEPSKORTING = 15`.
- **Commentaar:** zegt wat je niet aan de code ziet. Wat een functie doet, of waarom iets zo moet. Niet wat er al staat.
- **Opbouw:** eerst de constanten, dan de functies, dan het hoofdprogramma. Een witregel ertussen.
- Namen schrijf je met kleine letters, met een onderstreepje tussen de woorden. Alleen constanten krijgen hoofdletters.
- Na elke verandering voer je het programma uit. De uitvoer moet gelijk blijven.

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

**Vijf vragen bij elk programma dat je inlevert**

1. Kan ik bij elke naam zeggen wat het is, zonder de rest te lezen?
2. Staat elk getal met een betekenis bovenaan als constante?
3. Staat boven elke functie één zin die zegt wat hij doet?
4. Is de volgorde constanten, functies, hoofdprogramma, met witregels?
5. Geeft het programma nog dezelfde uitvoer?

## Opdracht 1: samen, knap dit programma op

Dit programma print `3`. Het telt hoeveel mensen 18 jaar of ouder zijn.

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

**a.** (schrijven) Geef elke variabele een betere naam. De eerste doen we samen.

| oude naam | wat zit erin? | nieuwe naam |
| --- | --- | --- |
| `l` | | |
| `i` | | |
| `n` | | |
| `p` | | |

**b.** (schrijven) Geef de functie `g` een betere naam. Begin met een werkwoord.

Nieuwe naam: ............................................

**c.** (schrijven) Welk getal in dit programma heeft een betekenis? Schrijf de regel op waarmee je er een constante van maakt.

............................................................

**d.** (schrijven) Schrijf het hele programma opnieuw op, in de vaste volgorde en met je nieuwe namen. Zet boven de functie één zin commentaar. Wat moet het programma printen als je klaar bent? ..............

## Opdracht 2: nuttig, overbodig of fout? (havo)

**a.** (uitleggen) Bij elke regel code staat een regel commentaar. Zet een kruisje en schrijf in een paar woorden waarom.

| | commentaar en code | nuttig | overbodig | fout |
| --- | --- | --- | --- | --- |
| 1 | `# tel 1 op bij score`<br>`score = score + 1` | | | |
| 2 | `# een schooljaar heeft 40 lesweken`<br>`lessen = lessen_per_week * 40` | | | |
| 3 | `# 10% korting`<br>`prijs = prijs * 0.8` | | | |
| 4 | `# Geeft True terug als de leeftijd 18 of hoger is.`<br>`def is_volwassen(leeftijd):` | | | |
| 5 | `# hier begint de lus`<br>`for cijfer in cijfers:` | | | |
| 6 | `# de kassa kent geen halve centen`<br>`bedrag = round(bedrag, 2)` | | | |

**b.** (uitleggen) Bij nummer 2 kan het ook zonder commentaar. Hoe?

**c.** (uitleggen) Waarom is commentaar dat fout is erger dan geen commentaar?

## Opdracht 3: de fietsverhuur (havo en vwo)

Dit programma rekent uit wat het huren van een fiets kost. Een fiets kost 9 euro per dag. Een helm erbij kost één keer 3 euro. Wie langer dan 5 dagen huurt, krijgt 10 euro korting.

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

Het programma print `21` en `53`.

**a.** (schrijven) Vul eerst op papier in.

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

**b.** (schrijven) Typ het programma over, maar typ meteen je nieuwe namen. Zet de vier constanten bovenaan. Houd de vaste volgorde aan, met witregels.

**c.** (traceren) Voer uit. Print je programma nog steeds `21` en `53`? Zo niet: wat heb je behalve de namen veranderd?

**d.** (schrijven) Zet boven de functie één zin commentaar die zegt wat de functie doet. Zet bij de helm één regel commentaar die zegt wat je niet aan de code ziet.

**e.** (traceren) De dagprijs gaat naar 10 euro. Hoeveel regels moet je veranderen? Wat print het programma daarna? Voorspel eerst, voer dan uit.

## Opdracht 4: de randen van leesbaar (vwo)

**a.** (schrijven) Python heeft een eigen plek voor de zin die zegt wat een functie doet: de eerste regel van het blok, tussen drie dubbele aanhalingstekens. Dat heet een docstring.

```python
def bereken_huur(dagen, met_helm):
    """Geeft terug wat het huren van een fiets kost, in euro's."""
    totaal = dagen * DAGPRIJS
```

Zet in je programma van opdracht 3 de zin boven de functie om in een docstring. Zet onderaan de regel `help(bereken_huur)` en voer uit. Wat laat Python zien? Wat is dus het verschil met commentaar achter een `#`?

**b.** (uitleggen) In het vakje `k` zit `True` of `False`. Welke naam is het best: `helm`, `met_helm` of `helm_ja_nee`? Lees de regel `if ...:` hardop met elke naam en leg je keuze uit.

**c.** (uitleggen) Iemand schrijft `totaal = dagen * DAGPRIJS` en gebruikt het vakje `totaal` tien regels later voor het gemiddelde per dag. Wat is erger: een naam van één letter, of een naam die niet klopt? Leg uit.

**d.** (traceren) Zet onder je constanten de regel `DAGPRIJS = 12` en voer uit. Geeft Python een foutmelding? Wat betekenen de hoofdletters dus wel, en wat niet?

## Opdracht 5: knap de quiz op (huiswerk, havo en vwo)

Dit is de quiz uit de vorige les, geschreven door iemand met haast. Met de antwoorden `8` en `x` print hij `Voldoende`: bij de helft goed of meer is het voldoende.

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

**a.** (schrijven) Maak een tabel met alle namen: `a`, `v`, `s`, `x`, `b`, `c`, `n`, `q` en `p`. Schrijf bij elke naam wat het is en geef een nieuwe naam.

**b.** (schrijven) Welk getal heeft een betekenis? Schrijf de regel met de constante op.

**c.** (schrijven) Schrijf boven elke functie één zin commentaar die zegt wat de functie doet.

**d.** (schrijven) Schrijf het hele programma opnieuw, op papier of op de computer. Loop daarna de vijf vragen van dit werkblad na.

## Opdracht 6: extra

(schrijven) Open je programma van D1.19 (het cijferrapport) en loop de vijf vragen na. Er staan drie getallen met een betekenis in. Welke? Verbeter minstens drie dingen en voer na elke verbetering uit.
