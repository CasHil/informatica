# Werkblad L2.2: DNS: van een naam naar een IP-adres

Naam: ............................................  Klas: ..............

**Dit leer je.** Je zoekt uit hoe je computer het adres van een website vindt.

> **Zo zoek je een naam op.** Lees de naam **van rechts naar links**. De **resolver** is de server die voor jou de naam opzoekt. Hij vraagt eerst de wortelserver, dan de server van het topniveau (zoals `.example`), dan de server van het domein. Elk loket geeft een **verwijzing** naar een volgend loket of een **adres**. De resolver **onthoudt** wat hij leert, zo lang als de TTL zegt (de TTL is de tijd dat hij een antwoord mag onthouden).

## De loketten

| loket P (voor alle namen) | | loket R (voor .example) | |
| --- | --- | --- | --- |
| .example | loket R | fietsclub | loket T |
| .test | loket S | bakkerij | loket U |

| loket S (voor .test) | | loket T (voor fietsclub.example) | |
| --- | --- | --- | --- |
| klas | loket V | www | 203.0.113.50 |
| | | mail | 203.0.113.51 |

| loket U (voor bakkerij.example) | |
| --- | --- |
| www | 198.51.100.20 |
| shop | 198.51.100.21 |

## Opdracht 1: zoek namen op in de loketten

**a.** Zoek `shop.bakkerij.example` op, te beginnen bij loket P. Schrijf de loketten in volgorde en het adres op.

Volgorde: .......... Adres: ..............

**b.** Zoek `mail.fietsclub.example` op.

Volgorde: .......... Adres: ..............

**c.** Zoek `www.bakkerij.test` op.

Hier stopt het zoeken: loket .......... Je browser meldt: ......................................

**d.** Zoek `www.bakkerij.example` op. De eerste twee loketten staan er al.

Volgorde: P, R, .......... Adres: ..............

## Opdracht 2: tel de berichten

De resolver van school heeft een leeg geheugen. Tel elke vraag en elk antwoord apart, ook tussen jou en de resolver. Het zoeken van `www.fietsclub.example` kostte zo 8 berichten (4 vragen, 4 antwoorden).

**a.** Het geheugen is weer leeg. Iemand vraagt `www.bakkerij.example`. Hoeveel berichten zijn dat? ........

**b.** Direct daarna vraagt iemand anders dezelfde naam. Hoeveel berichten zijn dat? ........

**c.** Daarna vraagt iemand `shop.bakkerij.example`. De resolver onthield dat loket U bij bakkerij.example hoort. Hoeveel berichten zijn dat? ........

Servers die hij overslaat: ......................................

**d.** (vwo) Daarna vraagt iemand `www.fietsclub.example`. De resolver kent loket R (voor .example) al. Hoeveel berichten zijn dat? ........

## Opdracht 3: zoek uit wat de TTL doet

Een resolver leert om **14:00** het adres van www.fietsclub.example: 203.0.113.50. De TTL is **600 seconden** (10 minuten). Om **14:03** krijgt de fietsclub het adres 203.0.113.60.

**a.** Vul in welk adres de resolver geeft.

| wie | vraagt om | krijgt |
| --- | --- | --- |
| Noor | 14:05 | |
| Daan | 14:09 | |
| Sam | 14:12 | |

**b.** Vanaf hoe laat geeft deze resolver zeker het nieuwe adres? ........

**c.** Leg uit waarom de resolver niet alle adressen voor altijd onthoudt.

..............................................................................

De fietsclub gaat morgen verhuizen en wil dat iedereen snel het nieuwe adres krijgt.

**d.** (extra) Schrijf op wat de fietsclub vandaag met de TTL kan doen.

..............................................................................

**e.** (extra) Noem een nadeel daarvan.

..............................................................................

## Opdracht 4: leg uit waarom DNS niet één groot boek is (havo)

**a.** Stel dat alle namen van de wereld op één computer staan. Noem twee problemen.

1. ........................................................................

2. ........................................................................

**b.** Schrijf op welk probleem het geheugen van de resolver oplost.

..............................................................................

## Opdracht 5: herken soorten antwoorden (vwo)

Een domeinserver geeft niet alleen adressen. Elk antwoord heeft een soort.

**a.** Schrijf bij elke soort de letter van de betekenis.

| soort | letter |
| --- | --- |
| A | |
| AAAA | |
| NS | |
| MX | |
| CNAME | |

NS is name server, MX is mail exchange, CNAME is canonical name (de echte naam).

Betekenissen: **a** de mailserver van het domein; **b** welke server over het domein gaat (een verwijzing); **c** een IPv4-adres bij de naam; **d** een andere naam voor dezelfde computer; **e** een IPv6-adres bij de naam (een nieuwer, langer soort adres).

**b.** In de loketten van dit werkblad is `fietsclub` in loket R een verwijzing en `www` in loket T een adres. Schrijf bij allebei de soort op.

**c.** Een domeinserver antwoordt op `www.fietsclub.example`: "dat is een andere naam voor `webhost.fietsclub.example`". Wat moet de resolver nu nog doen voor hij jou een adres kan geven?

..............................................................................

## Opdracht 6: bouw een resolver in Python (thuis)

Je hebt een computer met Python nodig. Dit programma is de resolver van de loketten. Je kent dictionaries uit de kernlessen over programmeren.

```python
servers = {
    "wortel": {"example": "server_example", "test": "server_test"},
    "server_example": {"fietsclub.example": "server_fietsclub", "bakkerij.example": "server_bakkerij"},
    "server_test": {"klas.test": "server_klas"},
    "server_fietsclub": {"www.fietsclub.example": "203.0.113.50", "mail.fietsclub.example": "203.0.113.51"},
    "server_bakkerij": {"www.bakkerij.example": "198.51.100.20", "shop.bakkerij.example": "198.51.100.21"},
}

def zoek(naam):
    server = "wortel"
    while server in servers:
        volgende = None
        for sleutel in servers[server]:
            if naam.endswith(sleutel):
                volgende = servers[server][sleutel]
        print(server, "wijst naar", volgende)
        if volgende is None:
            return None
        server = volgende
    return server

print(zoek("shop.bakkerij.example"))
print(zoek("www.bakkerij.test"))
```

De test `naam.endswith(sleutel)` is waar als de naam op die sleutel eindigt.

**a.** Schrijf op welke regels het programma volgens jou afdrukt.

**b.** Voer het programma uit en vergelijk de uitvoer met je voorspelling.

**c.** Geef de resolver een geheugen. Zet onder `servers` de regel `geheugen = {}`. Laat `zoek` eerst kijken of `naam in geheugen` staat (dan `return geheugen[naam]`), en laat het na het zoeken `geheugen[naam] = server` doen.

**d.** Roep `zoek("shop.bakkerij.example")` twee keer aan. Wat is anders aan de tweede aanroep?

**e.** (vwo) De resolver moet ook onthouden welke server bij `fietsclub.example` hoort. Dan kost `mail.fietsclub.example` na `www.fietsclub.example` maar één vraag. Beschrijf in woorden hoe je dat bouwt.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Kijk bij loket P alleen naar het laatste stuk van de naam.
- **Opdracht 1, hint 2.** Ga naar het loket dat de regel noemt. Kijk daar naar het stuk links daarvan.
- **Opdracht 2, hint 1.** Teken per bericht een pijl: van wie naar wie gaat het?
- **Opdracht 2, hint 2.** Schrijf eerst op welke servers de resolver nog moet vragen. Tel daarna ook de berichten tussen jou en de resolver.
- **Opdracht 3, hint 1.** Reken uit tot hoe laat de resolver het adres van 14:00 mag onthouden.
- **Opdracht 3, hint 2.** Kijk per persoon: vraagt die vóór of na die tijd?
- **Opdracht 4, hint 1.** Denk aan de volle rij in een router, uit de les over drukte.
- **Opdracht 4, hint 2.** Wie heeft er last van die ene computer, en wanneer?
- **Opdracht 5, hint 1.** Kijk in de loketten welke antwoorden je verder sturen en welke een adres geven.
- **Opdracht 5, hint 2.** Heeft de resolver na het antwoord bij c al een getal met punten?
- **Opdracht 6, hint 1.** Speel de `while` na op papier. Wat zit er na elke ronde in `server`?
- **Opdracht 6, hint 2.** Bij c: de eerste regel in `zoek` is een `if`. De opslagregel komt vlak vóór de laatste `return`.
