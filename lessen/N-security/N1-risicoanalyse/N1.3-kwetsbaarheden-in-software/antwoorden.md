# Antwoorden N1.3: Kwetsbare software: hoe een aanvaller binnenkomt

Alle code is met Python 3.13 uitgevoerd; de foutmeldingen hebben de wording van 3.11 en nieuwer.

## Opdracht 0

**a.** (T1) `5.0`: 10,0 min 2 × 2,50.

**b.** (T1)

| Invoer | Wat komt eruit? | Saldo van 10,0 |
| --- | --- | --- |
| `bestel(2)` | 5.0 | wordt 5.0 |
| `bestel(0)` | 0.0 | blijft 10.0: een gratis bestelling |
| `bestel(-3)` | -7.5 | wordt 17.5: het saldo gaat omhoog |
| `bestel(1000)` | 2500.0 | wordt -2490.0: veel meer dan de maker bedoelde |
| `bestel("2")` | `TypeError: can't multiply sequence by non-int of type 'float'` | het programma stopt |

**c.** (T2) Open. Voorbeelden: 2.5 broodjes, een heel groot getal, een leeg antwoord, `None`.

## Opdracht 1

**a.** (T1)

| Invoer | Uitkomst | Klopt? |
| --- | --- | --- |
| `korting(40, 25)` | 30.0 | ja |
| `korting(40, 150)` | -20.0 | nee: de winkel betaalt je geld |
| `korting(40, -50)` | 60.0 | nee: een "korting" die duurder maakt |
| `korting(-40, 25)` | -30.0 | nee: een negatieve prijs |
| `korting("40", 25)` | `TypeError: unsupported operand type(s) for /: 'str' and 'int'` | nee: het programma stopt |

**b.** (T1) `if percentage < 0 or percentage > 100:`

## Opdracht 2

**a.** (T2) Voorbeeldantwoorden, er zijn meer goede:

| Veld | Wat kan er binnenkomen? | Controle |
| --- | --- | --- |
| leeftijd | -4, 400, "dertig" | heel getal, 0 tot en met 120 |
| naam | leeg, 500 tekens, een puntkomma, cijfers | niet leeg, hoogstens 20 tekens, alleen letters |
| e-mailadres | geen @, spaties, 1000 tekens | bevat precies één @, niet te lang, geen spaties |
| wachtwoord | leeg, 1 teken, een heel lange tekst | minstens 12, hoogstens 64 tekens |
| opmerking | 1 miljoen tekens, opdrachten in de tekst | maximum aantal tekens; nooit als opdracht lezen (injectie) |

## Opdracht 3

**a.** (T1)

| Invoer | Uitkomst | Beslissende regel |
| --- | --- | --- |
| `"Sam"` | True | alle tekens in TOEGESTAAN, lengte 3 |
| `""` | False | lengte 0 (de eerste `if`) |
| `"Noor2"` | False | het teken "2" staat niet in TOEGESTAAN |
| `"Jan Jaap"` | False | de spatie staat niet in TOEGESTAAN |
| `"Sam;rol=beheerder"` | False | de puntkomma (eerste teken dat niet mag) |

**b.** (I) De controle weigert elk teken dat geen letter is. De naam bevat een `;` en een `=`, dus hij komt het programma niet in. Zonder `;` kan er geen tweede veld in de regel komen.

**c.** (I) Een keuze, geen fout: de maker heeft bewust alleen letters toegestaan.

**d.** (I) Open. Voordeel: de controle is eenvoudig en laat geen vreemde tekens door. Nadeel: echte namen met een spatie, een streepje of een apostrof worden afgewezen. Een betere controle laat deze tekens ook toe (spatie, streepje) maar weigert `;` en `=`.

## Opdracht 4

**a.** (T1) `bestel_veilig(2)` geeft 5.0, `bestel_veilig(0)` en `bestel_veilig(-3)` geven "ongeldig: kies 1 tot en met 10", `bestel_veilig("2")` geeft "ongeldig: geen heel getal". `bestel` geeft bij -3 en bij 0 gewoon een uitkomst (-7.5 en 0.0), `bestel_veilig` weigert ze.

**b.** (T1) `aantal > 4` in plaats van `aantal > 10`, met de melding "ongeldig: kies 1 tot en met 4". `bestel_veilig(5)` geeft dan "ongeldig: kies 1 tot en met 4".

**c.** (T2) Bijvoorbeeld:

```python
assert bestel_veilig(2) == 5.0
assert bestel_veilig(4) == 10.0
assert bestel_veilig(5) == "ongeldig: kies 1 tot en met 4"
assert bestel_veilig(-3) == "ongeldig: kies 1 tot en met 4"
```

Alle vier slagen. De melding in de laatste twee moet precies kloppen, anders slaagt de test niet.

**d.** (T2) De test met 5 faalt (5 is nu geldig: 12.5) en de test met -3 faalt (de melding noemt nu 6). De tests met 2 en 4 slagen nog. Om de randen te blijven testen, vervang je 4 en 5 door 6 en 7.

**e.** (T2)

```python
def wachtwoord_is_geldig(wachtwoord):
    return len(wachtwoord) >= 12 and len(wachtwoord) <= 64
```

`"kort"`: False. Een zin van 20 tekens: True. 65 tekens: False.

**f.** (I) Het maximum voorkomt dat iemand het programma zoveel tekst geeft dat het traag wordt of vastloopt (beschikbaarheid).

## Opdracht 5

**a.** (I) De app staat bij de gebruiker. Hij kan de app veranderen of een bestelling rechtstreeks naar de server sturen zonder de app. De server is de enige plek waar alle bestellingen binnenkomen en die jij beheert. De controle in de app is voor het gemak van de gebruiker, die op de server voor de veiligheid.

**b.** (I) "Laat alleen letters toe" noemt wat mag; "weiger ; en =" noemt wat verboden is, en dan vergeet je makkelijk een teken. Wat je niet kent, laat je niet door: een lijst van wat mag is veiliger dan een lijst van wat niet mag.

**c.** (T1) Bijvoorbeeld een nieuwe regel, een aanhalingsteken of een ander teken dat in een opdracht iets betekent.

## Opdracht 6

**a.** (I) Open. Let op: alleen eigen code, en alle drie de vragen beantwoord.

**b.** (I) Drie ongeldige testgevallen met uitvoer, en een reparatie die de test laat slagen.

**c.** (I) Bijvoorbeeld (1) uitzoeken welke versie ik gebruik, (2) uitzoeken in welke versie het is opgelost, (3) bijwerken en mijn tests opnieuw uitvoeren.

**d.** (I) Ja, bijvoorbeeld een functie die de invoer niet gebruikt: `def groet(x): return "hallo"`. Die kan niet stuk, maar doet ook niets met de invoer. Zodra je met de invoer rekent, neem je iets aan. Een goed antwoord zegt dat: nuttige functies hebben een controle nodig.

## Exit-ticket

1. (T2, doel 1) `x = 0`: `ZeroDivisionError: division by zero`, het programma stopt. Dat raakt de beschikbaarheid. Ook goed: een tekst geeft een `TypeError`. Veelgemaakt: een negatief getal of 1 noemen (dat geeft gewoon een uitkomst), of alleen "een fout in de code" zonder invoer.
2. (R, doel 3) Injectie: gegevens die het programma als opdracht leest, omdat het gegeven en opdracht niet uit elkaar houdt. Veelgemaakt: "dat iemand de code aanpast" of "een virus" (dat is iets anders: hier gaat het om gegevens die als opdracht worden gelezen).
3. Open, geen label. Noteer per vraag het percentage. Is minder dan 80% goed bij vraag 2, dan begin ik N1.4 met een korte herhaling van injectie op het bord.

## Veelgemaakte fouten

- Denken dat een fout alleen "in de code" zit; de oorzaak is vaak wat er niet gecontroleerd is.
- Een controle schrijven die alleen het bereik controleert en het type vergeet (`bestel_veilig("2")`).
- In `bestel_veilig` de `aantal * PRIJS` laten staan vóór de controle.
- Opdracht 5a: denken dat de controle in de app genoeg is.
