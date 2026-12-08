# Werkblad G2.1: Wat is rekenen? De Turingmachine

Naam: ______________________  Klas: __________

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## De regelkaart

`_` is een leeg vakje. `→` is een vakje naar rechts, `←` een vakje naar links. In `stop` is de machine klaar.

| toestand | leest | schrijft | ga | nieuwe toestand |
| --- | --- | --- | --- | --- |
| q0 | 1 | 1 | → | q0 |
| q0 | + | 1 | → | q1 |
| q1 | 1 | 1 | → | q1 |
| q1 | _ | _ | ← | q2 |
| q2 | 1 | _ | → | stop |

## Opdracht 0: jij bent de machine (in de les, tweetallen)

Begin in toestand q0, met de kop op het eerste symbool (de eerste 1 links). Doe elke stap precies zoals de kaart zegt: zoek de rij met je toestand en het symbool onder je vinger, schrijf, schuif één vakje, en neem de nieuwe toestand. Streep door en schrijf eronder als je een symbool verandert.

| | | | | | | | | | | |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| _ | _ | 1 | 1 | 1 | + | 1 | 1 | _ | _ | _ |

**0a.** Wat staat er op de strook als de machine in `stop` is?

**0b.** Hoeveel stappen deed je?

**0c.** Wat heeft de machine uitgerekend?

## Opdracht 1: de spoortabel (in de les, ik doe, wij doen, jij doet)

Strook 1+11. Begin in q0 op de eerste 1. Vul per stap een rij in. In de laatste kolom schrijf je de hele band (zonder de lege vakjes aan de randen).

| stap | toestand | de kop leest | schrijft | ga | nieuwe toestand | band daarna |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | | | | | | |
| 2 | | | | | | |
| 3 | | | | | | |
| 4 | | | | | | |
| 5 | | | | | | |
| 6 | | | | | | |

**1b.** Wat staat er op de band na afloop? Hoeveel stappen?

## Opdracht 2: nog een som

Strook 11+11.

| stap | toestand | de kop leest | schrijft | ga | nieuwe toestand | band daarna |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | | | | | | |
| 2 | | | | | | |
| 3 | | | | | | |
| 4 | | | | | | |
| 5 | | | | | | |
| 6 | | | | | | |
| 7 | | | | | | |

**2b.** Wat staat er op de band na afloop? Welke som is dat?

## Opdracht 3: stoppen of vastlopen?

Gebruik de regelkaart. Schrijf stop of vast, na hoeveel stappen, en wat er op de band staat.

| Strook | stop of vast? | na hoeveel stappen? | band na afloop |
| --- | --- | --- | --- |
| a  + | | | |
| b  111 | | | |
| c  1*1 | | | |
| d  11+ | | | |

**3e.** Bij strook 111 loopt de machine vast. Welke regel zou je moeten toevoegen zodat hij bij 111 gewoon stopt zonder iets te veranderen? Schrijf de regel op in de vorm `toestand leest schrijft richting nieuwe-toestand`.

## Opdracht 4: dezelfde som op drie niveaus

**4a.** Vul in voor de som 2 + 2.

| niveau | wat je opschrijft | werk voor 2 + 2 |
| --- | --- | --- |
| Python | | |
| machinetaal (LAAD, TEL, BEWAAR, STOP; de getallen staan in cel 7 en 8) | | |
| Turingmachine | | |

**4b.** Je schrijft een programma dat rekeningen uitrekent. Welk niveau kies je en waarom?

**4c.** De Turingmachine is heel traag en onhandig. Waarom gebruiken wetenschappers hem toch als model voor rekenen?

## Opdracht 5 (vwo): hoeveel stappen kost het?

**5a.** Strook a + b (a enen, een plus, b enen). Controleer met de opdrachten 0, 1 en 2 dat het aantal stappen a + b + 3 is. Schrijf de drie controles op.

**5b.** Hoeveel stappen kost 1000 + 1000? Hoe verandert het aantal stappen als a en b allebei twee keer zo groot worden? Welke groei (G1.1) is dit?

**5c.** Een computer heeft geheugen waar hij direct bij elk vakje kan. De Turingmachine moet over de band lopen. Maakt dat uit voor wat je kunt uitrekenen? Maakt het uit voor het aantal stappen?

## Opdracht 6 (huiswerk, met een computer): `turing.py`

Open `turing.py` (staat in de digitale leeromgeving). Het programma voert de machine van de les uit.

**6a.** (traceren) Draai het. Klopt de uitvoer met opdracht 0?

**6b.** (traceren) Verander de band onderaan in `["1", "1", "+", "1", "1", "1"]`. Voorspel eerst wat er uit komt, draai dan.

**6c.** (traceren) Verander de band in `["1", "1", "1"]`. Voorspel eerst. Welke melding krijg je?

**6d.** (schrijven) Schrijf een tweede dictionary `omkeren` met regels voor een machine die elke 0 in een 1 verandert en elke 1 in een 0 en stopt bij het eerste lege vakje. Test hem op `["1", "0", "1", "1"]`.

## Exit-ticket (inleveren bij de deur)

1. Strook 1+1: wat staat er na afloop op de band, na hoeveel stappen?
2. Lees de regel `q1 1 1 → q1` in woorden. Wat gebeurt er als er geen regel past?
3. Noem één verschil tussen `print(3 + 2)` en dezelfde som op de machine.
