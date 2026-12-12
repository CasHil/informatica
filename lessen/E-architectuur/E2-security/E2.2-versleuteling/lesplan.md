# Lesplan E2.2: Versleuteling

| | |
| --- | --- |
| **Code** | E2.2 |
| **Domein** | E Architectuur, subdomein E2 Security |
| **Eindtermen** | E2 (enkele bedreigingen en veelgebruikte technische maatregelen benoemen en relateren aan architectuurelementen: hier versleuteling tegen afluisteren in de logische laag) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | E2.1 Wat kan er misgaan? Bedreigingen |
| **Volgende les** | E2.3 Wachtwoorden, hashes en andere technische maatregelen |
| **Voorkennis** | de drie eigenschappen vertrouwelijkheid, integriteit en beschikbaarheid en de drie lagen met de bedreiging afluisteren in de logische laag (E2.1); een pakketje reist via meerdere computers (E1.6); client en server (E1.8); rest bij deling, `%` (D1.4) |

**Lagen en HTTPS.** E1.8 voert HTTP in en noemt `https` alleen als naam van de afspraak; hier krijgt het zijn betekenis: HTTP met versleuteling erbij. Zoals in E2.1 (en E1.9) geldt: de laag van een bedreiging is de laag waar de zwakke plek zit. De meeluisteraar zit in de logische laag (de pakketjes onderweg, leesbaar voor wie meeluistert). Het versleutelen en ontsleutelen zelf gebeurt bij de browser en de server, dus in de toepassingslaag; de maatregel werkt bij de eindpunten, maar beschermt tegen een bedreiging in de logische laag. Dat zeg ik zo in de les en op het werkblad (opdracht 3b).

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een bericht met een Caesar-sleutel **versleutelen** en ontsleutelen (toepassen), en **uitleggen** waarom 25 sleutels te weinig is (begrijpen). Je laat het zien door een woord te versleutelen en in één zin te zeggen waarom een computer 25 sleutels zo kraakt;
2. **uitleggen** waarom het afspreken van een sleutel met een vreemde moeilijk is, en hoe een open slot (publieke sleutel) en een eigen sleutel (private sleutel) dat oplossen (begrijpen). Je laat het zien door te zeggen welke sleutel Sam stuurt en welke nooit;
3. op een schets van HTTPS **aanwijzen** wat een meeluisteraar op open wifi ziet en in welke laag hij zit (begrijpen). Je laat het zien door op te schrijven wat hij ziet, met eigenschap en laag.

Waarom dit ertoe doet: elke keer dat je inlogt, betaalt of een chat opent, reizen je gegevens over computers van anderen. Versleuteling is de reden dat meekijken dan niets oplevert. Het is de technische maatregel bij de bedreiging afluisteren uit E2.1.

De doelen komen op slide 7, na het raadspel. Dat is bewust: de klas vindt eerst zelf dat het geheim in de sleutel zit en niet in de methode. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over afluisteren (controle 1) | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4, 5 | Caesar-briefje, daarna een onderschept briefje, dan de schijf | Versleutelt, ruilt, kraakt een briefje in tweetallen |
| 0:12 | Uitleg stap 1 | 6 | De sleutel is het geheim, niet de methode | Luistert, zegt het na |
| 0:13 | Leerdoelen | 7 | Noemt de doelen en het waarom | Luistert |
| 0:14 | Controle van begrip | 8 | Wisbordvraag (controle 2) | Schrijft, steekt op |
| 0:15 | Uitleg stap 2 | 9 | Voorspelrij: hoeveel sleutels zijn genoeg | Schrijft een gok, kijkt |
| 0:18 | Uitleg stap 3 | 10, 11 | Het sleutelprobleem, wisbordvraag (controle 3) | Denkt in tweetallen, schrijft, steekt op |
| 0:21 | Voordoen, uitleg stap 4 | 12, 13, 14 | Het hangslot, de twee namen, wisbordvraag (controle 4) | Voorspelt, schrijft, steekt op |
| 0:29 | Uitleg stap 5 | 15, 16 | HTTPS in één beeld, wisbordvraag (controle 5) | Voorspelt, schrijft, steekt op |
| 0:33 | Begeleide inoefening | 17 | Ik doe, wij doen, jij doet (controle 6) | Werkblad opdracht 1 |
| 0:37 | Zelfstandig werken | 18, 19 | Loopt rond, begint bij de twijfelaars; vwo-uitleg op slide 19 | Werkblad, eigen route |
| 0:45 | Afsluiting | 20, 21 | Exit-ticket, vooruitblik | Vult briefje in |

Totale tijd: 3 + 9 + 1 + 1 + 1 + 3 + 3 + 8 + 4 + 4 + 8 + 4 + 1 = 50 minuten (de minuten staan in de sprekersnotities per slide).

Het langste stuk uitleg achter elkaar is het hangslot op slide 12: 5 minuten, na 30 seconden denken voor de klas en met een klik per denkstap.

**Loopt de les uit:** slide 9 (hoeveel sleutels zijn genoeg) vervalt; de rekenopdracht staat op het werkblad (opdracht 6, dan huiswerk voor iedereen). Daarna kort ik het zelfstandig werken in tot opdracht 3a tot en met 3c. De vwo-slide en het exit-ticket gaan nooit weg.

**Aansluiting op het examenprogramma (SLO-handreiking, E2).** De handreiking noemt symmetrische en asymmetrische (public key) encryptie en onloochenbaarheid. Op slide 6 krijgt "dezelfde sleutel aan beide kanten" de naam symmetrische versleuteling, op slide 13 krijgt het open slot met de private sleutel de naam asymmetrische versleuteling. In de sprekersnotities van slide 13 staat ook de digitale handtekening (onderteken met de private sleutel, controleer met de publieke): dat is onloochenbaarheid uit E2.1. Geen extra slides of tijd; leerlingen hoeven de twee woorden alleen te kennen.

## Voorkennis activeren

**Slide 2, 3 minuten (controle 1).** Een vreemde leest mee op open wifi: welke eigenschap? Iedereen schrijft een letter en steekt op mijn teken tegelijk op.

- Goed antwoord: C, vertrouwelijkheid.
- Wie A kiest, denkt dat meelezen het bericht blokkeert. Wie B kiest, vergeet dat er niets veranderd is.
- Vervolgvraag, mondeling: "In welke laag zit het meekijken?" (logische laag, de pakketjes onderweg). "Wat kun je eraan doen, zonder de wifi te veranderen?" Ik laat twee antwoorden komen en zeg: "Dat doen we vandaag."
- Ophaalvraag uit een eerdere unit (D1.4), mondeling: "Wat geeft `29 % 26` in Python?" Goed: 3, de rest bij delen door 26. Ik wacht minstens drie seconden, kies de leerling met een naamstokje en laat een tweede leerling het antwoord in eigen woorden herhalen. Zegt iemand 1 (het gedeelde aantal keren), dan is `%` nog niet vast: ik laat zien dat 29 min één keer 26 gelijk is aan 3. Ik heb dit straks nodig bij het doorlopen na de Z (`% 26`).

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen doet de leerling iets.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Een geheimschrift kraak je door de sleutel te vinden (zelf ontdekt) | Nog geen namen |
| 1 | 6 | De sleutel is het geheim, niet de methode; één sleutel voor versleutelen en ontsleutelen | Nog niet waarom 25 sleutels te weinig zijn |
| 2 | 9 | Hoe meer sleutels, hoe langer proberen duurt (voorspelrij) | Geen AES van binnen |
| 3 | 10, 11 | Het sleutelprobleem: hoe spreek je een sleutel af met een vreemde | Nog geen oplossing |
| 4 | 12, 13 | Publieke en private sleutel (hangslot) | Niet hoe zo'n slot in getallen werkt; dat is alleen vwo |
| 5 | 15 | HTTPS is HTTP met dit slot, plus een snelle sessiesleutel | Geen certificaten, geen TLS-details |

Stap 2 is de laagste prioriteit: bij uitlopen vervalt hij (zie boven). Vijf stappen is veel voor één les; daarom houdt elke stap één slide en één controle.

**Ontdekken (slide 3 tot en met 5, 9 minuten).**

1. Slide 3, 3 minuten: iedereen kiest een woord van hoogstens zes letters (geen echte naam of wachtwoord), schuift elke letter 3 plekken op met de alfabetstrook van het werkblad, en ruilt met de buurman of buurvrouw. Die ontsleutelt. Ik zeg: "Het lukte omdat je wist dat het 3 was."
2. Slide 4, 4 minuten: een onderschept briefje (`DL LALU WPGGH IPQ ZHT`) zonder de sleutel. De klas is de juf en kraakt het in tweetallen. Wie vastloopt: "Welke letter komt het vaakst voor, en welke letter is in het Nederlands het vaakst?" (L en E, dus 7). Antwoord: WE ETEN PIZZA BIJ SAM.
3. Slide 5, 2 minuten: `CijferSchijf`. Ik klik "Sleutel plus 1" en de klas zegt telkens leesbaar of niet. Daarna "Probeer alle 25": een computer doet dit in een fractie van een seconde.

Vragen die helpen: "Wat moest de juf weten?" (niet de methode, wel het getal), "Hoeveel pogingen zijn er hoogstens?" (25).

**Verbinding:** op slide 15 koppel ik het hangslot van slide 12 aan HTTP uit E1.8 (HTTPS is HTTP met dit slot erbij, van weergave naar weergave), en de meeluisteraar aan de bedreiging afluisteren uit E2.1.

## Voordoen (hardop denken)

**Slide 12, 5 minuten (hangslot).** Eerst voorspellen: "Hoe kan Noor Sam iets sturen dat alleen Sam open kan maken, zonder dat ze iets geheims afspreken?" Dertig seconden denken, dan één klik per denkstap.

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Sam heeft een slot en een sleutel. De sleutel blijft bij hem, altijd." |
| 1 | "Sam stuurt het open slot naar Noor. De meeluisteraar ziet het slot ook. Wat kan hij ermee? Niets: een open slot sluit alleen af." |
| 2 | "Noor stopt haar bericht in een kistje en klikt het slot dicht. Nu kan zelfs Noor het niet meer open krijgen." |
| 3 | "Het kistje reist. De meeluisteraar ziet het kistje, maar hij heeft Sams sleutel niet." |
| 4 | "Sam gebruikt zijn sleutel. Alleen Sam kan het open maken." |

De klas voorspelt hoe Noor iets kan sturen dat alleen Sam opent. Ze let erop wat de meeluisteraar bij elke klik ziet. Een leerling verklaart waarom het open slot de meeluisteraar niets oplevert.

**Slide 15, 3 minuten (HTTPS).** Eerst voorspellen bij klik 0: "Wat ziet de meeluisteraar bij gewoon HTTP?" (alles, ook het wachtwoord, hier een verzonnen wachtwoord). Per klik: "De server geeft zijn open slot. De browser verzint een sessiesleutel, stopt hem in een kistje en stuurt het. De server opent het. Nu hebben beide dezelfde sleutel en gaat alles versleuteld." Waarom niet het slot voor alles: een sessiesleutel is veel sneller. Het slotje in de adresbalk betekent HTTPS. De klas let per klik op wat er op de lijn staat. Een leerling verklaart waarom na klik 4 niets leesbaar is.

Code komt in de les niet op het scherm: opdracht 5 (Caesar in Python) is huiswerk en gaat van traceren (a en b) naar schrijven (c en d).

## Begeleide inoefening en controle van begrip

Zes controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Na elke vraag wacht ik minstens drie seconden. Bij een mondelinge vraag kies ik de leerling met een naamstokje, en "zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | Vreemde leest mee op open wifi: welke eigenschap? | C (vertrouwelijkheid) | voorkennis | Kaartjes van E2.1 slide 5 hardop herhalen |
| 2 | 8 | Sleutel 4: wat wordt BAL? | A (FEP) | 1 | Nog één woord op het bord met de alfabetstrook |
| 3 | 11 | Wie heeft het sleutelprobleem? | C (jij en een webshop) | 2 | Vraag: "Kun je de sleutel in de pauze afspreken?" |
| 4 | 14 | Wat mag de meeluisteraar zien zonder dat het onveilig wordt? | B (het open slot) | 2 | Slide 12 terug naar klik 0; de klas zegt voor wat hij ziet |
| 5 | 16 | Open wifi, HTTPS: wat ziet de meeluisteraar? | D (alleen dat je met een server praat) | 3 | Slide 15, klik 0 naast klik 4 |
| 6 | 17 | `OSQ REEV HI OERXMRI` met sleutel 4: eerste twee woorden | KOM NAAR | 1 | Nog één woord op het bord, daarna pas zelfstandig |

Wat de foute antwoorden betekenen:

- Moment 1, A: de leerling denkt dat meelezen het bericht blokkeert. B: er is niets veranderd.
- Moment 2, B (XWH): de leerling schuift terug in plaats van vooruit (ontsleutelt). C (CBM) is sleutel 1; D (EDO) is sleutel 3, de sleutel van het eerste briefje.
- Moment 3, A of B: bij mensen die elkaar zien kun je de sleutel afspreken. D: "het is opgelost" klopt, maar met het idee van de volgende slides.
- Moment 4, A: private en publieke sleutel zijn verwisseld. C: het bericht zonder kistje is niet veilig. D: de leerling denkt dat alles geheim moet zijn; het slot is juist openbaar.
- Moment 5, A of C: de leerling denkt dat HTTPS alleen het wachtwoord beschermt of dat de inhoud nog te zien is. B: de naam van de pagina; dat hangt af van de uitvoering, de eerlijke vereenvoudiging is "dat je met een server praat".
- Moment 6: wie het eerste woord fout heeft, schuift de verkeerde kant op of telt een letter mis.

**Begeleide inoefening (slide 17, 4 minuten), werkblad opdracht 1.**

- Ik doe: `RTWLJS` ontsleutelen met sleutel 5. Ik zeg: "Ontsleutelen is terug schuiven, want de sleutel is met vooruit schuiven gemaakt. R min 5 is M, T min 5 is O." Antwoord MORGEN.
- Wij doen: `GEHEIM` versleutelen met sleutel 3. De klas zegt de letters en ik schrijf ze op. Antwoord JHKHLP.
- Jij doet (controle 6): op het wisbordje de eerste twee woorden van `OSQ REEV HI OERXMRI` met sleutel 4. Antwoord KOM NAAR (DE KANTINE).

## Zelfstandig werken

**Slide 18, 8 minuten.** Begin pas als controle 6 goed ging. Ging die niet goed, doe dan eerst nog een woord op het bord en kort het zelfstandig werken in tot opdracht 3a tot en met 3c. Geen computer in de les.

De instructie telt mee in de acht minuten en staat ook op de slide:

- Wat: havo opdracht 2 en 3 (a tot en met c); vwo opdracht 4a en 4b. Opdracht 5 en 3d zijn huiswerk. Een rekenmachine mag.
- Hoe: alleen. De eerste twee minuten krijgt niemand hulp van mij: de havo-groep werkt zelf, de vwo-groep luistert naar slide 19.
- Hoe lang: acht minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat huiswerk heet, doe je thuis.
- Klaar: opdracht 2d of een begin met opdracht 5.

| Opdracht | Soort | Inhoud | Havo | Vwo | Tijd |
| --- | --- | --- | --- | --- | --- |
| 2a tot en met 2c | vastzetting | Een briefje kraken met letterfrequentie | in de les | overslaan | 4 minuten |
| 2d | synthese | Zelf een briefje maken en laten kraken | extra | overslaan | |
| 3a tot en met 3c | vastzetting | HTTP en HTTPS: wat ziet de meeluisteraar, laag, bedreiging | in de les | huiswerk | 3 minuten |
| 3d | verdieping | Gestolen laptop met versleutelde schijf | huiswerk | huiswerk | 3 minuten |
| 4a en 4b | vastzetting | Een sleutel afspreken met getallen (Daan en Yara) | niet | in de les | 4 minuten |
| 4c en 4d | verdieping | De meeluisteraar vindt het geheim; waarom werkt dat bij echte getallen niet | niet | huiswerk | 10 minuten |
| 5 | synthese | Caesar in Python | huiswerk | huiswerk | 15 minuten |
| 6 | verdieping | Hoeveel sleutels? Rekenen met machten | extra | extra | 10 minuten |

De eerste minuut gaat op aan opstarten (opdracht opzoeken, alfabetstrook pakken). Havo: 1 + 4 + 3 = 8. Vwo: 1 + 2 (ik leg slide 19, `DhSpoor`, uit terwijl havo al zelf met opdracht 2 begint) + 4 (opdracht 4a en 4b) + 1 ruimte = 8.

Wie bij moment 5 of 6 onder de 80% bleef, werkt de eerste minuten met mij aan de makkelijkste opdracht, opdracht 2a, en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 en 4 vraag ik "Wat is je volgende stap?", bij opdracht 3 "Hoe controleer je dat?".

**Huiswerk:** opdracht 5 (computer, ongeveer 15 minuten) en 3d (ongeveer 3 minuten) voor beide routes. Vwo erbij: 3a tot en met 3c (3 minuten) en 4c en 4d (ongeveer 10 minuten). Havo totaal ongeveer 18 minuten, vwo ongeveer 31 minuten. Opdracht 6 is extra (10 minuten). Vervalt slide 9 omdat de les uitloopt, dan is opdracht 6 voor iedereen huiswerk en mag opdracht 5 vervallen als hij niet af is.

## Afsluiting (exit-ticket)

**Slide 20, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Waarom is een Caesar-code met 25 sleutels niet veilig? (doel 1; een computer probeert ze alle 25 in een fractie van een seconde)
2. Welke sleutel stuurt Sam wel en welke nooit? (doel 2; de publieke wel, de private nooit)
3. Wat ziet een meeluisteraar op open wifi bij HTTPS? Welke eigenschap en laag? (doel 3; onleesbare tekens en dat je met een server praat; vertrouwelijkheid, logische laag)
4. Wat snap je nog niet helemaal?

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … %. Vraag 2: goed … %, fout … %. Vraag 3: goed … %, eigenschap fout … %, laag fout … %. Is bij vraag 3 minder dan 80% goed, dan begin ik E2.3 met één minuut HTTPS en de laag.

Slide 21 is de vooruitblik: een site moet je wachtwoord kunnen controleren. Moet hij het dan ook bewaren? Dat is E2.3.

## Differentiatie havo/vwo

- **Havo:** een Caesar-briefje kraken met letterfrequentie (opdracht 2), HTTP en HTTPS vergelijken en de laag benoemen (opdracht 3). Het hangslot is een beeld; geen getallen.
- **Vwo:** een Diffie-Hellman met kleine getallen onder de 30 (opdracht 4, slide 19): twee mensen spreken openlijk een gedeeld getal af terwijl een meeluisteraar alles hoort. Het gedeelde getal komt uit door (g^a)^b = (g^b)^a. Bij p = 23 is het geheim te vinden door te proberen; bij echte getallen niet. Dit is een andere oplossing voor hetzelfde sleutelprobleem dan het hangslot; moderne HTTPS gebruikt deze aanpak. Geen volledige uitleg van RSA of TLS.
- **Sneller klaar (beide):** opdracht 2d of een begin met opdracht 5.
- **Meer steun nodig:** opdracht 1 nog een keer met de alfabetstrook, letter voor letter.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| De sleutel | sleutel | Het getal dat bepaalt hoe een bericht wordt versleuteld en ontsleuteld | Sleutel 7 bij het briefje van de juf | De methode: 'schuif elke letter op' |
| Het open slot | publieke sleutel | De sleutel die iedereen mag hebben, ook de meeluisteraar | Het open slot dat Sam naar Noor stuurt | De sleutel van Sam |
| Sams sleutel | private sleutel | De sleutel die bij de eigenaar blijft en nooit wordt gestuurd | De sleutel waarmee Sam het kistje opent | Het slot dat Noor krijgt |
| Het slotje in de adresbalk | HTTPS | HTTP met versleuteling erbij | Een site waarop de meeluisteraar alleen onleesbare tekens ziet | Een site die altijd goed is |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De methode moet geheim blijven | "Maar dan weet iedereen hoe het werkt" | Slide 6: iedereen kent de methode, alleen de sleutel is geheim | Opnieuw slide 3 en 4: de buurman las het briefje omdat hij de sleutel wist | Hypothese |
| Een ingewikkelde methode is veilig | Een leerling wil het alfabet door elkaar husselen | De schijf probeert alle 25 (slide 5) | Vraag: hoeveel sleutels heeft husselen? Zo kom je bij de sleutelruimte (slide 9) | Hypothese |
| Versleutelen betekent dat niemand weet dat je communiceert | Moment 5, antwoord B | Bij controle 5 de vraag "wat ziet de meeluisteraar nog wel?" | "Het pakketje gaat nog steeds naar die server; alleen de inhoud is onleesbaar" | Hypothese |
| De private sleutel mag je delen met wie je vertrouwt | Moment 4, antwoord A | Slide 13: de private sleutel verlaat Sam nooit | "Het slot is voor iedereen, de sleutel voor jou" | Hypothese |
| HTTPS beschermt je ook tegen een slechte site | Opmerking bij de afsluiting | Slide 15: HTTPS gaat over de verbinding | HTTPS maakt de verbinding vertrouwelijk, niet de site goed | Hypothese |
| Versleuteling zit in de logische laag | Antwoord bij opdracht 3b | Op slide 15 zeggen waar het ver- en ontsleutelen gebeurt | Het bedreigingsgebied (de meeluisteraar) zit in de logische laag; ver- en ontsleutelen gebeurt bij browser en server | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- E2.2` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling met alfabetstrook, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket, rekenmachine voor vwo.
- Opdracht 5: computer met Python (mag thuis). In de les is geen computer nodig.
- De alfabetstrook en de `CijferSchijf` (slide 5) dienen doel 1; het hangslot (slide 12) en `HttpsBeeld` (slide 15) dienen doel 2 en 3; `DhSpoor` (slide 19) dient doel 2 voor vwo. Slide 5, 12, 15 en 19 zijn visueel. Slide 12, 15 en 19 zijn kliksgestuurd en dus terug te klikken; slide 5 (`CijferSchijf`) bedien je in het venster dat de klas ziet, niet in de presentatorweergave.
- Alle berichten, wachtwoorden en namen zijn verzonnen. Er zijn geen echte gegevens gebruikt.
- Feiten bij slide 9: DES gebruikt een sleutel van 56 bit; in 1998 is DES met speciale hardware in enkele dagen gekraakt. AES gebruikt sleutels van 128, 192 of 256 bit (standaard van het Amerikaanse NIST, 2001) (bron: NIST (2001), FIPS 197 — Advanced Encryption Standard (AES); NIST, FIPS 46-3 (DES); EFF (juli 1998), EFF DES Cracker (eff.org), https://csrc.nist.gov/pubs/fips/197/final, geraadpleegd 2026-12-08). De snelheid van 1 biljoen sleutels per seconde is een rekenhulp, geen meting.
- HTTPS in dit deck is vereenvoudigd: de sleutel gaat in een kistje, terwijl moderne TLS 1.3 de sleutel met een Diffie-Hellman-uitwisseling afspreekt (zoals op slide 19). Certificaten (hoe de browser weet dat het slot echt van de site is) blijven weg; wel noem ik dat het slotje in de adresbalk HTTPS betekent.
