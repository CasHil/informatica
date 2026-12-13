# Lesplan K3.1: De instructieset: wat een processor kan

| | |
| --- | --- |
| **Code** | K3.1 |
| **Domein** | K Computerarchitectuur (keuzethema), subdomein K3 Machinetaal |
| **Eindtermen** | K3 (een eenvoudig programma in machinetaal schrijven aan de hand van een instructieset) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | K2.4 Van optelsom tot rekeneenheid |
| **Volgende les** | K3.2 Programmeren in machinetaal |
| **Voorkennis** | de kleine machine uit E1.3 (accumulator A, teller, cellen, ophalen, decoderen, uitvoeren, LAAD, TEL, AFTREK, BEWAAR, SPRING, STOP; [lesplan](../../../E-architectuur/E1-decompositie/E1.3-ophalen-en-uitvoeren/lesplan.md)); `LAAD #w` en `TOON` uit E1.5 ([lesplan](../../../E-architectuur/E1-decompositie/E1.5-van-broncode-naar-machinecode/lesplan.md)); getallen met meer dan één cijfer lezen (C4.1) |

**De oefenmachine.** Dit is de machine van E1.3, met `#` en `TOON` uit E1.5. Zeg twee verschillen hardop: de machine heeft nu twintig cellen (0 tot en met 19), en elke instructie is een getal. Het is geen bestaande processor; hij lijkt op het Little Man Computer-model, maar is niet hetzelfde.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een instructie met de instructiekaart **omzetten** van woorden naar een getal en terug (toepassen). Je laat het zien met `TEL 14` (214), `LAAD #12` (612) en 706 (`TEL #6`).
2. een instructie die ontbreekt **bouwen** uit instructies die er wel zijn (toepassen). Je laat het zien door 5 × x te schrijven met `TEL`, want er is geen `MAAL`.
3. een programma dat alleen uit getallen bestaat **uitvoeren** (toepassen). Je laat het zien door per instructie op te schrijven wat er met A en het geheugen gebeurt.

De doelen komen pas op slide 8: de klas ontdekt eerst zelf dat een instructie een getal is.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 en 3 | Wisbordvraag over `TEL`, overzicht van de unit | Schrijft een letter op |
| 0:03 | Ontdekken | 4 tot 7 | Toont het programma als getallen | Werkblad opdracht 1 in tweetallen |
| 0:11 | Leerdoelen | 8 | Noemt de drie doelen | Luistert |
| 0:12 | Uitleg: opcode en operand | 9 en 10 | Splitst het getal, wisbordvraag | Schrijft een getal op |
| 0:15 | Uitleg: de instructiekaart | 11 en 12 | Bouwt de kaart op, wisbordvraag | Schrijft een letter op |
| 0:19 | Voordoen | 13 en 14 | Voert een programma van getallen uit | Zegt opcode en operand mee |
| 0:26 | Uitleg: zelf bouwen | 15 en 16 | Maakt 3 × x zonder `MAAL` | Voorspelt, schrijft een letter op |
| 0:30 | Begeleide inoefening | 17 | Doet de eerste omzetting voor | Werkblad opdracht 2a tot en met d |
| 0:34 | Zelfstandig werken | 18 | Loopt rond, begint bij wie twijfelde | Werkblad, eigen route |
| 0:45 | Afsluiting | 19 en 20 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 13: hoogstens 7 minuten, met controle 6 erbij. Vanaf klik 3 zegt de klas de opcode en de operand.

> **Loopt de les uit?** Laat de mondelinge vraag over K2.4 en opdracht 1d weg, en bespreek op slide 6 maar één antwoord. Kort daarna het zelfstandig werken in: havo alleen opdracht 3, vwo opdracht 3 en 5. Sla controle 3, 4, 6, 7 en 8 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** A is 4 en cel 9 bevat 5. Wat doet `TEL 9`? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: A (A wordt 9).
- B: zet het antwoord in cel 9. Dat doet `BEWAAR`.
- C: doet `LAAD 9`.
- D: verwart `TEL` met `SPRING`.

Heeft minder dan 80% het goed, doe dan één voorbeeld op het bord (A is 2, cel 6 bevat 3). Vraag daarna mondeling: "Hoe trek je met een opteller af?" (K2.4: alle bits omdraaien en de overdracht in op 1). Weet niemand het, zeg het kort en ga door.

**Slide 3, 30 seconden.** Het overzicht van de unit. "Vandaag zie je wat een processor leest. Daarna schrijf je er zelf programma's mee. Vwo gaat verder met herhalen."

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 4 tot 7 | Een instructie is een getal | De namen opcode en operand |
| 1 | 9 | Opcode (welke instructie) en operand (waarmee) | Hoe de chip het getal splitst |
| 2 | 11 | De instructiekaart; met `#` is de operand het getal zelf | Sprongen met een voorwaarde |
| 3 | 15 | Wat niet op de kaart staat, bouw je zelf | Lussen |

**Slides 4 tot 7, 8 minuten.** Zeg tot slide 7 niets over opcode en operand.

1. Slide 4: het programma uit E1.3 in woorden (7 + 5 − 3). "Zo schrijven wij het op."
2. Slide 5: dezelfde cellen als getallen. Zeg alleen: "Een geheugen kent geen woorden, alleen getallen." Tweetallen maken werkblad opdracht 1, zes minuten. Wie c af heeft, doet d.
3. Slide 6: een leerling zegt welk deel van het getal wat betekent. Klik: de woorden komen eronder. Wie 1c goed had, heeft een programma uitgevoerd zonder woorden.
4. Slide 7: "Een instructie is een getal." Geef de namen: machinetaal, instructie, instructieset. Sluit af met moment 1 op het wisbordje (instructie).

**Slide 9, 2 minuten.** Splitst 209 in opcode (2) en operand (09) en sluit af met moment 2 op het wisbordje (opcode).

Helpende vragen: "Wat hebben 108 en 209 gemeen?", "Wat is anders aan 310 en 411?" en "Waarom is `STOP` gewoon 0?"

**Slide 15, 4 minuten.** "Er is geen `MAAL`. Hoe maak je 3 × x?" Twee leerlingen voorspellen hardop. Klik dan door: laden, twee keer `TEL 10`, bewaren, tonen, stoppen. Een leerling legt uit waarom het twee keer `TEL` is en geen drie. "De kaart is klein. De rest bouw je zelf."

**Verbinding:** op slide 6 staan de woorden van E1.3 onder dezelfde getallen. Op slide 13 zeg je dat 609 hetzelfde is als `LAAD #9` uit E1.5.

## Voordoen (hardop denken)

**Slide 13, 7 minuten.** Het programma 609, 804, 701, 410, 910, 0. Eén klik per instructie. Stel bij elke klik dezelfde drie vragen: "Wat is de opcode? Wat is de operand? Wat verandert er?"

| Klik | Wat je zegt |
| --- | --- |
| 0 | "In het geheugen staan 609, 804, 701, 410, 910 en 0. De teller en A zijn 0." |
| 1 | "Teller 0: 609. Opcode 6, dat is `LAAD #`. Operand 9. A wordt 9." |
| 2 | "Teller 1: 804. Opcode 8, `AFTREK #`. 9 min 4 is 5." |
| 3 | "Teller 2: 701. Opcode 7, `TEL #`. A wordt 6." |
| 4 | "Teller 3: 410. Opcode 4, `BEWAAR`. Operand 10 is een cel. Alleen hier verandert het geheugen: cel 10 wordt 6." |
| 5 | "Teller 4: 910. Opcode 9, `TOON`. Cel 10 komt op het scherm: 6." |
| 6 | "Teller 5: 0. Dat is `STOP`." |

Vanaf klik 3 zegt de klas de opcode en de operand. Haakt iemand af, ga dan terug naar de kaart op slide 11 en doe die ene instructie op het bord. Sluit af met moment 5 op het wisbordje (operand).

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Is een heel programma van zes regels één instructie? | Nee | 1 | Zeg: één regel zoals `TEL 14` is een instructie; samen zijn ze een programma |
| 2 | 9 | Is de `09` in `209` de opcode? | Nee | 1 | Wijs slide 9 aan: het eerste cijfer (2) is de opcode, `09` is de operand |
| 3 | 10 | `TEL 14` als getal? | C (214) | 1 | Slide 9, klik 2: 209 en 214 naast elkaar |
| 4 | 12 | Wat betekent 706? | B (`TEL #6`) | 1 | 206 en 706 naast elkaar: wat wordt A? |
| 5 | 13 | Is de uitkomst 6 in cel 10 de operand van `410`? | Nee | 1 | Wijs `410` aan: `10` (het celnummer) is de operand, niet de uitkomst |
| 6 | 14 | 608, 707, 411, 0: wat staat in cel 11? | D (15) | 3 | Per instructie samen uitschrijven |
| 7 | 16 | 5 × x zonder `MAAL`: hoe vaak `TEL`? | A (4) | 2 | 3 × x en 4 × x uitschrijven |
| 8 | 17 | `LAAD #12`, 905, `AFTREK 3`, 412 omzetten | 612, `TOON 5`, 303, `BEWAAR 12` | 1 | Nog twee omzettingen op het bord |

Wat een fout antwoord betekent:

- Moment 1, Ja: haalt één instructie en een heel programma door elkaar.
- Moment 2, Ja: verwart opcode en operand.
- Moment 3, A (142): operand voor opcode. B (314): kent de kaart nog niet. D (2014): denkt dat de operand drie cijfers heeft.
- Moment 4, A (`TEL 6`): hekje vergeten. C: haalt opcode 6 en 7 door elkaar. D (`TEL 706`): splitst niet.
- Moment 5, Ja: verwart het celnummer (de operand) met de waarde die erin komt.
- Moment 6, A (8): stopt na één instructie. B (7): neemt de laatste operand. C (11): neemt het celnummer in plaats van de inhoud.
- Moment 7, B (5): telt `LAAD` niet mee als eerste x. D (6): telt `LAAD` en `BEWAAR` mee.
- Moment 8: 112 (hekje vergeten), 33 of 3 (operand niet in twee cijfers), `TOON 905` (splitst niet).

**Slide 17, 4 minuten: werkblad opdracht 2a tot en met d.**

1. Jij doet a voor: "Hekje, dus opcode 6. Operand 12. Dat is 612."
2. Samen b (905): vraag "Wat is het eerste cijfer, en wat zeggen de laatste twee?" De klas zegt opcode en operand.
3. Iedereen doet c en d alleen op het wisbordje. Klik daarna de antwoorden.

## Zelfstandig werken

**Slide 18, 11 minuten.** Begin pas als controle 6, 7 en 8 goed gingen. Anders doe je eerst opdracht 2e en 2f samen en houd je minder tijd over. Alles kan op papier.

De route staat op de slide: havo maakt opdracht 2e, 2f, 3 en 4, vwo opdracht 3, 4 en 5. De eerste twee minuten werkt iedereen alleen. Wie klaar is, maakt opdracht 6.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | ontdekken | Wat betekent elk getal? | samen | samen |
| 2 | vastzetting | Omzetten (a tot en met d samen) | e en f | overslaan |
| 3 | vastzetting | Een programma van getallen uitvoeren | in de les | in de les |
| 4 | synthese | 5 × x bouwen, in woorden en getallen | in de les | in de les |
| 5 | verdieping | Een instructie `MAAL` erbij | extra | in de les |
| 6 | synthese | 10 × x in hoogstens 10 instructies | extra | extra |

Wat niet af is, is huiswerk (ongeveer 10 minuten). Wie bij controle 6, 7 of 8 onder de 80% zat, doet eerst met jou opdracht 2e. Vraag tijdens het rondlopen: "Wat is je volgende stap?" (opdracht 2 en 3) of "Hoe controleer je dat?" (opdracht 4: probeer x is 3).

## Afsluiting (exit-ticket)

**Slide 19, 4 minuten.** Vier vragen op een briefje met naam, inleveren bij de deur:

1. Zet om: `AFTREK #3` en 207. (doel 1, antwoord 803 en `TEL 7`)
2. Maak 4 × x zonder `MAAL`; x staat in cel 12, het antwoord komt in cel 13. (doel 2)
3. Cel 0 tot 3 bevat 609, 703, 410, 0. Wat staat er daarna in cel 10? (doel 3, antwoord 12)
4. Wat snap je nog niet helemaal?

Na de les: vraag 1 goed … %. Vraag 2 goed … %. Vraag 3: 12 … %, 9 of 3 … % (stopt na één instructie), 10 … % (neemt het celnummer), anders … %. Heeft minder dan 80% vraag 1 of 3 goed, doe dan aan het begin van K3.2 twee omzettingen op het bord met de kaart erbij.

**Slide 20.** Vooruitblik: nu schrijf je zelf programma's. Het raadsel voor K3.2: twee getallen staan in twee cellen; hoe wissel je ze om?

## Differentiatie havo/vwo

- **Havo:** omzetten (opdracht 2), een programma van getallen uitvoeren (3) en zelf een programma schrijven (4).
- **Vwo:** dezelfde kern, sneller, en in opdracht 5 nadenken over een instructie die er niet is. Dat is het begin van K4.1: waarom verschillen processors?
- **Sneller klaar:** opdracht 6.
- **Meer steun nodig:** schrijf bij opdracht 3 eerst alleen de woorden op, daarna A.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Instructie | instructie | Eén opdracht van de processor; in het geheugen een getal | `TEL 14`, als getal 214 | Een heel programma |
| Opcode | opcode | Het eerste cijfer: welke instructie het is | De 2 in 209 | Het celnummer |
| Operand | operand | De laatste twee cijfers: een cel, of bij `#` het getal zelf | De 09 in 209 | De uitkomst |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De processor leest woorden als `LAAD` | "De processor snapt LAAD" | Eerst alleen de getallen tonen (slide 5) | In het geheugen staan alleen getallen | hypothese |
| Instructies en gegevens staan apart | Zoekt de instructies "ergens anders" | Zeg op slide 13 waar de teller wijst | Hetzelfde geheugen; de teller wijst de instructie aan | hypothese |
| `LAAD 8` en `LAAD #8` zijn hetzelfde | Moment 4, A | Zet op slide 11 108 en 608 naast elkaar | 108 en 608: wat wordt A? | hypothese |
| De operand mag één cijfer hebben | 33 of 3 bij moment 8 | Slide 9 toont de operand als 09 | De operand heeft altijd twee cijfers | hypothese |
| Wat niet op de kaart staat, kan niet | "Deze machine kan niet vermenigvuldigen" | Laat op slide 15 eerst voorspellen | Met `TEL` bouw je 3 × x | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling (met de instructiekaart op de achterkant).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Echte instructiesets hebben veel meer instructies, andere codes en meestal bytes in plaats van decimale getallen.
