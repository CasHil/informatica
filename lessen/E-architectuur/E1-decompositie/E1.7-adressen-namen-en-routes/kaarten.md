# Rolkaarten E1.7: het rollenspel

Druk deze pagina af en knip de kaarten uit. Zeven spelers: Sam, DNS, R1, R2, R3, R4 en de server. Voor elke ronde heeft Sam een leeg pakketje (een briefje met "Aan", "Van" en "Boodschap").

Alle adressen zijn verzonnen voorbeeldadressen. Ze horen bij geen echte computer.

## Kaart Sam

Jij bent Sam. Je computer heeft het adres **192.0.2.10**.

Ronde 1: je krijgt een briefje: "Stuur Hoi naar example.com." Schrijf een pakketje met Aan, Van en Boodschap. Geef het aan R1.

Ronde 2: je mag aan DNS vragen wat je wilt weten. Schrijf daarna een nieuw pakketje en geef het aan R1.

## Kaart DNS

Jij bent DNS, het boek met namen en adressen. Je bezorgt niets. Je geeft alleen antwoord als iemand een naam noemt.

| naam | adres |
| --- | --- |
| example.com | 203.0.113.80 |
| www.example.nl | 198.51.100.25 |
| mail.example.nl | 198.51.100.26 |
| school.example.nl | 192.0.2.40 |

Staat de naam niet in je boek, zeg dan: "Niet gevonden."

## Kaart R1 (router)

Jij bent router R1. Lees op het pakketje alleen de regel **Aan**. Kijk naar het begin: de eerste drie getallen. Zoek in je tabel en geef het pakketje aan de persoon die er staat.

| begint met | geef door aan |
| --- | --- |
| 192.0.2 | Sam |
| 203.0.113 | R2 |
| 203.0.113 | R4 (reserve: alleen als R2 niet meedoet) |

Kun je de regel Aan niet lezen als een adres van drie getallen en een punt? Zeg dan: "Dit kan ik niet lezen." Je kent alleen je eigen tabel.

## Kaart R2 (router)

Jij bent router R2. Lees op het pakketje alleen de regel **Aan**. Kijk naar het begin: de eerste drie getallen. Zoek in je tabel en geef het pakketje aan de persoon die er staat.

| begint met | geef door aan |
| --- | --- |
| 192.0.2 | R1 |
| 203.0.113 | R3 |

In ronde 3 ga je zitten: je bent uitgevallen.

## Kaart R3 (router)

Jij bent router R3. Lees op het pakketje alleen de regel **Aan**. Kijk naar het begin: de eerste drie getallen.

| begint met | geef door aan |
| --- | --- |
| 192.0.2 | R2 |
| 203.0.113 | de server (bezorgen) |

## Kaart R4 (router)

Jij bent router R4. Je doet pas mee als R2 uitvalt. Lees op het pakketje alleen de regel **Aan**. Kijk naar het begin.

| begint met | geef door aan |
| --- | --- |
| 192.0.2 | R1 |
| 203.0.113 | R3 |

## Kaart server

Jij bent de server van example.com. Je adres is **203.0.113.80**. Komt er een pakketje met jouw adres bij je? Lees de boodschap hardop voor.

## Pakketje (kopieer voor Sam)

| | |
| --- | --- |
| **Aan** | |
| **Van** | |
| **Boodschap** | Hoi |
