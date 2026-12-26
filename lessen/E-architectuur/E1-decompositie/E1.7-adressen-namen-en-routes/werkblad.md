# Werkblad E1.7: Adressen, namen en routes op internet

Naam: ............................................  Klas: ..............

**Dit leer je.** Je ontdekt hoe een pakketje op internet de juiste computer vindt.

De adressen op dit blad zijn voorbeeldadressen. Ze horen bij geen echte computer.

## Opdracht 1: volg een pakketje

Er zijn vier routers: A, B, C en D. Noor zit met haar laptop (198.51.100.25) achter router A.

> **Zo werkt een router.** Een router leest in de regel Aan alleen het begin van het adres: de eerste drie getallen. Hij zoekt dat begin op in zijn tabel en geeft het pakketje door aan wie daar staat. Staat er "bezorgen", dan is het pakketje bij zijn doel en levert de router het af. In het echt kan het begin korter of langer zijn.

| Tabel van A | | Tabel van B | |
| --- | --- | --- | --- |
| begint met | geef door aan | begint met | geef door aan |
| 198.51.100 | Noor | 192.0.2 | bezorgen |
| 192.0.2 | B | 198.51.100 | A |
| 203.0.113 | C | 203.0.113 | D |

| Tabel van C | | Tabel van D | |
| --- | --- | --- | --- |
| begint met | geef door aan | begint met | geef door aan |
| 203.0.113 | D | 203.0.113 | bezorgen |
| 198.51.100 | A | 198.51.100 | C |
| 192.0.2 | B | 192.0.2 | B |

**a.** Noor stuurt een pakketje naar 192.0.2.40. Langs welke routers gaat het, in volgorde?

Route: ............................................

**b.** Noor stuurt een pakketje naar 203.0.113.80. Langs welke routers gaat het?

Route: ............................................

**c.** Het antwoord gaat terug. Het begint bij router D en gaat naar 198.51.100.25. Langs welke routers gaat het?

Route: ............................................  Aantal routers: ........

**d. (extra)** Router C valt uit. A heeft daarom een reserveregel: voor 203.0.113 geeft hij het pakketje aan B. Langs welke routers gaat een pakketje van Noor naar 203.0.113.9 nu?

Route: ............................................

**e. (extra)** Alle routers werken weer. Verander één regel in één tabel, zodat een pakketje van Noor naar 203.0.113.9 rondjes blijft gaan.

..................................................................................................

## Opdracht 2: is dit een geldig adres?

Een IPv4-adres heeft vier getallen van 0 tot en met 255, met punten ertussen.

**a.** Zet een kruisje. Schrijf erbij waarom een adres niet geldig is.

| adres | geldig | niet geldig | waarom niet? |
| --- | --- | --- | --- |
| 192.0.2.255 | | | |
| 198.51.100.1.5 | | | |
| 203.0.113.256 | | | |
| 198.51.100.0 | | | |
| 192.0.2 | | | |

**b. (extra)** Hoeveel verschillende IPv4-adressen zijn er? Schrijf de som op en rond het antwoord af op miljarden.

..................................................................................................

**c.** Leg in één zin uit waarom er IPv6 bestaat.

..................................................................................................

## Opdracht 3: zoek op met DNS

Dit is het DNS-boek van een school:

| naam | adres |
| --- | --- |
| example.com | 203.0.113.80 |
| www.example.nl | 198.51.100.25 |
| mail.example.nl | 198.51.100.26 |
| school.example.nl | 192.0.2.40 |
| spel.example.com | 203.0.113.9 |

**a.** Welk adres geeft DNS voor spel.example.com? ........................

**b.** Welke naam hoort bij het adres 198.51.100.26? ........................

**c.** Wat antwoordt DNS op de naam kantine.example.nl? Waarom?

..................................................................................................

**d.** Sam zet de naam example.com op zijn pakketje in plaats van het adres. Waarom weet een router dan niet wat hij ermee moet?

..................................................................................................

## Opdracht 4: lees een traceroute (havo)

Een traceroute laat zien langs welke routers een pakketje gaat en hoe lang dat duurt. Achter elke regel staat de tijd tot dat punt, in milliseconden (ms).

In deze les geldt: beginnen twee adressen met dezelfde drie getallen, dan horen ze bij hetzelfde netwerk.

```
 1   192.0.2.1        1 ms
 2   198.51.100.1     9 ms
 3   198.51.100.77   11 ms
 4   203.0.113.1     24 ms
 5   203.0.113.80    25 ms
```

**a.** Het doel is 203.0.113.80. Hoeveel routers zitten er tussen de laptop en het doel? ........

**b.** Tussen welke twee regels neemt de tijd het meest toe? Met hoeveel ms?

Tussen regel ........ en ........, met ........ ms.

**c.** Welke twee routers horen bij hetzelfde netwerk? Is dat het netwerk van de laptop, van het doel of geen van beide? De laptop zit achter router 1.

..................................................................................................

**d.** Regel 5 is het doel. Welke router zit in hetzelfde netwerk als het doel? Wat doet die router met het pakketje?

..................................................................................................

## Opdracht 5: reken en denk verder (vwo)

**a.** Een IPv4-adres heeft 32 bits, een IPv6-adres 128 bits. Hoeveel keer zoveel adressen heeft IPv6? Schrijf het als macht van 2 en schat het daarna als macht van 10. Tip: 2¹⁰ is ongeveer 10³.

..................................................................................................

**b.** In het echt staat het DNS-boek niet op één computer. Sam zoekt www.example.nl op. Zet de stappen op volgorde: schrijf 1, 2 of 3 tussen de haakjes.

- ( ) De server van example.nl antwoordt met het adres van www.example.nl.
- ( ) Sam vraagt een wortelserver (de bovenste DNS-server) naar www.example.nl. Die kent het adres niet, maar verwijst hem door naar de server van .nl.
- ( ) De server van .nl kent het adres ook niet, maar verwijst hem door naar de server van example.nl.

**c.** Geef twee redenen waarom één DNS-boek voor de hele wereld op één computer onhandig zou zijn.

..................................................................................................

..................................................................................................

## Opdracht 6: controleer een adres in Python

Zonder Python: voorspel a en schrijf b op papier.

Deze functie controleert alleen of er vier stukken zijn:

```python
def geldig_ipv4(adres):
    delen = adres.split(".")
    return len(delen) == 4
```

> **Handig in Python.** `adres.split(".")` maakt een lijst van de stukken tussen de punten. `deel.isdigit()` is `True` als een stuk alleen uit cijfers bestaat. `int(deel)` maakt er een getal van.

**a.** Wat geven `geldig_ipv4("192.0.2")` en `geldig_ipv4("203.0.113.256")`? Schrijf eerst je voorspelling op. Typ de functie daarna over en controleer.

**b.** Pas de functie aan, zodat elk stuk uit cijfers bestaat en hoogstens 255 is. Een adres is dan alleen `True` als het een geldig IPv4-adres is.

**c.** Test je functie met deze vijf adressen:

| adres | verwacht | jouw uitvoer |
| --- | --- | --- |
| "192.0.2.255" | True | |
| "198.51.100.1.5" | False | |
| "203.0.113.256" | False | |
| "192.0.2" | False | |
| "abc.0.2.1" | False | |

**d.** Bestaat er een adres dat jouw functie goedkeurt, maar dat jij vreemd vindt? Zoek er een en leg uit wat je vreemd vindt.

..................................................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Welke router heeft het pakketje nu? Kijk alleen in zijn tabel.
- **Opdracht 1, hint 2.** Voor a: het adres begint met 192.0.2. In de tabel van A staat daarbij B.
- **Opdracht 2, hint 1.** Tel eerst de getallen. Kijk daarna of elk getal in een byte past.
- **Opdracht 2, hint 2.** Bij b: hoeveel keuzes heeft elk van de vier getallen?
- **Opdracht 3, hint 1.** Zoek eerst de juiste rij in het DNS-boek. Lees dan de andere kolom.
- **Opdracht 3, hint 2.** Bij d: wat staat er in de eerste kolom van een routetabel?
- **Opdracht 4, hint 1.** Elke regel is een apparaat op de weg. Welke regel is het doel?
- **Opdracht 4, hint 2.** Bij b: reken per regel uit hoeveel ms erbij komt. Van regel 1 naar 2 is dat 8 ms.
- **Opdracht 5, hint 1.** Bij a: deel twee machten van 2 op elkaar. Wat doe je dan met de exponenten?
- **Opdracht 5, hint 2.** Bij b: wie kan Sam alleen doorverwijzen, en wie weet het echt?
- **Opdracht 6, hint 1.** Wat moet voor elk stuk apart waar zijn? Denk aan een lus.
- **Opdracht 6, hint 2.** Loop met `for deel in delen:` door de stukken. Kijk eerst of `deel.isdigit()` waar is.
- **Opdracht 6, hint 3.** Bij d: wat controleert jouw functie niet? Kijk naar hoe je een getal kunt schrijven.
