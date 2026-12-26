# Werkblad L1.2: Netwerklagen: van kabel tot app

Naam: ............................................  Klas: ..............

**Dit leer je.** Je ziet wat er op een pakketje staat en wie dat onderweg leest.

## Ontdekken: wie leest welke regel?

Begin pas als je docent het zegt. Werk samen met je buur.

Sam stuurt dit pakketje. Het gaat via router-thuis naar een server.

```text
1  Van laptop-Sam naar router-thuis
2  Van 192.0.2.10 aan 198.51.100.7
3  Poort 50312 naar poort 80, stuk 1 van 3
4  GET /over.html
```

**a.** Zet een kruis bij de regels die router-thuis nodig heeft om het pakketje door te sturen.

regel 1 ☐  regel 2 ☐  regel 3 ☐  regel 4 ☐

**b.** Het pakketje komt bij de volgende router. Welke regel is nu anders? Regel ........

**c.** Welke twee regels zijn alleen voor de computers aan het begin en het eind, niet voor de routers? Regel ........ en regel ........

## De vier lagen

Je hebt deze tabel bij alle opdrachten nodig. De kop van de buitenste laag staat bovenaan; het bericht zit binnenin. Een laag leest alleen zijn eigen kop.

| laag | protocol | de kop bevat |
| --- | --- | --- |
| Verbinding | wifi of kabel | van en naar: de volgende buur |
| Internet | IP | van en aan: het adres |
| Transport | TCP | poorten en stuknummer |
| Toepassing | HTTP | het bericht zelf |

Een router leest verbinding en internet. De computer aan het eind pakt alle lagen uit, van buiten naar binnen.

## Opdracht 1: Wijs aan wie wat leest

Yara stuurt dit pakketje van haar telefoon via router-school naar een server.

```text
1  Van telefoon-Yara naar router-school
2  Van 192.0.2.44 aan 198.51.100.9
3  Poort 49730 naar poort 80, stuk 2 van 5
4  GET /nieuws.html
```

**a.** Schrijf bij elke regel de laag en het protocol.

| regel | laag | protocol |
| --- | --- | --- |
| 1 | | |
| 2 | | |
| 3 | | |
| 4 | | |

**b.** Welke regels leest router-school? Regel ........

**c.** Router-school stuurt het pakketje naar router-stad. Schrijf regel 1 op zoals die dan is.

..................................................................

**d.** Welke regels zijn dan nog precies hetzelfde als bij Yara? Regel ........

## Opdracht 2: Volg een reis langs drie routers (havo)

Noor stuurt een pakketje van haar laptop naar een server. De route is: laptop-Noor, router-thuis, router-A, router-B, server-weer. Het adres van Noor is 192.0.2.10, dat van de server 198.51.100.7. Een sprong is één stuk van de reis, van het ene apparaat naar het volgende: sprong 1 gaat van laptop-Noor naar router-thuis.

**a.** Vul de tabel in.

| sprong | kop verbinding | kop internet |
| --- | --- | --- |
| 1 | | |
| 2 | | |
| 3 | | |
| 4 | | |

**b.** Hoe vaak is er een nieuwe kop verbinding gemaakt? ........

**c.** Hoe vaak is de kop internet vervangen? ........

## Opdracht 3: Zoek het programma bij een poort

De server draait drie programma's: het webprogramma (poort 80), het mailprogramma (poort 25) en het naamprogramma (poort 53).

**a.** Welk programma krijgt een stuk met poort 25? ......................

**b.** Welk programma krijgt een stuk met poort 80? ......................

**c.** Welk programma krijgt een stuk met poort 53? ......................

**d.** Op de laptop van Sam draaien de browser (poort 50312) en een muziekapp (poort 50400). Het antwoord van de server komt binnen met poort 50400. Welke app krijgt het? ......................

**e.** In welke kop staan de poorten? ......................

## Opdracht 4: Redeneer over de lagen (vwo)

**a.** Leg uit waarom de kop verbinding bij elke sprong verandert, terwijl de kop internet gelijk blijft.

.................................................................................................

**b.** Er komt een nieuw soort verbinding, bijvoorbeeld via een satelliet. Welke laag moet worden aangepast zodat de apps ermee werken? ......................

**c.** Leg uit waarom de andere lagen niet hoeven te veranderen.

.................................................................................................

**d.** Een app kijkt of je wifi of een kabel gebruikt, en past zich daarop aan. Leg uit welk probleem dat geeft voor het idee van lagen.

.................................................................................................

## Opdracht 5: Pak een pakketje in en uit met Python

Een pakketje is een dictionary in een dictionary in een dictionary. De buitenste kop is de verbinding.

```python
def inpakken(bericht):
    transport = {"poort_van": 50312, "poort_naar": 80, "stuk": "1 van 1", "inhoud": bericht}
    internet = {"van": "192.0.2.10", "aan": "198.51.100.7", "inhoud": transport}
    verbinding = {"van": "laptop-Sam", "naar": "router-thuis", "inhoud": internet}
    return verbinding

def uitpakken(pakketje):
    return pakketje["inhoud"]["inhoud"]["inhoud"]
```

**a.** Voorspel wat er op het scherm komt.

```python
p = inpakken("GET /over.html")
print(uitpakken(p))
print(p["inhoud"]["aan"])
print(p["inhoud"]["inhoud"]["poort_naar"])
```

.................................................................................................

**b.** Controleer je voorspelling op de computer. Wijs bij elk antwoord dat anders is dan je voorspelling de regel in `inpakken` aan die dat antwoord maakt.

**c.** Pas `inpakken` aan: het pakketje gaat nu naar poort 25 (mail). Print daarna de poort met `print(p["inhoud"]["inhoud"]["poort_naar"])`.

**d.** Schrijf een functie `volgende_sprong(pakketje, van, naar)`. Die geeft een pakketje terug met een nieuwe kop verbinding (`van` en `naar`) en dezelfde inhoud.

**e.** Test je functie met `q = volgende_sprong(p, "router-thuis", "router-aanbieder")`. Print `q["van"]`, `q["naar"]` en `uitpakken(q)`.

**f.** (vwo) De lijst `route = ["laptop-Sam", "router-thuis", "router-aanbieder", "server"]` beschrijft de reis. Schrijf een `for`-lus die het pakketje van `inpakken` met `volgende_sprong` langs de route stuurt. Print bij elke sprong de kop verbinding en het adres `aan`.

**g.** (vwo) Wat valt je op aan het adres `aan`?

.................................................................................................

## Opdracht 6: Vergelijk met zeven lagen (vwo)

Boeken tonen vaak een model met zeven lagen, het OSI-model: 1 fysiek, 2 datalink, 3 netwerk, 4 transport, 5 sessie, 6 presentatie, 7 toepassing.

**a.** Schrijf bij elk van onze vier lagen welke lagen van het OSI-model erbij passen.

| onze laag | lagen van het OSI-model |
| --- | --- |
| Verbinding | |
| Internet | |
| Transport | |
| Toepassing | |

**b.** Leg uit waarom je het internet ook met vier lagen kunt beschrijven.

.................................................................................................

## Opdracht 7: Eén adres voor het hele huis (extra)

Thuis hebben de telefoon en de laptop naar buiten toe vaak samen één adres. De server stuurt een antwoord naar dat adres. Het komt aan bij router-thuis.

**a.** Bedenk hoe de router kan weten of het voor de telefoon of de laptop is. Welke kop heeft hij daarvoor nodig?

.................................................................................................

**b.** De telefoon en de laptop kiezen toevallig dezelfde poort, 50312. Bedenk een oplossing voor de router.

.................................................................................................

.................................................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Leg de tabel met de vier lagen naast het pakketje. Kijk in de derde kolom.
- **Opdracht 1, hint 2.** Bij c: welk stukje van de reis begint nu, en bij welk apparaat?
- **Opdracht 2, hint 1.** Teken de route als een rij van vijf apparaten. Een sprong is één streep ertussen.
- **Opdracht 2, hint 2.** Kijk bij elke sprong: wie stuurt het, en wie krijgt het?
- **Opdracht 3, hint 1.** Kijk naar de poorten boven vraag a en in de vraag zelf.
- **Opdracht 4, hint 1.** Kijk in de tabel wat er in de kop verbinding staat en wat in de kop internet.
- **Opdracht 4, hint 2.** Bij c: welke kop leest elke laag?
- **Opdracht 5, hint 1.** Lees `inpakken` van onder naar boven. Welke dictionary zit om welke heen?
- **Opdracht 5, hint 2.** Bij d: je maakt een nieuwe dictionary met drie sleutels, net als in `inpakken`.
- **Opdracht 5, hint 3.** Bij f: neem twee namen na elkaar uit `route`. Wie maakt de eerste sprong al?
- **Opdracht 6, hint 1.** Begin met de lagen die bij naam op elkaar lijken.
- **Opdracht 7, hint 1.** Wat staat er verder op een pakketje, behalve het adres?
- **Opdracht 7, hint 2.** Volg een pakketje naar de server en het antwoord terug. Op welke momenten heeft de router het in handen?
