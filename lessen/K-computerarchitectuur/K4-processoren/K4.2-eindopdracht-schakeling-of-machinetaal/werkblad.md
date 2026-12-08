# Werkblad K4.2: Eindopdracht computerarchitectuur

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Je kiest één van twee kanten: een **schakeling** (met poorten) of een **machinetaalprogramma** (voor de oefenmachine). Je bouwt twee versies van hetzelfde ontwerp, test ze, vergelijkt ze met getallen en legt uit welke je kiest voor welk apparaat. Je levert in: het ontwerp, de tests, de vergelijking en een verantwoording.

## Opdracht 1: twee verantwoordingen (in de les, in tweetallen)

Dezelfde schakeling, twee verantwoordingen.

*Verantwoording 1:* "Mijn schakeling werkt. Ik heb hem getest. Het was moeilijk, maar leuk."

*Verantwoording 2:* "Versie 1 heeft 5 poorten, versie 2 heeft 4, even diep. Voor een chip kies ik versie 2: minder poorten kost minder energie."

**a.** Wat kan een lezer in verantwoording 1 controleren? En wat niet?

.................................................................................................

**b.** En in verantwoording 2?

.................................................................................................

**c.** Welke geef je een hoger cijfer, en waarom? Welke drie dingen heeft de ene wat de andere mist?

.................................................................................................

## De opdrachten

Kies één opdracht. **Havo** kiest uit A1, A2, B1 en B2. **Vwo** kiest uit A2, A3, B2 en B3 en doet de uitbreiding bij het onderdeel "Twee versies". Een eigen idee mag, met mijn goedkeuring vóór mijlpaal 1.

### Kant A: een schakeling

Je mag AND, OR, NOT en XOR gebruiken, elk met twee ingangen (NOT met één). Een **poort** telt als 1. De **diepte** is het grootste aantal poorten dat een signaal achter elkaar passeert (de langste weg van een ingang naar de uitgang).

| code | opdracht | ingangen | rijen in de tabel |
| --- | --- | --- | --- |
| A1 | **Meerderheid van drie.** De uitgang is 1 als minstens twee van de drie ingangen A, B en C 1 zijn | 3 | 8 |
| A2 | **Gelijk.** Twee getallen van twee bits, P1 P0 en Q1 Q0. De uitgang is 1 als de twee getallen gelijk zijn | 4 | 16 |
| A3 | **Optellen.** Twee getallen van twee bits, P1 P0 en Q1 Q0. De uitgangen S2 S1 S0 zijn de som als drie bits (bijvoorbeeld 3 + 3 = 6 is 110) | 4 | 16 |

Wat je inlevert bij kant A:

1. de waarheidstabel (vooraf gemaakt, zelf uitgerekend);
2. de formule van versie 1 en van versie 2;
3. het schema van versie 1 (op papier of in de simulator van je school);
4. een Python-controle die voor elke rij nagaat of de schakeling klopt (sjabloon hieronder);
5. een tabel met het aantal poorten en de diepte van elke versie;
6. de verantwoording.

**Twee versies.** Versie 1 is je eerste ontwerp. Versie 2 is een andere schakeling met dezelfde tabel, bijvoorbeeld vereenvoudigd met de regels van K1, of met een XOR-poort in plaats van losse poorten. Tel poorten en diepte van beide. **Vwo-uitbreiding:** bij A2 en A3 bouw je een derde versie zonder XOR-poort (alleen AND, OR, NOT) en vergelijk je de drie.

**Python-sjabloon voor de controle (kant A).** Zet de tabel erin zoals jij hem vooraf hebt gemaakt (niet uit je schakeling gehaald), schrijf per versie een functie en laat hem alle rijen nalopen.

```python
def AND(a, b):
    return 1 if a == 1 and b == 1 else 0

def OR(a, b):
    return 1 if a == 1 or b == 1 else 0

def NOT(a):
    return 1 - a

def XOR(a, b):
    return 1 if a != b else 0

tabel = {                       # jouw tabel, uit je hoofd, niet uit je schakeling
    (0, 0, 0): 0, (0, 0, 1): 0, (0, 1, 0): 0, (0, 1, 1): 1,
    (1, 0, 0): 0, (1, 0, 1): 1, (1, 1, 0): 1, (1, 1, 1): 1,
}

def versie1(a, b, c):           # jouw schakeling, poort voor poort
    return OR(OR(AND(a, b), AND(b, c)), AND(a, c))

for naam, schakeling in [("versie 1", versie1)]:
    fouten = 0
    for rij, verwacht in tabel.items():
        uit = schakeling(*rij)
        if uit != verwacht:
            fouten += 1
            print(naam, "fout bij", rij, "verwacht", verwacht, "kreeg", uit)
    print(naam, "klaar:", fouten, "fouten in", len(tabel), "rijen")
```

Bij A2 en A3 heeft de tabel vier ingangen per rij, en bij A3 drie uitgangen: zet dan een rij `(p1, p0, q1, q0): (s2, s1, s0)` in de tabel en laat de functie drie getallen teruggeven.

### Kant B: een machinetaalprogramma

Je gebruikt de oefenmachine met `machine.py` (32 cellen). Zet je programma in cel 0 tot en met 19 en je gegevens in cel 20 en verder. Je programma toont de uitkomst met `TOON` en eindigt met `STOP`. Elke instructie kost één klokslag.

| code | opdracht | gegevens en uitkomst |
| --- | --- | --- |
| B1 | **Kassa met drie producten.** Een broodje kost 4, een drankje 3 en een koekje 2. Bereken het totaal voor een aantal van elk | broodjes in cel 20, drankjes in cel 21, koekjes in cel 22, totaal in cel 23 |
| B2 | **Vijf cellen omkeren.** Na afloop staan de vijf getallen in omgekeerde volgorde | de getallen in cel 20 tot en met 24; eventueel een tijdelijke cel 25 |
| B3 | **Minuten naar seconden.** Van minuten en seconden naar alleen seconden: 60 × minuten + seconden | minuten in cel 20, seconden in cel 21, totaal in cel 22; tijdelijke cellen 23 en 24 |

Wat je inlevert bij kant B:

1. het geheugenplan (wat staat in welke cel);
2. versie 1 en versie 2 in woorden en in getallen;
3. de tests (minstens vier testwaarden, met een randgeval, met vooraf uitgerekende uitkomsten; **vwo:** vijf testwaarden met twee randgevallen) en de uitkomsten van `machine.py`;
4. een spoortabel van één test, met de hand gemaakt en vergeleken met `draai(..., spoor=True)`;
5. een tabel met het aantal instructies en het aantal cellen van elke versie;
6. de verantwoording.

**Twee versies.** Versie 1 is je eerste programma. Versie 2 doet hetzelfde op een andere manier, bijvoorbeeld korter met een tijdelijke cel, of zonder tijdelijke cel. Tel instructies en cellen. **Vwo-uitbreiding:** voeg een eigen instructie toe aan `machine.py` (via `EXTRA`, zie het bestand), schrijf een derde versie met die instructie en vergelijk de klokslagen (zeg zelf hoeveel slagen jouw nieuwe instructie kost, en leg uit waarom). Bij B3 is versie 2 altijd de versie met een nieuwe instructie (bijvoorbeeld `MAAL n`: A wordt A × cel n, met opcode 10 zoals in K3.1).

**Python-sjabloon voor de tests (kant B).**

```python
from machine import draai

programma = """
LAAD 20
TEL 20
TEL 20
TEL 20
TEL 21
TEL 21
TEL 21
TEL 22
TEL 22
BEWAAR 23
TOON 23
STOP
"""

# (cellen vooraf, wat je verwacht op het scherm): reken de verwachting zelf uit, vooraf
tests = [
    ({20: 1, 21: 1, 22: 1}, 9),
    ({20: 0, 21: 0, 22: 0}, 0),
    ({20: 2, 21: 3, 22: 4}, 25),
]
for begin, verwacht in tests:
    m = draai(programma, begin)
    print("OK" if m.uitvoer == [verwacht] else "FOUT", begin, "verwacht", verwacht)
```

Bij B2 en B3 toon je niets maar kijk je in `m.cellen[20:25]`: vervang de controle door `m.cellen[20:25] == [5, 4, 3, 2, 1]`.

## Het planblad (mijlpaal 1)

| | Jouw plan |
| --- | --- |
| **1 Opdracht** (code en één zin) | |
| **2 Test vooraf** (de tabel, of minstens vier testwaarden met een randgeval en de uitkomst die je zelf hebt uitgerekend) | |
| **3 Twee versies** (wat is anders? wat tel je?) | Versie 1: ..... Versie 2: ..... |
| **4 Uren** (bouwen, tests, vergelijking, verantwoording, controle) | Bouwen ..... min, tests ..... min, vergelijking ..... min, tekst ..... min, controle ..... min |

Paraaf mijlpaal 1: ......................

## De mijlpalen

| # | Mijlpaal | Wanneer | Paraaf docent |
| --- | --- | --- | --- |
| 1 | Plan | in de les | |
| 2 | Ontwerp werkt en de tests staan | ............ (datum) | |
| 3 | Alles ingeleverd | ............ (datum) | |
| 4 | Gesprek over je werk (5 minuten) | ............ (datum en plek) | |

**Tijd.** Havo ongeveer 2 uur thuis, vwo ongeveer 3 uur. Plan terug vanaf de inleverdatum. Mijlpaal 2 is het halve werk.

## De verantwoording

Schrijf in deze volgorde. Een tot twee zinnen per regel is genoeg; gebruik je eigen woorden en getallen uit je eigen tabel.

1. **De opdracht.** Wat moest het ontwerp doen, en hoe weet je dat het klopt (welke tests)?
2. **Mijn twee versies.** Wat is anders tussen versie 1 en versie 2?
3. **De getallen.** Schakeling: poorten en diepte van elke versie. Programma: instructies en cellen van elke versie. (Vwo: ook de derde versie.)
4. **Mijn keuze.** Ik kies versie ... omdat ...
5. **Het apparaat en de grens.** Kies een apparaat van de feitenkaart van K4.1 (microcontroller, slim horloge, telefoon, laptop, server, supercomputer). Welke grens telt daar het zwaarst (energie, warmte, prijs)? Past jouw gekozen versie daarbij, en waarom?
6. **Het bewijs.** Noem de tests en wat ze lieten zien. Eén zin over wat niet (helemaal) werkt, als dat zo is.
7. **(vwo) Waar zou ik anders kiezen?** Noem een ander apparaat waar de andere versie beter is.

Zwakke argumenten ("het is mooier", "het was makkelijker") noem je niet als reden.

## Checklist voor het inleveren

- [ ] Het ontwerp draait en geeft bij elke test de uitkomst die ik vooraf had uitgerekend.
- [ ] Alle rijen van de tabel (schakeling) of minstens vier testwaarden met een randgeval (programma), met de uitkomsten erbij.
- [ ] Twee versies, met getallen (poorten en diepte, of instructies en cellen) naast elkaar.
- [ ] Een uitleg van één test: de waarde per draad, of een spoortabel.
- [ ] Vwo: de uitbreiding (derde versie).
- [ ] De verantwoording heeft regel 1 tot en met 6 (vwo ook 7).
- [ ] Mijn logboek is ingevuld.
- [ ] Ik kan elke poort of elke instructie van mijn ontwerp uitleggen.

## Waarop word je beoordeeld

Zeven onderdelen, samen 100 punten. Elk onderdeel krijgt een niveau van 0 tot en met 3; niveau 2 is wat ik van iedereen verwacht.

| # | Onderdeel | Punten |
| --- | --- | --- |
| 1 | Plan en test vooraf | 15 |
| 2 | Het ontwerp werkt | 25 |
| 3 | Tests | 15 |
| 4 | Uitleg van de werking | 10 |
| 5 | Twee versies vergeleken | 15 |
| 6 | Apparaat en grens | 10 |
| 7 | Uitleg in het gesprek | 10 |

Cijfer = 1 + 9 × (punten : 100). Alles op niveau 2 is een 7,0. Hoe zwaar het cijfer meetelt, staat in het PTA van je school.

## Regels over eigen werk

1. Hulp vragen om iets te begrijpen mag altijd: aan mij, een klasgenoot, de documentatie. Of daar ook een AI-hulp bij mag, zegt je docent.
2. Code, schema's en tekst van iemand anders of van een AI-hulp neem je niet over. Een kort stukje dat je hebt gevonden (hoogstens vijf regels) mag alleen met de bron in je logboek.
3. In het gesprek leg je uit wat je hebt gebouwd. Wie dat kan, heeft het zelf gemaakt.

## Logboek

| Datum | Wat ik deed | Hoe lang | Wat ik thuis doe |
| --- | --- | --- | --- |
| | | | |
| | | | |
| | | | |
| | | | |
