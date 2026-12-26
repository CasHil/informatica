# Antwoorden J2.3: Eindopdracht: een programma bouwen en je paradigma verantwoorden

Alle code in deze antwoorden is uitgevoerd met Python 3.13. Er is geen "juist" paradigma bij een probleem: ik beoordeel of de keuze volgt uit het probleem en of de leerling haar verdedigt. Hoe zwaar het cijfer meetelt voor het schoolexamen, staat in het PTA van de school; dat heb ik niet kunnen nakijken. De regels van de school over AI-hulp gaan vóór wat hier staat.

## Inhoud

1. [Het beoordelingsmodel](#het-beoordelingsmodel): zeven onderdelen met niveaus en weging, en hoe het cijfer wordt berekend
2. [Havo en vwo](#havo-en-vwo)
3. [Uitgewerkte voorbeelden per probleem](#uitgewerkte-voorbeelden-per-probleem)
4. [Een sterke en een zwakke verantwoording](#een-sterke-en-een-zwakke-verantwoording)
5. [Het gesprek](#het-gesprek)
6. [Eigen werk en AI-hulp](#eigen-werk-en-ai-hulp)
7. [Antwoorden op de controlevragen en het exit-ticket](#antwoorden-op-de-controlevragen-en-het-exit-ticket)

## Het beoordelingsmodel

De eindopdracht levert één cijfer per leerling op, op basis van individueel werk. Er zijn zeven onderdelen. Elk onderdeel krijgt een niveau van 0 tot en met 3. Niveau 2 is wat ik van elke leerling verwacht.

| # | Onderdeel | Eindterm | Weging | Waar ik het zie |
| --- | --- | --- | --- | --- |
| 1 | Probleem en keuze | J2 | 15 | planblad (mijlpaal 1), verantwoording regel 1 en 2 |
| 2 | De afweging in de verantwoording | J2 | 20 | verantwoording regel 3, 4 en 5 |
| 3 | Het programma werkt | D1 | 20 | het programma, mijlpaal 2 en 3, de tests |
| 4 | Het paradigma echt gebruikt | J1 | 15 | het programma, de regelvragen in het gesprek |
| 5 | Tests | A1 | 10 | het testbestand en de uitkomsten |
| 6 | Vergelijking met de tweede versie | J1, J2 | 10 | de tweede versie, verantwoording regel 6, de wijzigingstest (vwo) |
| 7 | Uitleg van je werk in een gesprek | D1, J1 | 10 | het gesprek (mijlpaal 4) |
| | **Totaal** | | **100** | |

### De niveaus

| Onderdeel | 0 Nog niet | 1 Begin | 2 Op niveau | 3 Sterk |
| --- | --- | --- | --- | --- |
| **1 Probleem en keuze** (15) | Geen probleemanalyse, of een keuze zonder uitleg | Het probleem is beschreven, de drie vragen staan er, maar de keuze volgt er niet uit (bijvoorbeeld "ik ken dit het best") | De drie vragen zijn toegepast op het eigen probleem en de keuze volgt eruit: een eigenschap van het probleem wordt genoemd | Als 2, en de leerling benoemt waar twee vragen ja zeggen of waar het probleem grensgeval is, en wat dat voor de keuze betekent |
| **2 De afweging** (20) | Geen criteria, of alleen zwakke argumenten ("nieuwer", "sneller") | Eén criterium met reden, of geen nadeel, of geen alternatief | Twee criteria met reden, een echt nadeel, een alternatief genoemd | Als 2, en het alternatief is uitgewerkt (wat zou het kosten of opleveren). Vwo ook: de leerling noemt waar zijn keuze zwak is (een situatie waarin hij anders kiest, regel 7); havo hoeft dat niet |
| **3 Het programma werkt** (20) | Het programma start niet, of geen enkele kern-eis werkt | Minder dan alle kern-eisen werken, of de kern werkt maar het programma mist de basiseisen van het niveau | Alle kern-eisen werken in de gewone gevallen; het programma voldoet aan de basiseisen van het niveau | Als 2, en de randgevallen en ongeldige invoer worden afgehandeld |
| **4 Het paradigma echt gebruikt** (15) | De code gebruikt geen enkel kenmerk van het gekozen paradigma | Formeel in het paradigma, maar het kenmerk is niet gebruikt: een klasse als doos met losse functies, of een `map` met een functie die print | De kenmerken zijn aanwezig en de leerling kan ze in de code aanwijzen: functies zonder bijwerkingen met `map`, `filter` of `reduce` (functioneel), of klassen met gegevens en methoden die bij elkaar horen (objectgeoriënteerd) | Als 2, en het paradigma is consequent doorgevoerd en de verantwoording noemt het kenmerk bij de naam |
| **5 Tests** (10) | Geen tests | Alleen gewone gevallen, of niet alle tests zijn uitgevoerd | Havo: minstens zes tests, waarvan één randgeval. Vwo: acht, waarvan twee randgevallen. Alle zijn uitgevoerd en de uitkomsten staan erbij | Als 2, en dezelfde tests lopen ook over de tweede versie, en bij een fout is het zoekgebied beschreven |
| **6 Vergelijking** (10) | Geen tweede versie | De tweede versie werkt niet of geeft een andere uitkomst | De tweede versie geeft dezelfde uitkomst en de verantwoording noemt een verschil dat in de code te zien is. Vwo: de wijzigingstest is gedaan en de regels zijn geteld | Als 2, en de vergelijking is onderbouwd met gemeten gegevens (regels, tests, tijd) en trekt een conclusie die klopt met die gegevens |
| **7 Uitleg in gesprek** (10) | Kan aangewezen regels niet uitleggen | Zegt wat er staat, maar niet waarvoor het dient | Legt in eigen woorden uit wat een regel doet en waarom hij er staat, ook in de tweede versie | Als 2, en voorspelt wat er gebeurt als de regel verandert of als de invoer op de rand zit |

### Het cijfer berekenen

Punten per onderdeel = weging × niveau : 3. Het cijfer = 1 + 9 × (totaal aantal punten : 100), afgerond op één decimaal.

| Alles op niveau | Punten | Cijfer |
| --- | --- | --- |
| 1 | 33,3 | 4,0 |
| 2 | 66,7 | 7,0 |
| 3 | 100 | 10,0 |

De grens voor een 5,5 ligt bij 50 punten.

**Voorbeeld.** Een leerling krijgt voor onderdeel 1 tot en met 7 de niveaus 2, 1, 3, 2, 2, 2 en 1. Dat is 10 + 6,7 + 20 + 10 + 6,7 + 6,7 + 3,3 = 63,3 punten (exact opgeteld), dus een cijfer van 1 + 9 × 0,633 = 6,7. De afweging op niveau 1 trekt het cijfer omlaag, hoewel het programma sterk is. Dat is bedoeld.

**Onderdeel 7 en het gesprek.** Het niveau van onderdeel 7 is het gemiddelde van de niveaus van de twee regelvragen. Komt dat op een half uit, dan beslist de vraag over de tweede versie: is die goed, dan rond ik naar boven af, anders naar beneden.

## Havo en vwo

Het model is hetzelfde; het verschil zit in de basiseisen waar onderdeel 3, 5 en 6 naar verwijzen.

| | Havo | Vwo |
| --- | --- | --- |
| Kern (onderdeel 3) | minstens 3 functies, of 2 klassen met 3 methoden | minstens 4 functies, of 2 klassen met 4 methoden |
| Tests (onderdeel 5) | 6, waarvan 1 randgeval | 8, waarvan 2 randgevallen |
| Tweede versie (onderdeel 6) | één functie of methode | de kern, plus de wijzigingstest (een nieuwe eis in beide versies, regels tellen) |
| Verantwoording (onderdeel 2) | één pagina, regels 1 tot en met 6 | anderhalve pagina, ook regel 7 (waar zou ik anders kiezen) |

## Uitgewerkte voorbeelden per probleem

Dit zijn fragmenten die het paradigma laten zien. Ze halen niet allemaal elke kerneis en basiseis, dus zonder aanvulling zijn ze niet altijd niveau 2. Een andere aanpak met een goede reden is ook goed. Per probleem staat welke vragen ja zeggen, een paradigma dat bij mij het meest voor de hand ligt, en een uitgevoerde uitwerking.

### A. Bibliotheek

De drie vragen: dingen die veranderen (boeken: uitgeleend of niet): ja. Reeks bewerkingen: nee. Vaste stappen: nee. Meest voor de hand liggend: objectgeoriënteerd. Een lijst van dictionaries kan ook, bij een klein programma.

```python
class Boek:
    def __init__(self, titel):
        self.titel = titel
        self.lener = None
        self.dag_geleend = None
    def uitlenen(self, lener, dag):
        if self.lener is not None:
            return False
        self.lener = lener
        self.dag_geleend = dag
        return True
    def terugbrengen(self, dag):
        dagen_weg = dag - self.dag_geleend
        self.lener = None
        self.dag_geleend = None
        return dagen_weg
    def boete(self, dag):
        te_laat = dag - self.dag_geleend - 21
        if te_laat > 0:
            return te_laat * 25
        return 0
```

Tests (uitgevoerd): `boek = Boek("Zeven Sterren")`; `boek.uitlenen("Sam", 1)` geeft `True`; `boek.uitlenen("Noor", 2)` geeft `False` (al uitgeleend, randgeval); `boek.boete(25)` geeft 75 (24 dagen, 3 dagen te laat); `boek.boete(22)` geeft 0 (21 dagen, precies op de grens); `boek.boete(10)` geeft 0; `boek.terugbrengen(25)` geeft 24 en daarna is `boek.lener` leeg.

De tweede versie in een ander paradigma: een functie `boete_dict(boek, dag)` met een dictionary geeft ook 75; een functionele variant zou `boete` als zuivere functie van twee getallen schrijven. De grens van 21 dagen is het randgeval.

### B. Weerdata

De drie vragen: dingen die veranderen: nee. Reeks bewerkingen (filteren, middelen): ja. Vaste stappen: een beetje. Meest voor de hand liggend: functioneel. Imperatief is ook goed, mits de leerling zegt dat filteren en middelen dan door elkaar staan.

Functioneel:

```python
from functools import reduce
def is_goed(dag): return dag["temp"] != -99
def temp_van(dag): return dag["temp"]
def heeft_regen(dag): return dag["regen"] > 0
def goede_dagen(dagen): return list(filter(is_goed, dagen))
def gemiddelde_temp(dagen):
    temps = list(map(temp_van, goede_dagen(dagen)))
    return sum(temps) / len(temps)
def warmer(a, b): return b if b["temp"] > a["temp"] else a
def warmste(dagen):
    goed = goede_dagen(dagen)
    return reduce(warmer, goed, goed[0])["datum"]
def regendagen(dagen): return len(list(filter(heeft_regen, dagen)))
```

Imperatief (tweede versie):

```python
def goede_dagen_i(dagen):
    uit = []
    for dag in dagen:
        if dag["temp"] != -99:
            uit.append(dag)
    return uit
def gemiddelde_temp_i(dagen):
    totaal = 0
    aantal = 0
    for dag in goede_dagen_i(dagen):
        totaal = totaal + dag["temp"]
        aantal = aantal + 1
    return totaal / aantal
def warmste_i(dagen):
    warmste = None
    for dag in goede_dagen_i(dagen):
        if warmste is None or dag["temp"] > warmste["temp"]:
            warmste = dag
    return warmste["datum"]
def regendagen_i(dagen):
    aantal = 0
    for dag in dagen:
        if dag["regen"] > 0:
            aantal = aantal + 1
    return aantal
```

Beide geven: 5 goede dagen, gemiddelde 9,2, warmste dag 2026-03-06, 3 regendagen. Randgevallen: een lijst waarin alle dagen fout zijn (het gemiddelde deelt dan door nul: `ZeroDivisionError`); een lege lijst. Een goede leerling vangt dit af of noemt het als beperking.

### C. Rooster

De drie vragen: dingen die veranderen: nee. Reeks bewerkingen: een beetje (alle paren, controleren, tellen). Vaste stappen: ja, twee lussen. Twee paradigma's zijn verdedigbaar: imperatief met geneste lussen, of functioneel met een functie `in_conflict` en een filter over alle paren. Neem beide goed.

```python
lessen = [
    {"dag": "ma", "uur": 1, "docent": "Boer", "lokaal": "A1"},
    {"dag": "ma", "uur": 1, "docent": "Boer", "lokaal": "B2"},
    {"dag": "ma", "uur": 2, "docent": "Visser", "lokaal": "A1"},
    {"dag": "di", "uur": 1, "docent": "Visser", "lokaal": "A1"},
    {"dag": "di", "uur": 1, "docent": "Smit", "lokaal": "A1"},
    {"dag": "wo", "uur": 3, "docent": "Smit", "lokaal": "C3"},
]


def in_conflict(a, b):
    zelfde_moment = a["dag"] == b["dag"] and a["uur"] == b["uur"]
    return zelfde_moment and (a["docent"] == b["docent"] or a["lokaal"] == b["lokaal"])


def conflicten(lessen):
    paren = []
    for i in range(len(lessen)):
        for j in range(i + 1, len(lessen)):
            if in_conflict(lessen[i], lessen[j]):
                paren.append((i, j))
    return paren


def conflicten_per_docent(lessen):
    teller = {}
    for i, j in conflicten(lessen):
        for docent in {lessen[i]["docent"], lessen[j]["docent"]}:
            if docent in teller:
                teller[docent] = teller[docent] + 1
            else:
                teller[docent] = 1
    return teller

```

Uitkomst (uitgevoerd): `conflicten(lessen)` geeft `[(0, 1), (3, 4)]`; het rooster is niet zonder conflict; per docent: Boer 1, Visser 1, Smit 1 (een paar telt voor elke docent die erin zit, één keer). Randgeval: een lege lijst lessen geeft geen conflicten. Een leerling die de dag niet vergelijkt, geeft ten onrechte ook conflicten tussen les 0 en 3 en tussen les 0 en 4 (zelfde uur en lokaal, andere dag; geteld vanaf 0): goed testgeval.

### D. Spelwereld

De drie vragen: dingen die veranderen (levens): ja. Reeks bewerkingen: nee. Vaste stappen: een lus. Meest voor de hand liggend: objectgeoriënteerd.

```python
class Wezen:
    def __init__(self, naam, levens, aanval):
        self.naam = naam
        self.levens = levens
        self.aanval = aanval

    def is_verslagen(self):
        return self.levens == 0

    def val_aan(self, ander):
        ander.levens = max(ander.levens - self.aanval, 0)


def gevecht(held, monster):
    while not held.is_verslagen() and not monster.is_verslagen():
        held.val_aan(monster)
        if not monster.is_verslagen():
            monster.val_aan(held)
    if held.is_verslagen():
        return monster.naam
    return held.naam

```

Uitkomst (uitgevoerd): Noor tegen de Goblin: Noor wint met 14 levens over (het monster eindigt op 0). Noor tegen de Trol: de Trol wint met 2 levens over (Noor eindigt op 0). Het randgeval: levens gaan nooit onder 0 (`max(..., 0)`). Subklassen (bijvoorbeeld een `Boss` met extra aanval) zijn een uitbreiding voor niveau 3.

### E. Bestandsnamen

De drie vragen: dingen die veranderen: nee. Reeks bewerkingen: ja (kleine letters, spaties, dubbelen, sorteren). Vaste stappen: ook ja. Twee paradigma's zijn verdedigbaar.

Imperatief:

```python
def opruimen_i(namen):
    uit = []
    for naam in namen:
        schoon = naam.lower()
        while "  " in schoon:
            schoon = schoon.replace("  ", " ")
        schoon = schoon.replace(" ", "_")
        if schoon not in uit:
            uit.append(schoon)
    uit.sort()
    return uit
```

Functioneel:

```python
def schoon(naam):
    naam = naam.lower()
    return "_".join(naam.split())
def opruimen_f(namen):
    return sorted(set(map(schoon, namen)))
```

Uitkomst (uitgevoerd) voor de zes namen uit het werkblad, in beide versies: `['foto_zomer_1.jpg', 'foto_zomer_2.jpg', 'notities_les_3.txt', 'verslag_final.docx']`. Randgevallen: een lege lijst; een naam met drie spaties achter elkaar; een naam die al in de goede vorm staat.

### Klaar met alles? (extra)

(I) Een goed antwoord noemt een eis, voert hem in beide versies door en telt de regels. Voorbeeld bij B (functioneel als kern): "onthoud per station de hoogste temperatuur tot nu toe, en werk die bij na elke meting". Dan moet er iets onthouden worden, en past een klasse beter. Ook goed: uitleggen dat de eis die de leerling bedacht in beide versies op evenveel plekken ingrijpt, met de telling erbij.

## Een sterke en een zwakke verantwoording

De zwakke is de tekst van Sam op slide 3: "Ik koos functioneel, want dat is nieuwer en sneller. Mijn programma werkt. Ik heb het getest." Dit is niveau 0 voor onderdeel 2: er is geen probleem, geen criterium met reden, geen nadeel, geen alternatief en geen bewijs.

Een sterke verantwoording (niveau 2 tot 3, voor probleem B):

> **Probleem.** Het weerstation levert zes dagen met temperatuur en regen. Het programma moet foute metingen eruit halen, het gemiddelde en de warmste dag bepalen en regendagen tellen. Van de drie vragen is alleen "gaan gegevens door een reeks bewerkingen" echt ja: er verandert niets dat onthouden moet worden.
> **Keuze.** Ik kies functioneel, omdat de gegevens door filteren en middelen gaan.
> **Criteria.** Testbaar: elke functie testte ik los met een lijst van twee of drie dagen, zonder het hele programma. Begrijpelijk: de stappen staan in dezelfde volgorde als in de opdracht.
> **Nadeel.** Wie `map` en `reduce` niet kent, leest het moeilijker. Ik moest bovendien `list(...)` om `filter` zetten.
> **Alternatief.** Een lus met drie variabelen kon ook. Ik heb dat gebouwd voor `gemiddelde_temp`: 7 regels tegenover 3 regels functioneel, maar de lus laat filteren en rekenen door elkaar lopen. Als het programma ook moest onthouden welke dag het warmst was tot nu toe, zou ik de lus kiezen.
> **Bewijs.** Acht tests, alle geslaagd: drie gewone gevallen, een lege lijst, een lijst met alleen fouten (die ik moest afvangen) en de grens (regen precies 0). De tweede versie geeft dezelfde uitkomst.

Waarom dit niveau 3 haalt: het noemt het alternatief uitgewerkt, benoemt (voor vwo vereist) een situatie waarin de leerling anders zou kiezen, en onderbouwt de vergelijking met gemeten regels.

## Het gesprek

Elk gesprek duurt vijf minuten en is individueel. De school plant het; ik doe het in lestijd of een mentoruur (let op: wanneer en waar). Ik vraag twee regelvragen: één over de kern, één over het vergelijkingsstuk. Voorbeelden:

- "Wijs aan waar het paradigma zit. Wat zou er anders zijn zonder?"
- "Wat gebeurt er als ik hier `>=` in `>` verander?"
- "Wat geeft deze functie terug als de lijst leeg is?"
- "Waarom staat deze regel in een methode en niet in een losse functie?" (objectgeoriënteerd) of "Waarom is deze functie zonder `print`?" (functioneel)

Ik spreek in het gesprek geen verdenking uit en vraag niet "Heb je dit zelf gemaakt?". "Leg het me uit" werkt beter. Vertelt een leerling uit zichzelf dat een stuk van iemand anders of van een AI-hulp komt, dan is dat het begin van een goed gesprek: wat snap je er wel van, en wat zou je nu zelf kunnen bouwen?

Bij twijfel doe ik een extra gesprek van tien minuten over de code en de verantwoording. Dit is een afspraak met de leerling, geen beschuldiging.

## Eigen werk en AI-hulp

Drie regels, ook op het werkblad:

1. Hulp vragen om iets te begrijpen mag altijd, aan de docent, een klasgenoot of de documentatie. Of daar ook een AI-hulp bij mag, zegt de docent vooraf.
2. Code en tekst van iemand anders of van een AI-hulp neem je niet over. Een kort stukje (hoogstens vijf regels) mag alleen met de bron in het logboek.
3. In het gesprek leg je uit wat je hebt gebouwd.

Ik raad aan AI-hulp niet te verbieden zonder gesprek, en niet vrij te laten zonder logboek. In het eerste geval beloon ik wie het stiekem doet; in het tweede toets ik de AI-hulp en niet de leerling. Het examenreglement of het PTA van de school gaat vóór.

## Antwoorden op de controlevragen en het exit-ticket

- Ophaalvraag (slide 2): (R) A, het probleem.
- Mondelinge vraag uit D2.3: (T1) `ZeroDivisionError`, want `len` is 0. Wie "0" zegt, vergeet de deling aan het eind.
- Controle 1 (slide 8): (R) C, twee versies van één onderdeel.
- Controle 2 (slide 10): (T1) B, hoogstens niveau 1.
- Controle 3 (slide 12): (T2) D, uur 1 kern, uur 2 tweede versie, uur 3 tekst.
- Controle 4 (slide 13): (T2) de leerling schrijft de letter van zijn probleem, ja of nee bij de drie vragen en het paradigma. Goed is een paradigma dat uit de drie vragen volgt, met een reden.

**Exit-ticket.**

1. (T2, doel 1 en 3) Een plan in drie zinnen: probleem en drie vragen, keuze met reden, uren. Goed als de keuze volgt uit het probleem en de uren optellen tot de beschikbare tijd (3 of 4 uur). Veelgemaakte fouten: een paradigma zonder reden ("ik ken functioneel"), uren die niet optellen, een plan zonder tests.
2. (R, doel 2) Mijlpaal 2: de kern en de tests, op de datum die de school vaststelt; mijlpaal 3: alles. Mijlpaal 4 is het gesprek. Veelgemaakte fouten: de mijlpalen omdraaien, of mijlpaal 4 vergeten.

## Veelgemaakte fouten

- Een verantwoording die vertelt wat de leerling deed, niet waarom (bouwverslag).
- Geen nadeel, of een nadeel dat geen nadeel is ("het kost meer tijd om het te leren, maar dat is leuk").
- Een tweede versie die dezelfde code is met andere namen.
- Een klasse die alleen een doos met losse functies is (onderdeel 4 niveau 1).
- Een `map` met een functie die print in plaats van een waarde teruggeeft.
- Het cijfer voor de afweging is lager dan het cijfer voor het programma omdat de leerling een goed programma heeft gebouwd en dat niet kan verdedigen: dat is bedoeld, zie het voorbeeld bij het cijfer.
