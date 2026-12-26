# Antwoorden P.10: Eindproject 10: testen met echte gebruikers

Het testrapport beoordeel je met "Beoordeling eindproject" in [P.1](../P.1-een-kans-zien/antwoorden.md). Hieronder staat waar je bij dit onderdeel op let.

## Kluslijst (het voorbeeldprogramma van de les)

Het programma van Daan en Yara, gebruikt voor de test van Ria op slide 4. Uitgevoerd in Python 3.11.

```python
klussen = []

print("=== Kluslijst ===")
while True:
    print("t = toevoegen, a = afvinken, l = lijst, s = stoppen")
    keuze = input("Keuze: ")
    if keuze == "t":
        naam = input("Klus: ")
        dag = int(input("Dag (1-7): "))
        klussen.append({"naam": naam, "dag": dag, "af": False})
        print("Toegevoegd.")
    elif keuze == "a":
        nummer = int(input("Nummer: "))
        klussen[nummer - 1]["af"] = True
    elif keuze == "l":
        for i, klus in enumerate(klussen, start=1):
            print(f"{i}. {klus['naam']} ({klus['dag']})")
    elif keuze == "s":
        break
    else:
        print("Onbekende keuze.")
```

Ria's invoer in de test: `toevoegen`, `t`, `was ophangen`, `4`, `l`, `a`, `was ophangen`. De laatste invoer geeft `ValueError: invalid literal for int() with base 10: 'was ophangen'`. De uitvoer op slide 4 is gelijk aan wat het programma toont. Na opnieuw starten is de lijst leeg, omdat de klussen alleen in het geheugen staan. Typ je `7` bij Nummer terwijl er twee klussen zijn, dan staat er `IndexError: list index out of range` (notitie A). Afvinken zet `af` op `True`, maar de lijst toont het niet (notitie B).

## Opdracht 1

**a.** Eigen voorspelling. Daan verwachtte nul; het gaat om het verschil met wat er gebeurt.

**b.** (T1) De vijf momenten:

| Nr | Wat zag of hoorde je? |
| --- | --- |
| 1 | Ria typt het hele woord "toevoegen" en krijgt "Onbekende keuze." Ze zegt: "Alleen de letter?" |
| 2 | Ria aarzelt bij "Dag (1-7)". Ze zegt: "Maandag is één, denk ik. Of begint het op zondag?" |
| 3 | In de lijst staat "(4)". Ria zegt: "Dat is donderdag, hoop ik." |
| 4 | Ria typt de naam van de klus bij "Nummer". Het programma stopt met een ValueError. Ze zegt: "Heb ik iets kapotgemaakt?" |
| 5 | Na het opnieuw starten is de lijst leeg. Ria zegt: "Mijn klus is weg. Moet ik alles opnieuw typen?" |

Een goed antwoord noemt wat Ria deed of zei. "De dag-vraag is onduidelijk" is een oordeel; vraag dan: "Wat zag je?" Vijf of zes momenten is goed: de twijfel bij "Welk nummer?" mag apart tellen of samen met moment 4. Daans vraag en Ria's "ja hoor" tellen niet mee.

**c.** (T1) Daan vroeg: "Vond je het duidelijk?" Ria zei: "Ja hoor, ging prima." Wat ze zegt, klopt niet met wat ze deed.

## Opdracht 2

**a.** (T1) Notitie A (Ria typt 7 bij Nummer, twee klussen, IndexError):

| Onderdeel | Antwoord |
| --- | --- |
| Wat deed de gebruiker? | Ze typte 7 bij "Nummer", terwijl er twee klussen op de lijst stonden |
| Wat verwachtte hij of zij? | Een melding dat die klus niet bestaat (of dat het getal te groot is) |
| Wat gebeurde er? | Het programma stopte met een foutmelding en de lijst was weg |
| Vuistregel | Regel 9 (help bij fouten) of regel 5 (voorkom fouten); beide goed met uitleg |
| Ernst | 3 (groot). Hoe vaak: elke keer dat iemand een nummer buiten de lijst typt. Hoe erg: het programma stopt en de lijst is weg. Te omzeilen: nee, alleen opnieuw beginnen |

**b.** (T2) Notitie B (Ria vinkt klus 1 af, het scherm blijft leeg):

| Onderdeel | Antwoord |
| --- | --- |
| Wat deed de gebruiker? | Ze vinkte klus 1 af en keek daarna met `l` of het gelukt was |
| Wat verwachtte hij of zij? | Een teken op het scherm dat het afvinken gelukt is, en in de lijst een afgevinkte klus |
| Wat gebeurde er? | Er verscheen niets, en de lijst toont de klus nog steeds als "1. was ophangen (4)", zonder teken dat hij af is |
| Vuistregel | Regel 1 (laat zien wat er gebeurt) |
| Ernst | 2 (klein) of 3 met reden. Hoe vaak: elke keer dat je afvinkt. Hoe erg: je weet niet of het gelukt is, maar er gaat niets verloren. Te omzeilen: nee, ook de lijst toont het niet. Wie 3 kiest en de derde vraag noemt, heeft het goed beredeneerd |

Veelgemaakte fouten:

- "Ria weet niet hoe ze moet afvinken" (oordeel over Ria). Herschrijf: "Ria typt `a` en daarna de naam in plaats van het nummer."
- De drie delen door elkaar: "wat gebeurde er" bevat wat de gebruiker verwachtte. Laat de leerling elk deel in één zin schrijven.
- Een ernst zonder reden of met alleen het aantal gebruikers als reden.

## Opdracht 3 en 4: waar je op let in het testrapport (T2; 4b en 4c: I)

Een goed rapport heeft:

- twee tests met twee taken, op papier genoteerd met een tijd erbij, door iemand die niets zei;
- waarnemingen zonder oordeel (zie opdracht 1);
- minstens 4 problemen (havo) of 5 (vwo), elk in drie delen met regel, ernst en het aantal testers, en een reden bij de ernst (vwo: alle drie de vragen);
- een volgorde die klopt met ernst en dan het aantal testers, en een keuze die past binnen 25 minuten;
- een eerlijke zin over de testers (opdracht 4e): wie waren het, en wat mag je er wel en niet uit concluderen.

De niveaus van onderdeel 6 (Gebruikerstest en feedback verwerken, 5%, samen) in [P.1](../P.1-een-kans-zien/antwoorden.md#beoordeling-eindproject), vertaald naar dit rapport. Niveau 0: geen gebruikerstest. Niveau 1: de gebruiker heeft het gezien, maar er is geen lijst met meldingen, of er is niets verwerkt. Niveau 2: de tester deed minstens één echte taak terwijl de groep keek; meldingen in drie delen; wat uit demo en test komt is verwerkt, of er staat waarom niet. Niveau 3: het rapport scheidt wat de tester deed (waarneming) van wat de groep dacht (probleem), elk probleem heeft een ernst van 1 tot 4 met reden, en de ernstigste zijn doorgevoerd. Dit is een leeswijzer voor dit onderdeel, geen cijfer; het cijfer volgt de berekening in P.1.

Het testrapport is mijlpaal 10; het product blijft sinds P.9 bevroren. Wat een nieuwe functie vraagt, is een bekend gebrek; wat de hoofdtaak blokkeert (zoals de lijst die weg is) mag wel hersteld worden.

Voorbeeld voor Kluslijst (zoals op slide 15, met drie testers; de leerlingen hebben er twee):

| Nr | Probleem | Regel | Ernst | Testers | Minuten |
| --- | --- | --- | --- | --- | --- |
| A | Hele woord typen geeft "Onbekende keuze." | 9 | 2 | 2 van 3 | 5 |
| B | Dag als getal van 1 tot 7 | 2 | 2 | 3 van 3 | 5 |
| C | Het menu staat in één lange regel | 8 | 1 | 2 van 3 | 5 |
| D | Tekst bij Nummer stopt het programma | 5 | 3 | 1 van 3 | 5 |
| E | De lijst is weg na afsluiten | 1 | 3 | 3 van 3 | 15 |

Sorteren op ernst, dan op aantal testers: E (3, drie testers), D (3, één tester), B (2, drie testers), A (2, twee testers), C (1). Samen van boven af: 15, 20, 25, 30, 35 minuten. Binnen 25 minuten: E, D en B. A en C worden bekende gebreken. Het oplossen: E met een bestand (zoals in D2, bewaren en inlezen), D met `try` en `except`, of met `isdigit()`, B met de namen ma tot en met zo, zowel bij het vragen als in de lijst (het bewaren van E is toegestaan in het bevroren product omdat de hoofdtaak anders niet bruikbaar is).

## Opdracht 5 (vwo)

**a.** (T1) Met 1 - 0,69ⁿ:

| Aantal testers n | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| Deel gevonden | 31% | 52% | 67% | 77% | 84% |

(0,69¹ = 0,69; 0,69² = 0,4761; 0,69³ = 0,3285; 0,69⁴ = 0,2267; 0,69⁵ = 0,1564.)

**b.** (T2) Twee testers vinden volgens de formule ongeveer 52%, dus ruim de helft. Een zin die klopt: "Met twee testers vonden we ongeveer de helft van de problemen die er zijn; wat we niet zagen, weten we niet." Niet: "We hebben alles gevonden."

**c.** (I) Redenen (twee van): de testers zijn vrienden of klasgenoten en geen echte gebruikers; niet elk probleem is even makkelijk te vinden (sommige zijn zo opvallend dat iedereen ze ziet, andere alleen voor een bepaalde gebruiker); de formule gaat uit van dezelfde kans voor elke tester en voor elk probleem; 0,31 is een gemiddelde over andere producten en testers; twee testers is een kleine steekproef. Goed als de leerling zegt: "Het is een schatting, geen bewijs."

## Opdracht 6 (I)

**a en b.** Eigen antwoord. Een goed antwoord noemt ten minste één probleem dat verdween en kijkt of er een nieuw probleem is bijgekomen door de verandering (zoals in D1.24: alle tests opnieuw).

**c.** Ja. Een test vindt alleen wat tijdens de taken gebeurt. Voorbeelden: een fout die pas na een week of bij honderd klussen optreedt, of een functie die in geen taak voorkomt. Zulke problemen vind je met een eigen test met die invoer, of door de code te lezen. Goed is een voorbeeld uit het eigen product met een manier om het te vinden.

## Exit-ticket

1. (R, doel 1) Niets uitleggen of helpen; vragen "wat denk je nu?" en opschrijven wat hij doet. Veelgemaakte antwoorden: uitleggen wat de tester moet typen, en zeggen dat het product het fout doet.
2. (T2, doel 2) Deed: typte "donderdag" bij Dag. Verwachtte: dat het programma de dag begrijpt. Gebeurde: het programma stopte met een foutmelding en de lijst was weg. Regel 2, 5 of 9. Ernst 3. Het gaat om de drie delen: een briefje met "Ria snapt het niet" is niet goed. Veelgemaakte antwoorden: een oordeel over Ria, en een ernst zonder reden.
3. (T2, doel 3) Het probleem met ernst 3: de ernst gaat voor. Dat met ernst 2 komt daarna, als er tijd is. Veelgemaakt antwoord: ernst 2, omdat twee testers het zagen (het aantal testers telt mee als ernst).

## Veelgemaakte fouten en wat je dan doet

| Wat je ziet | Wat het betekent | Wat je doet |
| --- | --- | --- |
| De gespreksleider zegt "typ maar een getal" | De test is een uitleg geworden | De test van die tester telt niet; opnieuw met een andere tester of als huiswerk |
| Het rapport zegt "de tester vond het mooi" | Een mening over het product, geen waarneming | Vragen: wat deed hij, wat zei hij bij welke taak? |
| Alle problemen krijgen ernst 3 of 4 | De drie vragen worden niet gesteld | Slide 9 terughalen: hoe vaak, hoe erg, te omzeilen |
| De groep wil alle problemen oplossen | De keuze binnen de tijd ontbreekt | Vragen: wie doet dat in welke 25 minuten? Wat wordt een bekend gebrek? |
| Alleen klasgenoten als testers | Plan B is de norm geworden | Toegestaan met een eerlijke zin in het rapport; vraag naar een echte gebruiker voor de derde test |
