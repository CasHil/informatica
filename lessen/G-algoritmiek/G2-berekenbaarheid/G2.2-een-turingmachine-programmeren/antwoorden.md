# Antwoorden G2.2: Een Turingmachine programmeren

Alle uitkomsten en stappenaantallen zijn nagerekend met een simulator in Python (en de machine in opdracht 8 met `turing.py`).

## Opdracht 0

**0a.** (T2) Voorbeeld: "In welke fase ik zat: nog naar rechts lopen, of al aan het optellen." Een goed antwoord noemt de fase, niet de plek. Een plek ("waar ik was") onthoudt de band zelf.

**0b.** (T2) Fase 1: naar rechts lopen tot het einde van het getal (het lege vakje). Fase 2: terug naar links en optellen met overdracht (een 1 wordt 0, een 0 wordt 1).

Ronde 2: 111 wordt 1000. De kop schrijft de laatste 1 in het lege vakje links van het getal: het getal wordt één cijfer langer.

## Opdracht 1

**1a.** (T1)

| toestand | leest | schrijft | ga | nieuwe toestand |
| --- | --- | --- | --- | --- |
| even | 0 | 0 | → | even |
| even | 1 | 1 | → | oneven |
| even | _ | E | ← | stop |
| oneven | 0 | 0 | → | oneven |
| oneven | 1 | 1 | → | even |
| oneven | _ | N | ← | stop |

De richting bij de laatste twee regels mag ook `→`: de machine stopt toch. Elke toestand heeft drie regels, voor 0, 1 en leeg: de tabel is compleet.

**1b.** (T1) Band 1001: twee enen, dus `E`, achter de rij: 1001E. Vijf stappen (vier cijfers en één stap voor het lege vakje).

**1c.** (T1) Band 111: drie enen, dus `N`: 111N, in vier stappen.

Veelgemaakte fouten: het laatste cijfer bepaalt het antwoord (1001 eindigt op 1, dus "oneven"); nullen tellen mee.

## Opdracht 2

**2a.** (T1) Band 1101.

| stap | toestand | de kop leest | schrijft | ga | nieuwe toestand | band daarna |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | q0 | 1 | 1 | → | q0 | 1101 |
| 2 | q0 | 1 | 1 | → | q0 | 1101 |
| 3 | q0 | 0 | 0 | → | q0 | 1101 |
| 4 | q0 | 1 | 1 | → | q0 | 1101 |
| 5 | q0 | _ | _ | ← | q1 | 1101 |
| 6 | q1 | 1 | 0 | ← | q1 | 1100 |
| 7 | q1 | 0 | 1 | ← | stop | 1110 |

**2b.** (T1) `1110`. 1101 is dertien, 1110 is veertien. Zeven stappen.

Veelgemaakte fouten: bij stap 5 de band veranderen (de kop schrijft daar een leeg vakje, dat verandert niets); bij stap 7 de toestand q1 laten staan in plaats van `stop`.

## Opdracht 3

**3a.** (T2)

| invoer | gewoon of rand? | na afloop op de band | klopt het? |
| --- | --- | --- | --- |
| 1001 | gewoon geval | 1010 | ja (negen plus één is tien) |
| 1111 | randgeval (alles enen) | 10000 | ja (vijftien plus één is zestien) |
| 0 | randgeval (het getal nul) | 1 | ja (nul plus één is één) |
| (lege band) | randgeval | 1 | de lege band is hier "geen getal"; de machine schrijft 1: dat is een keuze, geen fout, zolang je weet wat je wilt |

Stappen (niet gevraagd): 1001 in 7 stappen, 1111 in 10, 0 in 3, de lege band in 2.

**3b.** (T2) De laatste regel: `q1 _ 1 ← stop` (q1 leest een leeg vakje: de overdracht loopt het getal uit). Hij wordt bij 1111 gebruikt omdat alle cijfers 1 zijn, en bij de lege band omdat q1 meteen een leeg vakje leest. Bij 1001 stopt de overdracht bij de 0.

**3c.** (I) De machine loopt steeds verder naar rechts. Hij leest een leeg vakje, de derde regel zegt "schrijf leeg, ga naar rechts, blijf in q0", en dat gaat eindeloos door. Hij stopt nooit (hij gaat eeuwig door) en loopt ook niet vast: er is steeds een regel. De fout is de derde regel. Een goede regel: `q0 _ _ → stop` (de richting maakt niet uit).

Opmerking voor de docent: dit is een machine die nooit stopt; G2.3 begint hier.

**3d (huiswerk).** (I) Sam testte alleen gewone gevallen. Niet getest: een randgeval waarin alle cijfers 1 zijn (bijvoorbeeld 111 of 1111, de overdracht loopt het getal uit) en de lege band of het getal nul (bijvoorbeeld 0). Goed is ook: een getal van één cijfer (1 of 0).

## Opdracht 4 (havo)

**4a.** (T2) (In de les alleen het plan; de tabel mag huiswerk zijn.) Plan: één fase, naar rechts lopen tot het lege vakje en daar een 0 schrijven.

| toestand | leest | schrijft | ga | nieuwe toestand |
| --- | --- | --- | --- | --- |
| q0 | 0 | 0 | → | q0 |
| q0 | 1 | 1 | → | q0 |
| q0 | _ | 0 | → | stop |

Band 101 wordt 1010 in vier stappen.

**4b (huiswerk).** (T2) Plan: één fase, elk symbool omkeren en doorlopen tot het lege vakje.

| toestand | leest | schrijft | ga | nieuwe toestand |
| --- | --- | --- | --- | --- |
| q0 | 0 | 1 | → | q0 |
| q0 | 1 | 0 | → | q0 |
| q0 | _ | _ | → | stop |

**4c (huiswerk).** (T2) 1001 wordt 0110 in vijf stappen: een gewoon geval. De lege band is het randgeval: de machine leest meteen een leeg vakje en stopt in één stap; de band blijft leeg. Goed is ook: een getal van één cijfer.

## Opdracht 5 (vwo)

**5a.** (T1)

| invoer | n | k | stappen |
| --- | --- | --- | --- |
| 1011 | 4 | 2 | 8 |
| 1001 | 4 | 1 | 7 |
| 1110 | 4 | 0 | 6 |
| 1111 | 4 | 4 | 10 |

**5b.** (I) 4 + 2 + 2 = 8, 4 + 1 + 2 = 7, 4 + 0 + 2 = 6, 4 + 4 + 2 = 10: het klopt. Het hoogste aantal is bij k = n, dus alleen enen: n + n + 2 = 2n + 2 stappen (bij 1111 is dat 10). De machine loopt eerst n vakjes naar rechts, draait om, en loopt dan hooguit n vakjes terug, plus de stap op het lege vakje.

**5c (huiswerk).** (I) 2 · 100 + 2 = 202 stappen. Het aantal stappen is een rechte lijn in n: lineaire groei (G1.1). Python telt `getal + 1` als één opdracht, de machine gebruikt n + k + 2 kleine stappen: op een hoger niveau één stap, op een lager niveau veel stappen. Het is dezelfde uitkomst (zie G2.1, slide met de niveaus).

## Opdracht 6 (vwo)

**6a.** (I)

| toestand | leest | schrijft | ga | nieuwe toestand |
| --- | --- | --- | --- | --- |
| q1 | 0 | 1 | ← | q1 |
| q1 | 1 | 0 | ← | stop |

(De regels van q0 zijn die van plus één: doorlopen tot het lege vakje en dan `q0 _ _ ← q1`.)

**6b (huiswerk).** (T2) 1100 wordt 1011 in 8 stappen, eindigend in `stop`. De band 1 wordt 0 in 3 stappen, `stop`. De band 0: de machine loopt vast na 3 stappen. Hij staat dan in q1, de band is `1` (hij had de 0 al in een 1 veranderd) en de kop staat links van het getal op een leeg vakje: er is geen regel voor q1 en een leeg vakje.

**6c (huiswerk).** (I) Er is geen goed antwoord; het gaat om de redenering. Vastlopen is eerlijk: 0 min 1 bestaat bij natuurlijke getallen niet, dus er is geen antwoord. Een regel `q1 _ _ → stop` zou stoppen met een band die 1 laat zien, en dat is fout. Een goede oplossing: vastlopen laten, of een eigen fouttoestand toevoegen. Wie ook merkt dat 1000 het getal 0111 geeft (een voorloopnul), heeft goed nagedacht: de uitkomst is juist, maar de notatie heeft een nul te veel.

## Opdracht 7

(I) Vrij werk. Let op: een plan in fasen, een compleet tabelletje (elke toestand heeft een regel voor elk symbool dat kan voorkomen) en een test met minstens één randgeval.

## Opdracht 8 (huiswerk)

**8a.** (T1) `1100_` na 8 stappen. Het programma zet er een leeg vakje achter, omdat de kop op het lege vakje rechts van het getal komt.

**8b.** (T1) `1110_` na 7 stappen: gelijk aan de spoortabel van opdracht 2.

**8c.** (T2) Het programma print: "De kop is links van de band gelopen: dat kan deze versie niet." Bij 111 moet de kop links van het getal schrijven en de lijst begint bij 0, dus daar is geen vakje. Oplossing: `def draai(regels, band, kop=0):` en de regel `kop = 0` in de functie weghalen (wie `kop` als parameter geeft, gebruikt die). Dan `draai(regels, ["_", "1", "1", "1"], 1)`: de band wordt `1000_` na 8 stappen.

**8d (extra).** (T2) Met `["_"] + list(bin(n)[2:])` en `kop = 1`:

| n | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| stappen | 3 | 4 | 4 | 6 | 5 | 6 | 5 | 8 | 6 | 7 | 6 | 8 | 6 | 7 | 6 | 10 |

Het meeste (10) kost 15, en 7 en 11 kosten er 8: alle getallen met veel enen aan het eind. Dat past bij n + k + 2.

## Exit-ticket

1. (T2) Fases: (1) naar rechts lopen tot het lege vakje; (2) een stap terug en de laatste 1 wissen. Regels van fase 1: `q0 1 1 → q0` en `q0 _ _ ← q1`. Fase 2 (niet gevraagd): `q1 1 _ → stop`. Goed is elk plan dat de fases benoemt en een toestand per fase gebruikt. Veelgemaakte antwoorden: een plan zonder fasen ("loop naar rechts en tel op") en regels zonder toestand, of alleen de regel voor 1 (de regel voor het lege vakje vergeten).
2. (T2) Een invoer met een 0, bijvoorbeeld 101: in q0 leest de machine een 0 en er is geen regel voor. De tabel is niet compleet: er is geen regel voor het symbool 0. Goed is ook: "een symbool waar geen regel voor is". Veelgemaakte antwoorden: 111 (alleen enen en een leeg vakje: daar zijn regels voor) en "de machine stopt" (vastlopen en stoppen verward).
3. Vrije vraag. Sorteer: wie "waarom een fase een toestand is" of "hoe ik test" schrijft, krijgt dat de volgende les kort opnieuw uitgelegd.
