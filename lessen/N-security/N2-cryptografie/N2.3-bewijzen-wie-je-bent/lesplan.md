# Lesplan N2.3: Bewijzen wie je bent

| | |
| --- | --- |
| **Code** | N2.3 |
| **Domein** | N Security (keuzethema), subdomein N2 Maatregelen |
| **Eindtermen** | N2 (keuzes voor technische maatregelen verantwoorden: hier de keuze tussen handtekening, certificaat en uitdaging met antwoord om te bewijzen van wie iets komt en wie je bent) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | N2.2 Geheimschrift met twee sleutels |
| **Volgende les** | N2.4 Organisatie: beleid, back-ups en oefenen |
| **Voorkennis** | de hash als vingerafdruk (een kleine verandering geeft een totaal andere hash) en een site die een hash bewaart in plaats van het wachtwoord (E2.3); het sleutelpaar met open slot en private sleutel, en dat een open slot openbaar mag zijn (E2.2, N2.2); het slotje bij HTTPS (E2.2); een bibliotheek importeren (D1.21) en een functie met `return` (D1.11), alleen opdracht 2 en 5 |

**Aanname.** N1.1 tot en met N1.5 zijn gelijktijdig gebouwd en ik heb ze niet gelezen; ik gebruik alleen de woorden aanvaller en bedreiging (E2.1). N2.1 (vaste vervanging en sleutelwoord) en N2.2 (twee sleutels) zijn gelezen of door mij gebouwd. Van N2.2 gebruik ik het sleutelpaar, dat een open slot openbaar mag zijn, de vraag aan het eind ("hoe weet Noor dat het open slot echt van Sam is?"), en de keuzewoorden gedeelde sleutel en sleutelpaar. Van L4.2 (TLS, een andere keuzemodule) gebruik ik niets: wie dat thema deed, herkent het slotje en weet dat het certificaat bij de naam hoort; hier komt de reden erbij (de keten), en voor die klas is slide 10 een verdieping. L4.2 liet bewust weg hoe een certificaat is ondertekend; dat is hier stap 2.

**Wat E2.2, E2.3 en N2.2 al deden, en wat hier nieuw is.** E2.2 liet een sleutel afspreken met een vreemde en liet het slotje van HTTPS zien. E2.3 liet een site een hash bewaren en noemde de tweede stap. N2.2 gaf het sleutelpaar en de keuze tussen gedeelde sleutel, sleutelpaar en hybride, en eindigde met de vraag "van wie is dit open slot?". Hier komt bij: hoe je met het sleutelpaar bewijst van wie een bericht is (handtekening, de sleutels andersom), hoe je bewijst van wie een slot is (certificaat) en hoe je inlogt zonder een geheim te sturen (uitdaging en antwoord). De tweede stap van E2.3 komt niet terug, behalve in de vergelijking van opdracht 6.

**Wat bewust weg is.** Hoe afsluiten en openen met de sleutels in getallen gaat (N2.6, vwo): hier is het een zwart doosje met een eerlijke opmerking. Hoe een certificaat is opgemaakt (X.509), certificaatintrekking in detail, de standaard achter passkeys (WebAuthn) en wettelijke geldigheid van een elektronische handtekening (alleen als opmerking bij Materiaal). Het stempel met een gedeeld geheim (slide 5) is een vereenvoudigd model; in de praktijk gebruikt men HMAC.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. **uitleggen** hoe een digitale handtekening werkt (de hash van het bericht, afgesloten met de private sleutel, gecontroleerd met de publieke sleutel) en wat hij bewijst: van wie het komt en dat het niet is veranderd (begrijpen). Je laat het zien door op te schrijven wat Noor ziet als Eve één teken verandert, en waarom;
2. **uitleggen** wat een certificaat is (een handtekening van een vertrouwde partij onder een naam en een open slot), een keten van certificaten volgen tot een partij die al in het apparaat staat, en zeggen wat het slotje wel en niet bewijst (begrijpen). Je laat het zien door op te schrijven wat erin zit en wat het slotje bewijst;
3. **uitleggen** hoe inloggen met uitdaging en antwoord werkt en waarom daarbij geen geheim over de lijn gaat, en bij een situatie het middel kiezen: handtekening, certificaat of uitdaging met antwoord (begrijpen). Je laat het zien door op te schrijven wat over de lijn gaat en bij twee situaties het juiste middel te noemen.

Waarom dit ertoe doet: elke keer dat je een app of update installeert of een site opent, draait een handtekening of certificaat mee. Het beantwoordt de vraag "van wie is dit, en is het veranderd?". In de eindopdracht (N2.5) kies je daaruit de maatregel die bij een risico past en leg je die keuze uit.

De doelen komen op slide 7, na de ontdekking, en de slide toont per doel het werkwoord en het criterium. Dat is bewust: de klas vindt eerst zelf dat een handtekening van de inhoud moet afhangen en dat iedereen moet kunnen controleren zonder dat iedereen kan maken.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over de hash (controle 1) | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4, 5, 6 | Open vraag over het slot van Sam, briefje met handtekening, het stempel | Tweetallen: ruilen en vervalsen, voorspelt, ziet dat controleren ook maken kan |
| 0:12 | Leerdoelen | 7 | Noemt de doelen en het waarom | Luistert |
| 0:13 | Uitleg stap 1 en voordoen | 8, 9 | De handtekening hardop, controle 2 | Voorspelt, zegt mee, steekt op |
| 0:20 | Uitleg stap 2 | 10, 11 | Het certificaat en de keten, controle 3 | Voorspelt, steekt op |
| 0:25 | Uitleg stap 3 | 12, 13 | Uitdaging en antwoord, controle 4 | Voorspelt, steekt op |
| 0:29 | Begeleide inoefening | 14, 15 | Wij doen, jij doet (controle 5) | Werkblad opdracht 1 |
| 0:34 | Zelfstandig werken | 16 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:45 | Afsluiting | 17, 18 | Exit-ticket, vooruitblik | Vult briefje in |

Totale tijd: 3 (voorkennis) + 1 (open vraag) + 4 (briefje) + 4 (stempel en de zin) + 1 (doelen) + 7 (stap 1 met voordoen en controle 2) + 5 (stap 2) + 4 (stap 3) + 5 (begeleide inoefening) + 11 (zelfstandig) + 4 (afsluiting) + 1 (vooruitblik en inleveren) = 50 minuten (de minuten staan in de sprekersnotities per slide).

Het langste stuk uitleg achter elkaar is het voordoen van de handtekening op slide 8: 6 minuten, waarin de klas voorspelt en meezegt, met controle 2 direct erna.

**Loopt de les uit:** eerst vervalt slide 12 en 13 (uitdaging en antwoord): ik doe het in één minuut mondeling en het staat dan op het werkblad als opdracht 5; doel 3 bestaat dan uit het kiezen van het middel (controle 5) en het exit-ticket vraag 3 vervalt. Daarna vervalt slide 4 (het briefje): ik doe het als demonstratie met één leerling. Het zelfstandig werken kort ik in tot opdracht 3 en 4a. Het stempel (slide 5), de handtekening (slide 8) en het exit-ticket gaan nooit weg.

## Voorkennis activeren

**Slide 2, 3 minuten (controle 1).** Eén ophaalvraag uit E2.3: één teken verandert in de tekst, wat doet de hash? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: C (de hash is totaal anders).
- Wie A of B kiest, denkt dat een kleine verandering een kleine uitwerking heeft. Wie D kiest, verwart de hash met een label.
- Ophaalvraag uit een eerdere unit, mondeling, uit E2.3: "Waarom bewaart een site een hash en niet je wachtwoord?" Bij een lek vindt een aanvaller geen wachtwoorden. Ik kies de leerling met een naamstokje en wacht minstens drie seconden. Een tweede leerling zegt het in eigen woorden na. Dat heb ik straks nodig bij controle 4.
- Bij minder dan 80% goed laat ik de hashes van twee bijna gelijke teksten nog een keer zien (E2.3, de machine) en zeg: dit is vandaag het gereedschap.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen doet de leerling iets.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5, 6 | Een stempel dat van het bericht afhangt; wie kan controleren kan ook maken, dus: iedereen controleert, alleen Sam maakt (zelf ontdekt) | Nog geen sleutels, nog geen naam |
| 1 | 8 | Een handtekening is de hash, afgesloten met de private sleutel, en iedereen controleert met de publieke | Hoe het afsluiten in getallen gaat (N2.6) |
| 2 | 10 | Een certificaat is een handtekening van een vertrouwde partij onder naam en slot; de keten eindigt in het apparaat | Hoe een certificaat is opgemaakt; intrekken (alleen vwo, 4c) |
| 3 | 12 | Uitdaging en antwoord: inloggen met een handtekening onder een willekeurig getal | De standaard WebAuthn |

**Verbinding:** op slide 8 (klik 0) koppel ik de handtekening aan het hangslot van N2.2: dezelfde sleutels, nu andersom. Bij het hangslot sluit iedereen af en opent alleen Sam, bij de handtekening sluit alleen Sam af en opent iedereen (van de vorige les naar deze).

**Bij elke demo** (slide 5, 8, 10 en 12) voorspelt de klas eerst, zeg ik waarop ze let (wie het geheim kent, de twee hashes naast elkaar, de ketting tot het apparaat, wat er over de lijn gaat) en verklaart een leerling na afloop wat er gebeurde.

**Ontdekken (slide 3 tot en met 6, 9 minuten).**

1. Slide 3, 1 minuut: "Noor krijgt een open slot. Er staat 'van Sam' bij. Hoe weet ze dat het echt van Sam is?" Tweetallen een halve minuut, twee of drie ideeën horen (bellen, een foto, iemand die Sam kent), kort op het bord. Dit is de vraag waarmee N2.2 eindigde. Ik zeg: "Daar komen we in de les op terug. Eerst een eenvoudiger vraag."
2. Slide 4, 4 minuten: iedereen schrijft op een strookje "Geef Daan 5 euro" (of de naam van de buur), tekent eronder en ruilt. De ontvanger verandert het bedrag zonder dat iemand het merkt, en houdt de handtekening. Dat lukt: de handtekening staat naast de tekst en past bij elk bericht. Vraag: "Hoe maak je een handtekening die niet bij een ander bericht past?" Ideeën: erover heen tekenen, per regel, het bedrag in je handtekening verwerken.
3. Slide 5, 3 minuten: `Stempel`. Het stempel is de hash van het geheim van Sam en het bericht samen. Vijf klikken met voorspellen: stempel klopt, Eve verandert het bericht en het stempel klopt niet, Eve kan geen nieuw stempel maken, maar Noor, die het geheim ook kent, kan dat wel. "Wie kan controleren, kan ook maken."
4. Slide 6, 1 minuut: "Iedereen controleert, alleen Sam maakt." Een leerling zegt: "Dat is het sleutelpaar, maar andersom."

Vragen die helpen: "Wat blijft hetzelfde bij het kopiëren van een handtekening?" "Wie moet het geheim kennen om te kunnen controleren? Wat kan die persoon dan nog meer?"

## Voordoen (hardop denken)

**Slide 8, 6 minuten (de handtekening).** Eerst voorspellen: "Sam wil iets ondertekenen. Welke sleutel gebruikt hij, de publieke of de private?" Dan per klik:

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Sam heeft een sleutelpaar, net als vorige les. De private sleutel blijft bij hem, de publieke is voor iedereen. Let op: vorige les sloten we af met het open slot. Nu doen we het andersom: Sam sluit af met zijn eigen sleutel." |
| 1 | "Eerst de hash van het bericht: een vingerafdruk. 48719fa9." |
| 2 | "Dan sluit Sam de hash af met zijn private sleutel. Alleen Sam kan dat. Dat is de handtekening." |
| 3 | "Bericht en handtekening reizen samen. Eve ziet ze, maar kan er niets mee." |
| 4 | "Noor doet twee dingen. Eén: ze maakt zelf de hash van het bericht. Twee: ze opent de handtekening met Sams publieke sleutel. Beide 48719fa9. Gelijk, dus van Sam en niet veranderd." |
| 5 | "Eve verandert het bericht. Noors hash is nu 7f80ba98. In de handtekening staat 48719fa9. Niet gelijk: ongeldig. Eve kan geen nieuwe handtekening maken, want ze heeft Sams private sleutel niet." |

Ik zeg erbij: "De handtekening houdt het bericht niet geheim. Iedereen mag het lezen. Geheim houden is versleutelen, vorige les." En: "Het afsluiten en openen is hier een doosje. Hoe het in getallen gaat, kun je in N2.6 zien (alleen vwo)."

**Slide 10, 4 minuten (de keten).** Ik stel bij klik 0 de vraag: "Welk idee van het begin werkt hier echt?" en haal de ideeën terug. Bij klik 1: "Een certificaat is een handtekening van een partij die Noor vertrouwt, onder de naam en het open slot." Bij klik 2: "Die partij heeft zelf een certificaat. De keten eindigt bij een partij die al in je telefoon staat. Daar begint het vertrouwen." Bij klik 3: "Eve tekent haar eigen certificaat. Er staat geen vertrouwde partij in de keten. Noor krijgt een waarschuwing." Ik zeg: "Het slotje van HTTPS is dit: de browser controleert het certificaat van de site. Het slotje zegt dat de naam klopt, niet dat de site goed is."

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort; pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | Eén teken verandert in de tekst. Wat doet de hash? | C (totaal anders) | voorkennis | Twee bijna gelijke teksten met hun hash op het bord |
| 2 | 9 | Wie maakt Sams handtekening, wie controleert hem? | A (maken: alleen Sam, controleren: iedereen) | 1 | Hangslot en handtekening naast elkaar tekenen; slide 8 klik 2 en 4 |
| 3 | 11 | Eve stuurt een slot met Sams naam. Wat controleert Noor? | B (of een vertrouwde partij naam en slot heeft ondertekend) | 2 | Slide 10 klik 1 en klik 3 naast elkaar |
| 4 | 13 | Inloggen met een sleutelpaar: wat bewaart de site? | D (alleen het open slot van Noor) | 3 | Slide 12 klik 0 en klik 3; vergelijk E2.3 (daar bewaarde de site een hash) |
| 5 | 15 | Twee situaties: welk middel? | 1 certificaat, 2 uitdaging en antwoord | 2 en 3 | Een geval samen: "een pdf van school, is hij veranderd?" (handtekening) |

Wat de foute antwoorden betekenen:

- Moment 1, A of B: de leerling denkt dat een kleine verandering een kleine uitwerking heeft. D: de hash is een label.
- Moment 2, B: de sleutels zijn verwisseld, het hangslot van N2.2. C: de leerling ziet niet dat controleren voor iedereen moet kunnen. D: dan kan Eve ook tekenen.
- Moment 3, A of C: de leerling kijkt naar het slot zelf; een slot bewijst zijn eigenaar niet. D: Eve is vergeten.
- Moment 4, A of B: de leerling denkt nog aan inloggen met een wachtwoord (E2.3). C: de private sleutel verlaat het apparaat nooit.
- Moment 5: bij 1 "handtekening": de handtekening onder naam en slot maakt het certificaat, maar de vraag "klopt het slot" heet certificaat; bij 2 "wachtwoord": dat gaat over de lijn.

**Begeleide inoefening (slide 14 en 15, 5 minuten), werkblad opdracht 1.**

- Ik doe: de voordoen op slide 8 en slide 10, met de drie vragen bij elke situatie: gaat het om van wie en niet veranderd (handtekening), om van wie een slot is (certificaat), om inloggen zonder geheim (uitdaging en antwoord).
- Wij doen (slide 14, 2 minuten): een gedownloade update. De klas zegt de keuze, ik schrijf: een handtekening, de maker sluit de hash af met zijn private sleutel.
- Jij doet (slide 15, 3 minuten, controle 5): twee situaties op het wisbordje, daarna werkblad opdracht 1b.

## Zelfstandig werken

**Slide 16, 11 minuten.** Begin pas als controle 4 en 5 goed gingen. Gingen ze niet goed, doe dan eerst een geval samen en kort het zelfstandig werken in tot opdracht 3 en 4a. Geen computer in de les.

De instructie telt mee in de elf minuten en staat ook op de slide:

- Wat: opdracht 3 en 4 (havo 3a, 3b, 3c, 4a, 4b en 4d; vwo ook 4c). Vond je het lastig, begin dan met 3a.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: elf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Opdracht 2 en 5 (Python) zijn huiswerk.
- Klaar: opdracht 6.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 3a | vastzetting | Hash vergelijken: geldig of ongeldig | in de les | in de les | 2 |
| 3b en 3c | verdieping | Waarom Eve niet kan vervalsen; wie kan wat | in de les | in de les | 2 |
| 4a en 4b | verdieping | Welke sites geven een waarschuwing; waarom een tussenpartij | in de les | in de les | 3 |
| 4c | verdieping | Een gestolen sleutel van een tussenpartij | niet | in de les | 3 |
| 4d | verdieping | Wat zegt het slotje wel en niet | in de les | in de les | 2 |
| 2 | synthese | Python: een stempel maken en controleren | huiswerk | huiswerk | 12 |
| 5 | verdieping | Python: uitdaging en antwoord | huiswerk | huiswerk | 12 |
| 6 | synthese | Drie manieren van inloggen vergelijken | extra | extra | 8 |

Wie bij controle 4 of 5 fout had, werkt de eerste minuten met mij aan opdracht 3a en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 3 vraag ik "Wat is je volgende stap?", bij 4 "Hoe controleer je dat?".

De eerste minuut gaat op aan opstarten (werkblad pakken). Havo: 1 + 2 (3a) + 2 (3b en 3c) + 3 (4a en 4b) + 2 (4d) = 10, een minuut speling. Vwo: 1 + 2 (3a) + 1 (3b en 3c, korter) + 2 (4a en 4b) + 3 (4c) + 2 (4d) = 11. Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden.

**Huiswerk:** opdracht 2 (a tot en met c) en 5 (a en b), computer, samen ongeveer 24 minuten voor havo, opstarten meegeteld. Vwo erbij: 2d en 5c, samen ongeveer 8 minuten extra (ongeveer 32 minuten). Opdracht 6 is extra (8 minuten).

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten, plus 1 minuut voor de vooruitblik en het inleveren (slide 18).** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Eve verandert één teken van een ondertekend bericht. Wat ziet Noor? (doel 1; haar hash is anders dan die in de handtekening, dus ongeldig)
2. Wat zit er in een certificaat? (doel 2; de naam, het open slot, de handtekening van een partij die je vertrouwt)
3. Waarom gaat er bij inloggen met een sleutelpaar geen geheim over de lijn? (doel 3; alleen een handtekening onder een willekeurige uitdaging)
4. Wat snap je nog niet helemaal?

Na de les noteer ik per antwoord het percentage. Vraag 1: ongeldig, met de reden … %, anders … %. Vraag 2: naam, open slot en handtekening … %, anders … %. Vraag 3: uitdaging en handtekening … %, anders … %. Heeft minder dan 80% vraag 1 goed, dan begin ik de volgende les met één minuut handtekening: één teken verandert, wat ziet Noor? Is vraag 2 of 3 onder de 80%, dan vraag ik het aan het begin van de volgende les nog eens aan een willekeurige leerling.

Slide 18 is de vooruitblik: "Wie regelt de maatregelen?" Techniek lost maar een deel op: een organisatie heeft ook afspraken nodig, een back-up die werkt en iets wat je hebt geoefend. Dat is N2.4, die ik zelf heb gebouwd.

## Differentiatie havo/vwo

- **Havo:** hash vergelijken (opdracht 3), de keten volgen (opdracht 4a, 4b en 4d), en met de drie vragen het juiste middel kiezen (opdracht 1). Het stempel in Python (opdracht 2a tot en met 2c) en de uitdaging in Python (5a en 5b) als huiswerk.
- **Vwo:** daarnaast 4c (wat als de sleutel van een tussenpartij gestolen wordt, met de koppeling aan risico: kans laag, gevolg hoog, uit N1), 2d (hmac) en 5c (waarom een sleutelpaar de server niets laat bewaren dat een lek erger maakt).
- **Sneller klaar (beide):** opdracht 6, drie manieren van inloggen vergelijken, technisch en menselijk (N1).
- **Meer steun nodig:** de drie vragen bij elke situatie; opdracht 3a samen met mij, met de hashes naast elkaar.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Handtekening | handtekening | De hash van een bericht, afgesloten met de private sleutel van de maker | Sam ondertekent "Betaal Noor 5 euro" | Een plaatje van je naam onder een tekst |
| Certificaat | certificaat | Een handtekening van een vertrouwde partij onder een naam en een open slot | Het certificaat van schoolportaal.example | Het open slot zelf |
| Keten | keten | Certificaat onder certificaat, tot een partij die al in je apparaat staat | Site, tussenpartij, root | Een certificaat dat Eve zelf tekent |
| Uitdaging en antwoord | uitdaging en antwoord | De server stuurt een willekeurig getal en het apparaat ondertekent het | Inloggen met een passkey | Inloggen met een wachtwoord |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een handtekening houdt het bericht geheim | "Dan kan niemand het lezen" | Op slide 8 hardop zeggen dat het bericht open reist | Slide 8: het bericht reist open; geheim houden is versleutelen (N2.2) | Hypothese |
| De sleutels zijn bij een handtekening hetzelfde als bij versleutelen | Moment 2, antwoord B | Op slide 8 klik 0 het hangslot en de handtekening naast elkaar zetten | Hangslot en handtekening naast elkaar tekenen: bij het slot sluit iedereen af, bij de handtekening opent iedereen | Hypothese |
| Een handtekening is een plaatje dat je kunt kopiëren | Slide 4 en 5: de ruil van de briefjes | De klas eerst zelf laten vervalsen (slide 4) | De handtekening hangt van de inhoud af (hash); bij een ander bericht klopt hij niet | Hypothese |
| Een certificaat zegt dat de site veilig of eerlijk is | "Het slotje, dus kan ik betalen" | Bij slide 10 zeggen dat het slotje de naam bewijst | Opdracht 4d: een oplichter kan een certificaat voor zijn eigen naam krijgen; het slotje bewijst de naam | Hypothese |
| Het vertrouwen komt uit de site zelf | "De site zegt dat hij echt is" | Bij slide 10 klik 2 de keten tot het apparaat laten volgen | Slide 10: het vertrouwen begint bij een partij die al in je apparaat staat | Hypothese |
| Inloggen met een sleutelpaar kan ook gestolen worden | "Maar de private sleutel dan?" | Op slide 12 zeggen dat de sleutel het apparaat nooit verlaat | Dat kan, als het apparaat wordt gestolen; daarom hoort er een vingerafdruk of pincode bij. De sleutel zelf gaat niet over de lijn | Hypothese |
| Een tweede stap is hetzelfde als een passkey | Opdracht 6 | Bij slide 12 zeggen dat een passkey het wachtwoord vervangt | Een tweede stap voegt iets toe aan het wachtwoord; een passkey vervangt het wachtwoord | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- N2.3` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Strookjes papier voor slide 4 (de ontdekking van doel 1), wisbordjes en stiften (controle van begrip bij alle doelen), briefjes voor het exit-ticket (controle van doel 1, 2 en 3).
- Opdracht 2 en 5 vragen een computer met Python (mag thuis); in de les is geen computer nodig. Thonny is een voorbeeld; elke Python-omgeving werkt.
- Slide 5, 8, 10 en 12 zijn kliksgestuurd (`Stempel` voor de ontdekking, `Ondertekenen` voor doel 1, `Keten` voor doel 2, `Uitdaging` voor doel 3) en dus terug te klikken; het beeld hangt alleen aan het kliknummer.
- Alle hashes (8 tekens) en stempels zijn berekend met Python 3 (`hashlib.sha256`, `hmac`). Alle namen, sites, bedragen, het geheim `kersen-42` en de uitdagingen zijn verzonnen; sites eindigen op `.example`, een domein dat voor voorbeelden is gereserveerd (RFC 2606). Er zijn geen echte gegevens gebruikt.
- Het stempel (slide 5) is `hash(geheim + bericht)`, een model. In de praktijk gebruikt men HMAC (RFC 2104; in Python via de module `hmac`), omdat het aan elkaar plakken van geheim en bericht bij sommige hashfuncties kwetsbaar is voor lengte-uitbreiding (bron: H. Krawczyk, M. Bellare & R. Canetti (1997), HMAC: Keyed-Hashing for Message Authentication, RFC 2104; NIST FIPS 198-1, https://www.rfc-editor.org/rfc/rfc2104; Python 3 Documentation, hmac, https://docs.python.org/3/library/hmac.html, geraadpleegd 2026-12-08).
- Slide 8 laat afsluiten en openen met de sleutels zien als doosje; echte handtekeningen gebruiken bijvoorbeeld RSA (N2.6) of elliptische krommen. De 8 tekens van de hash zijn een inkorting om te lezen; echte hashes zijn langer.
- Passkeys (slide 12) bouwen op FIDO2: de W3C-standaard WebAuthn (ontwikkeld in samenwerking met de FIDO Alliance) en het protocol CTAP van de FIDO Alliance. De vereenvoudiging op slide 12 (een uitdaging, een handtekening met de naam van de site) en de termen passkey en authenticator kloppen in de kern (bron: W3C, Web Authentication: An API for accessing Public Key Credentials Level 3 (w3.org/TR/webauthn-3/); FIDO Alliance (fidoalliance.org), https://www.w3.org/TR/webauthn-3/, geraadpleegd 2026-12-08).
- Over certificaten (slide 10): de lijst van vertrouwde partijen zit in je browser of besturingssysteem. In 2011 is een certificaatpartij in Nederland (DigiNotar) gehackt en daarna uit de lijsten gehaald (opdracht 4c, vwo); het deck noemt geen naam (bron: Onderzoeksraad voor Veiligheid (2012), Het DigiNotar-incident; Mozilla Security Advisory MFSA 2011-34/35, https://www.onderzoeksraad.nl/uploads/items-docs/1094/Rapport_Diginotar_NL_web_def_20062012.pdf, geraadpleegd 2026-12-08).
- Elektronische handtekeningen hebben in de EU een juridische status op grond van de eIDAS-verordening (Verordening (EU) nr. 910/2014, in 2024 gewijzigd door Verordening (EU) 2024/1183 / eIDAS 2.0); alleen een gekwalificeerde elektronische handtekening is juridisch gelijkwaardig aan een handgeschreven handtekening. Dit is geen onderdeel van de les, maar achtergrond voor als een leerling ernaar vraagt (bron: Verordening (EU) nr. 910/2014 (eIDAS) en wijzigingsverordening (EU) 2024/1183 (eIDAS 2.0) (eur-lex.europa.eu), https://eur-lex.europa.eu/eli/reg/2024/1183/oj, geraadpleegd 2026-12-08).
- Deze les toont geen foutmelding.
