# Antwoorden L1.2: Netwerklagen: van kabel tot app

## Ontdekken

**a.** Regel 1 en 2. De router moet weten naar wie het pakketje gaat (regel 2) en welke buur de volgende is (regel 1). Regel 3 en 4 hoeft hij niet te lezen.
**b.** Regel 1: het pakketje gaat naar een nieuwe buur.
**c.** Regel 3 en 4. De poorten, het stuknummer en het bericht zijn voor de computers aan het eind. De routers hebben ze niet nodig.

Veelgemaakte fouten: regel 4 bij de router aankruisen (de router opent het bericht niet); regel 1 vergeten (de router moet weten welke buur het pakketje bracht en naar welke het gaat); bij b regel 2 noemen.

## Opdracht 1

**a.** (T1)

| regel | laag | protocol |
| --- | --- | --- |
| 1 | verbinding | wifi (of kabel) |
| 2 | internet | IP |
| 3 | transport | TCP |
| 4 | toepassing | HTTP |

**b.** (T1) Regel 1 en 2.

**c.** (T1) `Van router-school naar router-stad`.

**d.** (T1) Regel 2, 3 en 4.

Veelgemaakte fouten: regel 3 bij internet zetten (een poort lijkt op een adres), bij c regel 2 aanpassen in plaats van regel 1, en bij d regel 1 meetellen.

## Opdracht 2

**a.** (T1) De kop internet blijft gelijk: van 192.0.2.10 aan 198.51.100.7.

| sprong | kop verbinding | kop internet |
| --- | --- | --- |
| 1 | van laptop-Noor naar router-thuis | van 192.0.2.10 aan 198.51.100.7 |
| 2 | van router-thuis naar router-A | van 192.0.2.10 aan 198.51.100.7 |
| 3 | van router-A naar router-B | van 192.0.2.10 aan 198.51.100.7 |
| 4 | van router-B naar server-weer | van 192.0.2.10 aan 198.51.100.7 |

**b.** (T1) **4 keer**: één keer per sprong, door de laptop en door elk van de drie routers.

**c.** (T1) **0 keer**: de kop internet is bij Noor gemaakt en blijft zo tot de server.

Veelgemaakte fouten: 3 keer tellen (alleen de routers) of 5 (alle apparaten, ook de server); denken dat de routers hun eigen adres in de kop internet zetten.

## Opdracht 3

**a.** (R) Het mailprogramma.

**b.** (R) Het webprogramma.

**c.** (R) Het naamprogramma.

**d.** (T2) De muziekapp (poort 50400).

**e.** (R) In de kop transport.

Veelgemaakte fouten: bij e de kop internet noemen (adres en poort zijn niet hetzelfde); bij d de browser noemen omdat die "internet doet".

## Opdracht 4

**a.** (I) De kop verbinding gaat over de volgende buur, en elke router heeft andere buren. De kop internet gaat over de eindbestemming; die moet onderweg hetzelfde blijven, anders weet geen router meer waar het pakketje heen moet.

**b.** (T2) Alleen de laag verbinding: die krijgt een nieuwe manier om de kop verbinding te maken en te lezen.

**c.** (T2) Internet, transport en toepassing gebruiken alleen hun eigen kop. Ze merken niet hoe het pakketje naar de volgende buur gaat.

**d.** (I) De app hangt dan af van een laag die niet de laag toepassing is. Als er een nieuw soort verbinding komt, moet de app ook worden aangepast. Het idee van lagen is juist dat elke laag los te wisselen is.

## Opdracht 5

**a.** (T1)

```text
GET /over.html
198.51.100.7
80
```

**b.** (T1) De uitvoer hierboven klopt. Bij een afwijking: `uitpakken` haalt drie keer `"inhoud"` open, en `p["inhoud"]["aan"]` leest de kop internet.

**c.** (T2) Verander in `inpakken` `"poort_naar": 80` in `"poort_naar": 25`. De print geeft `25`.

**d.** (T2)

```python
def volgende_sprong(pakketje, van, naar):
    return {"van": van, "naar": naar, "inhoud": pakketje["inhoud"]}
```

**e.** (T1) De test print `router-thuis`, `router-aanbieder` en `GET /over.html`.

**f.** (vwo) (I)

```python
route = ["laptop-Sam", "router-thuis", "router-aanbieder", "server"]
pak = inpakken("GET /over.html")
print(pak["van"], "naar", pak["naar"], pak["inhoud"]["aan"])
for i in range(1, len(route) - 1):
    pak = volgende_sprong(pak, route[i], route[i + 1])
    print(pak["van"], "naar", pak["naar"], pak["inhoud"]["aan"])
```

Uitvoer:

```text
laptop-Sam naar router-thuis 198.51.100.7
router-thuis naar router-aanbieder 198.51.100.7
router-aanbieder naar server 198.51.100.7
```

De eerste sprong (laptop-Sam naar router-thuis) maakt `inpakken` al. Die print je vóór de lus, en daarom begint de lus bij 1.

**g.** (vwo) (I) Het adres `aan` verandert niet: de kop internet wordt onderweg nooit vervangen.

Veelgemaakte fouten: `pakketje["inhoud"]["van"]` gebruiken in plaats van `pakketje["van"]`; de nieuwe dictionary zonder `"inhoud"` maken; `range(len(route))` gebruiken en dan een `IndexError` krijgen.

## Opdracht 6

**a.** (T2)

| onze laag | lagen van het OSI-model |
| --- | --- |
| Verbinding | 1 en 2 (fysiek en datalink) |
| Internet | 3 (netwerk) |
| Transport | 4 (transport) |
| Toepassing | 5, 6 en 7 (sessie, presentatie en toepassing) |

**b.** (I) Het internet is gebouwd met de vier lagen van het TCP/IP-model; in de praktijk zitten sessie en presentatie in de toepassing zelf. Voor het begrijpen van het internet zijn vier lagen genoeg; de zeven lagen zijn vooral een leermodel.

## Opdracht 7

**a.** (I) Met de poort in de kop transport. De router houdt bij welk apparaat welke poort gebruikte. Deze router leest dus meer dan verbinding en internet.

**b.** (I) De router verandert op de heenweg een van de twee poorten in een vrij nummer. Hij onthoudt de oude en de nieuwe, en zet op de terugweg de oude terug. Dit heet NAPT, een vorm van NAT. Bron: P. Srisuresh & K. Egevang (2001), RFC 3022, sectie 2.2 (https://www.rfc-editor.org/rfc/rfc3022.txt).

Goed is elk idee waarbij de router iets onthoudt van de heenweg en op de terugweg de poort gebruikt.

## Exit-ticket

1. (R) Doel 1. Van buiten naar binnen: verbinding (wifi of kabel), internet (IP), transport (TCP), toepassing (HTTP). Goed is de volgorde en minstens twee protocollen. Veelgemaakte antwoorden: de volgorde van binnen naar buiten, of "router" en "server" als laag.
2. (T1) Doel 2. De kop verbinding is nieuw; de kop internet, de kop transport en het bericht blijven gelijk. Veelgemaakte antwoorden: "de kop internet" (het adres verandert niet) of "alles".
3. (T2) Doel 3. Omdat de lagen eronder zijn eigen werk doen: de app gebruikt alleen zijn eigen kop en merkt niet of het over wifi of een kabel gaat. Veelgemaakte antwoorden: "de app kent de verbinding" of "de router regelt alles".
4. Open vraag, geen label. Noteer wat leerlingen zeggen en gebruik het aan het begin van L1.3.
