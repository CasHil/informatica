# Werkblad O2.2: Waarnemen en meten

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

De meetregels van de les:

- **Start:** de tester legt de taakkaart neer.
- **Stop:** het scherm toont dat het gelukt is.
- **Fout:** een tik op een knop die niet naar het doel leidt. Terug telt niet.

## Opdracht 1: drie regels voor een nieuwe taak (samen met slide 14)

Taak: een nieuwe pas aanvragen. Het criterium is gelukt binnen 90 seconden.

| Regel | Jouw afspraak |
| --- | --- |
| Start | |
| Stop | |
| Fout | |

Check: zou een tweede waarnemer dit ook zo toepassen? Staat er iets wat je ziet, of iets wat je denkt?

## Opdracht 2: het telblad van Mees

Gebruik de meetregels hierboven. Het criterium is gelukt binnen 90 seconden.

| Tijd | Gebeurtenis |
| --- | --- |
| 0:00 | Mees krijgt de taakkaart en leest |
| 0:09 | Mees legt de kaart neer |
| 0:12 | tikt op Menu |
| 0:19 | tikt op Mijn boeken |
| 0:26 | tikt op Terug |
| 0:33 | tikt op Instellingen |
| 0:37 | tikt op Terug |
| 0:41 | tikt op Mijn pas |
| 0:55 | tikt op Nieuwe pas aanvragen |
| 1:10 | zegt: "Ik weet niet of ik moet betalen" |
| 1:24 | tikt op Bevestigen |
| 1:26 | scherm toont: Pas aangevraagd |

| Telblad | Mees |
| --- | --- |
| Start | |
| Stop | |
| Tijd in seconden | |
| Gelukt binnen 90 s | |
| Fouten | |

**b.** De zin "Ik weet niet of ik moet betalen" is een waarneming. Waar zet je hem op het telblad, en waarom telt hij niet als fout?

...............................................................................................

## Opdracht 3: tevredenheid met de SUS-score

Antwoord per stelling van 1 (helemaal oneens) tot 5 (helemaal eens). Rekenregel:

- oneven stelling (1, 3, 5, 7, 9): punten = antwoord min 1
- even stelling (2, 4, 6, 8, 10): punten = 5 min antwoord
- score = totaal van de punten maal 2,5

| # | Stelling | Noor | Daan |
| --- | --- | --- | --- |
| 1 | Ik zou deze app vaak willen gebruiken | 5 | 3 |
| 2 | Ik vond de app onnodig ingewikkeld | 1 | 3 |
| 3 | Ik vond de app makkelijk te gebruiken | 4 | 2 |
| 4 | Ik had hulp nodig om de app te gebruiken | 2 | 4 |
| 5 | De onderdelen passen goed bij elkaar | 5 | 3 |
| 6 | Ik vond de app inconsequent | 2 | 4 |
| 7 | De meeste mensen leren dit snel | 4 | 2 |
| 8 | Ik vond de app lastig in gebruik | 2 | 4 |
| 9 | Ik voelde me zelfverzekerd bij het gebruik | 4 | 2 |
| 10 | Ik moest veel leren voordat ik kon beginnen | 1 | 4 |

**a.** Reken de punten per stelling uit en tel op. Vul in.

| | Noor | Daan |
| --- | --- | --- |
| Totaal van de punten | | |
| Score (maal 2,5) | | |

**b.** Het gemiddelde van de twee scores is ............ .

**c.** Daan geeft veel lager dan Noor. Wat doe je met die uitkomst: alleen het gemiddelde melden, of eerst iets anders doen? Leg uit.

...............................................................................................

## Opdracht 4: tijden en een uitschieter (vwo in de les, havo huiswerk)

Vijf testers deden de taak. Tijden in seconden: 62, 70, 75, 80, 240. Het criterium was: gelukt bij 4 van de 5 testers binnen 120 seconden.

**a.** Het gemiddelde is ............ seconden. De mediaan (de middelste, als je ze op volgorde zet) is ............ seconden.

**b.** Wordt het criterium gehaald? Hoeveel testers deden het binnen 120 seconden?

...............................................................................................

**c.** Wat zou jij rapporteren, en wat zoek je bij de tester met 240 seconden op?

...............................................................................................

## Opdracht 5: Python (vwo huiswerk, havo extra)

Schrijf een functie `sus(antwoorden)` die een lijst van tien antwoorden krijgt en de score teruggeeft.

```python
def sus(antwoorden):
    totaal = 0
    for plek in range(len(antwoorden)):
        # plek 0 is stelling 1 (oneven): antwoord min 1
        # plek 1 is stelling 2 (even): 5 min antwoord
        pass
    return totaal * 2.5
```

**a.** Maak de functie af. Let op: de index begint bij 0, dus stelling 1 hoort bij plek 0.

**b.** Test met `sus([4, 2, 5, 1, 4, 3, 3, 3, 4, 2])`. Wat komt eruit? (Zie slide 10.)

**c.** Schrijf een tweede functie `gemiddelde_sus(lijst_met_testers)` die het gemiddelde van de scores van meerdere testers geeft. Tip: `sum(scores)` telt de getallen in een lijst op.
