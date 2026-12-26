# Werkblad D1.24: Eigen programma 3: uitbreiden en opknappen

Naam: ............................................  Klas: ..............  Partner: ............................................

**Dit leer je.** Je zet iets nieuws in je programma en laat een ander tweetal het uitproberen.

Leg je werkbladen van D1.22 en D1.23 ernaast. Nog geen mijlpaal 3? Maak eerst de kern af en laat hem aftekenen.

> **Een uitbreiding bouw je in vier stappen.**
>
> 1. **Kopie.** Bewaar wat werkt, en werk verder in een nieuw bestand met de les in de naam.
> 2. **Eis en test.** Schrijf op wat erbij komt, en hoe je het test. Nog geen code.
> 3. **Bouwen.** Eén uitbreiding tegelijk. Komt er een functie bij? Maak dan eerst een functiekaart en een voorlopige versie.
> 4. **Alle tests opnieuw.** Niet alleen de nieuwe: iets nieuws kan iets ouds breken.

## Stap 1: de kopie

Het bestand dat werkt en blijft zoals het is: ............................................

Het bestand waarin we vandaag verder werken: ............................................

## Stap 2: de eis en de test

Kies de eerste uitbreiding van je lijst (werkblad D1.22, stap 2), en liefst een kleine.

| | Het programma … | Test: wat typ ik? | Verwacht |
| --- | --- | --- | --- |
| U1 | | | |
| U2 (vwo, of extra) | | | |

Verandert een bestaande functie, of komt er een nieuwe bij? ............................................................................

Komt er een nieuwe functie bij, maak dan hier de functiekaart:

| naam van de functie | erin (parameters) | eruit (return) | wie typt hem? |
| --- | --- | --- | --- |
| | | | |
| | | | |

Veranderen de gegevens (een nieuwe sleutel, een extra lijst)? Pas dan ook je proefgegevens aan.

## Stap 3: bouwen

Bouw de uitbreiding. Test de functie die je verandert of toevoegt eerst los, zoals in les 2.

## Stap 4: alle tests opnieuw

Neem je tests over van het werkblad van D1.23 (stap 5) en zet de nieuwe test erbij. Voer ze allemaal uit, na elke uitbreiding opnieuw.

| test | wat typ ik? | verwacht | goed in les 2? | opnieuw getest na U1 | opnieuw getest na U2 |
| --- | --- | --- | --- | --- | --- |
| K1 | | | | | |
| K2 | | | | | |
| K3 | | | | | |
| K4 | | | | | |
| U1 | | | | | |
| U2 | | | | | |

Ging er een oude test fout? Schrijf op welke, en wat de oorzaak was: ............................................................................

**Mijlpaal 4: één uitbreiding werkt, alle tests zijn opnieuw gedaan.** Een buurtweetal laat de nieuwe test en één oude test uitvoeren en tekent af.

Afgetekend door: ............................................

## Stap 5: test het programma van een ander tweetal

Jij bent nu de tester. Je krijgt de eisenlijst van de makers, maar geen uitleg. Kijk niet in de code. Een bruikbare **melding** heeft drie delen: wat je deed, wat je verwachtte en wat er gebeurde.

1. Probeer elke eis van hun lijst.
2. Typ daarna wat zij niet bedoeld hebben: niets, een letter waar een getal moet, een heel groot getal, een naam met een hoofdletter op een andere plek.
3. Schrijf minstens twee meldingen (vwo: drie). Minstens één gaat over iets wat goed werkt.

Ik test het programma van: ............................................................

| wat ik deed (wat ik typte) | wat ik verwachtte | wat er gebeurde |
| --- | --- | --- |
| | | |
| | | |
| | | |

Na het testen gaan jullie uit elkaar. De een blijft zitten en leest de meldingen voor aan een van de makers. De ander gaat terug naar jullie eigen programma, hoort daar wat jullie testers vonden en schrijft het bij stap 6.

## Stap 6: wat de testers bij ons vonden

Schrijf de meldingen op die jullie kregen. Kies bij elke melding: herstellen, er een uitbreiding van maken, of laten (schrijf dan op waarom).

| melding van de testers | wat doen we ermee? |
| --- | --- |
| | |
| | |
| | |

## Stap 7: opknappen

**Opknappen** verandert de code, niet de uitvoer. Loop de vijf vragen voor leesbare code (D1.20) na. Verander één ding tegelijk en doe daarna je tests opnieuw. Zet een kruisje als het in orde is.

| de vijf vragen | in orde | dit hebben we veranderd |
| --- | --- | --- |
| 1. Kan ik bij elke naam zeggen wat het is, zonder de rest te lezen? | | |
| 2. Staat elk getal met een betekenis bovenaan als constante? | | |
| 3. Staat boven elke functie één zin die zegt wat hij doet? | | |
| 4. Is de volgorde `import`, constanten, functies, hoofdprogramma, met witregels? | | |
| 5. Geeft het programma nog dezelfde uitvoer? Alle tests opnieuw gedaan? | | |

Haal ook de testregels met `print` weg. De proefgegevens mogen blijven als je programma zonder gegevens niets kan laten zien; zet er dan een regel commentaar boven.

## Gegevens bewaren in een bestand

Kozen jullie "bewaren in een bestand" als uitbreiding? Dan helpen deze voorbeelden.

**Een lijst met teksten** (havo en vwo, D1.18): elke tekst op een eigen regel.

```python
BESTAND = "rugzak.txt"

# Schrijft alle voorwerpen naar het bestand, één per regel.
def bewaar(rugzak):
    with open(BESTAND, "w", encoding="utf-8") as bestand:
        for voorwerp in rugzak:
            bestand.write(voorwerp + "\n")

# Leest het bestand en geeft de voorwerpen terug als lijst.
def lees():
    rugzak = []
    with open(BESTAND, encoding="utf-8") as bestand:
        for regel in bestand:
            rugzak.append(regel.strip())
    return rugzak
```

**Zo gebruik je ze.** Een functie doet pas iets als je hem aanroept. Zet `rugzak = lees()` bovenaan het hoofdprogramma, in plaats van je proefgegevens. Zet `bewaar(rugzak)` onderaan, voor als de gebruiker klaar is.

**Een lijst van dictionaries:** zet de waarden van één dictionary op één regel, met een puntkomma ertussen. Alles in een bestand is tekst: een getal schrijf je met `str()`. Voor havo is schrijven genoeg.

```python
def bewaar(cijfers):
    with open("cijfers.txt", "w", encoding="utf-8") as bestand:
        for cijfer in cijfers:
            bestand.write(cijfer["vak"] + ";" + str(cijfer["cijfer"]) + "\n")
```

**Teruglezen** (vwo, D1.18 opdracht 6): knip elke regel weer in stukken met `split(";")`. Zo wordt `"wiskunde;6.5"` de lijst `["wiskunde", "6.5"]`. Een getal lees je terug met `int()` of `float()`.

```python
def lees():
    cijfers = []
    with open("cijfers.txt", encoding="utf-8") as bestand:
        for regel in bestand:
            delen = regel.strip().split(";")
            cijfers.append({"vak": delen[0], "cijfer": float(delen[1])})
    return cijfers
```

Let op: bestaat het bestand nog niet, dan geeft lezen een `FileNotFoundError`. Maak het bestand één keer zelf aan, of laat je programma eerst schrijven.

## Extra (extra): twee onderdelen tegelijk

Kies twee eisen of uitbreidingen die elkaar kunnen storen. Schrijf één test die ze allebei gebruikt, en voer hem uit. Slaagt hij?

Wat ik typ: ............................................ Verwacht: ............ Gekregen: ............

## Aan het eind van de les

- Bewaar een kopie met `les3` in de naam. Werk thuis en volgende les verder in een nieuwe kopie met `eind` in de naam.
- Stuur het programma naar je partner.
- Vul op het planningsblad van D1.22 de regel van les 3 in.

## Logboek les 3 (ieder voor zich)

Wat heb ik vandaag gebouwd of opgeknapt? ............................................................................

Welke melding van de testers was het nuttigst, en waarom? ............................................................................

Hulp of bronnen die ik heb gebruikt: ............................................................................

## Huiswerk

Verwerk de meldingen en maak het opknappen af (stap 6 en 7). Kijk met de basiseisen van D1.22 of je programma aan alles voldoet. Verander je iets, stuur het programma dan naar je partner.

Vwo: bouw ook de tweede uitbreiding, in dezelfde vier stappen. Geen Python thuis? Schrijf de veranderingen op papier en typ ze volgende les.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Stap 2, hint 1.** Welke uitbreiding op je lijst verandert maar één functie?
- **Stap 2, hint 2.** Begin de eis met "Het programma". Schrijf dan wat je typt en wat je wilt zien.
- **Stap 3, hint 1.** Welke functie moet iets anders doen dan eerst?
- **Stap 3, hint 2.** Test die ene functie los met een regel print onder je proefgegevens, zoals in les 2.
- **Stap 4, hint 1.** Gaat een oude test fout? Welke regels heb je sinds de kopie veranderd?
- **Stap 4, hint 2.** Gebruikt een functie een nieuwe sleutel? Kijk of je proefgegevens die ook hebben.
- **Stap 5, hint 1.** Kijk naar hun eerste eis en typ precies wat daar staat. Verander daarna één ding.
- **Stap 7, hint 1.** Lees één functie hardop voor. Bij welke naam moet je nadenken?
