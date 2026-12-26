# Antwoorden L2.1: IP-adressen en routes

Alle antwoorden zijn nagerekend met het Python-pakket `ipaddress` en met de hand.

## Opdracht 1

**a.** (T1) 10.4.8.200: passende regels /0, /8, /16 en /24. De langste is /24, dus **R4**.

**b.** (T1) 10.4.9.1: passende regels /0, /8 en /16. De /24 past niet, want het derde getal is 9 en niet 8. De langste is /16, dus **R3**.

**c.** (T1) 10.7.7.7: passende regels /0 en /8. De /16 past niet, want het tweede getal is 7 en niet 4. De langste is /8, dus **R2**.

**d.** (T1)

| bestemming | passende regels | gaat naar |
| --- | --- | --- |
| 10.4.8.9 | /0, /8, /16, /24 | R4 |
| 10.5.5.5 | /0, /8 | R2 |
| 198.51.100.77 | /0 | R1 |
| 10.4.200.200 | /0, /8, /16 | R3 |

Veelgemaakte fouten: de eerste regel die past nemen (altijd R1, want /0 staat bovenaan); bij 10.5.5.5 de /16 laten passen omdat de 10 klopt, terwijl het tweede getal 5 is in plaats van 4.

## Opdracht 2

**a.** (T1)

| lengte | bits voor het apparaat | aantal adressen |
| --- | --- | --- |
| /24 | 8 | 256 |
| /22 | 10 | 1 024 |
| /29 | 3 | 8 |
| /16 | 16 | 65 536 |

**b.** (T1) 2000 apparaten: 2 tot de macht 10 is 1 024 (te weinig), 2 tot de macht 11 is 2 048 (genoeg). Dus 11 bits voor het apparaat en n is 32 min 11 is **/21**. 200 apparaten: 2 tot de macht 7 is 128 (te weinig), 2 tot de macht 8 is 256. Dus 8 bits en **/24**.

**c.** (I) Een gezin heeft 6 apparaten; /8 geeft er 16 777 216. Bijna al die adressen zijn dan ongebruikt, en adressen zijn schaars: een voorbeeld van een goed antwoord is "een klein netwerk hoeft maar een klein aantal adressen te krijgen, de rest kan een ander gebruiken".

**d.** (T2) `255.255.0.0` is **/16** (16 bits aan), `255.0.0.0` is **/8**. De acht bits van een heel getal 255 zijn allemaal aan.

## Opdracht 3

**a.** (T1) Het netwerkdeel is `192.168.5` (de eerste drie getallen, 24 bits).

**b.** (T1)

| bestemming | direct | naar de router |
| --- | --- | --- |
| 192.168.5.130 | x | |
| 192.168.50.20 | | x |
| 203.0.113.80 | | x |
| 192.168.5.1 | x | |

Toelichting: 192.168.50.20 begint met 192.168, maar het derde getal is 50 en niet 5; dat is een ander netwerk. 192.168.5.1 is de router zelf: die zit in Sams eigen netwerk, dus die bereik je direct.

**c.** (T2) Bij /16 is het netwerkdeel `192.168` (de eerste twee getallen).

**d.** (T2) 192.168.50.20 verandert van antwoord: die is nu **direct** te bereiken. De andere drie veranderen niet. Een grotere buurt betekent dat meer adressen buren zijn.

## Opdracht 4

**a.** (T1)

| bestemming | passende regels | gaat naar |
| --- | --- | --- |
| 172.16.4.99 | /0, /16, /24 | R3 |
| 172.16.5.4 | /0, /16 | R2 |
| 192.168.10.7 | /0, /16, /24 | R5 |
| 192.168.11.7 | /0, /16 | R4 |
| 203.0.113.9 | /0 | R1 |

**b.** (I) Geen enkele regel past. De router weet niet waarheen en het pakketje komt nergens aan: het valt weg. Daarom heeft een router bijna altijd een standaardroute. (Dat een router dan vaak een foutmelding terugstuurt, valt buiten deze les.)

## Opdracht 5

**a.** (T2) /22 is 16 bits (de eerste twee getallen) plus **6** bits van het derde getal. Het derde getal 8 is `00001000`, de eerste zes bits zijn `000010`.

**b.** (T2) Het apparaatdeel is de rest: 2 bits van het derde getal en alle 8 van het vierde, samen 10 bits en 2 tot de macht 10 is 1 024. Kleinste adres: derde getal `00001000` = 8, vierde getal 0: **10.4.8.0**. Grootste adres: derde getal `00001011` = 11, vierde getal 255: **10.4.11.255**. Het netwerk loopt dus van 10.4.8.0 tot en met 10.4.11.255.

**c.** (T2) 10 is `00001010`: de eerste zes bits zijn `000010`, gelijk aan die van het netwerk. **Ja**, 10.4.10.200 zit erin. 12 is `00001100`: de eerste zes bits zijn `000011`, dat is niet gelijk. **Nee**, 10.4.12.1 zit er niet in.

**d.** (T1) 1 024 min 2 is **1 022** apparaten (eerste en laatste adres zijn gereserveerd).

**e.** (T2) 10.4.9.50: de /22 past (9 zit tussen 8 en 11) en de /24 past ook; de /24 is langer, dus **R3**. 10.4.10.50: de /22 past, de /24 niet (het derde getal is 10, niet 9), dus **R2**. 10.4.12.50: alleen de /0 past (12 valt buiten 8 tot en met 11), dus **R1**.

## Opdracht 6

**a.** (T1) De uitvoer is:

```
1024
10.4.8.0 10.4.11.255
True
False
```

**b.** (T1) De uitvoer staat bij a. Klopt de voorspelling niet, kijk dan bij opdracht 5b en 5c.

**c.** (T2) De uitvoer is `R4 R3 R2 R1`.

**d.** (T2) Met de extra regel `"10.4.9.0/24": "R5"` gaat 10.4.9.1 naar **R5**: er passen nu vier regels (/0, /8, /16 en de nieuwe /24 voor 10.4.9) en de nieuwe /24 is de langste.

**e.** (I) De regel vergelijkt de lengte van het netwerk dat nu past met de lengte van de beste tot nu toe, en bewaart het langste. Zo blijft aan het eind de langste passende regel over.

**f.** (I) Nee. Twee regels van lengte n vergelijken allebei de eerste n bits van de bestemming. Die bits kunnen maar met één begin gelijk zijn. Daarom is er altijd precies één langste passende regel.

## Exit-ticket

1. (T1, doel 1) 32 min 26 is 6, 2 tot de macht 6 is **64** adressen. Veelgemaakte fouten: 6 (het aantal bits), 26 (n zelf) of 256 (/24 toegepast).
2. (T1, doel 2) **Ja.** Bij /16 is het netwerkdeel de eerste twee getallen, en dat is bij beide 172.16. Veelgemaakte fout: nee, omdat het derde getal verschilt (40 en 200). Die leerling past /24 toe.
3. (T1, doel 3) **R3.** Beide regels passen, de /16 is langer dan de /8. Veelgemaakte fout: R2, de eerste regel die past.
