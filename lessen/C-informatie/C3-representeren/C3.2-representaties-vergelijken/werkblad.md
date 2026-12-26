# Werkblad C3.2: De beste vorm voor je gegevens kiezen

Naam: ............................................  Klas: ..............

**Dit leer je.** Je leert kiezen welke vorm bij je gegevens past, en uitleggen waarom.

## Opdracht 1: twee keer dezelfde sleutel (havo)

```python
punten = {}
punten["Daan"] = 5.0
punten["Yara"] = 8.5
punten["Daan"] = 6.5
print(len(punten))
```

**a.** Wat print dit programma?

................................................................................

**b.** Wat staat er aan het eind in `punten`?

................................................................................

**c.** Wat is er met de 5.0 van Daan gebeurd?

................................................................................

> **Drie vragen om een vorm te kiezen.**
>
> 1. Heeft elk ding meer gegevens? Kies een lijst van dictionaries: elk ding krijgt een eigen kaart. Een dictionary van naam naar cijfer bewaart per naam één waarde.
> 2. Zoek je op een sleutel? Een dictionary pakt direct het goede laatje. Een lus loopt alle kaarten langs.
> 3. Kunnen twee dingen dezelfde sleutel hebben? In een lijst van dictionaries is dat geen probleem. In een dictionary overschrijft de laatste de eerste.
>
> Heeft elk ding maar één gegeven en telt de volgorde? Dan is een gewone lijst genoeg.

## Opdracht 2: welke vorm past?

Kies bij elke situatie een vorm: lijst, dictionary of lijst van dictionaries. Schrijf bij de reden het nummer van een van de drie vragen, met een paar woorden erbij. Of schrijf: "de volgorde telt".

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

................................................................................

**c.** Een school heeft 1 200 leerlingen. De docenten zoeken op een dag 2 000 keer een leerling op, steeds de laatste in de lijst. Hoeveel kaarten bekijkt de lus die dag?

................................................................................

**d.** Je zoekt met een lus op naam. De lus stopt bij de eerste leerling met die naam. Wat gebeurt er met een tweede leerling die zo heet?

................................................................................

## Opdracht 4: kies en leg uit

Kies bij elke situatie een vorm. Schrijf bij de reden het nummer van een van de drie vragen, met een paar woorden erbij. Of schrijf: "de volgorde telt".

| situatie | vorm | reden |
| --- | --- | --- |
| a. Een quiz met vragen in een vaste volgorde. Elke vraag heeft een tekst, een antwoord en punten. | | |
| b. Een woordenboek Nederlands-Engels. Je zoekt de vertaling van een woord. | | |
| c. Een lijst met highscores. Elke speler heeft een eigen spelernaam en één hoogste score. | | |
| d. Een rooster. Elke les heeft een vak, een lokaal, een docent en een tijd. | | |

**e.** Het woord "bank" kan een zitbank zijn of een bank voor geld. Wat betekent dat voor je keuze bij b?

................................................................................

## Opdracht 5: één gegeven op vijftien kaarten (vwo)

Een school bewaart de leerlingen als lijst van dictionaries. Elke kaart heeft `"naam"`, `"klas"` en `"mentor"`. In klas 4B zitten 15 leerlingen, en ze hebben allemaal dezelfde mentor.

**a.** De mentor van 4B wordt iemand anders. In hoeveel kaarten moet je dat aanpassen?

................................................................................

**b.** Bedenk een opzet met twee structuren, zodat je de mentor op één plek aanpast. Schrijf de kaart van een leerling en de tweede structuur op.

................................................................................

................................................................................

**c.** Hoeveel keer moet je opzoeken om de mentor van Sam te vinden? Geef het antwoord voor je nieuwe opzet en voor de oude.

................................................................................

**d.** Een lus langs een miljoen kaarten duurt ongeveer 50 milliseconden. Een programma zoekt 2 000 keer in die lijst, elke keer met de lus. Hoe lang is de computer daarmee bezig? Eén keer opzoeken in een dictionary duurt minder dan 1 microseconde (een miljoenste seconde). Hoelang duurt het dan hoogstens met een dictionary?

................................................................................

## Opdracht 6: ontwerp een app (extra)

**a.** Bedenk een app die drie soorten dingen bijhoudt, bijvoorbeeld spelers, wedstrijden en teams. Vul de tabel in.

| ding | vorm | reden | sleutel |
| --- | --- | --- | --- |
| | | | |
| | | | |
| | | | |

**b.** Is er een vraag in jouw app waarvoor je gekozen vorm traag is? Bedenk hoe je die vraag toch snel maakt. Wat kost dat?

................................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Schrijf na elke regel op welke laatjes er in `punten` zitten.
- **Opdracht 1, hint 2.** Na de eerste twee toewijzingen zijn er twee laatjes: Daan en Yara. Welk laatje gebruikt de derde?
- **Opdracht 2, hint 1.** Stel bij elke situatie de drie vragen uit het kader.
- **Opdracht 2, hint 2.** Bij a: wat gebeurt er in een dictionary als een liedje twee keer in je lijst staat?
- **Opdracht 3, hint 1.** Je zoekt de laatste. Welke kaarten bekijkt de lus voordat hij die heeft?
- **Opdracht 3, hint 2.** Bij c: hoeveel kaarten kost één keer zoeken? Doe dat daarna voor alle keren.
- **Opdracht 4, hint 1.** Tel eerst hoeveel gegevens elk ding heeft.
- **Opdracht 4, hint 2.** Bij e: probeer `woorden["bank"]` twee keer een andere waarde te geven.
- **Opdracht 5, hint 1.** Bij b: wat hebben al die kaarten hetzelfde? Hoe vaak wil je dat opschrijven?
- **Opdracht 5, hint 2.** Welke vorm uit deze les vindt iets meteen? Wat neem je als sleutel?
- **Opdracht 6, hint 1.** Bij b: kun je bij elke vraag meteen met een sleutel zoeken?
