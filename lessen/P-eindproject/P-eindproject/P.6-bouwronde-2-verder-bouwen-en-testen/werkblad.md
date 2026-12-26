# Werkblad P.6: Eindproject 6: verder bouwen en testen

Naam: ............................................  Groep: ..............

Opdracht 1, 2 en 5 doe je met je groep. Opdracht 3, 4 en 6 doe je alleen.

## Opdracht 1: maak de testtabel (groep)

Zet elk criterium van jullie moet-eisen uit P.2 in de tabel. Is de eis al gebouwd? Schrijf er dan een test bij. Het verwachte antwoord komt uit het criterium, niet uit je programma. Een eis die nog niet gebouwd is, krijgt zijn test pas in opdracht 4. Vul in de tabel hieronder je eigen eisen in; het voorbeeld van de aanwezigheidslijst staat eronder.

| Eis | Criterium | Test (invoer, verwacht) | Eigenaar | Uitslag |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |

Zo begint de tabel van de aanwezigheidslijst. M2 en M3 zijn nog niet gebouwd.

| Eis | Criterium | Test (invoer, verwacht) | Eigenaar | Uitslag |
| --- | --- | --- | --- | --- |
| M1 | Mila met 8 van 10 toont 80% | `percentage(mila) == 80` | Lotte | groen |
| M1 | Finn zonder trainingen toont nog geen training | | | |
| M2 | Mila aanwezig geregistreerd: 9 van 11 | | | |
| M3 | Finn toegevoegd: staat erin met 0 van 0 | | | |

In `tests.py` schrijf je een test met `assert`:

```python
import logica

mila = {"naam": "Mila", "aanwezig": 8, "trainingen": 10}
assert logica.percentage(mila) == 80
```

> **Zo lees je de uitslag.** Groen betekent geslaagd, rood niet geslaagd. Slaagt de test, dan gebeurt er niets. Slaagt hij niet, dan krijg je een `AssertionError`. Geeft de code zelf een fout, zoals `ZeroDivisionError`, dan stopt het programma ook; de tests daarna worden dan niet uitgevoerd.

## Opdracht 2: voer alle tests uit (groep)

1. Voorspel welke tests rood worden. Schrijf op welke: ........................................
2. Haal op en voer `tests.py` uit. Klopte je voorspelling?
3. Vul de kolom Uitslag in: groen (geslaagd) of rood (niet geslaagd).
4. Maak voor elke rode test een bugkaart (opdracht 3). Een eis zonder code is een taak op het bord, geen bug.

Welke eisen hadden vóór deze les geen enkele test? ........................................

## Opdracht 3: schrijf een bugkaart en herstel de bug (alleen)

> **Zo ziet een bugkaart eruit.** Ik deed: Finn toevoegen en de percentages tonen. Ik verwachtte: "nog geen training" bij Finn. Het gebeurde: het programma stopte met `ZeroDivisionError`. Eigenaar en ronde: Lotte, ronde 2.

Vul de bugkaart in voor een rode test van jullie product:

- Ik deed: ...................................................................................
- Ik verwachtte: ............................................................................
- Het gebeurde: ..............................................................................
- Eigenaar en ronde: .......................................................................

Herstel nu die rode test met de vijf stappen van het debuggen. Schrijf bij elke stap wat je deed.

| Stap | Wat deed je? |
| --- | --- |
| Naspelen | |
| Inperken (welke regel, welk onderdeel?) | |
| Vermoeden | |
| Herstellen | |
| Opnieuw testen (welke tests heb je uitgevoerd?) | |

Hoeveel tests voerde je in de laatste stap uit? ........

Leg uit waarom je niet alleen de rode test opnieuw uitvoert. ...................................

## Opdracht 4: bouw de volgende eis, test eerst (alleen)

Pak de volgende moet-eis van het bord.

1. Zet je taak op Bezig.
2. Schrijf de test, met invoer en verwacht uit het criterium. Voer hem uit: hij is rood, en dat klopt.
3. Schrijf de functie in je eigen bestand. Voer de test opnieuw uit.
4. Haal op, voer alle tests uit, leg vast en deel.

Wordt er na stap 4 een andere test rood? Waar zoek je dan de fout? ........................................

## Opdracht 5: controleer of je klaar bent voor het afteken-punt (groep)

| Controle | Klopt? |
| --- | --- |
| Elke gebouwde moet-eis heeft een test voor elk criterium, in de gedeelde versie | |
| Elke rode test heeft een bugkaart met een eigenaar | |
| Minstens twee moet-eisen werken en slagen voor al hun tests | |
| Het bord is bijgewerkt en iedereen heeft vastgelegd en gedeeld | |

Je docent tekent af en stelt een vraag over een functie die een ander typte. Wat nog ontbreekt voor mijlpaal 6 (alle moet-eisen werken en zijn getest), maak je thuis af.

Afgetekend door docent: ............................................

## Opdracht 6: hoe rondt Python af? (vwo)

Een speler was bij 1 van de 8 trainingen. Dat is 12,5 procent.

**a.** Welk geheel getal verwacht jij op het scherm? ........

**b.** Voer `round(100 * 1 / 8)` uit in Python. Wat krijg je? ........

**c.** Probeer ook 3 van 8 en 5 van 8. Wat valt op? ........................................

**d.** Is dit een bug of een keuze? Wie beslist dat? Schrijf een test die vastlegt wat jullie kiezen.

...............................................................................................

## Huiswerk (ongeveer 15 tot 20 minuten)

1. Maak je test en functie af, leg vast en deel.
2. Werk het bord bij, ook de bugkaarten.
3. Vul je logboek in: wat deed ik, wat deden de anderen, welke hulp of bron heb ik gebruikt?
4. Maak de opdrachtkaart voor de demo (één taak in één zin, in de woorden van de gebruiker): de eerste bladzijde van werkblad P.7 (ongeveer 5 minuten).
5. Vwo: opdracht 6, als je die in de les niet deed.
