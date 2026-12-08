# Werkblad P.6: Bouwronde 2, verder bouwen en testen

Naam: ............................................  Groep: ..............

Opdracht 1, 2 en 5 doe je met je groep op het groepsblad. Opdracht 3, 4 en 6 doe je alleen op je eigen blad. Voor elke opdracht staat hoeveel minuten je hebt.

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Opdracht 1: de testtabel (groep, 5 minuten)

Neem de eisenlijst uit P.2. Schrijf per criterium van de moet-eisen die al gebouwd zijn (de kern uit P.5) een test op. Het verwachte antwoord komt uit het criterium, niet uit je programma. Verdeel de eisen: iedereen schrijft de tests van zijn eigen eis. Een eis die nog niet gebouwd is, zet je in de tabel met zijn criterium; de test schrijf je in opdracht 4, vóór de code.

| Eis | Acceptatiecriterium | Test (invoer, verwacht) | Eigenaar | Uitslag |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |

Voorbeeld voor de aanwezigheidslijst (de eerste regel is al ingevuld; M2 en M3 zijn nog niet gebouwd, dus hun test volgt in opdracht 4):

| Eis | Acceptatiecriterium | Test (invoer, verwacht) | Eigenaar | Uitslag |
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

Slaagt de test, dan gebeurt er niets. Slaagt hij niet, dan zie je een `AssertionError`. Geeft de code zelf een fout (zoals `ZeroDivisionError`), dan stopt de test ook met een melding, en de tests daarna worden niet meer uitgevoerd.

## Opdracht 2: alles uitvoeren (groep, 4 minuten)

1. Haal op, zodat je de gedeelde versie hebt. Voer `tests.py` uit.
2. Vul de kolom Uitslag in de testtabel in (groen of rood).
3. Zet voor elke rode test een bugkaart op het bord (opdracht 3). Een eis zonder code staat als taak op het bord, niet als bug.

Welke eisen hadden vóór deze les geen enkele test? ........................................

## Opdracht 3: een bugkaart en een reparatie (alleen, 3 minuten)

Een bugkaart heeft drie zinnen en een eigenaar:

- Ik deed: ...................................................................................
- Ik verwachtte: ............................................................................
- Het gebeurde: ..............................................................................
- Eigenaar en ronde: .......................................................................

Herstel nu één rode test met de vijf stappen van D2.2. Vul in:

| Stap | Wat deed je? |
| --- | --- |
| Naspelen | |
| Inperken (welke regel, welk onderdeel?) | |
| Vermoeden | |
| Herstellen | |
| Opnieuw testen (welke tests heb je uitgevoerd?) | |

Hoeveel tests voerde je in de laatste stap uit? ........ Waarom niet alleen de rode? ...................................

## Opdracht 4: verder bouwen (alleen, 10 minuten)

Pak de volgende moet-eis van het bord. Schrijf eerst de test, dan de code.

1. Zet je taak op Bezig.
2. Schrijf de test op (invoer en verwacht uit het criterium). Voer uit: hij is rood. Dat klopt.
3. Maak de functie echt, in je eigen bestand. Voer de test uit.
4. Haal op, voer alle tests uit, leg vast met een boodschap die zegt wat er nu werkt, en deel.

Wat is je zoekgebied als er na stap 4 een andere test rood wordt? ........................................

## Opdracht 5: afteken-punt (groep, 4 minuten)

Controleer samen:

- Elk criterium van elke gebouwde moet-eis staat in de testtabel, met een test in de gedeelde versie. Wat nog niet gebouwd is, staat als taak op het bord.
- Elke rode test heeft een bugkaart met drie zinnen en een eigenaar.
- Minstens twee moet-eisen werken en slagen voor al hun tests.
- Het bord is bijgewerkt en iedereen heeft vastgelegd en gedeeld.

Dit is een onderdeel van mijlpaal 6 (alle moet-eisen werken en zijn getest). Wat nog ontbreekt, maak je thuis af. De docent stelt ook een regelvraag over een functie die een ander typte.

Afgetekend door docent: ............................................

## Opdracht 6 (vwo): een afrondingsgeval (5 minuten)

Een speler heeft 1 van 8 trainingen bijgewoond.

a. 1 van 8 is 12,5 procent. Welk geheel getal verwacht jij op het scherm? ........ Wat geeft `round(100 * 1 / 8)` in Python? Probeer het uit. ........

b. Probeer ook 3 van 8 en 5 van 8. Wat valt op? ........................................

c. Is dit een bug of een keuze? Wie beslist? Schrijf er een test voor die vastlegt wat de groep kiest.

...............................................................................................

## Huiswerk (havo ongeveer 15 tot 20 minuten, vwo ongeveer 20 tot 25)

1. Maak je test en functie af als ze niet af zijn, en leg vast en deel.
2. Werk het bord bij, ook de openstaande bugkaarten.
3. Schrijf je logboekregel voor deze les (wat deed ik, wat deden de anderen, welke hulp of bron heb ik gebruikt).
4. Maak de opdrachtkaart voor de demo van volgende les: de eerste bladzijde van werkblad P.7 (ongeveer 5 minuten).
5. Vwo: opdracht 6, als je die in de les niet deed.
