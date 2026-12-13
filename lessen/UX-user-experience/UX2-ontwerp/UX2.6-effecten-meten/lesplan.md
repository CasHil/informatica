# Lesplan UX2.6: Effecten meten

| | |
| --- | --- |
| **Code** | UX2.6 |
| **Domein** | UX User experience (keuzethema), subdomein UX2 Ontwerp |
| **Eindtermen** | P1 (de relatie uitleggen tussen ontwerpkeuzes en de verwachte effecten op denken, doen en voelen), P2 (ontwerpbeslissingen verantwoorden) |
| **Niveau** | alleen vwo; havo slaat deze les over. In het zelfstandig werken is er een basisroute en een verdiepingsroute |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | UX2.5 Eindopdracht: een toepassing met verantwoording (hv-les; deze les hangt er niet van af) |
| **Volgende les** | geen: dit is de laatste les van het thema User experience |
| **Voorkennis** | de schudtest, de toevalskans en "aangetoond of niet aangetoond" (O2.4); `random.shuffle` verandert de lijst zelf (D1.21); de drie soorten effect denken, doen en voelen (UX1.2); het Fitrun-voorbeeld (UX1.6) |

**Voor de les.** Deze les is alleen voor vwo en rust op twee lessen. Uit O2.4 kent de klas de schudtest op nullen en enen, de toevalskans, de grens van 5% en de zinnen "aangetoond" en "niet aangetoond"; zonder O2.4 werkt deze les niet. Uit UX1.6 kent de klas Fitrun: een proefweek die stil een abonnement wordt, en het eerlijke herontwerp met een melding op dag 6. Was UX1.6 er niet, zeg dan bij slide 3 in één zin wat Fitrun is. Zet `schudscores.py` (bij deze les) en `schudtest.py` (van les O2.4) klaar in de digitale leeromgeving.

**Wat nieuw is.** Drie dingen: een maat die past bij het effect (denken, doen, voelen uit UX1.2), een pot met cijfers in plaats van nullen en enen, en een besluit met een hoofdmaat en een tegenmaat. De uitleg van de schudtest zelf herhaal je niet. Gebruik niet de woorden "p-waarde" en "significant".

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. bij een effect (denken, doen of voelen) een passende maat **kiezen** en zeggen wat die maat niet laat zien (toepassen). Je ziet het bij controle 1, opdracht 6 en exit-ticket vraag 1;
2. uit de schudtest op cijfers **concluderen** wat de toevalskans zegt, met "aangetoond" of "niet aangetoond" (toepassen). Je ziet het bij controle 2 en 4, opdracht 2 en 3 en exit-ticket vraag 2;
3. met een hoofdmaat en een tegenmaat over een ontwerp **besluiten** en dat in drie zinnen verantwoorden (evalueren). Je ziet het bij controle 3, opdracht 4 en exit-ticket vraag 3.

De doelen komen op slide 6, nadat de klas heeft gezien dat de winnaar afhangt van wat je meet.

Vaste woorden: **maat**, **snelle maat** (makkelijk te meten, ver van het doel), **hoofdmaat** (meet het echte doel), **tegenmaat** (mag niet slechter worden), **toevalskans**, **aangetoond** en **niet aangetoond**.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag uit O2.4 | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot en met 5 | Fitrun, drie maten, laat na elke maat stemmen | Opdracht 1, stemt A of B |
| 0:12 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:13 | Uitleg en controle 1 | 7 en 8 | Een maat bij elk effect | Kiest de maat |
| 0:16 | Uitleg en controle 2 | 9 en 10 | De pot met cijfers | Kiest wat de computer doet |
| 0:18 | Voordoen | 11 en 12 | De code hardop, de uitvoer lezen | Zegt de drie vragen mee |
| 0:23 | Uitleg en controle 3 | 13 en 14 | Snelle maat, hoofdmaat, tegenmaat, besluit | Kiest wat je doet |
| 0:27 | Begeleide inoefening, controle 4 | 15 | Dommel: voordoen, samen, zelf | Opdracht 2 |
| 0:34 | Zelfstandig werken | 16 | Loopt rond | Opdracht 3, dan 4 of 5 |
| 0:46 | Afsluiting | 17 en 18 | Exit-ticket, slotzin | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 11 en 12: 5 minuten, en de klas zegt de drie vragen mee.

> **Loopt de les uit?** Laat de vraag op slide 2 mondeling lopen en sla het stemmen na klik 3 op slide 4 over. Het zelfstandig werken wordt dan 10 minuten en opdracht 3c en 3d worden huiswerk. Sla controle 1, 2 en 3 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** "Toevalskans 0,18 bij 15 gebruikers per versie. Welke conclusie klopt?" Bordjes tegelijk omhoog.

- Goed: B (niet aangetoond dat B beter is).
- A of D: leest 0,18 als zeker genoeg.
- C: denkt dat niet aangetoond hetzelfde is als gelijk.

Stel met een naamstokje een tweede vraag, uit D1.21: "Wat doet `random.shuffle(pot)` met de lijst?" (de lijst zelf verandert; er komt geen nieuwe lijst terug). Weet de klas het niet, schud dan een lijst van drie getallen op het bord. Zeg als brug: "In UX1.6 maakten we Fitrun eerlijk. Dat ontwerp heeft misschien minder abonnees. Hoe weet je wat het echt oplevert?"

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot en met 5 | De winnaar hangt af van wat je meet | Welke maat goed is |
| 1 | 7 | Bij elk effect hoort een andere soort maat | Vragenlijsten schrijven, groepsgrootte |
| 2 | 9 | De pot kan ook cijfers bevatten: je vergelijkt sommen | Ongelijke groepen |
| 3 | 13 | Kies vooraf een hoofdmaat en een tegenmaat; de snelle maat beslist niet | Hoe je weegt wat zwaarder telt |

**Slides 3 tot en met 5, 9 minuten.** Zeg tot slide 5 niets over hoofdmaat of tegenmaat.

1. Slide 3 (2 minuten): "Fitrun heeft 200 gebruikers per versie. Schrijf één ding op dat je zou meten." Zet drie of vier antwoorden op het bord.
2. Slide 4 (6 minuten): klik per maat en laat na elke klik stemmen: A of B? Iedereen vult opdracht 1a in. Dag 8: A 124, B 82. Cijfer na 30 dagen: A 2,9, B 3,8. Dag 60: A 54, B 62.
3. Vraag: "Waarom wint niet steeds dezelfde versie?" (opdracht 1b). Vraagt iemand of het verschil op dag 60 groot genoeg is, zeg dan: "Dat zoeken we straks uit, met de schudtest."
4. Slide 5 (1 minuut): "Wat je meet, bepaalt wie wint."

**Verbinding:** op slide 3 en 13 hangt Fitrun uit UX1.6 samen met de schudtest uit O2.4: het eerlijke ontwerp heeft misschien minder abonnees, en de test zegt of dat verschil toeval kan zijn.

## Voordoen (hardop denken)

**Slides 11 en 12, 5 minuten.** De code van `schudscores.py`, één klik per stap. Loop de code regel voor regel na en zeg de waarden hardop. Herhaal steeds drie vragen: "Wat is het echte verschil? Wat doet toeval? Hoe vaak is toeval zo groot?"

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Bovenaan twee lijsten met cijfers: A en B, elk van tien gebruikers." |
| 1 | "Wat is het echte verschil? De som van B min de som van A: 9. Alle cijfers gaan in één pot, de teller op nul." |
| 2 | "Wat doet toeval? Duizend keer schudden. De lijst verandert zelf, dus er staat geen `pot =` voor." |
| 3 | "De eerste tien zijn nep-A, de rest nep-B. Is nep-B minstens 9 hoger? Dan telt de ronde mee." |
| 4 | "Hoe vaak is toeval zo groot? Delen door duizend: ongeveer 0,011." |

Slide 12: de uitvoer ligt meestal tussen 0,004 en 0,018. Zeg: "In ongeveer 1 van de 100 rondes geeft toeval zo'n verschil. Dat is onder 5%: aangetoond dat B hoger scoort. De test zegt dat het geen toeval is, niet dat het veel scheelt." Haakt een leerling af bij `sum(pot[10:]) - sum(pot[:10])`, doe dan één ronde met een pot van zes cijfers op het bord.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Voelen mensen zich eerlijk behandeld? Welke maat? | C (cijfer 1 tot 5 op "eerlijk behandeld") | 1 | Slide 7 opnieuw: "Welk effect meet dit?" |
| 2 | 10 | Wat doet de computer per ronde met de pot? | A (schudden, twee groepen, sommen vergelijken) | 2 | Zet slide 9 naast slide 9 van O2.4 |
| 3 | 14 | Hoofdmaat beter, tegenmaat slechter. Wat doe je? | B (eerst wegen) | 3 | Slide 13, klik 1 en 3, opnieuw |
| 3b | 14 | Abonnee na dag 8: is dat de hoofdmaat van Fitrun? (ja of nee) | Nee (dat is de snelle maat) | 3 | Slide 13, klik 1 en 2: welke maat meet het echte doel? |
| 3c | 14 | Het cijfer na 30 dagen: is dat de tegenmaat? (ja of nee) | Ja | 3 | Slide 13, klik 3: wat mag niet slechter worden? |
| 4 | 15 | Conclusie bij Dommel in één zin | Niet aangetoond, met het getal | 2 | Het reservevoorbeeld hieronder |

Wat een fout antwoord betekent:

- Moment 1, A, B of D: leest een gevoel uit gedrag. Vraag: "Kun je uit een klik zien hoe iemand zich voelt?"
- Moment 2, B of D: blijft bij nullen en enen. C: kiest de uitkomst vooraf.
- Moment 3, A of D: laat één maat alleen beslissen. C: denkt dat meer rondes de uitslag veranderen.
- Moment 3b, ja: de leerling kiest de maat die het eerst klaar is. 3c, nee: de leerling haalt tegenmaat en snelle maat door elkaar.
- Moment 4, "gelijk", "15% kans dat B beter is" of "bewezen". Lees twee zinnen zonder naam voor en laat de klas het verschil horen.

**Slide 15, 7 minuten: werkblad opdracht 2.**

1. Klik 1, doe het voor: de sommen 31 en 35, het verschil 4.
2. Klik 2, samen: laat voorspellen of de toevalskans boven of onder 5% ligt. Draai `schudscores.py` op het scherm; de uitvoer is ongeveer 0,15 (tussen 0,13 en 0,18).
3. Klik 3, zelf: iedereen schrijft de conclusie in één zin op het wisbordje (controle 4).

Reservevoorbeeld als het tegenvalt: A 3 3 3 4 3 2 3 4 3 3 (som 31), B 3 3 4 4 3 3 3 3 4 3 (som 33). De toevalskans is 0,337, dus niet aangetoond.

## Zelfstandig werken

**Slide 16, 12 minuten: opdracht 3, dan 4 of 5.** Begin pas als moment 2 en 4 goed gingen; doe anders eerst een nieuw voorbeeld klassikaal en maak het 9 minuten. Elke leerling heeft een computer. Zeg welke route iedereen volgt, en zeg: "Werk alleen. De eerste twee minuten zonder hulp. Vast? Eerst je buur, dan ik." Begin bij wie moment 2 of 4 fout had, met opdracht 3a. Vraag tijdens het rondlopen: "Hoe controleer je dat je de versies de goede kant op hebt gezet?" en "Wat zegt deze maat niet?"

| Opdracht | Inhoud | Basisroute | Verdiepingsroute | Tijd |
| --- | --- | --- | --- | --- |
| 3a tot en met d | De drie maten van Fitrun testen | in de les | in de les | 5 minuten, plus 3 voor lezen en opstarten |
| 4 | Het besluit in drie zinnen | in de les | thuis | 4 minuten |
| 5 | Twintig maten: vals alarm | thuis | in de les | 4 minuten |
| 6 | Maten voor een eigen app | thuis | thuis | 4 minuten |

Een uitvoer binnen 0,03 van het antwoord is goed, als de conclusie hetzelfde is. Wie bij opdracht 3c de versies niet omdraait, krijgt ongeveer 1,0; daar gaat opdracht 3d over.

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Briefje met naam, inleveren bij de deur:

1. Welk effect, en welke maat past bij "snappen mensen de prijs op het bestelscherm?" (doel 1; denken, een vraag naar de prijs, goed of fout)
2. De schudtest op de cijfers van twee versies geeft 0,31. Wat concludeer je? (doel 2; niet aangetoond, niet "gelijk")
3. De hoofdmaat is aangetoond beter, de tegenmaat aangetoond slechter. Wat besluit je? (doel 3; niet zomaar invoeren, eerst wegen)
4. Wat snap je nog niet helemaal?

Na de les: vraag 1 goed … %, vraag 2 goed … %, "gelijk" … %, vraag 3 goed … %. Zegt een kwart of meer "gelijk" bij vraag 2, bespreek dan de volgende keer de vergelijking met de rechter van O2.4 (slide 13).

**Slide 18.** Zeg: "Een goede maat kies je vóór je test, niet erna."

## Differentiatie havo/vwo

Deze les is alleen voor vwo; havo verantwoordt ontwerpkeuzes met de test van UX2.4 en UX2.5. Een havoleerling die mee wil doen, doet eerst O2.4.

- **Basisroute:** opdracht 3 en 4 in de les. Dat is wat doel 2 en 3 vragen.
- **Verdiepingsroute:** opdracht 3 en 5 in de les, opdracht 4 thuis.
- **Sneller klaar:** opdracht 6.
- **Meer steun nodig:** geef bij opdracht 3a de uitvoer al, en gebruik de drie zinsbeginnen van opdracht 4.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Maat | maat | Een getal dat je meet om iets over een effect te weten | Het cijfer voor "ik voelde me eerlijk behandeld" | Het effect zelf |
| Hoofdmaat | hoofdmaat | De maat die het echte doel meet | Abonnee na dag 60 | Abonnee na dag 8 |
| Tegenmaat | tegenmaat | De maat die niet slechter mag worden | Het cijfer na 30 dagen | De snelle maat |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De maat die het eerst klaar is, is de goede | "Dag 8, dus A wint" | Slide 4: stemmen bij elke maat | Dezelfde versies, drie winnaars | Hypothese |
| Uit gedrag lees je hoe iemand zich voelt | Moment 1, A, B of D | Slide 7: elk effect zijn eigen maat | "Kun je uit een klik zien hoe iemand zich voelt?" | Hypothese |
| Niet aangetoond is gelijk | "Op dag 60 zijn A en B gelijk" | Zeg bij slide 2 de zinnen van O2.4 | De vergelijking met de rechter uit O2.4 | Hypothese |
| De toevalskans is de kans dat B beter is | "15% kans dat B beter is" | Lees voor: "toeval geeft zo'n verschil in … van de rondes" | "Als er niets verschilt, hoe vaak …?" | Hypothese |
| Meer rondes veranderen de uitslag | Moment 3, C | Zeg bij slide 12 dat de uitvoer iets afwijkt | Draai 100 en 10.000 rondes: stabieler, niet anders | Hypothese |
| Achteraf de mooiste maat kiezen is slim | "We nemen de maat waar B wint" | Slide 13: vooraf kiezen | Opdracht 5: twintig maten geven bijna altijd een vals alarm | Hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- `schudscores.py` (bij deze les) en `schudtest.py` (van les O2.4) in de digitale leeromgeving; overtypen kost ongeveer 4 minuten. Python 3.11 of nieuwer.
- Een computer per leerling vanaf 0:34, wisbordjes en stiften, briefjes voor het exit-ticket.
- Slide 4 en 13 zijn animaties: elke klik is één stap. Bedien ze in het venster dat de klas ziet.
- **Getallen:** de toevalskansen zijn exact uitgerekend (opdracht 2: 0,154 en 3a: 0,0109 met alle 184.756 indelingen; dag 60: 0,220 en dag 8: 0,00002 met de hypergeometrische verdeling) en gecontroleerd met 100.000 rondes. Een run van 1000 rondes wijkt ongeveer 0,01 af. De kans op minstens één vals alarm bij 20 maten is 1 min 0,95 tot de macht 20, ongeveer 0,64.
- **Bronnen:** "hoofdmaat" en "tegenmaat" zijn leerlingtaal; in het vak heten ze vaak "primaire maat" en "guardrail metric" (bron: Kohavi, Tang en Xu, Trustworthy Online Controlled Experiments (Cambridge University Press, 2020), hfst. 21, https://cambridge.org/core/product/identifier/9781108653985%23CN-BP-21/type/BOOK_PART, geraadpleegd 2026-12-08). Tussentijds kijken bij een lopende test blijft buiten de les.
