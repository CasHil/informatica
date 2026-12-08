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

**Wat de vorige lessen opleveren.** Deze les is alleen voor vwo en hangt van twee lessen af.

- **O2.4 (Twee versies vergelijken).** De leerlingen kennen daaruit de schudtest op uitkomsten als gelukt of niet (nullen en enen in een pot), de toevalskans als het deel van de schudrondes waarin toeval een even groot verschil geeft, de grens van 5% en de zinnen "aangetoond" en "niet aangetoond". Ze kennen de fouten "niet aangetoond is gelijk", "de toevalskans is de kans dat B beter is" en "aangetoond is bewezen", en de rechter-vergelijking op slide 13 van O2.4. Ze hebben `schudtest.py` gedraaid (alleen getallen bovenin veranderd) en kennen `sum`, `pot[:GROEP]` en `random.shuffle` zonder `pot =` ervoor. De ophaalvraag van slide 2 is bijna dezelfde als vraag 3 van het exit-ticket van O2.4 (15 per versie, toevalskans 0,18). Is O2.4 niet gegeven, geef die les dan eerst; zonder de schudtest werkt deze les niet. De uitleg van de schudtest herhaal ik hier niet: nieuw zijn de maat die bij een effect past, een pot met cijfers in plaats van nullen en enen, en het besluit met een hoofdmaat en een tegenmaat. Opdracht 5 (twintig maten) lijkt op het vals alarm van opdracht 3 van O2.4; wie dat deed, ziet hier dezelfde gedachte met één maat meer.
- **UX1.6 (Ethiek van beïnvloeden).** Fitrun (verzonnen) is daar het voorbeeld van het manipulerende ontwerp: een proefweek die na 7 dagen vanzelf een abonnement wordt, opzeggen alleen in de winkel. Het herontwerp is een melding op dag 6 met de prijs en opzeggen in één tik. UX1.6 zei dat de maker daardoor waarschijnlijk minder abonnees krijgt en dat UX2.6 meet wat het ontwerp echt oplevert; deze les begint dus bij dat voorbeeld (slide 3, de brug bij de ophaalvraag). Was UX1.6 er niet, zeg dan bij slide 3 in één zin wat Fitrun is. UX1.2 leerde de drie soorten effect (denken, doen, voelen); daar hangt de keuze van de maat aan.

Van de andere UX2-lessen gebruik ik niets: UX2.5 is een hv-les die vwo in dezelfde periode volgt, maar deze les hangt er niet van af. Alle apps en getallen zijn verzonnen (Fitrun, Dommel, Kletsnet). Opdracht 6 vraagt alleen een app die de leerling kent.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. bij een effect (denken, doen of voelen) een passende maat **kiezen** (toepassen). Je laat het zien door de maat te noemen en op te schrijven wat die maat niet laat zien;
2. uit de schudtest op cijfers **concluderen** wat de toevalskans zegt (toepassen). Je laat het zien door de toevalskans af te lezen en in één zin "aangetoond" of "niet aangetoond" te schrijven;
3. met een hoofdmaat en een tegenmaat over een ontwerp **besluiten** (evalueren). Je laat het zien door dat besluit in drie zinnen te verantwoorden.

Waarom dit ertoe doet: wie een ontwerpkeuze verantwoordt (eindterm P2), moet kunnen zeggen waaraan hij ziet dat het werkt. Een snelle maat die toevallig goed uitpakt, laat je het verkeerde ontwerp kiezen.

De doelen komen op slide 6, na het Fitrun-voorbeeld. Op de slide staan werkwoord en criterium. Dat is een bewuste keuze: de leerlingen zien eerst dat de winnaar afhangt van wat je meet, en pas daarna zeg ik wat ze ermee gaan doen.

Vaste woorden in deze les: **maat** (een getal dat je meet om iets te weten over een effect), **snelle maat** (makkelijk te meten, ver van het doel), **hoofdmaat** (meet het echte doel), **tegenmaat** (mag niet slechter worden), **toevalskans**, **aangetoond** en **niet aangetoond** (zoals in O2.4). "P-waarde" en "significant" gebruik ik niet.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag uit O2.4, wisbordjes | Schrijft een letter, houdt het bordje omhoog |
| 0:03 | Ontdekken: de vraag | 3 | Zet Fitrun neer, vraagt wat je telt | Schrijft één maat op het bordje |
| 0:05 | Ontdekken: drie maten | 4 | Klikt drie maten, laat na elke klik stemmen | Stemt A of B, noteert in opdracht 1 |
| 0:11 | Ontdekken: de naam | 5 | Zegt de ontdekking in één zin | Zegt hem mee |
| 0:12 | Leerdoelen | 6 | Benoemt de doelen en het waarom | Luistert |
| 0:13 | Uitleg stap 1 en controle 1 | 7, 8 | Maat bij effect | Kiest een letter |
| 0:16 | Uitleg stap 2 en controle 2 | 9, 10 | De pot met cijfers | Kiest een letter |
| 0:18 | Voordoen | 11, 12 | Denkt hardop bij de code, leest de uitvoer | Kijkt, zegt de drie zinnen mee |
| 0:23 | Uitleg stap 3 en controle 3 | 13, 14 | Snelle maat, hoofdmaat, tegenmaat, besluit | Kiest een letter |
| 0:27 | Begeleide inoefening, controle 4 | 15 | Ik doe, wij doen, jij doet met Dommel | Werkblad opdracht 2, schrijft een zin |
| 0:34 | Zelfstandig werken | 16 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route, computer |
| 0:46 | Afsluiting | 17, 18 | Exit-ticket | Vult briefje in |

Samen: 3 + 2 + 6 + 1 + 1 + 1 + 2 + 1 + 1 + 5 + 3 + 1 + 7 + 12 + 4 = 50 minuten (tot 0:03, 0:05, 0:11, 0:12, 0:13, 0:14, 0:16, 0:17, 0:18, 0:23, 0:26, 0:27, 0:34, 0:46, 0:50).

Het langste stuk uitleg achter elkaar is het voordoen op slide 11 en 12: 5 minuten, waarin de klas de drie zinnen meezegt.

Loopt de les uit: laat de ophaalvraag (slide 2) mondeling lopen (bespaart 1 minuut) en laat het stemmen na klik 3 op slide 4 weg (bespaart 1 minuut); het zelfstandig werken wordt dan 10 minuten en opdracht 3c is huiswerk. Sla controle 1, 2, 3 en het exit-ticket nooit over: ze toetsen de doelen. Controle 4 mag korter als de uitvoer van opdracht 2 klaar is.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit O2.4: toevalskans 0,18 bij 15 gebruikers per versie, welke conclusie klopt? Iedereen schrijft een letter en houdt het bordje op mijn teken tegelijk omhoog.

- Goed antwoord: B (niet aangetoond dat B beter is).
- Wie A of D kiest, leest 0,18 als "zeker genoeg"; boven 5% is het niet aangetoond.
- Wie C kiest, noemt "niet aangetoond" gelijk: de bekende fout uit O2.4.
- Ophaalvraag uit een eerdere les, mondeling (D1.21): "Wat doet `random.shuffle(pot)` met de lijst `pot`?" De lijst zelf verandert; er komt geen nieuwe lijst terug. Dat heb ik straks nodig bij het voordoen. Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Wie zegt dat `pot` ongewijzigd blijft, of dat er een nieuwe lijst terugkomt, leest de code nog niet goed genoeg; dan trace ik een korte lijst van drie getallen op het bord voordat ik verder ga.
- Brug: "In UX1.6 maakten we Fitrun eerlijk. Het eerlijke ontwerp heeft misschien minder abonnees. Hoe weet je wat het ontwerp echt oplevert?"

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | De winnaar hangt af van wat je meet (zelf ontdekt) | Het woord maat, welke maat goed is |
| 1 | 7 | Bij elk effect (denken, doen, voelen) hoort een andere soort maat | Vragenlijsten schrijven, steekproefgrootte |
| 2 | 9 | De pot uit O2.4 kan ook cijfers bevatten: je vergelijkt sommen | Waarom het mag, ongelijke groepen |
| 3 | 13 | Hoofdmaat en tegenmaat: kies ze vooraf, en laat de snelle maat niet beslissen | Hoe je weegt wat zwaarder telt |

**Ontdekken (slide 3 tot en met 5, 9 minuten).**

1. Slide 3 (2 minuten): Fitrun, 200 gebruikers per versie. "Schrijf één ding dat je zou meten." Ik zet drie of vier op het bord.
2. Slide 4 (6 minuten). Klik 1: abonnee na dag 8: A 124, B 82. Stemmen: A of B? Klik 2: het cijfer na 30 dagen (10 gebruikers per versie): A 2,9, B 3,8. Stemmen. Klik 3: abonnee na dag 60: A 54, B 62. Stemmen. Ik schrijf de stemmen per klik op het bord. De klas ziet de winnaar wisselen.
3. Vraag: "Waarom is de winnaar steeds anders?" De klas zegt: elke maat laat iets anders zien. Bij klik 3 vragen ze zelf of het verschil groot genoeg is; ik zeg: "dat weten we sinds O2.4, straks".
4. Slide 5 (1 minuut): "Wat je meet, bepaalt wie wint."

Waarop de klas let bij slide 4: welke versie bij elke maat wint. Een leerling verklaart waarom de winnaar wisselt.

**Verbinding:** op slide 3 en 13 koppel ik Fitrun uit UX1.6 aan de schudtest uit O2.4: het eerlijke herontwerp heeft misschien minder abonnees, en de test zegt of dat verschil toeval kan zijn (vorige lessen naar deze les).

Ik zeg tot slide 5 niets over hoofdmaat of tegenmaat. Vragen die helpen: "Welke maat past bij 'blijven gebruikers?'", "Wat betekent dit getal eigenlijk?"

Cijfers die ik heb nagerekend (UX2.6, 7 december 2026): dag 8: A 124, B 82 van 200, toevalskans voor "A hoger" ongeveer 0,00002; dag 60: A 54, B 62, toevalskans voor "B hoger" 0,220; cijfers: A 29, B 38 (10 gebruikers), toevalskans 0,0109 (alle 184.756 indelingen). De gegevens zijn verzonnen.

## Voordoen (hardop denken)

**Slide 11 en 12, 5 minuten.** De code van de schudtest op cijfers, één klik per denkstap. Steeds dezelfde drie zinnen: "Wat is het echte verschil? Wat doet toeval? Hoe vaak is toeval zo groot?"

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "De eerste drie regels: import, en twee lijsten met cijfers. A en B zijn de cijfers van tien gebruikers." |
| 1 | "Wat is het echte verschil? De som van B min de som van A: 9. Dan zet ik alle cijfers in één pot en de teller op nul." |
| 2 | "Wat doet toeval? Duizend keer: eerst schudden. De lijst verandert zelf, dus geen `pot =` ervoor, zoals in O2.4." |
| 3 | "De eerste tien in de pot zijn nep-A, de rest nep-B. Is nep-B minstens 9 hoger? Dan telt de ronde mee. Het getal 10 is de groepsgrootte." |
| 4 | "Hoe vaak is toeval zo groot? Delen door duizend. Ik krijg ongeveer 0,011." |

Slide 12: de uitvoer ligt meestal tussen 0.004 en 0.018. "In ongeveer 1 van de 100 rondes geeft toeval zo'n verschil. Onder 5%: aangetoond dat B hoger scoort." Klik: "De test zegt dat het geen toeval is, niet dat het veel scheelt." Wat nieuw is ten opzichte van O2.4: de pot bevat cijfers, en ik vergelijk sommen omdat de groepen even groot zijn.

Ik loop de code regel voor regel na en zeg de waarden hardop (`echt` is 9, `vaker` begint op 0, `pot` heeft twintig cijfers). Haakt een leerling af, vaak bij `sum(pot[10:]) - sum(pot[:10])`, dan ga ik terug naar O2.4 slide 9 en doe ik één ronde met een kleine pot van zes cijfers op het bord.

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgt de actie uit de laatste kolom, met een extra voorbeeld van hetzelfde soort.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Fitrun wil weten of mensen zich eerlijk behandeld voelen. Welke maat? | C (cijfer 1 tot 5 op "ik voelde me eerlijk behandeld") | 1 | Slide 7 opnieuw; per maat: "welk effect meet dit?" |
| 2 | 10 | Wat doet de computer per ronde met de pot cijfers? | A (schudt, twee groepen, sommen vergelijken) | 2 | Slide 9 en O2.4 slide 9 naast elkaar |
| 3 | 14 | Hoofdmaat beter, tegenmaat slechter. Wat doe je? | B (niet zomaar invoeren, eerst wegen) | 3 | Slide 13 klik 1 en 3 opnieuw |
| 4 | 15 | Conclusie in één zin bij Dommel (31 tegen 35, toevalskans ongeveer 0,15) | niet aangetoond, het getal, geen "gelijk" | 2 | Reservevoorbeeld samen doen (zie hieronder) |

Na de ophaalvraag (B) zijn de goede letters C, A en B: opeenvolgende vragen hebben niet dezelfde letter.

**Begeleide inoefening (slide 15, 7 minuten), werkblad opdracht 2.** Dommel (verzonnen) test twee herinneringen met een cijfer 1 tot 5 voor "ik voel me uitgerust".

- Ik doe (klik 1): de sommen (31 en 35) en het verschil (4).
- Wij doen (klik 2): voorspellen of de toevalskans groter of kleiner dan 5% is, met een hand op het bordje; daarna draai ik `schudscores.py` op het scherm. De klas let op de uitvoer tegenover 0.05; een leerling verklaart waarom de uitvoer niet precies 0.15 hoeft te zijn. Uitvoer ongeveer 0.15 (0.13 tot 0.18).
- Jij doet (klik 3): de conclusie in één zin op het wisbordje. Controle 4. Reservevoorbeeld als het tegenvalt: A 3 3 3 4 3 2 3 4 3 3 (som 31), B 3 3 4 4 3 3 3 3 4 3 (som 33); toevalskans 0,337 (exact, alle 184.756 indelingen), dus niet aangetoond; het verschil is zelfs kleiner dan bij Dommel.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A, B of D: de leerling kiest een gedrag (doen) en leest daar een gevoel uit. Ik vraag: "Kun je uit een klik zien hoe iemand zich voelt?"
- Moment 2, antwoord B of D: de leerling blijft bij O2.4 (nullen en enen). Antwoord C: hij kiest de uitkomst vooraf.
- Moment 3, antwoord A of D: de snelle maat of de hoofdmaat beslist alleen. Antwoord C: hij denkt dat meer rondes de uitslag veranderen; het verkleint alleen de spreiding.
- Moment 4: let op drie dingen: aangetoond of niet, het getal, geen "gelijk". Veelgemaakt: "A en B zijn gelijk", "er is 15% kans dat B beter is", "bewezen". Lees twee zinnen voor zonder naam en laat de klas het verschil horen.

## Zelfstandig werken

**Slide 16, 12 minuten.** Begin pas als moment 2 en 4 goed gingen. Gingen ze niet goed, dan eerst een nieuw voorbeeld klassikaal en het zelfstandig werken inkorten tot 9 minuten. De computer is nodig. De bestanden `schudscores.py` en `schudtest.py` (O2.4) staan klaar in de digitale leeromgeving; overtypen kost ongeveer 4 minuten die er dan af gaan.

De instructie telt mee in de twaalf minuten en staat op slide 16. Ze zegt de zes punten:

- Wat: basis opdracht 3 en 4, verdieping opdracht 3 en 5.
- Hoe: alleen, met een computer. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: twaalf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 6.

| Opdracht | Soort | Inhoud | Basis | Verdieping | Minuten |
| --- | --- | --- | --- | --- | --- |
| 1 | demo | Fitrun, welke versie is beter? | al gedaan | al gedaan | 0 |
| 2 | demo | Dommel, de schudtest op cijfers | al gedaan | al gedaan | 0 |
| 3a | vastzetting | Fitrun, cijfers na 30 dagen draaien | in de les | in de les | 2 |
| 3b | vastzetting | Fitrun, dag 60 draaien | in de les | in de les | 2 |
| 3c | verdieping | Fitrun, dag 8, versies omdraaien | in de les | in de les | 1 |
| 4 | synthese | Het besluit in drie zinnen | in de les | huiswerk | 4 |
| 5 | verdieping | Twintig maten: vals alarm | huiswerk | in de les | 4 |
| 6 | synthese | Maten voor een app die jij kent | huiswerk | huiswerk | 4 |

Basis: lezen 1 minuut, opstarten 2, 3a 2, 3b 2, 3c 1, opdracht 4 4 = 12. Verdieping: lezen 1, opstarten 2, 3a 2, 3b 2, 3c 1, opdracht 5 4 = 12. Huiswerk basis: opdracht 5 en 6, ongeveer 9 minuten. Huiswerk verdieping: opdracht 4 en 6, ongeveer 8 minuten. De uitvoer van een leerling wijkt iets af (1000 rondes geven bij een kans van 0,011 uitvoeren van ongeveer 0.004 tot 0.018); een uitvoer binnen 0,03 van het antwoord is goed, en de conclusie moet hetzelfde zijn. De antwoorden staan in antwoorden.md. Let op opdracht 3c: wie de versies niet omdraait, krijgt ongeveer 1.0; dat is het punt van de vraag. Wie bij controle 2 of 4 onder de balk zat, werkt de eerste minuten met mij aan de makkelijkste opdracht, 3a. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij 3 vraag ik "Hoe controleer je dat je de versies de goede kant op hebt gezet?", bij 4 "Wat zegt deze maat niet?".

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Welk effect, en welke maat past bij "snappen mensen de prijs op het bestelscherm?" (doel 1; antwoord: denken; een vraag naar de prijs, geteld als goed of fout; de maat laat niet zien of iemand het fijn vindt)
2. De schudtest op de cijfers van twee versies geeft 0.31. Wat concludeer je? (doel 2; antwoord: niet aangetoond dat er een verschil is; niet "gelijk")
3. De hoofdmaat is aangetoond beter, de tegenmaat aangetoond slechter. Wat besluit je en waarom? (doel 3; antwoord: niet zomaar invoeren, eerst wegen wat de tegenmaat kost)
4. Wat snap je nog niet helemaal?

Na de les noteer ik per antwoord het percentage. Vraag 1: goed (denken, een goed-of-foutvraag) … %, fout (een gevoelscijfer of een klik) … %. Vraag 2: goed (niet aangetoond) … %, "gelijk" … %, "bewezen" … %. Vraag 3: goed (eerst wegen) … %, fout (invoeren of de tegenmaat weglaten) … %. Zegt een kwart of meer "gelijk" bij vraag 2, dan bespreek ik de rechter-vergelijking van O2.4 (slide 13) de eerstvolgende keer dat ik deze klas zie. Slide 18 sluit af: een goede maat kies je vóór je test, niet erna (opdracht 5). Ik beloof geen slot in een volgende les.

## Differentiatie havo/vwo

Deze les is alleen voor vwo. Havo slaat UX2.6 over: havo verantwoordt ontwerpkeuzes met de testuitslag van UX2.4 en UX2.5 (eindterm P2) en heeft O2.4 niet gehad, dus de schudtest is daar nieuw. Een havoleerling die de les wil volgen, doet eerst O2.4 en daarna de basisroute.

Binnen vwo zijn er twee routes:

- **Basisroute:** opdracht 3a, 3b, 3c en 4. De leerling draait de schudtest op drie maten en schrijft een besluit in drie zinnen. Dat is wat doel 2 en 3 vragen.
- **Verdiepingsroute:** opdracht 3a, 3b, 3c en 5: wat er gebeurt als je twintig maten meet en achteraf de mooiste kiest. Opdracht 4 is huiswerk.
- **Sneller klaar (beide):** opdracht 6, maten voor een app die je zelf gebruikt.
- **Meer steun nodig:** opdracht 3a met de uitvoer al ingevuld, en de drie zinnen van opdracht 4 als zinsstarter.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Maat | maat | Een getal dat je meet om iets te weten over een effect | Het cijfer voor "ik voelde me eerlijk behandeld" | Het effect zelf (eerlijk behandeld voelen) |
| Hoofdmaat | hoofdmaat | De maat die het echte doel meet | Abonnee na dag 60 | Abonnee na dag 8 |
| Tegenmaat | tegenmaat | De maat die niet slechter mag worden | Het cijfer na 30 dagen | De snelle maat |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De maat die het eerst klaar is, is de goede maat | "Dag 8, dus A wint" | Slide 4: eerst laten stemmen bij elke maat | Slide 4: dezelfde versies, drie winnaars | Hypothese |
| Een maat zegt hoe gebruikers zich voelen | Antwoord A, B of D bij moment 1 | Slide 7: bij elk effect hoort een eigen soort maat | "Kun je uit een klik zien hoe iemand zich voelt?" | Hypothese |
| Niet aangetoond is gelijk | "Dag 60: A en B zijn gelijk" | Bij slide 2 zeg ik de zinnen van O2.4 hardop | O2.4, de rechter-vergelijking | Hypothese |
| De toevalskans is de kans dat B beter is | "15% kans dat B beter is" | Ik lees de toevalskans voor als "toeval geeft zo'n verschil in … van de rondes" | O2.4, moment 3: "als er niets verschilt, hoe vaak ...?" | Hypothese |
| Meer rondes veranderen de uitslag | Antwoord C bij moment 3 | Ik zeg bij slide 12 dat een uitvoer iets afwijkt | Draai 100 en 10.000 rondes naast elkaar; de uitvoer wordt stabieler, niet anders | Hypothese |
| Achteraf de mooiste maat kiezen is slim | "We nemen de maat waar B wint" | Hoofdmaat en tegenmaat kies je vooraf (slide 13) | Opdracht 5: twintig maten geven bijna altijd een vals alarm | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- UX2.6` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), [antwoorden](antwoorden.md), het bestand `schudscores.py` (cijfers, dient doel 2) in deze map; `schudtest.py` voor ja/nee-uitkomsten staat in de map van O2.4. Zet beide op de digitale leeromgeving of print de code.
- Wisbordjes en stiften, briefjes voor het exit-ticket, computers voor het zelfstandig werken. Van de didactiekronde vervalt het overzicht van de unit: dit is niet de eerste les van het thema. Python 3.11 of nieuwer; er worden geen foutmeldingen getoond.
- Eigen onderdelen in `components/`: `Maten.vue` (twee versies van Fitrun, één maat per klik; dient de ontdekking en doel 1) en `Besluit.vue` (de drie maten met toevalskans en uitslag, daarna het besluit; dient doel 3). Beide hangen alleen van het kliknummer af. Slide 4 en 13 bedien je in het venster dat de klas ziet.
- Alle apps (Fitrun, Dommel, Kletsnet), gebruikers en getallen zijn verzonnen. De toevalskansen zijn exact uitgerekend (opdracht 2 en 3a met alle indelingen, dag 8 en dag 60 met de hypergeometrische verdeling) en gecontroleerd met een run van 100.000 rondes. De uitvoer van 1000 rondes ligt daar ongeveer 0,01 omheen.
- De kans op minstens één vals alarm bij 20 maten is 1 min 0,95 tot de macht 20, ongeveer 0,64 (zelf uitgerekend). Het gebruik van "hoofdmaat" en "tegenmaat" is mijn eigen leerlingtaal; in het vak heten ze vaak "primaire maat" en "guardrail metric" (bron: Kohavi, Tang en Xu, Trustworthy Online Controlled Experiments (Cambridge University Press, 2020), hfst. 21, https://cambridge.org/core/product/identifier/9781108653985%23CN-BP-21/type/BOOK_PART, geraadpleegd 2026-12-08). Gebruik de term van je eigen methode als die afwijkt.
- Over A/B-testen in het bedrijfsleven en het "tussentijds kijken" van een lopende test: ik laat dat buiten de les. Let op: ik heb hier geen bron bij kunnen opzoeken.
