# Werkblad L2.1: IP-adressen en routes

Naam: ............................................  Klas: ..............

**Dit leer je.** Je rekent uit hoe groot een netwerk is en waar een pakketje heen moet.

> **Zo lees je een adres met streep.** In `10.4.8.77/22` zijn de eerste 22 bits het **netwerkdeel** en de rest het **apparaatdeel**. Bij /8, /16 of /24 is het netwerkdeel het eerste getal, de eerste twee of de eerste drie getallen. Een netwerk met lengte n heeft 2 tot de macht (32 min n) adressen.

> **Zo kies je de route.** Een regel past als de eerste `lengte` bits van de bestemming gelijk zijn aan het begin van de regel; /0 past altijd. Zoek alle regels die passen bij de bestemming. De regel met de grootste lengte wint.

## Opdracht 1: kies samen de route

De router van Noors school heeft vier regels.

| begin | lengte | geef door aan |
| --- | --- | --- |
| 0.0.0.0 | /0 | R1 |
| 10.0.0.0 | /8 | R2 |
| 10.4.0.0 | /16 | R3 |
| 10.4.8.0 | /24 | R4 |

**a.** Vul in voor een pakketje naar 10.4.8.200. Je docent doet het voor.

Passende regels: ................ Gaat naar: ........

**b.** Vul in voor een pakketje naar 10.4.9.1. Doe het met je buur.

Passende regels: ................ Gaat naar: ........

**c.** Vul in voor een pakketje naar 10.7.7.7. Doe het alleen.

Passende regels: ................ Gaat naar: ........

**d.** Vul de tabel in. De eerste rij is al ingevuld.

| bestemming | passende regels | gaat naar |
| --- | --- | --- |
| 10.4.8.9 | /0, /8, /16, /24 | R4 |
| 10.5.5.5 | | |
| 198.51.100.77 | | |
| 10.4.200.200 | | |

## Opdracht 2: bereken hoe groot een netwerk is

**a.** Vul de tabel in.

| lengte | bits voor het apparaat | aantal adressen |
| --- | --- | --- |
| /24 | 8 | 256 |
| /22 | | |
| /29 | | |
| /16 | | |

**b.** Je wilt een zo klein mogelijk netwerk waar alle apparaten in passen. Bereken welke lengte daarbij hoort voor 2000 apparaten en voor 200 apparaten. Schrijf je rekenwerk op.

.................................................................................................


.................................................................................................

**c.** (extra) Leg uit waarom je een gezin met 6 apparaten niet gewoon /8 geeft.

.................................................................................................

**d.** (extra) In je instellingen staat een subnetmasker: `255.255.255.0`. Dat is dezelfde streep als /24 (24 bits aan). Schrijf op welke lengte hoort bij `255.255.0.0` en bij `255.0.0.0`.

.................................................................................................

## Opdracht 3: zoek uit of een adres een buur is

Sam heeft het adres `192.168.5.20` met lengte /24. De router van het netwerk is `192.168.5.1`. Een buur zit in hetzelfde netwerk: dan is het netwerkdeel gelijk en bezorgt Sam het pakketje direct. Anders gaat het naar de router.

**a.** Schrijf het netwerkdeel van Sams adres op. ................

**b.** Zet bij elke bestemming een kruisje: direct bezorgen of naar de router.

| bestemming | direct | naar de router |
| --- | --- | --- |
| 192.168.5.130 | | |
| 192.168.50.20 | | |
| 203.0.113.80 | | |
| 192.168.5.1 | | |

Het netwerk krijgt nu lengte /16 in plaats van /24.

**c.** Schrijf het nieuwe netwerkdeel op. ................

**d.** Welke bestemming uit b verandert van antwoord? ................

## Opdracht 4: kies de route in een grotere tabel (havo)

Een router heeft vijf regels.

| begin | lengte | geef door aan |
| --- | --- | --- |
| 0.0.0.0 | /0 | R1 |
| 172.16.0.0 | /16 | R2 |
| 172.16.4.0 | /24 | R3 |
| 192.168.0.0 | /16 | R4 |
| 192.168.10.0 | /24 | R5 |

**a.** Vul in naar welke router elk pakketje gaat.

| bestemming | gaat naar |
| --- | --- |
| 172.16.4.99 | |
| 172.16.5.4 | |
| 192.168.10.7 | |
| 192.168.11.7 | |
| 203.0.113.9 | |

**b.** Stel dat de regel met /0 ontbreekt. Leg uit wat er dan gebeurt met het pakketje voor 203.0.113.9.

.................................................................................................

## Opdracht 5: werk een netwerk uit in bits (vwo)

Het adres is `10.4.8.77/22`. Het derde getal is 8, in bits `00001000`.

**a.** Schrijf op welke bits van het derde getal bij het netwerkdeel horen. ................

**b.** Schrijf het kleinste en het grootste adres in dit netwerk op. ................

**c.** Zoek uit of `10.4.10.200` en `10.4.12.1` in dit netwerk zitten. Schrijf daarvoor het derde getal als bits.

.................................................................................................

**d.** Dit netwerk heeft 1024 adressen. Twee ervan zijn niet voor apparaten: het eerste (de naam van het netwerk) en het laatste (het adres dat alle apparaten bereikt). Bereken hoeveel apparaten er echt in passen. ................

**e.** De router heeft: /0 naar R1, `10.4.8.0/22` naar R2 en `10.4.9.0/24` naar R3. Vul in waar elk pakketje heen gaat.

| bestemming | gaat naar |
| --- | --- |
| 10.4.9.50 | |
| 10.4.10.50 | |
| 10.4.12.50 | |

## Opdracht 6: kies de route met Python (thuis)

Je hebt een computer met Python nodig. De module `ipaddress` zit in Python zelf.

**a.** Voorspel wat dit programma afdrukt.

```python
import ipaddress

netwerk = ipaddress.ip_network("10.4.8.0/22")
print(netwerk.num_addresses)
print(netwerk[0], netwerk[1023])
print(ipaddress.ip_address("10.4.10.200") in netwerk)
print(ipaddress.ip_address("10.4.12.1") in netwerk)
```

**b.** Voer het programma uit en vergelijk de uitvoer met je voorspelling.

**c.** Dit programma kiest de route uit opdracht 1. Voorspel wat het afdrukt en voer het uit.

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

**d.** Voeg de regel `"10.4.9.0/24": "R5"` toe aan de tabel. Waar gaat 10.4.9.1 nu heen? ........

**e.** Leg in één zin uit wat de regel `netwerk.prefixlen > beste.prefixlen` doet.

**f.** Kunnen twee regels met dezelfde lengte, maar een ander begin, allebei passen? Leg uit.

.................................................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Ga de regels van boven naar beneden af. Schrijf bij elke regel: past of past niet.
- **Opdracht 1, hint 2.** Bij /16 vergelijk je twee getallen. Bij /24 vergelijk je er drie.
- **Opdracht 2, hint 1.** Trek eerst de lengte van 32 af. Dat zijn de bits voor het apparaat.
- **Opdracht 2, hint 2.** Bij b: verdubbel steeds, 2, 4, 8, tot het aantal apparaten erin past.
- **Opdracht 3, hint 1.** Hoeveel getallen horen bij /24? Kijk in het kader boven opdracht 1.
- **Opdracht 3, hint 2.** Vergelijk die getallen één voor één met het adres van de bestemming.
- **Opdracht 4, hint 1.** Schrijf per bestemming eerst alle regels op die passen.
- **Opdracht 4, hint 2.** Schrijf bij 172.16.5.4 de regels onder het adres. Welke getallen moeten bij elke regel gelijk zijn?
- **Opdracht 4, hint 3.** Bij b: past er nog een regel? Wat kan de router dan met het pakketje doen?
- **Opdracht 5, hint 1.** 22 bits is twee hele getallen en nog een paar bits. Hoeveel?
- **Opdracht 5, hint 2.** Bij b: maak de apparaatbits eerst allemaal 0, daarna allemaal 1.
- **Opdracht 5, hint 3.** Bij c: vergelijk alleen de bits die bij het netwerkdeel horen.
- **Opdracht 6, hint 1.** Kijk bij opdracht 5b voor het eerste en laatste adres.
- **Opdracht 6, hint 2.** Bij f: welke bits van de bestemming vergelijkt elk van de twee regels?
