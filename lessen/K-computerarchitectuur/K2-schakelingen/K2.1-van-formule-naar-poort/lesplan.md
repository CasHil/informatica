# Lesplan K2.1: Van formule naar poort

| | |
| --- | --- |
| **Code** | K2.1 |
| **Domein** | K Computerarchitectuur (keuzethema), subdomein K2 Digitale schakelingen |
| **Eindtermen** | K2 (eenvoudige schakelingen op bitniveau construeren), K1 (formules uit de Booleaanse algebra) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | K1.2 Waarheidstabellen en formules vereenvoudigen |
| **Volgende les** | K2.2 Optellen met poorten |
| **Voorkennis** | AND, OR, NOT, waarheidstabel, 1 en 0, voorrang en haakjes (K1.1); drie variabelen, acht rijen, De Morgan en dubbele ontkenning (K1.2); een bit is 1 of 0 (C4.1); de processor in de fysieke laag (E1.1, E1.2); `and`, `or`, `not`, functies met `return` en `for` (D1.6, D1.8, D1.11) voor opdracht 7 |

**Aanname over de buren.** K1.1 en K1.2 zijn door mij gebouwd. Ik gebruik hun woorden: waarheidstabel, AND, OR, NOT, formule, operator, gelijk, De Morgan, 1 en 0. K2.2 (door een andere sessie gebouwd) tekent poorten als blokjes met de naam erin en geeft XOR daar zijn naam. In deze les teken ik de poorten met hun vorm (rechte rug voor AND, gebogen rug voor OR, driehoek met rondje voor NOT) en met de naam erbij, zodat beide tekenwijzen kloppen. XOR komt in deze les niet voor; opdracht 4b laat wel de schakeling voor "precies één van de twee" zien, zonder naam. NAND komt alleen in vwo-opdracht 6. Ik beloof K2.2 alleen de vooruitblik op slide 18 (kun je ermee optellen?). Hoe een transistor werkt, valt buiten deze les; ik noem hem alleen als "een schakelaar die door stroom wordt bediend".

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. de poorten AND, OR en NOT **benoemen** en tekenen (onthouden). Je laat het zien door bij een tekening de naam te zeggen en NOT en AND zelf te tekenen;
2. bij een schakeling van hoogstens vier poorten en gegeven schakelaars de waarde van elke draad en van de lamp **bepalen** (toepassen). Je laat het zien door bij elke draad 1 of 0 op te schrijven;
3. een formule met hoogstens vijf operatoren **tekenen** als schakeling van poorten (één operator, één poort) en bij een schakeling de formule **opschrijven** (toepassen). Je laat het zien door de schakeling te tekenen en de formule op te schrijven.

Waarom dit ertoe doet: elke processor is een enorme schakeling van poorten. Wie een formule kan omzetten in een tekening en terug, kan zien wat een stukje chip doet en hoeveel poorten het kost.

De doelen komen op slide 6, na de stroomkringen: de leerlingen zien eerst zelf dat schakelaars in serie AND doen en naast elkaar OR. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2, 3 | Ophaalvraag over De Morgan, wisbordjes, daarna het overzicht van de unit | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 4, 5 | Bedient twee stroomkringen | Voorspelt de tabel (opdracht 1), controleert |
| 0:10 | Leerdoelen | 6 | Benoemt de doelen en het waarom | Luistert |
| 0:11 | Uitleg stap 1 | 7, 8 | Geeft het idee de naam poort en laat de symbolen zien | Voorspelt wat het rondje betekent |
| 0:14 | Controle 1 | 9 | Wisbordvraag: hoe heet deze poort? | Schrijft, steekt op |
| 0:15 | Uitleg stap 2 en voordoen | 10 | Rekent een schakeling door, één draad per klik | Voorspelt welke draad geel wordt |
| 0:19 | Controle 2 | 11 | Wisbordvraag over andere schakelaarstanden | Schrijft, steekt op |
| 0:21 | Uitleg stap 3 en voordoen | 12 | Bouwt een schakeling uit een formule | Voorspelt het aantal poorten |
| 0:25 | Controle 3 | 13 | Wisbordvraag: schakeling naar formule | Schrijft, steekt op |
| 0:27 | Begeleide inoefening | 14 | Ik doe, wij doen, jij doet | Werkblad opdracht 2 |
| 0:31 | Controle 4 | 15 | Wisbordvraag: aantal poorten | Schrijft, steekt op |
| 0:33 | Zelfstandig werken | 16 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:45 | Afsluiting | 17, 18 | Exit-ticket, vooruitblik | Vult briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 12: 4 minuten, met een voorspelvraag vooraf.

De tijden tellen op tot 50 minuten: 3 + 7 + 1 + 4 + 6 + 6 + 6 + 12 + 4 + 1 = 50 (controle 1 telt mee in de 4 minuten van stap 1; controle 2, 3 en 4 in de zes minuten van het voordoen en de inoefening).

**Loopt de les uit:** de tweede stroomkring (slide 5) doe ik in één minuut: de klas zegt OR zonder tabel. Slide 11 kan korter: alleen de klas laten antwoorden, zonder de draden uit te leggen. Het zelfstandig werken wordt opdracht 3 en 5a; opdracht 6 vervalt. Controle 1, 3 en 4 en het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Welke formule is gelijk aan `NOT (A AND B)`? Opties: `NOT A AND NOT B`, `A OR B`, `NOT A AND B`, `NOT A OR NOT B`. Iedereen schrijft een letter en steekt tegelijk op.

- Goed antwoord: D (`NOT A OR NOT B`, De Morgan uit K1.2).
- Wie A kiest, laat de AND staan: dat was de fout uit het zoekspel van K1.2.
- Wie B kiest, haalt het NOT weg. Wie C kiest, ontkent één variabele.
- Mondeling: "Waarom is een kortere formule beter?" (kleinere schakeling): dat komt aan het eind van de les terug.
- Tweede ophaalvraag, mondeling, uit C4.1: "Hoeveel verschillende getallen kun je met drie bits maken?" Acht (2 tot de macht 3). Dat heb ik straks nodig bij de acht standen van drie schakelaars. Wie het niet weet, krijgt het antwoord van een buur en ik zeg dat het acht rijen zijn, net als in K1.2.

**Slide 3, ongeveer 1 minuut (binnen dezelfde drie minuten).** Dit is de eerste les van de unit, dus ik zeg in één adem wat de vier lessen opleveren: K2.1 poorten en schakelingen tekenen, K2.2 optellen, K2.3 onthouden en K2.4 alles samen in een rekeneenheid. De lessen hangen samen doordat elke les de poorten van vandaag gebruikt.

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 4, 5 | Schakelaars achter elkaar doen AND, naast elkaar OR (zelf ontdekt) | Nog geen poort, geen transistor |
| 1 | 7, 8 | Een poort is een onderdeel met een symbool, ingangen en één uitgang | Hoe een transistor werkt |
| 2 | 10 | Een schakeling doorrekenen: van links naar rechts, een poort pas als al zijn ingangen bekend zijn | Tijdsvertraging, terugkoppeling (K2.3) |
| 3 | 12 | Een formule bouwen: één operator, één poort, van binnen naar buiten | Poorten delen, vereenvoudigen tijdens het tekenen |

**Ontdekken (slide 4 en 5, 7 minuten).**

1. Slide 4: een stroomkring met batterij, twee schakelaars achter elkaar en een lamp. Voorspellen: de leerlingen vullen opdracht 1a in op papier, daarna probeer ik alle standen in de kring en kijken ze of ze goed zaten.
2. Slide 5: dezelfde schakelaars naast elkaar. Zelfde werkwijze (opdracht 1b).
3. Ik vraag steeds: "Welke operator uit K1.1 is dit?" De klas zegt AND en OR. Een stand lijkt vreemd: bij naast elkaar brandt de lamp ook als allebei de schakelaars dicht zijn; een weg is genoeg.
4. NOT met een gewone schakelaar: die bestaat niet; daar komt de poort voor.

**Verbinding:** op slide 4 en 5 koppel ik de schakelaars aan AND en OR uit K1.1 (van schakelaar naar operator), en op slide 12 en 13 zet ik formule en schakeling naast elkaar als twee weergaven van hetzelfde.

**Demo's.** Bij elke demo voorspelt de klas eerst. Ik zeg waarop de klas let en een leerling verklaart wat er gebeurt. Slide 4 en 5: de klas let op de standen waarbij de lamp brandt, en een leerling verklaart waarom het AND of OR is. Slide 10: de klas let op welke draad geel wordt, en een leerling verklaart waarom de AND moet wachten. Slide 12: de klas let op het aantal poorten, en een leerling verklaart waarom de OR als laatste komt.

## Voordoen (hardop denken)

**Slide 10, 4 minuten.** Een schakeling met drie poorten, A = 0, B = 1, C = 1. Ik zeg:

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Drie poorten. Ik begin links, bij de schakelaars: A is 0, B is 1, C is 1. Een gele draad is 1, een groene 0." |
| 1 | "Welke poort kan ik nu uitrekenen? De OR: beide ingangen zijn bekend. B is 1, dus OR is 1." |
| 2 | "De NOT heeft maar C nodig. C is 1, NOT draait om: 0." |
| 3 | "De AND moet wachten tot de OR en de NOT klaar zijn. Nu zijn ze allebei bekend: 1 en 0. AND geeft 0. De lamp blijft uit." |

Ik zeg erbij: "Een poort kun je pas uitrekenen als al zijn ingangen bekend zijn. Dus van links naar rechts."

**Slide 12, 4 minuten.** `(A AND B) OR NOT C` bouwen. Voor de eerste klik voorspelt de klas hoeveel poorten er komen.

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Eerst de letters. Elke letter is een schakelaar: A, B, C." |
| 1 | "Welk deel moet eerst? Het haakje. A AND B wordt een AND-poort met A en B als ingang." |
| 2 | "NOT C: een NOT-poort met C als ingang." |
| 3 | "Wat blijft over? De OR tussen het haakje en NOT C. Die poort krijgt de uitgangen van de twee andere poorten als ingang. Daarna komt de lamp." |

Ik zeg erbij: "Je bouwt van binnen naar buiten, zoals je een formule uitrekent. De laatste operator is de laatste poort voor de lamp. Eén operator, één poort."

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment antwoordt iedereen tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Hoe heet de poort met een gebogen rug? | C (OR) | 1 | Slide 8 nogmaals, maar nu eerst raden |
| 2 | 11 | A = 1, B = 0, C = 0 in dezelfde schakeling: wat staat op de draden? | A (OR 1, NOT 1, lamp aan) | 2 | Rekent samen een tweede stand door, bijvoorbeeld alles 0 |
| 3 | 13 | Welke formule hoort bij deze schakeling? | B (`(A AND NOT B) OR C`) | 3 | Per poort samen een stukje formule opschrijven |
| 4 | 15 | Hoeveel poorten heeft `(A OR B) AND (NOT A OR NOT B)`? | C (5) | 3 | 2c klassikaal, poorten genummerd |

**Begeleide inoefening (slide 14, 4 minuten), werkblad opdracht 2.**

- Ik doe: 2a, `NOT (A AND B)` op het bord: een AND-poort met een NOT-poort erachter.
- Wij doen: 2b, `A OR NOT B`: de klas zegt waar elke poort heen gaat.
- Jij doet: 2c, `A AND (B OR NOT C)`, alleen op papier. Daarna klik ik: de schakeling staat op het scherm en de schakelaars zijn aan te klikken. Wie klaar is, test A = 1, B = 0, C = 1 (lamp uit) en A = 1, B = 0, C = 0 (lamp aan).

Wat de foute antwoorden betekenen:

- Moment 1, A: verwart de gebogen en de rechte rug. B: ziet een rondje dat er niet is. D: heeft de vormen nog niet gekoppeld aan de namen.
- Moment 2, B: draait de NOT niet om. C: rekent OR(1, 0) als 0 (de OR-misvatting uit K1.1). D: rekent alles fout.
- Moment 3, A: plaatst de NOT om een OR die er niet is. C: haalt de OR naar binnen. D: zet de NOT om de hele AND.
- Moment 4, A (3): telt de haakjes of het aantal letters. B (4): telt de twee NOT's als één. D (6): telt de lamp mee.

## Zelfstandig werken

**Slide 16, 12 minuten, inclusief het pakken van pen en werkblad.** Begin pas als controle 4 goed ging. Ging die niet goed, doe dan eerst 2c klassikaal en kort de tijd in.

De instructie telt mee in de twaalf minuten en staat ook op de slide:

- Wat: havo opdracht 3, 4a en 5a; vwo opdracht 4, 5 en 6.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: twaalf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 7 (Python, computer nodig).

| Opdracht | Soort | Inhoud | Minuten | Havo | Vwo |
| --- | --- | --- | --- | --- | --- |
| 3 | vastzetting | Een schakeling doorrekenen voor alle acht standen | 4 | in de les | overslaan |
| 4a | verdieping | Schakeling naar formule en korter schrijven | 3 | in de les | in de les (2 minuten) |
| 4b | verdieping | Schakeling naar formule en tabel | 3 | huiswerk | in de les |
| 5 | synthese | Van woorden naar formule naar schakeling | 4 | in de les, 5a | in de les, 5a en 5b |
| 6 | verdieping | NAND: alles bouwen met één soort poort | 6 | extra | in de les |
| 7 | synthese | Python: de schakeling als functie | 10 | huiswerk | huiswerk |

Budget: havo 4 + 3 + 4 = 11 minuten, vwo 2 + 3 + 3 + 6 = 14 minuten (opdracht 5b of 6d mag huiswerk worden). Computers zijn alleen nodig voor opdracht 7.

**Huiswerk:** havo ongeveer 20 minuten (4b en 7), vwo ongeveer 15 minuten (7 en wat nog niet af is).

Wie bij controle 4 onder de balk zat, werkt de eerste minuten met mij aan de makkelijkste opdracht van de route (opdracht 3 bij havo, 4a bij vwo) en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 3 en 4 vraag ik "Wat is je volgende stap?", bij 5 en 6 "Hoe controleer je dat?".

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Teken de poort voor NOT en de poort voor AND. (doel 1)
2. Teken `NOT A OR B` als schakeling. (doel 3, antwoord: een NOT-poort op A, daarna een OR-poort met de uitgang van de NOT en B; twee poorten)
3. Wat snap je nog niet helemaal? (geen doel: ik zie zo wat nog niet is aangekomen)

Doel 2 is gecontroleerd bij controle 2 en in opdracht 3. Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … %. Vraag 2: goed … %, fout … %. Is minder dan 80% goed bij vraag 2, dan begin ik K2.2 met één schakeling doorrekenen.

Slide 18 is de vooruitblik: met poorten kun je rekenen. Hoe tel je twee bits op?

## Differentiatie havo/vwo

- **Havo:** schakelingen met hoogstens vier poorten doorrekenen en tekenen; opdracht 3, 4a en 5a in de les; geen NAND.
- **Vwo:** opdracht 4b (de formule voor "precies één van de twee"), 5b en 6: NAND als bouwsteen waarmee je NOT, AND en OR maakt. Dat is de reden dat een chipfabriek veel van één soort poort kan maken. Vwo gebruikt K1.2 (De Morgan) bij 6d.
- **Sneller klaar (beide):** opdracht 7.
- **Meer steun nodig:** de poorten van opdracht 3 genummerd houden en de draden kleuren met potlood.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Poort | poort | Een onderdeel met een of twee ingangen en één uitgang dat AND, OR of NOT doet | De driehoek met een rondje is een NOT-poort | Een schakelaar die je met je hand omzet |
| Schakeling | schakeling | Poorten die met draden aan elkaar zitten, tussen de schakelaars en de lamp | `(A AND B) OR NOT C` als tekening met drie poorten | Een losse poort |
| Doorrekenen | doorrekenen | De waarde van elke draad bepalen, van links naar rechts | Bij A = 0, B = 1, C = 1 komt uit de OR een 1 | De formule vereenvoudigen |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Het rondje is "een soort verbinding" | Tekent een NOT zonder rondje (exit-ticket vraag 1) | Eerst laten voorspellen wat het rondje betekent (slide 8) | Voorspelvraag op slide 8: het rondje is omdraaien | Hypothese |
| Een poort kan zijn uitgang bepalen zonder alle ingangen | Rekent de AND uit voor de OR klaar is (slide 10) | Bij het voordoen steeds vragen: "Zijn alle ingangen bekend?" | "Pas uitrekenen als al zijn ingangen bekend zijn" | Hypothese |
| Eén letter, één poort | Tekent voor elke letter een poort (controle 4, antwoord A of D) | Zeggen dat de letters schakelaars zijn en de operatoren poorten | Eén operator, één poort; de letters zijn schakelaars | Hypothese |
| Parallel is AND en serie is OR (omgedraaid) | Antwoord bij opdracht 1 omgedraaid | Eerst voorspellen, dan de kring testen (slide 4 en 5) | De kring: in serie moet de stroom door allebei | Hypothese |
| Een draad kan 1 en 0 tegelijk zijn | Zet twee waarden op één draad (opdracht 3) | De draden kleuren: geel is 1, groen is 0 | Elke draad heeft één waarde per schakelaarstand | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- K2.1` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften voor de controlemomenten (alle doelen), ruitjespapier om schakelingen te tekenen (doel 3), briefjes voor het exit-ticket.
- Slide 4 en 5 (de stroomkringen, die de ontdekking van AND en OR dragen en doel 1 voorbereiden) en slide 14 (de schakeling om te testen, doel 3) zijn interactief: bedien ze in het venster dat de klas ziet, niet in de presentatorweergave. De kring onthoudt de geprobeerde standen in het logboek; "Wis" begint opnieuw.
- Een computer met Python voor opdracht 7 (mag thuis).
- De vormen van de poorten (rechte rug voor AND, gebogen rug voor OR, driehoek met rondje voor NOT) zijn de gangbare symbolen (IEC en ANSI wijken af; hier de ANSI-vormen). Welke notatie het schoolexamen verwacht: nakijken: bij de eigen sectie.
