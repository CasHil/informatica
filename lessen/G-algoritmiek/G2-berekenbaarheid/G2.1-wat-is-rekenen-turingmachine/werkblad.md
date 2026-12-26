# Werkblad G2.1: De Turingmachine: wat is rekenen?

Naam: ______________________  Klas: __________

## De regelkaart

Bij alle opdrachten gebruik je deze kaart. Een strook (ook wel band genoemd) is de rij vakjes waar de machine op rekent. `_` is een leeg vakje, `→` is één vakje naar rechts en `←` één vakje naar links. In de toestand `stop` is de machine klaar.

| toestand | leest | schrijft | ga | nieuwe toestand |
| --- | --- | --- | --- | --- |
| q0 | 1 | 1 | → | q0 |
| q0 | + | 1 | → | q1 |
| q1 | 1 | 1 | → | q1 |
| q1 | _ | _ | ← | q2 |
| q2 | 1 | _ | → | stop |

> **Zo doe je één stap.** Zoek de rij met jouw toestand en het symbool onder de kop. Schrijf wat de rij zegt, schuif één vakje op en neem de nieuwe toestand. Je begint altijd in q0, met de kop op het eerste symbool links.

## Opdracht 1: jij bent de machine

Doe het met je buur: één van jullie is de machine, de ander controleert. Streep een symbool door als je het verandert en schrijf het nieuwe eronder.

| | | | | | | | | | | |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| _ | _ | 1 | 1 | 1 | + | 1 | 1 | _ | _ | _ |

**a.** Wat staat er op de strook als de machine in `stop` is?

**b.** Hoeveel stappen deed de machine?

**c.** Wat heeft de machine uitgerekend?

## Opdracht 2: de spoortabel van 1+11

**a.** Vul per stap een rij in. Schrijf in de laatste kolom de hele band, zonder de lege vakjes aan de randen.

| stap | toestand | de kop leest | schrijft | ga | nieuwe toestand | band daarna |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | | | | | | |
| 2 | | | | | | |
| 3 | | | | | | |
| 4 | | | | | | |
| 5 | | | | | | |
| 6 | | | | | | |

**b.** Wat staat er na afloop op de band?

## Opdracht 3: de spoortabel van 11+11

**a.** Vul per stap een rij in.

| stap | toestand | de kop leest | schrijft | ga | nieuwe toestand | band daarna |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | | | | | | |
| 2 | | | | | | |
| 3 | | | | | | |
| 4 | | | | | | |
| 5 | | | | | | |
| 6 | | | | | | |
| 7 | | | | | | |

**b.** Welke som heeft de machine uitgerekend?

## Opdracht 4: stoppen of vastlopen?

De machine **stopt** als hij in `stop` komt. Hij **loopt vast** als er geen regel is voor zijn toestand en het symbool onder de kop.

**a.** Vul de tabel in.

| strook | stop of vast? | na hoeveel stappen? | band na afloop |
| --- | --- | --- | --- |
| + | | | |
| 111 | | | |
| 1*1 | | | |
| 11+ | | | |

**b.** Bij strook 111 loopt de machine vast. Schrijf een regel die je kunt toevoegen, zodat de machine bij 111 stopt zonder iets te veranderen. Gebruik de vorm `toestand leest schrijft richting nieuwe-toestand`.

## Opdracht 5: dezelfde som op drie niveaus

**a.** Vul de tabel in voor de som 2 + 2. Bij machinetaal bewaar je de uitkomst in cel 9.

| niveau | wat je opschrijft | hoeveel opdrachten of stappen? |
| --- | --- | --- |
| Python | | |
| machinetaal (LAAD, TEL, BEWAAR, STOP; de getallen staan in cel 7 en 8) | | |
| Turingmachine | | |

**b.** Je schrijft een programma dat rekeningen uitrekent. Welk niveau kies je? Leg uit waarom.

**c.** De Turingmachine is traag en onhandig. Waarom gebruiken wetenschappers hem toch als model voor rekenen?

## Opdracht 6: hoeveel stappen kost het? (vwo)

Een strook a + b heeft a enen, een plus en b enen.

**a.** Het aantal stappen is a + b + 3. Controleer dat met je antwoorden van opdracht 1, 2 en 3.

**b.** Hoeveel stappen kost 1000 + 1000?

**c.** a en b worden allebei twee keer zo groot. Wat gebeurt er met het aantal stappen? Hoe heet die groei?

**d.** Een computer kan meteen bij elk vakje in zijn geheugen. De Turingmachine moet over de band lopen. Maakt dat uit voor wat je kunt uitrekenen? En voor het aantal stappen?

## Opdracht 7: de machine in Python

Je docent geeft je het bestand `turing.py`. Open het in je programmeeromgeving. Het programma voert de machine van de regelkaart uit.

**a.** Lees de laatste twee regels van het bestand. Wat verwacht je op het scherm? Draai daarna het programma en vergelijk met opdracht 1.

**b.** Verander de band onderaan in `["1", "1", "+", "1", "1", "1"]`. Voorspel eerst de uitvoer. Draai het programma daarna.

**c.** Verander de band in `["1", "1", "1"]`. Voorspel eerst. Welke melding krijg je?

**d.** Schrijf een tweede dictionary `omkeren`, in dezelfde vorm als `regels`, voor een machine die elke 0 in een 1 verandert en elke 1 in een 0, en stopt bij het eerste lege vakje. Test hem met `["1", "0", "1", "1"]`.
