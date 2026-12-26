# Werkblad C3.2: De beste vorm voor je gegevens kiezen

Naam: ............................................  Klas: ..............

## Opdracht 1: twee keer dezelfde sleutel (havo)

```python
punten = {}
punten["Daan"] = 5.0
punten["Yara"] = 8.5
punten["Daan"] = 6.5
print(len(punten))
```

**a.** Wat print dit programma?

**b.** Wat staat er aan het eind in `punten`?

**c.** Wat is er met de 5.0 van Daan gebeurd?

> **Drie vragen om een vorm te kiezen.**
>
> 1. Heeft elk ding meer gegevens? Een lijst van dictionaries kan er zoveel bewaren als je wilt. Een dictionary heeft één waarde per sleutel.
> 2. Zoek je op een sleutel? Een dictionary pakt direct het goede laatje. Een lus loopt alle kaarten langs.
> 3. Kunnen twee dingen dezelfde sleutel hebben? In een lijst van dictionaries is dat geen probleem. In een dictionary overschrijft de laatste de eerste.

## Opdracht 2: welke vorm past?

Kies bij elke situatie een vorm: lijst, dictionary of lijst van dictionaries. Schrijf als reden een van de drie vragen op.

| situatie | vorm | reden |
| --- | --- | --- |
| a. Een afspeellijst. De volgorde telt. | | |
| b. Een telefoonboek. Je zoekt het nummer bij een naam. | | |
| c. Een cijferlijst met naam, klas en cijfer. | | |

## Opdracht 3: kaarten tellen

Je zoekt de laatste leerling. De lus loopt langs alle kaarten, de dictionary opent het laatje met de sleutel.

**a.** Vul de tabel in.

| aantal leerlingen | kaarten die de lus bekijkt | laatjes die de dictionary opent |
| --- | --- | --- |
| 8 | | |
| 500 | | |
| 1 000 | | |

**b.** De lijst van 1 000 leerlingen wordt twee keer zo lang. Hoeveel kaarten komen erbij voor de lus? En hoeveel laatjes voor de dictionary?

**c.** Een school heeft 1 200 leerlingen. De docenten zoeken op een dag 2 000 keer een leerling op, steeds de laatste in de lijst. Hoeveel kaarten bekijkt de lus die dag?

**d.** Je zoekt met een lus op naam. De lus stopt bij de eerste leerling met die naam. Wat gebeurt er met een tweede leerling die zo heet?

## Opdracht 4: kies en leg uit

Kies bij elke situatie een vorm. Schrijf als reden een van de drie vragen op.

| situatie | vorm | reden |
| --- | --- | --- |
| a. Een quiz met vragen in een vaste volgorde. Elke vraag heeft een tekst, een antwoord en punten. | | |
| b. Een woordenboek Nederlands-Engels. Je zoekt de vertaling van een woord. | | |
| c. Een lijst met highscores. Elke speler heeft een eigen spelernaam en één hoogste score. | | |
| d. Een rooster. Elke les heeft een vak, een lokaal, een docent en een tijd. | | |

**e.** Het woord "bank" kan een zitbank zijn of een bank voor geld. Wat betekent dat voor je keuze bij b?

## Opdracht 5: één gegeven op vijftien kaarten (vwo)

Een school bewaart de leerlingen als lijst van dictionaries. Elke kaart heeft `"naam"`, `"klas"` en `"mentor"`. In klas 4B zitten 15 leerlingen, en ze hebben allemaal dezelfde mentor.

**a.** De mentor van 4B wordt iemand anders. In hoeveel kaarten moet je dat aanpassen?

**b.** Bedenk een opzet met twee structuren, zodat je de mentor op één plek aanpast. Schrijf de kaart van een leerling en de tweede structuur op.

**c.** Hoeveel keer moet je opzoeken om de mentor van Sam te vinden? Geef het antwoord voor je nieuwe opzet en voor de oude.

**d.** Een lus langs een miljoen kaarten duurt ongeveer 50 milliseconden. Een docent zoekt 2 000 leerlingen op, elke keer met de lus. Hoe lang is de computer daarmee bezig? Eén keer opzoeken in een dictionary duurt minder dan 1 microseconde (een miljoenste seconde). Hoelang duurt het dan hoogstens met een dictionary?

## Opdracht 6: ontwerp een app (extra)

Bedenk een app die drie soorten dingen bijhoudt, bijvoorbeeld spelers, wedstrijden en teams. Vul de tabel in.

| ding | vorm | reden | sleutel |
| --- | --- | --- | --- |
| | | | |
| | | | |
| | | | |
