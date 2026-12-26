# Antwoorden D1.25: Eigen programma 4: afronden en presenteren

Deze antwoorden horen bij de laatste les van het practicum en bij het nakijken. Ze bevatten:

1. [De eindbalans en het eindprogramma van de uitleenlijst](#de-eindbalans-van-de-uitleenlijst)
2. [De controlemomenten, de demo en de tops en tips](#de-controlemomenten)
3. [Het beoordelingsmodel](#het-beoordelingsmodel): acht onderdelen met niveaus en weging, en hoe het cijfer wordt berekend
4. [Individueel beoordelen in een tweetal](#individueel-beoordelen-in-een-tweetal), met de lijst voor de regelvragen
5. [Het planningsblad en het logboek lezen](#het-planningsblad-en-het-logboek-lezen)
6. [Het reflectieformulier lezen](#het-reflectieformulier-lezen)
7. [Eigen werk, plagiaat en AI-hulp](#eigen-werk-plagiaat-en-ai-hulp), met het mondelinge gesprek

Het planningsblad staat op het [werkblad van D1.22](../D1.22-practicum-idee-en-ontwerp/werkblad.md) (stap 6), het reflectieformulier en de verklaring op het [werkblad van D1.25](werkblad.md). De korte versie van het beoordelingsmodel en de regels over eigen werk staan sinds les 1 op het werkblad van D1.22: de leerlingen weten vanaf het begin waarop ze beoordeeld worden.

Alle code is uitgevoerd met Python 3.13.

## De eindbalans van de uitleenlijst

De stand na les 3, zoals op slide 3:

| eis | Het programma … | bewezen met | stand |
| --- | --- | --- | --- |
| K1 | vraagt wat ik uitleen en aan wie, en zet dat in de lijst | test 4: `t`, `fiets`, `Sam`, `l` | goed |
| K2 | toont alle spullen met een nummer | test 1: `l` | goed |
| K3 | zegt hoeveel spullen één persoon van mij heeft | test 2: `p`, `Noor` geeft 2; test 3: `p`, `Sam` geeft 0 | goed? |
| U1 | telt ook goed als ik de naam zonder hoofdletter typ | test 5: `p`, `noor` geeft 2 | goed |
| U2 | vinkt af wat terug is | test 6: `a`, `1`, `l` | goed |

**Eén keer echt gebruiken.** `a`, `1`, dan `p`, `Noor`. Verwacht: 1. Het programma van les 3 zegt: `Noor heeft 2 spullen van mij`. Eis K3 is niet gehaald: een afgevinkt spul telt nog mee. Alle zes de tests waren goed, maar geen test deed afvinken en daarna tellen.

**Hersteld**, met één regel in `tel_spullen` en een test erbij:

```python
        if spul["wie"].lower() == wie.lower() and spul["terug"] == False:
```

Test 7 (nieuw): `a`, `1`, `p`, `Noor`, verwacht 1. Daarna alle zeven opnieuw; alle zeven goed. Let op test 2: die geeft nog steeds 2, omdat in een vers gestart programma niets is afgevinkt.

**Bekende gebreken** die op de inleverlijst van de uitleenlijst horen:

| wat typ ik? | wat zou er moeten gebeuren? | wat gebeurt er? |
| --- | --- | --- |
| `a`, dan `x` | een melding dat ik een nummer moet typen | het programma stopt met `ValueError: invalid literal for int() with base 10: 'x'` |
| `a`, dan `9` | een melding dat nummer 9 niet bestaat | het programma stopt met `IndexError: list index out of range` |
| stoppen en opnieuw starten | mijn lijst staat er nog | alleen de proefgegevens staan er: de lijst wordt niet bewaard |

Het tweede gebrek kan een leerling zelf oplossen (een `if` die kijkt of het nummer tussen 1 en `len(spullen)` ligt). Het eerste nog niet: `try` en `except` hebben we niet gehad.

**Het eindprogramma** (voor slide 9, de demo):

```python
# Uitleenlijst: wie heeft mijn spullen?

# Vraagt wat er is uitgeleend en aan wie. Geeft één spul terug, nog niet afgevinkt.
def vraag_spul():
    wat = input("Wat leen je uit? ")
    wie = input("Aan wie? ")
    return {"wat": wat, "wie": wie, "terug": False}

# Laat alle spullen zien, met een nummer ervoor. Bij wat terug is, staat dat erbij.
def toon_lijst(spullen):
    nummer = 1
    for spul in spullen:
        if spul["terug"] == True:
            print(nummer, spul["wat"], "is terug")
        else:
            print(nummer, spul["wat"], "is bij", spul["wie"])
        nummer = nummer + 1

# Geeft terug hoeveel spullen deze persoon nog heeft. Hoofdletters maken niet uit.
def tel_spullen(spullen, wie):
    aantal = 0
    for spul in spullen:
        if spul["wie"].lower() == wie.lower() and spul["terug"] == False:
            aantal = aantal + 1
    return aantal

# proefgegevens: zo hoef ik bij het testen niet steeds alles in te typen
spullen = [
    {"wat": "rekenmachine", "wie": "Noor", "terug": False},
    {"wat": "oplader", "wie": "Daan", "terug": False},
    {"wat": "boek", "wie": "Noor", "terug": False},
]
keuze = ""
while keuze != "s":
    keuze = input("t = toevoegen, l = lijst, p = per persoon, a = afvinken, s = stoppen: ")
    if keuze == "t":
        spullen.append(vraag_spul())
    elif keuze == "l":
        toon_lijst(spullen)
    elif keuze == "p":
        wie = input("Wie? ")
        print(wie, "heeft", tel_spullen(spullen, wie), "spullen van mij")
    elif keuze == "a":
        nummer = int(input("Welk nummer is terug? "))
        spullen[nummer - 1]["terug"] = True
print("Tot ziens!")
```

De proef van de demo, `l`, `a`, `1`, `l`, `p`, `noor`, geeft:

```text
1 rekenmachine is bij Noor
2 oplader is bij Daan
3 boek is bij Noor
Welk nummer is terug? 1
1 rekenmachine is terug
2 oplader is bij Daan
3 boek is bij Noor
Wie? noor
noor heeft 1 spullen van mij
```

(De regels met het menu zijn weggelaten.)

## De controlemomenten

- **Slide 2:** C (R). **Slide 7:** B (T2). **Slide 10:** D (T1). De betekenis van de foute antwoorden staat in het lesplan.
- **Slide 3 (T2):** er moet 1 staan; er staat 2.
- **Slide 11, tops en tips.** Een goede top: "Jullie proef liet meteen zien dat de kassa een onbekend product weigert." Een goede tip: "Bij het gemiddelde zag ik 6.333333333333333; ik had één cijfer achter de komma verwacht." Niet bruikbaar: "leuk gedaan", "kan beter", "meer functies".

## Extra

(I) Het aantal is het aantal menukeuzes (zonder stoppen) drie keer met zichzelf vermenigvuldigd. Bij de uitleenlijst met `t`, `l`, `p` en `a`: 4 × 4 × 4 = 64. Met elke andere invoer erbij zijn het er eindeloos veel, dus alles testen kan niet. Sterke rijtjes beginnen met een keuze die iets verandert en eindigen met een keuze die dat leest, zoals `a`, `l`, `p` of `t`, `a`, `p`.

## Het beoordelingsmodel

Het practicum levert één cijfer per leerling op. Hoe zwaar dat cijfer meetelt, staat in het PTA van de school en niet hier.

Er zijn acht onderdelen. Elk onderdeel krijgt een niveau van 0 tot en met 3. Niveau 2 is wat ik van elke leerling verwacht.

| # | Onderdeel | Eindterm | Weging | Samen of alleen | Waar ik het zie |
| --- | --- | --- | --- | --- | --- |
| 1 | Eisen en ontwerp | A1 | 15 | samen | werkblad D1.22, mijlpaal 1 |
| 2 | Werking: de kern en de basiseisen | D1 | 25 | samen | het programma, mijlpaal 3, de eindbalans |
| 3 | Uitbreidingen | D1 | 10 | samen | het programma, mijlpaal 4, werkblad D1.24 |
| 4 | Testen | A1 | 10 | samen | de testtabellen van D1.23 en D1.24, de eindbalans |
| 5 | Leesbare code | D1 | 10 | samen | het programma, de vijf vragen op werkblad D1.24 |
| 6 | Samenwerken en proces | A3 | 10 | alleen | het logboek, het planningsblad, de meldingen in de testronde |
| 7 | De eigen code uitleggen | D1, A3 | 15 | alleen | de regelvragen bij mijlpaal 3 en 4, reflectievraag 2 |
| 8 | Demo en terugblik | A1, A3 | 5 | alleen | de demoronde, het reflectieformulier |
| | **Totaal** | | **100** | 70 samen, 30 alleen | |

### De niveaus

| Onderdeel | 0 Nog niet | 1 Begin | 2 Op niveau | 3 Sterk |
| --- | --- | --- | --- | --- |
| **1 Eisen en ontwerp** (15) | Geen ontwerp, of pas achteraf gemaakt. De eisen zijn wensen die je niet kunt testen | Kern en uitbreidingen zijn gescheiden, maar een deel van de eisen is niet te testen, of de gegevens of functiekaarten ontbreken | De kern-eisen zijn te testen. Eén voorbeeld van de gegevens is uitgeschreven. Elke functie heeft een kaart. Het programma volgt het ontwerp | Als 2, en het ontwerp is bijgewerkt toen het programma veranderde: nieuwe functies hebben een kaart, de uitbreidingen een eis |
| **2 Werking** (25) | Het programma start niet, of geen enkele kern-eis werkt | Minstens de helft van de kern-eisen werkt, of de kern werkt maar het programma mist twee of meer basiseisen | Alle kern-eisen werken. Het programma voldoet aan de basiseisen van het niveau, op hoogstens één na | Alle kern-eisen werken, ook bij de randgevallen uit de eigen tests. Het programma voldoet aan alle basiseisen |
| **3 Uitbreidingen** (10) | Geen uitbreiding die werkt | Een uitbreiding werkt voor een deel, of werkt maar heeft iets van de kern gebroken | Havo: één uitbreiding werkt. Vwo: twee uitbreidingen werken. De kern werkt daarna nog | Als 2, en minstens één uitbreiding heeft een eigen functie met kaart en tests, of er is meer gebouwd dan gevraagd zonder dat er iets brak |
| **4 Testen** (10) | Geen tests opgeschreven | Tests bij een deel van de eisen, alleen gewone gevallen, of niet opnieuw gedaan na de uitbreiding | Bij elke eis een test met verwachting en uitkomst. Randgevallen bij minstens één functie (havo) of twee (vwo). Na de uitbreiding zijn alle tests opnieuw gedaan. De eindbalans is ingevuld | Als 2, en de eindbalans noemt de bekende gebreken eerlijk en precies. De meldingen van de testers zijn verwerkt of met een reden gelaten |
| **5 Leesbare code** (10) | Namen als `a` en `x2`, geen commentaar, functies en hoofdprogramma door elkaar | Twee of drie van de vijf vragen zijn in orde. Er staan resten van het testen in | Duidelijke namen, constanten waar dat past, één zin boven elke functie, de vaste volgorde. Hooguit een enkele rest | Als 2, zonder resten. Elke functie doet één ding. Wie het programma niet kent, kan na een minuut lezen zeggen wat het doet |
| **6 Samenwerken en proces** (10, alleen) | Het logboek is leeg. Geen meldingen gegeven. Mijlpalen gemist zonder dat er iets is afgesproken | Het logboek is voor een deel ingevuld. Meldingen zonder de drie delen. De planning is niet bijgehouden | Het logboek is elke les ingevuld, met wat de partner deed en met de gebruikte hulp. Het planningsblad is bijgehouden. Minstens twee meldingen met de drie delen. Heeft zelf minstens één functie van de kern getypt | Als 2, en stuurt bij: toen de planning niet klopte, zijn de afspraken aangepast en staat dat erbij. Een melding over een randgeval. De terugblik op de samenwerking is concreet |
| **7 De eigen code uitleggen** (15, alleen) | Kan aangewezen regels niet uitleggen | Zegt wat er staat, maar niet waarvoor het dient | Legt in eigen woorden uit wat een regel doet en waarom hij er staat, ook in code die de partner typte | Als 2, en voorspelt wat er gebeurt als de regel verandert of als de invoer op de rand zit |
| **8 Demo en terugblik** (5, alleen) | Geen demo en geen reflectieformulier | Leest in de demo code voor, of het formulier heeft alleen algemene zinnen | Doet een onderdeel van de demo met een voorbereide proef. Het formulier zegt wat werkt en wat niet, en noemt een verbeterpunt | Als 2, en de terugblik noemt een concreet moment en wat de leerling daardoor anders gaat doen. De tops en tips voor anderen zijn bruikbaar |

**Havo en vwo.** Het model is hetzelfde; het verschil zit in de basiseisen waar onderdeel 2, 3 en 4 naar verwijzen. Havo: drie functies, een lijst of dictionary, een bestand of een bibliotheek, één uitbreiding, bij één functie een randgeval. Vwo: vier functies, een lijst van dictionaries, een tekstbestand, twee uitbreidingen, bij twee functies een randgeval.

**Onderdeel 7** bepaal ik zo: het gemiddelde van de twee regelvragen (mijlpaal 3 en 4), naar beneden afgerond. Reflectievraag 2 geeft de doorslag als het gemiddelde op een half uitkomt: klopt de uitleg daar met de code, dan rond ik naar boven af.

### Het cijfer berekenen

Punten per onderdeel = weging × niveau : 3. Het cijfer = 1 + 9 × (totaal aantal punten : 100), afgerond op één decimaal.

| Alles op niveau | Punten | Cijfer |
| --- | --- | --- |
| 1 | 33,3 | 4,0 |
| 2 | 66,7 | 7,0 |
| 3 | 100 | 10,0 |

De grens voor een 5,5 ligt bij 50 punten.

**Voorbeeld: één tweetal, twee cijfers.** Het product van het tweetal krijgt voor onderdeel 1 tot en met 5 de niveaus 2, 3, 2, 1 en 2. Dat is 10 + 25 + 6,7 + 3,3 + 6,7 = 51,7 punten, voor beide leerlingen.

| | Onderdeel 6 | Onderdeel 7 | Onderdeel 8 | Individuele punten | Totaal | Cijfer |
| --- | --- | --- | --- | --- | --- | --- |
| Leerling A | 3 (10) | 2 (10) | 2 (3,3) | 23,3 | 75,0 | 7,8 |
| Leerling B | 1 (3,3) | 1 (5) | 2 (3,3) | 11,7 | 63,3 | 6,7 |

Leerling B heeft hetzelfde programma ingeleverd, maar hield het logboek half bij en kon de regels wel voorlezen en niet uitleggen. Dat scheelt ruim een punt.

### Voorwaarden

- **Wie de eigen code niet kan uitleggen, krijgt nog geen cijfer.** Staat onderdeel 7 na twee regelvragen op niveau 0, dan volgt eerst het gesprek dat hieronder staat. Wat de leerling daarna nog niet kan uitleggen, telt voor die leerling niet mee bij onderdeel 2, 3 en 5. Dat is de afspraak van les 1.
- **Niet op tijd ingeleverd:** de laatste kopie die er wel is (les 2 of les 3) wordt beoordeeld. Voor te laat inleveren zonder geldige reden gelden de regels van de school.
- **Een partner valt uit** (ziek, of afwezig bij de demo): de ander werkt door en wordt niet benadeeld. De afwezige leerling doet de regelvragen en het reflectieformulier op een later moment. Het product telt voor beiden, als uit het logboek en de regelvragen blijkt dat beiden eraan gewerkt hebben.
- **Wie alleen werkte,** wordt met hetzelfde model beoordeeld. Bij onderdeel 6 vervalt "wat de partner deed"; de meldingen in de testronde en het planningsblad blijven.

## Individueel beoordelen in een tweetal

Het risico van werken in tweetallen is dat één leerling het werk doet en de ander het cijfer krijgt. De opzet vangt dat op vier plekken op:

1. **De regelvragen** bij mijlpaal 3 en 4: elke leerling krijgt zijn eigen vraag, bij mijlpaal 3 over een functie die de ander typte. De soorten vragen en de niveaus staan in de [antwoorden van D1.23](../D1.23-practicum-kern-bouwen/antwoorden.md).
2. **Het logboek**: elke les schrijft elke leerling op wat hij zelf deed en wat de partner deed. Twee logboeken die elkaar tegenspreken, zijn een reden voor een vraag.
3. **De exit-tickets** van D1.22 tot en met D1.24: individueel, over het eigen programma. Wie daar drie keer de eigen functies niet kan noemen, kent het programma niet.
4. **Het reflectieformulier**, vraag 2 en 3: de uitleg van een functie van de partner, en ieders beeld van de samenwerking.

De typer en de meelezer wisselen per functie. Bij de functiekaarten (werkblad D1.22, stap 5) en in de testtabel (werkblad D1.23, stap 4) staat wie wat typte.

### De lijst voor de regelvragen

Eén regel per leerling. Ik vul hem in tijdens het aftekenen.

| Leerling | Tweetal | Mijlpaal 1 | Mijlpaal 2 | Mijlpaal 3 | Regelvraag 1 (0 tot 3) | Mijlpaal 4 | Regelvraag 2 (0 tot 3) | Meldingen testronde (0 tot 3) | Mijlpaal 5 | Gesprek nodig? |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | | | | |
| | | | | | | | | | | |

Bij de mijlpalen zet ik de datum. Zo zie ik achteraf ook het tempo: een tweetal dat mijlpaal 3 pas in les 4 haalt en dan een compleet programma met drie uitbreidingen inlevert, vraagt om een gesprek.

## Het planningsblad en het logboek lezen

Het planningsblad (werkblad D1.22, stap 6) heeft per mijlpaal vier kolommen: het plan, of het gehaald is, en zo niet, wat het tweetal toen heeft afgesproken. Ik beoordeel niet of de planning uitkwam. Bijna geen enkele planning komt uit. Ik kijk naar de laatste kolom.

| Wat ik zie | Niveau bij onderdeel 6 |
| --- | --- |
| Alleen de kolom "ons plan" is ingevuld, in les 1 | 1 |
| Elke les is ingevuld wat af was | 2 |
| Bij een gemiste mijlpaal staat wat het tweetal toen deed: een eis doorgeschoven, thuis afgemaakt, taken anders verdeeld | 3 |

Het logboek staat onderaan elk werkblad. Een goed logboek is kort en precies: "Ik typte `gemiddelde`. De lege lijst gaf een ZeroDivisionError; opgelost met een `if`. Daan typte `toon_cijfers`. Bron: het werkblad van D1.14 voor het optellen." Een logboek dat ik niet meetel: "Gewerkt aan het programma."

De regel "hulp of bronnen" is de plek waar de leerling opschrijft wat niet van hemzelf is. Een eerlijk ingevulde regel is nooit een reden voor puntenaftrek; een verzwegen bron wel een reden voor een gesprek.

## Het reflectieformulier lezen

Het formulier is het exit-ticket van D1.25 en telt mee bij onderdeel 8 (vraag 1 en 4), onderdeel 7 (vraag 2) en onderdeel 6 (vraag 3).

| Vraag | Een antwoord op niveau | Een antwoord dat te mager is |
| --- | --- | --- |
| 1 (T2, doel 1) Wat werkt, wat niet? Hoe weet je dat? | "De kern werkt: alle vier de tests zijn na de laatste verandering goed. Het bewaren werkt niet als het bestand nog niet bestaat: dan stopt het programma. Dat staat bij de bekende gebreken." | "Alles werkt." (zonder te zeggen hoe je dat weet) |
| 2 (T2, doel 2) Een functie van je partner | "`zoek_winnaar` krijgt de lijst met mogelijkheden en geeft de naam terug van die met de meeste stemmen. Hij onthoudt de beste tot nu toe en vergelijkt elke volgende ermee." | "Die functie zoekt de winnaar." (de naam herhaald) |
| 3 (I, doel 3) Samenwerken | "Ik typte de functies met de lijst, Yara het menu. De eerste les schreef ik alles; daarna wisselden we per functie. Volgende keer spreken we af wie het bestand na de les doorstuurt: dat ging één keer mis." | "Het ging goed." |
| 4 (I, doel 3) Wat doe je anders? | "Na de uitbreiding met de hoofdletters werkte tellen niet meer en dat zagen we pas bij de testronde. Ik doe nu na elke verandering alle tests, niet alleen de nieuwe." | "Beter plannen." |

Bij vraag 4 verwacht ik bij vwo dat het moment en de werkwijze met elkaar verbonden zijn (omdat ..., daarom ...). Bij havo is een concreet moment met een voornemen genoeg voor niveau 3.

De antwoorden op vraag 1 leg ik naast de eindbalans en naast wat ik zie als ik het programma zelf uitvoer. De antwoorden op vraag 3 van twee partners leg ik naast elkaar.

## Eigen werk, plagiaat en AI-hulp

### De regels voor de leerlingen

Ze staan sinds les 1 op het werkblad van D1.22:

1. Hulp vragen om iets te begrijpen mag altijd: aan de docent, een klasgenoot, de documentatie. Of daar ook een AI-hulp bij mag, zegt de docent.
2. Code van iemand anders of van een AI-hulp neem je niet over. Een kort stukje dat je hebt gevonden (hoogstens vijf regels) mag alleen als de bron in je logboek staat.
3. Je moet elke regel van je programma kunnen uitleggen, ook de regels die je partner typte. Wat je niet kunt uitleggen, telt niet mee.

De derde regel is de belangrijkste, en hij is te controleren. Ik hoef niet te bewijzen waar code vandaan komt. Ik hoef alleen vast te stellen of de leerling hem begrijpt. Dat is ook wat het practicum toetst: D1 vraagt dat de leerling een programma kan ontwikkelen, A3 dat hij er met anderen over kan praten.

### Een keuze die ik vooraf maak: mag een AI-hulp?

Regel 1 laat één ding open. Ik beslis het vóór les 1, liefst met de sectie, en zeg het in de les bij slide 6. Twee keuzes die allebei werken:

| Keuze | Wat de leerling mag | Wat erbij hoort |
| --- | --- | --- |
| **Niet in dit practicum** (mijn advies voor een eerste eigen programma) | Docent, klasgenoot, werkbladen, de kaart van D1.21, de documentatie van Python | In de les geen AI-hulp open. Thuis kan ik het niet zien; daar is regel 3 voor |
| **Alleen als uitleg** | Een foutmelding laten uitleggen, vragen wat een begrip betekent, vragen waarom een stuk eigen code niet werkt. Niet: code laten schrijven of laten verbeteren | Elke keer een regel in het logboek: wat ik vroeg en wat ik ermee deed |

Wat ik afraad: AI-hulp verbieden zonder mondelinge controle, en AI-hulp vrijlaten zonder logboek. In het eerste geval beloon ik wie het stiekem doet; in het tweede toets ik de AI-hulp en niet de leerling.

Of de school eigen regels heeft voor AI-hulp bij werk dat meetelt, zoek ik vooraf op in het examenreglement en het PTA. Die regels gaan vóór wat hier staat.

### Wat de opzet al voorkomt

- **Het ontwerp wordt in de les op papier gemaakt** en afgetekend voordat er getypt wordt. Een programma dat niet bij het ontwerp past, valt op.
- **Per les een kopie.** De kopieën van les 2 en les 3 worden mee ingeleverd. Daaraan zie ik de groei: eerst een geraamte, dan functie voor functie.
- **Mijlpalen in de les**, met een regelvraag aan elke leerling.
- **De eigen eisenlijst.** Een programma van een ander of van een AI-hulp doet zelden precies wat op het eigen werkblad staat.
- **Alleen wat we gehad hebben.** Wie iets gebruikt wat niet in de lessen zat, mag dat, maar krijgt daar zeker een vraag over.

### Signalen

Geen van deze signalen is een bewijs. Elk signaal is een reden voor een vraag.

- Het programma gebruikt dingen die we niet hebben gehad: `try` en `except`, `class`, f-strings, `while True` met `break`, een lijst in één regel met `for` tussen de haken, `def main():`.
- Namen en commentaar in het Engels, of commentaar boven elke regel in volzinnen.
- Een sprong tussen twee kopieën: in les 2 een half geraamte, in les 3 een compleet programma van honderd regels.
- Het programma past niet bij het ontwerp en de testtabellen van de werkbladen.
- Twee tweetallen leveren bijna hetzelfde programma in, met dezelfde namen en dezelfde fouten.
- De leerling kan bij een regelvraag wel voorlezen, maar niet zeggen wat er gebeurt als ik iets verander.

Hulpmiddelen die beweren te herkennen of een tekst door een AI is geschreven, gebruik ik niet als bewijs. Ze zitten er te vaak naast, in beide richtingen. Het gesprek is betrouwbaarder en eerlijker.

### Het mondelinge gesprek

**Wanneer.** Bij onderdeel 7 op niveau 0 na twee regelvragen, bij een of meer signalen, of bij twee logboeken die elkaar tegenspreken. Ik voer het ook met een paar leerlingen bij wie niets aan de hand is. Zo is het geen beschuldiging, maar een gewoon onderdeel van het practicum.

**Hoe.** Vijf minuten, met één leerling, het eigen programma open op het scherm. De partner is er niet bij. Ik begin met: "Ik wil graag dat je me je programma uitlegt." Vier soorten vragen, van makkelijk naar moeilijk:

| Soort | Voorbeeld | Wat ik wil zien |
| --- | --- | --- |
| 1 Rondleiding | "Laat het programma één ding doen en wijs aan welke regels daarvoor zorgen." | De leerling vindt de weg in de eigen code |
| 2 Een regel | "Wat doet deze regel? Wat zit er op dat moment in dit vakje?" | Uitleg in eigen woorden, niet voorlezen |
| 3 Wat als | "Wat gebeurt er als ik deze regel weghaal? En als de lijst leeg is?" | Een voorspelling, en dan uitvoeren om te kijken |
| 4 Een kleine verandering | "Pas het programma aan zodat het menu ook een hoofdletter S goed vindt." of "Laat de lijst beginnen te tellen bij 0 in plaats van 1." | De leerling weet wáár hij moet zijn, ook als het typen niet meteen lukt |

Vraag 4 is de belangrijkste. Wie het programma zelf heeft gebouwd, weet binnen een halve minuut welke regel hij moet veranderen. Wie het niet zelf heeft gebouwd, begint bovenaan te lezen.

**De uitkomst.** Ik noteer wat de leerling kon, in dezelfde niveaus als bij de regelvragen, en vervang daarmee het niveau van onderdeel 7.

| Wat ik zie | Wat ik doe |
| --- | --- |
| De leerling legt het uit en past het aan | Niveau 2 of 3 bij onderdeel 7. Het signaal was vals alarm; ik zeg dat ook |
| De leerling kan een deel uitleggen (bijvoorbeeld de kern wel, een uitbreiding niet) | Wat hij niet kan uitleggen, telt voor hem niet mee bij onderdeel 2, 3 en 5. Onderdeel 7 op niveau 1 |
| De leerling kan het programma niet uitleggen | Geen cijfer voor het product. Ik vraag hoe het programma tot stand is gekomen en volg daarna de regels van de school voor onregelmatigheden bij werk dat meetelt (examenreglement). De leerling krijgt, als die regels dat toelaten, de kans om in de les onder toezicht een kern te bouwen |

Ik spreek in het gesprek geen verdenking uit en vraag niet "Heb je dit zelf gemaakt?". Die vraag levert niets op. "Leg het me uit" wel. Vertelt een leerling uit zichzelf dat een stuk van iemand anders of van een AI-hulp komt, dan is dat het begin van een goed gesprek: wat snap je er wel van, en wat zou je nu zelf kunnen bouwen?

**De partner.** In een tweetal voer ik het gesprek met beide leerlingen apart. Het komt voor dat de een alles kan uitleggen en de ander niets. Dan krijgt de eerste het cijfer van het product, en de tweede niet.

**Vastleggen.** Ik schrijf op wanneer het gesprek was, welke vragen ik stelde en wat de leerling kon. Dat heb ik nodig als een leerling of een ouder later vraagt hoe het cijfer tot stand kwam.
