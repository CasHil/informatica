# Werkblad D1.23: Eigen programma 2: de kern bouwen en testen

Naam: ............................................  Klas: ..............  Partner: ............................................

**Dit leer je.** Je bouwt de basis van je eigen programma en controleert of alles klopt.

Leg je werkblad van D1.22 ernaast: je bouwt wat in je ontwerp staat. De **typer** typt, de **meelezer** leest het ontwerp voor en bedenkt de test. Na elke functie wissel je.

In stap 1 tot en met 3 bouw je het **geraamte**: het hoofdprogramma met voor elke functie een voorlopige versie. Het doet nog niets nuttigs, maar het draait.

## Stap 1: het hoofdprogramma

Typ het hoofdprogramma alsof je functies al bestaan: voor elke deeltaak uit je boom één aanroep. Geeft een functie iets terug, bewaar dat dan in een variabele.

Kiest de gebruiker steeds wat hij wil doen, dan is je hoofdprogramma een menu. Zo ziet het menu van de uitleenlijst eruit:

```python
keuze = ""
while keuze != "s":
    keuze = input("t = toevoegen, l = lijst, s = stoppen: ")
    if keuze == "t":
        spullen.append(vraag_spul())
    elif keuze == "l":
        toon_lijst(spullen)
print("Tot ziens!")
```

## Stap 2: voorlopige versies

Geef elke functie van je functiekaarten een voorlopige versie: de goede naam, de goede parameters en één regel die past bij wat de kaart belooft. Zet de functies boven het hoofdprogramma.

| De kaart zegt: eruit komt … | De voorlopige versie doet |
| --- | --- |
| een getal | `return 0` |
| een tekst | `return "nog niet af"` |
| `True` of `False` | `return False` |
| een lijst | `return []` |
| een dictionary | een dictionary teruggeven met de goede sleutels, bijvoorbeeld `return {"wat": "nog niet af", "wie": "nog niet af"}` |
| niets, laat zien | `print("toon_lijst: nog niet af")`, met de naam van je eigen functie |

## Stap 3: proefgegevens, en uitvoeren

**Proefgegevens** zijn vaste gegevens in je programma, zodat je bij een test niet alles opnieuw hoeft te typen. Zet ze bovenaan je hoofdprogramma. Kies ze zo dat je er straks een gewoon geval én een randgeval mee kunt testen.

Onze proefgegevens: ............................................................................

Voer je programma uit en probeer elke keuze.

**Mijlpaal 2: het geraamte draait.** Een buurtweetal met een draaiend geraamte tekent af. Het zet een kruisje bij wat klopt. Is nog geen ander tweetal zover, dan tekent je docent af.

| | Klopt |
| --- | --- |
| Het programma start zonder foutmelding | |
| Elke functie van de functiekaarten bestaat, met de goede parameters | |
| Bij elke keuze gebeurt iets, al is het "nog niet af" | |

Afgetekend door: ............................................

## Stap 4: maak de functies af, één tegelijk

Begin met een functie die je los kunt testen. Test steeds een gewoon geval en een **randgeval**: een test op de rand van wat kan, zoals een lege lijst, een naam die niet voorkomt of een waarde precies op de grens. Doe voor elke functie dit:

1. Schrijf de tests in de tabel: wat roep je aan of wat typ je, en wat verwacht je? Voorbeeld: `tel_spullen(spullen, "Noor")`, gewoon, verwacht 2.
2. Vervang de voorlopige versie door de echte code.
3. Test de functie los. Geeft de functie iets terug, zet dan tijdelijk een regel onder je proefgegevens, zoals `print(tel_spullen(spullen, "Noor"))`. Zet de functie alleen iets op het scherm? Roep hem dan aan onder je proefgegevens, bijvoorbeeld `toon_lijst(spullen)`.
4. Vul de uitkomst in. Klopt het niet? Kijk eerst of je verwachting klopt met je proefgegevens. Zoek daarna in deze functie.
5. Voer het hele programma uit. Haal de testregels weg. Bewaar.

| functie | getypt door | test: aanroep, of wat ik typ | gewoon of rand | verwacht | uitkomst |
| --- | --- | --- | --- | --- | --- |
| | | | | | |
| | | | | | |
| | | | | | |
| | | | | | |
| | | | | | |
| | | | | | |
| | | | | | |
| | | | | | |

Havo: bij minstens één functie een randgeval. Vwo: bij minstens twee functies een randgeval.

> **Loop je vast?** De fout zit in wat nieuw is sinds het programma voor het laatst werkte: dat is je **zoekgebied**.
>
> - Lees de laatste regel van de foutmelding, en het regelnummer erboven. Daar liep Python vast. De fout zelf kan in de nieuwe code zitten, die iets verkeerds doorgaf.
> - Zet de nieuwe functie terug op zijn voorlopige versie. Werkt het dan weer? Dan zit de fout in die functie.
> - Speel de computer: maak een spoortabel met je proefgegevens.

## Stap 5: de kern-eisen testen

Neem de kern-eisen en de tests over van stap 2 van je werkblad van D1.22. Voer ze uit met het hele programma.

| eis | test: wat typ ik? | verwacht | klopt het? |
| --- | --- | --- | --- |
| K1 | | | |
| K2 | | | |
| K3 | | | |
| K4 | | | |

**Mijlpaal 3: de kern werkt.** Een buurtweetal kiest twee tests, laat ze uitvoeren en tekent af. Je docent stelt jullie in deze lessen allebei één keer een vraag over een regel die je partner typte.

Afgetekend door: ............................................

## Een fout die je tests missen (extra)

Maak in een kopie één regel van een functie fout, zo dat al je tests toch goed blijven. Kan dat? Welke test miste je?

De foute regel: ............................................ Mijn nieuwe test: ............................................

## Aan het eind van de les

- Bewaar een kopie van het programma met de les in de naam, bijvoorbeeld `kassa_les2.py`. Werk volgende les verder in een nieuwe kopie.
- Stuur het programma naar je partner.
- Vul op het planningsblad van D1.22 de regels van les 2 in.

## Logboek les 2 (ieder voor zich)

Welke functies heb ik getypt? ............................................................................

Welke fout kostte de meeste tijd, en hoe vonden we hem? ............................................................................

Hulp of bronnen die ik heb gebruikt: ............................................................................

## Huiswerk

Maak de kern af en vul de tabel van stap 5 in. Spreek af wie wat doet. Verander je thuis iets, stuur het programma dan vóór de volgende les naar je partner en schrijf in je logboek wat er veranderd is. Bouw nog geen uitbreiding: eerst mijlpaal 3. Geen Python thuis? Schrijf de code op papier en typ die volgende les.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Stap 1, hint 1.** Kijk naar je boom. Welke deeltaken krijgen een aanroep?
- **Stap 1, hint 2.** Typ eerst één keuze van het menu met één aanroep. Voeg daarna de rest toe.
- **Stap 2, hint 1.** Kijk op je functiekaart bij "eruit". Welke rij van de tabel is dat?
- **Stap 3, hint 1.** Zie je een NameError? Welke naam noemt de melding, en staat die functie boven je hoofdprogramma?
- **Stap 4, hint 1.** Wat geef je deze functie in een gewoon geval? Welke uitkomst verwacht je?
- **Stap 4, hint 2.** Wat zit bij deze functie op de rand? Denk aan een lege lijst, 0 of een naam die niet voorkomt.
- **Stap 5, hint 1.** Kijk op werkblad D1.22, stap 2. Wat typte je daar bij de test van K1?
