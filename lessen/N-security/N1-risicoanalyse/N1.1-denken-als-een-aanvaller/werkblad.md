# Werkblad N1.1: Denken als een aanvaller

Naam: ............................................  Klas: ..............

Alles op dit werkblad is verzonnen. Je schrijft op wat er mis kan gaan, zodat je het kunt voorkomen. Je probeert niets uit op een echt systeem.

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Opdracht 0: de slimme fietsenstalling (ontdekken, in de les)

Je opent het slot met een qr-code in de app. Een camera kijkt mee. De beheerder ziet op een pagina wie er staat. Met een gebruiker, de app, een server met een database, het slot, de camera en de beheerder erbij.

Schrijf in tweetallen zoveel plekken op als je kunt waar iets mis kan gaan. Wees precies: niet "de app", maar wat er aan de app mis kan gaan.

1. ................................................................
2. ................................................................
3. ................................................................
4. ................................................................
5. ................................................................
6. ................................................................

Zet een kruisje bij elke plek van jou die ook op de kaart van slide 5 stond.

## Wat je nu weet

| Woord | Wat het is | In de stalling |
| --- | --- | --- |
| aanvalsoppervlak | alle plekken waar een aanvaller iets kan proberen | de negen plekken van de kaart |
| activum | wat de moeite waard is om te beschermen | de fietsen, de gegevens, de dienst |
| aanvaller | wie een activum wil hebben of kapot wil maken | de dief, de scholier |
| motief | waarom hij dat wil | geld, gemak, nieuwsgierigheid, wraak |
| kwetsbaarheid | een zwakke plek in het systeem zelf | een slot dat elke code goedkeurt |
| bedreiging | wat een aanvaller met die zwakke plek kan doen | iemand loopt met een fiets weg |

De aanvallersblik is drie vragen, steeds in dezelfde volgorde:

1. Wat is de buit? (het activum)
2. Waar is de zwakste plek? (de kwetsbaarheid)
3. Wat kan ik daar doen? (de bedreiging)

## Opdracht 1: de slimme deurbel (samen)

Een deurbel met een camera, een app, wifi en een knop. Je ziet in de app wie er voor de deur staat.

**a.** Vul de tabel in. Rij 1 doen we samen op het bord.

| | Activum | Aanvaller en motief | Kwetsbaarheid | Bedreiging |
| --- | --- | --- | --- | --- |
| 1 | de camerabeelden | een nieuwsgierige buurman, nieuwsgierigheid | een standaardwachtwoord dat niemand wijzigt | de buurman kijkt mee |
| 2 | | | | |
| 3 | | | | |

**b.** Extra steun: onder de tabel staan vier zinnen over een slimme thermostaat. Zet achter elke zin of het een activum, aanvaller, kwetsbaarheid of bedreiging is.

- De thermostaat weet wanneer niemand thuis is. ............................
- Een inbreker wil weten wanneer het huis leeg is. ............................
- De thermostaat stuurt zijn gegevens zonder versleuteling. ............................
- Iemand ziet af en toe mee wanneer je op vakantie bent. ............................

## Opdracht 2: de kantine-app (havo en vwo)

Leerlingen bestellen een broodje in de app en betalen met hun saldo. Bij de kassa houd je je pas voor de lezer. Een beheerder past het menu aan op een pagina op internet.

**a.** Noem twee activa van de kantine.

**b.** Maak één rij van aanvaller, motief, kwetsbaarheid en bedreiging. Verzin die zelf en laat ze op elkaar aansluiten.

| Aanvaller | Motief | Kwetsbaarheid | Bedreiging |
| --- | --- | --- | --- |
| | | | |

**c.** Welke eigenschap (vertrouwelijkheid, integriteit of beschikbaarheid) raakt jouw bedreiging, en waarom?

## Opdracht 3: oppervlak tellen en verkleinen (havo)

De kantine als lijst van dictionaries. Elk onderdeel heeft een naam en een lijst ingangen.

```python
kantine = [
    {"naam": "app", "ingangen": ["bestellen", "betalen", "inloggen"]},
    {"naam": "kassa", "ingangen": ["pas lezen"]},
    {"naam": "beheer", "ingangen": ["inloggen", "menu aanpassen"]},
]
```

**a.** (traceren) Hoeveel ingangen heeft de kantine? Tel ze, met de hand.

**b.** (traceren) De beheerder mag het menu alleen nog in de kantine zelf aanpassen. Die ingang vervalt. Hoeveel ingangen blijven er?

**c.** (uitleggen) Wat is het nadeel van deze keuze? Schrijf één zin.

## Opdracht 4: Python, de teller (huiswerk)

Je hebt deze dictionary en deze functie:

```python
kantine = [
    {"naam": "app", "ingangen": ["bestellen", "betalen", "inloggen"]},
    {"naam": "kassa", "ingangen": ["pas lezen"]},
    {"naam": "beheer", "ingangen": ["inloggen", "menu aanpassen"]},
]

def aantal_ingangen(systeem):
    totaal = 0
    for onderdeel in systeem:
        totaal = totaal + len(onderdeel["ingangen"])
    return totaal
```

**a.** (traceren) Voorspel wat `print(aantal_ingangen(kantine))` laat zien. Controleer het in Python.

**b.** (schrijven) Voeg bij de kassa de ingang `"saldo opwaarderen"` toe (met `append`). Wat laat het programma nu zien? Klopt dat met wat je verwachtte?

**c.** (schrijven) Schrijf een regel code die alleen het aantal ingangen van de app telt en print.

**d.** (schrijven, vwo) Schrijf een functie `meeste_ingangen(systeem)` die de `"naam"` van het onderdeel teruggeeft met de meeste ingangen. Test hem met `kantine`. Wat geeft hij bij een gelijke stand?

## Opdracht 5: kleiner is niet altijd beter (vwo)

Een collega zegt: "Haal de app weg, dan heeft de kantine geen aanvalsoppervlak meer op internet."

**a.** Geef twee redenen waarom dat een goed idee is.

**b.** Geef twee redenen waarom dat geen goed idee is. Denk aan gebruikers, geld en gemak.

**c.** Wanneer is een kleiner oppervlak de juiste keuze, en wanneer niet? Schrijf twee zinnen.

## Opdracht 6: een eigen systeem op papier (extra)

Kies iets uit je eigen leven: de ov-chipkaart, de wifi van je huis, een spel met een account. Beantwoord de drie vragen van de aanvallersblik, in drie zinnen. Test niets op het echte systeem: alleen opschrijven.

## Exit-ticket (knip af en lever in)

Naam: ............................................

```python
kantine = [
    {"naam": "app", "ingangen": ["bestellen", "betalen", "inloggen"]},
    {"naam": "kassa", "ingangen": ["pas lezen"]},
    {"naam": "beheer", "ingangen": ["inloggen", "menu aanpassen"]},
]
```

1. Hoeveel ingangen heeft de kantine?
2. Het slot van een fietsenstalling controleert alleen of de qr-code met ST begint. Noem de kwetsbaarheid en de bedreiging.
3. Je ziet een zwakke plek in de app van school. Mag je die zomaar uitproberen? Wat doe je wel?
4. Wat snap je nog niet helemaal?
