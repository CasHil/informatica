# Werkblad E1.7: Adressen, namen en routes

Naam: ............................................  Klas: ..............

Alle adressen op dit blad zijn verzonnen voorbeeldadressen. Ze horen bij geen echte computer.

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Opdracht 1: een pakketje volgen

Vier routers A, B, C en D. Noor zit met haar laptop (198.51.100.25) achter router A. Elke router leest het begin van het adres in de regel Aan (de eerste drie getallen) en kijkt in zijn eigen tabel.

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

**a. (ik doe)** Een pakketje van Noor naar 192.0.2.40. Welke routers passeert het, in volgorde?

Route: ............................................

**b. (wij doen)** Een pakketje van Noor naar 203.0.113.80.

Route: ............................................

**c. (jij doet)** Het antwoord komt terug. Het begint bij router D en gaat naar 198.51.100.25.

Route: ............................................  Aantal routers: ........

**d. (extra)** Router C is uitgevallen. A heeft een reserveregel: voor 203.0.113 geef je het door aan B. Welke route neemt een pakketje van Noor naar 203.0.113.9 nu?

Route: ............................................

## Opdracht 2: adressen beoordelen (havo en vwo)

**a.** Is dit een geldig IPv4-adres? Zet een kruisje en schrijf waarom niet als het niet geldig is.

| Adres | geldig | niet geldig | waarom niet? |
| --- | --- | --- | --- |
| 192.0.2.255 | | | |
| 198.51.100.1.5 | | | |
| 203.0.113.256 | | | |
| 198.51.100.0 | | | |
| 192.0.2 | | | |

**b. (extra)** Hoeveel verschillende IPv4-adressen bestaan er? Schrijf de som op en het antwoord (rond af op miljarden).

**c.** Leg in één zin uit waarom er IPv6 bestaat.

## Opdracht 3: opzoeken bij DNS (havo en vwo)

Het DNS-boek van een school:

| naam | adres |
| --- | --- |
| example.com | 203.0.113.80 |
| www.example.nl | 198.51.100.25 |
| mail.example.nl | 198.51.100.26 |
| school.example.nl | 192.0.2.40 |
| spel.example.com | 203.0.113.9 |

**a.** Welk adres geeft DNS voor spel.example.com?

**b.** Welke naam hoort bij het adres 198.51.100.26?

**c.** Wat antwoordt DNS op de naam kantine.example.nl? Waarom?

**d.** Sam schrijft de naam example.com op zijn pakketje in plaats van het adres. Waarom weet R1 niet wat hij ermee moet? (alleen havo)

## Opdracht 4: een traceroute lezen (havo)

Een traceroute laat zien langs welke routers een pakketje gaat en hoe lang het duurt. Deze is verzonnen, met voorbeeldadressen. De tijd is de tijd tot dat punt, in milliseconden (ms).

```
 1   192.0.2.1        1 ms
 2   198.51.100.1     9 ms
 3   198.51.100.77   11 ms
 4   203.0.113.1     24 ms
 5   203.0.113.80    25 ms
```

**a.** Het doel is 203.0.113.80. Hoeveel routers staan er tussen de laptop en het doel?

**b.** Tussen welke twee regels groeit de tijd het meest? Hoeveel ms?

**c.** Welke regels hebben een adres dat begint met 198.51.100? Wat zegt dat over de route?

**d.** Welke twee regels hebben hetzelfde begin als het doel? Wat zegt dat?

## Opdracht 5: verder denken (vwo)

**a.** IPv4 gebruikt 32 bits per adres, IPv6 gebruikt 128 bits. Hoeveel keer zoveel adressen heeft IPv6 dan IPv4? Schrijf het als macht van 2 en geef een schatting met een macht van 10.

**b.** In het echt staat het DNS-boek niet op één computer. Sam wil www.example.nl opzoeken. Zet de stappen in de goede volgorde (nummer 1 tot en met 3):

- ( ) De server van example.nl antwoordt met het adres van www.example.nl.
- ( ) Sam vraagt aan een wortelserver naar www.example.nl. Die kent het niet, maar weet welke server .nl kent, en verwijst door.
- ( ) De server voor .nl weet niet het adres, maar wel welke server voor example.nl is. Hij verwijst door.

**c.** Geef twee redenen waarom één wereldwijd DNS-boek op één computer onhandig zou zijn.

## Opdracht 6: Python (extra, thuis)

(schrijven) Schrijf een functie `geldig_ipv4(adres)` die `True` teruggeeft als de tekst een geldig IPv4-adres is en anders `False`.

Hulp: `adres.split(".")` maakt een lijst van de stukken tussen de punten; `deel.isdigit()` is `True` als een stuk alleen uit cijfers bestaat; `int(deel)` maakt er een getal van.

Test met deze vijf adressen en schrijf op wat je functie teruggeeft:

| Adres | verwacht | jouw uitvoer |
| --- | --- | --- |
| "192.0.2.255" | True | |
| "198.51.100.1.5" | False | |
| "203.0.113.256" | False | |
| "192.0.2" | False | |
| "abc.0.2.1" | False | |
