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

## Leerdoelen

Aan het eind van de les kan de leerling:

1. de poorten AND, OR en NOT **benoemen** en tekenen (onthouden). Je laat het zien door bij een tekening de naam te zeggen en NOT en AND zelf te tekenen.
2. bij een schakeling van hoogstens vier poorten de waarde van elke draad en van de lamp **bepalen** (toepassen). Je laat het zien door bij elke draad 1 of 0 te schrijven.
3. een formule met hoogstens vijf operatoren als schakeling **tekenen**, en bij een schakeling de formule **opschrijven** (toepassen). Je laat het zien met één poort per operator.

De doelen komen pas op slide 6, na de stroomkringen: de klas ziet eerst zelf dat schakelaars in serie AND doen en parallel OR.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 en 3 | Wisbordvraag over De Morgan, daarna het overzicht | Schrijft een letter op |
| 0:03 | Ontdekken | 4 en 5 | Bedient twee stroomkringen | Voorspelt opdracht 1, controleert |
| 0:10 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:11 | Uitleg: poorten | 7 en 8 | Geeft het idee de naam poort, toont de symbolen | Voorspelt wat het rondje betekent |
| 0:14 | Controle van begrip | 9 | Wisbordvraag: hoe heet deze poort? | Schrijft op |
| 0:15 | Voordoen: doorrekenen | 10 | Rekent een schakeling door, één draad per klik | Voorspelt welke draad geel wordt |
| 0:19 | Controle van begrip | 11 | Wisbordvraag met andere schakelaars | Schrijft op |
| 0:21 | Voordoen: bouwen | 12 | Bouwt een schakeling uit een formule | Voorspelt het aantal poorten |
| 0:25 | Controle van begrip | 13 | Wisbordvraag: schakeling naar formule | Schrijft op |
| 0:27 | Begeleide inoefening | 14 | Doet voor, doet samen, laat los | Werkblad opdracht 2 |
| 0:31 | Controle van begrip | 15 | Wisbordvraag: aantal poorten | Schrijft op |
| 0:33 | Zelfstandig werken | 16 | Loopt rond, begint bij wie twijfelde | Werkblad, eigen route |
| 0:45 | Afsluiting | 17 en 18 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 12: 4 minuten, met een voorspelvraag vooraf.

> **Loopt de les uit?** Doe de tweede stroomkring (slide 5) in één minuut: de klas zegt OR zonder tabel. Kort het zelfstandig werken in tot opdracht 3 en 5a tot en met 5c, en laat opdracht 6 vallen. Sla controle 2, 6 en 7 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 2 minuten.** Welke formule is gelijk aan `NOT (A AND B)`? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: D (`NOT A OR NOT B`, De Morgan uit K1.2).
- A: de AND blijft staan. B: het NOT is weggehaald. C: maar één variabele omgedraaid.

Vraag daarna mondeling: "Hoeveel verschillende getallen kun je met drie bits maken?" Goed is acht. Dat heb je straks nodig bij drie schakelaars.

**Slide 3, 1 minuut.** Zeg: "In deze unit bouwen we een rekeneenheid. Vandaag poorten tekenen, in K2.2 optellen, in K2.3 onthouden en in K2.4 alles samen."

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 4 en 5 | Schakelaars in serie doen AND, parallel doen ze OR | Poorten, transistors |
| 1 | 7 en 8 | Een poort heeft een symbool, ingangen en één uitgang | Hoe een transistor werkt |
| 2 | 10 | Doorrekenen: een poort pas als al zijn ingangen bekend zijn | Terugkoppeling (K2.3) |
| 3 | 12 | Een formule bouwen: één operator, één poort | Poorten delen |

**Slides 4 en 5, 7 minuten.**

1. Slide 4: twee schakelaars in serie. De leerlingen voorspellen op het werkblad (opdracht 1a). Daarna test jij alle standen en kijkt de klas of ze goed zaten.
2. Vraag: "Welke operator uit K1.1 is dit?" (AND).
3. Slide 5: dezelfde schakelaars parallel. Dezelfde werkwijze met opdracht 1c (OR).
4. Een leerling legt uit waarom de lamp bij parallel ook brandt als beide schakelaars dicht zijn: één weg is genoeg.

Zeg erbij: "Een NOT kun je niet maken met een gewone schakelaar. Daar is de poort voor."

**Slides 7 en 8, 3 minuten.** Een poort is een schakelaar die door stroom wordt bediend. Sluit slide 7 af met moment 1 op het wisbordje (poort). Laat op slide 8 eerst voorspellen wat het rondje betekent (omdraaien).

**Verbinding:** op slide 4 en 5 koppel je serie en parallel aan AND en OR uit K1.1. Op slide 12 en 13 zet je formule en schakeling naast elkaar: twee manieren om hetzelfde op te schrijven.

## Voordoen (hardop denken)

**Slide 10, 4 minuten.** Drie poorten, A = 0, B = 1, C = 1. Laat vóór klik 1 voorspellen welke draad geel wordt.

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Ik begin links bij de schakelaars: A is 0, B is 1, C is 1. Een gele draad is 1, een blauwe 0." |
| 1 | "Welke poort kan ik uitrekenen? De OR: beide ingangen zijn bekend. B is 1, dus de OR geeft 1." |
| 2 | "De NOT heeft alleen C nodig. C is 1, de NOT draait om: 0." |
| 3 | "Nu kan de AND: 1 en 0. Dat geeft 0. De lamp blijft uit." |

Zeg erbij: "Een poort reken je pas uit als al zijn ingangen bekend zijn. Dus van links naar rechts." Sluit af met moment 3 op het wisbordje (doorrekenen).

**Slide 12, 4 minuten.** `(A AND B) OR NOT C` bouwen. Laat eerst voorspellen hoeveel poorten er komen.

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Elke letter is een schakelaar: A, B en C." |
| 1 | "Wat moet eerst? Het haakje: een AND-poort met A en B." |
| 2 | "NOT C: een NOT-poort met C." |
| 3 | "Wat blijft over? De OR tussen die twee. Hij krijgt hun uitgangen, en daarna komt de lamp." |

Zeg erbij: "Je bouwt van binnen naar buiten. De laatste operator is de laatste poort voor de lamp." Sluit af met moment 5 op het wisbordje (schakeling).

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Is een schakelaar die je met je hand omzet een poort? | Nee | 1 | Zeg: een poort wordt bediend door stroom uit een andere poort |
| 2 | 9 | Hoe heet de poort met een gebogen rug? | C (OR) | 1 | Slide 8 nog eens, eerst laten raden |
| 3 | 10 | Schrijf je bij het doorrekenen van een schakeling de formule korter? | Nee | 2 | Wijs de draden aan: doorrekenen bepaalt per draad of er 1 of 0 staat |
| 4 | 11 | A = 1, B = 0, C = 0: wat staat op de draden? | A (OR 1, NOT 1, lamp aan) | 2 | Reken samen alles 0 door |
| 5 | 12 | Is één losse poort zonder draden of schakelaars een schakeling? | Nee | 3 | Wijs slide 12 aan: een schakeling verbindt schakelaars, poorten en lamp |
| 6 | 13 | Welke formule hoort bij deze schakeling? | B (`(A AND NOT B) OR C`) | 3 | Schrijf samen per poort een stukje formule |
| 7 | 15 | Hoeveel poorten heeft `(A OR B) AND (NOT A OR NOT B)`? | C (5) | 3 | Doe 2c klassikaal, met genummerde poorten |

Wat een fout antwoord betekent:

- Moment 1, Ja: ziet nog geen verschil tussen een handmatige schakelaar en een poort.
- Moment 2, A: gebogen en rechte rug verwisseld. B: ziet een rondje dat er niet is. D: vormen en namen nog niet gekoppeld.
- Moment 3, Ja: haalt doorrekenen (waarden bepalen) en vereenvoudigen (K1.2) door elkaar.
- Moment 4, B: de NOT niet omgedraaid. C: OR(1, 0) als 0 gerekend (de OR-fout uit K1.1). D: alles fout.
- Moment 5, Ja: ziet een los onderdeel al als een volledige schakeling.
- Moment 6, A: een NOT om een OR die er niet is. C: de OR te ver naar binnen. D: de NOT om de hele AND.
- Moment 7, A (3): telt haakjes of letters. B (4): telt de twee NOT's als één. D (6): telt de lamp mee.

**Slide 14, 4 minuten: werkblad opdracht 2.**

1. Jij doet 2a voor op het bord: een AND-poort met een NOT erachter. "Eén operator, één poort."
2. Samen 2b: vraag "Welke poort teken je het eerst?" De klas zegt waar elke poort komt.
3. Iedereen tekent 2c alleen. Klik daarna: de schakeling verschijnt en je kunt de schakelaars aanklikken. Test A = 1, B = 0, C = 1 (lamp uit) en A = 1, B = 0, C = 0 (lamp aan).

## Zelfstandig werken

**Slide 16, 12 minuten.** Begin pas als moment 7 goed ging.

De route staat op de slide: havo maakt opdracht 3, 4a tot en met 4c en 5a tot en met 5c, vwo opdracht 4, 5 en 6. De eerste twee minuten werkt iedereen alleen. Wie klaar is, maakt opdracht 7.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | ontdekken | Serie en parallel | samen | samen |
| 2 | vastzetting | Formule naar schakeling | samen | samen |
| 3 | vastzetting | Een schakeling doorrekenen, acht standen | in de les | overslaan |
| 4a tot en met 4c | verdieping | Schakeling naar formule, korter schrijven | in de les | in de les |
| 4d tot en met 4f | verdieping | Schakeling naar formule en tabel | huiswerk | in de les |
| 5a tot en met 5c | synthese | Van woorden naar schakeling | in de les | in de les |
| 5d tot en met 5f | synthese | De sirene, met acht rijen | overslaan | in de les |
| 6 | verdieping | Alles met NAND | extra | in de les, 6d mag huiswerk |
| 7 | synthese | De schakeling in Python | huiswerk | huiswerk |

Huiswerk: havo ongeveer 20 minuten (4d tot en met 4f en 7), vwo ongeveer 15 minuten (7 en wat nog niet af is). Opdracht 7 vraagt een computer met Python.

Wie bij moment 7 onder de balk zat, doet eerst met jou opdracht 3 (havo) of 4a (vwo). Vraag tijdens het rondlopen: "Wat is je volgende stap?" (opdracht 3 en 4) of "Hoe controleer je dat?" (opdracht 5 en 6).

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Teken de poort voor NOT en de poort voor AND. (doel 1)
2. Teken `NOT A OR B` als schakeling. (doel 3, antwoord: een NOT-poort op A, daarna een OR-poort met die uitgang en B)
3. Wat snap je nog niet helemaal?

Doel 2 controleer je bij moment 4 en in opdracht 3. Na de les: vraag 1 goed … %, vraag 2 goed … %. Heeft minder dan 80% vraag 2 goed, begin K2.2 dan met één schakeling doorrekenen.

**Slide 18.** Vooruitblik: met poorten kun je rekenen. Hoe tel je twee bits op?

## Differentiatie havo/vwo

- **Havo:** schakelingen van hoogstens vier poorten doorrekenen en tekenen. Geen NAND.
- **Vwo:** opdracht 4d tot en met 4f (de schakeling voor "precies één van de twee"), de sirene in 5d tot en met 5f, en opdracht 6: met alleen NAND maak je NOT, AND en OR. Daarom kan een chipfabriek volstaan met veel poorten van één soort.
- **Sneller klaar:** opdracht 7 in de les.
- **Meer steun nodig:** nummer de poorten van opdracht 3 en kleur de draden met potlood.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Poort | poort | Een onderdeel met een of twee ingangen en één uitgang dat AND, OR of NOT doet | De driehoek met een rondje (NOT) | Een schakelaar die je met je hand omzet |
| Schakeling | schakeling | Poorten die met draden verbonden zijn, tussen schakelaars en lamp | `(A AND B) OR NOT C` met drie poorten | Eén losse poort |
| Doorrekenen | doorrekenen | De waarde van elke draad bepalen, van links naar rechts | Bij A = 0, B = 1 geeft de OR een 1 | De formule korter schrijven |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Het rondje is een soort verbinding | Tekent een NOT zonder rondje (exit-ticket) | Laat voorspellen wat het rondje doet (slide 8) | Het rondje betekent omdraaien | hypothese |
| Een poort rekent al zonder alle ingangen | Rekent de AND uit vóór de OR (slide 10) | Vraag steeds: "Zijn alle ingangen bekend?" | Pas uitrekenen als alle ingangen bekend zijn | hypothese |
| Eén letter, één poort | Moment 7, A of D | Zeg: letters zijn schakelaars, operatoren poorten | Eén operator, één poort | hypothese |
| Parallel is AND, serie is OR | Opdracht 1 omgedraaid | Eerst voorspellen, dan testen (slide 4 en 5) | In serie moet de stroom door allebei | hypothese |
| Een draad kan 1 en 0 tegelijk zijn | Twee waarden op één draad (opdracht 3) | Geel is 1, blauw is 0 | Eén waarde per draad per stand | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, ruitjespapier, briefjes voor het exit-ticket.
- Slide 4, 5 en 14 zijn interactief. Bedien ze in het venster dat de klas ziet, niet in de presentatorweergave. Met **Wis** begin je opnieuw.
- Een computer met Python voor opdracht 7 (mag thuis).
- De poorten hebben hier de ANSI-vormen (rechte rug, gebogen rug, driehoek met rondje); de IEC-vormen wijken af. Welke het schoolexamen verwacht: nakijken: bij de eigen sectie.
