# Werkblad N1.1: Beveiliging: denken als een aanvaller

Naam: ............................................  Klas: ..............

**Dit leer je.** Je zoekt in een systeem wat iemand wil hebben en waar hij kan beginnen.

> **Alleen op papier.** De systemen op dit werkblad bestaan niet echt. Je schrijft op wat er mis kan gaan, zodat je het kunt voorkomen. Je probeert niets uit op een echt systeem. Zie je ergens een echte zwakke plek? Probeer niets uit. Meld het bij de eigenaar of bij je docent.

## Opdracht 0: zwakke plekken zoeken in een fietsenstalling

Je opent het slot met een qr-code in de app. Een camera kijkt mee. De beheerder ziet op een pagina wie er staat. Het systeem bestaat uit een gebruiker, de app, een server met een database, het slot, de camera en de beheerder.

**a.** Schrijf in tweetallen zoveel plekken op als je kunt waar iets mis kan gaan. Wees precies: niet "de app", maar wat er aan de app mis kan gaan.

1. ................................................................
2. ................................................................
3. ................................................................
4. ................................................................
5. ................................................................
6. ................................................................

Heb je er meer? Schrijf ze ernaast.

**b.** Zet een kruisje bij elke plek van jou die ook op de kaart van dia 5 staat.

## Wat je nu weet

| Woord | Wat het is | Bij je kluisje op school |
| --- | --- | --- |
| aanvalsoppervlak | alle plekken waar een aanvaller iets kan proberen | het slot, de sleutel, de deur |
| activum | wat de moeite waard is om te beschermen | je telefoon en je jas |
| aanvaller | wie een activum wil hebben of kapot wil maken | iemand die jouw telefoon wil |
| motief | waarom hij dat wil | hij wil de telefoon verkopen |
| kwetsbaarheid | een zwakke plek in het systeem zelf | het cijferslot staat op 0000 |
| bedreiging | wat een aanvaller met die zwakke plek kan doen | iemand raadt 0000 en pakt je telefoon |

> **De aanvallersblik.** Stel steeds dezelfde drie vragen, in deze volgorde:
>
> 1. Wat is de buit? (het activum)
> 2. Waar is de zwakste plek? (de kwetsbaarheid)
> 3. Wat kan ik daar doen? (de bedreiging)

## Opdracht 1: een slimme deurbel bekijken

Een deurbel met een camera, een app, wifi en een knop. In de app zie je wie er voor de deur staat.

**a.** Vul rij 2 en 3 van de tabel in. Rij 1 is al ingevuld.

| | Activum | Aanvaller en motief | Kwetsbaarheid | Bedreiging |
| --- | --- | --- | --- | --- |
| 1 | de camerabeelden | een nieuwsgierige buurman, nieuwsgierigheid | een standaardwachtwoord dat niemand wijzigt | de buurman kijkt mee |
| 2 | | | | |
| 3 | | | | |

**b.** Hieronder staan vier zinnen over een slimme thermostaat. Schrijf achter elke zin of het een activum, aanvaller, kwetsbaarheid of bedreiging is.

- De gegevens over wanneer er niemand thuis is. ............................
- Een inbreker wil weten wanneer het huis leeg is. ............................
- De thermostaat stuurt zijn gegevens zonder versleuteling. ............................
- Iemand ziet af en toe mee wanneer je op vakantie bent. ............................

## Opdracht 2: een risico van de kantine-app beschrijven

Leerlingen bestellen een broodje in de app en betalen met hun saldo. Bij de kassa houd je je pas voor de lezer. Een beheerder past het menu aan op een pagina op internet.

**a.** Noem twee activa van de kantine. ........

**b.** Bedenk één rij van aanvaller, motief, kwetsbaarheid en bedreiging die op elkaar aansluiten.

| Aanvaller | Motief | Kwetsbaarheid | Bedreiging |
| --- | --- | --- | --- |
| | | | |

**c.** Leg uit welke eigenschap jouw bedreiging raakt: vertrouwelijkheid, integriteit of beschikbaarheid. ........

## Opdracht 3: het oppervlak tellen en verkleinen (havo)

De kantine als lijst van dictionaries. Elk onderdeel heeft een naam en een lijst ingangen (een ingang is een plek waar iets binnenkomt, zoals een knop).

```python
kantine = [
    {"naam": "app", "ingangen": ["bestellen", "betalen", "inloggen"]},
    {"naam": "kassa", "ingangen": ["pas lezen"]},
    {"naam": "beheer", "ingangen": ["inloggen", "menu aanpassen"]},
]
```

**a.** Tel met de hand hoeveel ingangen de kantine heeft. ........

**b.** De beheerder mag het menu alleen nog in de kantine zelf aanpassen, dus die ingang vervalt. Hoeveel ingangen blijven er over? ........

**c.** Schrijf in één zin op wat het nadeel van deze keuze is. ........

## Opdracht 4: de ingangen tellen met Python

Deze opdracht maak je thuis. Heb je thuis geen computer, maak dan **a** en **b** op papier. Je hebt deze lijst en deze functie:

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

**a.** Voorspel wat `print(aantal_ingangen(kantine))` laat zien, en controleer je voorspelling in Python. ........

**b.** Wat is de waarde van `totaal` na elke ronde van de lus? Schrijf de drie waarden op. ........

**c.** Voeg met `append` bij de kassa de ingang `"saldo opwaarderen"` toe. Wat laat het programma nu zien? ........

**d.** Schrijf een regel code die alleen het aantal ingangen van de app print. ........

**e.** (vwo) Schrijf een functie `meeste_ingangen(systeem)` die de `"naam"` teruggeeft van het onderdeel met de meeste ingangen. Test hem met `kantine`. ........

**f.** (vwo) Wat geeft jouw functie als twee onderdelen evenveel ingangen hebben? ........

## Opdracht 5: afwegen of kleiner beter is (vwo)

Een collega zegt: "Haal de app weg, dan is het aanvalsoppervlak van de kantine op internet een stuk kleiner."

**a.** Geef twee redenen waarom dat een goed idee is. ........

**b.** Geef twee redenen waarom dat geen goed idee is. Denk aan gebruikers, geld en gemak. ........

**c.** Leg in twee zinnen uit wanneer een kleiner oppervlak de juiste keuze is en wanneer niet. ........

## Opdracht 6: een eigen systeem bekijken (extra)

Kies iets uit je eigen leven: de ov-chipkaart, de wifi thuis of een spel met een account. Beantwoord de drie vragen van de aanvallersblik. Test niets op het echte systeem: je schrijft het alleen op.

**a.** Schrijf drie zinnen op. ........

**b.** Kan een systeem nul plekken hebben en toch nuttig zijn? Leg uit. ........

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 0, hint 1.** Loop het systeem onderdeel voor onderdeel na. Wat kan er bij de camera misgaan?
- **Opdracht 0, hint 2.** Kijk ook naar wat er tussen twee onderdelen gebeurt.
- **Opdracht 1, hint 1.** Wat zou de eigenaar van de deurbel niet kwijt willen?
- **Opdracht 1, hint 2.** Kies voor rij 2 een ander activum dan in rij 1. Wie wil juist dat hebben?
- **Opdracht 1, hint 3.** Bij b: gaat de zin over iets waardevols, over een persoon, over iets zwaks of over wat er gebeurt?
- **Opdracht 2, hint 1.** Wat wil de kantine niet verliezen? Denk ook aan wat je op een scherm ziet.
- **Opdracht 2, hint 2.** Begin bij de aanvaller. Kies een persoon en bedenk wat die wil.
- **Opdracht 2, hint 3.** Bij c: gaat het om lezen, veranderen of niet meer kunnen gebruiken?
- **Opdracht 3, hint 1.** Tel per onderdeel de teksten tussen de blokhaken.
- **Opdracht 3, hint 2.** Bij c: waar moet de beheerder nu naartoe?
- **Opdracht 4, hint 1.** `totaal` begint op 0. Kijk per ronde hoeveel erbij komt.
- **Opdracht 4, hint 2.** Bij c: welke plek in de lijst heeft de kassa? Tel vanaf 0.
- **Opdracht 4, hint 3.** Bij e: onthoud in de lus het grootste aantal tot nu toe en de naam die erbij hoort.
- **Opdracht 5, hint 1.** Wie gebruikt de app, en wat doet die persoon als de app weg is?
- **Opdracht 6, hint 1.** Gebruik de drie vragen uit het kader, in die volgorde.
- **Opdracht 6, hint 2.** Wat moet het systeem voor de gebruiker doen? Kan dat zonder plek?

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
2. Een drankautomaat neemt elke ronde munt aan. Noem de kwetsbaarheid en de bedreiging.
3. Je ziet een zwakke plek in de app van school. Mag je die zomaar uitproberen? Wat doe je wel?
4. Wat snap je nog niet helemaal?
