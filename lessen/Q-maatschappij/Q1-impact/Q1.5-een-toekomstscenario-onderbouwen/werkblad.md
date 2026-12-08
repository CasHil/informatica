# Werkblad Q1.5: Een toekomstscenario onderbouwen

Naam: ............................................  Klas: ..............

Alle gegevens op dit werkblad zijn verzonnen.

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Aantal scholen (van de 1000 in de regio) dat de leerhulp-app gebruikt:

| jaar | 2021 | 2022 | 2023 | 2024 | 2025 | 2026 |
| --- | --- | --- | --- | --- | --- | --- |
| scholen | 6 | 12 | 25 | 48 | 90 | 160 |

## Opdracht 1: drie lijnen (huiswerk)

Lineair: elk jaar 70 erbij. Exponentieel: elk jaar 1,93 keer zoveel. Verzadiging: er is een grens van 400 en de lijn vlakt af.

**a.** Hoeveel scholen zijn het in 2031 volgens de lineaire lijn? En volgens de exponentiële (afronden op een geheel getal)?

**b.** De verzadigingslijn geeft in 2031 ongeveer 389. Welke van de drie lijnen kan niet kloppen, en waarom?

**c.** Noem bij elke lijn één ding dat waar moet zijn in de wereld (de aanname) om de lijn te laten kloppen.

## Opdracht 2: vier werelden voor een bezorgrobot

Een bezorgrobot rijdt op de stoep en brengt pakketten rond. De robot is verzonnen.

**Basis.** De twee onzekerheden zijn gegeven: **(1)** Mogen robots op alle stoepen of alleen op aangewezen routes? **(2)** Blijven robots veilig rond kinderen en fietsers, of gebeuren er veel ongelukken? Vul het schema in. Geef elke wereld een naam en noem een winnaar en een verliezer.

| | Robots veilig | Veel ongelukken |
| --- | --- | --- |
| **Overal op de stoep** | naam: ........ wint: ........ verliest: ........ | naam: ........ wint: ........ verliest: ........ |
| **Alleen aangewezen routes** | naam: ........ wint: ........ verliest: ........ | naam: ........ wint: ........ verliest: ........ |

**Verdieping.** Kies zelf twee onzekerheden uit deze vijf. Schrijf bij elke kandidaat of hij onzeker is (ja of nee) en of de invloed groot is (ja of nee). Vul daarna het schema in zoals bij de basis.

- (a) Wat een robot kost
- (b) Of gemeenten de stoep openstellen
- (c) Of robots veilig blijven rond kinderen en fietsers
- (d) Hoeveel pakketten mensen online bestellen
- (e) De kleur van de robot

## Opdracht 3: de kans op een scenario

Scenario "Robots overal". Elke kans geldt als de vorige schakel gebeurt. De percentages zijn schattingen.

| schakel | kans |
| --- | --- |
| 1 Gemeenten openen de stoep | 70% |
| 2 Robots zijn goedkoper dan een bezorger | 60% |
| 3 Bezorgbedrijven kiezen voor robots | 80% |
| 4 Kleine winkels bezorgen niet meer zelf | 90% |

**a.** Wat is de kans op het hele verhaal? Laat je rekenwerk zien.

**b.** Wat is de zwakste schakel? Wat gebeurt er met de kans als je schakel 4 weglaat? Is het verhaal dan sterk?

**c.** Bedenk een signaal dat dit scenario ("Robots overal") scheidt van "Alleen aangewezen routes". Geef een getal of gebeurtenis, een plek en een moment.

## Opdracht 4: een onderbouwing schrijven (extra)

Kies een van je vier werelden uit opdracht 2. Schrijf zes zinnen: (1) de naam, (2) de twee aannames, (3) de schakels met kansen, (4) de kans op het geheel, (5) de zwakste schakel, (6) je scheidende signaal.

## Opdracht 5: Python (verdieping, huiswerk, computer)

```python
import math
scholen = [6, 12, 25, 48, 90, 160]
stap = scholen[-1] - scholen[-2]
factor = (scholen[-1] / scholen[0]) ** (1 / 5)
for jaar in [2031, 2036]:
    n = jaar - 2026
    lineair = scholen[-1] + stap * n
    expo = scholen[-1] * factor ** n
    verzadiging = 400 / (1 + math.exp(-0.79 * (jaar - 2026.5)))
    print(jaar, lineair, round(expo), round(verzadiging))
kans = 1
for p in [0.9, 0.8, 0.7, 0.9]:
    kans = kans * p
print(round(kans * 100))
```

**a.** (traceren) Voorspel de uitvoer van de laatste regel (de kans) zonder de code uit te voeren.

**b.** (uitleggen) Voer uit en schrijf de uitvoer op. Welke regel in de uitvoer is onmogelijk, en waarom?

**c.** (schrijven) Verander de lijst met kansen naar de schakels van opdracht 3 en voer uit. Wat is het resultaat?
