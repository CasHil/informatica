# Lesplan E1.1: Een computer in lagen

| | |
| --- | --- |
| **Code** | E1.1 |
| **Domein** | E Architectuur, subdomein E1 Decompositie |
| **Eindtermen** | E1 (structuur en werking van digitale artefacten uitleggen met de niveaulagen fysiek, logisch en toepassingen, hun componenten en de interactie daartussen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | C5.6 Gegevens als bestand: CSV, JSON en XML (laatste les van domein C; geen inhoudelijke voorkennis) |
| **Volgende les** | E1.2 Processor en geheugen |
| **Voorkennis** | een variabele is een vakje in het geheugen (D1.2); een programma is tekst die de computer uitvoert (D1.1) |

**Hand-over naar de volgende lessen.** Deze les legt de woorden vast die elke les van E1 en E2 gebruikt: **fysieke laag, logische laag, toepassingslaag**. E1.2 en E1.3 blijven helemaal in de fysieke laag. E1.4 werkt het besturingssysteem uit (de logische laag), E1.5 laat zien hoe een programma wordt vertaald, en E1.6 tot en met E1.8 behandelen het netwerk met een eigen indeling in vier lagen. E1.6 gaat ervan uit dat deze les zegt dat er "andere indelingen in lagen" bestaan: dat zeg ik op slide 5, meer niet. Ik neem aan dat de leerlingen nog niets over processor of geheugen hebben gehad in dit vak; ze kennen de woorden uit het dagelijks leven en uit D1.2 (geheugen als vakje).

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. voorbeelden van onderdelen en software **indelen** in de fysieke laag, de logische laag en de toepassingslaag (toepassen). Je laat het zien door bij elk voorbeeld de laag te noemen;
2. bij het opslaan in Word **aanwijzen** welke laag tussen Word en de opslagchip zit, omdat de vraag omlaag gaat en elke laag alleen met zijn buren praat (begrijpen). Je laat het zien door die laag te noemen;
3. bij een verandering (een nieuwe app, een update, meer geheugen) **bepalen** welke laag verandert (toepassen). Je laat het zien door die laag te noemen.

Waarom dit ertoe doet: een computer, een telefoon of een pinautomaat is te groot om in één keer te begrijpen. Wie het apparaat in lagen kan opdelen, weet bij een storing waar hij moet zoeken, en bij een verbetering wat hij moet vervangen. Dit is ook de taal waarmee de rest van het domein een app, een netwerk en een beveiligingsprobleem beschrijft.

De doelen komen op slide 7, na de stapel. Dat is een bewuste keuze: de leerlingen vinden de lagen eerst zelf, daarna geef ik ze een naam en zeg ik wat ze ermee gaan kunnen. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2, 3 | Ophaalvraag over variabele en geheugen, wisbordjes, daarna het overzicht | Schrijft een letter, houdt het bordje omhoog |
| 0:03 | Ontdekken | 4, 5 | Deelt kaartjes uit, laat de stapels onthullen | Legt in tweetallen twaalf kaartjes in een stapel, zegt waarom |
| 0:12 | De namen | 6 | Geeft de drie lagen hun naam | Schrijft de drie woorden op |
| 0:14 | Leerdoelen | 7 | Benoemt de doelen en het waarom | Luistert |
| 0:15 | Uitleg stap 1, controle 1 | 8 | Wisbordvraag over de camera-app | Schrijft, houdt het bordje omhoog |
| 0:17 | Voordoen, uitleg stap 2 | 9 | Speelt Opslaan door de lagen, denkt hardop | Voorspelt, zegt mee welke laag |
| 0:23 | Controle 2 | 10 | Wisbordvraag | Schrijft, houdt het bordje omhoog |
| 0:25 | Uitleg stap 3, controle 3 | 11, 12 | Laat zien dat één laag vervangen kan worden | Schrijft, houdt het bordje omhoog |
| 0:29 | Begeleide inoefening, controle 4 | 13 | Ik doe 1 en 2, wij doen 3 en 4 | Werkblad opdracht 2, laatste twee alleen |
| 0:35 | Zelfstandig werken | 14 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:45 | Afsluiting | 15, 16 | Exit-ticket, vooruitblik | Vult briefje in |

De tijden tellen op tot 50 minuten: 3 + 9 + 2 + 1 + 2 + 6 + 2 + 4 + 6 + 10 + 4 + 1 = 50.

Het langste stuk uitleg achter elkaar is het voordoen op slide 9: 6 minuten, waarin de klas voorspelt en bij elke klik de laag noemt.

**Loopt de les uit:** toon van slide 11 alleen de eerste en de derde regel (nieuw spel, meer werkgeheugen) en doe slide 12 meteen daarna; dat scheelt één minuut. Kort daarna het zelfstandig werken in tot opdracht 4 (havo en vwo), en laat opdracht 3 (havo) of 5 (vwo) vervallen. Sla controle 2 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit D1.2: waar staat `x = 5` in de computer? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (in het geheugen).
- Wie A kiest, verwart wat je ziet met wat er bewaard wordt. `print` laat de waarde zien, het geheugen bewaart hem.
- Wie C kiest, denkt aan het toetsenbord als plek. Het toetsenbord is invoer; de waarde moet daarna ergens bewaard worden.
- Wie D kiest, ziet Python als plek. Python is een programma dat draait; de 5 staat in het geheugen.
- Vervolgvraag, mondeling: "Is het geheugen iets wat je kunt vastpakken?" Ja, het is een chip. Daar open ik mee: een computer bestaat uit onderdelen die je kunt aanraken, en uit software die er niet te pakken is.
- Tweede vraag, mondeling, uit C4.1 (een eerdere unit): "Een byte heeft acht bits. Wat is het grootste getal dat erin past?" 255. Ik wacht minstens drie seconden en kies een leerling met een naamstokje. Wie dit niet weet, is C4.1 vergeten; dat is geen probleem voor deze les, maar ik noteer het voor E1.2, waar bits en bytes terugkomen in het geheugen.

**Slide 3, binnen dezelfde drie minuten.** Het overzicht, een halve minuut. Dit is de eerste les van unit E1 (en van domein E), dus de slide laat zien wat de unit oplevert: eerst deze drie lagen (E1.1), dan in de fysieke laag kijken (E1.2 en E1.3), dan het besturingssysteem en de vertaling van een programma (E1.4 en E1.5), en dan het netwerk met een eigen indeling in lagen (E1.6 tot en met E1.9). Het idee dat alles samenhangt: in elke les gebruiken we dezelfde manier van kijken, in lagen.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 4, 5 | Wat onderaan ligt, heeft niets anders nodig (zelf ontdekt) | Nog geen namen |
| 1 | 6, 8 | Drie lagen: fysiek, logisch, toepassing, met hun namen | Wat het besturingssysteem precies doet (E1.4) |
| 2 | 9 | Een vraag gaat omlaag, het antwoord omhoog, en elke laag praat alleen met zijn buren | Hoe de opslagchip bits schrijft |
| 3 | 11 | Eén laag vervangen betekent: de andere lagen blijven werken | Wat er misgaat als de nieuwe laag niet past |

**Ontdekken (slide 4 en 5, 9 minuten).**

1. Slide 4: ik deel per tweetal een set van twaalf kaartjes uit (werkblad, bijlage) en zeg alleen de regel: "Onderaan ligt wat niets anders nodig heeft. Bovenaan ligt wat alles eronder nodig heeft. Je mag rijen maken." Drie minuten.
2. Ik loop rond en vraag: "Heeft Minecraft Windows nodig, of Windows Minecraft?" en "Wat heeft Windows zelf nodig om te kunnen draaien?" Ik noem de woorden hardware, software en laag niet. Vraagt iemand wat een stuurprogramma is: "een klein programma dat weet hoe één onderdeel werkt, bijvoorbeeld de printer". Meer niet; de naam komt op slide 6.
3. Twee tweetallen laten hun stapel zien en zeggen waarom. Verwacht: sommigen maken twee rijen (onderdelen en programma's), anderen vier. Beide zijn bruikbaar.
4. Slide 5: ik klik de drie rijen open, van onderaf: klik 1 onderdelen die je kunt aanraken, klik 2 de rij daarboven, klik 3 de bovenste rij. Bij elke rij vraag ik: "Waarom ligt dit onder dat?" Een leerling zegt de drie rijen in eigen woorden.
5. Wie twee rijen had, vraag ik: "Wat is het verschil tussen Windows en WhatsApp?" Windows regelt de onderdelen en laat andere programma's draaien. WhatsApp doet iets voor jou. Zo komt de middelste rij.

De kaartjes: Processor, Scherm, Accu, Werkgeheugen (onderste rij); Windows, Android, iOS, Stuurprogramma printer (middelste rij); WhatsApp, Minecraft, Camera-app, Thonny (bovenste rij).

**De namen (slide 6, 2 minuten).** Ik lees de stapel van onder naar boven voor en geef de woorden. De omschrijvingen zijn bewust kort:

- **fysieke laag** (in het examenprogramma: fysiek): alles wat je kunt aanraken: werkgeheugen, processor, achtergrondgeheugen (opslag), rand- en netwerkapparaten zoals scherm en camera, en de verbindingen ertussen;
- **logische laag** (logisch): de software die de onderdelen aanstuurt en beheert: het besturingssysteem (met de stuurprogramma's), talen en compilers, het DBMS (het programma tussen een app en zijn gegevens) en het netwerk. Ik noem de vier alleen op; E1.4 (besturingssysteem en DBMS), E1.5 (talen en compilers) en E1.6 tot en met E1.9 (netwerk) werken ze uit;
- **toepassingslaag** (toepassingen): de programma's waar jij zelf mee werkt: toepassingsprogramma's, databases en webdiensten, dus apps, spelletjes, jouw eigen Python-programma's.

Ik zeg erbij dat "stuurprogramma" een klein programma is dat weet hoe één onderdeel bediend wordt (ook wel *driver*). Ik zeg ook één zin: "Er bestaan ook andere indelingen in lagen, bijvoorbeeld voor netwerken. Die komen later; deze drie gebruiken we steeds." De leerlingen schrijven de drie woorden op, want ze komen in elke les van dit blok terug.

**Verbinding:** op slide 9 zeg ik bij elke klik de laag uit de stapel van slide 5 (van weergave naar weergave: de rijen van de stapel worden de stappen van één actie). Bij Opslaan vraag ik ook: "Welke rij van onze stapel is dit?" Zo hangt de vorige les samen met deze: in C5.6 las je een bestand in, hier zie je wat er onder dat bestand zit.

## Voordoen (hardop denken)

**Slide 9, 6 minuten.** Ik speel "Opslaan in Word" door de lagen. Eén klik per denkstap. Voor klik 2 vraag ik: "Praat Word nu rechtstreeks met de opslagchip?" Twee leerlingen gokken. Dan klik ik.

Wat ik hardop zeg per klik (klik 0 is de beginstand):

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Ik typ een werkstuk in Word. Alles wat je nu ziet, gebeurt in de toepassingslaag." |
| 1 | "Ik klik op Opslaan. Word weet dat dit bestand bewaard moet worden. Maar Word weet niet hoe een opslagchip werkt." |
| 2 | "Dus Word vraagt het aan de laag eronder: het besturingssysteem. Dat is de logische laag. De vraag gaat omlaag." |
| 3 | "Het besturingssysteem weet hoe deze chip werkt en stuurt hem aan. Nu zijn we bij de fysieke laag." |
| 4 | "De chip schrijft de bits. Alleen hier verandert er echt iets in een onderdeel dat je kunt aanraken." |
| 5 | "Het antwoord gaat omhoog: gelukt. Eerst naar de logische laag." |
| 6 | "Dan naar Word. Word laat zien: opgeslagen. Jij hebt van al die lagen niets gemerkt." |

Vanaf klik 3 vraag ik de klas steeds: "In welke laag zijn we nu?" Ik zeg bij klik 2 en 6 dezelfde zin: "Elke laag praat alleen met de laag onder zich en de laag boven zich." Ik benoem expliciet dat Word nooit rechtstreeks met de chip praat.

**Demo: voorspellen, waarnemen, verklaren.** De klas voorspelt vóór klik 2 of Word rechtstreeks met de opslagchip praat. Ik zeg waar ze op moet letten: welke laag de vraag doorgeeft en in welke richting de pijl gaat. Na klik 6 verklaart een leerling, gekozen met een naamstokje, waarom Word nooit rechtstreeks met de chip praat; een tweede leerling zegt het in eigen woorden na.

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | In welke laag zit de camera-app? | C (toepassingslaag) | 1 | Twee voorbeelden op het bord (Spotify, de accu), dan opnieuw |
| 2 | 10 | Welke software praat met de opslagchip? | B (het besturingssysteem) | 2 | De reis van slide 9 nog eens afspelen, de klas noemt bij elke klik de laag |
| 3 | 12 | Een snellere processor: welke laag verandert? | A (de fysieke laag) | 3 | Slide 11 herhalen en bij elk voorbeeld vragen "wat blijft hetzelfde?" |
| 4 | 13 | Nummer 5 en nummer 3 van de pinautomaat: welke laag? | beide logische laag | 1 | Havo: opdracht 3 eerst klassikaal beginnen (de reis van de foto, stap 1 tot 3); vwo: slide 9 nog eens, de klas noemt de laag bij elke klik |

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A: de leerling verwart de camera met de camera-app. De camera is het onderdeel, de app het programma dat hem gebruikt.
- Moment 1, antwoord B: de leerling rekent alle software tot de logische laag. Ik vraag: "Werkt de camera-app direct met de camera, of via iets anders?"
- Moment 2, antwoord A: de leerling slaat de logische laag over. Dan ga ik terug naar de reis: "Waar ging de vraag naartoe na Word?"
- Moment 2, antwoord C: de leerling bedoelt de gebruiker. Jij zit boven de toepassingslaag en praat alleen met de app.
- Moment 2, antwoord D: het scherm is een onderdeel, geen software.
- Moment 3, antwoord D: de leerling denkt dat alles meeverandert. Vraag: "Moet je WhatsApp opnieuw installeren?" Nee, de app werkt gewoon sneller.
- Moment 3, antwoord B: het besturingssysteem gebruikt de processor, maar de processor zelf is een onderdeel. Antwoord C: de leerling bedoelt dat apps sneller worden; dat klopt voor de gebruiker, maar de verandering zit in het onderdeel.
- Moment 4, "fysiek" bij het stuurprogramma van de kaartlezer: de leerling ziet de naam "kaartlezer" en denkt aan het onderdeel. Het stuurprogramma is software.

**Begeleide inoefening (slide 13, 6 minuten), werkblad opdracht 2.** Een pinautomaat in drie lagen, zes onderdelen.

- Ik doe nummer 1 en 2 voor: "Een toetsenpaneel kan ik aanraken, dus fysieke laag." "Een menu waar de klant mee werkt: toepassingslaag."
- Wij doen nummer 3 en 4: de klas zegt de laag, ik schrijf op het bord. Bij nummer 3: "Het stuurprogramma is software die de kaartlezer aanstuurt, dus logische laag."
- Jij doet nummer 5 en 6 alleen. Daarna controle 4, schrijven en tonen: nummer 5 en nummer 3.

## Zelfstandig werken

**Slide 14, 10 minuten.** Begin pas als controle 3 en 4 goed gingen. Anders eerst opdracht 2 klassikaal afmaken en de tijd inkorten.

De instructie telt mee in de tien minuten en staat ook op de slide:

- Wat: havo opdracht 3 en 4; vwo opdracht 4 en 5.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: tien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Opdracht 6 is huiswerk.
- Klaar: opdracht 6.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 3 | vastzetting | De reis van een foto door de lagen (zes stappen ordenen en de laag erbij) | in de les | overslaan | 4 |
| 4 | vastzetting | Welke laag verandert? (zes situaties) | in de les | in de les | 5 havo, 4 vwo |
| 5 | verdieping | Redeneren: waarom lagen werken en wat ze kosten | extra | in de les | 5 |
| 6 | synthese | Een eigen apparaat in lagen | huiswerk | huiswerk | 10 |

In de tabel is opstarten meegeteld: de opdrachten zijn op papier, dus er is geen computer nodig. Havo: opdracht 3 en 4 in de les (9 minuten, 1 minuut ruimte). Vwo: opdracht 4 (4 minuten) en 5 (5 minuten), 1 minuut ruimte. Wie sneller klaar is, begint aan opdracht 6.

**Huiswerk:** opdracht 6, ongeveer 10 minuten, voor beide routes. Havo: wat in de les niet af kwam van opdracht 4 erbij (hoogstens 3 minuten). Vwo: wat niet af kwam van opdracht 5 erbij (hoogstens 4 minuten).

Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wie bij controle 3 of 4 onder de 80% zat, werkt de eerste minuten met mij aan opdracht 2 (de makkelijkste) en gaat daarna zelfstandig verder. Ik geef opmerkingen over de aanpak, geen cijfer: bij opdracht 3 vraag ik "Wat is je volgende stap?", bij opdracht 4 "Hoe controleer je dat?".

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Noem een voorbeeld uit elke laag (doel 1; bijvoorbeeld processor, Android, WhatsApp).
2. Word slaat een bestand op. Welke laag zit tussen Word en de opslagchip? (doel 2; de logische laag, het besturingssysteem)
3. Je koopt meer opslag. Welke laag verandert? (doel 3; de fysieke laag)
4. Wat snap je nog niet helemaal?

Na de les sorteer ik de briefjes op vraag 2 en noteer ik per antwoord het percentage. Vraag 2: goed (logische laag) … %, fout (geen of fysieke laag) … %. Vraag 1 en 3: goed … %, fout … %. Is minder dan 80% goed bij vraag 2, dan speel ik aan het begin van E1.2 de reis van slide 9 in één minuut opnieuw af (staat in het lesplan van E1.2 bij Voorkennis activeren).

Slide 16 is de vooruitblik: we hebben in de fysieke laag een blokje "processor" gezien zonder erin te kijken. Volgende les kijken we erin (E1.2).

## Differentiatie havo/vwo

- **Havo:** indelen in lagen en de reis van een actie volgen (opdracht 3 en 4). Geen vragen over waarom lagen bestaan of wat ze kosten.
- **Vwo:** dezelfde kern, maar in opdracht 5 redeneren: waarom WhatsApp op honderden verschillende telefoons werkt zonder dat de makers elke telefoon kennen (de logische laag verbergt de verschillen), waarom er een versie per besturingssysteem is, en wat het nadeel van extra lagen is.
- **Sneller klaar (beide):** opdracht 6, een apparaat naar keuze in lagen verdelen.
- **Meer steun nodig:** opdracht 2 nog eens, met de woorden van slide 5 erbij; of bij opdracht 3 eerst alleen de laag zoeken en daarna de volgorde.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Onderdelen die je kunt aanraken | fysieke laag | Alles wat je kunt aanraken | Processor, werkgeheugen, scherm | Windows |
| Software die de onderdelen aanstuurt | logische laag | Het besturingssysteem en de stuurprogramma's | Android, het stuurprogramma van de printer | WhatsApp |
| Programma's waar jij zelf mee werkt | toepassingslaag | De apps en programma's van de gebruiker | WhatsApp, een eigen Python-programma | De accu |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Software is één blok | Een leerling rekent alles wat geen onderdeel is tot "software" en ziet geen verschil tussen Windows en WhatsApp | De stapel van slide 5 eerst zelf laten maken | Slide 5: "Heeft WhatsApp Windows nodig, of Windows WhatsApp?" | Hypothese |
| Een app praat rechtstreeks met de hardware | Antwoord A bij controle 2 | Bij de reis eerst laten voorspellen (slide 9) | Slide 9: Word vraagt het besturingssysteem, nooit de chip | Hypothese |
| Een app en het onderdeel dat hij gebruikt zijn hetzelfde | Antwoord A bij controle 1 (camera en camera-app) | Bij elk voorbeeld zeggen of je het kunt aanraken | Onderdeel en programma naast elkaar op het bord | Hypothese |
| Een verandering in één laag verandert alles | Antwoord D bij controle 3 | Bij elk voorbeeld vragen "wat blijft hetzelfde?" (slide 11) | Slide 11: "Wat blijft hetzelfde?" | Hypothese |
| Lagen zijn plaatsen in de computer | Een leerling zoekt de logische laag "ergens in" het apparaat | Het woord "laag" steeds gebruiken als manier van beschrijven | Zeg het zo: lagen zijn een manier om te denken en te beschrijven, niet een plek | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- E1.1` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling (met kaartjes in de bijlage), en de [antwoorden](antwoorden.md).
- Per tweetal een set van twaalf kaartjes, uit de bijlage van het werkblad geknipt. Doel: de lagen zelf ontdekken (doel 1). Vooraf te knippen; reken op vijf minuten voorbereiding.
- Wisbordjes en stiften, briefjes voor het exit-ticket. De wisbordjes dienen de controlemomenten bij doel 1, 2 en 3.
- Geen computer nodig. Geen foutmeldingen in de les, dus geen verschil tussen Python-versies.
- Bron voor de drie lagen: subdomein E1 (Decompositie) in het examenprogramma informatica havo/vwo (examenblad.nl, examenjaar 2026) noemt letterlijk de niveaulagen "fysiek, logisch en toepassingen", zonder definities in de eindterm zelf. De SLO-handreiking werkt ze uit als fysieke laag (hardware en fysieke verbindingen), logische laag (besturingssysteem, programmeertalen/compilers, DBMS en netwerkprotocollen) en toepassingenlaag (toepassingsprogramma's, databases en webdiensten die diensten leveren aan de gebruiker of een ander systeem) (bron: SLO, Handreiking schoolexamen informatica havo/vwo (Subdomein E1: Decompositie), https://www.slo.nl/handreikingen/havo-vwo/handreiking-se-info-hv/, geraadpleegd 2026-12-08). In deze les gebruik ik korte omschrijvingen: fysiek (wat je kunt aanraken), logisch (software die de onderdelen aanstuurt) en toepassing (wat de gebruiker zelf gebruikt).
- Slide 5 en slide 9 hangen aan het kliknummer, dus terugklikken en direct springen werken.
