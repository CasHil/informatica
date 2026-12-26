# Antwoorden G2.2: Een Turingmachine programmeren

Alle uitkomsten en aantallen stappen zijn nagerekend met een simulator in Python.

## Opdracht 1

**a.** Bijvoorbeeld: "In welke fase ik zat: nog naar rechts lopen, of al optellen." Een goed antwoord noemt de fase, niet de plek. De plek onthoudt de band zelf.

**b.** Twee stukken, later fasen genoemd. Fase 1: naar rechts lopen tot het lege vakje. Fase 2: terug naar links en optellen met overdracht (een 1 wordt 0, een 0 wordt 1).

Ronde 2: 111 wordt 1000. De kop schrijft de laatste 1 in het lege vakje links van het getal: het getal wordt één cijfer langer.

## Opdracht 2

**a.**

| toestand | leest | schrijft | ga | nieuwe toestand |
| --- | --- | --- | --- | --- |
| even | 0 | 0 | → | even |
| even | 1 | 1 | → | oneven |
| even | _ | E | ← | stop |
| oneven | 0 | 0 | → | oneven |
| oneven | 1 | 1 | → | even |
| oneven | _ | N | ← | stop |

Bij de laatste twee regels mag de richting ook `→` zijn: de machine stopt toch. Elke toestand heeft nu een regel voor 0, 1 en leeg: de tabel is compleet.

**b.** Twee enen, dus `E`: 1001E, in 5 stappen.

**c.** Drie enen, dus `N`: 111N, in 4 stappen.

Veelgemaakte fouten: alleen naar het laatste cijfer kijken (1001 eindigt op 1, dus "oneven"), of de nullen meetellen.

## Opdracht 3

**a.**

| stap | toestand | de kop leest | schrijft | ga | nieuwe toestand | band daarna |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | q0 | 1 | 1 | → | q0 | 1101 |
| 2 | q0 | 1 | 1 | → | q0 | 1101 |
| 3 | q0 | 0 | 0 | → | q0 | 1101 |
| 4 | q0 | 1 | 1 | → | q0 | 1101 |
| 5 | q0 | _ | _ | ← | q1 | 1101 |
| 6 | q1 | 1 | 0 | ← | q1 | 1100 |
| 7 | q1 | 0 | 1 | ← | stop | 1110 |

**b.** 1110, en dat is veertien. Het klopt: dertien plus één.

Veelgemaakte fouten: bij stap 5 de band veranderen, of na stap 7 in q1 blijven in plaats van `stop`.

## Opdracht 4

**a.**

| invoer | gewoon geval of randgeval? | na afloop op de band | klopt het? |
| --- | --- | --- | --- |
| 1001 | gewoon geval | 1010 | ja: negen plus één is tien |
| 1111 | randgeval (alleen enen) | 10000 | ja: vijftien plus één is zestien |
| 0 | randgeval (het getal 0) | 1 | ja: nul plus één is één |
| (lege band) | randgeval | 1 | een lege band is geen getal; dat de machine 1 schrijft, is een keuze |

Niet gevraagd: 1001 kost 7 stappen, 1111 10, 0 3 en de lege band 2.

**b.** De laatste regel: `q1 _ 1 ← stop`. Bij 1111 loopt de overdracht het getal uit; bij de lege band leest q1 meteen een leeg vakje. Bij 1001 stopt de overdracht al bij de 0.

**c.** Vier vakjes rechts van het laatste cijfer. Na drie stappen is het getal gelezen; daarna loopt de kop over lege vakjes steeds verder naar rechts.

**d.** Nee. Bij elk leeg vakje zegt de derde regel: "schrijf leeg, ga naar rechts, blijf in q0". Er is dus steeds een regel, de machine loopt niet vast, maar hij stopt ook nooit.

**e.** `q0 _ _ → stop` (de richting maakt niet uit). G2.3 begint bij zo'n machine die nooit stopt.

**f.** Sam testte alleen gewone gevallen. Niet getest: alleen enen (bijvoorbeeld 111, waar de overdracht het getal uitloopt) en het getal 0 of een lege band. Een getal van één cijfer (1 of 0) is ook goed.

## Opdracht 5 (havo)

**a.** Eén fase: naar rechts lopen tot het lege vakje en daar een 0 schrijven.

**b.**

| toestand | leest | schrijft | ga | nieuwe toestand |
| --- | --- | --- | --- | --- |
| q0 | 0 | 0 | → | q0 |
| q0 | 1 | 1 | → | q0 |
| q0 | _ | 0 | → | stop |

Band 101 wordt 1010 in 4 stappen.

**c.** Plan: één fase, elk symbool omkeren en doorlopen tot het lege vakje.

| toestand | leest | schrijft | ga | nieuwe toestand |
| --- | --- | --- | --- | --- |
| q0 | 0 | 1 | → | q0 |
| q0 | 1 | 0 | → | q0 |
| q0 | _ | _ | → | stop |

**d.** 1001 wordt 0110 in 5 stappen: een gewoon geval. Bij de lege band leest de machine meteen een leeg vakje en stopt na 1 stap; de band blijft leeg. Dat is het randgeval.

## Opdracht 6 (vwo)

**a.**

| invoer | n | k | stappen |
| --- | --- | --- | --- |
| 1011 | 4 | 2 | 8 |
| 1001 | 4 | 1 | 7 |
| 1110 | 4 | 0 | 6 |
| 1111 | 4 | 4 | 10 |

**b.** Stappen = n + k + 2. Controle: 4 + 1 + 2 = 7, 4 + 0 + 2 = 6 en 4 + 4 + 2 = 10.

**c.** Bij alleen enen, k = n: n + n + 2 = 2n + 2 stappen. De kop loopt n vakjes naar rechts, één stap op het lege vakje, en dan n vakjes terug plus één schrijfstap.

**d.** 2 · 100 + 2 = 202 stappen. Dat is lineaire groei (G1.1).

**e.** Op een hoog niveau is plus één één opdracht, op het laagste niveau zijn het n + k + 2 kleine stappen. De uitkomst is hetzelfde.

## Opdracht 7 (vwo)

**a.**

| toestand | leest | schrijft | ga | nieuwe toestand |
| --- | --- | --- | --- | --- |
| q1 | 0 | 1 | ← | q1 |
| q1 | 1 | 0 | ← | stop |

**b.**

| invoer | stappen | band na afloop | stop of vast? |
| --- | --- | --- | --- |
| 1100 | 8 | 1011 | stop |
| 1 | 3 | 0 | stop |
| 0 | 3 | 1 | vast: q1 leest het lege vakje links van het getal, en daar is geen regel voor |

**c.** Er is geen vast antwoord; het gaat om de redenering. Vastlopen is eerlijk: 0 min 1 bestaat niet bij natuurlijke getallen. Een regel `q1 _ _ → stop` zou stoppen met 1 op de band, en dat is fout. Wie ook ziet dat 1000 de uitkomst 0111 geeft (met een nul vooraan), heeft goed nagedacht.

**d.** (extra) Ja. Verander `q0 _ _ ← q1` in `q0 _ _ ← q2`. Voeg `q2 0 0 ← q1` en `q2 1 1 ← q1` toe: q2 slaat het laatste cijfer over. De rest blijft. 1 wordt 11, 10 wordt 100 en 111 wordt 1001.

## Exit-ticket

1. Fase 1: naar rechts lopen tot het lege vakje. Fase 2: een stap terug en de laatste 1 wissen. Regels van fase 1: `q0 1 1 → q0` en `q0 _ _ ← q1` (doel 1). Veelgemaakt: een plan zonder fasen, of alleen de regel voor 1.
2. Een invoer met een 0, bijvoorbeeld 101: er is geen regel voor het symbool 0, dus de tabel is niet compleet (doel 3). Veelgemaakt: 111 (daar zijn wel regels voor) of "de machine stopt" (stoppen en vastlopen verward).
3. Eigen antwoord. Gebruik het voor de start van G2.3.
