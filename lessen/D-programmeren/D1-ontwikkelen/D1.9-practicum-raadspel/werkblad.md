# Werkblad D1.9: Practicum: een raadspel programmeren

Naam: ............................................  Klas: ..............

**Dit leer je.** Je bouwt zelf een raadspel, stap voor stap, en controleert steeds of het werkt.

Je bouwt een spel. De computer neemt een getal van 1 tot en met 100 in gedachten. De speler raadt. Na elke gok zegt de computer **Lager** (het geheime getal is lager dan je gok) of **Hoger** (het geheime getal is hoger dan je gok), tot het goed is.

> **Zo bouw je in fasen.** Bij elke fase doe je vier dingen, in deze volgorde:
>
> 1. **Eisen** lezen: wat moet het programma na deze fase kunnen?
> 2. **Plan** opschrijven in gewone woorden. Nog geen code.
> 3. **Bouwen**: pas je programma van de vorige fase aan. Bewaar elke fase onder een eigen naam (`raadspel1.py`, `raadspel2.py`).
> 4. **Testen** met de tests op dit werkblad, en laten **aftekenen**: fase 1 en 2 door je buur (vwo ook fase 3), je laatste fase door je docent.

Havo maakt minstens fase 1 tot en met 3, vwo fase 1 tot en met 4. Wat in de les niet af is, maak je thuis af.

## Dit krijg je cadeau

```python
import random

geheim = random.randint(1, 100)
```

`import random` haalt de hulpmiddelen voor toeval erbij. `random.randint(1, 100)` kiest een heel getal van 1 tot en met 100. Beide grenzen doen mee. Elke keer dat je het programma start, is het een ander getal.

> **Spiekregel.** Je kunt niet testen als je het geheime getal niet weet. Zet daarom tijdens het bouwen deze regel onder de regel met `randint`:
>
> ```python
> print("Spiek:", geheim)
> ```
>
> Haal de spiekregel weg als de fase is afgetekend en je het spel echt gaat spelen.

## Het plan in een plaatje

Lees van boven naar beneden. De pijl links gaat terug naar "Vraag een gok": dat is de herhaling van fase 2. Fase 1 heeft die pijl nog niet.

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

**Bouwen.** Typ het programma. Begin met de regels die je cadeau krijgt en de spiekregel.

**Testen.** Start het programma drie keer. Kijk naar het spiekgetal en kies je gok zo dat elke test een andere uitkomst heeft.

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

**a.** Welke regels van fase 1 moeten herhaald worden? Welke regel juist niet?

.......................................................................................

**b.** Maak de zin af: "Herhaal zolang ......................................................"

**c.** De computer stelt de vraag van de lus al vóór de eerste gok. Dan moet het vakje `gok` al bestaan. Welke waarde zet je er vooraf in, zodat de speler altijd minstens één keer mag raden? Leg uit waarom juist die waarde.

.......................................................................................

**Bouwen.** Pas je programma aan. Loopt het vast in een oneindige lus? Stop het met de stopknop of Ctrl + C en kijk welke regel `gok` had moeten veranderen.

> **Een `if` in een lus.** Alles wat herhaald wordt, springt vier spaties in. Het blok onder een `if` springt dan acht spaties in.
>
> ```python
> i = 1
> while i <= 5:
>     if i == 3:
>         print("halverwege")
>     i = i + 1
> ```
>
> Staan de regels er al? Selecteer ze en druk op Tab: dan springen ze samen in.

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

**a.** Waar krijgt `pogingen` zijn startwaarde, en welke waarde is dat? ........................................

**b.** Waar komt er 1 bij? ........................................

**c.** Waar laat je het aantal zien? ........................................

**Bouwen.** Pas je programma aan. Meer waarden achter elkaar printen doe je met komma's: `print("Je bent", leeftijd, "jaar")`.

**Testen**

| test | wat ik doe | verwacht | klopt het? |
| --- | --- | --- | --- |
| meteen goed | ik typ het spiekgetal | `Goed geraden in 1 pogingen!` | |
| vierde keer goed | drie foute gokken, dan het spiekgetal | `Goed geraden in 4 pogingen!` | |

Afgetekend: ............

**Havo: dit is je doel voor vandaag.** Haal de spiekregel weg en speel je spel. Daarna mag je verder met fase 4.

## Fase 4: hoogstens zeven pogingen (vwo)

De speler krijgt hoogstens zeven pogingen. Zijn die op, dan heeft de speler verloren en zegt het programma wat het geheime getal was.

**Eisen.** Schrijf minstens drie eisen op. Een goede eis kun je testen. Denk ook aan de speler die precies bij de zevende poging goed raadt.

1. ....................................................................................

2. ....................................................................................

3. ....................................................................................

**Plan**

**a.** De lus moet nu doorgaan zolang twee dingen allebei waar zijn. Welke twee? Welk woord zet je ertussen: `and` of `or`?

.......................................................................................

**b.** Na de lus weet je nog niet waarom hij gestopt is: geraden of pogingen op. Hoe kom je daar na de lus achter?

.......................................................................................

**Bouwen.** Pas je programma aan.

**Testen.** Bedenk drie tests. Minstens één test gaat over de zevende poging.

| test | wat ik doe | verwacht | klopt het? |
| --- | --- | --- | --- |
| | | | |
| | | | |
| | | | |

Afgetekend: ............

**Denkvraag.** Haal de spiekregel weg en speel vijf spellen. Hoe kies je je gokken zo dat je altijd binnen zeven pogingen wint?

.......................................................................................

## Fase 5: nog een keer spelen (vwo)

Na elk spel vraagt het programma: `Nog een keer? (j/n)`. Bij `j` begint een nieuw spel met een nieuw geheim getal. Bij `n` zegt het programma `Tot ziens!` en stopt het.

**Eisen.** Schrijf drie eisen op.

1. ....................................................................................

2. ....................................................................................

3. ....................................................................................

**Plan**

**a.** Het hele spel wordt het blok van een nieuwe lus. Welke regels moeten bij elk nieuw spel opnieuw worden uitgevoerd? Let op de startwaarden.

.......................................................................................

**b.** Maak de zin af: "Herhaal het spel zolang ......................................................"

**Bouwen.** Pas je programma aan. Let op het inspringen: het blok van de binnenste lus springt twee keer in.

**Testen.** Bedenk twee tests. Eén test laat zien dat het tweede spel een nieuw geheim getal heeft en dat de pogingen weer bij 0 beginnen.

| test | wat ik doe | verwacht | klopt het? |
| --- | --- | --- | --- |
| | | | |
| | | | |

Afgetekend: ............

## Breid je spel uit (extra)

Kies één uitbreiding. Schrijf eerst de eis op, dan pas de code.

**a.** Een gok onder de 1 of boven de 100 telt niet als poging. Het programma zegt dan: `Kies een getal van 1 tot en met 100.`

**b.** Bij één poging zegt het programma `Goed geraden in 1 poging!`, zonder "en".

**c.** De speler kiest aan het begin een niveau: makkelijk (1 tot en met 20), gewoon (1 tot en met 100) of moeilijk (1 tot en met 1000).

## Terugblik

Schrijf bij elke vraag twee zinnen.

**a.** Bij welke fase vond je een fout met een test? Wat was de fout?

.......................................................................................

**b.** Wat was er gebeurd als je het hele spel in één keer had getypt en pas aan het eind had getest?

.......................................................................................

## De verstopte fout (extra)

Kan een spel alle tests van fase 1 doorstaan en toch niet aan de eisen voldoen?

**a.** Verander in een kopie van `raadspel1.py` één regel, zo dat dit gebeurt. Schrijf de nieuwe regel op.

.......................................................................................

**b.** Bedenk een test die jouw fout wel vindt.

.......................................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Fase 1, hint 1.** Welke eis is nog niet af: kiezen, vragen of iets zeggen?
- **Fase 1, hint 2.** Je gok wordt met `int(input(...))` een getal. Daarna komt `if gok > geheim:`.
- **Fase 2, hint 1.** Kijk naar het plaatje. Welke blokjes liggen op de weg van de pijl terug?
- **Fase 2, hint 2.** Bij c: kies een waarde die nooit het geheime getal kan zijn.
- **Fase 2, hint 3.** Zet boven de lus eerst `gok = ...`. Daaronder komt de regel met `while`, die eindigt op een dubbele punt.
- **Fase 3, hint 1.** Wanneer begint het tellen, en bij welke gebeurtenis komt er 1 bij?
- **Fase 3, hint 2.** Vergelijk met `totaal = 0` uit de vorige les. Waar stond die regel?
- **Fase 4, hint 1.** Wanneer mag de speler nog een keer raden? Noem allebei de dingen die dan waar zijn.
- **Fase 4, hint 2.** Begin met `while gok != geheim` en plak er met een woord de tweede vraag achter.
- **Fase 5, hint 1.** Wat moet bij een nieuw spel weer net zo zijn als aan het begin?
- **Fase 5, hint 2.** Zet boven alles `opnieuw = "j"`. Het hele spel komt ingesprongen onder een nieuwe `while`.
- **De verstopte fout, hint 1.** Welke eis controleert geen enkele test?
- **De verstopte fout, hint 2.** Kijk naar de regel met `randint`.
