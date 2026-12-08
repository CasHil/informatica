# Lesplan O3.1: Schetsen en prototypes

| | |
| --- | --- |
| **Code** | O3.1 |
| **Domein** | O Usability (keuzethema), subdomein O3 Ontwerp |
| **Eindtermen** | O3 (elementen van een interface ontwerpen: schetsen en prototypes maken), O2 (een prototype met een gebruiker uitproberen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | O2.3 Van resultaten naar verbeterpunten |
| **Volgende les** | O3.2 Practicum: ontwerpen, testen, verbeteren |
| **Voorkennis** | een verbeterpunt in drie delen: probleem met bewijs, verandering, controle (O2.3); een test met hardop denken en zwijgen (O2.1, P.10); een melding in gewone taal als regel 9 (F1.2); voor opdracht 4 de modellen van O1.1 tot en met O1.4 (opvallen, groeperen, werkgeheugen, herkennen, aandacht, Fitts, Hick, kleur en contrast) |

Aanname: O2.3 is gegeven; de verzonnen app Leenbox, de klok bij Verlengen (probleem B) en afzeggen zonder vraag (probleem E) komen uit die les. Het zwijgen en hardop laten denken komt uit P.10 (O2.1 breidt de voorbereiding uit); O2.2 (meetregels, telblad) heb ik niet nodig. O1.1 tot en met O1.4 zijn gegeven; de modellenkaart achterop het werkblad volgt die lessen: opvallen en groeperen met nabijheid en gelijkheid (O1.1), werkgeheugen, herkennen en aandacht (O1.2), Fitts met afstand : breedte en de rand, en Hick met een vast stukje erbij (O1.3), en kleur niet alleen plus contrast 4,5 : 1 (O1.4). O1.5 (mentaal model, alleen vwo, komt later in het thema) gebruik ik niet. Opdracht 4 (een ontwerpkeuze met een model) is het enige onderdeel dat O1 gebruikt en is de aanloop naar de onderbouwing in O3.3. De leerlingen hebben geen computer nodig: het prototype is van papier. HTML- en Python-prototypes (het sjabloon staat in O3.2) komen alleen als voorbeeld langs op de trap van slide 11.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. bij een taak een papieren prototype **maken** (toepassen): een scherm per stap, met de plek waar de tester tikt en het scherm waar die tik naartoe leidt. Je laat het zien door bij Reserveren de schermen te tekenen, elk met de tik en de pijl (opdracht 2);
2. bij een vraag die je wilt onderzoeken het goedkoopste soort prototype **kiezen** (toepassen): schets, papier, klikbaar of echt gebouwd. Je laat het zien door bij elke vraag het prototype en een reden op te schrijven (controle 2, exit-ticket 2);
3. in een prototype de ontbrekende toestand **aanwijzen** (toepassen), met de toestanden normaal, bezig, gelukt en mislukt. Je laat het zien door op het wisbordje te schrijven welke toestand mist (controle 3, exit-ticket 3).

Waarom dit ertoe doet: bouwen is duur, en een fout in een ontwerp ontdek je met een prototype in een kwartier in plaats van in een week. Eindterm O3 vraagt elementen van een interface te ontwerpen; wie een ontwerp niet uitprobeert, ontwerpt voor zichzelf.

De doelen komen op slide 8, na de ontdekking. Dat is een bewuste keuze: de leerlingen merken eerst zelf dat een schets niet laat zien wat er na een tik gebeurt, voordat ik het idee van een prototype een naam geef. De slide toont per doel het werkwoord en het criterium.

Vaste woorden in deze les: **schets** (een tekening van één scherm), **prototype** (schermen waarmee een tester iets kan doen), **scherm**, **tik** (wat de tester doet; in een app tik je, op een website klik je), **toestand** (een uitkomst van één scherm: normaal, bezig, gelukt, mislukt), **papieren prototype** (je speelt de computer, in het vak paper prototyping) en **lo-fi** en **hi-fi** (alleen op de trap genoemd, de woorden laag en hoog kunnen vervallen). Niet in deze les: kleuren en lettertypen kiezen, een echte app bouwen, statistiek.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2, 3 | Ophaalvraag over de drie delen van een verbeterpunt, wisbordjes, daarna de overzichtsslide | Schrijft een letter, steekt op |
| 0:03 | Ontdekken: schets | 4 | Geeft de opdracht, loopt rond | Tekent één scherm (werkblad 1a) |
| 0:07 | Ontdekken: ruilen | 5 | Zwijgt ook zelf, loopt rond | Buur tikt en spreekt, jij schrijft (1b) |
| 0:09 | Ontdekken: het scherm erna | 6 | Laat de volgende stap tekenen | Tekent het volgende scherm, tweede ronde (1c) |
| 0:12 | Ontdekken: de naam | 7 | Vingerstem, vraagt wat ze nu zagen | Telt de problemen, zegt wat opviel |
| 0:13 | Leerdoelen | 8 | Benoemt de drie doelen en het waarom | Luistert |
| 0:14 | Uitleg stap 1 en voordoen | 9 | Het pad van schermen, hardop denkend | Voorspelt, kijkt |
| 0:17 | Controle van begrip 1 | 10 | Wisbordvraag: prototype tegenover schets | Schrijft, steekt op |
| 0:18 | Uitleg stap 2 | 11 | De trap van prototypes | Voorspelt de vraag per trede |
| 0:21 | Controle van begrip 2 | 12 | Wisbordvraag: tijd meten | Schrijft, steekt op |
| 0:22 | Uitleg stap 3 | 13 | Toestanden van een scherm | Schrijft twee toestanden, kijkt |
| 0:25 | Controle van begrip 3 | 14 | Wisbordvraag: welke toestand mist | Schrijft, steekt op |
| 0:26 | Voordoen | 15 | Speelt computer met een leerling als tester | Kijkt, zegt de regels mee |
| 0:29 | Controle van begrip 4 | 16 | Wisbordvraag: tik zonder scherm | Schrijft, steekt op |
| 0:30 | Begeleide inoefening, controle 5 | 17 | Scherm 1 voor, scherm 2 en 3 samen, scherm 4 alleen | Tekent de schermen van Reserveren (werkblad 2) |
| 0:36 | Zelfstandig werken | 18 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 19 | Exit-ticket, vooruitblik | Vult briefje in |

Samen: 3 + 4 + 2 + 3 + 1 + 1 + 3 + 1 + 3 + 1 + 3 + 1 + 3 + 1 + 6 + 10 + 4 = 50 minuten (voorkennis 3, ontdekken 10, doelen 1, stap 1 met controle 4, stap 2 met controle 4, stap 3 met controle 4, voordoen met controle 4, begeleide inoefening 6, zelfstandig werken 10, afsluiting 4).

Het langste stuk uitleg achter elkaar is drie minuten (slide 9, 11, 13 en 15), steeds gevolgd door een wisbordvraag of een opdracht.

Loopt de les uit: slide 7 vervalt (de vingerstem kan op slide 6 blijven staan), en het zelfstandig werken wordt 7 minuten met alleen opdracht 3a en 3c; 3b en alle andere opdrachten worden huiswerk. Sla controle 3 en 4 en het exit-ticket niet over: ze toetsen doel 3 en 1.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit O2.3: wat zijn de drie delen van een verbeterpunt? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: C (probleem met bewijs, verandering, controle).
- Wie A of B kiest, heeft de drie delen niet onthouden: kijk op het werkblad van O2.3.
- Wie D kiest, haalt het door elkaar met de bouwcyclus (idee, code, test uit D1.9).
- Vervolgvraag, mondeling: "Wat was het verbeterpunt voor de klok bij Verlengen?" (de klok kreeg het woord Verleng erbij; de controle was 5 van 5 binnen 20 seconden).
- Tweede vraag, mondeling, uit O1.3 (een eerdere unit): "Je maakt een knop twee keer zo breed. Raak je hem sneller of langzamer, en welke wet hoort daarbij?" Sneller, de wet van Fitts. Wie dat niet weet, kent de modellenkaart nog niet; dan wijs ik die aan het begin van opdracht 4 aan.
- Brug: "Een verbeterpunt zegt wat er moet veranderen. Vandaag: hoe laat je zien hoe het eruitziet, voordat je het bouwt?"

Daarna de overzichtsslide (slide 3, een halve minuut): wat de unit oplevert. Les 1 (vandaag) laat zien hoe je een ontwerp op papier uitprobeert, les 2 is een practicum waarin elk tweetal ontwerpt, test en verbetert, en les 3 is de eindopdracht waarin je uitlegt waarom je keuzes werken.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 4, 5, 6, 7 | Pas als je buur kan tikken, zie je wat er gebeurt (zelf ontdekt) | Nog geen naam, geen trap |
| 1 | 9 | Een prototype is een pad van schermen met pijlen: elke tik leidt ergens heen | Toestanden en soorten prototypes |
| 2 | 11 | Er zijn vier soorten; je kiest de laagste trede die je vraag beantwoordt | Hoe je een klikbaar prototype maakt (O3.2 geeft het sjabloon) |
| 3 | 13 | Een scherm heeft toestanden: normaal, bezig, gelukt, mislukt | De tien vuistregels herhalen (F1.2) |

**Ontdekken (slide 4 tot en met 7, 10 minuten: 4 + 2 + 3 + 1).**

1. Schets (slide 4, 4 minuten). Opdracht: "Je app Leenbox heeft de klok vervangen door een knop waarmee je je lening verlengt. Teken het scherm waarop je verlengt." Individueel, drie minuten, geen overleg, werkblad opdracht 1a. Wie klaar is, tekent het nog een keer anders. Ik geef geen voorbeeld van een schets.
2. Ruilen (slide 5, 2 minuten). Tweetallen wisselen. De buur doet de taak met een vinger op het papier en zegt hardop wat hij verwacht. De ontwerper zwijgt en schrijft op (1b). Als de buur vraagt "wat gebeurt er nu?", is het antwoord niets.
3. Het scherm erna (slide 6, 3 minuten). Elke ontwerper tekent het scherm dat verschijnt na de tik. De buur komt terug en tikt opnieuw; de ontwerper legt het nieuwe vel erbij. Weer zwijgen en opschrijven (1c). Voorspelling vooraf: "Hoeveel problemen vindt je buur nu, meer of minder?"
4. De naam (slide 7, 1 minuut). Vingerstem: wie vond in ronde 3 meer problemen dan in ronde 2? Ik schrijf drie woorden op het bord: "volgend scherm", "toestand", "niet wat de ontwerper dacht".

Vragen die helpen zonder te verklappen: "Wat dacht je buur dat er zou gebeuren?", "Waar zag je dat aan?", "Wat tekende je pas toen hij erom vroeg?"

**Verbinding:** op slide 13 zeg ik dat de toestand Mislukt hoort bij regel 9 van F1.2 (help bij fouten, in gewone taal) en dat de toestand Bezig het dubbel tikken van Sam en Yara bij Reserveren in O2.3 (de vorige les) voorkomt. Zo hangen de vorige les, het eerdere thema en dit prototype aan elkaar.

**Voorspellen, waarnemen, verklaren.** Bij het pad (slide 9), de trap (slide 11) en de toestanden (slide 13) voorspelt de klas eerst, zoals hieronder staat. Ik zeg waar ze op moet letten: bij het pad op de pijl bij elke knop, bij de trap op de vraag onder elke trede, bij de toestanden op wat er op elk scherm verandert. Daarna verklaart een leerling, die ik met een naamstokje kies, waarom het tweede scherm, de laagste trede of het scherm Mislukt nodig is. Bij computer spelen (slide 15) let de klas op wat ik zeg (niets) en wat ik opschrijf, en verklaart een leerling waarom ik niet help.
## Voordoen (hardop denken)

**Slide 9, 3 minuten, het pad.** Drie klikken (klik 0 is scherm 1, klik 3 de laatste regel).

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Dit is scherm 1, mijn schets. De gele rand laat zien waar de tester tikt: Verleng. Ik weet wat ik wil. Mijn tester weet het niet." |
| 1 | "Ik tik op Verleng. Er moet iets gebeuren: een tweede scherm waar je de nieuwe datum ziet en bevestigt. Ik teken de pijl en het scherm. Zonder dit scherm weet mijn tester niet wat Verleng doet." |
| 2 | "Bevestig leidt naar scherm 3: Gelukt. Nu heb ik een pad voor één taak." |
| 3 | "Elke knop heeft een pijl, ook Annuleer. Teken ik een knop en weet ik niet waar hij heen gaat, dan ontbreekt er een scherm." |

**Slide 11, 3 minuten, de trap.** Eerst voorspellen per trede: "Welke vraag past hierbij?" Dan klikken, vier keer. Ik zeg bij de derde trede: "Op papier schuif ik de schermen zelf en ben ik trager dan een computer. Seconden meten op papier klopt dus niet; tikken tellen wel." En bij de vierde: "Pas dan weet ik hoe het met echte gegevens gaat. Maar een fout ontdek je hier het duurst." Hardop: "Ik kies de laagste trede die mijn vraag kan beantwoorden."

**Slide 13, 3 minuten, de toestanden.** Voorspelling: "Wat kan er bij Verleng nog meer gebeuren behalve dat het lukt? Schrijf er twee op." Vier klikken (klik 0 is Normaal).

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Normaal: de lijst met leningen." |
| 1 | "Bezig: de app denkt na. Zonder dit scherm tikt de gebruiker twee keer, zoals Sam en Yara bij Reserveren in O2.3." |
| 2 | "Gelukt: het scherm dat zegt wat er is veranderd." |
| 3 | "Mislukt: iemand anders heeft de oplader gereserveerd. Dit scherm vergeten de meeste ontwerpers, en je buur liep er in ronde 3 tegenaan." |

**Slide 15, 3 minuten, computer spelen.** Ik doe het met een leerling als tester en de drie kaartjes van slide 9 plus een vierde met "Verlengen kan niet". Drie klikken voor de drie regels. Hardop:

- "De tester zegt: ik tik op Verleng. Ik zeg niets en leg scherm 2 neer."
- "Nu tikt hij naast de knop op de regel zelf. Daar is geen scherm voor. Ik zeg niets, er gebeurt niets. Ik schrijf op: verwachtte dat de hele regel een knop is."
- "Hij zegt: en wat doet Bevestig? Ik antwoord niet. Ik schrijf op: onduidelijk wat Bevestig doet. Dat is een waarneming voor mijn verbeterlijst."
- "Daarna tikt hij op Bevestig en ik leg scherm 3 neer. Nu pak ik het vierde kaartje: wat als de oplader net weg is?"

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 10 | Wat kan een prototype wat een schets niet kan? | B (laten zien wat er na een tik gebeurt) | 1 | Slide 9 klik 1 nog een keer: "Wat weet je tester nu, wat hij eerst niet wist?" |
| 2 | 12 | Je wilt de tijd van een taak meten. Welk prototype? | D (klikbaar op een scherm) | 2 | Slide 11, trede 3 en de vraag die erbij staat |
| 3 | 14 | Reserveer, Bevestig, Gelukt: wat mist? | A (de toestand Mislukt) | 3 | Slide 13 klik 3: "Wat als iemand anders net sneller was?" |
| 4 | 16 | De tester tikt op iets zonder scherm. Wat doe je? | C (niets laten gebeuren, opschrijven) | 1 | De drie regels van slide 15 herhalen met een voorbeeld |
| 5 | 17 | Hoeveel schermen heeft je prototype minstens? (schrijven en laten zien, zonder slide) | 4 | 1 en 3 | Scherm 4 samen tekenen, dan pas zelfstandig |

**Begeleide inoefening (slide 17, 6 minuten), werkblad opdracht 2.** Taak: een oplader voor morgen reserveren. Het werkblad heeft vier kaders.

- Ik doe (1 minuut): scherm 1 op het bord, met de gele rand om Reserveer en de pijl.
- Wij doen (2 minuten): scherm 2 (Bevestig) en scherm 3 (Gelukt) samen. Per scherm: "Wat staat erop? Waar tik je?"
- Jij doet (2 minuten): scherm 4 alleen. Welke toestand mist?
- Controle 5 (1 minuut): schrijven en laten zien.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A (mooier): de leerling ziet het prototype als nettere schets. Een prototype mag lelijk zijn en toch werken.
- Moment 1, antwoord C (echte gegevens): de leerling wil al bouwen. Echte gegevens komen op de hoogste trede.
- Moment 1, antwoord D (zonder papier): de leerling denkt dat een prototype een app is. Papier is een prima prototype.
- Moment 2, antwoord B (papier): papier is goed voor vragen over plek en betekenis, niet voor seconden. Antwoord C (echt gebouwd): te vroeg en te duur. Antwoord A (schets): geen pad van schermen.
- Moment 3, antwoord B (nog een scherm Gelukt): meer van hetzelfde. Antwoord C (het beginscherm): het beginscherm staat er al. Antwoord D: iets wat niet bij de taak hoort.
- Moment 4, antwoord A (zeggen dat de knop niet werkt): de leerling legt uit en bederft de test. Antwoord B (helpen): dan merk je nooit dat de knop niet te vinden is. Antwoord D (snel een scherm tekenen): je verandert het prototype tijdens de test, dus de volgende tester ziet iets anders.
- Moment 5, antwoord 3: de toestand Mislukt vergeten. Antwoord 2: alleen begin en eind geteld. Antwoord 5 of meer: goed als de leerling een extra toestand noemt, zoals Bezig.

## Zelfstandig werken

**Slide 18, 10 minuten.** Begin pas als moment 5 goed ging. Ging het niet goed, dan eerst scherm 4 samen en de tijd inkorten tot 7 minuten. Papier en stiften, geen computer.

De instructie telt mee in de tien minuten en staat ook op de slide:

- Wat: havo opdracht 3a, 3b en 3c; vwo opdracht 3a, 3b, 3c en 4.
- Hoe: alleen, behalve de test van 3c met je buur. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: tien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 6.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 1 | synthese | Teken, ruil, tik | al gedaan (ontdekfase) | al gedaan | 0 |
| 2 | vastzetting | Reserveren | al gedaan (begeleid) | al gedaan | 0 |
| 3a | synthese | Prototype van "Zeg een reservering af": minstens vier schermen | in de les | in de les | 5 (havo), 4 (vwo) |
| 3b | vastzetting | De tabel van je prototype: alleen Tik op en Gaat naar, de rest thuis | in de les, bij 3a | in de les, bij 3a | 0 (in de tijd van 3a), thuis af |
| 3c | verdieping | Test met je buur (computer spelen) en notities | in de les | in de les | 3 |
| 4 | verdieping | Twee ontwerpkeuzes met een model van de modellenkaart (O1) | huiswerk | in de les | 3 (vwo), 8 (havo, thuis) |
| 5 | vastzetting | Kies het prototype bij vier vragen | huiswerk | huiswerk | 6 |
| 6 | verdieping | Toestanden van een zoekveld | extra | huiswerk | 8 |

Havo: 5 + 3 + 2 minuten overgang = 10. Vwo: 4 + 3 + 3 = 10. Huiswerk havo: opdracht 4 en 5, ongeveer 14 minuten. Huiswerk vwo: opdracht 5 en 6, ongeveer 14 minuten.

Ik loop eerst langs de leerlingen die bij controle 3 of 4 twijfelden. Wie bij controle 5 onder de balk zat, werkt de eerste minuten met mij aan scherm 4 en gaat daarna zelfstandig verder met 3a. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij 3a vraag ik "Wat is je volgende stap?" en bij 3c en 4 "Hoe controleer je dat?". Opdracht 3b (de tabel) is geen extra werk: de leerling schrijft bij elk scherm op wat hij toch al tekent; wie de kolommen Scherm en Titel niet afkrijgt, vult ze thuis in.

## Afsluiting (exit-ticket)

**Slide 19, 4 minuten.** Briefje met naam, inleveren bij de deur:

1. Wat kan alleen een prototype? (doel 1; antwoord: ermee tikken, zien wat er na een tik gebeurt)
2. Je wilt weten of testers de knop Verleng vinden. Welk prototype past, en waarom? (doel 2; antwoord: papier, het is een vraag over plek en betekenis)
3. Tosti bestellen: kies, betaal, klaar. Wat ontbreekt? (doel 3; antwoord: de toestand mislukt)
4. Wat snap je nog niet?

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … %. Vraag 2: goed … %, fout … %. Vraag 3: goed (mislukt) … %, fout … %. Noemen meer dan een kwart geen mislukte toestand bij vraag 3, dan loop ik aan het begin van O3.2 de vier toestanden nog eens langs met het voorbeeld Tosti bestellen, voordat de tweetallen hun eigen ontwerp maken. Vooruitblik, laatste minuut: "Volgende les werken jullie in tweetallen aan een eigen ontwerp: schetsen, prototype, een test door een ander tweetal, verbeteren. Wat jullie daar maken, gebruik je in de eindopdracht." (Staat in O3.2 en O3.3.)

## Differentiatie havo/vwo

- **Havo:** een papieren prototype met minstens vier schermen en een tabel van schermen en tikken, en één test met de buur (opdracht 3). De modellenkaart komt thuis aan bod (opdracht 4).
- **Vwo:** hetzelfde in iets minder tijd, plus opdracht 4 in de les: bij twee ontwerpkeuzes het model van de modellenkaart (O1) noemen en wat je ervan verwacht. Dat is de aanloop naar de onderbouwing van O3.3.
- **Sneller klaar (beide):** opdracht 6, de toestanden van een zoekveld.
- **Meer steun nodig:** opdracht 3 met scherm 1 al getekend en de tabel met scherm 1 ingevuld (zie antwoorden), en de vraag per scherm "Waar tikt de tester? Waar gaat hij heen?".

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Prototype | prototype | Schermen met pijlen waarmee een tester iets kan doen | Drie getekende schermen: kies, bevestig, gelukt | Een schets van één scherm |
| Toestand | toestand | Een uitkomst van één scherm: normaal, bezig, gelukt of mislukt | Het scherm "Deze oplader is net gereserveerd" | Een knop of een kleur |
| Papieren prototype | papieren prototype | Een prototype op papier waarbij jij de computer speelt | Kaartjes die ik neerleg als de tester tikt | Een klikbaar prototype in HTML |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een prototype is een nette schets | Antwoord A bij moment 1 | Ontdekken: eerst een ruwe schets laten uitproberen (slide 4 tot en met 7) | Slide 9: het gaat om het pad, niet om het uiterlijk | Hypothese |
| Een prototype is een app | Leerling wil eerst bouwen | De trap laten voorspellen voordat ik hem laat zien (slide 11) | Slide 11: een prototype op papier is klaar in een kwartier | Hypothese |
| Hoger op de trap is beter | Leerling kiest "echt gebouwd" voor elke vraag | Controle 2 laten beantwoorden vóór ik de kosten noem | Slide 11: de laagste trede die je vraag beantwoordt | Hypothese |
| Ontwerpen is tekenen | Leerlingen tekenen het mooie scherm en slaan de rest over | Ronde 3 van het ontdekken: het scherm erna ontbreekt | Moment 3: de toestanden zijn het ontwerp | Hypothese |
| Als de tester vastloopt, help ik | Leerling zegt "je moet op de grote knop tikken" | Ik zwijg zelf ook in ronde 2 (slide 5) | Moment 4: een tik zonder scherm is een waarneming | Hypothese |
| Papier meet seconden | Antwoord B bij moment 2 | Op slide 11 zeg ik dat ik zelf de schermen schuif | Slide 11: je schuift zelf, en tikken tellen wel | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- O3.1` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling (met modellenkaart achterop), en de [antwoorden](antwoorden.md).
- Per leerling twee vellen papier (half A4 of A5) en een stift of dik potlood (dient doel 1); kaartjes (A6) voor mijn demo (dient doel 1 en 3: de drie schermen en het vierde met Mislukt); wisbordjes, briefjes voor het exit-ticket. Geen computers.
- Eigen onderdelen: `Schermen.vue` (de schermen van Leenbox, `modus="pad"` met pijlen en `modus="toestanden"` met vier toestanden) en `Ladder.vue` (de trap van prototypes). Beide hangen alleen aan het kliknummer. Ze kunnen naar `addon/components/` als O3.2 of O3.3 ze ook gebruikt; O3.2 gebruikt ze nu niet.
- Het idee van het papieren prototype met een mens die de computer speelt komt uit de ontwerppraktijk (paper prototyping; zie Carolyn Snyder, "Paper Prototyping", Morgan Kaufmann, 2003, en het gebruik van een mens als computer in de "Wizard of Oz"-proef, J.F. Kelley, 1984; bron: Carolyn Snyder (2003), Paper Prototyping: The Fast and Easy Way to Design and Refine User Interfaces, Morgan Kaufmann, en J.F. Kelley (1984), ACM Transactions on Office Information Systems 2(1), 26–41, https://doi.org/10.1145/357417.357420, geraadpleegd 2026-12-08). De kostenkolom op slide 11 (1 minuut, 15 minuten, 1 uur, dagen) zijn richtgetallen van deze les, geen uitkomst van onderzoek.
- Leenbox is verzonnen; er staan geen echte merken of schermafbeeldingen in.
