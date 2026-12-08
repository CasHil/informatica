# Werkblad C3.2: Representaties vergelijken

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Dit heb je nodig

- In een dictionary komt elke **sleutel** maar één keer voor. Zet je dezelfde sleutel nog eens neer, dan wordt de oude waarde overschreven.
- Een **lus** over een lijst van dictionaries bekijkt elke kaart, tot en met de laatste. Een **dictionary** pakt direct het laatje met de sleutel: één.
- **Drie vragen** om een vorm te kiezen:

| de vraag | lijst van dictionaries | dictionary |
| --- | --- | --- |
| Meerdere gegevens per ding? | zoveel je wilt | één waarde per sleutel |
| Zoeken op een sleutel? | lus langs alle kaarten | direct |
| Twee dingen met dezelfde sleutel? | geen probleem | de laatste wint |

## Opdracht 1: wat staat erin? (havo, huiswerk)

```python
punten = {}
punten["Daan"] = 5.0
punten["Yara"] = 8.5
punten["Daan"] = 6.5
print(len(punten))
```

**a.** (traceren) Wat print dit programma?

**b.** (traceren) Schrijf op wat er in `punten` staat na de laatste regel van de toekenningen.

**c.** (uitleggen) Wat is er met de 5.0 van Daan gebeurd?

## Opdracht 2: samen, welke vorm?

Kies bij elke situatie een vorm: lijst, dictionary of lijst van dictionaries. Schrijf een reden op met een van de drie vragen (uitleggen).

| situatie | vorm | reden |
| --- | --- | --- |
| a. Een afspeellijst. De volgorde telt. | | |
| b. Een telefoonboek. Zoek het nummer bij een naam. | | |
| c. Een cijferlijst met naam, klas en cijfer. | | |

## Opdracht 3: kaarten tellen (havo en vwo)

Je zoekt de laatste leerling en de lus loopt langs alle kaarten (traceren: a en b; uitleggen: c en d).

**a.**

| aantal leerlingen | kaarten die de lus bekijkt | laatjes die de dictionary opent |
| --- | --- | --- |
| 8 | | |
| 500 | | |
| 1 000 | | |

**b.** De lijst wordt twee keer zo lang. Hoeveel kaarten komen er voor de lus bij als je 1 000 leerlingen had? En voor de dictionary?

**c.** (vwo: huiswerk) Een school heeft 1 200 leerlingen. Elke dag zoeken de docenten 2 000 keer een leerling op nummer, steeds de laatste in de lijst. Hoeveel kaarten bekijkt de lus dan op één dag? Reken uit.

**d.** (huiswerk) Bij een lus op naam vindt de lus de eerste leerling met die naam. Wat gebeurt er met een tweede leerling die dezelfde naam heeft?

## Opdracht 4: kies en onderbouw (havo)

Kies een vorm en schrijf een reden. Gebruik de drie vragen (uitleggen).

| situatie | vorm | reden |
| --- | --- | --- |
| a. Een quiz met vragen in een vaste volgorde. Elke vraag heeft tekst, antwoord en punten. Alle vragen worden langsgegaan. | | |
| b. Een woordenboek Nederlands naar Engels. Je zoekt de vertaling van een woord. | | |
| c. Een highscorelijst. Elke speler heeft een eigen spelernaam en één hoogste score. | | |
| d. (huiswerk) Een rooster. Elke les heeft vak, lokaal, docent en tijd. | | |

Bij b: het woord "bank" kan een zitbank of een geldbank zijn. Wat betekent dat voor je keuze?

## Opdracht 5: een gegeven dat op veel plekken staat (vwo)

Een school bewaart de leerlingen als lijst van dictionaries. Elke kaart heeft `"naam"`, `"klas"` en `"mentor"`. In klas 4B zitten 15 leerlingen, en ze hebben allemaal dezelfde mentor.

**a.** (uitleggen) De mentor van 4B wisselt. In hoeveel kaarten moet je dat aanpassen?

**b.** (schrijven) Bedenk een opzet met twee structuren waarbij je de mentor op één plek aanpast. Schrijf op hoe de kaart van een leerling en de tweede structuur eruitzien.

**c.** (uitleggen) Wat kost je opzet bij het opzoeken: hoeveel opzoekingen heb je nodig om de mentor van Sam te vinden, bij je opzet en bij de oorspronkelijke vorm?

**d.** (huiswerk, uitleggen) Een lus langs een miljoen kaarten kost ongeveer 50 milliseconden. Een docent zoekt 2 000 leerlingen op. Hoe lang is hij dan bezig als hij elke keer de lus gebruikt? En met een dictionary?

## Opdracht 6: een eigen app (extra)

(schrijven) Bedenk een app met drie dingen om bij te houden (bijvoorbeeld spelers, wedstrijden en teams). Kies per ding een vorm, geef een reden met de drie vragen, en zeg welke sleutel je gebruikt.
