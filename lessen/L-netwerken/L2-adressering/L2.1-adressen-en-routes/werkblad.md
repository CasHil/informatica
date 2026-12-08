# Werkblad L2.1: Adressen en routes

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Drie dingen die je nodig hebt:

- Een adres met streep, zoals `10.4.8.77/22`, heeft een **netwerkdeel** (de eerste 22 bits) en een **apparaatdeel** (de rest).
- Het aantal adressen in een netwerk is 2 tot de macht (32 min n).
- Bij een lengte van 8, 16 of 24 bits is het netwerkdeel het eerste, de eerste twee of de eerste drie getallen.

## Opdracht 1: de route kiezen

De router van Noors school heeft vier regels.

| begin | lengte | geef door aan |
| --- | --- | --- |
| 0.0.0.0 | /0 | R1 |
| 10.0.0.0 | /8 | R2 |
| 10.4.0.0 | /16 | R3 |
| 10.4.8.0 | /24 | R4 |

**a.** Pakketje voor 10.4.8.200. Welke regels passen? Welke wint?

Passende regels: ................ Gaat naar: ........

**b.** Pakketje voor 10.4.9.1.

Passende regels: ................ Gaat naar: ........

**c.** Nog drie. De eerste is ingevuld.

| bestemming | passende regels | gaat naar |
| --- | --- | --- |
| 10.4.8.9 | /0, /8, /16, /24 | R4 |
| 10.5.5.5 | | |
| 198.51.100.77 | | |
| 10.4.200.200 | | |

## Opdracht 2: hoe groot is een netwerk?

**a.** Vul in.

| lengte | bits voor het apparaat | aantal adressen |
| --- | --- | --- |
| /24 | 8 | 256 |
| /22 | | |
| /29 | | |
| /16 | | |

**b.** Welke lengte kies je, zo klein mogelijk, voor 2000 apparaten? En voor 200 apparaten? Schrijf je rekenwerk op.

**c.** (extra) Waarom geef je een gezin met 6 apparaten niet gewoon /8?

**d.** (extra) In je instellingen staat een subnetmasker: `255.255.255.0`. Dat is dezelfde streep als /24 (24 bits aan). Welke lengte hoort bij `255.255.0.0`? En bij `255.0.0.0`?

## Opdracht 3: buren of niet?

Sam heeft het adres `192.168.5.20` met lengte /24. De router van het netwerk is `192.168.5.1`.

**a.** Wat is het netwerkdeel van Sams adres? ................

**b.** Zet een kruisje: direct bezorgen of naar de router?

| bestemming | direct | naar de router |
| --- | --- | --- |
| 192.168.5.130 | | |
| 192.168.50.20 | | |
| 203.0.113.80 | | |
| 192.168.5.1 | | |

**c.** Het netwerk heeft nu lengte /16 in plaats van /24. Wat is dan het netwerkdeel? Welke bestemming uit b verandert van antwoord?

## Opdracht 4: een grotere tabel (havo)

Een router heeft vijf regels.

| begin | lengte | geef door aan |
| --- | --- | --- |
| 0.0.0.0 | /0 | R1 |
| 172.16.0.0 | /16 | R2 |
| 172.16.4.0 | /24 | R3 |
| 192.168.0.0 | /16 | R4 |
| 192.168.10.0 | /24 | R5 |

**a.** Waar gaan deze pakketjes heen?

| bestemming | gaat naar |
| --- | --- |
| 172.16.4.99 | |
| 172.16.5.4 | |
| 192.168.10.7 | |
| 192.168.11.7 | |
| 203.0.113.9 | |

**b.** Stel dat de regel met /0 ontbreekt. Wat gebeurt er met het pakketje voor 203.0.113.9?

## Opdracht 5: een netwerk op bits (vwo; havo extra)

Het adres is `10.4.8.77/22`. Het derde getal is 8, in bits `00001000`.

**a.** Hoeveel bits van het derde getal horen bij het netwerkdeel? Welke zes bits zijn dat? Wat is het kleinste en wat is het grootste adres in dit netwerk?

**b.** Zit `10.4.10.200` in dit netwerk? En `10.4.12.1`? Schrijf het derde getal als bits.

**c.** Dit netwerk heeft 1024 adressen. Twee ervan zijn niet voor apparaten: het eerste (de naam van het netwerk) en het laatste (het adres dat alle apparaten bereikt). Hoeveel apparaten passen er echt in?

**d.** De router heeft: /0 naar R1, `10.4.8.0/22` naar R2 en `10.4.9.0/24` naar R3. Waar gaan `10.4.9.50`, `10.4.10.50` en `10.4.12.50` heen?

## Opdracht 6: Python (huiswerk)

Je hebt een computer met Python nodig. De module `ipaddress` zit in Python zelf.

**a.** (traceren) Voorspel wat dit afdrukt en voer het dan uit.

```python
import ipaddress

netwerk = ipaddress.ip_network("10.4.8.0/22")
print(netwerk.num_addresses)
print(netwerk[0], netwerk[-1])
print(ipaddress.ip_address("10.4.10.200") in netwerk)
print(ipaddress.ip_address("10.4.12.1") in netwerk)
```

**b.** (traceren) Dit programma kiest de route uit opdracht 1. Voorspel de uitvoer en voer het uit. Voeg daarna de regel `"10.4.9.0/24": "R5"` toe. Waar gaat 10.4.9.1 nu heen?

```python
import ipaddress

tabel = {"0.0.0.0/0": "R1", "10.0.0.0/8": "R2", "10.4.0.0/16": "R3", "10.4.8.0/24": "R4"}

def kies(adres):
    ip = ipaddress.ip_address(adres)
    beste = None
    for regel in tabel:
        netwerk = ipaddress.ip_network(regel)
        if ip in netwerk:
            if beste is None or netwerk.prefixlen > beste.prefixlen:
                beste = netwerk
    return tabel[str(beste)]

print(kies("10.4.8.200"), kies("10.4.9.1"), kies("10.7.7.7"), kies("198.51.100.77"))
```

**c.** (uitleggen) Leg in één zin uit wat de regel `netwerk.prefixlen > beste.prefixlen` doet.
