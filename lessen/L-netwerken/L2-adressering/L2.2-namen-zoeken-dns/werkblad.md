# Werkblad L2.2: Namen zoeken: DNS

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Zo werkt het zoeken in alle opdrachten:

- Een naam lees je **van rechts naar links**. De resolver begint bij de wortelserver, dan de server van het topniveau (zoals `.example`), dan de server van het domein.
- Een loket geeft een **verwijzing** (naar een volgend loket) of een **adres**.
- Een resolver **onthoudt** wat hij leert, zo lang als de TTL zegt.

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

## Opdracht 1: zoeken in de loketten

**a.** Zoek `shop.bakkerij.example`. Begin bij loket P. Schrijf de loketten in volgorde en het adres op.

Volgorde: .......... Adres: ..............

**b.** Zoek `mail.fietsclub.example`.

Volgorde: .......... Adres: ..............

**c.** Zoek `www.bakkerij.test`. Wat gebeurt er? Welk loket kan niets met de naam, en wat meldt je browser dan?

**d.** Extra oefening, de eerste twee loketten staan er al. Zoek `www.bakkerij.example`.

Volgorde: P, R, .......... Adres: ..............

## Opdracht 2: tel de berichten

De resolver van school heeft een leeg geheugen. Tel elke vraag en elk antwoord apart, ook tussen jou en de resolver. Het zoeken van `www.fietsclub.example` kostte zo 8 berichten (4 vragen, 4 antwoorden).

**a.** Iemand vraagt `www.bakkerij.example`. Hoeveel berichten?

**b.** Direct daarna vraagt iemand anders dezelfde naam. Hoeveel berichten?

**c.** Daarna vraagt iemand `shop.bakkerij.example`. De resolver onthield dat loket U bij bakkerij.example hoort. Hoeveel berichten, en welke servers slaat hij over?

**d.** Daarna vraagt iemand `www.fietsclub.example`. De resolver kent loket R (voor .example) al. Hoeveel berichten?

## Opdracht 3: de TTL

Een resolver leert om **14:00** het adres van www.fietsclub.example: 203.0.113.50. De TTL is **600 seconden** (10 minuten). Om **14:03** krijgt de fietsclub het adres 203.0.113.60.

**a.** Vul in welk adres de resolver geeft.

| wie | vraagt om | krijgt |
| --- | --- | --- |
| Noor | 14:05 | |
| Daan | 14:09 | |
| Sam | 14:12 | |

**b.** Hoe laat is het adres bij deze resolver zeker overal bijgewerkt?

**c.** Waarom kan de resolver niet gewoon alle adressen voor altijd onthouden?

**d.** De fietsclub gaat morgen verhuizen en wil dat iedereen snel het nieuwe adres krijgt. Wat kan de fietsclub vandaag met de TTL doen? Wat is het nadeel?

## Opdracht 4: waarom niet één groot boek? (havo)

**a.** Noem twee problemen als alle namen van de wereld in één DNS-boek op één computer stonden. (Denk aan de wachtrij van les L1.4 en aan wat er gebeurt als die computer uitvalt.)

**b.** Welk probleem lost het geheugen van de resolver op?

## Opdracht 5: soorten antwoorden (vwo; havo extra)

Een domeinserver geeft niet alleen adressen. Elk antwoord heeft een soort.

**a.** Schrijf bij elke soort de letter van de betekenis.

| soort | letter |
| --- | --- |
| A | |
| AAAA | |
| NS | |
| MX | |
| CNAME | |

Betekenissen: **a** de mailserver van het domein; **b** welke server over het domein gaat (een verwijzing); **c** een IPv4-adres bij de naam; **d** een andere naam voor dezelfde computer; **e** een IPv6-adres bij de naam.

**b.** In de loketten van dit werkblad is `fietsclub` in loket R een verwijzing en `www` in loket T een adres. Welke soort is elk?

**c.** Een domeinserver antwoordt op `www.fietsclub.example`: "dat is een andere naam voor `webhost.fietsclub.example`". Wat moet de resolver nu nog doen voor hij jou een adres kan geven?

## Opdracht 6: Python (huiswerk)

Je hebt een computer met Python nodig. Dit programma is de resolver van de loketten. Je kent dictionaries uit D1.16.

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

**a.** (traceren) Voorspel wat het programma afdrukt. Voer het dan uit.

**b.** (schrijven) Voeg onder `servers` een regel `geheugen = {}` toe, en laat `zoek` eerst kijken of `naam in geheugen` staat (dan `return geheugen[naam]`) en na het zoeken `geheugen[naam] = server` doen. Roep `zoek("shop.bakkerij.example")` twee keer aan. Wat is nu anders aan de tweede aanroep?

**c.** (vwo, uitleggen) Hoe zorg je dat de resolver ook onthoudt welke server bij `fietsclub.example` hoort, zodat `mail.fietsclub.example` na `www.fietsclub.example` maar één vraag kost? Schrijf het in woorden.
