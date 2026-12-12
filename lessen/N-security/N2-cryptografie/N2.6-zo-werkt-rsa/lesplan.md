# Lesplan N2.6: Zo werkt RSA

| | |
| --- | --- |
| **Code** | N2.6 |
| **Domein** | N Security (keuzethema), subdomein N2 Maatregelen |
| **Eindtermen** | N2 (keuzes voor technische maatregelen verantwoorden: hier waarom een publieke sleutel veilig is en hoe het slot uit getallen is gemaakt) |
| **Niveau** | alleen vwo; havo slaat deze les over. In het zelfstandig werken is er een basisroute en een verdiepingsroute |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | N2.5 Eindopdracht: analyse en advies voor een echte toepassing (de laatste hv-les van het thema); inhoudelijk leunt deze les op N2.2 en N2.3 |
| **Volgende les** | geen in het thema (N1.6 is de andere vwo-les; die staat los van deze) |
| **Voorkennis** | het open slot en de private sleutel, het kistje dat alleen Sam kan openen (E2.2, N2.2); de rest bij deling `%` en machtsverheffen `**` (D1.4); `while` (D1.7); `for` over een tekst (D1.15); een functie met `return` (D1.11); een lijst met `append` (D1.13) en een dictionary (D1.16), alleen opdracht 2 en 5; de woorden activum, kwetsbaarheid, bedreiging en risico uit N1.1 en N1.5, alleen op slide 16 |

**Overdracht uit N1 en N2.1 tot en met N2.5.** N2.2 gaf het sleutelpaar en zei: heen makkelijk, terug heel moeilijk, behalve met het geheim (de valdeur). Daar was de valdeur een lijst met namen en nummers, en N2.2 beloofde (in de slide over de valdeur) dat N2.6 de echte som laat zien. Dat is deze les: de som is vermenigvuldigen van twee priemgetallen, het ontbinden is de moeilijke kant, en p en q (en daarmee d) zijn de valdeur. N2.3 liet de handtekening zien als doosje (de hash afsluiten met de private sleutel) en zei dat N2.6 laat zien hoe afsluiten en openen met getallen gaat: dat komt in opdracht 6 (extra), omdat de les al vol zit; de redenering is hetzelfde als bij versleutelen, met d en e omgedraaid. N2.4 en N2.5 hebben de maatregelen gekozen en met een grens verantwoord: deze les geeft de grens van RSA zelf, in de woorden van N1.1 en N1.5: een te kleine n of letter voor letter versleutelen is de kwetsbaarheid, een aanvaller die ontbindt of een tabel maakt is de bedreiging, het gevolg is altijd groot (alles leesbaar), en de kans daalt snel met de grootte van n (slide 16). Voor leerlingen van E2.2 vwo die de Diffie-Hellman met `% 23` deden: dat is dezelfde klok; de les werkt ook zonder.

**Wat bewust weg is:** het bewijs dat de formule altijd klopt (de stelling van Euler: wiskunde), het uitgebreide algoritme van Euclides, hoe je grote priemgetallen vindt (Miller-Rabin), opvulling (padding, OAEP), hoe je met RSA lange teksten versleutelt, en elk aanvalsidee behalve ontbinden.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. **uitleggen** waarom het veilig is dat n en e openbaar zijn (begrijpen): om uit n en e de sleutel d te vinden, moet je n ontbinden in twee priemgetallen, en dat kost bij grote getallen te veel werk. Je laat het zien door dat in twee zinnen op te schrijven;
2. met `pow(m, e, n)` een getal **versleutelen** en met `pow(c, d, n)` **ontsleutelen** (toepassen). Je laat het zien door de uitkomst van een versleuteling en een ontsleuteling uit te rekenen;
3. met p, q en e de private sleutel d **uitrekenen** (toepassen): `phi = (p - 1) * (q - 1)` en het getal d waarvoor `e * d % phi == 1`. Je laat het zien door n, phi en d voor een nieuw paar priemgetallen op te schrijven.

Waarom dit ertoe doet: in E2.2 was het slot een plaatje. Wie weet hoe het uit getallen is gemaakt, ziet waarom het veilig is, en ook waar het niet veilig is: te kleine getallen, of een aanvaller die n toch kan ontbinden. Dat is de redenering waarmee je een keuze voor een maatregel verantwoordt.

De slide toont per doel het werkwoord en het criterium. De doelen komen op slide 6, na de ontdekking. Dat is bewust: de leerlingen vinden eerst zelf dat vermenigvuldigen makkelijk is en ontbinden moeilijk. Dat verklapt het eerste doel, dus het komt pas daarna.

Vaste woorden: **n** (de klok, het product van twee priemgetallen), **e** (hoort bij het slot), **d** (de private sleutel), **p en q** (de twee priemgetallen), **phi** (uitspraak "fie": (p - 1) maal (q - 1)), **m** (de letter als getal, A is 1), **c** (het versleutelde getal), **open slot** voor n en e samen, **ontbinden** voor een getal schrijven als een product van priemgetallen.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2, 3 | Twee wisbordvragen: het slot (controle 1) en `%` (controle 2) | Schrijft een letter, steekt op |
| 0:04 | Ontdekken | 4 | Twee opdrachten voor twee helften van de klas, timer van 2 minuten | Kant A vermenigvuldigt, kant B ontbindt |
| 0:07 | Ontdekken | 5 | Bedient `EenRichting`: voorspellen, dan klikken | Voorspelt het aantal pogingen per rij |
| 0:12 | Leerdoelen | 6 | Noemt de doelen en het waarom | Luistert |
| 0:13 | Uitleg stap 1 | 7 | Voorspelrij: `m ** e % n` | Rekent mee, schrijft een gok |
| 0:17 | Controle van begrip | 8 | Wisbordvraag (controle 3) | Rekent, schrijft, steekt op |
| 0:19 | Voordoen, uitleg stap 2 | 9 | Speelt de computer bij versleutelen en ontsleutelen met `CodeSpoor` | Kijkt, voorspelt klik 6 |
| 0:24 | Controle van begrip | 10 | Wisbordvraag (controle 4) | Schrijft, steekt op |
| 0:26 | Voordoen, uitleg stap 3 | 11 | Speelt de computer bij het uitrekenen van d | Kijkt, zegt de lus mee |
| 0:31 | Controle van begrip | 12 | Wisbordvraag (controle 5) | Schrijft, steekt op |
| 0:33 | Begeleide inoefening | 13 | Werkblad 1a (ik), 1b (wij), dan controle 6 (jij) | Rekent n, phi en d uit |
| 0:38 | Zelfstandig werken | 14 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route, met Python |
| 0:46 | Afsluiting | 15 | Exit-ticket | Vult briefje in |
| 0:49 | Afsluiting | 16 | Zegt dat dit speelgoed is en wat echt RSA doet | Luistert |

Het langste stuk uitleg achter elkaar is stap 2 op slide 9: 5 minuten, met een voorspelling van de klas bij klik 6. Daarna volgt direct controle 4.

Tijdsom: 2 + 2 + 3 + 5 + 1 + 4 + 2 + 5 + 2 + 5 + 2 + 5 + 8 + 3 + 1 = 50 minuten (de minuten staan in de sprekersnotities per slide).

**Loopt de les uit:** de tweede en derde rij van de voorspelrij op slide 7 vervallen (alleen de H wordt uitgerekend), de laatste klik van slide 5 (de 300 cijfers) ook; het zelfstandig werken wordt 6 minuten en alles na opdracht 2b is huiswerk. Het exit-ticket en slide 16 gaan nooit weg.

## Voorkennis activeren

**Slide 2, 2 minuten (controle 1).** Noor sluit een kistje met Sams open slot. Wie kan het openmaken? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: C (alleen Sam).
- Wie A of B kiest, denkt dat wie het slot heeft ook de sleutel heeft. Dat zijn twee verschillende dingen.
- Wie D kiest, ziet over het hoofd dat de meeluisteraar het slot wel heeft, maar de sleutel niet.
- Vervolgvraag, mondeling: "Wat is er open, en wat is geheim?" Open: het slot. Geheim: de sleutel. Dit is de zin waar de les op draait.
- Traceervraag, mondeling, uit D1.15 (een eerdere unit): "`for letter in "AB": print(letter)`. Wat staat er op het scherm?" A en daarna B, onder elkaar. Wie dit fout naloopt, kan het programma van opdracht 2 nog niet lezen: ik loop het met die leerling regel voor regel na. Ik wacht minstens drie seconden en kies de leerling met een naamstokje.

**Slide 3, 2 minuten (controle 2).** Wat is `37 % 12`? Goed: A (1). Wie B kiest, geeft 3 (het aantal keer dat 12 erin past, `37 // 12`). Wie C kiest, noemt de deler. Wie D trekt 12 één keer af. Als minder dan 80% het goed heeft: een klok van 12 tekenen en 37 uur doorlopen. Zeg: "De rest is waar de klok staat." Deze vraag is ook een traceervraag: de klas rekent de code `37 % 12` na.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen doet de leerling iets.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 4, 5 | Vermenigvuldigen is weinig werk, ontbinden veel (zelf ontdekt) | Geen RSA, geen sleutels |
| 1 | 7, 8 | Versleutelen is `m ** e % n` (de klok is n) | Hoe je terugkomt |
| 2 | 9, 10 | Een tweede getal d draait het slot terug: `pow(c, d, n)` | Waarom d werkt |
| 3 | 11, 12 | d volgt uit p, q en e via phi; zonder p en q kom je er niet | Het bewijs, Euclides, het kiezen van e anders dan "geen gemeenschappelijke deler met phi" |

**Verbinding:** op slide 9 koppel ik n, e en d aan het kistje met het open slot en de sleutel van Sam uit N2.2 (van weergave naar weergave: plaatje en getallen), en op slide 11 aan de valdeur die N2.2 beloofde.

**Ontdekken (slide 4 en 5, 8 minuten).**

1. Slide 4, 3 minuten: de klas in twee helften. Kant A rekent 53 × 47 uit, kant B zoekt twee priemgetallen met product 2491. Timer 2 minuten. Ik zeg niet dat het hetzelfde getal is.
2. Daarna: "Hand omhoog: wie is klaar?" Ik tel per kant. Kant A is klaar met 2491; kant B nog niet. Ik laat de leerlingen zelf zien dat 53 × 47 en "twee priemgetallen met product 2491" elkaars begin en eind zijn.
3. Slide 5, 5 minuten: `EenRichting`. Voor elke klik schrijft iedereen op het wisbordje hoeveel pogingen het ontbinden bij 4, 6 en 8 cijfers kost. De getallen zijn 1008, 100 002 en 10 000 018. De vermenigvuldiging blijft 16, 36 en 64 cijferstappen. Klik 4: bij 300 cijfers is het 10 tot de macht 300.
4. Eerlijke kanttekening: dit is delen tot het lukt. Slimmere methoden zijn veel sneller, maar komen niet aan 2048 bits. Dat zeg ik hardop, zodat niemand "onkraakbaar" onthoudt.

Bij slide 5 let de klas op twee dingen: hoe de balk van het ontbinden groeit en hoe de balk van het vermenigvuldigen. Na elke klik verklaart een leerling, gekozen met een naamstokje, waarom het getal zo groeit.

Ik zeg tot slide 5 het woord RSA niet. Na klik 4 zeg ik: "Dit is de som die N2.2 beloofde: de valdeur van een echt slot." Vragen die helpen: "Hoeveel pogingen als de priemgetallen drie cijfers langer worden?" (ongeveer duizend keer zoveel), "Wat zou je met zo'n eenrichtingsstraat kunnen bouwen?"

## Voordoen (hardop denken)

**Slide 9, 5 minuten.** Eén klik per stap. Ik ben de computer en zeg wat er in de vakjes komt.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Eerst n. 55. Dat is de klok. Iedereen mag n weten." |
| 2 | "Dan e. 3. Samen met n is dat het open slot. Ook openbaar." |
| 3 | "En d. 27. Dit is de sleutel. Alleen Sam kent die. Waar hij vandaan komt, zien we zo." |
| 4 | "Noor wil de H sturen. H is de achtste letter, dus m is 8." |
| 5 | "Noor doet het slot dicht: 8 tot de derde is 512, rest bij 55 is 17. In Python: `pow(8, 3, 55)`. De 17 gaat over het internet." |
| 6 | "Sam doet het open: 17 tot de 27, rest bij 55. Wat komt er uit? Ik vraag het eerst aan jullie." (Voorspellen; daarna klikken: 8.) |
| 7 | "De 17 was onderweg te zien, de 8 niet. Wie alleen het slot heeft, kan van 17 niet terug naar 8." |

De klas let bij klik 6 op de waarde van `terug` ten opzichte van `m`; een leerling verklaart waarom ze gelijk zijn. Ik loop de code regel voor regel na en zeg de waarden hardop: n, e, d, m, c en terug. Haken leerlingen af, dan ga ik terug naar de klok van slide 3 en reken één voorbeeld met de hand.

Na klik 6: "Waarom niet gewoon `17 ** 27 % 55`?" Antwoord: 17 tot de 27 heeft 34 cijfers. Bij echte getallen zijn dat er duizenden. `pow` neemt de rest onderweg, zodat de getallen klein blijven.

**Slide 11, 5 minuten.** Ik doe Sams kant voor.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Sam kiest een priemgetal. 5." |
| 2 | "En een tweede. 11. Die twee houdt hij voor zich." |
| 3 | "De klok is het product: 5 maal 11 is 55." |
| 4 | "Nu phi. 4 maal 10 is 40. Hier heb je p en q voor nodig: dit getal komt nergens anders vandaan." |
| 5 | "Dan e. 3. Ik kies hem zelf, maar hij mag geen deler gemeen hebben met 40." |
| 6 | "Nu zoek ik d. Ik begin bij 1." |
| 7 | "De lus probeert 1, 2, 3, tot e maal d, rest bij 40, gelijk is aan 1. Bij 27: 3 maal 27 is 81, en 81 min 2 maal 40 is 1. Stop." |
| 8 | "Dat is de d van de vorige slide. Wie phi niet kent, kan hem niet zo vinden." |

Ook hier loop ik de lus regel voor regel na en noem ik de waarden van `d` hardop. Ik zeg erbij dat waarom dit werkt wiskunde is (de stelling van Euler) en dat wij het testen met Python: voor alle m van 0 tot 54 komt `pow(pow(m, 3, 55), 27, 55)` weer m uit (werkblad opdracht 2c).

## Begeleide inoefening en controle van begrip

Zes controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Na een vraag wacht ik minstens drie seconden en bij een mondelinge vraag kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna werkt de klas zelfstandig. De goede letters zijn C, A, B, D, A, C: nooit twee dezelfde na elkaar.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | Wie kan Noors kistje openmaken? | C (alleen Sam) | voorkennis | Het hangslot-beeld van E2.2 nog een keer afspelen |
| 2 | 3 | Wat is `37 % 12`? | A (1) | voorkennis | Klok van 12 tekenen |
| 3 | 8 | Wat is `9 ** 3 % 55`? | B (14) | 2 | Nog één voorbeeld: `6 ** 3 % 55` (51) |
| 4 | 10 | Welke twee getallen hangen aan het slot? | D (n en e) | 1 en 2 | Terug naar slide 9, n, e en d aanwijzen |
| 5 | 12 | Wat heeft de aanvaller nog nodig om d te vinden? | A (p en q) | 1 | Slide 5 klik 3: "Wat gebeurt er hier bij het ontbinden?" |
| 6 | 13 | p = 3, q = 17, e = 3: wat is d? | C (11) | 3 | Opdracht 1b nog eens klassikaal |

Wat de foute antwoorden betekenen:

- Moment 3, C (27): de leerling doet 9 maal 3 in plaats van 9 tot de macht 3. D (729): de rest bij 55 vergeten. A (3): 9 gedeeld door 3.
- Moment 4, A of C: de leerling legt d bij het slot. Dan kan iedereen openmaken. B: de leerling legt de geheimen bij het slot; p en q verklappen d.
- Moment 5, B, C of D: de leerling noemt iets wat de aanvaller al heeft. Vraag: "Staat dat in het open slot?"
- Moment 6, B (7): de leerling nam de d van het voorbeeld. A (3): e. D (32): phi. De grootste vergissing is phi = 3 maal 17 = 51: dat is n. Laat n en phi apart opschrijven.

**Begeleide inoefening (slide 13, 5 minuten), werkblad opdracht 1.**

- Ik doe 1a: p = 3, q = 11. "n is 3 maal 11 is 33. Phi is 2 maal 10 is 20." (1 minuut)
- Wij doen 1b: d zoeken voor e = 3. De klas zegt de getallen voor: 3 maal 1 is 3, 3 maal 2 is 6 ... 3 maal 7 is 21, rest bij 20 is 1. d = 7. (1,5 minuut)
- Jij doet: controle 6 op het wisbordje. (2,5 minuut)

## Zelfstandig werken

**Slide 14, 8 minuten.** Alleen starten als moment 5 en 6 goed gingen (ongeveer 80%). Anders eerst opdracht 1b klassikaal en de tijd inkorten tot 6 minuten.

De instructie telt mee in de acht minuten en staat ook op de slide:

- Wat: basis opdracht 1c, 2a en 2b; verdieping opdracht 2a, 4a en 4b.
- Hoe: opdracht 1c alleen op papier; opdracht 2 en 4 in een tweetal met een bestuurder (typt en zegt wat hij doet) en een navigator (denkt mee en let op fouten). Ik stel de tweetallen samen op route, zodat ze gelijk opgaan, en ze wisselen na ongeveer vier minuten. De eerste twee minuten werkt iedereen zonder hulp.
- Hoe lang: acht minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat huiswerk is, doe je thuis.
- Klaar: opdracht 3, 5 of 6.

Het beginprogramma van opdracht 2 staat in het werkblad. Het moet digitaal te kopiëren zijn (de elektronische leeromgeving), anders gaan er minuten op aan overtypen. Computers: iedereen start Python in de eerste minuut. Wie dat niet snel lukt, begint met opdracht 1c op papier.

| Opdracht | Soort | Inhoud | Basis | Verdieping | Tijd |
| --- | --- | --- | --- | --- | --- |
| 1c | vastzetting | d uitrekenen voor p = 3, q = 23 | in de les | overslaan | 2 min |
| 1d | vastzetting | Versleutelen en ontsleutelen met n = 33 | huiswerk | huiswerk | 3 min |
| 2a | vastzetting | Het programma starten, `versleutel("HI")` voorspellen en testen | in de les | in de les | 3 min (met opstarten) |
| 2b | vastzetting | Een bericht ontsleutelen | in de les | overslaan | 2 min |
| 2c | verdieping | Controleren dat het voor alle m werkt | huiswerk | huiswerk | 3 min |
| 2d | verdieping | Wat valt op bij `[23, 23]`? | huiswerk | huiswerk | 2 min |
| 3 | synthese | Een eigen sleutel met p = 7 en q = 11 | huiswerk | extra | 8 min |
| 4a en 4b | verdieping | n = 143 ontbinden, phi en d uitrekenen | huiswerk | in de les | 5 min |
| 4c | vastzetting | Het bericht ontsleutelen | huiswerk | huiswerk | 2 min |
| 4d | verdieping | De rekentijd meten en schatten | niet | huiswerk | 6 min |
| 5 | verdieping | Zonder d lezen: de tabel van alle 26 letters | extra | huiswerk | 8 min |
| 6 | verdieping | Een handtekening: omgekeerd gebruiken | extra | extra | 10 min |

In de les: basis 1c 2 + 2a 3 + 2b 2 = 7 minuten plus 1 minuut ruimte = 8. Verdieping: 2a 3 + 4a en 4b 5 = 8 (de functie `ontbind` is half gegeven en de lus voor d staat op slide 11).

**Huiswerk:** basis ongeveer 23 minuten (1d, 2c, 2d, 3, 4a, 4b en 4c: 3 + 3 + 2 + 8 + 5 + 2 = 23). Verdieping ongeveer 24 minuten (1d, 2c, 2d, 4c, 4d en 5: 3 + 3 + 2 + 2 + 6 + 8). Opdracht 6 is extra (10 minuten); het is de uitwerking van wat N2.3 over de handtekening beloofde.

Wie bij moment 5 of 6 onder de balk bleef, werkt de eerste minuten met mij aan opdracht 1c en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 1 en 2 vraag ik "Hoe controleer je dat?", bij opdracht 4 "Wat is je volgende stap?". Ik loop eerst langs de leerlingen die bij moment 5 of 6 twijfelden. Waar ik op let: wie phi en n door elkaar haalt, en wie `ord(letter) - 64` niet snapt (A wordt 1, B wordt 2, want `ord("A")` is 65); `ord()` en `chr()` zijn hier nieuw en staan uitgelegd boven het programma op het werkblad.

## Afsluiting (exit-ticket)

**Slide 15, 3 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Waarom mag iedereen n en e kennen? (doel 1, uitleggen)
2. n = 33, e = 3. Versleutel m = 4. (doel 2, toepassen; antwoord: 31, want 4 tot de 3 is 64 en 64 min 33 is 31)
3. p = 5, q = 13, e = 5. Is d = 29 goed? (doel 3, toepassen; antwoord: ja; phi is 4 maal 12 is 48, 5 maal 29 is 145 en 145 % 48 is 1)

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … %. Vraag 2: 31 … %, 64 … %, anders … %. Vraag 3: ja … %, nee … %, phi als 65 … %. Er is geen volgende les in het thema. Is bij vraag 3 minder dan 80% goed, dan doe ik in de eerstvolgende vwo-les opdracht 1c nog een keer met de leerlingen die phi niet konden uitrekenen. Is vraag 1 onder de 80%, dan zet ik slide 12 nog een keer op het scherm en laat ik de vraag opnieuw beantwoorden.

**Slide 16, 1 minuut.** Ik zeg: wat we deden is speelgoed, en dat is ook het restrisico van RSA in de taal van N1.5: een te kleine n is een kwetsbaarheid, een aanvaller die ontbindt de bedreiging, het gevolg is altijd groot (alles leesbaar), en de kans wordt kleiner met elke twee cijfers erbij (honderd keer zoveel werk). Wat we deden is dus speelgoed. Bij n = 55 is ontbinden in een seconde gedaan; een echte n van 2048 bit heeft 617 cijfers. Echte RSA versleutelt ook niet letter voor letter. Dat is met 26 letters te kraken zonder d (opdracht 5). In de praktijk versleutelt RSA een korte sessiesleutel, en een snel geheimschrift doet daarna het werk (E2.2, HTTPS).

## Differentiatie havo/vwo

Alleen vwo heeft deze les; havo slaat hem over. De routes hieronder zijn het verschil binnen de klas.

- **Basis:** het slot toepassen: n, phi en d uitrekenen voor kleine p en q (opdracht 1), het beginprogramma draaien en een bericht versleutelen en ontsleutelen (opdracht 2), een eigen sleutel maken (opdracht 3). Ontbinden zien ze op slide 5; opdracht 4 is huiswerk.
- **Verdieping:** zelf aanvaller zijn. Opdracht 4: de functie `ontbind` afmaken, n = 143 ontbinden, phi en d uitrekenen en een onderschept bericht lezen, en meten hoe de rekentijd groeit. Opdracht 5: laten zien dat letter voor letter versleutelen zonder d te kraken is. Opdracht 6: omgekeerd gebruiken, met d tekenen en met e controleren. Dit is de redenering van verantwoorden: de maatregel is zo sterk als de grootte van n en de manier van gebruik.
- **Sneller klaar (beide):** opdracht 3 of 6.
- **Meer steun nodig:** opdracht 1b, waar de uitkomst per stap in het voorbeeld staat, en de getallen op het werkblad staan in een tabel.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Open slot | open slot | n en e samen: wat iedereen mag kennen | n = 55 en e = 3 | d, of p en q |
| Ontbinden | ontbinden | Een getal schrijven als product van priemgetallen | 2491 is 47 maal 53 | 47 maal 53 uitrekenen |
| Phi | phi | (p - 1) maal (q - 1), nodig om d te vinden | p = 5, q = 11 geeft phi = 40 | n = p maal q |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een open slot is open voor iedereen, dus onveilig | Zegt bij ontdekken dat het geheim in het slot zit | Bij de voorspelling op slide 2 eerst vragen wie het slot heeft en wie de sleutel | Controle 1 en slide 9: openmaken kan alleen met d | Hypothese |
| De 17 is "H in code": wie de tabel kent, leest het | Denkt dat de verwisseling een vaste tabel is | Bij slide 9 benoemen dat elke letter een eigen getal geeft | Het kan wel, bij 26 letters (opdracht 5); echte RSA doet het niet per letter | Hypothese |
| `**` en dan `%` is hetzelfde als `pow`, dus het maakt niet uit | Gebruikt `m ** d % n` voor grote getallen | Op slide 9 eerst vragen hoeveel cijfers 17 tot de 27 heeft | Na klik 6: 17 tot de 27 heeft 34 cijfers; echt RSA duizenden | Hypothese |
| phi en n zijn hetzelfde getal | Rekent phi = p maal q | Bij slide 11 n en phi in twee kleuren op het bord zetten | Controle 6: n en phi apart opschrijven | Hypothese |
| d is zomaar een getal | Typt een willekeurige d | Bij slide 11 zeggen dat d een eis heeft | Slide 11: `e * d % phi` moet 1 zijn | Hypothese |
| RSA is onkraakbaar | Zegt het bij de afsluiting | De kanttekening bij slide 5 hardop zeggen | Delen tot het lukt kan sneller, maar niet snel genoeg voor 617 cijfers | Hypothese |
| Hoe groter n, hoe sneller de computer ontbindt | Raadt bij slide 5 een kleiner aantal | Eerst laten voorspellen (slide 5) | Elke klik: pogingen worden honderd keer zoveel | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- N2.6` vanuit `tooling/projects/informatica`). Slide 5 gebruikt het eigen onderdeel `EenRichting` (dient doel 1), slide 9 het gedeelde `CodeSpoor` (doel 2), slide 11 `CodeSpoor` (doel 3) en slide 7 het gedeelde `Voorspel` (doel 2). Het beeld hangt alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld.
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md). Het beginprogramma van opdracht 2 digitaal klaar (kopieerbaar).
- Wisbordjes en stiften, briefjes voor het exit-ticket, een timer (staat in de slides).
- Computers met Python 3.11 of nieuwer. `pow(e, -1, phi)` (modulair omgekeerde) werkt vanaf Python 3.8; in de les staat alleen de lus. Deze les toont geen foutmelding op een slide.
- Feiten: een RSA-sleutel van 2048 bit heeft 617 cijfers (2048 maal log10(2) is 616,5). Het heelal is ongeveer 4 maal 10 tot de macht 17 seconden oud (13,8 miljard jaar; bron: Planck Collaboration (2020), Planck 2018 results. VI. Cosmological parameters, Astronomy & Astrophysics 641, A6 (doi.org/10.1051/0004-6361/201833910); Particle Data Group, Review of Particle Physics, https://doi.org/10.1051/0004-6361/201833910, geraadpleegd 2026-12-08). Het aantal pogingen bij slide 5 is nagerekend met Python: priemparen (47, 53), (1009, 1013), (100003, 100019), (10000019, 10000079), pogingen = kleinste priemgetal min 1.
