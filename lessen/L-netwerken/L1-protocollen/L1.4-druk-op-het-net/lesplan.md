# Lesplan L1.4: Wat gebeurt er als het druk wordt?

| | |
| --- | --- |
| **Code** | L1.4 |
| **Domein** | L Netwerken (keuzethema), subdomein L1 Netwerkcommunicatie |
| **Eindtermen** | L1 (beschrijven en analyseren hoe netwerkcomponenten communiceren, schalingseffecten herkennen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | L1.3 Betrouwbaar over een onbetrouwbaar net |
| **Volgende les** | L2.1 Adressen en routes |
| **Voorkennis** | bevestiging, time-out en opnieuw sturen (L1.3); een protocol als afspraak over formaat en volgorde (L1.1); het pakketje met Aan, Van en stuknummer (E1.6), de router die een pakketje doorgeeft (E1.7), de spoortabel (D1.8), `for` en `range` (D1.8, alleen voor de huiswerkopdracht) |

**Aansluiting op L1.1 tot en met L1.3 en op de kern.** E1.6 liet pakketjes door tussenstations gaan en E1.7 noemde die routers. Daar had een router altijd tijd voor het volgende pakketje. Deze les haalt dat weg: een router kan maar een beperkt aantal pakketjes per tik doorgeven. L1.3 eindigde met de vraag "wat als er heel veel kwijtraken omdat het druk is?"; dat is het begin van deze les. Uit L1.3 gebruik ik de woorden **bevestiging**, **time-out** en **opnieuw sturen** en het gegeven dat de zender een kwijt stuk alleen merkt doordat een bevestiging uitblijft. Uit L1.1 gebruik ik dat een protocol een afspraak is over formaat en volgorde: de regel "één erbij, bij verlies de helft" (slide 12) is zo'n afspraak tussen afzenders. TCP uit L1.2 en L1.3 noem ik alleen bij de terugblik. Het woord "venster" gebruik ik niet, want L1.3 heeft het ook vermeden: ik zeg "hoeveel pakketjes de afzender per ronde stuurt" (zie Materiaal). Het verschil met L1.3: daar stuurde de zender alle stukken van een bericht in één keer en wachtte; hier is het aantal dat een afzender per ronde stuurt zelf de vraag. Het woord "tik" is een rekeneenheid van het model; "spoortabel" komt uit D1.

**Wat in het model anders is dan in L1.3.** De time-out duurt in dit model precies één tik: een pakketje dat in tik n wegvalt, wordt in tik n + 1 opnieuw gestuurd. Echte time-outs zijn langer en worden zelf aangepast; dat zeg ik erbij op slide 10.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. voor een router met een vaste snelheid en een rij met een vast aantal plekken, in een spoortabel per tik **uitrekenen** hoeveel pakketjes binnenkomen, wegvallen, worden verstuurd en in de rij blijven, en hoe lang het laatste pakketje wacht (toepassen). Je laat het zien door een tabel in te vullen en de wachttijd te noemen;
2. **uitleggen** dat een volle rij vertraging en verlies geeft, en waarom het opnieuw sturen van verloren pakketjes een volle rij niet oplost (begrijpen). Je laat het zien door dat in twee zinnen op te schrijven;
3. met de regel "past alles: één erbij, valt er iets weg: de helft" **voorspellen** wat twee afzenders de volgende ronde sturen (toepassen). Je laat het zien door de getallen van de volgende ronde op te schrijven.

Waarom dit ertoe doet: een videogesprek dat hapert, een spel dat "lagt" of een download die stilvalt, komt bijna altijd door een volle rij ergens onderweg. Wie dit snapt, ziet dat meer afzenders niet vanzelf "meer snelheid" betekent, en dat een netwerk zo is gebouwd dat afzenders zelf afremmen. Dat is het schalingseffect van de eindterm: wat gebeurt er als er meer gebruikers bijkomen?

De doelen komen op slide 6, na de ontdekking. Dat is een bewuste keuze: de leerlingen voorspellen en zien eerst zelf dat een rij groeit en vol raakt. Daarna krijgen wachtrij, vertraging en verlies hun naam. De slide toont per doel het werkwoord en het criterium. Elk doel is op hetzelfde niveau gecontroleerd: doel 1 bij controle 1, 2 en 5 en in vraag 1 van het exit-ticket, doel 2 bij controle 3 en in vraag 2, doel 3 bij controle 4 en in vraag 3.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over de time-out (L1.3) | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4, 5 | Zet de situatie neer, laat voorspellen, klikt door de rij | Voorspelt in tweetallen, kijkt, zegt wat er gebeurde |
| 0:10 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:11 | Uitleg stap 1, controle 1 | 7 | De wachttijd: pakketjes voor je gedeeld door de snelheid | Beantwoordt controle 1 |
| 0:14 | Voordoen, controle 2 | 8, 9 | Denkt hardop bij de spoortabel van de router | Zegt de drie vragen mee, beantwoordt controle 2 |
| 0:21 | Uitleg stap 3, controle 3 | 10, 11 | Laat opnieuw sturen meetellen als extra aanbod | Voorspelt, beantwoordt controle 3 |
| 0:26 | Uitleg stap 4, controle 4 | 12, 13, 14 | De regel "één erbij, de helft"; de zaagtand | Voorspelt, kijkt, beantwoordt controle 4 |
| 0:32 | Begeleide inoefening, controle 5 | 15 | Ik doe, wij doen, jij doet | Werkblad opdracht 1 |
| 0:37 | Zelfstandig werken | 16 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:47 | Afsluiting | 17, 18 | Exit-ticket, vooruitblik | Vult briefje in |

Totale tijd: 3 (voorkennis) + 7 (ontdekken) + 1 (doelen) + 3 (stap 1) + 7 (voordoen en controle 2) + 5 (stap 3) + 6 (stap 4) + 5 (begeleid) + 10 (zelfstandig) + 3 (afsluiting) = 50 minuten.

Het langste stuk uitleg achter elkaar is het voordoen op slide 8: 5 minuten, waarin de klas vanaf klik 3 de drie vragen meezegt.

**Loopt de les uit?** Eerst vervalt de zaagtand op slide 13 voor een deel: ik klik tot en met ronde 7 en sla de rest over. Daarna kort ik het zelfstandig werken in tot 8 minuten: opdracht 4 (havo) en opdracht 5 (vwo) worden dan huiswerk. De ontdekking en het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit L1.3: de zender wacht op de bevestiging van stuk 4 en de time-out is om. Wat doet hij? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (stuk 4 opnieuw sturen).
- Wie A kiest (alles opnieuw sturen), denkt dat verlies het hele bericht ongeldig maakt. De zender weet niet eens welk stuk kwijt is, dus hij stuurt alleen wat onbevestigd is.
- Wie C kiest (stoppen), vindt een gat niet erg. Een foto met een gat is kapot, dus het stuk is wel nodig.
- Wie D kiest (blijven wachten), ziet de time-out niet als het moment om iets te doen.
- Tweede vraag, mondeling, uit het dagelijks leven: "Er staan drie pakketjes in een wachtrij: A, B en C, in die volgorde. Welk pakketje gaat er als eerste uit?" Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Goed: A, de wachtrij werkt eerste erin, eerste eruit. Wie C zegt, draait de volgorde om. Dat gebruik ik straks bij de rij in de router.
- Bij minder dan 80% goed: één minuut terug naar L1.3 slide 8, het herstel van één kwijt stuk.
- Vervolgzin, mondeling: "Zo'n herstel kost een stuk extra. Aan het eind van de vorige les vroegen we: wat als er heel veel kwijtraken, omdat het druk is? Dat gaan jullie zelf uitzoeken."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Komt er meer binnen dan eruit gaat, dan groeit de rij en valt er na een tijd iets weg (zelf ontdekt, daarna de namen) | Nog geen woorden "buffer" of "congestie" |
| 1 | 7 | Wachttijd is het aantal pakketjes voor je, gedeeld door wat de router per tik doorgeeft | Nog geen verlies |
| 2 | 8, 9 | Vaste volgorde per tik: eerst binnen, dan wat niet past valt weg, dan versturen | Geen echte tijdseenheden |
| 3 | 10, 11 | Opnieuw sturen na de time-out telt mee als extra aanbod en maakt een volle rij niet leger | Geen nieuwe woorden: bevestiging en time-out zijn van L1.3, hier duurt de time-out één tik |
| 4 | 12, 13, 14 | Afzenders remmen af met één regel: een erbij, bij verlies de helft. Verlies merken ze aan een bevestiging die uitblijft (L1.3) | Geen slow start, geen echte TCP-getallen |

**Ontdekken (slide 3 tot en met 5, 7 minuten).**

1. Ik teken op het bord: drie pijlen naar een router, twee pijlen eruit, een rij van zes plekken. Ik zeg de regel van het model: "Eerst komen de pakketjes binnen. Wat niet in de rij past, valt weg. Daarna stuurt de router er twee door." Een tik is een klein tijdstapje (in het model denken we aan ongeveer 10 milliseconden).
2. In tweetallen, 2 minuten, op het wisbordje: hoeveel pakketjes staan er na zes tikken in de rij en gaat er iets verloren? Ik loop rond en noteer twee verschillende voorspellingen.
3. Slide 4: ik klik tik voor tik. Voor elke klik vraag ik "wat is de rij na deze tik?". Na klik 4 vraag ik "past tik 5 nog?". Na klik 8 vraag ik wat een gebruiker op dit netwerk merkt (trager, soms kwijt).
4. Slide 5: de namen. Wachtrij, vertraging, verlies, capaciteit.

**Verbinding:** op slide 10 zeg ik dat het opnieuw sturen van L1.3 nu meetelt als extra aanbod (van de vorige les naar deze), en op slide 12 dat het afremmen van afzenders ook een protocol is in de zin van L1.1: een afspraak, zonder dat ze met elkaar praten.

**Demo's.** Bij de rij (slide 4), het opnieuw sturen (slide 10) en de zaagtand (slide 13) voorspelt de klas eerst. Ik zeg waarop ze let: wanneer de rij vol is, het aanbod en het verlies, het totaal en het verschil tussen Sam en Noor. Daarna verklaart een leerling wat er gebeurde.

Ik zeg tot slide 5 niets over buffer, congestie of netwerkbelasting. Vragen die helpen: "Hoeveel komt erbij, hoeveel gaat eruit?", "Waar blijft het verschil?"

## Voordoen (hardop denken)

**Slide 8, 5 minuten.** Router met 2 per tik en 6 plekken, binnen per tik: 4, 4, 4, 1, 1, 1. Eén klik per tik. Ik zeg elke tik dezelfde drie zinnen, zodat de leerlingen het patroon horen: "Wat komt erbij? Past het in de rij? Wat gaat eruit?"

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Er komen 4 binnen en de rij is leeg. Past alles. De router stuurt 2 door, er blijven er 2. Het laatste pakketje heeft er 3 voor zich staan, dat is 1 tik wachten." |
| 2 | "Weer 4. De rij heeft er 2, er is plek voor 4, past precies. Router stuurt 2, er blijven 4. Het laatste pakketje wacht 2 tikken." |
| 3 | "Weer 4, maar de rij heeft al 4 van 6. Plek voor 2. Twee pakketjes vallen weg, dat is het gele. De router stuurt 2, er blijven 4." |
| 4 | "Nu maar 1 binnen. Past. Er gaan er 2 uit en er komt er 1 bij, dus de rij wordt korter: 3." |
| 5 | "Weer 1 binnen, 2 eruit. De rij is 2 en de wachttijd is nog 1." |
| 6 | "De rij loopt leeg: 1 over. De twee weggevallen pakketjes komen niet terug, het verlies blijft staan." |

Vanaf klik 3 zegt de klas de drie vragen mee. Ik benadruk dat de volgorde vaststaat: eerst binnen, dan wegvallen, dan versturen. De verkeerde volgorde (eerst versturen, dan binnen) geeft andere getallen.

**Slide 13, 3 minuten.** De zaagtand. Per klik één ronde, ik vraag steeds "past het binnen 12?" en laat de klas voor de klik zeggen of Sam en Noor halveren of één erbij doen.

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Vier pakketjes in de rij, router stuurt er 2 per tik: hoe lang wacht pakketje 5? | C (2 tikken) | 1 | Op het bord tekenen: pakketje 1 en 2 gaan in tik 1, 3 en 4 in tik 2, nummer 5 in tik 3 |
| 2 | 9 | Rij 4 van 6 bezet, 5 binnen, router stuurt 2 per tik: hoeveel vallen weg? | D (3) | 1 | Het voorbeeld rij 5 van 6 met 4 binnen (3 weg) op het bord |
| 3 | 11 | Het net is vol en pakketjes vallen weg: wat helpt? | C (minder sturen) | 2 | Slide 10, klik 6 tot 8: "hoeveel komt er elke tik binnen?" |
| 4 | 14 | Sam stuurt 6 en er valt iets weg: hoeveel de volgende ronde? | A (3) | 3 | Voorbeeld op het bord: Noor stuurt 9 (4) en 3 zonder verlies (4) |
| 5 | 15 | Opdracht 1: hoeveel pakketjes vielen er in totaal weg? | 4 | 1 | Opdracht 1b klassikaal |

Wat de foute antwoorden betekenen:

- Moment 1, B (1 tik): de leerling telt een tik te weinig: pakketje 5 vertrekt pas in tik 3, dus er gaan twee hele tikken aan vooraf. Moment 1, D (4 tikken): de leerling telt pakketjes in plaats van tikken. Moment 1, A (0 tikken): de leerling denkt dat een pakketje dat achter vier andere staat niet hoeft te wachten.
- Moment 2, A of B: de leerling telt het versturen al mee voordat de plekken zijn geteld. Moment 2, C: de leerling trekt de 2 die de router verstuurt af van de rij in plaats van van de plekken.
- Moment 3, A: de leerling denkt dat opnieuw sturen het herstelt. Moment 3, B of D: de leerling ziet de rij niet als het knelpunt; "meer erin" lost niets op.
- Moment 4, C (7): de leerling past de regel voor "alles aangekomen" toe. Moment 4, B (6): de leerling blijft hetzelfde sturen, dus het net blijft vol. Moment 4, D (12): de leerling haalt het opnieuw sturen en het halveren door elkaar.
- Moment 5, antwoord 2 of 3: de leerling stopt na tik 2 met tellen of mist tik 3. Antwoord 6 of 7: de leerling telt wat nog in de rij staat als weg.

**Begeleide inoefening (slide 15, 5 minuten), werkblad opdracht 1.** Router: 3 per tik, rij van 5 plekken, binnen per tik 5, 5, 5, 2, 2, 2.

- Ik doe (1 minuut): tik 1 op het bord, hardop met de drie vragen.
- Wij doen (2 minuten): tik 2 en 3 in tweetallen.
- Jij doet (2 minuten): tik 4 tot en met 6 alleen. Dan wisbordje: totaal weggevallen, moment 5.

## Zelfstandig werken

**Slide 16, 10 minuten.** Begin pas als moment 4 en 5 goed gingen. Gingen ze niet goed, doe dan eerst opdracht 1b klassikaal en kort de tijd in tot 8 minuten. De instructie telt mee in de minuten en staat ook op de slide:

- Wat: havo opdracht 2, 3 en 4; vwo opdracht 2, 4 en 5. Vond je opdracht 1 lastig, begin dan met 1b.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: tien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat huiswerk heet, doe je thuis.
- Klaar: opdracht 5 of 6.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 1b | vastzetting | Nog een spoortabel, tik 1 is ingevuld | wie 1a lastig vond | wie 1a lastig vond | 3 |
| 2 | verdieping | Hoeveel afzenders kan de router aan? Rij van 10 plekken (2d) | a tot en met c in de les, d extra | a tot en met c in de les, d huiswerk | 3 |
| 3 | verdieping | Uitleggen: opnieuw sturen en het avondverkeer | in de les | overslaan | 3 |
| 4 | vastzetting | De zaagtand voortzetten en lezen | in de les | in de les (a en b) | havo 4, vwo 3 |
| 5 | verdieping | Waarom komen Sam en Noor bij elkaar? | extra | a en b in de les, c huiswerk | 4 |
| 6 | synthese | Python: de router en de afzenders als programma | huiswerk | huiswerk | 20 met computer |

Per route in de les: havo opdracht 2 (3) + 3 (3) + 4 (4) = 10 minuten. Vwo opdracht 2a tot en met c (3) + 4a en b (3) + 5a en b (4) = 10 minuten. Starten van een computer kost 3 tot 5 minuten, dus opdracht 6 is huiswerk. Huiswerk: havo opdracht 6 (ongeveer 20 minuten) en wat niet af kwam (ongeveer 5 minuten), samen ongeveer 25 minuten; vwo opdracht 6 (ongeveer 20 minuten), 2d (3) en 5c (3), samen ongeveer 25 tot 30 minuten.

Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wie onder de balk bleef, werkt de eerste minuten met mij aan opdracht 1b en gaat daarna zelfstandig verder. Ik geef opmerkingen over de aanpak, geen cijfer: bij opdracht 2 en 3 vraag ik "Wat is je volgende stap?", bij 4 en 5 "Hoe controleer je dat?". Opdracht 2 tot en met 5 kunnen op papier.

## Afsluiting (exit-ticket)

**Slide 17, 3 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Een router stuurt 2 per tik door en er komen 4 binnen. De rij is leeg. Wat is de rij na tik 1 en hoe lang wacht het laatste pakketje? (doel 1, antwoord: rij 2, wachttijd 1 tik)
2. Waarom lost opnieuw sturen van verloren pakketjes een volle rij niet op? (doel 2, antwoord: het telt mee als extra aanbod, er komt meer binnen dan eruit kan, dus de rij blijft vol)
3. Noor stuurt 8 en het gaat goed. Wat stuurt Noor de volgende ronde? En als er iets wegvalt? (doel 3, antwoord: 9; 4)

Na de les noteer ik per vraag het percentage. Vraag 1: rij 2 en wachttijd 1 … %, anders … %. Vraag 2: goed … %, "opnieuw sturen helpt wel" … %. Vraag 3: 9 en 4 … %, anders … %. Heeft minder dan 80% vraag 2 goed, dan begin ik L2.1 met één minuut over de volle rij en het opnieuw sturen.

Slide 18 is de vooruitblik: vandaag ging het om één router. Echte pakketjes passeren er tientallen. Hoe weet elke router waar een pakketje heen moet? Dat is L2.1.

## Differentiatie havo/vwo

- **Havo:** de spoortabel uitrekenen (opdracht 1 en 2a tot en met c), uitleggen waarom opnieuw sturen niet helpt (opdracht 3) en de zaagtand voortzetten (opdracht 4). Geen formules. Opdracht 2d (een grotere rij) is extra.
- **Vwo:** opdracht 2d (huiswerk), waarin een grotere rij het verlies uitstelt maar de wachttijd vergroot, en opdracht 5, waarin ze redeneren waarom halveren de afzenders gelijk maakt en één eraf niet. Het wachttijdgetal formuleren ze als (pakketjes voor je) // snelheid.
- **Sneller klaar (beide):** opdracht 6, de router en de afzenders als Python-programma. Dit is ook huiswerk.
- **Meer steun nodig:** opdracht 1b, waar tik 1 al is ingevuld.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Wachtrij | wachtrij | De rij pakketjes die in de router wacht op hun beurt | Rij 4 van 6 bezet | De route van het pakketje |
| Vertraging | vertraging | De tijd die een pakketje in de rij wacht | 2 tikken wachten | Een kapotte verbinding |
| Verlies | verlies | Een pakketje dat wegvalt omdat de rij vol is | 3 pakketjes vallen weg | Een pakketje dat nog wacht |
| Capaciteit | capaciteit | Het aantal pakketjes dat de router per tik doorgeeft | 2 per tik | Het aantal plekken in de rij |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een snellere afzender is altijd beter | Antwoord B bij moment 3 | Eerst laten voorspellen wat meer aanbod doet (slide 4) | Slide 10: meer erin, nog steeds twee eruit | Hypothese |
| Opnieuw sturen lost verlies op | Antwoord A bij moment 3, exit-ticket vraag 2 | Voor klik 1 van slide 10 de voorspelling vragen | Slide 10, klik 6 tot 8: het aanbod groeit mee | Hypothese |
| Wachten en verlies zijn hetzelfde | Zegt "te druk" zonder onderscheid | De namen vertraging en verlies apart geven (slide 5) | De tabel: rij groeit eerst (vertraging), pas bij een volle rij valt er iets weg (verlies) | Hypothese |
| Een grotere rij lost het op | Opdracht 2d | Opdracht 2d laten voorspellen voor het rekenen | Het verlies komt later, de wachttijd wordt groter | Hypothese |
| Afzenders weten van elkaar hoeveel ze mogen sturen | Zegt "Sam vraagt het aan Noor" | Zeggen dat elke afzender alleen zijn eigen verlies ziet (slide 12) | Slide 12: elke afzender volgt dezelfde regel op wat hij zelf merkt | Hypothese |
| Eén erbij en de helft is te langzaam om te werken | Zegt "dan duurt het eeuwig" | De zaagtand laten voorspellen (slide 13) | Slide 13: na vier rondes zijn ze weer op volle snelheid | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- L1.4` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket. De animaties van slide 4, 10 en 13 dienen doel 1, 2 en 3.
- Computers met Python voor opdracht 6 (mag huiswerk zijn). De code gebruikt een functie (D1.10), `for` met `range` en `len` (D1.8), `if` en `else`, `//` (D1.4), `min`, `max` en `print`. `min` en `max` zijn niet in een eerdere les uitgelegd (het werkblad zegt het wel): zeg erbij dat ze het kleinste en het grootste van twee getallen geven.
- Slide 4, 7, 8, 10 en 13 zijn klikgestuurde animaties: vooruit, terug en direct springen geven hetzelfde beeld.
- Over het woord "venster": echt TCP noemt het aantal onbevestigde pakketjes dat tegelijk onderweg mag zijn het venster, en het verandert tijdens de overdracht. In de les heet dat "hoeveel pakketjes de afzender per ronde stuurt"; wie het woord kent of later tegenkomt, krijgt het van jou. Het L1.3-model (alles in één keer, dan wachten) is het begin van dit beeld.
- Het model is een vereenvoudiging, geen weergave van echte routers. Echte routers verwerken miljoenen pakketjes per seconde, hebben veel grotere rijen en laten pakketjes niet in vaste tikken binnenkomen. De regel "één erbij, bij verlies de helft" is de kern van het idee achter de congestiebeheersing van TCP (Jacobson, 1988; Chiu en Jain, 1989), maar echte TCP heeft meer fasen (bron: V. Jacobson (1988), Congestion Avoidance and Control, ACM SIGCOMM '88 (doi.org/10.1145/52324.52356); D.-M. Chiu & R. Jain (1989), Analysis of the Increase/Decrease Algorithms for Congestion Avoidance in Computer Networks, Computer Networks and ISDN Systems 17(1), pp. 1–14 (doi.org/10.1016/0169-7552(89)90019-6), https://doi.org/10.1145/52324.52356, geraadpleegd 2026-12-08). De les noemt ze nergens.
