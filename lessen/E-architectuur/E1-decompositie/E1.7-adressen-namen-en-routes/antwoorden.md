# Antwoorden E1.7: Adressen, namen en routes

## Opdracht 1

De tabellen staan op het werkblad. Een router leest alleen het begin van het adres (de eerste drie getallen).

**a.** (T1) Naar 192.0.2.40: begin 192.0.2. A: geef door aan B. B: bezorgen. Route: **A, B** (2 routers).

**b.** (T1) Naar 203.0.113.80: begin 203.0.113. A: C. C: D. D: bezorgen. Route: **A, C, D** (3 routers).

**c.** (T1) Van D naar 198.51.100.25: begin 198.51.100. D: C. C: A. A: Noor (bezorgen). Route: **D, C, A**, aantal routers **3**.

**d.** (T2) C valt uit. A heeft voor 203.0.113 de reserveregel: B. B: D. D: bezorgen. Route: **A, B, D** (3 routers). Dat is een andere weg, maar even lang.

Veelgemaakte fouten:
- De leerling noemt Noor of de bezorger als router: een router geeft door, een laptop doet dat niet.
- De leerling kijkt naar de laatste getallen (.9 of .80) in plaats van het begin: hij zoekt dan geen passende regel.

## Opdracht 2

**a.** (T1)

| Adres | Geldig? | Waarom niet? |
| --- | --- | --- |
| 192.0.2.255 | geldig | 255 is het grootste getal dat past |
| 198.51.100.1.5 | niet geldig | vijf getallen in plaats van vier |
| 203.0.113.256 | niet geldig | 256 is te groot (max. 255) |
| 198.51.100.0 | geldig | 0 mag |
| 192.0.2 | niet geldig | drie getallen in plaats van vier |

**b.** (T1) 256 × 256 × 256 × 256 = 4 294 967 296, dus ruim **4 miljard** (afgerond op miljarden; precies 4,29 miljard). Hetzelfde getal is 2³².

**c.** (R) Er zijn maar ruim 4 miljard IPv4-adressen en meer apparaten, daarom bestaat IPv6 met veel meer adressen.

Veelgemaakte fouten: 4 × 256 = 1024 (optellen in plaats van vermenigvuldigen); 256 × 256 = 65 536 (twee getallen in plaats van vier).

## Opdracht 3

**a.** (T1) 203.0.113.9.

**b.** (T2) mail.example.nl (omgekeerd opzoeken: eerst het adres, dan de naam in dezelfde rij).

**c.** (T2) "Niet gevonden": er is geen rij met die naam. DNS verzint geen adres.

**d.** (I) R1 zoekt in zijn tabel op het begin van een adres, dus op getallen. Een naam heeft zo'n begin niet, dus R1 weet niet in welke regel hij moet kijken. De naam moet eerst met DNS in een adres worden omgezet.

## Opdracht 4

**a.** (T2) Vier routers (regel 1 tot en met 4). Regel 5 is het doel zelf.

**b.** (T2) Tussen regel 3 en regel 4: van 11 ms naar 24 ms, dus **13 ms** erbij. De andere sprongen: 1 → 2: 8 ms, 2 → 3: 2 ms, 4 → 5: 1 ms.

**c.** (I) Regel 2 en 3. Het pakketje reist door een tussennetwerk (198.51.100), dat niet bij de laptop of het doel hoort.

**d.** (I) Regel 4 en 5 (203.0.113.1 en 203.0.113.80). De laatste router zit in het netwerk van het doel; vanaf daar is het bezorgen.

## Opdracht 5

**a.** (T2) 2¹²⁸ ÷ 2³² = 2⁹⁶ keer zoveel, ongeveer **7,9 × 10²⁸** keer zoveel. (Controle: 2⁹⁶ = 79 228 162 514 264 337 593 543 950 336.)

**b.** (I) Volgorde: wortelserver (1), server voor .nl (2), server van example.nl (3). In de lijst van het werkblad: de tweede regel is 1, de derde regel is 2, de eerste regel is 3. Samenvatting: vraag, doorverwijzing, vraag, doorverwijzing, antwoord.

**c.** (I) Bijvoorbeeld: één computer zou alle vragen van de wereld krijgen en overbelast raken; als hij uitvalt, werkt niets meer; één partij zou alle namen moeten beheren; ver weg betekent langzaam. (Twee redenen zijn genoeg.)

## Opdracht 6

(I) Eén mogelijke oplossing:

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

Uitvoer voor de vijf adressen: `True`, `False`, `False`, `False`, `False`. Uitgevoerd met Python 3.13; de uitvoer is hetzelfde vanaf 3.11.

Opmerking: deze functie laat ook "01.2.3.4" toe (voorloopnul); voor de les is dat geen probleem.

## Exit-ticket

1. (R) Er zijn maar ruim 4 miljard IPv4-adressen en er zijn meer apparaten dan adressen. (doel 1) Veelgemaakte antwoorden: "IPv6 is sneller" (een adres zegt niets over snelheid) en "de namen zijn op" (het gaat om adressen, niet om namen).
2. (T1) DNS zet een naam om in een adres, bijvoorbeeld school.example.nl wordt 192.0.2.40. (doel 2) Veelgemaakte antwoorden: "DNS stuurt het pakketje door" (DNS bezorgt niets) en een voorbeeld zonder adres.
3. (T1) Nee. Een router kent alleen zijn eigen tabel en geeft het pakketje door aan de volgende stap voor het begin van het adres. (doel 3) Veelgemaakte antwoorden: "ja, hij kent de weg naar de server" en "hij kijkt naar de laatste getallen".
4. Eigen antwoord, geen label. Gebruik deze antwoorden voor de start van E1.8.
