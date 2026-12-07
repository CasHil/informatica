# Lesplan G2.1: Wat is rekenen? De Turingmachine

| | |
| --- | --- |
| **Code** | G2.1 |
| **Domein** | G Algoritmiek, berekenbaarheid en logica (keuzethema), subdomein G2 Berekenbaarheid |
| **Eindtermen** | G2 (berekeningen op verschillende abstractieniveaus karakteriseren; klassieke onberekenbare problemen herkennen: de eerste stap, de Turingmachine als model van rekenen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | G1.5 Goed genoeg: heuristieken (vwo: G1.6 P en NP) |
| **Volgende les** | G2.2 Een Turingmachine programmeren |
| **Voorkennis** | toestand, overgang en overgangstabel van een eindige automaat (B3.1 tot en met B3.4); de spoortabel (D1.7); een lijst en een dictionary (D1.13, D1.16) en een functie met `while` voor het huiswerk; een processor die opdrachten uitvoert (E1.2, E1.3) en dat Python naar machinecode wordt vertaald (E1.5); stappen tellen en lineair (B1.7, G1.1) voor vwo-opdracht 5 |

**Aanname over de buren.** G1.5 gaat over "goed genoeg" (heuristieken); ik neem alleen de titel aan. Deze les begint een nieuwe vraag: niet hoe snel iets uit te rekenen is, maar wat rekenen eigenlijk is. De lessen G2.2 en verder neem ik aan op titel: G2.2 programmeren van een Turingmachine, G2.3 het stopprobleem. G2.2 (door een collega gebouwd) gebruikt dezelfde notatie als hier (`q0 1 1 → q0`, `_` voor een leeg vakje, `stop` als eindtoestand, een spoortabel van een machine) en laat de toestand pas daar "een fase" worden: ik laat de toestand hier alleen een naam in de kop zijn, zonder te zeggen waarvoor je er meer dan één nodig hebt. Van de E-lessen gebruik ik de oefenmachine uit E1.3 (opdrachten LAAD, TEL, BEWAAR, STOP; TEL 8 telt de inhoud van cel 8 erbij) en dat een Python-programma uiteindelijk machinecode wordt (E1.5). Voor 3 + 2 staat 3 in cel 7 en 2 in cel 8: LAAD 7, TEL 8, BEWAAR 9, STOP. Van de B3-lessen gebruik ik de woorden toestand, overgang en overgangstabel en dat een eindige automaat niet kan schrijven.

**De Turingmachine in deze les.** Een band met vakjes (symbolen `1`, `+`, `_` voor leeg), een kop die één vakje leest, schrijft en één vakje opschuift, een toestand (een naam) en regels (`toestand leest schrijft richting nieuwe-toestand`). De regelkaart is een vaste machine die twee rijen enen optelt (unair): `111+11` wordt `11111`. De machine doet dat in a + b + 3 stappen. Eindigen kan op twee manieren: `stop`, of vastlopen (geen regel).

**Nieuwe woorden in deze les.** **Turingmachine**, **band**, **kop**, **toestand**, **regel**, **stop**, **vastlopen**, **abstractieniveau** (de graad van detail waarmee je een berekening beschrijft: Python, machinetaal, Turingmachine). **Spoortabel** is een bekend woord (D1.7); hier is een rij een stap van de machine.

Wat deze les niet doet: zelf een machine ontwerpen (G2.2), de vraag of een machine altijd stopt (G2.3), meer dan één band of meer symbolen dan 1, +, _ en een enkele ander teken, en het bewijs van de stelling van Church en Turing (alleen genoemd, voor vwo).

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een gegeven Turingmachine op een strook uitvoeren en elke stap noteren in een spoortabel (toestand, wat de kop las, wat hij schrijft, welke kant op, nieuwe toestand, de band daarna);
2. de onderdelen band, kop, toestand en regel noemen, een regel in woorden lezen, en zeggen wanneer de machine stopt en wanneer hij vastloopt;
3. dezelfde berekening op drie niveaus beschrijven (Python, machinetaal, Turingmachine) en zeggen wat de uitvoerder op elk niveau moet kennen.

Waarom dit ertoe doet: dit is de kleinste computer die er bestaat, en alles wat een computer kan uitrekenen kan deze machine ook (alleen veel trager). Wie snapt wat rekenen in de kern is, kan straks ook vragen wat een computer niet kan.

De doelen komen op slide 7, na de ontdekking: de leerlingen hebben de machine dan zelf al uitgevoerd.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag: een overgangstabel lezen, wisbordjes | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3 | Geeft de regelkaart en de strook 111+11 | Is de machine: volgt de kaart zonder na te denken |
| 0:07 | Ontdekken | 4 | Laat de uitkomst per klik zien, vraagt wat er is uitgerekend | Vergelijkt zijn strook, zegt dat het 3 + 2 is |
| 0:10 | Ontdekken | 5, 6 | Voorspelling 11+1, daarna "hij begrijpt niets" | Voorspelt op het wisbordje |
| 0:12 | Leerdoelen | 7 | Benoemt de drie doelen en het waarom | Luistert |
| 0:13 | Uitleg stap 1 | 8 | De vier onderdelen, één per klik | Zegt wat het in het spel was |
| 0:16 | Uitleg stap 2, controle 1 | 9, 10 | Eén regel lezen; wisbordvraag | Voorspelt per klik, schrijft, steekt op |
| 0:19 | Voordoen, controle 2 | 11, 12 | Voert 11+1 uit met de spoortabel; wisbordvraag | Schrijft mee, schrijft, steekt op |
| 0:24 | Uitleg stap 3, controle 3 | 13, 14 | Stoppen of vastlopen; wisbordvraag | Voorspelt, schrijft, steekt op |
| 0:27 | Uitleg stap 4, controle 4 | 15, 16 | Dezelfde som op drie niveaus; wisbordvraag | Zegt wat de uitvoerder moet kennen, schrijft, steekt op |
| 0:31 | Begeleide inoefening, controle 5 | 17 | Strook 1+11: ik, wij, jij | Werkblad opdracht 1, schrijft de band, steekt op |
| 0:35 | Zelfstandig werken | 18 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:45 | Afsluiting | 19, 20 | Exit-ticket, vooruitblik | Vult briefje in |

Tijdsom: 3 + 4 + 3 + 1 + 1 + 1 + 3 + 2 + 1 + 4 + 1 + 2 + 1 + 3 + 1 + 4 + 10 + 4 + 1 = 50 minuten (voorkennis 3, spel 4, uitkomst 3, voorspelling 1, statement 1, doelen 1, onderdelen 3, regel lezen 2, controle 1 1, voordoen 4, controle 2 1, vast 2, controle 3 1, niveaus 3, controle 4 1, begeleide inoefening met controle 5 4, zelfstandig 10, exit-ticket 4, vooruitblik 1).

Loopt de les uit: slide 15 (de niveaus) kort ik in tot één minuut (alleen klik 1 en 3) en controle 4 doe ik mondeling; slide 13 (vast) laat ik klik 3 overslaan. Daarna kort ik het zelfstandig werken in tot 7 minuten (opdracht 2 en 3 voor havo, opdracht 3 en 5a voor vwo). Controle 1, 2, 3 en 5 en het exit-ticket sla ik nooit over: daar zitten alle drie de doelen.

## Voorkennis activeren

**Slide 2, 3 minuten.** Ophaalvraag uit B3: een overgangstabel lezen. Begin in q0, lees a, b, a. Waar eindig je? Iedereen schrijft een letter, op mijn teken tegelijk omhoog.

- Goed: B (q0). q0 leest a naar q1, q1 leest b naar q1, q1 leest a naar q0.
- Wie A (q1) kiest, stopt na twee symbolen.
- Wie C (q2) verzint een toestand die er niet is.
- Wie D (vast) ziet een pijl over het hoofd.
- Vervolgvraag, mondeling: "Wat kan zo'n automaat niet?" Verwacht: schrijven, teruglopen, tellen tot een grens (B3.5 voor vwo). Dat is de brug naar de les.

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5, 6 | Je kunt rekenen door alleen regels te volgen, zonder te begrijpen wat je doet (zelf ontdekt) | Nog geen namen |
| 1 | 8 | De vier onderdelen: band, kop, toestand, regels | Waarom je meerdere toestanden nodig hebt (G2.2) |
| 2 | 9 | Een regel lezen: vijf delen, `q1 1 1 → q1` | Geen eigen regels schrijven |
| 3 | 13 | Twee manieren van eindigen: stop of vastlopen | De vraag of een machine altijd stopt |
| 4 | 15 | Dezelfde berekening op drie niveaus: hoe lager, hoe meer en kleiner de stappen | Geen bewijs van Church en Turing, alleen genoemd |

**Ontdekken (slide 3 tot en met 6, 12 minuten).**

1. Slide 3, 4 minuten, tweetallen: één is de machine, de ander controleert. Op het werkblad staan de regelkaart en de strook 111+11 (opdracht 0). Ik doe alleen de eerste stap voor als procedure: "q0, ik zie een 1. Rij 1: schrijf 1, ga naar rechts, blijf in q0." Ik zeg niet dat het optellen is. Ik loop rond en kijk of ze de toestand bijhouden (veel tweetallen vergeten die bij het wisselen tussen q0 en q1).
2. Slide 4, 3 minuten: eerst vraag ik wat er op hun strook staat en wat de machine heeft gedaan (wisbordje: 11111). Dan klik ik de acht stappen door en de klas controleert. "Wat heeft de machine uitgerekend?" 3 + 2 = 5. "Wist de machine dat?" Nee.
3. Slide 5, 1 minuut: voorspel 11+1 (goed: 111). Het is een voorspelling, geen controle van begrip.
4. Slide 6, 1 minuut: "Hij begrijpt niets. Toch rekent hij." Ik zeg verder niets.

Vragen die helpen: "Wat moest je onthouden tussen twee stappen?", "Waar stond je vinger?", "Zou je het ook zonder te begrijpen kunnen?"

## Voordoen (hardop denken)

**Slide 11, 4 minuten.** Ik voer 11+1 uit met de spoortabel, één klik per stap, en zeg bij elke stap de drie vragen: "In welke toestand ben ik? Wat leest de kop? Welke rij hoort daarbij?"

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Ik doe 11+1. Ik schrijf elke stap in een spoortabel: toestand, wat de kop las, wat hij schreef, welke kant op, nieuwe toestand en hoe de band eruit ziet." |
| 1 | "q0, ik zie een 1. Rij 1: schrijf een 1, ga rechts, blijf in q0. De band blijft 11+1." |
| 2 | "Weer q0 en weer een 1. Zelfde regel." |
| 3 | "q0 en nu een plus. Rij 2: schrijf een 1 op de plek van de plus, ga rechts, naar q1. De band is nu 1111: de plus is weg." |
| 4 | "q1 en een 1: gewoon doorlopen. Rij 3." |
| 5 | "q1 en een leeg vakje: het getal is op. Niets schrijven, één vakje naar links, naar q2." |
| 6 | "q2 en een 1: schrijf een leeg vakje, dus ik wis die 1, en ga naar stop. Op de band staat 111. Zes stappen. 2 + 1 = 3." |

Daarna: "Ik hoefde nergens te weten dat het optellen was." Dat is de kern van het idee: een berekening is niets anders dan regels volgen op symbolen.

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment antwoordt iedereen tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 10 | In q1, de kop leest een 1: wat doet de machine? | D (schrijf 1, rechts, blijf q1) | 2 | Slide 9 terug, de regel kolom voor kolom lezen |
| 2 | 12 | Strook 1+1: band en toestand na twee stappen | B (band 111, toestand q1) | 1 | Slide 11 terug, deze strook op het bord met de spoortabel |
| 3 | 14 | Strook 1111: wat doet de machine? | A (vast na 4 stappen) | 2 | Slide 13 terug: het bijschrift over vastlopen lezen |
| 4 | 16 | Welke uitspraak over de niveaus klopt? | B (meer en kleinere stappen) | 3 | Slide 15 terug, per rij vragen: hoeveel stappen, wat moet de uitvoerder kennen? |
| 5 | 17 | Strook 1+11: band en toestand na stap 6 | 111 en stop | 1 | Opdracht 1 samen afmaken voor het zelfstandig werken |

**Begeleide inoefening (slide 17, 4 minuten), werkblad opdracht 1.** Ik doe: stap 1 en 2 met hardop denken (klik 1 en 2). Wij doen: stap 3 en 4, de klas zegt het voor ik klik. Jij doet: stap 5 en 6 op het werkblad; vóór klik 5 schrijft iedereen op het wisbordje wat er na stap 6 op de band staat en in welke toestand de machine is.

Wat de foute antwoorden betekenen:

- Moment 1, A: de leerling leest de regel voor q1 en een leeg vakje. B: de regel voor q2. C: de leerling ziet de rij niet; vraag "welke rij heeft q1 en 1?"
- Moment 2, A: de leerling vergeet dat de plus een 1 wordt. C: vergeet de toestand te veranderen. D: springt te ver (q2 komt pas na het lege vakje).
- Moment 3, B: de leerling denkt dat "stoppen" en "afgelopen" hetzelfde zijn. C: telt de poging die mislukt als stap. D: denkt dat de machine zelf een plus bedenkt.
- Moment 4, A: een ander niveau is een andere som. C: verwart "kan meer" met "meer stappen". D: draait het om.
- Moment 5, 11 of 1111: de laatste 1 niet gewist of de plus niet vervangen. q2: één stap te vroeg.

## Zelfstandig werken

**Slide 18, 10 minuten.** Alleen starten als moment 2 en 5 goed gingen. Gingen ze slecht, dan doe ik opdracht 1 nog een keer klassikaal en de leerlingen doen alleen opdracht 2.

| Opdracht | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- |
| 2 | Spoortabel voor 11+11 (7 stappen) | in de les | huiswerk | 4 |
| 3 | Stoppen of vastlopen, vier stroken | 3a tot en met 3d in de les, 3e huiswerk | 3a tot en met 3d in de les, 3e huiswerk | 3 (vwo 2) |
| 4 | Dezelfde som op drie niveaus | 4a en 4b in de les, 4c huiswerk | 4a en 4b in de les, 4c huiswerk | 2 (vwo 2) |
| 5 | Hoeveel stappen: a + b + 3, en Church-Turing | niet | 5a en 5b in de les, 5c huiswerk | 5 |
| 6 | Python: `turing.py` draaien en aanpassen | huiswerk | huiswerk | 15 |

Wat in tien minuten past, opstarten meegeteld: werkblad pakken en de regelkaart erbij 1 minuut. Havo: opdracht 2 (4 minuten), opdracht 3a tot en met 3d (3 minuten), opdracht 4a en 4b (2 minuten). Vwo: opdracht 3a tot en met 3d (2 minuten), opdracht 4a en 4b (2 minuten), opdracht 5a en 5b (5 minuten). Alles op papier.

Huiswerk havo: opdracht 3e (2 minuten), 4c (2 minuten) en opdracht 6a tot en met 6c (12 minuten, computer opstarten meegeteld): ongeveer 16 minuten; 6d is extra (10 minuten). Huiswerk vwo: opdracht 2 (4 minuten), 3e (2 minuten), 4c (2 minuten), 5c (3 minuten) en opdracht 6a tot en met 6c (12 minuten): ongeveer 23 minuten; 6d is extra. Het bestand [`turing.py`](turing.py) staat klaar; het draait in een paar seconden in elke Python 3-omgeving, bijvoorbeeld Thonny. Het gebruikt alleen dictionaries, lijsten, `while` en `if`.

Ik loop eerst langs de leerlingen die bij moment 1, 2 of 5 twijfelden.

## Afsluiting (exit-ticket)

**Slide 19, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Strook 1+1: wat staat er na afloop op de band, na hoeveel stappen? (doel 1: 11, 5 stappen)
2. Lees de regel `q1 1 1 → q1` in woorden. Wat gebeurt er als er geen regel past? (doel 2: in q1 bij een 1 schrijf 1, ga rechts, blijf in q1; de machine loopt vast)
3. Noem één verschil tussen `print(3 + 2)` en dezelfde som op de machine. (doel 3: één opdracht tegenover veel kleine stappen; de uitvoerder kent optellen, tegenover niets over getallen)

Na de les sorteer ik op vraag 3: wie "de machine is trager" schrijft, beantwoordt een andere vraag; wie schrijft wat de uitvoerder moet kennen, heeft het niveau begrepen. Die eerste groep krijgt opdracht 4b opnieuw.

**Slide 20, 1 minuut.** Vooruitblik: vandaag een machine die een som uitrekende zonder te weten wat een som is. Wat kan zo'n machine niet? Geen belofte over een antwoord.

## Differentiatie havo/vwo

- **Havo:** een machine uitvoeren en noteren, een regel lezen, de niveaus herkennen (opdracht 2 tot en met 4). Het aantal stappen tellen ze, maar de formule is niet verplicht.
- **Vwo:** daarnaast de formule a + b + 3 (opdracht 5), het verband met lineaire groei uit G1.1, en de stelling van Church en Turing als gedachte: een computer met direct geheugen rekent niets anders uit dan de machine, alleen sneller (opdracht 5c). Dit past bij B3.5 (wat een automaat niet kan): de band geeft de machine een geheugen zonder grens.
- **Sneller klaar (beide):** opdracht 6d, een eigen machine in Python (bits omkeren).
- **Meer steun nodig:** opdracht 2 eerst, met een vinger op de strook en de toestand in een hokje ernaast.

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| De machine weet dat hij optelt | Zegt "hij telt de enen op" | Slide 6: er staan geen getallen in de regels, alleen symbolen |
| De toestand is de plek van de kop | Zegt "q1 is vakje 3" | De kop heeft een plek, de machine een toestand: twee dingen (slide 8, klik 2 en 3) |
| Stoppen is hetzelfde als vastlopen | Antwoord B bij moment 3 | Slide 13: stop is klaar, vast is geen regel |
| De band is eindig | Vraagt wat er links of rechts van de strook staat | Hij is aan twee kanten oneindig, leeg als niets er staat |
| Het lege vakje is "niets" en dus geen symbool | Weet geen regel te vinden bij een leeg vakje | `_` is een symbool als alle andere: er kan een regel voor staan |
| Python en de Turingmachine rekenen iets anders uit | Antwoord A bij moment 4 | Slide 15: alle drie geven 5, de stappen verschillen |
| Een Turingmachine is een echte machine | Vraagt waar je hem kunt kopen | Het is een model: een idee dat je op papier of in een programma uitvoert |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- G2.1` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md) (met de regelkaart en de strook van opdracht 0, print het blad), [antwoorden](antwoorden.md) en [`turing.py`](turing.py) voor opdracht 6.
- Wisbordjes en stiften, potloden en gummen (de leerlingen schrijven op de strook), briefjes voor het exit-ticket.
- Component `Turingmachine.vue` in `components/` is een kopie van de simulator van G2.2, met één toevoeging: de optie `spoor` (een spoortabel die per klik een rij langer wordt). Als G2.2 en G2.3 hun simulator naar de gedeelde `addon/components` verplaatsen, kan deze kopie daar mee samengaan.
- Slide 4, 11, 13, 17 hangen alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld.
- Feiten: de Turingmachine komt uit het artikel van Alan Turing over berekenbare getallen (gepubliceerd in 1936 en 1937); de stelling van Church en Turing is een these (hypothese), geen bewezen stelling. Nakijken: bronvermelding en jaartal zijn niet opnieuw geraadpleegd. Over "bijna negentig jaar geen tegenvoorbeeld" (slide 15, notities): niemand heeft een berekenbare functie gevonden die door een echte computer maar niet door een Turingmachine kan worden uitgerekend; nakijken: formulering met een bron.
