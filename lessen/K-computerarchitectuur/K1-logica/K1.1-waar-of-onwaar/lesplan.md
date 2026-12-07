# Lesplan K1.1: Waar of onwaar: rekenen met AND, OR en NOT

| | |
| --- | --- |
| **Code** | K1.1 |
| **Domein** | K Computerarchitectuur (keuzethema), subdomein K1 Booleaanse algebra |
| **Eindtermen** | K1 (rekenen met formules uit de Booleaanse algebra) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | E1.3 Ophalen en uitvoeren (laatste kernles over de processor); dit is de eerste les van thema K |
| **Volgende les** | K1.2 Waarheidstabellen en formules vereenvoudigen |
| **Voorkennis** | `and`, `or` en `True`/`False` in Python (D1.6); een bit is 1 of 0 en een tabel telt binair op (C4.1); de processor rekent met bits (E1.2) |

**Aanname over de buren.** Dit is de eerste les van het thema; ik stel hier de kernwoorden vast: waarheidstabel, AND, OR, NOT, formule, operator, 1 en 0 (voor waar en onwaar), en de rijvolgorde 00, 01, 10, 11. K1.2 bouwt hierop (drie variabelen, gelijke formules, De Morgan). K2.1 laat zien dat elke operator een poort is. De les noemt XOR niet; opdracht 4b laat de formule voor "precies één van de twee" zien zonder naam, zodat K2.2 er een naam aan kan geven. Ik neem aan dat E1.2 en E1.3 laten zien dat een processor opdrachten uitvoert; hier gebruik ik alleen dat een computer met bits (1 en 0) werkt.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. voor AND, OR en NOT zeggen wanneer de uitkomst 1 is en de waarheidstabel invullen;
2. de uitkomst van een formule met twee variabelen en hoogstens drie operatoren uitrekenen voor gegeven waarden, met de voorrang NOT, AND, OR en haakjes eerst;
3. de waarheidstabel van zo'n formule opstellen, met een kolom per tussenstap.

Waarom dit ertoe doet: een processor rekent met 1 en 0 en met niets anders. Elke schakeling in een chip is een AND, OR of NOT, of een combinatie daarvan. Wie hiermee kan rekenen, kan in K2 uitrekenen wat zo'n schakeling doet.

De doelen komen op slide 5, na de dozen: de leerlingen vinden de drie regels eerst zelf, daarna krijgen ze een naam.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over `and`, wisbordjes | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4 | Bedient drie dozen met schakelaars en lamp | Zoekt de regel per doos, vult opdracht 1 in |
| 0:12 | Leerdoelen | 5 | Benoemt de doelen en het waarom | Luistert |
| 0:13 | Uitleg stap 1 tot 3 | 6, 7, 8 | Geeft AND, OR en NOT hun naam en tabel | Koppelt elke doos aan een naam |
| 0:17 | Controle 1 | 9 | Wisbordvraag over OR | Schrijft, steekt op |
| 0:20 | Voordoen | 10, 11 | Rekent twee formules uit, hardop | Zegt mee vanaf klik 2 |
| 0:24 | Controle 2 | 12 | Wisbordvraag over voorrang | Schrijft, steekt op |
| 0:25 | Uitleg stap 4 en voordoen | 13 | Bouwt de tabel van een formule kolom voor kolom op | Voorspelt elke kolom |
| 0:29 | Controle 3 | 14 | Wisbordvraag: de laatste kolom | Schrijft, steekt op |
| 0:31 | Begeleide inoefening | 15, 16 | Ik doe, wij doen, jij doet; controle 4 | Werkblad opdracht 2 |
| 0:36 | Zelfstandig werken | 17 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 18, 19 | Exit-ticket, vooruitblik | Vult briefje in |

De tijden tellen op tot 50 minuten: 3 + 9 + 1 + 7 + 5 + 6 + 5 + 10 + 3 + 1 = 50. (De ontdekking is 9 minuten omdat de leerlingen drie tabellen invullen; uitleg stap 1 tot en met controle 1 is 7 minuten.)

**Loopt de les uit:** doe doos 3 klassikaal en vul de tabel samen in; laat slide 11 (haakjes) vervallen, controle 2 gaat dan over `NOT A OR B` zonder haakjesvoorbeeld; kort het zelfstandig werken in tot opdracht 3 en 5. Controle 1, 3 en 4 en het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit D1.6: `leeftijd >= 12 and heeft_kaartje` met `leeftijd = 15` en `heeft_kaartje = False`. Iedereen schrijft een letter en steekt op mijn teken tegelijk op.

- Goed antwoord: B (`False`).
- Wie A (`True`) kiest, leest `and` als `or`, of kijkt alleen naar de leeftijd.
- Wie C (foutmelding) of D (15) kiest, ziet een voorwaarde niet als één `True` of `False`: terug naar D1.6.
- Mondeling daarna: "Hoeveel bits heeft een lamp die aan of uit kan zijn?" (één: 1 of 0, uit C4.1).

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | In elke doos zit een regel, en een tabel met alle standen laat hem zien (zelf ontdekt) | Nog geen namen |
| 1 | 6 | Waarheidstabel, 1 en 0, en AND | Geen formules met meer dan één operator |
| 2 | 7 | OR: ook allebei 1 geeft 1 | Geen "of" uit gewone taal in detail |
| 3 | 8 | NOT: één invoer, draait om | Nog geen combinaties |
| 4 | 10, 11 | Een formule uitrekenen: invullen, haakjes eerst, NOT voor AND voor OR | Nog niet vereenvoudigen (K1.2) |
| 5 | 13 | Een formule als tabel: een kolom per tussenstap | Nog geen drie variabelen (K1.2) |

**Ontdekken (slide 3 en 4, 9 minuten).**

1. Slide 3: ik leg uit dat elke doos een geheime regel heeft en dat ze moeten uitzoeken wanneer de lamp brandt. Zeg: "Alle standen proberen. Hoeveel zijn dat bij twee schakelaars?" (vier).
2. Slide 4: ik bedien de dozen, de klas zegt welke stand ik probeer. De leerlingen vullen werkblad opdracht 1 in. Doos 1 en 2 kosten elk drie minuten, doos 3 een minuut.
3. Aan het eind zegt een leerling elke regel in eigen woorden. Vragen die helpen: "Wat is de enige stand waarbij het lampje brandt?", "Brandt de lamp bij 1 1 in doos 2? Verwacht je dat?"
4. Doos 1 is AND, doos 2 is OR, doos 3 is NOT. Dat zeg ik pas op slide 6, 7 en 8.

## Voordoen (hardop denken)

**Slide 10, 2 minuten.** `A AND NOT B` met A = 1 en B = 0. Eén klik per denkstap:

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Dit is een formule met twee operatoren. Ik wil weten wat eruit komt als A 1 is en B 0." |
| 1 | "Eerst vul ik de waarden in. A wordt 1, B wordt 0." |
| 2 | "Welke operator reken ik eerst? NOT hoort bij alleen B, dus NOT gaat voor AND. NOT 0 is 1. Nu staat er 1 AND 1." |
| 3 | "1 AND 1 is 1. De uitkomst is 1." |

**Slide 11, 2 minuten.** `NOT (A OR B)` met A = 0 en B = 1, zelfde zinnen. Klik 2: "Er staan haakjes, dus daar begin ik. 0 OR 1 is 1. Pas daarna het NOT om het haakje." Ik zeg erbij: zonder haakjes was het `NOT A OR B` geweest en hoort NOT alleen bij A.

**Slide 13, 4 minuten.** De tabel van `A AND NOT B`. Eerst de vier rijen. Klik 1 (NOT B): "Ik begin met het deel dat het eerst moet: NOT B. B is 0 in rij 1 en 3, dus daar wordt het 1." Klik 2: "Nu de AND met A en de kolom hiernaast. Alleen in rij 3 zijn ze allebei 1." Ik koppel aan slide 10: dat was rij 3, A = 1 en B = 0, uitkomst 1. De klas voorspelt elke kolom voor ik klik.

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Overal geldt: iedereen antwoordt tegelijk op een wisbordje en ik ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | A OR B bij A = 1 en B = 1 | A (1) | 1 | De drie tabellen samen nalopen, vooral de laatste rij van OR |
| 2 | 12 | NOT A OR B bij A = 0 en B = 1 | D (1, want NOT 0 is 1 en 1 OR 1 is 1) | 2 | Nog één voorbeeld: A = 1, B = 0, `NOT A AND B` |
| 3 | 14 | Laatste kolom van NOT A OR B | C (1 1 0 1) | 3 | NOT A en daarna de OR samen doen, rij voor rij |
| 4 | 16 | Laatste kolom van NOT (A OR B), alleen gemaakt | D (1 0 0 0) | 2 en 3 | Opdracht 2b klassikaal, zelfstandig werk inkorten |

**Begeleide inoefening (slide 15 en 16, 5 minuten), werkblad opdracht 2.**

- Ik doe: tabel van `A OR NOT B`, kolom NOT B op het bord, de klas zegt voor ("tussenstap eerst, dan de OR").
- Wij doen: de laatste kolom samen, rij voor rij (1 0 1 1).
- Jij doet: `NOT (A OR B)` alleen. Daarna controle 4 op het wisbordje.

Wat de foute antwoorden betekenen:

- Moment 1, B (0): leest OR als "het één of het ander". Terug naar de laatste rij van de OR-tabel.
- Moment 1, C of D: heeft de tabel niet als regel onthouden.
- Moment 2, B: zet haakjes om `A OR B` en past NOT toe op het geheel; NOT geldt alleen voor wat er direct achter staat.
- Moment 2, A: leest OR als AND. Moment 2, C: denkt dat NOT 0 gelijk is aan 0.
- Moment 3, A (1 1 0 0): geeft de tussenkolom NOT A. B (0 1 0 1): geeft kolom B. D: ontkent het geheel.
- Moment 4, A (0 1 1 1): vergeet het NOT. B (1 1 1 0): rekent NOT (A AND B). C (0 0 0 1): rekent AND in plaats van OR.

## Zelfstandig werken

**Slide 17, 10 minuten, inclusief het pakken van pen en werkblad.** Alleen starten als controle 4 goed ging. Anders eerst opdracht 2b klassikaal en de tijd inkorten.

| Opdracht | Inhoud | Minuten | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 3a tot en met 3d | Formules uitrekenen voor gegeven waarden | 3 (havo), 1 (vwo, alleen c en d) | in de les | c en d in de les |
| 4a | Tabel van `NOT A AND NOT B` | 3 | in de les | overslaan |
| 4b | Tabel van `(A OR B) AND NOT (A AND B)` | 4 | huiswerk | in de les |
| 5 | Van zin naar formule | 3 | in de les, a en b | in de les, a tot en met c |
| 6 | Python: een tabel laten printen | 10 | huiswerk | huiswerk |
| 7 | Hoeveel tabellen zijn er mogelijk? | 3 | extra | als er tijd over is, anders huiswerk |

Budget: havo 3 + 3 + 3 = 9 minuten, vwo 1 + 4 + 3 = 8 minuten, dan opdracht 7 (3 minuten) of opdracht 5c verder. Computers zijn alleen nodig voor opdracht 6.

**Huiswerk:** havo ongeveer 15 minuten (4b en 6), vwo ongeveer 12 minuten (6 en wat van 5 en 7 nog niet af is).

## Afsluiting (exit-ticket)

**Slide 18, 3 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Wanneer is A AND B gelijk aan 1? En A OR B? (doel 1)
2. Reken uit: A = 1, B = 1, formule `NOT (A AND B)`. (doel 2; antwoord 0)
3. Wat snap je nog niet helemaal?

Doel 3 is gecontroleerd bij controle 3 en 4 en in opdracht 2. Na de les sorteer ik op vraag 2: bij veel fouten begint K1.2 met één extra uitrekenopgave.

Slide 19 is de vooruitblik: lijken `NOT (A AND B)` en `NOT A OR NOT B` op elkaar, en doen ze hetzelfde?

## Differentiatie havo/vwo

- **Havo:** opdracht 3 tot en met 5a en 5b in de les; 4b en de Python-opdracht als huiswerk. Alles met twee variabelen en hoogstens drie operatoren.
- **Vwo:** opdracht 4b (de formule voor "precies één van de twee") en 7 (16 mogelijke tabellen, 2 tot de macht 4: elke kolom van 4 bits is een tabel). Dat raakt aan K1.2, waar het aantal rijen 2 tot de macht n wordt.
- **Sneller klaar (beide):** opdracht 6.
- **Meer steun nodig:** opdracht 2 nog een keer, met een tussenkolom per operator.

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| OR is "het één of het ander, niet allebei" | Antwoord B bij controle 1; rij 1 1 van OR op nul | De OR-tabel, laatste rij; vergelijk met `or` in Python |
| NOT geldt voor alles wat erna komt | Antwoord B bij controle 2 | Haakjes: `NOT A OR B` is anders dan `NOT (A OR B)`; slide 11 |
| AND en OR zijn hetzelfde als je er maar naar kijkt | Verwisselt de kolommen | De doos: "wanneer brandt hij alleen bij 1 1?" |
| Een tabel invullen kan zonder tussenkolom | Rekenfouten in ingewikkelde formules | Kolom per tussenstap, slide 13 |
| 1 is "een getal", niet "waar" | Rekent 1 + 1 = 2 | Eén bit heeft alleen 1 en 0; True en False zijn dat in Python ook |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- K1.1` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Slide 4 (de dozen) is interactief en hangt niet aan het kliknummer: bedien hem in het venster dat de klas ziet, niet in de presentatorweergave. De standen die je probeert, komen in het logboek onder elke doos; met "Wis" begin je opnieuw.
- Een computer met Python voor opdracht 6 (mag thuis).
- De notatie AND, OR en NOT staat in woorden, niet in symbolen, zodat hij aansluit op Python. Welke symbolen (·, +, ¬) het schoolexamen verwacht: nakijken: bij de eigen sectie of de examenopdracht.
