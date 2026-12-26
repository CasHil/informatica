# Werkblad Q3.2: Onderzoeken of een privacymaatregel werkt

Naam: ............................................  Klas: ..............

**Dit leer je.** Je onderzoekt of een maatregel echt werkt, en wat de uitkomst niet bewijst.

> **Zo zet je een onderzoek op.** **Doel:** wat moet de maatregel tegenhouden? **Meting:** welk getal laat zien of dat lukt? Het getal moet over het doel gaan. **Vergelijking:** waarmee vergelijk je? Met een groep zonder de maatregel, of met dezelfde groep ervoor.

> **Zo schrijf je een conclusie.** **Uitkomst:** het getal. **Bewijst wel:** wat dat getal laat zien, zonder grote woorden. **Bewijst niet:** de grens. Kan het toeval zijn, zijn er te weinig gegevens, is er een andere oorzaak, of meet het getal iets naast het doel?

## Opdracht 1: tel de kaartjes van de klas

**a.** Op kaartje A stond het delen al aan, op kaartje B uit. Welk kaartje deelt volgens jou vaker? Omcirkel: A / B / even vaak

**b.** Vul de tabel in met de uitslag van de klas.

| | Aantal kaartjes | Aantal D | Percentage D |
| --- | --- | --- | --- |
| A (standaard AAN) | | | |
| B (standaard UIT) | | | |

Verschil: ........ procentpunten (het verschil tussen de twee percentages, bijvoorbeeld 60% min 40% is 20 procentpunten).

> **Zo lees je de schudtest.** Komt zo'n verschil bij schudden vaak voor, dan kan het toeval zijn. Komt het zelden voor (bijvoorbeeld 2 van de 100 keer), dan is het waarschijnlijk geen toeval. Ertussenin weet je het niet zeker.

**c.** Na de schudtest: in ........ van de ........ keer was het verschil even groot of groter. Kan het verschil van de klas toeval zijn? Leg uit.

........................................................

## Opdracht 2: wordt het veiliger met een tweede stap?

Een school zet de tweede stap bij het inloggen (een extra code naast je wachtwoord) standaard aan voor alle leerlingen.

**a.** Wat is het doel? ........................................................

**b.** Wat meet je? ........................................................

**c.** Waarmee vergelijk je? ........................................................

**d.** Wat kan er in de periode ervoor of erna nog meer anders zijn geweest? ........................................................

## Opdracht 3: zet zelf een onderzoek op

Kies één maatregel. Vul de tabel in.

- a. Schoolcomputers loggen na 5 minuten niets doen vanzelf uit.
- b. Een school hangt een camera bij de fietsenstalling.
- c. De school geeft een les over phishing (nepmails).

| Doel | Meting | Vergelijking | Wat kan er nog meer anders zijn geweest? |
| --- | --- | --- | --- |
| | | | |

## Opdracht 4: schrijf een conclusie in drie delen

Het Berkenlaan College zet in januari de tweede stap standaard aan. In het kwartaal ervoor werden 30 accounts per 1000 leerlingen gehackt, in het kwartaal erna 12 per 1000. In het kwartaal ervoor zat de toetsweek. Dan delen leerlingen vaak wachtwoorden.

**Uitkomst:** ........................................................

**Bewijst wel:** ........................................................

**Bewijst niet:** ........................................................

## Opdracht 5: toeval en meten wat je bedoelt (vwo)

Bij twee onderzoeken met kaartje A en kaartje B is 5000 keer geschud.

| Uitkomst | Kaartjes per groep | Verschil | Hoe vaak van de 5000 keer was het verschil even groot of groter? |
| --- | --- | --- | --- |
| 9 van 12 tegen 6 van 12 | 12 | 25 procentpunten | ongeveer 2000 keer |
| 90 van 120 tegen 60 van 120 | 120 | 25 procentpunten | 0 of 1 keer |

**a.** Het verschil is hetzelfde. Waarom is het bewijs niet even sterk?

........................................................

Vraag b tot en met d maak je thuis. Nederland kreeg in 2016 een meldplicht voor datalekken. Daarna steeg het aantal gemelde datalekken sterk. Een politicus zegt: "Door de wet is Nederland onveiliger geworden." De cijfers per jaar staan op autoriteitpersoonsgegevens.nl (Rapportages datalekken).

**b.** Wat meet het aantal meldingen? ........................................................

**c.** Wat meet het aantal meldingen niet? ........................................................

**d.** Wat is er mis met de conclusie van de politicus? ........................................................

## Opdracht 6: meet k met Python

Deze opdracht maak je thuis, op de computer. Dit is de ledenlijst van zwemclub De Brasem uit de vorige les, nu in Python. De docent geeft je dit programma ook als bestand. De regel `groepen.get(sleutel, 0)` geeft het aantal tot nu toe, of 0 als de groep nieuw is, en `groepen.values()` zijn alle aantallen:

```python
leden = [
    {"jaar": 2012, "postcode": "7412", "geslacht": "v", "bijzonderheid": "geen"},
    {"jaar": 2010, "postcode": "7421", "geslacht": "v", "bijzonderheid": "diabetes"},
    {"jaar": 2011, "postcode": "7412", "geslacht": "v", "bijzonderheid": "astma"},
    {"jaar": 2013, "postcode": "7411", "geslacht": "v", "bijzonderheid": "geen"},
    {"jaar": 2010, "postcode": "7411", "geslacht": "m", "bijzonderheid": "geen"},
    {"jaar": 2012, "postcode": "7411", "geslacht": "m", "bijzonderheid": "geen"},
    {"jaar": 2011, "postcode": "7421", "geslacht": "v", "bijzonderheid": "diabetes"},
    {"jaar": 2012, "postcode": "7412", "geslacht": "m", "bijzonderheid": "astma"},
    {"jaar": 2010, "postcode": "7422", "geslacht": "v", "bijzonderheid": "diabetes"},
    {"jaar": 2011, "postcode": "7412", "geslacht": "m", "bijzonderheid": "geen"},
    {"jaar": 2010, "postcode": "7412", "geslacht": "m", "bijzonderheid": "geen"},
    {"jaar": 2011, "postcode": "7411", "geslacht": "v", "bijzonderheid": "geen"},
]

def kleinste_groep(leden, velden):
    groepen = {}
    for lid in leden:
        sleutel = ""
        for veld in velden:
            sleutel = sleutel + str(lid[veld]) + " "
        groepen[sleutel] = groepen.get(sleutel, 0) + 1
    return min(groepen.values())
```

**a.** Voorspel wat elke aanroep teruggeeft, zonder de code te draaien. Vul de kolom "Mijn voorspelling" in.

| Aanroep | Mijn voorspelling | Uitkomst |
| --- | --- | --- |
| `kleinste_groep(leden, ["geslacht"])` | | |
| `kleinste_groep(leden, ["bijzonderheid"])` | | |
| `kleinste_groep(leden, ["jaar"])` | | |
| `kleinste_groep(leden, ["geslacht", "bijzonderheid"])` | | |

**b.** Draai het programma. Vul de kolom "Uitkomst" in.

**c.** Welke kolom geeft in je tabel in haar eentje de grootste k? ........

**d.** (vwo) Pas een kopie van `kleinste_groep` aan en noem hem `aantal_alleen`. Hij geeft terug hoeveel groepen uit precies één lid bestaan: vervang de laatste regel door een lus over `groepen.values()` die die groepen telt. Test hem met `["jaar", "geslacht"]` en met `["jaar", "postcode"]`.

**e.** (vwo) Wat valt op aan de twee uitkomsten van d? ........................................................

## Opdracht 7: geen toeval, en toch niet de maatregel (extra)

Bestaat er een onderzoek waarin het verschil bijna nooit toeval is, maar de maatregel toch niet de oorzaak is? Bedenk een voorbeeld en leg het uit in twee of drie zinnen.

..........................................................................................

..........................................................................................

..........................................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Bij b: kijk per rij hoeveel kaartjes er zijn en hoeveel met een D.
- **Opdracht 1, hint 2.** Bij c: vergelijk het aantal keren met het totaal. Is dat vaak of zelden?
- **Opdracht 2, hint 1.** Bij a: wat wil de school dat minder gebeurt?
- **Opdracht 2, hint 2.** Bij d: denk aan alles wat in een schooljaar kan veranderen.
- **Opdracht 3, hint 1.** Schrijf eerst het doel: wat moet er minder gebeuren?
- **Opdracht 3, hint 2.** Kies dan iets wat je kunt tellen. Gaat dat getal over je doel?
- **Opdracht 4, hint 1.** Zoek eerst de twee getallen in de tekst.
- **Opdracht 4, hint 2.** Bij "Bewijst niet": lees de laatste twee zinnen van de tekst nog eens.
- **Opdracht 5, hint 1.** Bij a: vergelijk de laatste kolom van de twee rijen.
- **Opdracht 5, hint 2.** Bij b: wat moet er gebeuren voordat een lek in de telling komt?
- **Opdracht 6, hint 1.** Bij a: tel per waarde hoeveel leden die waarde hebben.
- **Opdracht 6, hint 2.** Bij d: kijk welke regel van de functie nu over alle aantallen gaat.
- **Opdracht 7, hint 1.** Waar let de schudtest wel op, en waar niet?

## De kaartjes (alleen voor de docent: apart printen)

**Kaartje A**

De app Ritmo is net geïnstalleerd. Bovenaan staat: *Mijn locatie delen met vrienden: AAN*. Je kunt dit laten staan of uitzetten. Wat doe je? Schrijf **D** als je het laat staan (je deelt). Schrijf **N** als je het uitzet.

Mijn antwoord: ........

**Kaartje B**

De app Ritmo is net geïnstalleerd. Bovenaan staat: *Mijn locatie delen met vrienden: UIT*. Je kunt dit laten staan of aanzetten. Wat doe je? Schrijf **D** als je het aanzet (je deelt). Schrijf **N** als je het uit laat staan.

Mijn antwoord: ........
