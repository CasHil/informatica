# Antwoorden D1.20: Leesbare code schrijven

Alle code is uitgevoerd met Python 3.13. Bij namen bestaat niet één goed antwoord. Een naam is goed als je zonder de rest van de code kunt zeggen wat erin zit of wat de functie doet.

## Ontdekken: twee keer hetzelfde programma

Het programma van slide 3:

```python
def f(a, b):
    c = a * b
    if a >= 10:
        c = c - 15
    return c
x = int(input("Aantal: "))
y = f(x, 12.5)
print(y)
```

Het programma van slide 4:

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

aantal = int(input("Aantal: "))
bedrag = bereken_totaal(aantal, PRIJS_PER_KAARTJE)
print(bedrag)
```

Waar het voor is: uitrekenen wat een aantal kaartjes kost, met een groepskorting van 15 euro vanaf 10 kaartjes.

Beide programma's geven dezelfde uitvoer. Invoer 12 geeft `135.0` (12 × 12,50 = 150, min 15). Invoer 4 geeft `50.0`, invoer 9 geeft `112.5`, invoer 10 geeft `110.0`.

De korting van 15 naar 20: in het eerste programma regel 4, maar dat kun je alleen weten als je al weet wat het programma doet. In het tweede programma regel 3.

## Opdracht 1

**a.** (T1)

| oude naam | wat zit erin? | nieuwe naam |
| --- | --- | --- |
| `l` | de lijst met leeftijden (in de functie) | `leeftijden` |
| `i` | één leeftijd uit de lijst | `leeftijd` |
| `n` | hoeveel volwassenen er tot nu toe geteld zijn | `aantal` of `aantal_volwassenen` |
| `p` | de lijst met leeftijden (in het hoofdprogramma) | `leeftijden` |

`l` en `p` mogen dezelfde naam krijgen: het ene vakje zit in het kader van de functie, het andere in het hoofdprogramma (D1.12). Een andere naam voor `p`, zoals `leeftijden_groep`, is ook goed.

Veelgemaakte fout: `lijst` voor `l`. Dat zegt welk soort ding het is, niet wat erin zit.

**b.** (T1) `tel_volwassenen`. Ook goed: `tel_18_plus`, `aantal_volwassenen` is minder goed (geen werkwoord, klinkt als een vakje). Niet goed: `tel` (wat?), `volwassenen` (klinkt als een lijst), `functie1`.

**c.** (T1) 18, de leeftijd waarop iemand volwassen is. Bijvoorbeeld `VOLWASSEN_VANAF = 18`. De 0 en de 1 zijn de start en de stap van een teller: die krijgen geen naam.

**d.** (T1)

```python
VOLWASSEN_VANAF = 18

# Telt hoeveel leeftijden in de lijst volwassen zijn.
def tel_volwassenen(leeftijden):
    aantal = 0
    for leeftijd in leeftijden:
        if leeftijd >= VOLWASSEN_VANAF:
            aantal = aantal + 1
    return aantal

leeftijden = [15, 22, 17, 30, 18]
print(tel_volwassenen(leeftijden))
```

**e.** (T1) Nog steeds `3` (22, 30 en 18).

## Opdracht 2

**a.** (I)

| | nuttig, overbodig of fout? | waarom? |
| --- | --- | --- |
| 1 | overbodig | het commentaar zegt precies wat de code al zegt |
| 2 | nuttig | zegt wat 40 betekent; dat zie je niet aan het getal |
| 3 | fout | de code geeft 20% korting (er blijft 80% over), het commentaar zegt 10% |
| 4 | nuttig | zegt wat de functie teruggeeft en waar de grens ligt (18 telt mee), zonder dat je het blok hoeft te lezen |
| 5 | overbodig | dat zie je aan `for` |
| 6 | nuttig | zegt waarom er wordt afgerond |

Bij 4 mag een leerling ook "overbodig" zeggen met als reden dat de naam het al zegt. Dat is een goed argument; het commentaar voegt alleen de grens toe.

**b.** (T2) Met een constante: `LESWEKEN = 40` bovenaan en `lessen = lessen_per_week * LESWEKEN`. Een goede naam is beter dan commentaar: hij staat op elke plek waar het getal gebruikt wordt.

**c.** (I) Een lezer vertrouwt het commentaar en leest de code niet meer na. Hij denkt dat de korting 10% is en rekent daarmee verder. Commentaar wordt niet uitgevoerd, dus niemand merkt dat het niet klopt. Daarom: verander je de code, verander dan ook het commentaar.

## Opdracht 3

**a.** (T1)

| oude naam of getal | nieuwe naam |
| --- | --- |
| `h` | `bereken_huur` |
| `d` | `dagen` |
| `k` | `met_helm` |
| `t` | `totaal` |
| `9` | `DAGPRIJS` |
| `3` | `HELMPRIJS` |
| `5` | `KORTING_NA_DAGEN` |
| `10` | `KORTING` |

Andere namen zijn goed als ze zeggen wat het is. Let op de functienaam (een werkwoord) en op de hoofdletters bij de constanten.

**b, c en d.** (T1)

```python
DAGPRIJS = 9
HELMPRIJS = 3
KORTING_NA_DAGEN = 5
KORTING = 10

# Geeft terug wat het huren van een fiets kost, in euro's.
def bereken_huur(dagen, met_helm):
    totaal = dagen * DAGPRIJS
    if met_helm:
        # de helm betaal je één keer, niet per dag
        totaal = totaal + HELMPRIJS
    if dagen > KORTING_NA_DAGEN:
        totaal = totaal - KORTING
    return totaal

print(bereken_huur(2, True))
print(bereken_huur(7, False))
```

Uitvoer: `21` (2 × 9 + 3) en `53` (7 × 9 = 63, min 10).

Veelgemaakte fouten:

- Een naam op één plek vergeten. Python 3.11 en nieuwer zegt dan bijvoorbeeld `NameError: name 'd' is not defined. Did you mean: 'id'?`. De suggestie slaat nergens op; kijk naar de naam vóór de punt.
- `dagen >= KORTING_NA_DAGEN` typen in plaats van `>`. De twee tests laten dat niet zien; `bereken_huur(5, False)` wel: dat moet 45 zijn.
- `True` en `False` vervangen door `"ja"` en `"nee"`. Dan is er meer veranderd dan een naam: `if met_helm:` is bij de tekst `"nee"` ook waar.

**e.** (T2) Eén regel: `DAGPRIJS = 10`. Het programma print daarna `23` (2 × 10 + 3) en `60` (7 × 10 = 70, min 10). In het oude programma moest je weten welke 9 de dagprijs is; hier stond hij er één keer, maar in een groter programma staat zo'n getal op meer plekken.

## Opdracht 4

**a.** (T2)

```python
def bereken_huur(dagen, met_helm):
    """Geeft terug wat het huren van een fiets kost, in euro's."""
    totaal = dagen * DAGPRIJS
    ...
```

`help(bereken_huur)` laat zien:

```text
Help on function bereken_huur in module __main__:

bereken_huur(dagen, met_helm)
    Geeft terug wat het huren van een fiets kost, in euro's.
```

In sommige editors sluit je het hulpscherm met de toets `q`.

**b.** (T2) Commentaar achter een `#` slaat Python over. Een docstring bewaart Python bij de functie, zodat iemand die de functie gebruikt de uitleg kan opvragen zonder de code te openen.

**c.** (I) `met_helm`. De regel `if met_helm:` lees je als een zin: als (de huurder een fiets) met helm (wil). Bij `helm` denk je aan een ding, niet aan ja of nee. `helm_ja_nee` zegt niet welke van de twee `True` is. Namen voor `True`/`False` beginnen vaak met `is_`, `heeft_` of `met_`.

**d.** (I) Een naam die niet klopt is erger. Bij `t` weet de lezer dat hij moet uitzoeken wat erin zit. Bij `totaal` gelooft hij de naam en rekent hij verder met een gemiddelde alsof het een totaal is. Oplossing: een tweede vakje met een eigen naam, zoals `gemiddeld_per_dag`.

**e.** (T2) Nee, Python geeft geen foutmelding. Het programma rekent verder met 12 en print `27` en `74`. De hoofdletters zijn een afspraak tussen programmeurs: "dit vakje verander ik niet". Python controleert die afspraak niet.

## Opdracht 5

**a.** (T2)

| oude naam | wat is het? | nieuwe naam |
| --- | --- | --- |
| `a` | de functie die alle vragen stelt en de goede antwoorden telt | `speel_quiz` |
| `v` | de lijst met vragen (parameter) | `vragen` |
| `s` | het aantal goede antwoorden | `score` |
| `x` | één vraag uit de lijst | `vraag` |
| `b` | wat de speler intypt | `antwoord` |
| `c` | de functie die een oordeel geeft | `geef_oordeel` |
| `n` | het aantal vragen | `aantal` of `aantal_vragen` |
| `q` | de lijst met vragen (hoofdprogramma) | `vragen` |
| `p` | de score (hoofdprogramma) | `score` |

**b.** (T2) 0.5: de grens voor een voldoende, de helft goed. Bijvoorbeeld `VOLDOENDE_VANAF = 0.5`.

**c en d.** (T2)

```python
VOLDOENDE_VANAF = 0.5

# Stelt alle vragen en geeft terug hoeveel antwoorden goed waren.
def speel_quiz(vragen):
    score = 0
    for vraag in vragen:
        antwoord = input(vraag["tekst"] + " ")
        if antwoord == vraag["antwoord"]:
            score = score + 1
    return score

# Geeft een oordeel als tekst. Erin: de score en het aantal vragen.
def geef_oordeel(score, aantal):
    if score >= aantal * VOLDOENDE_VANAF:
        return "Voldoende"
    else:
        return "Nog even oefenen"

vragen = [{"tekst": "Hoeveel bits zitten er in een byte?", "antwoord": "8"},
          {"tekst": "Welk woord start een functie?", "antwoord": "def"}]
score = speel_quiz(vragen)
print(geef_oordeel(score, len(vragen)))
```

Met de antwoorden `8` en `x` print het programma nog steeds `Voldoende`.

Let op: de teksten `"tekst"` en `"antwoord"` tussen de rechte haken zijn geen namen van vakjes maar sleutels van de dictionary. Wie die verandert, moet ze ook in de lijst met vragen veranderen.

## Opdracht 6

**a.** (I) Eén mogelijke functie:

```python
KORTING = 0.2

# Geeft de prijs na korting terug, in euro's.
def bereken_prijs_met_korting(prijs):
    return prijs * KORTING

print(bereken_prijs_met_korting(10))
```

Een lezer verwacht `8.0`, maar er komt `2.0` uit: de functie geeft de korting terug, niet de prijs na korting. Goed is elke functie waarbij namen en commentaar iets beloven wat de code niet doet.

**b.** (I) Bijvoorbeeld: "Doet de code wat de naam en het commentaar beloven? Test met een invoer waarvan je de uitkomst al weet." Vraag 5 vergelijkt alleen met de oude uitvoer, en die kan zelf al fout zijn.

## Controlemomenten in de les

| Moment | Antwoord |
| --- | --- |
| Voorkennis (slide 2) | A: een getal |
| 1 (slide 8) | C: `aantal_fout` |
| 2 (slide 10) | A: de 5.5 |
| 3 (slide 12) | C: `# 21% btw erbij` |
| 4 (slide 14) | B: het hoofdprogramma |
| 5 (slide 15) | `tel_volwassenen` of een andere naam met een werkwoord |

## Exit-ticket

1. (T1) Doel 1. Bijvoorbeeld `bereken_prijs_met_btw(prijs, aantal)`. Veelgemaakte fouten: alleen de functie een naam geven, of namen als `prijs1`. Goed als de functienaam een werkwoord heeft en de twee parameters zeggen wat erin zit. Een leerling die ook `BTW = 1.21` als constante noemt, heeft doel 1 helemaal.
2. (T2) Doel 2. Nee. Het zegt wat er al staat (en het gebruikt de onduidelijke namen). Nuttig zou zijn: wat 1.21 betekent.
3. (R) Doel 3. Constanten, functies, hoofdprogramma. Veelgemaakte fout: het hoofdprogramma bovenaan.
4. Eigen antwoord.
