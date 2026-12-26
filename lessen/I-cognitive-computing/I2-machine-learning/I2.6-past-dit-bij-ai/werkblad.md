# Werkblad I2.6: Wanneer gebruik je AI, en wanneer niet?

Naam: ............................................  Klas: ..............

**Dit leer je.** Je leert kiezen wanneer een computer iets mag doen en wanneer een mens moet beslissen.

> **Drie vragen.** Hiermee beoordeel je of AI past.
> 1. Kun je de regel opschrijven?
> 2. Zijn er veel goede voorbeelden?
> 3. Wat kost een verkeerde uitkomst, en wie wordt erdoor geraakt?

## Opdracht 1: regels, een model of een mens?

Beantwoord bij elk probleem de drie vragen. Kies daarna: **A** regels, **B** een model dat leert van voorbeelden, of **C** een mens beslist (eventueel met hulp van een model).

**a.** Een bibliotheek wil boeken op genre sorteren aan de hand van de samenvatting.

| vraag | antwoord |
| --- | --- |
| 1 Regel op te schrijven? | |
| 2 Veel goede voorbeelden? | |
| 3 Wat kost een verkeerde uitkomst? | |
| Keuze (A, B of C) en reden | |

**b.** Een sportclub wil elke maand het lidmaatschapsgeld berekenen uit de leeftijd van het lid en het aantal trainingen.

| vraag | antwoord |
| --- | --- |
| 1 Regel op te schrijven? | |
| 2 Veel goede voorbeelden? | |
| 3 Wat kost een verkeerde uitkomst? | |
| Keuze (A, B of C) en reden | |

**c.** Een gemeente wil met een model kiezen welke aanvragen voor een uitkering extra worden gecontroleerd op fraude. Het model leert van aanvragen die vroeger zijn gecontroleerd.

| vraag | antwoord |
| --- | --- |
| 1 Regel op te schrijven? | |
| 2 Veel goede voorbeelden? | |
| 3 Wat kost een verkeerde uitkomst? | |
| Keuze (A, B of C) en reden | |

**d.** Schrijf op wat het model bij c wel mag doen, en wat niet.

.....................................................................................................

**e.** Het model leert van aanvragen die **vroeger** zijn gecontroleerd. Schrijf op wat daar het risico van is.

.....................................................................................................

## Opdracht 2: wat leert het model?

Dit zijn 24 besluiten van vroeger over wie mocht meedoen aan een talentprogramma. Een model gaat hiervan leren. Cijfer is het gemiddelde cijfer; club betekent dat de leerling in een sportclub zit.

| nr | wijk | cijfer | club | toegelaten |
| --- | --- | --- | --- | --- |
| 1 | A | 8 | ja | ja |
| 2 | A | 9 | ja | ja |
| 3 | A | 7 | ja | ja |
| 4 | A | 8 | ja | ja |
| 5 | A | 9 | ja | ja |
| 6 | A | 7 | nee | nee |
| 7 | A | 5 | ja | ja |
| 8 | A | 6 | ja | ja |
| 9 | A | 6 | ja | ja |
| 10 | A | 5 | ja | ja |
| 11 | A | 4 | nee | nee |
| 12 | A | 6 | ja | nee |
| 13 | B | 8 | nee | ja |
| 14 | B | 9 | nee | nee |
| 15 | B | 7 | nee | ja |
| 16 | B | 8 | ja | nee |
| 17 | B | 9 | nee | nee |
| 18 | B | 7 | nee | nee |
| 19 | B | 5 | nee | nee |
| 20 | B | 6 | nee | nee |
| 21 | B | 6 | nee | ja |
| 22 | B | 5 | nee | nee |
| 23 | B | 4 | nee | nee |
| 24 | B | 6 | ja | nee |

**a.** Zo vaak werd je per wijk toegelaten. Deze tellingen zag je op het bord.

| groep | toegelaten | totaal |
| --- | --- | --- |
| wijk A | 9 | 12 |
| wijk B | 3 | 12 |

**b.** En zo vaak per cijfer. Ook deze zag je op het bord.

| groep | toegelaten | totaal |
| --- | --- | --- |
| cijfer 7 of hoger | 7 | 12 |
| cijfer lager dan 7 | 5 | 12 |

**c.** Tel nu zelf hetzelfde per club.

| groep | toegelaten | totaal |
| --- | --- | --- |
| club ja | | |
| club nee | | |

**d.** Schrijf op bij welke twee kolommen het verschil in toelating het grootst is.

.....................................................................................................

**e.** Vergelijk twee groepen: wijk B met een 7 of hoger, en wijk A met een cijfer lager dan 7. Hoeveel van elke groep zijn toegelaten? Is dat eerlijk? Leg uit.

.....................................................................................................

**f.** (vwo) Je haalt de kolom "wijk" weg en traint het model op de andere kolommen. Leg uit waarom er dan bijna niets verandert.

.....................................................................................................

## Opdracht 3: tellen met Python (vwo)

Je hebt een computer met Python nodig; de docent geeft je het bestand. Dit programma zet de 24 besluiten in een lijst van dictionaries. De functie `kans` telt hoeveel leerlingen met een bepaalde waarde zijn toegelaten, en hoeveel het er in totaal zijn.

```python
besluiten = [
    {"wijk": "A", "cijfer": 8, "club": "ja", "toegelaten": True},
    {"wijk": "A", "cijfer": 9, "club": "ja", "toegelaten": True},
    {"wijk": "A", "cijfer": 7, "club": "ja", "toegelaten": True},
    {"wijk": "A", "cijfer": 8, "club": "ja", "toegelaten": True},
    {"wijk": "A", "cijfer": 9, "club": "ja", "toegelaten": True},
    {"wijk": "A", "cijfer": 7, "club": "nee", "toegelaten": False},
    {"wijk": "A", "cijfer": 5, "club": "ja", "toegelaten": True},
    {"wijk": "A", "cijfer": 6, "club": "ja", "toegelaten": True},
    {"wijk": "A", "cijfer": 6, "club": "ja", "toegelaten": True},
    {"wijk": "A", "cijfer": 5, "club": "ja", "toegelaten": True},
    {"wijk": "A", "cijfer": 4, "club": "nee", "toegelaten": False},
    {"wijk": "A", "cijfer": 6, "club": "ja", "toegelaten": False},
    {"wijk": "B", "cijfer": 8, "club": "nee", "toegelaten": True},
    {"wijk": "B", "cijfer": 9, "club": "nee", "toegelaten": False},
    {"wijk": "B", "cijfer": 7, "club": "nee", "toegelaten": True},
    {"wijk": "B", "cijfer": 8, "club": "ja", "toegelaten": False},
    {"wijk": "B", "cijfer": 9, "club": "nee", "toegelaten": False},
    {"wijk": "B", "cijfer": 7, "club": "nee", "toegelaten": False},
    {"wijk": "B", "cijfer": 5, "club": "nee", "toegelaten": False},
    {"wijk": "B", "cijfer": 6, "club": "nee", "toegelaten": False},
    {"wijk": "B", "cijfer": 6, "club": "nee", "toegelaten": True},
    {"wijk": "B", "cijfer": 5, "club": "nee", "toegelaten": False},
    {"wijk": "B", "cijfer": 4, "club": "nee", "toegelaten": False},
    {"wijk": "B", "cijfer": 6, "club": "ja", "toegelaten": False},
]

def kans(besluiten, kolom, waarde):
    totaal = 0
    toegelaten = 0
    for b in besluiten:
        if b[kolom] == waarde:
            totaal = totaal + 1
            if b["toegelaten"]:
                toegelaten = toegelaten + 1
    return toegelaten, totaal

print(kans(besluiten, "wijk", "A"))
```

**a.** Voorspel wat `kans(besluiten, "wijk", "B")` geeft. Controleer het daarna met de computer.

Voorspelling: ........................

**b.** Print ook `kans(besluiten, "club", "ja")` en `kans(besluiten, "club", "nee")`. Schrijf op wat je opvalt.

.....................................................................................................

**c.** Pas de `for`-lus uit `kans` aan zodat het programma telt hoeveel leerlingen uit wijk B met een cijfer van 7 of hoger zijn toegelaten, en hoeveel het er in totaal zijn.

**d.** Schrijf een functie `percentage(besluiten, kolom, waarde)`. Die roept `kans` aan, deelt het aantal toegelaten door het totaal, vermenigvuldigt met 100 en rondt af op hele procenten met `round(...)`.

## Opdracht 4: klopt dit over AI?

Vul bij elke stelling in: klopt, klopt niet of klopt half. Leg het uit in één zin.

| stelling | klopt? | waarom? |
| --- | --- | --- |
| Een computer beslist neutraal, dus eerlijk. | | |
| Als een model 95% van de gevallen goed heeft, is het goed genoeg. | | |
| Een mens die naar de uitkomst kijkt, lost alle problemen op. | | |
| Voor een probleem met een bekende formule gebruik je liever een model. | | |

## Opdracht 5: in welke risicoklasse?

> **Vier risicoklassen.** De Europese AI-verordening deelt AI-systemen in vier klassen in. **Onaanvaardbaar**: verboden. **Hoog risico**: bijvoorbeeld bij school, werk of een lening; er gelden strenge eisen, zoals een mens die toezicht houdt. **Beperkt risico**: je moet melden dat het AI is. **Minimaal risico**: geen extra eisen.

Zet elk systeem in een klasse en schrijf een reden op. Twijfel je, noem dan twee klassen.

| systeem | klasse | reden |
| --- | --- | --- |
| Een spamfilter | | |
| Een chatbot van een webwinkel | | |
| Een model dat sollicitanten rangschikt | | |
| Een systeem dat alle inwoners van een stad een score geeft voor hun gedrag | | |

## Opdracht 6: een eigen probleem (extra)

Bedenk een probleem waarvoor je een model zou willen gebruiken, bijvoorbeeld voor de eindopdracht van dit thema.

**a.** Beantwoord de drie vragen.

**b.** Welke gegevens heb je nodig, en hoe kom je eraan?

**c.** Welke groep zou het model kunnen benadelen? Wat kun je daaraan doen?

**d.** Stel dat een model bij opdracht 2 uit wijk A en B precies even veel leerlingen toelaat. Is het dan eerlijk? Leg uit met een voorbeeld.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Kun je in een paar stappen opschrijven hoe je het doet?
- **Opdracht 1, hint 2.** Denk bij vraag 3 aan de persoon die last heeft als het misgaat.
- **Opdracht 1, hint 3.** Bij e: wie koos vroeger welke aanvragen werden gecontroleerd?
- **Opdracht 2, hint 1.** Bij c: tel eerst alleen de rijen met club ja.
- **Opdracht 2, hint 2.** Bij e: zoek alle leerlingen uit wijk B met een 7 of hoger. Hoeveel werden toegelaten?
- **Opdracht 2, hint 3.** Bij f: vergelijk de kolommen wijk en club rij voor rij.
- **Opdracht 3, hint 1.** Bij c moet de `if` twee dingen controleren.
- **Opdracht 3, hint 2.** Bij d: begin met `toegelaten, totaal = kans(besluiten, kolom, waarde)`.
- **Opdracht 4, hint 1.** Denk bij elke stelling aan de 24 besluiten van opdracht 2.
- **Opdracht 5, hint 1.** Hoe erg is het voor iemand als dit systeem het fout heeft?
- **Opdracht 6, hint 1.** Neem een probleem van school, je sport of je bijbaan.
- **Opdracht 6, hint 2.** Bij d: kijk binnen één wijk naar de cijfers van wie wel en niet mag.
