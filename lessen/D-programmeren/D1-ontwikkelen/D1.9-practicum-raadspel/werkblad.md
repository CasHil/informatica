# Werkblad D1.9: Practicum raad het getal

Naam: ............................................  Klas: ..............

Je bouwt een spel. De computer neemt een getal van 1 tot en met 100 in gedachten. De speler raadt. Na elke gok zegt de computer **Lager** (het geheime getal is lager dan je gok) of **Hoger** (het geheime getal is hoger dan je gok), tot het goed is.

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Je bouwt het spel in fasen. Bij elke fase doe je vier dingen, in deze volgorde:

1. **Eisen** lezen: wat moet het programma na deze fase kunnen?
2. **Plan** opschrijven in gewone woorden. Nog geen code.
3. **Bouwen**: pas je programma van de vorige fase aan. Bewaar elke fase onder een eigen naam (`raadspel1.py`, `raadspel2.py`).
4. **Testen** met de tests van het werkblad, en laten **aftekenen** door je docent.

Havo: je komt minstens tot en met fase 3. Vwo: je komt minstens tot en met fase 4. Wat in de les niet af is, maak je thuis af.

## Dit krijg je cadeau

```python
import random

geheim = random.randint(1, 100)
```

`random.randint(1, 100)` kiest een heel getal van 1 tot en met 100. Beide grenzen doen mee. Elke keer dat je het programma start, is het een ander getal.

**Spiekregel.** Je kunt niet testen als je het geheime getal niet weet. Zet daarom tijdens het bouwen deze regel onder de regel met `randint`:

```python
print("Spiek:", geheim)
```

Haal de spiekregel weg als de fase is afgetekend en je het spel echt gaat spelen.

## Het plan in een plaatje

```text
        Kies een geheim getal
                 |
                 v
   +-----> Vraag een gok
   |             |
   |             v
   |    Vergelijk gok en geheim
   |      |          |         |
   |   te hoog    te laag    gelijk
   |      |          |         |
   |      v          v         v
   |  Zeg Lager  Zeg Hoger  Zeg Goed geraden!
   |      |          |         |
   +------+----------+         v
    nog niet geraden         klaar
```

## Fase 1: één gok

**Eisen**

1. De computer kiest een geheim getal van 1 tot en met 100.
2. De speler doet één gok.
3. Het programma zegt `Lager`, `Hoger` of `Goed geraden!`.

**Plan.** Dit doen we samen. Schrijf het plan van het bord over, in drie zinnen.

.......................................................................................

.......................................................................................

.......................................................................................

**Bouwen** (schrijven). Typ het programma. Begin met de regels die je cadeau krijgt en de spiekregel.

**Testen** (traceren). Start het programma drie keer. Kijk naar het spiekgetal en kies je gok zo dat elke test een andere uitkomst heeft.

| test | spiekgetal | mijn gok | verwacht | klopt het? |
| --- | --- | --- | --- | --- |
| gok is te hoog | | | `Lager` | |
| gok is te laag | | | `Hoger` | |
| gok is goed | | | `Goed geraden!` | |

Afgetekend: ............

## Fase 2: raden tot het goed is

**Eisen**

1. Na een foute gok mag de speler opnieuw raden.
2. Het spel stopt als de speler het getal heeft geraden.
3. Het geheime getal blijft tijdens het hele spel hetzelfde.

**Plan.** Beantwoord deze vragen voordat je typt.

**a.** (uitleggen) Welke regels van fase 1 moeten herhaald worden? Welke regel juist niet?

.......................................................................................

**b.** (schrijven) Maak de zin af: "Herhaal zolang ......................................................"

**c.** (uitleggen) De computer stelt de vraag van de lus al vóór de eerste gok. Dan moet het vakje `gok` al bestaan. Welke waarde zet je er vooraf in, zodat de speler altijd minstens één keer mag raden? Leg uit waarom juist die waarde.

.......................................................................................

**Bouwen.** Pas je programma aan. Loopt het vast in een oneindige lus? Stop het met de stopknop of Ctrl + C en kijk welke regel `gok` had moeten veranderen.

**Testen**

| test | wat ik doe | verwacht | klopt het? |
| --- | --- | --- | --- |
| meteen goed | ik typ het spiekgetal | `Goed geraden!` en het programma stopt | |
| eerst fout | ik typ twee foute gokken, dan het spiekgetal | twee keer `Lager` of `Hoger`, dan `Goed geraden!` | |
| het geheim blijft gelijk | ik typ vier foute gokken, dan het spiekgetal | het spiekgetal van het begin is nog steeds goed | |

Afgetekend: ............

## Fase 3: de pogingen tellen

**Eisen**

1. Het programma telt hoe vaak de speler heeft geraden.
2. Aan het eind zegt het programma het aantal, bijvoorbeeld: `Goed geraden in 4 pogingen!`
3. De goede gok telt ook mee als poging.

**Plan.** Je hebt een nieuw vakje nodig: `pogingen`. Schrijf bij elke vraag op waar de regel komt: boven de lus, in de lus of onder de lus.

**a.** (uitleggen) Waar krijgt `pogingen` zijn startwaarde, en welke waarde is dat? ........................................

**b.** (uitleggen) Waar komt er 1 bij? ........................................

**c.** (uitleggen) Waar laat je het aantal zien? ........................................

**Bouwen.** Pas je programma aan. Meer waarden achter elkaar printen doe je met komma's: `print("Je bent", leeftijd, "jaar")`.

**Testen**

| test | wat ik doe | verwacht | klopt het? |
| --- | --- | --- | --- |
| meteen goed | ik typ het spiekgetal | `Goed geraden in 1 pogingen!` | |
| vierde keer goed | drie foute gokken, dan het spiekgetal | `Goed geraden in 4 pogingen!` | |

Afgetekend: ............

**Havo: dit is je doel voor vandaag.** Haal de spiekregel weg en speel je spel. Daarna mag je verder met fase 4.

## Fase 4: hoogstens zeven pogingen (vwo, havo extra)

De speler krijgt hoogstens zeven pogingen. Zijn die op, dan heeft de speler verloren en zegt het programma wat het geheime getal was.

**Eisen.** Schrijf de eisen nu zelf op. Een goede eis kun je testen. Schrijf er minstens drie, en denk aan de speler die precies bij de zevende poging goed raadt.

1. ....................................................................................

2. ....................................................................................

3. ....................................................................................

**Plan**

**a.** (uitleggen) De lus moet nu doorgaan zolang twee dingen allebei waar zijn. Welke twee? Welk woord uit D1.6 zet je ertussen?

.......................................................................................

**b.** (uitleggen) Na de lus weet je nog niet waarom hij gestopt is: geraden of pogingen op. Hoe kom je daar na de lus achter?

.......................................................................................

**Bouwen.** Pas je programma aan.

**Testen.** Bedenk zelf drie tests. Minstens één test gaat over de zevende poging.

| test | wat ik doe | verwacht | klopt het? |
| --- | --- | --- | --- |
| | | | |
| | | | |
| | | | |

Afgetekend: ............

**Denkvraag.** Haal de spiekregel weg en speel vijf spellen. Lukt het je om altijd binnen zeven pogingen te winnen? Schrijf op hoe je je gokken kiest.

.......................................................................................

## Fase 5: nog een keer spelen (vwo)

Na elk spel vraagt het programma: `Nog een keer? (j/n)`. Bij `j` begint een nieuw spel met een nieuw geheim getal. Bij `n` zegt het programma `Tot ziens!` en stopt het.

**Eisen.** Schrijf zelf drie eisen op.

1. ....................................................................................

2. ....................................................................................

3. ....................................................................................

**Plan**

**a.** (uitleggen) Het hele spel wordt het blok van een nieuwe lus. Welke regels moeten bij elk nieuw spel opnieuw worden uitgevoerd? Let op de startwaarden.

.......................................................................................

**b.** (schrijven) Maak de zin af: "Herhaal het spel zolang ......................................................"

**Bouwen.** Pas je programma aan. Let op het inspringen: het blok van de binnenste lus springt twee keer in.

**Testen.** Bedenk zelf twee tests. Eén test laat zien dat het tweede spel een nieuw geheim getal heeft en dat de pogingen weer bij 0 beginnen.

| test | wat ik doe | verwacht | klopt het? |
| --- | --- | --- | --- |
| | | | |
| | | | |

Afgetekend: ............

## Extra

Kies er één. Schrijf eerst de eis op, dan pas de code.

**a.** (schrijven) Een gok onder de 1 of boven de 100 telt niet als poging. Het programma zegt dan: `Kies een getal van 1 tot en met 100.`

**b.** (schrijven) Bij één poging zegt het programma `Goed geraden in 1 poging!`, zonder "en".

**c.** (schrijven) De speler kiest aan het begin een niveau: makkelijk (1 tot en met 20), gewoon (1 tot en met 100) of moeilijk (1 tot en met 1000).

## Terugblik (huiswerk, twee zinnen per vraag)

**a.** (uitleggen) Bij welke fase vond je een fout met een test? Wat was de fout?

**b.** (uitleggen) Wat was er gebeurd als je het hele spel in één keer had getypt en pas aan het eind had getest?
