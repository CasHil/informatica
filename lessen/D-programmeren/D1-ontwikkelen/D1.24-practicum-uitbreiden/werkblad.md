# Werkblad D1.24: Practicum eigen programma, uitbreiden en opknappen

Naam: ............................................  Klas: ..............  Partner: ............................................

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Leg je werkbladen van D1.22 en D1.23 ernaast. Nog geen mijlpaal 3? Maak eerst de kern af en laat hem aftekenen.

## Dit heb je nodig

**Een uitbreiding bouw je in vier stappen.**

1. **Kopie.** Bewaar wat werkt, en werk verder in een nieuw bestand met de les in de naam.
2. **Eis en test.** Schrijf op wat erbij komt, en hoe je het test. Nog geen code.
3. **Bouwen.** Eén uitbreiding tegelijk. Komt er een functie bij? Maak dan eerst een functiekaart en een voorlopige versie.
4. **Alle tests opnieuw.** Niet alleen de nieuwe: iets nieuws kan iets ouds breken.

**Een bruikbare melding** heeft drie delen: wat ik deed, wat ik verwachtte, wat er gebeurde.

**Opknappen** verandert de code, niet de uitvoer. De vijf vragen van D1.20:

1. Kan ik bij elke naam zeggen wat het is, zonder de rest te lezen?
2. Staat elk getal met een betekenis bovenaan als constante?
3. Staat boven elke functie één zin die zegt wat hij doet?
4. Is de volgorde `import`, constanten, functies, hoofdprogramma, met witregels?
5. Geeft het programma nog dezelfde uitvoer?

## Stap 1: de kopie

Het bestand dat werkt en blijft zoals het is: ............................................

Het bestand waarin we vandaag verder werken: ............................................

## Stap 2: de eis en de test

Kies de eerste uitbreiding van je lijst (werkblad D1.22, stap 2). Kies een kleine.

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

**Mijlpaal 4: één uitbreiding werkt, alle tests zijn opnieuw gedaan.** Steek je hand op. Je docent laat twee tests uitvoeren en stelt jullie allebei een vraag over een regel.

Afgetekend: ............

## Stap 5: test het programma van een ander tweetal

Jij bent nu de tester. Je krijgt de eisenlijst van de makers, maar geen uitleg. Kijk niet in de code.

- Probeer elke eis van hun lijst.
- Typ daarna wat zij niet bedoeld hebben: niets, een letter waar een getal moet, een heel groot getal, een naam met een hoofdletter op een andere plek.
- Schrijf minstens twee meldingen (vwo: drie). Minstens één gaat over iets wat goed werkt.

Ik test het programma van: ............................................................

| wat ik deed (wat ik typte) | wat ik verwachtte | wat er gebeurde |
| --- | --- | --- |
| | | |
| | | |
| | | |

Na het testen splitsen jullie je. Eén van jullie blijft zitten en leest de meldingen voor aan de maker die terugkomt. De ander gaat terug naar jullie eigen programma en schrijft bij stap 6 op wat jullie testers vonden.

## Stap 6: wat de testers bij ons vonden

Schrijf op welke meldingen jullie hebben gekregen, en kies wat je ermee doet: herstellen, er een uitbreiding van maken, of laten (schrijf dan op waarom).

| melding van de testers | wat doen we ermee? |
| --- | --- |
| | |
| | |
| | |

## Stap 7: opknappen

Loop de vijf vragen na. Verander één ding tegelijk en doe daarna je tests opnieuw. Zet een kruisje als het in orde is.

| vraag | in orde | dit hebben we veranderd |
| --- | --- | --- |
| 1 namen | | |
| 2 constanten | | |
| 3 één zin boven elke functie | | |
| 4 volgorde en witregels | | |
| 5 de uitvoer is gelijk gebleven: alle tests opnieuw gedaan | | |

Haal ook weg wat alleen voor het testen was: de testregels met `print`. De proefgegevens mogen blijven als je programma zonder niets kan laten zien; zet er dan een regel commentaar boven.

## Hulpkaart: gegevens bewaren in een bestand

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

**Een lijst van dictionaries** (vwo, D1.18 opdracht 6): zet de waarden van één dictionary op één regel, met een puntkomma ertussen. Bij het lezen knip je de regel weer in stukken met `split(";")`. Alles in een bestand is tekst: een getal schrijf je met `str()` en lees je terug met `int()` of `float()`.

```python
with open("cijfers.txt", encoding="utf-8") as bestand:
    for regel in bestand:
        delen = regel.strip().split(";")       # "wiskunde;6.5" wordt ["wiskunde", "6.5"]
        cijfers.append({"vak": delen[0], "cijfer": float(delen[1])})
```

Let op: bestaat het bestand nog niet, dan geeft lezen een `FileNotFoundError`. Maak het bestand één keer zelf aan, of laat je programma eerst schrijven.

## Aan het eind van de les

- Bewaar. Stuur het programma naar je partner.
- Vul op het planningsblad van D1.22 de regel van les 3 in.

## Logboek les 3 (ieder voor zich)

Wat heb ik vandaag gebouwd of opgeknapt? ............................................................................

Welke melding van de testers was het nuttigst, en waarom? ............................................................................

Hulp of bronnen die ik heb gebruikt: ............................................................................

## Huiswerk

Verwerk de meldingen en maak het opknappen af (stap 6 en 7). Vwo: bouw de tweede uitbreiding, in dezelfde vier stappen. Kijk met de tabel "basiseisen" van D1.22 of je programma aan alle basiseisen voldoet. Stuur het programma naar je partner als je iets verandert.
