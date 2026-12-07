# Lesplan K1.2: Waarheidstabellen en formules vereenvoudigen

| | |
| --- | --- |
| **Code** | K1.2 |
| **Domein** | K Computerarchitectuur (keuzethema), subdomein K1 Booleaanse algebra |
| **Eindtermen** | K1 (rekenen met formules uit de Booleaanse algebra) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | K1.1 Waar of onwaar: rekenen met AND, OR en NOT |
| **Volgende les** | K2.1 Van formule naar poort |
| **Voorkennis** | AND, OR, NOT, waarheidstabel, 1 en 0, tussenkolommen, voorrang NOT, AND, OR en haakjes (K1.1); binair tellen (C4.1); `and`, `or`, `not` en `for`-lussen in Python (D1.6, D1.8) |

**Aanname over de buren.** K1.1 is door een andere sessie van mij gebouwd en ik gebruik de afspraken daaruit: formules met de woorden AND, OR en NOT, waarden 1 en 0, rijen in de volgorde 00, 01, 10, 11, een kolom per tussenstap. K1.1 noemt het woord "gelijk" voor formules nog niet en noemt XOR niet; beide komen hier of in K2.2. Ik neem aan dat K2.1 de schakeling tekent (formule naar poort) en dat K2.2 de som en overdracht van een opteller met drie ingangen nodig heeft: daarom oefent deze les tabellen met drie variabelen. Ik beloof K2.1 niets behalve de vooruitblik op slide 18.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. de waarheidstabel van een formule met drie variabelen maken (acht rijen, binair geteld) en zeggen dat n variabelen 2 tot de macht n rijen geven;
2. met waarheidstabellen beslissen of twee formules gelijk zijn;
3. een formule vereenvoudigen met de wetten van De Morgan en de dubbele ontkenning, en elke stap met een regel onderbouwen.

Waarom dit ertoe doet: een kortere formule is een kleinere schakeling, met minder poorten, minder stroom en minder chip. En met een tabel kun je altijd controleren of omschrijven goed is gegaan.

De doelen komen op slide 6, na het zoekspel: de leerlingen ontdekken eerst zelf dat verschillend uitziende formules hetzelfde kunnen doen.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag uit K1.1, wisbordjes | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4, 5 | Zes formules, de tabel klikt per kolom open, geeft het idee de naam "gelijk" | Maakt in tweetallen de zes kolommen (opdracht 1), zoekt de paren |
| 0:11 | Leerdoelen | 6 | Benoemt de doelen en het waarom | Luistert |
| 0:12 | Controle 1 | 7 | Wisbordvraag: zijn deze twee gelijk? | Schrijft, steekt op |
| 0:14 | Uitleg stap 2 en voordoen | 8 | Bouwt de tabel met drie variabelen op | Voorspelt het aantal rijen en elke kolom |
| 0:19 | Controle 2 | 9 | Wisbordvraag: rijen bij vier variabelen | Schrijft, steekt op |
| 0:20 | Uitleg stap 3 | 10 | Geeft de gelijke paren uit het spel hun naam: De Morgan | Zegt de regels in eigen woorden |
| 0:22 | Voordoen | 11 | Schrijft een formule om, hardop | Zegt de regelnamen mee |
| 0:25 | Controle 3 | 12 | Wisbordvraag: omschrijven | Schrijft, steekt op |
| 0:27 | Uitleg stap 4 | 13 | Bewijst een regel met een tabel | Voorspelt, kijkt |
| 0:30 | Begeleide inoefening | 14, 15 | Ik doe, wij doen, jij doet; controle 4 | Werkblad opdracht 3 |
| 0:36 | Zelfstandig werken | 16 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 17, 18 | Exit-ticket, vooruitblik | Vult briefje in |

De tijden tellen op tot 50 minuten: 3 + 8 + 1 + 2 + 6 + 7 + 3 + 6 + 10 + 3 + 1 = 50.

**Loopt de les uit:** slide 13 (regel bewijzen met een tabel) vervalt; opdracht 4a vraagt hetzelfde. Laat in de ontdekking e en f klassikaal doen. Kort het zelfstandig werken in tot opdracht 4 of 5a. Controle 1, 3, 4 en het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Welke formule geeft 1 bij A = 0 en B = 1? Opties: `A AND B`, `NOT A AND B`, `NOT B`, `A AND NOT B`. Iedereen schrijft een letter en steekt tegelijk op.

- Goed antwoord: B (`NOT A AND B`).
- Wie D kiest, heeft A en B verwisseld; wie A kiest, vergeet het NOT; wie C kiest, rekent NOT B niet uit.
- Mondeling: "Hoeveel rijen heeft een tabel met twee variabelen?" (vier, in de volgorde 00, 01, 10, 11).

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | Formules die er verschillend uitzien kunnen hetzelfde doen (zelf ontdekt) | Nog geen namen |
| 1 | 5 | Dezelfde laatste kolom betekent: de formules zijn gelijk | Nog geen regels |
| 2 | 8 | Drie variabelen: acht rijen, 2 tot de macht n | Geen vier variabelen in de tabel (alleen tellen) |
| 3 | 10, 11 | De Morgan en de dubbele ontkenning, om te schrijven | Geen andere regels |
| 4 | 13 | Een regel bewijs je met een tabel (opname) | De rest van de regelkaart: op het werkblad |

**Ontdekken (slides 3 tot en met 5, 8 minuten).**

1. Slide 3: "Zes formules. Welke doen precies hetzelfde?" Op het werkblad (opdracht 1) staan ze als a tot en met f. In tweetallen: de een maakt a, b en c, de ander d, e en f; elke kolom heeft vier rijen. Daarna vergelijken ze met hun buur.
2. Slide 4: ik klik de kolommen open, de klas controleert de eigen kolom. De paren zijn a en d (1 1 1 0), b en f (1 0 0 0), c en e (0 0 1 1).
3. Een leerling zegt de regel: dezelfde laatste kolom, dus hetzelfde gedrag. Daarna slide 5, het woord "gelijk" (ook wel equivalent).

Ik zeg tot slide 5 niets over De Morgan. Vragen die helpen: "Zien ze er hetzelfde uit?", "In welke rij ben je zeker dat ze verschillen?"

## Voordoen (hardop denken)

**Slide 8, 5 minuten.** Eerst voorspellen: hoeveel rijen bij drie variabelen? De klas zegt het; klik 1 toont de acht rijen. Ik zeg: "De rijen tellen binair op, 000 tot en met 111, van 0 tot 7 zoals in C4.1. Elke extra variabele verdubbelt het aantal rijen: 2, 4, 8, dus 2 tot de macht n." Daarna per klik:

| Klik | Wat ik zeg |
| --- | --- |
| 2 | "A AND B: alleen in de laatste twee rijen zijn A en B allebei 1." |
| 3 | "NOT C: waar C 0 is, wordt het 1." |
| 4 | "Nu de OR van die twee kolommen: 1 0 1 0 1 0 1 1." |

**Slide 11, 3 minuten.** `NOT (A AND NOT B)` omschrijven. Hardop:

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Er staat een NOT voor een haakje, dus De Morgan." |
| 1 | "NOT gaat naar binnen, de AND wordt een OR. A AND NOT B wordt NOT A OR NOT NOT B. Het NOT bij B komt erbij, niet in de plaats." |
| 2 | "NOT NOT B heft zich op, dus B. Klaar: NOT A OR B." |
| 3 | "Klopt het? A AND NOT B is 0 0 1 0, dus NOT daarvan is 1 1 0 1. NOT A OR B is ook 1 1 0 1." |

Ik zeg erbij: elke stap heeft een regelnaam; wie een stap niet kan benoemen, schrijft hem niet op.

## Begeleide inoefening en controle van begrip

Vier controlemomenten, overal wisbordjes en de 80%-regel.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Zijn `NOT (A AND B)` en `NOT A AND NOT B` gelijk? | C (nee, rij 01 en 10 verschillen) | 2 | De twee kolommen naast elkaar leggen |
| 2 | 9 | Rijen bij vier variabelen | A (16) | 1 | De acht rijen nogmaals tonen en verdubbelen |
| 3 | 12 | `NOT (NOT A OR B)` omgeschreven | D (`A AND NOT B`) | 3 | Stap voor stap op het bord, met regelnamen |
| 4 | 15 | `NOT (A OR NOT B)` korter | B (`NOT A AND B`) | 3 | Opdracht 3 klassikaal met een andere formule |

**Begeleide inoefening (slide 14 en 15, 6 minuten), werkblad opdracht 3.**

- Ik doe: de eerste stap op het bord: De Morgan, `NOT A AND NOT NOT B`.
- Wij doen: de klas zegt de volgende stap (dubbele ontkenning) en de korte formule.
- Jij doet: controleer het antwoord met een tabel (opdracht 3b), daarna controle 4 op het wisbordje.

Wat de foute antwoorden betekenen:

- Moment 1, A: oordeelt op het uiterlijk. B: kijkt naar de rijen waar ze gelijk zijn. D: ziet maar één verschil. Zeg: één rij met een ander antwoord is genoeg.
- Moment 2, B (8): telt er twee bij op in plaats van te verdubbelen. C (12): telt er vier bij op.
- Moment 3, A: past De Morgan toe maar vergeet de dubbele ontkenning. B: wisselt AND niet om in OR. C: draait de verkeerde variabele om.
- Moment 4, A: verwisselt de variabelen. C: wisselt de AND niet om. D: haalt het buitenste NOT weg zonder regel.

## Zelfstandig werken

**Slide 16, 10 minuten, inclusief het pakken van pen en werkblad.** Alleen starten als controle 4 goed ging. Anders eerst opdracht 3 klassikaal met `NOT (NOT A AND B)` en de tijd inkorten.

| Opdracht | Inhoud | Minuten | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 2 | Tabel met drie variabelen | 4 | in de les | overslaan |
| 4a | Zijn `A OR (A AND B)` en `A` gelijk? | 3 | in de les | overslaan |
| 4b | Zijn `A AND (B OR C)` en `(A AND B) OR (A AND C)` gelijk? | 5 | extra | in de les |
| 5a | `NOT (NOT A AND NOT B)` korter | 3 | in de les | in de les (2 minuten) |
| 5b | `NOT (A AND B) AND A`: bewijs met een tabel (havo), herschrijf met de regelkaart (vwo) | 3 | huiswerk | in de les |
| 6 | Python: gelijkheid laten controleren | 10 | huiswerk | huiswerk |

Budget: havo 4 + 3 + 3 = 10 minuten, vwo 5 + 2 + 3 = 10 minuten. Computers zijn alleen nodig voor opdracht 6.

**Huiswerk:** havo ongeveer 15 minuten (5b en 6), vwo ongeveer 12 minuten (6 en wat nog niet af is).

## Afsluiting (exit-ticket)

**Slide 17, 3 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Hoeveel rijen heeft een tabel met vijf variabelen? (doel 1, antwoord 32)
2. Zijn `A OR (A AND B)` en `A` gelijk? Hoe weet je dat? (doel 2, antwoord: ja, de tabel geeft voor elke rij dezelfde uitkomst, 0 0 1 1)
3. Schrijf `NOT (NOT A AND B)` korter. (doel 3, antwoord `A OR NOT B`)

Vragen 1 en 3 vertellen of K2.1 een korte herhaling nodig heeft (acht rijen, De Morgan). Slide 18 is de vooruitblik: een formule wordt een schakeling.

## Differentiatie havo/vwo

- **Havo:** twee en drie variabelen, De Morgan en dubbele ontkenning; gelijkheid bewijzen met een tabel; de regelkaart mag altijd gebruikt worden.
- **Vwo:** ook de verdeelwet (4b) en herschrijven met de regelkaart zonder tabel (5b). Vwo ziet dat een tabel een bewijs is: acht rijen zijn alle mogelijkheden.
- **Sneller klaar (beide):** opdracht 6, Python laat zien of twee formules gelijk zijn.
- **Meer steun nodig:** opdracht 3 met de regelkaart ernaast, en de tabel eerst invullen voor je omschrijft.

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| Formules die er anders uitzien doen iets anders | Antwoord A bij controle 1 | Opdracht 1: de paren a-d, b-f, c-e |
| Eén rij gelijk is genoeg | Antwoord B of D bij controle 1 | "Eén rij anders is genoeg om niet gelijk te zijn" |
| Bij De Morgan blijft de operator hetzelfde (`NOT (A AND B)` is `NOT A AND NOT B`) | Antwoord A of B bij controle 3 | Slide 4: a en b hebben verschillende kolommen |
| Drie variabelen is zes rijen (twee keer drie) | Antwoord C bij controle 2 of 6 rijen op het werkblad | Verdubbelen: elke variabele zet de rijen er nog eens onder |
| Een tabel van een paar rijen is een bewijs | Maakt maar twee van de vier rijen | Een bewijs heeft alle rijen |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- K1.2` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md) met regelkaart, één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Een computer met Python voor opdracht 6 (mag thuis).
- Namen als "De Morgan" zijn de gangbare namen voor deze regels; of het schoolexamen de naam eist: nakijken: bij de eigen sectie.
