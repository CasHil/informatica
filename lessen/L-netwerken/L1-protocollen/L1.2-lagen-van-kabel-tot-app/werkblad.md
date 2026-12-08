# Werkblad L1.2: Lagen, van kabel tot app

Naam: ............................................  Klas: ..............

Alle namen, adressen en berichten op dit blad zijn verzonnen. De IP-adressen komen uit de reeksen die voor voorbeelden bestaan (192.0.2.x en 198.51.100.x).

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Ontdekken: wie leest welke regel? (doe pas mee als de docent het zegt)

Sam stuurt dit pakketje. Het gaat via router-thuis naar een server.

```text
1  Van laptop-Sam naar router-thuis
2  Van 192.0.2.10 aan 198.51.100.7
3  Poort 50312 naar poort 80, stuk 1 van 3
4  GET /over.html
```

1. Welke regels heeft router-thuis nodig om het pakketje door te sturen? Zet een kruis: regel 1 ☐  regel 2 ☐  regel 3 ☐  regel 4 ☐
2. Het pakketje komt bij de volgende router. Welke regel is nu anders? Regel ........
3. Welke regels zijn alleen voor de computers aan het eind, niet voor de routers? Regel ........ en regel ........

## De vier lagen (nodig bij alle opdrachten)

De kop van de laag staat bovenaan, het bericht zit binnenin. Een laag leest alleen zijn eigen kop.

| laag | protocol | de kop bevat |
| --- | --- | --- |
| Verbinding | wifi of kabel | van en naar de volgende buur |
| Internet | IP | van en aan: het adres |
| Transport | TCP | poorten en stuknummer |
| Toepassing | HTTP | het bericht zelf |

Een router leest verbinding en internet. Een computer aan het eind pakt alle lagen uit, van buiten naar binnen.

## Opdracht 1: wie leest wat?

Yara stuurt dit pakketje van haar telefoon via router-school naar een server.

```text
1  Van telefoon-Yara naar router-school
2  Van 192.0.2.44 aan 198.51.100.9
3  Poort 49730 naar poort 80, stuk 2 van 5
4  GET /nieuws.html
```

**a.** Zet bij elke regel de laag en het protocol.

| regel | laag | protocol |
| --- | --- | --- |
| 1 | | |
| 2 | | |
| 3 | | |
| 4 | | |

**b.** Welke regels leest router-school? Regel ........

**c.** Het pakketje gaat daarna naar router-stad. Schrijf regel 1 zoals die dan is:

..................................................................

**d.** Welke regels zijn dan nog precies hetzelfde als bij Yara? Regel ........

## Opdracht 2: een reis met drie routers (havo)

Noor stuurt een pakketje van haar laptop naar een server. De route: laptop-Noor, router-thuis, router-A, router-B, server-weer. Het adres van Noor is 192.0.2.10, dat van de server 198.51.100.7.

**a.** Vul voor elke sprong de kop verbinding in en zeg wat de kop internet is.

| sprong | kop verbinding | kop internet |
| --- | --- | --- |
| 1 | | |
| 2 | | |
| 3 | | |
| 4 | | |

**b.** Hoeveel keer is de kop verbinding gemaakt? ........ Hoeveel keer is de kop internet vervangen? ........

## Opdracht 3: poorten (iedereen)

De server draait drie programma's: het webprogramma (poort 80), het mailprogramma (poort 25) en het naamprogramma (poort 53).

**a.** Welk programma krijgt een stuk met poort 25? ......................

**b.** Welk programma krijgt een stuk met poort 80? ......................

**c.** Een stuk komt aan met poort 53. Welk programma krijgt het? ......................

**d.** Op de laptop van Sam draaien de browser (poort 50312) en een muziekapp (poort 50400). Het antwoord van de server komt binnen met poort 50400. Welke app krijgt het? ......................

**e.** In welke kop staan de poorten? ......................

## Opdracht 4: redeneren (vwo)

**a.** Waarom verandert de kop verbinding bij elke sprong, terwijl de kop internet gelijk blijft?

**b.** Er komt een nieuw soort verbinding, bijvoorbeeld via een satelliet. Welke laag moet worden aangepast zodat de apps ermee werken? Leg uit.

**c.** Een fabrikant maakt een app die in de toepassingslaag kijkt of je wifi of een kabel gebruikt, en daar zijn gedrag op aanpast. Welk probleem veroorzaakt dat voor het idee van lagen?

## Opdracht 5: inpakken en uitpakken in Python (huiswerk)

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

**a. (traceren)** Wat staat er op het scherm? Voorspel eerst, controleer daarna op de computer.

```python
p = inpakken("GET /over.html")
print(uitpakken(p))
print(p["inhoud"]["aan"])
print(p["inhoud"]["inhoud"]["poort_naar"])
```

**b. (schrijven)** Schrijf `volgende_sprong(pakketje, van, naar)`. Ze geeft een pakketje terug met een nieuwe kop verbinding (`van` en `naar`) en dezelfde inhoud erbinnen. Test: `q = volgende_sprong(p, "router-thuis", "router-aanbieder")` en print `q["van"]`, `q["naar"]` en `uitpakken(q)`.

**c. (vwo, schrijven)** Een lijst `route = ["laptop-Sam", "router-thuis", "router-aanbieder", "server"]` beschrijft de reis. Gebruik een `for`-lus die het pakketje van `inpakken` langs de routers laat gaan met `volgende_sprong`, en print bij elke sprong de kop verbinding en het adres `aan`. Wat valt je op aan het adres?

## Opdracht 6: zeven lagen (vwo, extra voor havo)

Boeken tonen vaak een model met zeven lagen (het OSI-model): 1 fysiek, 2 datalink, 3 netwerk, 4 transport, 5 sessie, 6 presentatie, 7 toepassing.

**a.** Welke lagen uit dit model passen bij onze laag verbinding, internet, transport en toepassing?

**b.** Waarom zou een vak over internet met vier lagen kunnen werken?
