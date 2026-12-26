# Antwoorden E1.7: Adressen, namen en routes op internet

## Opdracht 1

**a.** (T1) Naar 192.0.2.40: begin 192.0.2. A: geef door aan B. B: bezorgen. Route: **A, B** (2 routers).

**b.** (T1) Naar 203.0.113.80: begin 203.0.113. A: C. C: D. D: bezorgen. Route: **A, C, D** (3 routers).

**c.** (T1) Van D naar 198.51.100.25: begin 198.51.100. D: C. C: A. A: Noor (bezorgen). Route: **D, C, A**, aantal routers **3**.

**d.** (T2) C valt uit. A heeft voor 203.0.113 de reserveregel: B. B: D. D: bezorgen. Route: **A, B, D** (3 routers). Dat is een andere weg, maar even lang.

Veelgemaakte fouten:
- Noor als router tellen: een router geeft door, een laptop niet.
- Naar de laatste getallen kijken (.9 of .80) in plaats van naar het begin: dan past geen enkele regel.

**e.** (I) Bijvoorbeeld: C geeft 203.0.113 door aan A. Dan gaat het pakketje A, C, A, C, …

## Opdracht 2

**a.** (T1)

| adres | geldig? | waarom niet? |
| --- | --- | --- |
| 192.0.2.255 | geldig | 255 is het grootste getal dat past |
| 198.51.100.1.5 | niet geldig | vijf getallen in plaats van vier |
| 203.0.113.256 | niet geldig | 256 is te groot (max. 255) |
| 198.51.100.0 | geldig | 0 mag |
| 192.0.2 | niet geldig | drie getallen in plaats van vier |

**b.** (T1) 256 × 256 × 256 × 256 = 4 294 967 296, dus ongeveer **4 miljard**. Hetzelfde getal is 2³².

**c.** (R) Er zijn maar ruim 4 miljard IPv4-adressen en er zijn meer apparaten. IPv6 heeft veel meer adressen.

Veelgemaakte fouten: 4 × 256 = 1024 (optellen in plaats van vermenigvuldigen); 256 × 256 = 65 536 (twee getallen in plaats van vier).

## Opdracht 3

**a.** (T1) 203.0.113.9.

**b.** (T2) mail.example.nl (zoek het adres en lees de naam in dezelfde rij).

**c.** (T2) "Niet gevonden": er is geen rij met die naam. DNS verzint geen adres.

**d.** (I) Een router zoekt in zijn tabel op het begin van een adres, dus op getallen. Een naam heeft zo'n begin niet, dus de router vindt geen passende regel. De naam moet eerst met DNS in een adres worden omgezet.

## Opdracht 4

**a.** (T2) Vier routers (regel 1 tot en met 4). Regel 5 is het doel zelf.

**b.** (T2) Tussen regel 3 en regel 4: van 11 ms naar 24 ms, dus **13 ms** erbij. De andere sprongen: 1 → 2: 8 ms, 2 → 3: 2 ms, 4 → 5: 1 ms.

**c.** (I) Regel 2 en 3 (198.51.100). Geen van beide: het is een netwerk ertussen.

**d.** (I) Regel 4 (203.0.113.1). Die router bezorgt het pakketje bij het doel.

## Opdracht 5

**a.** (T2) 2¹²⁸ ÷ 2³² = 2⁹⁶ keer zoveel, ongeveer **7,9 × 10²⁸** keer zoveel. Een schatting rond 10²⁹ is goed. (Controle: 2⁹⁶ = 79 228 162 514 264 337 593 543 950 336.)

**b.** (I) Volgorde: wortelserver (1), server voor .nl (2), server van example.nl (3). Op het werkblad: ( 3 ), ( 1 ), ( 2 ), van boven naar beneden.

**c.** (I) Bijvoorbeeld: één computer zou alle vragen van de wereld krijgen en overbelast raken; als hij uitvalt, werkt niets meer; één partij zou alle namen moeten beheren; ver weg betekent langzaam. (Twee redenen zijn genoeg.)

## Opdracht 6

**a.** (T1) `False` en `True`: "192.0.2" heeft drie stukken, maar "203.0.113.256" heeft er vier. De functie kijkt alleen naar het aantal stukken, dus 256 valt niet op. Dat laat zien wat er nog mist.

**b.** (I) Eén mogelijke oplossing:

```python
def geldig_ipv4(adres):
    delen = adres.split(".")
    if len(delen) != 4:
        return False
    for deel in delen:
        if not deel.isdigit():
            return False
        if int(deel) > 255:
            return False
    return True
```

**c.** (T2) Uitvoer voor de vijf adressen: `True`, `False`, `False`, `False`, `False`. Uitgevoerd met Python 3.15; de uitvoer is hetzelfde vanaf 3.11.

**d.** (I) Bijvoorbeeld "01.2.3.4" of "000.0.0.1": een getal met een nul vooraan. De functie hierboven zegt `True`, want `int("01")` is 1. Zo schrijf je een adres normaal niet, en sommige programma's lezen een getal met een nul vooraan als een ander getal. Elk ander voorbeeld dat de leerling met de eigen functie laat zien, telt ook.

## Exit-ticket

1. (R) Er zijn maar ruim 4 miljard IPv4-adressen en er zijn meer apparaten dan adressen. (doel 1) Veelgemaakte antwoorden: "IPv6 is sneller" (een adres zegt niets over snelheid) en "de namen zijn op" (het gaat om adressen, niet om namen).
2. (T1) DNS zet een naam om in een adres, bijvoorbeeld school.example.nl wordt 192.0.2.40. (doel 2) Veelgemaakte antwoorden: "DNS stuurt het pakketje door" (DNS bezorgt niets) en een voorbeeld zonder adres.
3. (T1) Nee. Een router kent alleen zijn eigen tabel en geeft het pakketje door aan de volgende stap voor het begin van het adres. (doel 3) Veelgemaakte antwoorden: "ja, hij kent de weg naar de server" en "hij kijkt naar de laatste getallen".
4. Eigen antwoord, zonder label. Gebruik de antwoorden voor de start van E1.8.
