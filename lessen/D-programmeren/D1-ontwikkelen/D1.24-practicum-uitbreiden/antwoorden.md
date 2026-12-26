# Antwoorden D1.24: Eigen programma 3: uitbreiden en opknappen

Elk tweetal bouwt een andere uitbreiding. Hier staat wat ik nodig heb om te begeleiden en af te tekenen: de uitleenlijst met de uitbreidingen en de testuitvoer, de criteria voor mijlpaal 4, voorbeelden van meldingen, een voorbeeld van opknappen en de antwoorden op het exit-ticket. Het beoordelingsmodel staat in de [antwoorden van D1.25](../D1.25-practicum-afronden/antwoorden.md).

Alle code is uitgevoerd met Python 3.13.

## Het voorbeeld uit de les: de uitleenlijst

### Uitbreiding 1: hoofdletters maken niet uit (slide 3)

De eis: het programma telt ook goed als ik de naam zonder hoofdletter typ. De test: `p`, `noor`, verwacht 2.

De eerste poging verandert één regel in `tel_spullen`:

```python
        if spul["wie"].lower() == wie:
```

De vijf tests daarna, uitgevoerd:

| test | wat ik typ | verwacht | uitkomst |
| --- | --- | --- | --- |
| 1 | `l` | drie regels, genummerd | drie regels: goed |
| 2 | `p`, `Noor` | 2 | **0: fout** |
| 3 | `p`, `Sam` | 0 | 0: goed |
| 4 | `t`, `fiets`, `Sam`, `l` | een vierde regel | vier regels: goed |
| 5 (nieuw) | `p`, `noor` | 2 | 2: goed |

Waarom test 2 fout gaat: links staat `spul["wie"].lower()`, dus altijd kleine letters: `"noor"`. Rechts staat wat de gebruiker typte: `"Noor"`. `"noor" == "Noor"` is `False`. Het programma werkt nu alleen nog voor wie géén hoofdletter typt.

Hersteld, met beide kanten in kleine letters:

```python
        if spul["wie"].lower() == wie.lower():
```

Alle vijf de tests geven dan de verwachte uitkomst.

Bij moment 1 zijn drie antwoorden te verwachten. "Geen" of "alleen 5": de misconceptie van de les. "2, 3 en 5": goed geredeneerd, dat zijn de tests die `tel_spullen` gebruiken. "Alle vijf": het antwoord van de les. Bij een programma van veertig regels is het verschil klein; de gewoonte is wat telt.

### Uitbreiding 2: afvinken wat terug is

De eis: ik kan een spul afvinken; in de lijst staat er dan "is terug" bij. De test: `a`, `1`, `l`, verwacht als eerste regel `1 rekenmachine is terug`.

Deze uitbreiding verandert de gegevens: elk spul krijgt een derde sleutel, `"terug"`. Dat raakt drie plekken: `vraag_spul` (een nieuw spul is nog niet terug), `toon_lijst` (een `if` erbij) en de proefgegevens. Het afvinken zelf is twee regels in het hoofdprogramma.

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

# Geeft terug hoeveel spullen deze persoon heeft.
def tel_spullen(spullen, wie):
    aantal = 0
    for spul in spullen:
        if spul["wie"].lower() == wie.lower():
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

**De valkuil.** Wie de sleutel `"terug"` toevoegt in `vraag_spul` en `toon_lijst`, maar de proefgegevens vergeet, krijgt bij de eerste `l` de melding `KeyError: 'terug'`. De oude test 1 gaat dan fout terwijl de nieuwe code op zichzelf klopt. Dit is de fout die ik bij tweetallen het meest verwacht; mijn vraag is: "Hebben je proefgegevens die sleutel ook?"

**Alle tests opnieuw** met deze versie: test 1 tot en met 5 goed, en de nieuwe test 6 (`a`, `1`, `l`) geeft `1 rekenmachine is terug`.

**Wat de tests niet laten zien.** In deze versie telt `tel_spullen` een afgevinkt spul nog mee: na `a`, `1` geeft `p`, `Noor` nog steeds 2. Geen van de zes tests combineert afvinken en tellen. Ik laat dat met opzet staan: in D1.25 komt het bij de eindbalans boven water, en wordt het daar hersteld. Vraagt een leerling ernaar, dan is dat een compliment waard.

**Randgevallen bij afvinken:** `a`, `9` geeft `IndexError: list index out of range`; `a`, `x` geeft `ValueError: invalid literal for int() with base 10: 'x'`. Het eerste kun je weigeren met een `if` (ligt het nummer tussen 1 en `len(spullen)`?). Het tweede kunnen de leerlingen nog niet opvangen; het mag als "bekend gebrek" op de inleverlijst van D1.25.

### Uitbreiding 3 (vwo): de lijst bewaren in een bestand

Twee nieuwe functies. Met deze uitbreiding heeft het programma vijf functies en voldoet het aan de basiseisen van vwo.

```python
BESTAND = "spullen.txt"

# Leest de spullen uit het bestand en geeft ze terug als lijst.
def lees_spullen():
    spullen = []
    with open(BESTAND, encoding="utf-8") as bestand:
        for regel in bestand:
            delen = regel.strip().split(";")
            spullen.append({"wat": delen[0], "wie": delen[1], "terug": delen[2] == "ja"})
    return spullen

# Schrijft alle spullen naar het bestand, één spul per regel.
def bewaar_spullen(spullen):
    with open(BESTAND, "w", encoding="utf-8") as bestand:
        for spul in spullen:
            if spul["terug"] == True:
                terug = "ja"
            else:
                terug = "nee"
            bestand.write(spul["wat"] + ";" + spul["wie"] + ";" + terug + "\n")
```

In het hoofdprogramma vervangt `spullen = lees_spullen()` de proefgegevens, en komt `bewaar_spullen(spullen)` vlak voor `print("Tot ziens!")`. Het bestand `spullen.txt` maak ik één keer met de hand, met de drie proefgegevens erin:

```text
rekenmachine;Noor;nee
oplader;Daan;nee
boek;Noor;nee
```

De test: `a`, `1`, `t`, `fiets`, `Sam`, `s`; opnieuw starten; `l`. Verwacht en gekregen: vier regels, de eerste met "is terug". In het bestand staat dan `rekenmachine;Noor;ja` en een vierde regel `fiets;Sam;nee`.

Let op bij `delen[2] == "ja"`: dat is een vergelijking, en de uitkomst (`True` of `False`) gaat de dictionary in. Alles in een bestand is tekst (D1.18); zonder die vergelijking staat er de tekst `"nee"` in plaats van `False`, en dan klopt `spul["terug"] == False` nooit.

## Mijlpaal 4: één uitbreiding werkt

Ik teken af als alle vier kloppen:

1. Op het werkblad staan de eis en de test van de uitbreiding (stap 2).
2. De kolom "opnieuw getest na U1" is ingevuld voor alle oude tests (stap 4).
3. De nieuwe test en de oude test die ik aanwijs, geven wat het tweetal verwachtte.
Een buurtweetal tekent af: het laat de nieuwe test en één oude test uitvoeren. De regelvraag staat daar los van; de soorten vragen en de niveaus staan in de antwoorden van D1.23.

Regelvragen die bij uitbreidingen goed werken:

- "Welke regels zijn nieuw of veranderd voor deze uitbreiding?" (wie het zelf gebouwd heeft, wijst ze meteen aan)
- "Welke oude test had fout kunnen gaan door deze verandering?"
- "Wat gebeurt er als ik hier iets typ wat je niet verwacht?"

## De testronde: voorbeelden van meldingen

| Niveau | Voorbeeld | Waarom |
| --- | --- | --- |
| 0 | "Het werkt niet." of "Prima programma." | De makers kunnen het niet nadoen en er niets mee doen |
| 1 | "Bij het gemiddelde gaat het mis." | Het zegt waar, maar niet wat er getypt is en wat er kwam |
| 2 | "Ik koos g zonder cijfers. Ik verwachtte 0 of een melding. Het programma stopte met ZeroDivisionError." | De drie delen staan erin; de makers kunnen het nadoen |
| 3 | Twee of meer meldingen op niveau 2, waarvan minstens één over een randgeval en één over iets wat goed werkt ("Bij een onbekend product zegt de kassa netjes dat ze het niet verkopen") | De tester heeft gericht de randen opgezocht |

Het niveau telt mee voor het onderdeel "samenwerken en proces" van de tester. Fouten die gevonden worden, tellen niet tegen de makers: wat zij ermee doen (stap 6) wel.

Wat makers met een melding kunnen doen:

- **Herstellen:** een echte fout in een eis die af zou zijn.
- **Er een uitbreiding van maken:** de testers typten iets wat buiten de eisen valt (een negatief aantal, een lege naam). De makers schrijven er een eis voor.
- **Laten, met een reden:** bijvoorbeeld een letter waar een getal moet (`ValueError`). Dat kunnen we nog niet opvangen. Het komt op de inleverlijst als bekend gebrek.

## Opknappen: een voorbeeld

Zo zag het stuk voor het afvinken eruit vlak na het bouwen, en zo na het opknappen. Op de proefregel `print(x)` na is de uitvoer gelijk.

```python
    elif keuze == "a":
        x = int(input("Welk nummer is terug? "))
        print(x)
        spullen[x - 1]["terug"] = True
```

```python
    elif keuze == "a":
        nummer = int(input("Welk nummer is terug? "))
        spullen[nummer - 1]["terug"] = True
```

Wat er bij de vijf vragen meestal te doen is:

1. **Namen:** `x`, `lijst2`, `a`, en functies zonder werkwoord (`cijfers()` in plaats van `toon_cijfers()`).
2. **Constanten:** de grens voor een voldoende, het doel bij het dobbelspel, de naam van het bestand, het aantal levens.
3. **Commentaar:** boven elke functie de zin van de functiekaart. Overbodig commentaar ("tel 1 op") mag weg.
4. **Volgorde:** `import` bovenaan, dan de constanten, dan de functies, dan het hoofdprogramma. Vaak staat een later toegevoegde functie onder het hoofdprogramma; dan geeft de eerste aanroep een `NameError`, of het werkt toevallig.
5. **Uitvoer gelijk:** alle tests opnieuw. Wie een naam op één plek vergeet, ziet het hier.

Resten van het testen die weg moeten: losse `print`-regels onder de proefgegevens, en functies die tijdelijk een vast getal teruggeven (de dobbelsteen die altijd 4 gooit).

## De controlemomenten

- **Slide 2:** D (R). **Slide 8:** A (T1). **Slide 10:** C (T2). **Slide 12:** B (T1). De betekenis van de foute antwoorden staat in het lesplan.
- **Slide 3 (T2):** alle vijf. Zie hierboven voor de andere antwoorden.

## Extra

(I) Goed is één test die twee onderdelen na elkaar gebruikt, met vooraf een verwachting. Voorbeeld: eerst `t`, `fiets`, `noor`, dan `p`, `Noor` (toevoegen en hoofdletters): verwacht en gekregen 3. Een test die niet slaagt, is ook een goed resultaat: het tweetal herstelt de fout of meldt hem.

## Exit-ticket

1. (T1, doel 1) Een kopie bewaren, de eis en de test opschrijven, bouwen, alle tests opnieuw. De oude tests moeten opnieuw omdat een uitbreiding iets kan breken wat al werkte. Sterk antwoord: met een voorbeeld uit het eigen programma. Veelgemaakte fouten: bouwen als eerste stap, en "de oude tests zijn al goed" als reden.
2. (T1, doel 2) Bijvoorbeeld: "De naam `x` wordt `nummer`. Daarna doe ik alle tests opnieuw: de uitkomsten moeten gelijk zijn." Veelgemaakte fouten: een uitbreiding of een herstelde fout noemen als opknappen, en geen controle noemen.
3. (T2, doel 3) Een melding met de drie delen, bijvoorbeeld: "Ik typte bij de stembus het nummer 7. Ik verwachtte een melding dat dat niet kan. Het programma stopte met een IndexError." Veelgemaakte fouten: "het werkt niet" en een melding die zegt waar in de code de fout zit.
4. Eigen antwoord. Wie schrijft dat de kern nog niet werkt, spreek ik vóór D1.25 aan.
