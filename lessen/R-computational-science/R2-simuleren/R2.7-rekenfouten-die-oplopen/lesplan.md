# Lesplan R2.7: Rekenfouten die oplopen

| | |
| --- | --- |
| **Code** | R2.7 |
| **Domein** | R Computational science (keuzethema), subdomein R2 Simuleren |
| **Eindtermen** | R2 (modellen en simulaties bouwen en gebruiken om verschijnselen te onderzoeken), C4 (standaardrepresentaties van getallen gebruiken en aan elkaar relateren), D1 (programmacode schrijven) |
| **Niveau** | alleen vwo; havo slaat deze les over. Eigen route bij het zelfstandig werken: basis en verdieping |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | geen vaste vorige les (R2.1 tot en met R2.6 sluiten het hv-deel af; deze les is een vwo-uitbreiding) |
| **Volgende les** | geen vaste volgende les |
| **Voorkennis** | `while` (D1.7), `for` met `range` (D1.8), `round()`, `abs()` en het afrondverschil van `0.1 + 0.2` (C4.3, D2.3, R2.3), kommagetallen met een vast aantal kaarten van een half, kwart en achtste (C4.3), de tijdstap `dt = 1 / stappen` en de regel "tel stappen, tel de tijd niet op" (R1.3) |

**Wat de leerlingen uit de buurlessen meenemen.** R1.3 zei: bereken de *tijdstap* als `dt = 1 / stappen` en tel stappen, in plaats van steeds 0,1 bij de tijd op te tellen, want "bij tellen met kommagetallen sluipt een afrondverschil binnen en de lus stopt dan soms een ronde te laat" (R1.3, slide 9 en misconceptie "tijd optellen is veilig"). Vandaag bewijzen de leerlingen dat zelf en zien ze waarom de regel werkt. R1.3 liet ook de volgorde zien: eerst de plaats met de snelheid van het begin van de stap, dan de snelheid; opdracht 4 volgt die volgorde en de namen `plaats`, `snelheid`, `dt`, `stappen`, `g = 9,8`. C4.3 legde de basis: een computer bewaart 0,1 niet precies (de kaarten van een half, kwart en achtste), `0.1 + 0.2 == 0.3` is `False`, `round()` en voor vwo ook `abs()`. R2.3 gebruikte `abs` en het woord *afwijking* voor het verschil tussen model en meting; hier is de afwijking het verschil tussen de uitkomst en het getal dat het zou moeten zijn. De opbouw van een `float` (teken, exponent, mantisse) laat ik bewust weg, en ook de fout van de tijdstap zelf (zoals in R1.3 de 4,41 in plaats van 4,9), omdat dat een ander soort fout is dan een afrondfout. Zeg dat expliciet bij opdracht 4.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. de afwijking van een herhaalde optelling **berekenen** met `abs(som - verwacht)` (toepassen). Je laat het zien door die regel te schrijven. Daarbij hoort de ontdekking dat tien keer zoveel stappen ongeveer honderd keer zoveel afwijking geeft, die ik bij controle 1 toets;
2. **uitleggen** waarom `while t < grens` met een kommastap soms één ronde te veel draait (begrijpen). Je laat het zien door op te schrijven waarom `while t < 0.8` negen keer draait;
3. een tijdlus **herschrijven** met een stapteller (`round(duur / dt)` en `for stap in range(...)`), zodat de fout niet oploopt (toepassen). Je laat het zien door de lus met een stapteller op te schrijven.

Waarom dit ertoe doet: een simulatie herhaalt dezelfde kleine stap duizenden of miljoenen keer. Een afrondfout die je bij één stap nooit ziet, kan de uitkomst veranderen of een lus een ronde te lang laten draaien. Wie dat weet, vertrouwt een uitkomst niet blind en schrijft een lus die er niet in trapt.

De doelen komen op slide 6, na de ontdekking. De leerlingen vinden eerst zelf dat de fout veel sneller groeit dan het aantal stappen. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over `0.1 + 0.2 == 0.3`, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4, 5 | Laat tien keer 0,1 optellen, daarna de afwijking schatten bij 100 tot 1 miljoen stappen | Voorspelt True of False, schat de afwijking |
| 0:11 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1 | 7, 8 | Laat de som stap voor stap zien, wisbordvraag | Voorspelt, schrijft een letter (controle 1) |
| 0:16 | Uitleg stap 2 en voordoen | 9, 10, 11 | Laat het aantal stappen voorspellen, doet de tijdlijn voor, wisbordvraag | Voorspelt, zegt mee, schrijft een letter (controle 2) |
| 0:21 | Uitleg stap 3 | 12, 13, 14 | Laat vermenigvuldigen zien, de stapteller, wisbordvraag | Voorspelt, schrijft een letter (controle 3) |
| 0:25 | Begeleide inoefening | 15 | Opdracht 1: a voor, b samen, c alleen | Werkblad opdracht 1, wisbordje (controle 4) |
| 0:30 | Zelfstandig werken | 16 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 17, 18 | Exit-ticket | Vult briefje in |

De tijden tellen op tot 50 minuten: 3 + 8 + 1 + 4 + 5 + 4 + 5 + 16 + 4 = 50.

Het langste stuk uitleg achter elkaar is stap 2 en het voordoen op slide 9 tot en met 11: 5 minuten, met een voorspelling van de klas en een wisbordvraag erin.

Loopt de les uit: sla slide 12 over (vermenigvuldigen naast optellen) en ga van slide 11 direct naar slide 13; kort het zelfstandig werken in tot opdracht 2 en 3. Controle 2, controle 3 en het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit C4.3: wat geeft `print(0.1 + 0.2 == 0.3)`? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (`False`).
- Wie A (`True`) kiest, rekent zoals op papier.
- Wie C (`0.3`) kiest, ziet alleen de som, die in Python als 0.30000000000000004 verschijnt.
- Wie D (foutmelding) kiest, denkt dat Python bij een onmogelijke vergelijking stopt.
- Vervolgvraag, mondeling: "Hoe groot is dat verschil ongeveer?" Heel klein, ongeveer 5,6 keer 10 tot de min 17. Dat verschil is niets. Maar wat als je het een miljoen keer herhaalt? Brug naar R1.3: "Daar zeiden we: tel geen 0,1 bij de tijd op. Vandaag zie je waarom."
- Tweede vraag, mondeling, uit D1.8: "Hoe vaak draait `for stap in range(10)`?" Tien keer, met `stap` van 0 tot en met 9. Dat heb ik straks nodig bij de som van tien keer 0,1. Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Wie negen of elf zegt, telt de randen verkeerd: ik laat het op het bord zien met `range(3)`.

## Uitleg in kleine stappen

**Verbinding:** op slide 13 koppel ik de stapteller aan de regel van R1.3 (tel stappen, tel de tijd niet op), en slide 10 laat zien waarom die regel er is.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | De afwijking groeit veel sneller dan het aantal stappen (zelf ontdekt) | Nog geen reden, geen naam |
| 1 | 7 | Elke stap rekent verder met de afgeronde som, dus de fout loopt op | Waarom de bits afronden (C4.3), foutopheffing |
| 2 | 10 | Een lus `while t < grens` kan door die fout een ronde te veel doen | Geen `for`-oplossing nog |
| 3 | 12, 13 | Tel hele stappen en reken de tijd uit; dan loopt de fout niet op | `math.fsum` (alleen vwo, werkblad), de tijdstapfout van het model |

**Ontdekken (slide 3, 4 en 5, 8 minuten).**

1. Slide 3 (2 minuten). Iedereen schrijft True of False voor `som == 1.0` na tien keer 0,1 optellen. Ik tel de stemmen. Dan klik ik: False, en de afwijking is 1,1e-16. `abs()` ken je uit C4.3 en R2.3: het verschil zonder min-teken, ik herhaal dat in één zin.
2. Slide 4 (6 minuten). Voor ik klik laat ik de klas schatten: na een miljoen keer 0,1 optellen, hoe ver zit je naast 100000? Dan één klik per rij. Voor elke klik schat een leerling de afwijking. Let op de exponenten: −16, −14, −12, −10, −8, −6.
   Ik zeg waarop de klas let: de exponent achter elke afwijking. Na de laatste rij verklaart een leerling het patroon in eigen woorden.
3. Slide 5 (0,5 minuut). De klas zegt de ontdekking: "tien keer zoveel stappen, honderd keer zoveel fout".

Vragen die helpen: "Wat gebeurt er met de afwijking als je tien keer zoveel stappen doet?" en "Wat zie je aan de exponenten?" Ik zeg tot slide 5 niets over de oorzaak. De factor is ruw: bij deze som tussen 70 en 180 per factor tien in stappen.

## Voordoen (hardop denken)

**Slide 7, 3 minuten.** Eén klik per rij. Voor elke klik voorspelt de klas het getal. Ik zeg waarop de klas let: de laatste cijfers van de som. Na klik 4 verklaart een leerling waarom de som niet precies 1 is.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Na één stap is de som 0,1. De computer bewaart dat al afgerond, maar het is het dichtst bij 0,1." |
| 2 | "Na drie stappen rondt hij voor het eerst naar boven af: 0.30000000000000004. Dat is nu mijn som, niet 0,3." |
| 3 | "Na acht stappen zit ik eronder. Elke stap telt 0,1 bij de som die er al staat en rondt weer af. De fouten van vorige stappen zijn niet weg: ze zitten in de som." |
| 4 | "Na tien stappen is het 0.9999999999999999. Geen enkele stap was grof fout, maar ze samen zijn het verschil." |

**Slide 10, 3 minuten.** De tijdlijn met 11 klikken. Ik loop de code regel voor regel na en noem de waarden van `t` hardop. De klas voorspelt vooraf op slide 9 hoeveel stappen er komen en let op `t` bij stap 10. Na klik 11 verklaart een leerling waarom de lus doorgaat. Haakt een leerling af, dan ga ik terug naar slide 7 en laat ik de som van acht stappen opnieuw zien. Rustig bij klik 1, 2, 10 en 11; sneller ertussen.

| Klik | Wat ik zeg |
| --- | --- |
| 1 tot 9 | "Stap k. t is nu dit. Is dat kleiner dan 1,0? Ja, dus nog een ronde." |
| 10 | "Stap 10. Het zou nu 1,0 moeten zijn. Maar t is 0.9999999999999999. Is dat kleiner dan 1,0? Ja! Dus de computer doet nog een ronde." |
| 11 | "Stap 11. t is 1.0999999999999999. Nu pas stopt de lus. Elf stappen in plaats van tien." |

Ik zeg erbij: "een simulatie van één seconde draait nu 1,1 seconde".

**Slide 13, 2 minuten.** Code met drie lijnmarkeringen; ik zeg bij elke klik wat ik doe: eerst het aantal stappen één keer uitrekenen met `round`, dan de lus laten tellen in hele stappen, dan de tijd berekenen uit het stapnummer. Ik zeg dat `int(0.3 / 0.1)` 2 geeft en dat `round` dus nodig is. Dit is de regel van R1.3, nu met de reden. Ik loop ook deze code regel voor regel na en noem de waarden hardop; haakt iemand af, dan reken ik `0.3 / 0.1` voor op het bord.

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Iedereen antwoordt tegelijk op een wisbordje en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort, voordat het zelfstandig werken begint.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Afwijking na 1000 stappen is 1,4e-12. Na 10 000? | A (1,4e-10) | 1 | Slide 4 terug, exponenten samen aflezen |
| 2 | 11 | Hoe vaak draait `while t < 0.8` met tijdstap 0,1? | C (9) | 2 | Slide 10 terug tot klik 8 |
| 3 | 14 | Welke lus telt bij elke grens goed? | B (`range(round(grens / dt))`) | 3 | Slide 13 terug en de drie tegenvoorbeelden noemen |
| 4 | 15 | Opdracht 1c: ronden bij grens 0,5 | 5 | 2 | Opdracht 1c samen doen, zelfstandig werken inkorten |

Letters van de goede antwoorden na de ophaalvraag (B): A, C, B.

Wat de foute antwoorden betekenen:

- Ophaalvraag, A: rekent op papier. C: ziet de som, niet de vergelijking. D: denkt dat Python een foutmelding geeft.
- Moment 1, B (1,4e-11): rekent tien keer zoveel fout. C: denkt dat de fout gelijk blijft. D: rekent duizend keer zoveel.
- Moment 2, A (7) of B (8): rekent zoals op papier of telt tot 0,7. D (10): past het antwoord van 1,0 toe.
- Moment 3, A (`while t < grens`): één ronde te veel bij 0,8. C (`int`): kapt af, geeft 2 bij 0,3. D (`while t != grens`): bij 1,0 wordt t nooit precies 1,0, de lus stopt nooit.
- Moment 4, antwoord 6: past de regel "altijd een te veel" toe. Dat klopt niet: soms komt de som precies goed uit.

**Begeleide inoefening (slide 15, 5 minuten), werkblad opdracht 1.** Op het werkblad staat de tabel met `t` na elke stap. 1a (grens 0,8) doe ik voor, de klas zegt de stappen. 1b (grens 0,9) doet de klas in tweetallen. 1c (grens 0,5) doet iedereen alleen. Na 1c op het wisbordje: het aantal ronden.

## Zelfstandig werken

**Slide 16, 16 minuten.** Begin pas als controle 3 en 4 goed gingen. Gingen ze niet goed, doe dan eerst opdracht 1c klassikaal en kort de tijd in.

De instructie telt mee in de zestien minuten en staat ook op de slide:

- Wat: basis opdracht 2 en 3; verdieping opdracht 2, 3a, 3b en 5a. Opdracht 4 en 6 zijn huiswerk.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: zestien minuten, met de timer op de slide. Het opstarten van de computer duurt twee minuten.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat huiswerk is, doe je thuis.
- Klaar: begin aan opdracht 6.

| Opdracht | Soort | Inhoud | Basis | Verdieping | Minuten |
| --- | --- | --- | --- | --- | --- |
| 2 | vastzetting | Python: de afwijking meten bij 100, 10 000 en 1 000 000 stappen | in de les | in de les | 2 opstarten plus 6 |
| 3 | verdieping | Python: welke grenzen draaien een ronde te veel, en de oplossing | in de les (3a, 3b, 3c) | in de les (3a, 3b), 3c thuis | basis 6, verdieping 4 |
| 4 | verdieping | Een vallende bal uit R1.3: wat kost die ronde te veel? | huiswerk | huiswerk (wie tijd heeft) | 5 |
| 5 | verdieping | `sum`, `math.fsum` en grote getallen | niet | 5a in de les, rest huiswerk | 3 |
| 6 | vastzetting | Andere stappen dan 0,1 | huiswerk | huiswerk | 15 |

Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: "Hoe controleer je dat?" bij opdracht 2 en 3, en "Wat is je volgende stap?" bij opdracht 3c en 4. Wie bij controle 3 of 4 onder de balk zat, werkt eerst met mij aan de makkelijkste opdracht: opdracht 1c, met de tabel van `t` erbij. Op het werkblad staan de labels traceren, uitleggen en schrijven achter de opdrachtletters.

Basisroute in de les: opdracht 2 (2 + 6) en 3 (6) is 14 minuten, met 2 minuten speling; opdracht 4 is huiswerk. Verdiepingsroute in de les: opdracht 2 (8), 3a en 3b (4) en 5a (3) is 15 minuten; 3c is huiswerk. De computers moeten vooraf aanstaan.

Huiswerk: basis circa 20 minuten (opdracht 4 en 6), verdieping circa 25 minuten (opdracht 3c, 5b, 5c en 6). Opdracht 2d (100 miljoen stappen) duurt enkele seconden; waarschuw dat de computer even bezig is.

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Schrijf de regel die de afwijking van `som` ten opzichte van 100000.0 uitrekent. (doel 1, antwoord: `abs(som - 100000.0)`)
2. Waarom draait `while t < 0.8` met tijdstap 0,1 negen keer? (doel 2, antwoord: de som rondt elke stap af en na 8 stappen is `t` 0.7999999999999999, kleiner dan 0,8)
3. Herschrijf die lus met een stapteller. (doel 3, antwoord: `for stap in range(round(0.8 / 0.1))` met `t = (stap + 1) * 0.1`)

Na de les sorteer ik de briefjes op vraag 2 en noteer ik het percentage per antwoord. Vraag 1: goed … %, fout … %. Vraag 2: goed … %, fout … %. Vraag 3: goed … %, fout … %. Een leerling die alleen "kommagetallen zijn onnauwkeurig" schrijft, mist het oplopen. Er is geen vaste volgende les: is minder dan 80% goed bij vraag 2, dan begin ik de eerstvolgende les met die leerlingen met de vraag hoeveel stappen er waren.

## Differentiatie havo/vwo

Deze les is alleen voor vwo; havo slaat hem over. Binnen vwo twee routes:

- **Basis:** de afwijking meten (opdracht 2) en de ronde te veel vinden en oplossen (opdracht 3). Thuis: de gevolgen in een bal (opdracht 4).
- **Verdieping:** `sum` en `math.fsum` vergelijken, een kleine stap die bij een groot getal verdwijnt (1e16 + 1.0) en het getal 2⁵³ als grens (opdracht 5).
- **Sneller klaar (beide):** opdracht 6, andere stappen dan 0,1.
- **Meer steun nodig:** opdracht 1, waar de tabel met `t` al is ingevuld.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Afwijking | afwijking | Het verschil tussen de uitkomst en het getal dat het zou moeten zijn | `abs(som - 1.0)` is 1.1e-16 | Het verschil tussen model en meting (R2.3) |
| Stapteller | stapteller | Een lus die hele stappen telt en de tijd uit het stapnummer rekent | `for stap in range(round(1.0 / dt))` | `while t < 1.0: t = t + 0.1` |
| Ronde | ronde | Eén keer dat de lus het blok doorloopt | De elfde ronde van de tijdlijn op slide 10 | Eén seconde simulatietijd |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De fout is zo klein dat hij nooit uitmaakt | Zegt "dat zie je toch niet" bij de ontdekking | Slide 4: eerst de afwijking laten schatten | Slide 10: de lus doet een ronde te veel | Hypothese |
| De fout gaat altijd dezelfde kant op | Antwoord 6 bij controle 4 | Opdracht 1a, 1b en 1c achter elkaar laten doen: 1c laat zien dat het soms goed gaat | Opdracht 1c en 3a: bij 0,5 klopt het | Hypothese |
| `round` en `int` doen hetzelfde | Antwoord C bij controle 3 | Slide 13: eerst zeggen dat `int` afkapt | `int(0.3 / 0.1)` geeft 2 | Hypothese |
| Vermenigvuldigen is foutloos | Zegt "dan is het precies" bij slide 12 | Slide 12 eerst laten voorspellen | `3 * 0.1` is 0.30000000000000004: hij groeit alleen niet | Hypothese |
| `while t != grens` is veilig | Antwoord D bij controle 3 | Slide 10: laten zien dat `t` 1.0 overslaat | Opdracht 3c met de noodrem | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- R2.7` vanuit `tooling/projects/informatica`). Onderdelen: `FoutSpoor.vue` (de afwijking per aantal stappen, ook naast vermenigvuldigen; dient doel 1) en `TijdLus.vue` (de tijdlijn van `while t < 1.0`; dient doel 2), beide in `components/`, en de gedeelde `<Keuze>`, `<Voorspel>` en `<Timer>`.
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften (de controlemomenten, doel 1 tot en met 3), briefjes voor het exit-ticket. Het werkblad met de hulpkaart dient alle doelen.
- Computers met Python 3.11 of nieuwer voor opdracht 2 tot en met 6 (Thonny als voorbeeld). Alle getallen zijn met Python 3.13 uitgerekend. Verschil per versie: vanaf Python 3.12 geeft `sum([0.1] * 10)` precies 1.0, omdat `sum` van kommagetallen een compensatie toepast. Op 3.11 en ouder geeft het 0.9999999999999999. De lussen in deze les (`som = som + 0.1`) geven op elke versie dezelfde uitkomsten; alleen opdracht 5a laat het verschil zien en zegt dat.
- De getallen op slide 4, 10 en 12 rekent JavaScript in dezelfde dubbele precisie door als Python; ze zijn naast Python gelegd en gelijk.
- Opdracht 4 gebruikt de bal van R1.3 (g = 9,8, 1 seconde, plaats en snelheid), zodat de leerlingen hun 4,41 uit R1.3 terugzien.
