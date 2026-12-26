# Antwoorden D1.23: Eigen programma 2: de kern bouwen en testen

Elk tweetal bouwt een ander programma. Hier staat wat ik nodig heb om te begeleiden en af te tekenen: het geraamte en de kern van de uitleenlijst, de criteria voor mijlpaal 2 en 3, de regelvraag, veelgemaakte fouten, en bij elk idee uit het menu een kern als voorbeeld. Het beoordelingsmodel staat in de [antwoorden van D1.25](../D1.25-practicum-afronden/antwoorden.md).

Alle code is uitgevoerd met Python 3.13. Er zit niets in wat de leerlingen niet hebben gehad. Een programma dat er anders uitziet maar aan de eigen eisen voldoet en de tests doorstaat, is goed.

## Het voorbeeld uit de les: de uitleenlijst

**Het geraamte (voor slide 6).** Het hoofdprogramma, drie voorlopige versies en de proefgegevens: 22 regels.

```python
def vraag_spul():
    return {"wat": "nog niet af", "wie": "nog niet af"}

def toon_lijst(spullen):
    print("toon_lijst: nog niet af")

def tel_spullen(spullen, wie):
    return 0

spullen = [
    {"wat": "rekenmachine", "wie": "Noor"},
    {"wat": "oplader", "wie": "Daan"},
    {"wat": "boek", "wie": "Noor"},
]
keuze = ""
while keuze != "s":
    keuze = input("t = toevoegen, l = lijst, p = per persoon, s = stoppen: ")
    if keuze == "t":
        spullen.append(vraag_spul())
    elif keuze == "l":
        toon_lijst(spullen)
    elif keuze == "p":
        wie = input("Wie? ")
        print(wie, "heeft", tel_spullen(spullen, wie), "spullen van mij")
print("Tot ziens!")
```

Uitvoeren en `l`, `p`, `Noor`, `s` typen geeft:

```text
t = toevoegen, l = lijst, p = per persoon, s = stoppen: l
toon_lijst: nog niet af
t = toevoegen, l = lijst, p = per persoon, s = stoppen: p
Wie? Noor
Noor heeft 0 spullen van mij
t = toevoegen, l = lijst, p = per persoon, s = stoppen: s
Tot ziens!
```

Ontbreekt een voorlopige versie, dan komt de fout pas als de gebruiker die keuze maakt: `NameError: name 'tel_spullen' is not defined`. Daarom staat bij mijlpaal 2 dat elke keuze geprobeerd moet zijn.

**De kern.** Zonder commentaar en witregels 31 regels: `vraag_spul` 4, `toon_lijst` 5, `tel_spullen` 6, het hoofdprogramma 16. Dat zijn de getallen van slide 3.

```python
# Uitleenlijst: wie heeft mijn spullen?

# Vraagt wat er is uitgeleend en aan wie. Geeft één spul terug.
def vraag_spul():
    wat = input("Wat leen je uit? ")
    wie = input("Aan wie? ")
    return {"wat": wat, "wie": wie}

# Laat alle spullen zien, met een nummer ervoor.
def toon_lijst(spullen):
    nummer = 1
    for spul in spullen:
        print(nummer, spul["wat"], "is bij", spul["wie"])
        nummer = nummer + 1

# Geeft terug hoeveel spullen deze persoon heeft.
def tel_spullen(spullen, wie):
    aantal = 0
    for spul in spullen:
        if spul["wie"] == wie:
            aantal = aantal + 1
    return aantal

# proefgegevens: zo hoef ik bij het testen niet steeds alles in te typen
spullen = [
    {"wat": "rekenmachine", "wie": "Noor"},
    {"wat": "oplader", "wie": "Daan"},
    {"wat": "boek", "wie": "Noor"},
]
keuze = ""
while keuze != "s":
    keuze = input("t = toevoegen, l = lijst, p = per persoon, s = stoppen: ")
    if keuze == "t":
        spullen.append(vraag_spul())
    elif keuze == "l":
        toon_lijst(spullen)
    elif keuze == "p":
        wie = input("Wie? ")
        print(wie, "heeft", tel_spullen(spullen, wie), "spullen van mij")
print("Tot ziens!")
```

**De tests van slide 7.** Met de `return` in de lus (de fout van slide 7) geven de drie tests 1, 0 en `None`. Met de `return` onder de lus geven ze 2, 0 en 0.

| test | soort | verwacht | met de fout | hersteld |
| --- | --- | --- | --- | --- |
| `tel_spullen(spullen, "Noor")` | gewoon geval | 2 | 1 | 2 |
| `tel_spullen(spullen, "Sam")` | randgeval: niemand | 0 | 0 | 0 |
| `tel_spullen([], "Noor")` | randgeval: lege lijst | 0 | `None` | 0 |

Waarom `None`: bij een lege lijst wordt het blok van de lus nooit uitgevoerd. De functie komt aan het eind zonder een `return` tegen te komen, en geeft dan `None` terug (D1.11).

**De tests van de kern-eisen**, met het hele programma:

| eis | wat ik typ | verwacht en gekregen |
| --- | --- | --- |
| K2 | `l` | `1 rekenmachine is bij Noor`, `2 oplader is bij Daan`, `3 boek is bij Noor` |
| K3 | `p`, `Noor` | `Noor heeft 2 spullen van mij` |
| K3, randgeval | `p`, `Sam` | `Sam heeft 0 spullen van mij` |
| K1 | `t`, `fiets`, `Sam`, dan `l` | een vierde regel: `4 fiets is bij Sam` |
| het menu (geen eigen eis) | `x`, dan `s` | na `x` komt het menu terug; na `s` staat er `Tot ziens!` |

De eerste vier rijen zijn de vier tests die in D1.24 (slide 3) terugkomen als test 1 tot en met 4: `l` is daar test 1, `p`, `Noor` test 2, `p`, `Sam` test 3 en het toevoegen test 4.

Wat de tests ook laten zien: `Sam heeft 1 spullen` is geen goed Nederlands, en `noor` met een kleine letter geeft 0. Dat zijn geen fouten in de kern: het zijn uitbreidingen voor les 3.

## Mijlpaal 2: het geraamte draait

Een buurtweetal tekent af op het werkblad; is er nog geen ander tweetal klaar, dan ik. De drie punten:

1. Het programma start zonder foutmelding.
2. Elke functie van de functiekaarten bestaat, met de goede parameters.
3. Bij elke keuze gebeurt iets, al is het "nog niet af".

Ik controleer steekproefsgewijs. Wat een buurtweetal vaak doorlaat: een voorlopige versie die `None` teruggeeft (alleen `print`), en functies zonder parameters terwijl de kaart er wel noemt.

## Mijlpaal 3: de kern werkt

Een buurtweetal tekent af. Is er nog geen ander tweetal klaar, dan doe ik het. Dit moet kloppen:

1. Bij elke kern-eis staat op het werkblad een test met de uitkomst (stap 5).
2. Bij elke functie staat minstens één test in de tabel van stap 4; havo heeft bij minstens één functie een randgeval, vwo bij minstens twee.
3. De twee tests die het buurtweetal kiest, geven wat het tweetal verwachtte.

Voldoet het programma nog niet aan alle basiseisen (het aantal functies, het bestand of de bibliotheek), dan is dat geen reden om niet af te tekenen: dat mag er bij de uitbreidingen bij komen. Zie ik het, dan zeg ik het wel.

## De regelvraag

In het hele practicum stel ik elke leerling één vraag over het eigen programma, ergens in D1.23 tot en met D1.25. Ik wijs een regel aan in een functie die de ander heeft getypt (het werkblad zegt wie wat typte). Eén vraag, hoogstens een minuut.

| Soort vraag | Voorbeeld bij de uitleenlijst | Wat ik wil horen |
| --- | --- | --- |
| Wat doet deze regel? | "Wat doet `if spul["wie"] == wie:`?" | Hij kijkt bij dit ene spul of de naam gelijk is aan de naam die gezocht wordt |
| Waar komt deze waarde vandaan? | "Wat zit er in `wie` als deze functie begint?" | De naam die het hoofdprogramma meegeeft bij de aanroep |
| Wat als ik dit verander? | "Wat gebeurt er als ik `aantal = 0` in de lus zet?" | Dan begint het tellen elke ronde opnieuw; er komt 0 of 1 uit |
| Wat gebeurt er op de rand? | "Wat geeft deze functie bij een lege lijst?" | 0: de lus doet niets en `aantal` is nog 0 |
| Wat gaat waarheen? | "Wat doet het hoofdprogramma met wat `vraag_spul` teruggeeft?" | Het zet de dictionary achteraan in de lijst met `append` |

Ik noteer per leerling een niveau op mijn lijst:

| Niveau | Wat ik hoor |
| --- | --- |
| 0 | Geen antwoord, of een antwoord dat niet over deze regel gaat |
| 1 | Zegt wat er staat ("als wie gelijk is aan wie"), maar niet waarvoor |
| 2 | Legt in eigen woorden uit wat de regel doet en waarom hij er staat |
| 3 | Kan ook voorspellen wat er gebeurt als de regel verandert of de invoer op de rand zit |

Bij niveau 0 laat de leerling zich de functie door de partner uitleggen, en ik kom later terug. Dat is geen straf: het is de afspraak van D1.22 dat je elke regel kunt uitleggen. Is het dan weer niveau 0, dan volgt het gesprek dat in de antwoorden van D1.25 staat.

## Veelgemaakte fouten bij het bouwen

- **Alles tegelijk typen.** Het tweetal heeft veertig regels en een foutmelding. Ik laat ze de nieuwe functies terugzetten op de voorlopige versie en één voor één terugplaatsen.
- **De uitkomst wordt niet opgevangen:** `tel_spullen(spullen, wie)` op een eigen regel, zonder `print` of toekenning (D1.12).
- **`print` in plaats van `return`** in een functie waar een waarde uit moet komen. Het hoofdprogramma laat dan `None` zien.
- **De functie gebruikt de lijst van het hoofdprogramma in plaats van de parameter.** Het werkt, tot je de functie test met een andere lijst. De test met de lege lijst (`tel_spullen([], "Noor")`) laat het zien: er komt dan 2 uit in plaats van 0.
- **De proefgegevens hebben een andere vorm dan wat de eigen functie maakt:** andere sleutels, of een tekst waar een getal moet staan. Dan werkt alles met de proefgegevens en loopt het vast na toevoegen, of andersom. Test daarom altijd ook één keer met iets wat je zelf hebt toegevoegd.
- **Een cijfer of aantal als tekst** (`input` zonder `int` of `float`): een `TypeError` bij het rekenen (D1.3).
- **De testregels blijven staan.** Ze horen weg voor het bewaren; in les 3 lopen we daarop na met de vijf vragen.

## Een kern bij elk idee uit het menu

Voorbeelden om tweetallen mee te helpen en om te zien wat een kern op niveau is. Ik deel ze niet uit. Elk voorbeeld heeft drie functies; vwo heeft een vierde nodig, die vaak bij de eerste uitbreiding komt.

### 1 Woordjes overhoren

```python
# Vraagt één woord. Geeft True terug bij een goed antwoord, anders False.
def overhoor(woord):
    antwoord = input("Wat is " + woord["nl"] + " in het Engels? ")
    if antwoord == woord["en"]:
        print("Goed!")
        return True
    else:
        print("Fout. Het is:", woord["en"])
        return False

# Overhoort alle woorden. Geeft het aantal goede antwoorden terug.
def overhoor_alles(woorden):
    score = 0
    for woord in woorden:
        if overhoor(woord):
            score = score + 1
    return score

# Geeft een oordeel als tekst terug.
def geef_oordeel(score, aantal):
    if score == aantal:
        return "Alles goed!"
    elif score >= aantal / 2:
        return "Voldoende"
    else:
        return "Nog even oefenen"

woorden = [
    {"nl": "hond", "en": "dog"},
    {"nl": "kat", "en": "cat"},
    {"nl": "fiets", "en": "bike"},
]
score = overhoor_alles(woorden)
print("Je had", score, "van de", len(woorden), "goed.")
print(geef_oordeel(score, len(woorden)))
```

Randgevallen: een lege lijst met woorden (dan is 0 van de 0 "Alles goed!"), een antwoord met een hoofdletter (`Dog` is fout).

### 2 Cijferoverzicht

```python
# Vraagt een vak en een cijfer. Geeft ze samen terug als dictionary.
def vraag_cijfer():
    vak = input("Welk vak? ")
    getal = float(input("Welk cijfer? "))
    return {"vak": vak, "cijfer": getal}

# Laat alle cijfers zien.
def toon_cijfers(cijfers):
    for cijfer in cijfers:
        print(cijfer["vak"], cijfer["cijfer"])

# Geeft het gemiddelde van alle cijfers terug. Zonder cijfers is dat 0.
def gemiddelde(cijfers):
    if len(cijfers) == 0:
        return 0
    totaal = 0
    for cijfer in cijfers:
        totaal = totaal + cijfer["cijfer"]
    return totaal / len(cijfers)

cijfers = [
    {"vak": "wiskunde", "cijfer": 6.5},
    {"vak": "Engels", "cijfer": 8.0},
]
keuze = ""
while keuze != "s":
    keuze = input("t = toevoegen, o = overzicht, g = gemiddelde, s = stoppen: ")
    if keuze == "t":
        cijfers.append(vraag_cijfer())
    elif keuze == "o":
        toon_cijfers(cijfers)
    elif keuze == "g":
        print("Gemiddelde:", gemiddelde(cijfers))
print("Tot ziens!")
```

Randgeval: het gemiddelde van een lege lijst. Zonder de eerste twee regels van `gemiddelde` geeft dat `ZeroDivisionError: division by zero`.

### 3 Kantinekassa

```python
PRIJZEN = {"broodje": 2.50, "soep": 1.75, "appel": 0.60}

# Vraagt producten en aantallen tot de klant klaar is. Geeft de bestelling terug als lijst.
def vraag_bestelling():
    bestelling = []
    product = input("Product (of klaar): ")
    while product != "klaar":
        if product in PRIJZEN:
            aantal = int(input("Hoeveel? "))
            bestelling.append({"product": product, "aantal": aantal})
        else:
            print("Dat verkopen we niet.")
        product = input("Product (of klaar): ")
    return bestelling

# Geeft terug wat de hele bestelling kost.
def bereken_totaal(bestelling):
    totaal = 0
    for regel in bestelling:
        totaal = totaal + regel["aantal"] * PRIJZEN[regel["product"]]
    return totaal

# Laat de bon zien: één regel per product.
def toon_bon(bestelling):
    for regel in bestelling:
        print(regel["aantal"], "x", regel["product"])

bestelling = vraag_bestelling()
toon_bon(bestelling)
print("Totaal:", bereken_totaal(bestelling), "euro")
```

Randgevallen: meteen `klaar` typen (een lege bon, totaal 0), een product dat niet bestaat. `vraag_bestelling` en `bereken_totaal` lezen de constante `PRIJZEN`; dat mag (D1.20).

### 4 Stembus

```python
# Laat alle opties zien met een nummer ervoor.
def toon_opties(opties):
    nummer = 1
    for optie in opties:
        print(nummer, optie["naam"])
        nummer = nummer + 1

# Geeft de naam terug van de optie met de meeste stemmen.
def zoek_winnaar(opties):
    beste = opties[0]
    for optie in opties:
        if optie["stemmen"] > beste["stemmen"]:
            beste = optie
    return beste["naam"]

# Geeft terug hoeveel stemmen er in totaal zijn.
def tel_stemmen(opties):
    totaal = 0
    for optie in opties:
        totaal = totaal + optie["stemmen"]
    return totaal

opties = [
    {"naam": "pretpark", "stemmen": 0},
    {"naam": "schaatsen", "stemmen": 0},
    {"naam": "museum", "stemmen": 0},
]
toon_opties(opties)
keuze = int(input("Jouw stem (0 = stoppen): "))
while keuze != 0:
    opties[keuze - 1]["stemmen"] = opties[keuze - 1]["stemmen"] + 1
    keuze = int(input("Jouw stem (0 = stoppen): "))
print("Er is", tel_stemmen(opties), "keer gestemd.")
print("De winnaar is:", zoek_winnaar(opties))
```

Randgevallen: meteen 0 typen (niemand stemt: de eerste mogelijkheid "wint" met 0 stemmen), een nummer dat niet bestaat (`IndexError: list index out of range`), gelijkspel. Alle drie zijn goede uitbreidingen.

### 5 Dobbelspel

```python
import random

DOEL = 30

# Gooit één dobbelsteen. Geeft het aantal ogen terug.
def gooi():
    return random.randint(1, 6)

# Laat het totaal tot nu toe zien en speelt één beurt. Geeft de punten van deze beurt terug.
def speel_beurt(totaal):
    print("Je totaal:", totaal)
    punten = 0
    keuze = "g"
    while keuze == "g":
        worp = gooi()
        print("Je gooit", worp)
        if worp == 1:
            print("Pech: de punten van deze beurt ben je kwijt.")
            punten = 0
            keuze = "s"
        else:
            punten = punten + worp
            print("Deze beurt:", punten)
            keuze = input("g = nog een keer gooien, s = stoppen: ")
    return punten

# Geeft het totaal van alle beurten terug.
def tel_op(beurten):
    totaal = 0
    for punten in beurten:
        totaal = totaal + punten
    return totaal

beurten = []
while tel_op(beurten) < DOEL:
    beurten.append(speel_beurt(tel_op(beurten)))
print("Je hebt", DOEL, "punten gehaald in", len(beurten), "beurten.")
```

Testen met toeval is lastig. Tip voor het tweetal: laat `gooi` tijdens het testen een vast getal teruggeven (`return 4`, daarna `return 1`). Test met `return 1` alleen de functie, met `print(speel_beurt(0))`, en zet de `while`-lus van het hoofdprogramma zolang uit met `#`: je haalt dan nooit punten, dus die lus stopt niet. Dat is een voorlopige versie die je als proefgegevens gebruikt.

### 6 Tekstavontuur

```python
# Stelt de vraag tot de speler een van de twee keuzes typt. Geeft de keuze terug.
def kies(vraag, keuze1, keuze2):
    antwoord = ""
    while antwoord != keuze1 and antwoord != keuze2:
        antwoord = input(vraag + " (" + keuze1 + "/" + keuze2 + ") ")
    return antwoord

# Geeft True terug als het voorwerp in de rugzak zit, anders False.
def zit_in(rugzak, gezocht):
    gevonden = False
    for voorwerp in rugzak:
        if voorwerp == gezocht:
            gevonden = True
    return gevonden

# Laat zien wat er in de rugzak zit.
def toon_rugzak(rugzak):
    print("In je rugzak:", len(rugzak), "voorwerpen")
    for voorwerp in rugzak:
        print("-", voorwerp)

rugzak = []
print("Je staat voor een oud huis.")
keuze = kies("Ga je eerst naar de schuur of naar de deur?", "schuur", "deur")
if keuze == "schuur":
    print("In de schuur ligt een sleutel. Je neemt hem mee.")
    rugzak.append("sleutel")
toon_rugzak(rugzak)
print("Je staat bij de deur. Hij zit op slot.")
if zit_in(rugzak, "sleutel"):
    print("De sleutel past. Je bent binnen. Gewonnen!")
else:
    print("Je kunt er niet in en het wordt donker. Verloren.")
```

Randgevallen: een keuze die niet bestaat (de vraag komt terug), een lege rugzak.

## De controlemomenten

- **Slide 2:** B (T1). **Slide 8:** C (T1). **Slide 9:** A (T2). **Slide 11:** B (T1). De betekenis van de foute antwoorden staat in de notities bij de slides.
- **Slide 3 (T1):** Finn 31 regels, Yara 6. Goed is ook: "alles" en "alleen `tel_spullen`".

## Een fout die je tests missen (extra)

(I) Ja, dat kan bijna altijd. Voorbeeld: zet in `tel_spullen` `aantal = 2` in plaats van `aantal = aantal + 1`. De drie tests van slide 7 geven nog 2, 0 en 0. De test die het vindt: `tel_spullen(spullen, "Daan")`, verwacht 1, gekregen 2.

## Exit-ticket

1. (T1, doel 1) Bijvoorbeeld: `def gemiddelde(cijfers):` met daaronder `return 0`. Goed als de naam en de parameters van de functiekaart komen en de `return` past bij de soort die de kaart belooft. Veelgemaakte fouten: een `print` in plaats van een `return`, een kale `return` (dat geeft `None`) en een tekst waar een getal moet komen.
2. (T2, doel 2) Bijvoorbeeld voor `gemiddelde`: gewoon geval `gemiddelde([6, 8])`, verwacht 7.0; randgeval `gemiddelde([])`, verwacht 0 (of: "een melding dat er geen cijfers zijn"). Veelgemaakte fouten: twee gewone gevallen en een test zonder verwachting.
3. (T2, doel 3) In de nieuwe functie: het programma werkte voordat die erbij kwam, en de rest is niet veranderd. Daarna in de regel die de nieuwe functie aanroept. Veelgemaakte fouten: "in het hoofdprogramma, want daar zie ik de uitvoer" en "overal".
4. Eigen antwoord. Ik sorteer hierop: wie nog geen functie af heeft, bezoek ik in D1.24 het eerst.
