# Werkblad O2.2: Een gebruikerstest afnemen: waarnemen en meten

Naam: ............................................  Klas: ..............

**Dit leer je.** Je kijkt hoe iemand een app gebruikt en maakt daar getallen van.

## Opdracht 1: schrijf drie meetregels

Taak: zoek een bepaald boek in de kast van de mediatheek. De titel staat op een briefje. Schrijf voor elke regel een afspraak op die een tweede waarnemer precies zo kan toepassen.

| Regel | Jouw afspraak |
| --- | --- |
| Start: wanneer start de klok? | |
| Stop: wanneer stopt de klok? | |
| Fout: wat telt als fout? | |

Controleer: gaat elke afspraak over iets wat je ziet, en niet over wat je denkt?

> **De meetregels bij opdracht 2.** Start: de tester legt de taakkaart neer. Stop: het scherm toont dat het gelukt is. Fout: een tik op een knop die niet naar het doel leidt; Terug telt niet.

## Opdracht 2: vul het telblad van Mees in

Mees vraagt een nieuwe pas aan. De taak staat op een kaartje, de taakkaart. De taak is gelukt als hij het binnen 90 seconden doet.

| Tijd | Wat er gebeurt |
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

**a.** Vul het telblad in.

| Telblad | Mees |
| --- | --- |
| Start | |
| Stop | |
| Tijd in seconden | |
| Gelukt binnen 90 seconden? | |
| Fouten | |

**b.** Om 1:10 zegt Mees: "Ik weet niet of ik moet betalen." Schrijf op of dat als fout telt, en waarom.

...............................................................................................

## Opdracht 3: reken de SUS-score uit

Noor en Daan beantwoordden de SUS-vragenlijst (System Usability Scale): tien stellingen, van 1 (helemaal oneens) tot 5 (helemaal eens).

> **Zo reken je de SUS-score uit.** Oneven stelling (1, 3, 5, 7, 9): punten = antwoord min 1. Even stelling (2, 4, 6, 8, 10): punten = 5 min antwoord. Score = alle punten bij elkaar, maal 2,5.

| # | Stelling | Noor | punten Noor | Daan | punten Daan |
| --- | --- | --- | --- | --- | --- |
| 1 | Ik zou deze app vaak willen gebruiken | 5 | | 3 | |
| 2 | Ik vond de app onnodig ingewikkeld | 1 | | 3 | |
| 3 | Ik vond de app makkelijk te gebruiken | 4 | | 2 | |
| 4 | Ik had hulp nodig om de app te gebruiken | 2 | | 4 | |
| 5 | De onderdelen passen goed bij elkaar | 5 | | 3 | |
| 6 | Ik vond de app tegenstrijdig | 2 | | 4 | |
| 7 | De meeste mensen leren dit snel | 4 | | 2 | |
| 8 | Ik vond de app lastig in gebruik | 2 | | 4 | |
| 9 | Ik voelde me zelfverzekerd bij het gebruik | 4 | | 2 | |
| 10 | Ik moest veel leren voordat ik kon beginnen | 1 | | 4 | |

**a.** Vul de punten per stelling in.

**b.** Vul het totaal en de score in.

| | Noor | Daan |
| --- | --- | --- |
| Totaal van de punten | | |
| Score (maal 2,5) | | |

**c.** Wat is het gemiddelde van de twee scores? ........

**d.** Daans score is veel lager dan die van Noor. Schrijf op of het gemiddelde dan genoeg is voor je verslag, en waarom.

...............................................................................................

## Opdracht 4: tijden met een uitschieter

Vijf testers deden een taak. Hun tijden in seconden: 62, 70, 75, 80 en 240. De taak is gelukt als 4 van de 5 testers het binnen 120 seconden doen.

**a.** Wat is de gemiddelde tijd? ........ seconden

**b.** Wat is de mediaan? Dat is de middelste tijd als je ze op volgorde zet. ........ seconden

**c.** Hoeveel testers deden het binnen 120 seconden? Is de taak dus gelukt?

...............................................................................................

**d.** Schrijf op welke getallen je in je verslag zet, en waarom het gemiddelde alleen niet genoeg is.

...............................................................................................

**e.** Wat kijk je na in je aantekeningen over de tester met 240 seconden?

...............................................................................................

## Opdracht 5: de SUS-score in Python (vwo)

Maak deze functie af. Ze krijgt een lijst met tien antwoorden en geeft de SUS-score terug.

```python
def sus(antwoorden):
    totaal = 0
    for plek in range(len(antwoorden)):
        pass
    return totaal * 2.5
```

**a.** Voorspel eerst wat `plek % 2` geeft (`%` geeft de rest na delen: `7 % 2` is 1) voor `plek = 0` en `plek = 1`, en bij welk stellingnummer elke plek hoort. Maak daarna de functie `sus` af.

**b.** Draai en test je functie met de antwoorden van Noor en Daan uit opdracht 3. Krijg je dezelfde scores?

**c.** Schrijf een functie `gemiddelde_sus(lijst_met_testers)`. Die krijgt een lijst met de antwoorden van meerdere testers en geeft de gemiddelde score terug. Tip: `sum(scores)` telt de getallen in een lijst op.

## Opdracht 6: overal hetzelfde cijfer (extra)

Sam vult de vragenlijst snel in. Hij kiest bij alle tien stellingen hetzelfde cijfer.

**a.** Zoek uit welke SUS-scores Sam kan krijgen.

...............................................................................................

**b.** Leg uit waarom dat zo uitkomt.

...............................................................................................

**c.** Een andere tester heeft dezelfde score als Sam. Bedenk hoe je aan de antwoorden ziet wie goed heeft gelezen.

...............................................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Stel je twee waarnemers voor. Wat kunnen ze allebei zien gebeuren?
- **Opdracht 2, hint 1.** Zoek in de tabel eerst de regel waar de meetregel voor de start bij past.
- **Opdracht 2, hint 2.** Reken beide tijden om naar seconden voordat je ze van elkaar aftrekt.
- **Opdracht 2, hint 3.** Vraag bij elke tik: brengt deze tik Mees dichter bij een nieuwe pas?
- **Opdracht 3, hint 1.** Kijk bij elke rij eerst of het nummer van de stelling even of oneven is.
- **Opdracht 3, hint 2.** Bij stelling 1 reken je het antwoord van Noor min 1. Schrijf dat in de kolom ernaast.
- **Opdracht 4, hint 1.** Vergelijk het gemiddelde met de vijf losse tijden. Wat valt je op?
- **Opdracht 5, hint 1.** De eerste stelling staat op plek 0. Schrijf onder elke plek het stellingnummer.
- **Opdracht 5, hint 2.** Zet in de lus een `if` die naar de rest van `plek % 2` kijkt.
- **Opdracht 6, hint 1.** Reken eerst uit wat Sam krijgt als hij overal 5 kiest.
- **Opdracht 6, hint 2.** Tel de punten van de oneven en de even stellingen apart.
