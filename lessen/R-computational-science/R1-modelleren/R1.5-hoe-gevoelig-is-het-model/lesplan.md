# Lesplan R1.5: Hoe gevoelig is het model?

| | |
| --- | --- |
| **Code** | R1.5 |
| **Domein** | R Computational science (keuzethema), subdomein R1 Modelleren |
| **Eindtermen** | R1 (aspecten van een andere wetenschap modelleren in computationele termen), R2 (modellen en simulaties gebruiken om verschijnselen te onderzoeken), D2 (programmacode lezen en aanpassen) |
| **Niveau** | alleen vwo; havo slaat deze les over. Eigen route bij het zelfstandig werken: basis en verdieping |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | R1.4 Toeval in een model |
| **Volgende les** | geen vaste volgende les; het thema gaat verder met de simulaties van R2 |
| **Voorkennis** | `for` met `range` (D1.8), functies met parameters en `return` (D1.10, D1.11), `round()` (D2.3, C4.3), en model, aanname, simulatie en instelling (R1.1), toestand en modelregel (R1.2), een lus die de toestand bijwerkt (R1.3), toeval en herhalen (R1.4) |

**Hand-over.** Uit R1.1 gebruik ik: model, aanname, simulatie en instelling. Een instelling is een getal in het model dat je kunt veranderen, en dat heeft hier dezelfde naam: *parameter* gebruik ik niet, want dat betekent in D1.11 een naam in een functie. Uit R1.2 de toestand (`n`) en de modelregel (de regel in de lus). Uit R1.3 de lus die de toestand elke ronde bijwerkt en het inzicht dat een instelling (de tijdstap) het antwoord verandert; hier verandert de klas de instellingen van het model zelf. Uit R1.4 dat een model onzeker is door toeval en dat je herhaalt; dit model is zonder toeval, zodat een run telkens hetzelfde geeft en één run genoeg is. Het algenmodel is gegeven; niemand bouwt het. Dat de groei afremt bij een vol meer (de factor `1 - n / maximum`) is een aanname van het model (R1.1) die ik in twee zinnen toelicht en niet afleid. De les rekent niets met `random`. Een leerling die R2.1 al heeft gehad, kent de instellingen `KANS` en `HERSTEL`: die zijn net zo te onderzoeken.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. de gevoeligheid van een model voor één instelling **uitrekenen** (toepassen): instelling 10% veranderen, het model opnieuw draaien en het verschil in uitkomst uitdrukken in procenten. Je laat het zien door het percentage uit te rekenen (controle 1 en exit-ticket vraag 1);
2. **aanwijzen** welke instelling op een gegeven moment het gevoeligst is (toepassen), want die volgorde hangt af van het moment waarop je kijkt. Je laat het zien door de instelling te kiezen die op dat moment het meest telt (controle 2 en 3 en exit-ticket vraag 2);
3. een uitkomst als bereik **opschrijven** (toepassen), zoals "tussen 525 en 775", als een instelling onzeker is. Je laat het zien door het model met de laagste en de hoogste waarde te draaien en beide uitkomsten te noemen (controle 4 en exit-ticket vraag 3).

Waarom dit ertoe doet: een model rekent met getallen die iemand heeft gemeten of geschat. Wie weet welk getal er echt toe doet, weet waar nauwkeurig meten loont en hoe zeker een voorspelling is. Zo gebruiken wetenschappers modellen.

De doelen komen op slide 6, na de ontdekking. De leerlingen zien eerst zelf dat niet elke 10% even zwaar telt. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over een lus, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4, 5 | Geeft het vijvermodel, laat een fout van 10% voorspellen, bedient de grafiek | Stemt A, B of C, noemt een percentage, kijkt |
| 0:11 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1 en voordoen | 7, 8 | Doet één meting voor, wisbordvraag | Zegt mee, schrijft een letter (controle 1) |
| 0:17 | Uitleg stap 2 | 9, 10 | Zet drie percentages op volgorde, wisbordvraag | Schrijft een letter (controle 2) |
| 0:20 | Uitleg stap 3 | 11, 12, 13 | Laat de gok doen, toont dag 30, wisbordvraag | Gokt, kijkt, schrijft een letter (controle 3) |
| 0:24 | Uitleg stap 4 | 14, 15 | Draait het model twee keer, wisbordvraag | Voorspelt, schrijft een letter (controle 4) |
| 0:28 | Begeleide inoefening | 16 | Opdracht 1: a voor, b samen, c alleen | Werkblad opdracht 1, wisbordje (controle 5) |
| 0:34 | Zelfstandig werken | 17 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 18, 19 | Exit-ticket | Vult briefje in |

Totale tijd: 3 + 8 + 1 + 5 + 3 + 4 + 4 + 6 + 12 + 4 = 50.

Het langste stuk uitleg achter elkaar is het voordoen op slide 7: 5 minuten, waarin de klas de drie stappen zelf zegt.

Loopt de les uit: sla slide 11 (de gok voor dag 30) over en laat leerlingen dag 30 zelf ontdekken in werkblad opdracht 2; kort het zelfstandig werken in tot opdracht 2 alleen. Controle 4 en het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag: wat is de toestand `n` na drie dagen in een lus waarvan de modelregel elke dag 50% van `n` erbij telt (D1.8, R1.2, R1.3)? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: C (33,75). De waarden zijn 10, 15, 22,5 en 33,75.
- Wie A (15) kiest, telt één dag.
- Wie B (22,5) kiest, telt twee dagen: de leerling is een ronde kwijt.
- Wie D (25) kiest, telt drie keer 5 erbij: `n` zelf in de som is niet gezien.
- Vervolgvraag, mondeling: "Wat is de groei per dag?" 50% van wat er al is.
- Tweede ophaalvraag, mondeling, uit C4.3: "Is `0.1 + 0.2 == 0.3` in Python waar?" Nee, kommagetallen zijn benaderingen. Ik kies de leerling met een naamstokje en laat een tweede leerling het antwoord herhalen. Ik heb dat straks nodig bij `round(pct, 1)`: we ronden de percentages af.

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Niet elke instelling telt even zwaar: 10% erbij geeft verschillende veranderingen (zelf ontdekt) | Nog geen naam, nog geen code |
| 1 | 7 | Gevoeligheid meten: één instelling 10% veranderen, opnieuw draaien, verschil in procenten | Alleen omhoog; omlaag komt in het werkblad |
| 2 | 9 | Op volgorde van invloed zetten, zonder min-teken | Geen formule voor de gevoeligheid |
| 3 | 11, 12 | De volgorde hangt af van het moment: dag 12 anders dan dag 30 | Geen reden waarom (het meer zit vol) |
| 4 | 14 | Een onzekere instelling geeft een bereik, door het model twee keer te draaien | Geen statistiek, geen standaardafwijking |

**Verbinding:** na klik 4 van slide 7 laat ik zien dat dit dezelfde 18,2 is als de balk van de groei op slide 4: van weergave naar weergave, de grafiek en de code.

**Ontdekken (slide 3, 4 en 5, 8 minuten).**

1. Slide 3 (3 minuten). Ik laat het model lezen. "Het meer groeit per dag een deel van wat er is, en dat deel wordt kleiner als het meer voller raakt." Dan de vraag. Iedereen kiest A, B of C. Ik tel de stemmen op het bord.
2. Slide 4 (5 minuten). Klik 1: start +10% geeft 4,3%. Klik 2: groei +10% geeft 18,2%. Klik 3: maximum +10% geeft 5,1%. Klik 4: de volgorde. Voor elke klik laat ik twee leerlingen een percentage noemen.
3. Slide 5 (0,5 minuut). De naam: gevoeligheid.

Bij slide 4 voorspelt de klas eerst het percentage. Ik zeg waarop ze let: welke balk het hoogst is. Een leerling verklaart waarom start maar 4,3% geeft.

Ik zeg tot slide 5 niets over gevoeligheid. Vragen die helpen: "Waarom is het antwoord bij start niet ook 10% hoger?" en "Wat valt je op bij de groei?" (de uitkomst verandert méér dan de fout van 10%).

## Voordoen (hardop denken)

**Slide 7, 5 minuten.** Eén klik per stap. Dit zeg ik:

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Eerst draai ik het model met de gemeten waarden. Dat is mijn vergelijking: 656." |
| 2 | "Nu verander ik alleen de groei, 10% hoger: 0,55. De rest laat ik precies zo, anders weet ik niet meer wat welk effect deed." |
| 3 | "Hoeveel meer is het? Het verschil delen door de basis, keer 100. Door de basis, want ik wil weten hoeveel het verandert ten opzichte van waar ik begon." |
| 4 | "Af op één decimaal: 18,2. Groei 10% hoger geeft 18,2% meer algen." |

Ik loop de code regel voor regel na en zeg de waarden hardop (656, 775, 18,2). Wie afhaakt, ziet eerst de balk van slide 4 terug: ik laat zien welk getal waar vandaan komt, en ga dan een klik terug.

Na klik 4 laat ik de klas de drie stappen zelf zeggen: verander één ding, draai opnieuw, deel het verschil door de basis. Daarna slide 8 (controle 1).

**Slide 9, 1 minuut.** Ik lees de drie percentages hardop op volgorde en zeg: "groei staat bovenaan. Daar telt een fout het zwaarst, dus daar meet ik het nauwkeurigst. Start staat onderaan: daar mag ik slordiger zijn."

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Iedereen antwoordt tegelijk op een wisbordje en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Groei van 200 naar 230: hoeveel procent? | A (15%) | 1 | Voorbeeld op het bord: 100 naar 120 |
| 2 | 10 | Eén instelling nauwkeuriger meten voor dag 12? | B (groei) | 2 | Terug naar slide 4, klik 4 |
| 3 | 13 | Voorspelling dag 60: wat meet je goed? | C (maximum) | 2 | Dag 5 en dag 30 naast elkaar (werkblad opdracht 2) |
| 4 | 15 | Maximum 900 tot 1100, uitkomst op dag 30? | D (900 tot 1100) | 3 | Slide 14 terug tot klik 3 |
| 5 | 16 | Opdracht 1c: percentage van vertrek en rangorde | min 7,3% en groei, start, vertrek | 1 en 2 | Opdracht 1c samen doen, zelfstandig werken inkorten |

Letters van de goede antwoorden: A, B, C, D.

Wat de foute antwoorden betekenen:

- Moment 1, B (30%): de leerling vergeet door de basis te delen. C (30): verschil in plaats van procent. D (115%): nieuw gedeeld door oud.
- Moment 2, A (start): denkt dat het begin het meest telt omdat het eerst komt. C (maximum): kiest het grootste getal. D: denkt dat elke fout even zwaar telt.
- Moment 3, B (groei): plakt het antwoord van dag 12 vast aan de instelling. D: alles even zwaar.
- Moment 4, B (1000 precies): rekent met de beste schatting, geeft geen bereik. C (656 tot 1000): neemt dag 12 over. A (0 tot 1100): een bereik dat niets zegt.

**Begeleide inoefening (slide 16, 6 minuten), werkblad opdracht 1.** Het model van gebruikers van een app (een nieuw model, zelfde aanpak). Ik doe 1a voor (start, 10,0%), de klas doet 1b in tweetallen (groei, 20,7%), en 1c alleen (vertrek, min 7,3%). Na 1c op het wisbordje het percentage en de rangorde. Ik benadruk dat het min-teken de richting zegt en de grootte de gevoeligheid.

## Zelfstandig werken

**Slide 17, 12 minuten.** Begin pas als controle 4 en 5 goed gingen. Anders doe ik eerst opdracht 1c klassikaal en kort ik de tijd in.

De instructie telt mee in de twaalf minuten en staat ook op de slide:

- Wat: basis opdracht 2 en 3; verdieping opdracht 2, 4 en het begin van 5.
- Hoe: opdracht 2 in een tweetal dat ik heb samengesteld, met een bestuurder die typt en hardop zegt wat hij doet en een navigator die meedenkt en op fouten let (ze wisselen na drie minuten); de rest alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: twaalf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Opdracht 6 en wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 6.

| Opdracht | Soort | Inhoud | Basis | Verdieping | Minuten |
| --- | --- | --- | --- | --- |
| 2 | vastzetting | Python: dag 5, 12 en 30 vergelijken | in de les | in de les | 2 opstarten plus 5 |
| 3 | verdieping | Een uitkomst als bereik opschrijven | in de les | overslaan | 4 |
| 4 | verdieping | Is 10% overal even gevoelig? (1%, 10%, 50%) | extra | in de les | 5 |
| 5 | verdieping | Twee instellingen tegelijk veranderen | niet | in de les (begin) | 4 |
| 6 | synthese | Een model dat elke fout uitvergroot | huiswerk | huiswerk | 15 |

Basisroute in de les: opdracht 2 en 3, samen 2 + 5 + 4 = 11 minuten, met een minuut speling. Verdiepingsroute: opdracht 2, 4 en het begin van 5, samen 2 + 5 + 5 + 4 = 16 minuten, dus opdracht 5 maakt de leerling thuis af.

Wie bij controle 4 of 5 onder de balk bleef, werkt de eerste minuten met mij aan opdracht 1c en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 vraag ik "Hoe controleer je dat?" en bij 3 "Wat is je volgende stap?".

Huiswerk: basis circa 15 minuten (opdracht 6), verdieping circa 25 minuten (opdracht 5 afmaken en opdracht 6). Alleen opdracht 6 vraagt een computer.

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Groei gaat van 50 naar 56. Hoeveel procent? (doel 1, antwoord: 12%)
2. Welke instelling is op dag 30 het gevoeligst? (doel 2, antwoord: maximum)
3. Groei ligt tussen 0,4 en 0,6. Wat schrijf je op? (doel 3, antwoord: draai het model met 0,4 en 0,6 en schrijf "tussen 399 en 870 algen na 12 dagen")

Na de les noteer ik per antwoord het percentage. Vraag 1: 12% … %, 11% … % (gedeeld door de nieuwe uitkomst), 6 … %, anders … %. Vraag 2: maximum … %, groei … %, anders … %. Vraag 3: bereik … %, een enkel getal … %, anders … %. De meeste fouten zijn hier een enkel getal in plaats van een bereik. Is minder dan 80% goed bij vraag 3, dan laat ik aan het begin van de volgende les met deze klas een model twee keer draaien en schrijft de klas de uitkomst als bereik op.

## Differentiatie havo/vwo

Deze les is alleen voor vwo; havo slaat hem over. Binnen vwo twee routes:

- **Basis:** gevoeligheid meten en op volgorde zetten (opdracht 1 en 2), een bereik opschrijven (opdracht 3).
- **Verdieping:** opdracht 4 (gevoeligheid bij 1%, 10% en 50% is niet gelijk, dus "10%" is een afspraak) en opdracht 5 (effecten van twee instellingen tellen niet gewoon op). Opdracht 6 (een model waarin een heel kleine verschil in de start zich opblaast) is huiswerk voor beide routes.
- **Meer steun nodig:** opdracht 1 met de tabel al voor de helft ingevuld, en vraag aan de buur wat de basis is.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Gevoeligheid | gevoeligheid | Hoeveel procent de uitkomst verandert als je één instelling 10% verandert | Groei 10% hoger geeft 18,2% meer algen | Het verschil in algen zelf (+119) |
| Basis | basis | De uitkomst met de gemeten waarden, waarmee je vergelijkt | 656 algen na 12 dagen | De uitkomst na een verandering |
| Bereik | bereik | De laagste en hoogste uitkomst als een instelling onzeker is | Tussen 525 en 775 algen | De beste schatting (656) |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| 10% fout in een instelling geeft 10% fout in de uitkomst | Gokt 10% bij elke klik op slide 4 | Voor elke klik twee leerlingen een percentage laten noemen (slide 4) | Slide 4: 4,3%, 18,2% en 5,1% naast elkaar | Hypothese |
| De gevoeligste instelling is dat altijd | Antwoord B bij controle 3 | Slide 11 eerst laten voorspellen: welke instelling telt na 30 dagen? | Slide 12: op dag 30 telt alleen het maximum | Hypothese |
| Het verschil delen door de nieuwe uitkomst | Antwoord D bij controle 1 | Bij slide 7, klik 3 zeggen: "ten opzichte van waar ik begon" | Eerst de basis noemen: "ten opzichte van waar ik begon" | Hypothese |
| Eén getal is het antwoord | Antwoord B bij controle 4, en een enkel getal bij exit-vraag 3 | Bij slide 14 zeggen: "Een uitkomst zonder bereik doet alsof je meer weet dan je weet" | Slide 14: het bereik | Hypothese |
| Een min-teken betekent minder gevoelig | Rangorde op teken in plaats van grootte (opdracht 1c) | Bij slide 9 zeggen dat de grootte telt en het teken de richting is | "Groei 10% lager geeft 19,9% minder: even gevoelig" (opdracht 1c) | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- R1.5` vanuit `tooling/projects/informatica`). Onderdelen: `Gevoeligheid.vue` (grafiek en balken met percentages) en `Band.vue` (het bereik van uitkomsten), beide in `components/`, en de gedeelde `<Keuze>`, `<CodeSpoor>` en `<Timer>`.
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket. De wisbordjes dienen de controlemomenten 1 tot en met 5 (alle drie de doelen).
- Computers met Python 3.11 of nieuwer voor opdracht 2, 4, 5 en 6 (Thonny als voorbeeld). De code in de les werkt op elke Python 3 en toont geen foutmeldingen.
- Alle getallen op slides en in de antwoorden zijn met `python3` nagerekend. Slide 4 en 12 rekenen in JavaScript hetzelfde model door, met dezelfde komma-getallen (dubbele precisie), en geven dezelfde uitkomsten.
- Het algenmodel is verzonnen en geen meting van een echt meer.
