# Lesplan E1.6: Hoe komt een bericht aan? Pakketjes en lagen

| | |
| --- | --- |
| **Code** | E1.6 |
| **Domein** | E Architectuur, subdomein E1 Decompositie |
| **Eindtermen** | E1 (structuur en werking van digitale artefacten uitleggen met de lagen fysiek, logisch en toepassing, hun componenten en de interactie daartussen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | E1.5 Van broncode naar machinecode |
| **Volgende les** | E1.7 Het internet: adressen, namen en routes |
| **Voorkennis** | de drie lagen fysieke laag, logische laag en toepassingslaag (E1.1), het besturingssysteem als software in de logische laag (E1.4), een lijst met genummerde onderdelen waarin je ziet dat er één mist (algemene kennis, geen les) |

**Aansluiting op de buren.** E1.1 heeft de drie lagen ingevoerd met precies deze woorden en op slide 5 gezegd dat er "andere indelingen in lagen" bestaan. Ik gebruik vandaag de vier netwerklagen toepassing, transport, internet en verbinding en leg ze naast de drie lagen van E1.1 zonder ze te vermengen. E1.5 eindigt met de vooruitblik "een bericht van jouw computer naar een andere computer, met papieren pakketjes". E1.7 neemt van deze les over: het pakketje met buitenkant (Aan, Van, stuknummer), "router" als woord voor een tussenstation, en de ophaalvraag "wat moest buiten op elk pakketje staan?" (goed: voor wie het is en van wie, plus het stuknummer); E1.8 gebruikt de vier netwerklagen. Ik leer hier geen echte adressen, namen of routes: tussenstations kiezen in het spel zelf een buur. De woorden protocol, DNS, IP en HTTP komen niet voor.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. **uitleggen** waarom een bericht in genummerde pakketjes met Aan en Van door een netwerk gaat (begrijpen). Je laat het zien door op te schrijven wat Aan, Van en het stuknummer elk oplossen;
2. **beschrijven** wat de ontvanger doet bij een verloren pakketje of een verkeerde volgorde (begrijpen). Je laat het zien door bij "pakketje 2 van 5 mist" op te schrijven wat de ontvanger doet;
3. de vier netwerklagen **noemen** (toepassing, transport, internet, verbinding) en bij een klus de juiste laag aanwijzen (onthouden). Je laat het zien door de vier lagen met elk één klus op te schrijven en bij een situatie de laag te kiezen.

Waarom dit ertoe doet: elke foto, elk bericht en elke video die je ontvangt is eerst in stukjes door het netwerk gegaan. Wie dat snapt, snapt ook waarom beeld soms hapert en waarom een foto toch heel aankomt.

De doelen komen op slide 7, na het spel. Dat is een bewuste keuze: de leerlingen ontdekken eerst zelf dat een stukje een buitenkant nodig heeft en dat de ontvanger een gemist stuk opnieuw moet vragen. Daarna geef ik het een naam en zeg ik wat ze ermee gaan kunnen. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over de drie lagen | Schrijft een letter, steekt het bordje op |
| 0:04 | Ontdekken, ronde 1 | 3 | Deelt kaarten en strookjes uit, laat spelen zonder in te grijpen | Speelt in een groepje van zeven, strookjes met alleen woorden |
| 0:07 | Ontdekken, ronde 2 | 4 | Geeft nieuwe strookjes en laat de buitenkant bedenken, speelt storm | Bedenkt de buitenkant, vraagt een gemist stuk opnieuw |
| 0:12 | Ontdekken, nabespreking | 5 | Schrijft op het bord wat de groepjes noemen | Zegt wat er op de buitenkant stond en waarom |
| 0:13 | De naam | 6 | Noemt pakketje en router | Schrijft de twee woorden op |
| 0:14 | Leerdoelen | 7 | Benoemt de drie doelen en het waarom | Luistert |
| 0:15 | Uitleg stap 1: de buitenkant | 8, 9 | Laat de buitenkant opbouwen, wisbordvraag | Voorspelt, antwoordt op controle 1 |
| 0:19 | Uitleg stap 2: eigen weg, verlies | 10, 11 | Laat vier pakketjes door het netwerk reizen, wisbordvraag | Voorspelt, antwoordt op controle 2 |
| 0:23 | Voordoen | 12 | Denkt hardop bij het in elkaar zetten van de zin | Kijkt, zegt de volgende stap mee |
| 0:26 | Uitleg stap 3: vier lagen | 13, 14 | Laat de lagen als dozen in dozen zien, wisbordvraag | Voorspelt, antwoordt op controle 3 |
| 0:29 | Uitleg stap 4: vijf en zeven lagen | 15 | Laat vier, vijf en zeven lagen naast elkaar zien | Zegt welke laag gesplitst wordt |
| 0:31 | Begeleide inoefening | 16, 17 | Ik doe, wij doen, jij doet met situaties | Werkblad opdracht 1, controle 4 |
| 0:36 | Zelfstandig werken | 18 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 19, 20 | Exit-ticket, vooruitblik | Vult briefje in |

Het langste stuk uitleg achter elkaar is stap 1 (slide 8) of stap 2 (slide 10): ongeveer 3 minuten, daarna doet de klas steeds iets (een wisbordvraag).

Tijden bij elkaar: 4 (voorkennis) + 3 (ronde 1) + 5 (ronde 2) + 1 (nabespreking) + 1 (naam) + 1 (doelen) + 4 (stap 1) + 4 (stap 2) + 3 (voordoen) + 3 (stap 3) + 2 (stap 4) + 5 (begeleid) + 10 (zelfstandig) + 4 (afsluiting) = 50 minuten.

Loopt de les uit: sla controle 2 (slide 11) over en kort het zelfstandig werken in tot 9 minuten; opdracht 3 wordt dan huiswerk. Sla het exit-ticket nooit over. Loopt het spel uit, stop ronde 1 na twee minuten: het gaat om de chaos, niet om het einde.

## Voorkennis activeren

**Slide 2, 4 minuten.** Eén ophaalvraag uit E1.1: in welke laag zit een chat-app? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: C (toepassingslaag).
- Wie B kiest (logische laag), verwart de app met het besturingssysteem (E1.4). Kort herhalen: het besturingssysteem beheert, de app gebruik je zelf.
- Wie A kiest (fysieke laag), denkt dat alles wat je ziet hardware is. Herhaal wat in de fysieke laag zit: alles wat je kunt aanraken.
- Wie D kiest, weet de lagen niet meer; laat slide 6 van E1.1 (de drie lagen) nog eens zien.
- Bij minder dan 80% goed herhaal ik in één minuut de drie lagen van E1.1 voor ik het spel start.
- E1.5 beloofde: bij veel foute antwoorden op vraag 1 van het exit-ticket ("Python is een andere taal" in plaats van "de processor kent alleen machinecode") ga ik nu één minuut terug naar de kleine machine van E1.3 en E1.5 voor ik het spel start.
- Tweede vraag, mondeling: "Je krijgt van een brief van vier bladzijden alleen de bladzijden 1, 2 en 4. Hoe merk je dat er één mist?" Goed: aan de nummers, bladzijde 3 ontbreekt. Dat is het idee dat vandaag terugkomt: de ontvanger moet zelf merken dat er iets niet klopt. Zegt een leerling "dat zie je zo", dan vraag ik waaraan; de nummers zijn het antwoord.
- Na de klik: "Die app zit in de toepassingslaag. Maar de foto moet naar een telefoon aan de andere kant van de stad. Hoe komt die daar?" Ik laat de vraag hangen; het spel is het antwoord.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 6 | Een stukje bericht heeft een buitenkant nodig; een gemist stuk vraag je opnieuw (zelf ontdekt, daarna de naam) | Geen echte adressen, geen woord protocol |
| 1 | 8 | De buitenkant heeft drie dingen: Aan, Van en het stuknummer | Hoe een adres er echt uitziet (E1.7) |
| 2 | 10 | Elk pakketje neemt zijn eigen weg, dus de volgorde klopt niet vanzelf en een pakketje kan verloren gaan | Hoe de routers de weg kiezen (E1.7), hoe het verlies precies ontdekt wordt |
| 3 | 13 | Het netwerk heeft vier lagen met elk één klus | Het woord protocol |
| 4 | 15 | Ons model is een vereenvoudiging: TCP/IP heeft vijf lagen (verbinding wordt datalink en fysiek), OSI zeven | Wat elke OSI-laag precies doet, protocollen per laag |

**Ontdekken (slide 3 tot en met 6, 10 minuten).** Het pakketjesspel met papier, in groepjes van zeven.

1. Per groepje een netwerkkaart op A3 (zie Materiaal): zeven plekken, Z (zender, Sam), O (ontvanger, Yara) en vijf tussenstations A tot en met E, met lijnen ertussen. Elke leerling staat bij een plek.
2. De zin: "Yara, kom vanavond om zeven uur eten bij mij, ik kook pasta". Twaalf woorden, vier strookjes van drie woorden.
3. **Ronde 1 (3 minuten).** Sam knipt de zin in vier strookjes en geeft ze door aan een buur op de kaart. Op de strookjes staan alleen woorden, tussenstations praten niet en schrijven niets bij. Verwachte uitkomst: tussenstations weten niet waarheen, strookjes blijven hangen of dwalen, en als er iets bij Yara komt, ligt het door elkaar. Ik grijp niet in. Daarna: "Wat ging er mis?"
4. **Ronde 2 (5 minuten).** Nieuwe strookjes. Nu mag Sam op de buitenkant schrijven wat hij wil. Tussenstations lezen de buitenkant en kiezen een buur die niet de vorige is. Storm: ik loop langs en pak per groepje één strookje weg. Yara mist dan iets en stuurt een strookje terug met "stuur stuk 3 opnieuw". Sam stuurt het nog eens. Ik zeg niet wat er op de buitenkant moet staan.
5. **Nabespreking (slide 5, 1 minuut).** "Wat stond er op de buitenkant?" Op het bord: Aan, Van, stuknummer (en "van 4"). Vragen: "Waarom Van?", "Kwamen de strookjes in dezelfde volgorde aan?", "Wat deed een tussenstation?" (lezen en doorgeven). Dan slide 6: zo'n stukje met buitenkant heet een pakketje, en een tussenstation heet in het echt een router.

**Verbinding:** op slide 13 leg ik de vier netwerklagen naast de drie lagen van E1.1 (de app is de toepassingslaag, wifi en kabel zijn de fysieke laag), en het voordoen van slide 12 koppel ik aan de laag transport (van vorige stap naar nieuwe stap).

**Vijf en zeven lagen (slide 15, 2 minuten).** Aansluiting op het examenprogramma (SLO-handreiking, E1): "de TCP/IP-architectuur kent vijf lagen en de OSI-architectuur zelfs zeven". Ons model met vier lagen blijft het werkmodel; slide 15 zet het naast de twee officiële modellen op één raster. Klik 1: bij TCP/IP is de laag verbinding gesplitst in datalink (afspraken tussen twee buren) en fysiek (kabel of radiosignaal). Klik 2: bij OSI is de toepassing gesplitst in toepassing, presentatie en sessie, en heet internet daar netwerk. De leerlingen hoeven presentatie en sessie niet uit te leggen, alleen de drie modellen naast elkaar te kunnen zetten. Controle: "In welke laag van TCP/IP zit het wifi-signaal?" (fysiek). De twee minuten gaan van het zelfstandig werken af (12 naar 10 minuten). Onderdeel: component `LagenModellen.vue` (nieuw, met een eigen pagina op /vis/); `LagenReis.vue` is niet veranderd.

**Demo's (slide 8, 10 en 13).** De klas voorspelt eerst: op slide 8 welke drie dingen op de buitenkant staan, op slide 10 welk pakketje het eerst aankomt, op slide 13 wie het bericht in stukken knipt. Ik zeg waarop ze letten: op slide 8 op elke regel die erbij komt, op slide 10 op de weg per pakketje en op slide 13 op de klus per laag. Daarna verklaart een leerling het verschil met zijn voorspelling.

Ik zeg tot slide 6 niets over pakketjes, routers of lagen. Vragen die helpen: "Hoe wist Yara welk strookje eerst kwam?", "Wat gebeurde er met het strookje dat de storm pakte?"

## Voordoen (hardop denken)

**Slide 12, 3 minuten.** De vraag: wat doet Yara met de pakketjes 4, 2 en 1? Eén klik per denkstap. Voor klik 1 vraag ik de klas: "Wat is het eerste dat jullie zouden doen?"

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Dit heb ik: 4, 2 en 1. Hoe ze aankwamen zegt niets over de volgorde van de zin. Ik leg ze eerst op nummer." |
| 2 | "Nu kijk ik welk vakje leeg is. Vakje 3. Stuk 3 mist. Ik ga nog niet lezen, want de zin zou niet kloppen." |
| 3 | "Ik stuur Sam een bericht: stuur stuk 3 opnieuw. Alleen dat ene stuk, niet alles." |
| 4 | "Stuk 3 is er. Alle vier de vakjes zijn vol." |
| 5 | "Pas nu lees ik van 1 tot en met 4: Yara, kom vanavond om zeven uur eten bij mij, ik kook pasta." |

Na klik 5: "Ordenen, een gat zien en opnieuw vragen: dat is één klus. Welke laag doet die? Dat is de volgende stap."

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Een pakketje heeft alleen Aan en Van. Wat kan Yara niet? | A (de stukjes op volgorde zetten) | 1 | Slide 8 nog een keer, klik 4 apart: wat gaat er mis zonder dit regeltje? |
| 2 | 11 | Aangekomen: 4, 2, 1. Wat doet Yara? | D (stuk 3 opnieuw vragen) | 2 | Slide 10, klik 5 tot 9 nog een keer; vraag wat Sam de tweede keer stuurde |
| 3 | 14 | Welke laag knipt een bericht in genummerde stukjes? | B (transport) | 3 | Slide 13, klik 2 nog een keer: wat staat er op de buitenkant van deze laag? |
| 4 | 17 | Een pakketje gaat over wifi. Welke laag? | D (verbinding) | 3 | Opdracht 1e en 1f eerst klassikaal; zelfstandig werken met twee minuten inkorten |

**Begeleide inoefening (slide 16 en 17, 5 minuten), werkblad opdracht 1.**

- Ik doe situatie a: "Een browser is een programma dat ik zelf gebruik. Dus toepassing."
- Wij doen b en c: de klas zegt voor, ik schrijf. Bij c: "Wat staat er op de buitenkant? Aan en Van. Dat zet de laag internet erop."
- Jij doet d op het wisbordje (controle 4); daarna klik ik het antwoord. Wie klaar is, begint aan e en f.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord B: leest "Van" niet; Van staat er wel op. Laat de buitenkant opnoemen.
- Moment 1, antwoord C: denkt aan geheimhouding in plaats van aan wat er op de buitenkant moet staan. Terug naar slide 8.
- Moment 1, antwoord D: verwart aankomen met compleet zijn. Aankomen kan altijd, maar Yara weet niet of alles er is.
- Moment 2, antwoord A: vertrouwt op gokken. Vraag: "Zou je raden bij ik kook ..?" Een gok kan fout zijn.
- Moment 2, antwoord B: leest door ondanks het gat, de zin klopt dan niet meer (zie opdracht 2c).
- Moment 2, antwoord C: stuurt te veel opnieuw. Alleen wat mist.
- Moment 3, antwoord A: denkt dat de app dat doet. De app maakt het bericht, meer niet.
- Moment 3, antwoord C: verwart nummers met adressen. Internet zet Aan en Van erop, transport het stuknummer.
- Moment 3, antwoord D: denkt aan kabel of wifi.
- Moment 4, antwoord A: denkt aan wat er op het scherm komt, niet aan wat het pakketje doet.
- Moment 4, antwoord B: denkt aan het knippen en tellen, dat was de vorige stap.
- Moment 4, antwoord C: verwart de route kiezen (internet) met één stap over wifi (verbinding).

## Zelfstandig werken

**Slide 18, 10 minuten.** Alleen starten als moment 3 en 4 goed gingen. Anders eerst opdracht 1e en 1f klassikaal doen en het zelfstandig werken inkorten tot 7 minuten. Er is geen computer nodig. De eerste minuut gaat naar uitdelen en opstarten.

De instructie telt mee in de tien minuten en staat ook op de slide:

- Wat: havo opdracht 1e, 1f, 2 en 3; vwo opdracht 2, 3 en 4.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: twaalf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Opdracht 5 en 6 doe je thuis.
- Klaar: havo opdracht 4, vwo opdracht 5.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 1e, 1f | vastzetting | Nog twee situaties koppelen aan een laag | in de les | overslaan | 2 |
| 2 | vastzetting | De zin weer in elkaar zetten, een gemist stuk vinden | in de les | in de les | havo 4, vwo 3 |
| 3 | verdieping | De kabel valt uit: een andere weg zoeken | in de les | in de les | havo 4, vwo 3 |
| 4 | verdieping | Kleine of grote pakketjes? (rekenen) | extra | in de les | 5 |
| 5 | synthese | Thuis een zin in stukken knippen | huiswerk | huiswerk | 8 (thuis) |
| 6 | verdieping | Bevestigingen | niet | huiswerk | 6 (thuis) |

Telt per route: havo 2 + 4 + 4 = 10 minuten, vwo 3 + 3 + 5 = 11 minuten, plus 1 minuut voor uitdelen en terug naar je plek.

**Huiswerk:** havo opdracht 5 (ongeveer 8 minuten); vwo opdracht 5 en 6 (ongeveer 14 minuten). Opdracht 4 is voor de havo-leerling die klaar is extra.

Wie bij moment 3 of 4 fout had, werkt de eerste minuten met mij aan opdracht 1e en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 vraag ik "Hoe controleer je dat?", bij opdracht 3 "Wat is je volgende stap?".

## Afsluiting (exit-ticket)

**Slide 19, 3 minuten, slide 20 de vooruitblik.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Waarom heeft een pakketje een buitenkant? (doel 1)
2. Pakketje 2 van 5 mist. Wat doet de ontvanger? (doel 2)
3. Noem de vier netwerklagen en één klus. (doel 3)
4. Wat snap je nog niet helemaal?

Na de les noteer ik per antwoord het percentage. Vraag 2: alleen stuk 2 opnieuw vragen … % goed, alles opnieuw … %, raden of doorlezen … %, anders … %. Is bij vraag 2 minder dan 80% goed, dan stel ik aan het begin van E1.7 bij de ophaalvraag één extra mondelinge vraag: "Een stuk mist. Wat vraagt de ontvanger opnieuw?" Is vraag 3 onder de 80%, dan vraag ik er in E1.7 één keer om de vier lagen te noemen.

Slide 20 is de vooruitblik: in het spel kozen tussenstations zelf een buur. Hoe doet een echte router dat, en hoe ziet een adres er echt uit? E1.7 gaat daar over.

## Differentiatie havo/vwo

- **Havo:** het spel, de buitenkant, het opnieuw vragen en de vier lagen herkennen (vastzetting en verdieping). Opdracht 2 en 3 zijn de kern; opdracht 4 is extra voor wie klaar is.
- **Vwo:** opdracht 4 (verdieping) rekent met de afweging tussen kleine en grote pakketjes (veel buitenkant tegen duur verlies). Huiswerkopdracht 6 over bevestigingen en dubbele pakketjes laat zien dat het stuknummer ook een dubbele ontvangst herkent.
- **Sneller klaar (beide):** opdracht 5, thuis een zin in stukken knippen.
- **Meer steun nodig:** opdracht 1 met de tabel van de vier lagen ernaast en bij opdracht 2 eerst alleen de stukken op nummer leggen.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Pakketje | pakketje | Een stukje van een bericht met een buitenkant (Aan, Van, stuknummer) | "Stuk 2 van 4: eten bij mij" met Aan en Van | Het hele bericht in één keer |
| Router | router | Een tussenstation dat een pakketje doorgeeft aan een buur (in het spel: tussenstation) | Station C in het spel | De zender of de ontvanger |
| Netwerklaag | laag | Eén van de vier lagen (toepassing, transport, internet, verbinding) met elk één klus | Transport knipt en telt de stukken | De fysieke laag van E1.1 |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een bericht reist als één geheel | Ronde 1, of de ophaalvraag van E1.7 | Eerst het spel laten spelen, dan pas de naam (slide 3 tot 6) | Slide 10: vier pakketjes, vier wegen | Hypothese |
| Wat het eerst vertrekt, komt het eerst aan | Voorspelling bij slide 10 is 1 | Eerst laten voorspellen, dan klikken | Klik 3: pakketje 4 is er eerst, 3 is verloren | Hypothese |
| Bij verlies moet alles opnieuw | Antwoord C bij moment 2 | Op slide 12 hardop "alleen dat ene stuk" zeggen | Slide 12: alleen stuk 3 | Hypothese |
| Een stuk dat mist valt niet op | Antwoord A of B bij moment 2 | Het stuknummer "van 4" op de buitenkant laten bedenken (ronde 2) | Opdracht 2c: de zin klopt niet meer | Hypothese |
| De netwerklagen zijn de drie lagen van E1.1 | Leerling zet "transport" bij "logische laag" en stopt | De vier lagen eerst los noemen, dan pas naast E1.1 leggen (slide 13) | Naast elkaar: de app is de toepassingslaag van E1.1, wifi en kabel zijn fysieke laag, transport en internet zijn software in de logische laag | Hypothese |
| Internet en verbinding zijn hetzelfde | Antwoord C bij moment 4 | Per laag één klus laten opschrijven (slide 13) | Internet kiest de weg, verbinding brengt het één stap verder | Hypothese |
| Elk tussenstation kent de hele weg | Vraag in de les | In het spel mag een station alleen aan een buur geven | Het kent alleen zijn buren (dat onderzoekt E1.7) | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- E1.6` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften (controlemomenten voor alle drie de doelen), briefjes voor het exit-ticket.
- Per groepje van zeven: een netwerkkaart op A3 (dient doel 1 en 2: de klas ontdekt de buitenkant en het opnieuw vragen) met zeven plekken en deze lijnen: Z-A, Z-B, A-C, B-C, A-D, B-E, C-D, C-E, D-O, E-O (Z is zender Sam, O is ontvanger Yara, A tot en met E tussenstations). Leerlingen staan bij hun plek en mogen strookjes alleen geven langs een lijn. Bij groepen van minder dan zeven: tussenstations doen er twee.
- Vier strookjes (doel 1 en 2) met de woorden "Yara, kom vanavond", "om zeven uur", "eten bij mij" en "ik kook pasta", een tweede set voor ronde 2 en losse strookjes om op te schrijven. De docent heeft een paar "stormkaartjes" (gewoon papier, dient doel 2) om een strookje mee weg te halen.
- Feiten voor de docent: dat een bericht in stukjes met een buitenkant over het internet gaat, is waar en de vier-lagen-indeling (toepassing, transport, internet, verbinding; in sommige Nederlandse leermiddelen heet verbinding "netwerktoegang") is gebruikelijk. De bekende naam in de literatuur is het TCP/IP-model (bron: R. Braden (1989), Requirements for Internet Hosts — Communication Layers, RFC 1122, sectie 1.1.3 (rfc-editor.org), https://www.rfc-editor.org/rfc/rfc1122, geraadpleegd 2026-12-08). Ik noem de afkortingen niet.
- Voor opdracht 5: papier en schaar. Er staan geen foutmeldingen of code in deze les, dus verschillen tussen Python-versies spelen niet.
- Slide 8, 10, 12 en 13 zijn click-driven (`<Pakketje>`, `<Verzending>`, `<Ontvangst>`, `<Inpakken>`): klik in het venster dat de klas ziet; terug en springen werkt.
