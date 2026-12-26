# Werkblad Q1.5: Een toekomstscenario onderbouwen

Naam: ............................................  Klas: ..............

**Dit leer je.** Je bedenkt meer dan één toekomst voor een techniek, en zegt hoe sterk je verhaal is.

Hoeveel van de 1000 scholen in de regio gebruiken de leerhulp-app?

| Jaar | 2021 | 2022 | 2023 | 2024 | 2025 | 2026 |
| --- | --- | --- | --- | --- | --- | --- |
| Scholen | 6 | 12 | 25 | 48 | 90 | 160 |

## Opdracht 1: reken drie lijnen door (huiswerk)

- **Lineair:** elk jaar komen er 70 bij.
- **Exponentieel:** elk jaar 1,93 keer zoveel.
- **Verzadiging:** de lijn vlakt af naar een grens van 400.

**a.** Hoeveel scholen zijn het in 2031 volgens de lineaire lijn? En volgens de exponentiële? Rond af op een heel getal.

................................................................

**b.** De verzadigingslijn geeft in 2031 ongeveer 389. Welke van de drie lijnen kan niet kloppen? Waarom niet?

................................................................

**c.** Wat moet er in de wereld waar zijn om elke lijn te laten kloppen? Schrijf bij elke lijn één aanname (iets wat waar moet zijn).

................................................................

## Opdracht 2: bedenk vier werelden voor een bezorgrobot

Stel: een bezorgrobot rijdt over de stoep en brengt pakketten rond. Maak **a**, of maak **b** als je een uitdaging wilt.

**a.** De twee onzekerheden zijn gegeven. **1** Mogen robots op alle stoepen, of alleen op aangewezen routes? **2** Blijven robots veilig rond kinderen en fietsers, of gebeuren er veel ongelukken? Vul het schema in. Geef elke wereld een naam en noem een winnaar en een verliezer.

| | Robots veilig | Veel ongelukken |
| --- | --- | --- |
| **Overal op de stoep** | naam: ........ wint: ........ verliest: ........ | naam: ........ wint: ........ verliest: ........ |
| **Alleen aangewezen routes** | naam: ........ wint: ........ verliest: ........ | naam: ........ wint: ........ verliest: ........ |

**b.** Kies zelf twee onzekerheden uit deze vijf. Schrijf achter alle vijf of het onzeker is (ja of nee) en of het veel invloed heeft (ja of nee). Teken daarna in je schrift een schema zoals bij a.

- (a) Wat een robot kost
- (b) Of gemeenten de stoep openstellen
- (c) Of robots veilig blijven rond kinderen en fietsers
- (d) Hoeveel pakketten mensen online bestellen
- (e) De kleur van de robot

## Opdracht 3: reken de kans op een scenario uit

Het scenario "Robots overal" heeft vier schakels. Elke kans geldt als de schakel ervoor gebeurd is. De percentages zijn schattingen.

> **Zo werkt het.** Moeten alle schakels gebeuren, dan vermenigvuldig je de kansen. Bij 80% en 50% reken je 0,8 × 0,5 = 0,4, dus 40%.

| Schakel | Kans |
| --- | --- |
| 1 Gemeenten openen de stoep | 70% |
| 2 Robots zijn goedkoper dan een bezorger | 60% |
| 3 Bezorgbedrijven kiezen voor robots | 80% |
| 4 Kleine winkels bezorgen niet meer zelf | 90% |

**a.** Wat is de kans op het hele verhaal? Laat je rekenwerk zien.

................................................................

**b.** Wat is de zwakste schakel? Wat gebeurt er met de kans als je schakel 4 weglaat? Is het verhaal dan sterk?

................................................................

**c.** (huiswerk) Bedenk een signaal dat "Robots overal" scheidt van "Alleen aangewezen routes": het komt in het ene scenario voor en in het andere niet. Geef een getal of gebeurtenis, een plek en een moment.

................................................................

## Opdracht 4: schrijf een onderbouwing (extra)

Kies een van je vier werelden uit opdracht 2. Schrijf in je schrift zes zinnen:

1. de naam;
2. de twee aannames;
3. de schakels met hun kansen;
4. de kans op het hele verhaal;
5. de zwakste schakel;
6. een signaal dat dit scenario scheidt van een ander.

## Opdracht 5: reken het na met Python (verdieping, huiswerk)

Je hebt een computer met Python nodig. Schrijf je antwoorden in je schrift. De formules voor `factor` en `verzadiging` hoef je niet te begrijpen.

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

**a.** Voorspel zonder de code uit te voeren wat de laatste regel afdrukt (de kans).

**b.** Voer de code uit en schrijf de uitvoer op. Welk getal in de uitvoer is onmogelijk, en waarom?

**c.** Zet in de lijst met kansen de schakels van opdracht 3 en voer de code opnieuw uit. Wat is de uitkomst?

## Opdracht 6: hoe sterk moet een schakel zijn? (extra)

**a.** Een verhaal heeft vijf schakels die allemaal even waarschijnlijk zijn. Het hele verhaal moet minstens 50% kans hebben. Hoe groot moet elke schakel minstens zijn, in hele procenten?

................................................................

**b.** Bestaat er een extra schakel die een verhaal waarschijnlijker maakt? Leg uit.

................................................................

**c.** Twee verschillende verhalen eindigen hetzelfde. Elk heeft 30% kans, en ze kunnen niet allebei gebeuren. Hoe groot is de kans op dat einde? Waarom maak je hier geen keersom?

................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Van 2026 naar 2031 zijn het vijf stappen. Wat doe je bij elke stap?
- **Opdracht 1, hint 2.** Bij b: vergelijk je getallen met de eerste zin boven de tabel.
- **Opdracht 2, hint 1.** Lees eerst links en boven. Wat is er in dat vakje allebei waar?
- **Opdracht 2, hint 2.** Vraag per vakje: wie heeft hier iets aan, en wie heeft er last van?
- **Opdracht 2, hint 3.** Bij b: vraag bij elk ding of we nu al weten hoe het loopt.
- **Opdracht 3, hint 1.** Lees het kader. Begin met alleen schakel 1 en 2.
- **Opdracht 3, hint 2.** Neem die uitkomst en reken verder met schakel 3.
- **Opdracht 3, hint 3.** Bij c: wat zie je wel bij "overal" en niet bij "aangewezen routes"?
- **Opdracht 4, hint 1.** Wat moet er na elkaar gebeuren voordat jouw wereld er is? Schrijf dat als rijtje.
- **Opdracht 5, hint 1.** Bij a: volg de lus regel voor regel en schrijf `kans` steeds op.
- **Opdracht 6, hint 1.** Probeer 80% en 90% met je rekenmachine. Wat zie je?
- **Opdracht 6, hint 2.** Bij c: stel je honderd mogelijke toekomsten voor. In hoeveel zie je dat einde?
