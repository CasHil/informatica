# Lesplan C4.4: Tekst, van ASCII tot Unicode

| | |
| --- | --- |
| **Code** | C4.4 |
| **Domein** | C Informatie, subdomein C4 Standaardrepresentaties |
| **Eindtermen** | C4 (standaardrepresentaties van getallen en media gebruiken en aan elkaar relateren), D1 (bestanden lezen en schrijven: waarom `encoding="utf-8"`) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | C4.3 Negatieve getallen en kommagetallen |
| **Volgende les** | C4.5 Beeld: pixels en kleur |
| **Voorkennis** | bit, byte en `2 ** n` codes in n bits (C4.1), hex (C4.2), tekst als rij tekens met `len` (D1.15), `with open(..., encoding="utf-8")` (D1.18) |

Aansluiting op de buren: C4.3 eindigt met de vraag "hoeveel bits heeft een letter minstens nodig?" (laatste slide van C4.3); deze les pakt die vraag op. Leerlingen kunnen een byte lezen als acht bits en als twee hextekens (C4.1 en C4.2). C4.5 (beeld) begint met de vraag hoe je een plaatje in nummers zet en gebruikt het exit-ticket van deze les (vraag 3) om te kiezen waar het begint. Deze les gaat niet over kleiner maken (C4.7) of over fouten in bytes (C4.8). In D1.15 kennen de leerlingen `len`, een index en een teken. De les bouwt op de belofte uit D1.18 ("hoe tekens als bytes worden bewaard, hoort bij domein C"): ze laat zien waarom `encoding="utf-8"` er stond. B2.6 gebruikt `ord()` als gegeven; deze les verklaart het.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een tekst van ASCII-tekens **omzetten** naar nummers en bytes met de ASCII-tabel (en `ord()` en `chr()` gebruiken om dat te controleren) (toepassen). Je laat het zien door per teken het nummer, de acht bits en de hex op te schrijven;
2. **uitleggen** wat een code point is en wat Unicode is (begrijpen). Je laat het zien door in één zin op te schrijven wat een code point is;
3. **uitrekenen** hoeveel bytes een tekst in UTF-8 inneemt (één tot vier bytes per teken) en zeggen waarom schrijver en lezer van een bestand dezelfde `encoding` moeten gebruiken (toepassen). Je laat het zien door de bytes per teken op te tellen en de reden in één zin op te schrijven.

Waarom dit ertoe doet: elke tekst op een computer is een rij nummers in bytes. Wie dat weet, snapt waarom een é soms als Ã© op je scherm staat, waarom een bestand met emoji groter is dan het lijkt, en waarom `encoding="utf-8"` in D1.18 geen toeval was.

De doelen komen op slide 6, na het ontdekken. Dat is een bewuste keuze: de leerlingen vinden zelf dat je voor een toetsenbord zeven bits nodig hebt, daarna krijgt het een naam (ASCII) en zeg ik wat ze ermee gaan kunnen. De slide toont per doel het werkwoord en het criterium. Waarom 128 tekens niet genoeg zijn, hoort bij de uitleg van doel 2 maar is geen apart doel: het exit-ticket toetst alleen het code point.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over 5 bits, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4, 5 | Geeft de opdracht, laat voorspellen, klikt groep voor groep | Telt tekens in tweetallen, kiest een aantal bits, voorspelt |
| 0:12 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:13 | Uitleg stap 1 en voordoen | 7, 8 | Laat `ord` en `chr` voorspellen, zet Hoi om in bytes | Voorspelt, zegt de drie vragen mee |
| 0:18 | Controle 1 | 9 | Wisbordvraag over het nummer van C | Schrijft een letter |
| 0:20 | Uitleg stap 2 | 10, 11, 12 | Toont dezelfde byte in drie tabellen, geeft Unicode een naam, laat code points zien | Voorspelt, zegt wat er bij E9 staat |
| 0:25 | Controle 2 | 13 | Wisbordvraag over code point | Schrijft een letter |
| 0:26 | Uitleg stap 3 | 14, 15 | Laat UTF-8 per teken zien, telt tekens en bytes | Voorspelt, noemt het aantal bytes |
| 0:30 | Controle 3 | 16 | Wisbordvraag: bytes van Renée | Schrijft een letter |
| 0:31 | Toepassing | 17 | Laat zien waarom `encoding="utf-8"` in D1.18 stond | Voorspelt wat de lezer ziet |
| 0:34 | Begeleide inoefening en controle 4 | 18 | 2a op het bord, 2b in tweetallen, 2c op wisbordje | Werkblad opdracht 2 |
| 0:38 | Zelfstandig werken | 19 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 20, 21 | Exit-ticket, vooruitblik | Vult briefje in |

Het langste stuk uitleg achter elkaar is stap 2 op slide 10 tot en met 12: 5 minuten, waarin de klas voorspelt en zegt wat er bij E9 staat.

De tijden tellen op tot 50 minuten: 3 + 9 + 1 + 5 + 2 + 5 + 1 + 4 + 1 + 3 + 4 + 8 + 4 = 50. Het is een volle les met drie ideeën na de ontdekking (het nummer, Unicode, UTF-8); het tempo is hoog bij slide 10 tot en met 17.

Loopt de les uit: sla slide 15 (tekens tellen is niet bytes tellen) over en laat dat verschil terugkomen in opdracht 4a; kort het zelfstandig werken in tot opdracht 3a, 3b en 4a. Controle 3, controle 4 en het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit C4.1: hoeveel verschillende codes passen in 5 bits? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: A (32), want 2 ** 5.
- Wie B (25) kiest, rekent 5 keer 5 (de macht omgedraaid).
- Wie C (10) kiest, rekent 5 keer 2.
- Wie D (5) kiest, telt de bits in plaats van de codes.
- Vooraf: C4.3 beloofde dat wie bij het exit-ticket van C4.3 vraag 3 (waarom is 0,1 + 0,2 niet 0,3?) niets of iets fouts schreef, de uitleg nog een keer krijgt. Dat doe ik niet hier maar tijdens de tweetallen van slide 3: ik loop eerst naar die leerlingen en teken 1 minuut een eindeloze breuk (1/3 in decimalen) naast 0,1 in bits.
- Vervolgvraag, mondeling: "Aan het eind van vorige les vroeg ik: hoeveel bits heeft een letter minstens nodig?" Ik zeg dat ze het nu gaan uitzoeken. Dat getal 32 heb ik zo nodig bij de ontdekking.
- Tweede vraag, mondeling, uit D1.15: "Wat geeft `len("Zoë")`?" 3. Dat heb ik straks nodig op slide 15. Wie het niet weet, hoort het antwoord van een buur.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Alle tekens van een toetsenbord passen precies in 7 bits, dus 128 codes (zelf ontdekt) | Nog geen namen, nog geen nummers van tekens |
| 1 | 7, 8 | Elk teken heeft een nummer in de ASCII-tabel (A is 65, a is 97), en `ord` en `chr` laten het zien | Niet de hele tabel uit je hoofd |
| 2 | 10, 11, 12 | 128 is te weinig, oude tabellen spreken elkaar tegen, Unicode geeft elk teken één nummer: het code point | Geen namen van alle codetabellen, geen blokken of schriftsystemen |
| 3 | 14, 15 | Een code point is nog geen byte: UTF-8 maakt er 1, 2, 3 of 4 bytes van, en aantal tekens is niet aantal bytes | Niet de bits van het patroon invullen (vwo, opdracht 5), geen UTF-16 |

Slide 17 (`encoding="utf-8"` in D1.18) brengt geen nieuw idee maar een verklaring.

**Verbinding:** op slide 17 koppel ik wat de leerlingen in D1.18 typten (`encoding="utf-8"`) aan de bytes van slide 14 (van een eerdere les naar nu).

**Demo's.** Op slide 4 voorspelt de klas of het nog in 6 bits past. Ze letten op het aantal tekens naast 32, 64 en 128, en een leerling verklaart waarom het er zeven zijn. Op slide 10 voorspelt de klas wat er bij E9 staat, letten ze op dezelfde byte in drie tabellen, en verklaart een leerling waarom je zonder afspraak rommel krijgt. Op slide 14 voorspelt de klas hoeveel bytes de é heeft, letten ze op de beginbits, en verklaart een leerling waarom een vervolgbyte met 10 begint. Op slide 17 voorspelt de klas wat de lezer ziet, letten ze op de bytes die gelijk blijven, en verklaart een leerling waarom ZoÃ« verschijnt.

Bewust niet in deze les: het verschil tussen een tekenset en een encoding in vaktaal, UTF-16 en UTF-32, een byte order mark, normalisatie van tekens (é als één of als twee code points), en lettertypen.

**Ontdekken (slide 3 tot en met 5, 9 minuten).**

1. Slide 3 (4 minuten). Tweetallen, werkblad opdracht 1. De opdracht: elk teken krijgt een eigen code, alle codes zijn even lang. Schat hoeveel tekens een toetsenbord heeft en kies hoeveel bits. Ik loop rond en luister naar: "hoofdletters en kleine letters zijn aparte tekens", "Enter en spatie zijn ook tekens". Daarna laat ik een paar tweetallen hun aantal bits noemen, zonder te zeggen wie gelijk heeft.
2. Slide 4 (4 minuten). Vóór elke klik voorspelt de klas: "Past dit nog in 6 bits?" Klik 1 (26 kleine letters): 5 bits is genoeg. Klik 2 (52): 6 bits. Klik 3 (62): bijna vol. Klik 4 (95, met spatie en leestekens): past niet meer in 6 bits. Klik 5 (128, met de stuurcodes zoals Enter en Tab): past precies in 7 bits.
3. Slide 5 (1 minuut). De naam: ASCII. Zeven bits, 128 tekens.

Ik zeg tot slide 5 niets over ASCII of over nummers van tekens. Vragen die helpen: "Is een A hetzelfde teken als een a?", "Hoe zet je een nieuwe regel in een bestand?" (met een teken: Enter).

## Voordoen (hardop denken)

**Slide 8, 3 minuten.** De tekst Hoi omzetten naar bytes. Eén klik per teken. Ik zeg elke keer dezelfde drie vragen, zodat de leerlingen het patroon horen: "Welk nummer? Welke bits? Welke hex?"

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "H. Een hoofdletter, die beginnen bij A is 65. H is de achtste letter, dus 65 plus 7 is 72. Welke bits? 72 is 64 plus 8: 01001000. Welke hex? 0100 is 4, 1000 is 8: 48." |
| 2 | "o. Een kleine letter, die beginnen bij 97. De o is de vijftiende letter, dus 97 plus 14 is 111. Welke bits? 01101111. Welke hex? 6 en F." |
| 3 | "i. De negende letter: 97 plus 8 is 105. Bits 01101001. Hex 69." |
| 4 | "Drie tekens, drie bytes: 48 6F 69. Zo staat Hoi in een bestand. Elk ASCII-teken is precies één byte." |

Vanaf klik 3 zegt de klas de drie vragen mee. Ik benoem dat de kleine o en de hoofdletter O niet hetzelfde nummer hebben.

**Slide 7, 2 minuten.** Geen voordoen maar voorspellen: `ord` en `chr`. Per rij zegt de klas wat er uitkomt voor ik klik. De verrassing is rij 5: `ord("5")` is 53, het teken 5 is geen getal. Daarna is het teken in de tabel iets anders dan het getal in de rekenregel; dat zegt D1.3 ook al (tekst tussen aanhalingstekens).

Op slide 7 en 15 staat code. Daar loop ik de regels na en zeg ik de waarden hardop (bij slide 15 de `len` van de tekst en van de bytes). Haakt een leerling af, dan teken ik Zoë als drie blokjes en de bytes als vier.

**Slide 14, 3 minuten.** UTF-8 per teken. Elke klik voegt een teken toe (A, é, €, 😀). Ik zeg bij elk teken: "Hoeveel bytes? Welke beginbits? Wat is de rest?" Bij klik 1: "A heeft nummer 65. In UTF-8 is dat één byte met een 0 vooraan: 01000001, precies dezelfde bits als in ASCII." Bij klik 2: "é is U+00E9. Dat past niet in 7 bits, dus twee bytes. De eerste begint met 110: dat zegt dat er twee bytes zijn. De tweede begint met 10: dat zegt dat het een vervolgbyte is." Bij klik 3 en 4: "Drie bytes: 1110 en dan twee keer 10. Vier bytes: 11110 en dan drie keer 10. Hoe zeldzamer het teken, hoe meer bytes."

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Welk nummer heeft de C in de ASCII-tabel? (A is 65) | C (67) | 1 | Terug naar slide 7, nog twee letters op het bord (E is 69, Z is 90), de klas telt vanaf 65 |
| 2 | 13 | Wat is een code point? | B (het nummer van één teken in Unicode) | 2 | Terug naar slide 12, rij 2 en 3, de klas zegt "het nummer van é is 233" hardop |
| 3 | 16 | Hoeveel bytes is "Renée" in UTF-8? | D (6) | 3 | Terug naar slide 14, klik 2, Renée tekenen als vijf blokjes waarvan er één dubbel is |
| 4 | 18 | Hoeveel bytes is "5 €" in UTF-8? (wisbordje, schrijven) | 5 | 3 | Samen "10 €" uitschrijven (1 + 1 + 1 + 3 = 6); zelfstandig werken beperken tot opdracht 3a, 3b en 4a |

**Begeleide inoefening (slide 18, 4 minuten), werkblad opdracht 2.**

- 2a (Dag naar nummers en hex): ik schrijf het op het bord, de klas zegt het mee (ik doe, jullie helpen). D is 65 + 3 is 68, a is 97, g is 103: hex 44 61 67.
- 2b (72 101 121): in tweetallen (wij doen). Het antwoord is Hey.
- 2c ("5 €"): alleen (jij doet). Daarna op het wisbordje, klik op de slide voor het antwoord.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A (3): de leerling geeft de plek in het alfabet. Antwoord B (43): de leerling kijkt niet naar de ankers, 43 is een leesteken. Antwoord D (99): de leerling telt vanaf de kleine a (97): de kleine c is 99.
- Moment 2, antwoord A (een byte in een bestand): de leerling haalt het nummer door elkaar met de bytes, en dat is precies het idee van stap 3. Antwoord C (een lettertype): de leerling denkt aan het uiterlijk; het nummer is hetzelfde, het lettertype tekent het alleen anders. Antwoord D (het aantal bits van een teken): de leerling haalt het nummer door elkaar met de lengte.
- Moment 3, antwoord A (5): de leerling telt tekens in plaats van bytes. Antwoord B (7): de é als drie bytes of dubbel geteld. Antwoord C (10): alle tekens als twee bytes.
- Moment 4, antwoord 3: tekens in plaats van bytes. Antwoord 4: de € als twee bytes, of de spatie vergeten. Antwoord 6: de spatie dubbel geteld of de € als vier bytes.

## Zelfstandig werken

**Slide 19, 8 minuten.** Begin pas als moment 4 goed ging. Ging het niet goed, doe dan eerst 2c klassikaal en laat iedereen alleen opdracht 3a, 3b en 4a doen.

De instructie telt mee in de acht minuten en staat ook op de slide:

- Wat: havo opdracht 3, 4a en 4b; vwo opdracht 3a, 3b, 3d, 4a en 4b.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: acht minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: vwo begint aan 5a, havo aan opdracht 7.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 3a | vastzetting | Ok! omzetten naar nummers (1,5 minuut) | in de les | in de les (1 minuut) |
| 3b | vastzetting | Welk woord hoort bij 87 105 101 (1 minuut) | in de les | in de les (1 minuut) |
| 3c | verdieping | Sam denkt dat ord("7") + 1 gelijk is aan 8 (1,5 minuut) | in de les | overslaan |
| 3d | verdieping | Hoofdletter en kleine letter verschillen één bit (2 minuten) | geen | in de les |
| 4a | vastzetting | Bytes tellen: havo de eerste drie regels (3 minuten), vwo alle vijf (2 minuten) | in de les | in de les |
| 4b | verdieping | Waarom ASCII-tekst in UTF-8 even groot is (1 minuut) | in de les | in de les |
| 4c en 4d | verdieping | Emoji tellen en de ZoÃ«-fout (4 minuten samen) | huiswerk | huiswerk |
| 5 | verdieping | UTF-8 met de hand: a (2,5 minuten); b tot en met d | geen | beginnen met a in de les, rest huiswerk |
| 6 | vastzetting | Python: ord, geheimschrift, bytes, schrijven en lezen (computer starten kost zelf al twee minuten); 6b3 is een synthese | huiswerk | huiswerk |
| 7 | verdieping | Hoe Python sorteert (verklaring met nummers) | extra | extra |

Haalbaarheid: havo doet 3a, 3b, 3c (4 minuten), 4a (3 minuten) en 4b (1 minuut): samen 8 minuten. Vwo doet 3a en 3b (2 minuten), 3d (2 minuten), 4a en 4b (3 minuten): samen 7 minuten. De laatste minuut is om 5a te beginnen (de 11 plekken invullen); afmaken is huiswerk.

Huiswerk: havo ongeveer 20 minuten (4a afmaken, 4c, 4d en opdracht 6a, 6b1 en 6b2), vwo ongeveer 30 minuten (4c, 4d, 5a afmaken, 5b tot en met 5d en opdracht 6; 6c en 6d mogen vervallen als het te veel is).

Wie bij moment 4 onder de balk bleef, werkt de eerste minuten met mij aan de makkelijkste opdracht (3a) en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 3 vraag ik "Hoe controleer je dat?" (terug met de tabel of `ord`), bij opdracht 4 "Wat is je volgende stap?". Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wat ik veel zie: hoofdletters en kleine letters door elkaar halen (G is 71, g is 103), en tekens tellen in plaats van bytes.

## Afsluiting (exit-ticket)

**Slide 20, 3 minuten.** Vijf vragen op een briefje, naam erop, inleveren bij de deur:

1. A is 65. Welk nummer heeft de E? (doel 1; antwoord: 69)
2. Wat is een code point? (doel 2; antwoord: het nummer van één teken in Unicode)
3. Hoeveel bytes is "Zoë!" in UTF-8? (doel 3; antwoord: 5)
4. Waarom staat bij `open` de `encoding="utf-8"`? (doel 3; antwoord: zodat schrijver en lezer dezelfde afspraak gebruiken en letters als é en ë goed blijven)
5. Wat snap je nog niet helemaal?

Na de les noteer ik per antwoord het percentage. Vraag 1: 69 … %, anders … %. Vraag 2: goed … %, fout … %. Vraag 3: 5 … %, 4 … %, anders … %. Vraag 4: goed … %, fout … %. Is minder dan 80% goed bij vraag 3, dan zet ik aan het begin van C4.5 eerst één voorbeeld op het bord waarin tekens en bytes naast elkaar staan, voordat ik de ophaalvraag stel.

Slide 21 is de vooruitblik (1 minuut): tekst werd nummers. Hoe zet je een plaatje in nummers? "Hoeveel bits kost één stipje op je scherm?" Dat is de volgende les, C4.5.

## Differentiatie havo/vwo

- **Havo:** ASCII-nummers uit de tabel met drie ankers, bytes tellen met de hulptabel (code points gegeven), en uitleggen waarom schrijver en lezer dezelfde `encoding` nodig hebben. Opdracht 3c (ord("7") is geen 7) hoort bij de basis.
- **Vwo:** daarnaast het verschil tussen hoofdletter en kleine letter als één bit (opdracht 3d) en UTF-8 met de hand (opdracht 5): de bits van het code point in het patroon zetten, waarom vervolgbytes met 10 beginnen, en hoe 7, 11 en 16 bits samenhangen met de grenzen van het aantal bytes.
- **Sneller klaar (beide):** opdracht 7 (waarom Python hoofdletters eerst sorteert) en opdracht 6 als de computer er al staat.
- **Meer steun nodig:** de ASCII-tabel staat op het werkblad, met de drie ankers; bij opdracht 4 zijn de code points gegeven. Wie vastloopt bij het tellen, schrijft per teken het aantal bytes eronder en telt daarna op.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| ASCII | ASCII | Een tabel met 128 tekens en hun nummers, in zeven bits | A is 65 | é (dat staat er niet in) |
| Unicode | Unicode | Eén lijst waarin elk teken van elke taal één nummer heeft | é is 233 | Een manier om bytes op te slaan |
| Code point | code point | Het nummer van één teken in Unicode | U+20AC voor € | Het aantal bytes van een teken |
| UTF-8 | UTF-8 (een encoding) | Een afspraak die een code point omzet in één tot vier bytes | é wordt C3 A9 | Het nummer van é |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Het teken 5 is hetzelfde als het getal 5 | Antwoord 8 bij opdracht 3c | Op slide 7 eerst laten voorspellen wat `ord("5")` geeft | Slide 7, rij 5: `ord("5")` is 53; het teken heeft een nummer, het getal rekent | Hypothese |
| Hoofdletter en kleine letter zijn hetzelfde teken | Nummers van A en a gelijk gezet; 65 voor a | Op slide 4 vragen of een A en een a één of twee tekens zijn | Slide 4: ze tellen apart mee, samen 52 | Hypothese |
| Een teken is altijd één byte | Antwoord A bij moment 3, antwoord 3 bij moment 4 | Op slide 15 eerst laten voorspellen: tekens of bytes | Slide 15: `len` van de tekst en van de bytes naast elkaar | Hypothese |
| Unicode is een soort bestand of lettertype | Antwoord A of C bij moment 2 | Unicode steeds "een lijst met nummers" noemen | Slide 11 en 12: Unicode is een lijst met nummers, de nummers zijn code points | Hypothese |
| UTF-8 en Unicode zijn hetzelfde | Zegt "Unicode is 4 bytes" | Het nummer steeds "code point" noemen en de bytes "UTF-8" | Slide 12 en 14: het code point is het nummer, UTF-8 zet het om in bytes. Eén lijst, meer manieren om het op te slaan | Hypothese |
| Een bestand "heeft" letters | "Het bestand is kapot" bij ZoÃ« | Zeggen: een bestand bevat bytes | Slide 17: het bestand bevat alleen bytes, de lezer kiest hoe hij ze uitlegt | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- C4.4` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md). De ASCII-tabel staat achterop het werkblad en geldt als hulpmiddel bij doel 1, ook als ik het werkblad uitdeel zonder opdrachten.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python (bijvoorbeeld Thonny) voor opdracht 6, mag thuis. Doel: doel 1 en 3 controleren met `ord`, `encode` en `len`.
- Slide 4, 8, 10, 14 en 17 hangen aan het kliknummer en geven hetzelfde beeld bij vooruit, terug en direct naar de slide springen. Slide 15 gebruikt het gedeelde `CodeSpoor` (het dient doel 3).
- Er staat geen volledige foutmelding in deze les, alleen de naam `UnicodeDecodeError` op slide 17. `ord`, `chr`, `encode` en `len` werken in elke Python 3; er is dus niets wat op oudere versies anders is.
- Feiten die kunnen veranderen, met bron en jaar:
  - ASCII is gepubliceerd in de jaren zestig (eerste versie 1963, herzien in 1967) door ASA/ANSI (bron: V. Cerf (1969), ASCII format for Network Interchange, RFC 20 (met verwijzing naar USAS X3.4-1968); ANSI History (ansi.org), https://www.rfc-editor.org/rfc/rfc20, geraadpleegd 2026-12-08). In de les noem ik alleen "de jaren zestig".
  - Unicode 18.0 (september 2026) telt 172.808 tekens (Unicode 16.0 uit september 2024 had er 154.998; Unicode 17.0 uit september 2025 had er 159.801) (bron: The Unicode Consortium, Unicode 18.0.0 (unicode.org), https://www.unicode.org/versions/Unicode18.0.0/, geraadpleegd 2026-12-08).
  - Op slide 10 komt de byte E9 als é in een westerse tabel (ISO 8859-1), als щ in ISO 8859-5 en als ι in ISO 8859-7; gecontroleerd met Python 3.13 (`bytes([0xE9]).decode("iso8859-5")`). Windows gebruikte voor Russisch weer een andere tabel (cp1251, daar is E9 een й).
  - Tot en met Python 3.14 gebruikt `open()` zonder `encoding` op Windows de systeemcodering, zoals cp1252 (zo staat het ook in D1.18); vanaf Python 3.15 (PEP 686) staat UTF-8 Mode standaard aan en is UTF-8 de standaard op alle besturingssystemen (bron: PEP 686 — Make UTF-8 mode default (peps.python.org), https://peps.python.org/pep-0686/, geraadpleegd 2026-12-08).
- De kleuren van de brand zijn de enige kleuren in de onderdelen; ze betekenen een groep tekens (slide 4) of een deel van een byte (slide 14).
