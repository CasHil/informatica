# Werkblad G2.1: De Turingmachine: wat is rekenen?

Naam: ______________________  Klas: __________

**Dit leer je.** Je speelt zelf een heel simpele computer en volgt zijn regels stap voor stap.

## De regelkaart

Bij alle opdrachten gebruik je deze kaart. Een strook (ook wel band genoemd) is de rij vakjes waar de machine op rekent. `_` is een leeg vakje, `→` is één vakje naar rechts en `←` één vakje naar links. In de toestand `stop` is de machine klaar.

| toestand | leest | schrijft | ga | nieuwe toestand |
| --- | --- | --- | --- | --- |
| q0 | 1 | 1 | → | q0 |
| q0 | + | 1 | → | q1 |
| q1 | 1 | 1 | → | q1 |
| q1 | _ | _ | ← | q2 |
| q2 | 1 | _ | → | stop |

> **Zo doe je één stap.** Zoek de rij met jouw toestand en het symbool onder de kop (het vakje waar je vinger staat). Schrijf wat de rij zegt, schuif één vakje op en neem de nieuwe toestand. Je begint altijd in q0, met de kop op het eerste symbool links.

## Opdracht 1: jij bent de machine

Doe het met je buur: één van jullie is de machine, de ander controleert. Streep een symbool door als je het verandert en schrijf het nieuwe eronder.

| | | | | | | | | | | |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| _ | _ | 1 | 1 | 1 | + | 1 | 1 | _ | _ | _ |

**a.** Schrijf op wat er op de strook staat als de machine in `stop` is: ........................

**b.** Tel de stappen van de machine: ........

**c.** Schrijf op wat de machine volgens jou heeft gedaan: ........................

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

**b.** Schrijf op wat er na afloop op de band staat: ........................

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

**b.** Schrijf op welke som de machine heeft uitgerekend: ........................

## Opdracht 4: stoppen of vastlopen?

De machine **stopt** als hij in `stop` komt. Hij **loopt vast** als er geen regel is voor zijn toestand en het symbool onder de kop.

**a.** Vul de tabel in.

| strook | stop of vast? | na hoeveel stappen? | band na afloop |
| --- | --- | --- | --- |
| + | | | |
| 1+1+1 | | | |
| 1*1 | | | |
| 11+ | | | |

**b.** Op de dia liep de machine vast bij strook 111. Schrijf een regel die je kunt toevoegen, zodat de machine bij 111 stopt zonder iets te veranderen. Gebruik de vorm `toestand leest schrijft richting nieuwe-toestand`: ........................

## Opdracht 5: dezelfde som op drie niveaus

**a.** Vul de tabel in voor de som 2 + 2. Bij machinetaal bewaar je de uitkomst in cel 9.

| niveau | wat je opschrijft | hoeveel opdrachten of stappen? |
| --- | --- | --- |
| Python | | |
| machinetaal (LAAD, TEL, BEWAAR, STOP; de getallen staan in cel 7 en 8) | | |
| Turingmachine | | |

**b.** Je schrijft een programma dat rekeningen uitrekent. Welk niveau kies je? Leg in een of twee zinnen uit waarom.

**c.** De Turingmachine is traag en onhandig. Leg in een of twee zinnen uit waarom wetenschappers hem toch als model voor rekenen gebruiken.

## Opdracht 6: hoeveel stappen kost het? (vwo)

Een strook a + b heeft a enen, een plus en b enen.

**a.** Vind een formule voor het aantal stappen, met a en b. Gebruik opdracht 1 en 2 en controleer hem met 11+11.

**b.** Reken uit hoeveel stappen 1000 + 1000 kost: ........

**c.** a en b worden allebei twee keer zo groot. Schrijf op wat er met het aantal stappen gebeurt en hoe die groei heet.

**d.** Een computer kan meteen bij elk vakje in zijn geheugen. De Turingmachine moet over de band lopen. Leg uit of dat uitmaakt voor wat je kunt uitrekenen, en voor het aantal stappen.

## Opdracht 7: de machine in Python

Je docent geeft je het bestand `turing.py`. Open het in je programmeeromgeving. Het programma voert de machine van de regelkaart uit.

**a.** Lees de laatste twee regels van het bestand. Wat verwacht je op het scherm? Draai daarna het programma en vergelijk met opdracht 1.

**b.** Verander de band onderaan in `["1", "1", "+", "1", "1", "1"]`. Voorspel eerst de uitvoer. Draai het programma daarna.

**c.** Verander de band in `["1", "1", "1"]`. Voorspel eerst. Welke melding krijg je?

**d.** Schrijf een tweede dictionary `omkeren`, in dezelfde vorm als `regels`, voor een machine die elke 0 in een 1 verandert en elke 1 in een 0, en stopt bij het eerste lege vakje. Test hem met `["1", "0", "1", "1"]`.

**e.** (extra) Bestaat er een machine die nooit stopt? Bedenk er een met maar één regel. Kies zelf de strook. Leg uit waarom hij nooit klaar is.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Schrijf je toestand naast de strook. Pas hem na elke stap aan.
- **Opdracht 1, hint 2.** Stap 1: q0 leest een 1. Je schrijft 1, gaat naar rechts en blijft in q0.
- **Opdracht 2, hint 1.** Zoek op de kaart de rij met jouw toestand én het symbool onder de kop.
- **Opdracht 2, hint 2.** Rij 1 van je tabel is: q0, 1, 1, →, q0, 1+11.
- **Opdracht 3, hint 1.** Neem de nieuwe toestand van de vorige rij over als toestand.
- **Opdracht 3, hint 2.** De eerste twee stappen gaan over de twee enen links. Vul die eerst in.
- **Opdracht 4, hint 1.** Kijk na elke stap of er een rij op de kaart past.
- **Opdracht 4, hint 2.** Bij b: in welke toestand zit de machine als hij vastloopt, en wat leest hij?
- **Opdracht 5, hint 1.** Kijk terug naar de dia met de drie niveaus. Daar stond 3 + 2.
- **Opdracht 5, hint 2.** Bij c: waarover kun je makkelijker precies redeneren, een heel kleine machine of een echte computer?
- **Opdracht 6, hint 1.** Tel apart de stappen over de enen, de plus en het einde.
- **Opdracht 7, hint 1.** Een dictionary `regels` heeft per toestand weer een dictionary per symbool.
- **Opdracht 7, hint 2.** Bij d is één toestand genoeg: `"q0"`. Geef ook een regel voor `"_"`.
- **Opdracht 7, hint 3.** Bij e: wat leest de kop steeds als hij naar rechts blijft lopen?
