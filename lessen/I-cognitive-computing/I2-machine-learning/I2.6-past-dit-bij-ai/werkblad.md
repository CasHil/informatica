# Werkblad I2.6: Past dit probleem bij AI?

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

De drie vragen waarmee je beoordeelt of AI past:

1. Kun je de regel opschrijven?
2. Zijn er veel goede voorbeelden?
3. Wat kost een verkeerde uitkomst, en wie wordt erdoor geraakt?

## Opdracht 1: regels, een model of een mens?

Beantwoord bij elke casus de drie vragen en kies: **A** regels, **B** een model dat uit voorbeelden leert, of **C** een mens beslist (eventueel met hulp van een model). Schrijf een reden van één zin.

**a.** (samen) Een bibliotheek wil boeken op genre sorteren aan de hand van de samenvatting.

| vraag | antwoord |
| --- | --- |
| 1 Regel op te schrijven? | |
| 2 Veel goede voorbeelden? | |
| 3 Wat kost een verkeerde uitkomst? | |
| Keuze (A, B of C) en reden | |

**b.** (alleen) Een sportclub wil elke maand het lidmaatschapsgeld berekenen uit de leeftijd van het lid en het aantal trainingen.

| vraag | antwoord |
| --- | --- |
| 1 Regel op te schrijven? | |
| 2 Veel goede voorbeelden? | |
| 3 Wat kost een verkeerde uitkomst? | |
| Keuze (A, B of C) en reden | |

**c.** Een gemeente wil met een model bepalen bij welke aanvragen voor een uitkering extra gecontroleerd wordt of er is gefraudeerd. Het model leert van aanvragen die vroeger zijn gecontroleerd.

1. Beantwoord de drie vragen.
2. Welke keuze maak je (A, B of C)? Wat mag het model wel doen, en wat mag het niet?
3. Wat is het risico van "leren van aanvragen die vroeger zijn gecontroleerd"? Gebruik het woord "vroeger".

## Opdracht 2: wat leert het model? (havo en vwo)

Dit zijn 24 besluiten uit het verleden over wie meedoet aan een talentprogramma. De gegevens zijn verzonnen. Een cijfer van 7 of hoger noemen we hoog.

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

**a.** Tel hoeveel leerlingen er per wijk zijn toegelaten.

| groep | toegelaten | totaal |
| --- | --- | --- |
| wijk A | | |
| wijk B | | |

**b.** Tel hetzelfde per cijfer.

| groep | toegelaten | totaal |
| --- | --- | --- |
| cijfer 7 of hoger | | |
| cijfer lager dan 7 | | |

**c.** Tel hetzelfde per club.

| groep | toegelaten | totaal |
| --- | --- | --- |
| club ja | | |
| club nee | | |

**d.** Een model leert van deze besluiten. Welke kolom bepaalt vooral of iemand wordt toegelaten? Welke twee kolommen geven vrijwel hetzelfde beeld?

**e.** Een leerling uit wijk B heeft een 9 en zit niet in een club. Een leerling uit wijk A heeft een 5 en zit in een club. Wie heeft volgens de besluiten van vroeger de grootste kans om te worden toegelaten? Is dat eerlijk? Leg uit in twee zinnen.

**f.** (vwo) Je haalt de kolom "wijk" weg en traint op de andere kolommen. Waarom verandert het beeld nauwelijks? Gebruik het woord "club".

## Opdracht 3: de kans uitrekenen met Python (huiswerk, vwo; havo extra)

Dit programma zet de 24 besluiten in een lijst van dictionaries en telt hoeveel leerlingen met een bepaalde waarde zijn toegelaten. Typ de code over (de lijst kun je inkorten tot de eerste zes rijen om te testen) en voer hem uit.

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

**a.** Voorspel eerst wat `kans(besluiten, "wijk", "B")` geeft. Controleer.

**b.** Laat het programma ook de kans voor `"club", "ja"` en `"club", "nee"` printen. Wat valt je op?

**c.** Schrijf een tweede functie `percentage(besluiten, kolom, waarde)` die het aantal toegelaten deelt door het totaal en afrondt op hele procenten. Gebruik `round(...)`.

**d.** Hoe zou je het programma aanpassen om de kans te geven voor de combinatie "wijk B en cijfer hoger dan 6"? Schrijf op wat je verandert; typ het als je tijd hebt.

## Opdracht 4: grenzen van AI (huiswerk)

Zet achter elke stelling of hij **klopt**, **niet klopt** of **half klopt**, en leg het uit in één zin.

1. "Een computer beslist neutraal, dus eerlijk."
2. "Als een model 95% van de gevallen goed heeft, is het goed genoeg."
3. "Een mens die naar de uitkomst kijkt, lost alle problemen op."
4. "Voor een probleem met een bekende formule gebruik je liever een model."

## Opdracht 5: risicoklassen (huiswerk, havo in de les als er tijd is)

Zet elk systeem in een klasse: **onaanvaardbaar**, **hoog risico**, **beperkt risico** of **minimaal risico**. Schrijf een reden. Bij twijfel mag je twee klassen noemen.

1. Een spamfilter.
2. Een chatbot van een webwinkel.
3. Een model dat sollicitanten rangschikt.
4. Een systeem dat alle inwoners van een stad een sociale score geeft op basis van hun gedrag.

## Opdracht 6: een eigen probleem (extra)

Bedenk een probleem waar je een model voor zou willen gebruiken, bijvoorbeeld voor de eindopdracht van dit thema (I3.2).

1. Beantwoord de drie vragen.
2. Welke gegevens heb je nodig? Hoe kom je eraan?
3. Welke groep zou het model benadelen? Wat kun je daaraan doen?
