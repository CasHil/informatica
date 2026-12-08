# Lesplan B1.9: De kortste route, een algoritme op een graaf

| | |
| --- | --- |
| **Code** | B1.9 |
| **Domein** | B Grondslagen, subdomein B1 Algoritmen |
| **Eindtermen** | B1 (een oplossingsrichting uitwerken tot een algoritme; een standaardalgoritme herkennen en gebruiken: de kortste route met Dijkstra; correctheid onderzoeken met een tegenvoorbeeld), B2 (een graaf als abstracte datastructuur: knopen, kanten, gewichten) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | B1.8 Correctheid: klopt het altijd? |
| **Volgende les** | havo: B2.1 Rij of keten (B1.10 is alleen vwo); vwo: B1.10 Groei vergelijken. Volgens de voorgestelde volgorde in curriculum.md sluit deze les leerjaar 4 af en vallen B1.10 en B2 in leerjaar 5 |
| **Voorkennis** | een tegenvoorbeeld bewijst dat een algoritme fout is, en de zin die na elke ronde waar blijft (B1.8); een tabel stap voor stap bijhouden, spoortabel (D1.7, D2.1); vergelijken van twee getallen en optellen. Niets uit B2: de leerlingen hebben nog nooit een graaf gezien. Voor opdracht 6 (extra): dictionaries (D1.16) |

**Afstemming met B2.4.** B2.4 Grafen staat in curriculum.md in leerjaar 5 (B2 tot en met B4), deze les in leerjaar 4 (B1). Deze les is dus de eerste kennismaking met een graaf, als tekening en met de hand. De woorden zijn die van B2.4: **knoop**, **kant** en **buren** (knopen met een kant ertussen). B2.4 gebruikt in de uitleg geen getallen bij de kanten en noemt ze in zijn vwo-opdracht 6 ook gewichten. Hier heet het getal bij een kant **gewicht**, en is **afstand** altijd de lengte van de kortste route vanaf het begin; dat zeg ik op slide 8. Hoe een programma een graaf opslaat (dictionary van lijsten, matrix) en hoe het hem doorloopt in rondes (breedte eerst), komt in B2.4 aan bod. In deze les staat alleen in het extra-bestand `kortste_route.py` een graaf als dictionary van dictionaries; dezelfde vorm komt terug in B2.4 (vwo, opdracht 6). De enige belofte aan B2.4 is de zin "hoe een programma een graaf opslaat, leer je in B2.4" (sprekersnotities van slide 8 en 18); B2.4 maakt die waar. Het lesplan van B2.4 gaat hier ook van uit: het noemt B1.9 de eerste kennismaking in leerjaar 4 en haalt de vier woorden op zijn slide 5 op.

**Beloftes uit B1.8.** Slide 18 van B1.8 beloofde dat de leerlingen in B1.9 een tegenvoorbeeld zoeken voor "bij elke kruising de kortste weg nemen". Dat is slide 4 van deze les.

Woorden in deze les: **graaf**, **knoop**, **kant**, **buren**, **gewicht**, **route**, **afstand** (de lengte van de kortste route tot nu toe), **via** (de knoop waar je vandaan komt), **vast** (een knoop waarvan de afstand definitief is), **algoritme van Dijkstra**. Voor dit laatste noem ik de naam pas na de ontdekking.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. de kortste route in een gewogen graaf van hoogstens zeven knopen **vinden** met het algoritme van Dijkstra (toepassen). Je laat het zien door de tabel van afstand en via in te vullen en de route van achter naar voren op te schrijven;
2. **uitleggen** waarom "steeds de kortste kant nemen" niet altijd de kortste route geeft, en waarom Dijkstra de knoop met de kleinste afstand wel vast mag zetten (begrijpen). Je laat het zien door een tegenvoorbeeld uit te rekenen en bij een knoop te zeggen waarom geen andere weg korter is;
3. een situatie (kaart, netwerk) als graaf **beschrijven** (begrijpen). Je laat het zien door de knopen, kanten en gewichten te noemen en de lengte van een route erover op te tellen.

Waarom dit ertoe doet: routeplanners, het internet en de bezorger van een webwinkel zoeken de kortste route in een graaf. Het is ook een algoritme waarbij de eerste gedachte (steeds de kortste kant) fout blijkt, net als bij het wisselgeld met munten van 4, 3 en 1 in B1.1 en B1.8: het tegenvoorbeeld van B1.8 in de praktijk.

De doelen komen op slide 7, na de ontdekking. Dat is een bewuste keuze: de leerlingen vinden eerst zelf de regel "de dichtstbijzijnde nieuwe knoop ligt vast". De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over een tegenvoorbeeld (B1.8) | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4, 5, 6 | Kaart, "steeds de kortste kant" laten falen, dan stap voor stap vastzetten | Zoekt in tweetallen, voorspelt welke kruising vastligt |
| 0:13 | Leerdoelen | 7 | Benoemt de drie doelen en het waarom | Luistert |
| 0:14 | Uitleg stap 1, controle 1 | 8, 9 | De woorden knoop, kant, gewicht; wisbordvraag | Rekent een route uit |
| 0:17 | Voordoen | 10 | Denkt hardop bij Dijkstra met een afstandstabel | Kijkt, zegt mee |
| 0:24 | Controle 2 en 3 | 11, 12 | Twee wisbordvragen | Schrijft, steekt op |
| 0:27 | Uitleg stap 2, controle 4 | 13, 14 | Waarom de dichtstbijzijnde vastligt | Voorspelt, schrijft, steekt op |
| 0:31 | Begeleide inoefening, controle 5 | 15 | Tabel op het bord, daarna loslaten | Werkblad opdracht 1 |
| 0:37 | Zelfstandig werken | 16 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:45 | Afsluiting | 17, 18 | Exit-ticket, vooruitblik | Vult briefje in |

Samen: 3 + 10 + 1 + 3 + 7 + 3 + 4 + 6 + 8 + 5 = 50 minuten (ontdekken 10 minuten: slide 3 en 4 elk 2, slide 5 vijf, slide 6 één; exit-ticket 4 en vooruitblik 1).

Het langste stuk uitleg achter elkaar is het voordoen op slide 10: 7 minuten, met bij elke klik de vraag "Wie ligt vast?" aan de klas.

Loopt de les uit, dan sla ik controle 3 (slide 12) over en doe ik op slide 13 alleen klik 1 en 4, met controle 4 erachteraan. Levert dat te weinig tijd op, dan doe ik bij opdracht 1 alleen ronde 1 tot en met 4 klassikaal en kort ik het zelfstandig werken in tot 6 minuten; opdracht 2 wordt dan voor havo gedeeltelijk huiswerk. Controle 2, controle 5 en het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit B1.8: een algoritme slaagde voor honderd tests en geeft bij één invoer een foute uitkomst. Wat weet je dan? Iedereen schrijft een letter op het wisbordje en steekt het op mijn teken tegelijk omhoog.

- Goed antwoord: C (het is zeker fout). Eén tegenvoorbeeld bewijst dat het fout is.
- Wie D kiest, haalt geslaagde tests en een tegenvoorbeeld door elkaar: bij een tegenvoorbeeld is het wel bewezen.
- Wie A kiest, kijkt naar de honderd tests die slaagden. Wie B kiest, weet dat er iets mis is, maar ziet niet dat één tegenvoorbeeld al een bewijs is.
- Vervolgvraag, mondeling: "Waarvoor gebruikt een routeplanner een algoritme?" Dan de ontdekking.
- Tweede vraag, mondeling, uit D1.7. Ik schrijf op het bord: `x = 10`, dan `while x > 4:` met daarin `x = x - 3`. "Welke waarde heeft `x` als de lus klaar is?" Vier. Wie zeven zegt, stopt na één ronde. Wie één zegt, trekt door tot onder de vier. Een tabel stap voor stap bijhouden heb ik straks nodig voor de afstandstabel.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen doet de leerling steeds iets.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5, 6 | Steeds de kortste kant nemen is fout (tegenvoorbeeld), en de dichtstbijzijnde nieuwe kruising ligt vast (zelf ontdekt) | Nog geen namen, geen tabel |
| 1 | 8 | De woorden knoop, kant en gewicht voor wat ze al deden | Geen opslag in een programma (B2.4), geen gerichte grafen |
| 2 | 10 | De afstandstabel met afstand, via en vast; een afstand verbeteren zolang de knoop niet vastligt | Geen code; geen wachtrij |
| 3 | 13 | Waarom de dichtstbijzijnde vastligt: een andere weg loopt via een verdere knoop | Geen formeel bewijs; negatieve gewichten alleen vwo (opdracht 3) |

**Verbinding:** op slide 4 en 13 koppel ik deze les aan B1.8 (vorige les): het tegenvoorbeeld voor "steeds de kortste kant" en de zin die na elke ronde waar blijft, nu voor de knopen die vastliggen.

Bewust niet in deze les: hoe een programma de graaf opslaat (B2.4), hoe snel Dijkstra is (vwo telt in opdracht 5c alleen het aantal rondes; groei vergelijken is B1.10), andere routealgoritmen en kanten met een richting.

**Ontdekken (slide 3 tot en met 6, 10 minuten).**

1. Slide 3: de kaart van A naar F. De getallen zijn minuten fietsen. Tweetallen, twee minuten: "Zoek de kortste route. Schrijf op hoe je het deed." Ik zeg nog geen woorden als knoop of kant.
2. Slide 4: wie koos steeds de kortste weg? Eerst voorspellen hoe lang die route wordt (14), dan klik voor klik. Klik 5 laat de echte kortste route (11) zien. De klas let op welke kant bij elke kruising wordt gekozen. Een leerling verklaart waarom het mis ging: bij C ging je naar D (3), maar E (4) was slimmer.
3. Slide 5: klik voor klik de afstanden. De klas let op de afstand bij elke kruising. Voor elke "vast"-klik vraag ik: "Van welke kruising weet je nu zeker hoe ver hij is?" Een leerling verklaart waarom. Bij B (3): elke andere weg naar B begint met de kant naar C, en die is al 6. Bij C (5): rechtstreeks vanuit A is het 6 en vanuit B 5, en elke omweg loopt eerst langs D, en D is al 10 ver. Ik zeg de naam Dijkstra nog niet.
4. Slide 6: een leerling zegt de regel in eigen woorden: "De dichtstbijzijnde die nog niet vastligt, ligt vast." Ik zeg erbij wat het verschil met slide 4 is: daar was het de kruising het dichtst bij waar je staat, hier de kruising het dichtst bij het begin. Dan pas de naam (Edsger Dijkstra, Nederlandse informaticus; zie Materiaal voor de bron).

## Voordoen (hardop denken)

**Slide 10, 7 minuten.** Nieuwe kaart met de afstandstabel. De klas let op welke afstand verbetert, en een leerling verklaart waarom D bij klik 5 verbeterd wordt. Ik stel mezelf steeds dezelfde drie vragen: "Wie ligt vast?" "Wat zijn de buren?" "Is het via mij korter?"

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "A is het begin: afstand 0, en vast. De rest is nog onbekend." |
| 1 | "Buren van A zijn de knopen met een kant naar A. B is 0 + 3 = 3, C is 0 + 5 = 5, D is 0 + 7 = 7. Via A: dat schrijf ik erbij." |
| 2 | "Wie ligt nu vast? De kleinste afstand van wat niet vastligt: B met 3." |
| 3 | "Buren van B: E is 3 + 9 = 12. Nieuw, dus ik schrijf het op." |
| 4 | "De kleinste van de rest: C met 5. Die ligt vast." |
| 5 | "Buren van C: D wordt 5 + 1 = 6. Dat is korter dan 7, dus ik verbeter D: via C. E wordt 5 + 3 = 8, korter dan 12: verbeterd." |
| 6, 7 | "D met 6 ligt vast. Buren van D: F is 6 + 4 = 10." |
| 8, 9 | "E met 8 ligt vast. F via E is 8 + 5 = 13. Niet korter dan 10, dus F blijft 10 via D." |
| 10, 11 | "F ligt vast. De route lees ik van achter naar voren af met via: F komt van D, D van C, C van A. Route A, C, D, F: 10." |

Bij klik 5 zeg ik: een afstand die ik eerder opschreef, kan ik nog verbeteren zolang de knoop niet vastligt. Ter vergelijking de gulzige route (steeds de kortste kant): A naar B (3), B naar E (9), E naar C (3), C naar D (1), D naar F (4) is samen 20, tegen 10.

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment antwoordt iedereen tegelijk op een wisbordje en ga ik pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Hoe lang is de route A, C, E, F? | B (12) | 3 | Kanten één voor één aanwijzen: 6 + 4 + 2 |
| 2 | 11 | In de tabel: welke knoop zet je nu vast? (geen meerkeuze: iedereen schrijft de naam van de knoop) | knoop C (kleinste afstand van wat niet vastligt) | 1 | Slide 10, klik 4: de regel hardop |
| 3 | 12 | X vast met 5, kant weegt 4, Y heeft 11: wat wordt Y? | A (9) | 1 | Slide 10, klik 5: "is het via mij korter?" |
| 4 | 14 | Alleen het begin vast; P 4, Q 6, R 9: welke knoop mag je vastzetten, en waarom? | C (P, want elke andere weg is minstens 6) | 2 | Slide 13: waar zou een kortere weg moeten beginnen? |
| 5 | 15 | Kaart 3: hoe ver is F van A? | 9 | 1 | De tabel rij voor rij op het bord afmaken |

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A (11): de leerling geeft de kortste route in plaats van de gevraagde. Antwoord C of D: een rekenfout of een gewicht verkeerd gelezen.
- Moment 2, knoop B: de leerling kiest een knoop die al vastligt. Knoop D: de volgende in de tabel, zonder de afstanden te vergelijken. Knoop E: de knoop die het laatst is bijgewerkt, of de grootste afstand. Knoop F: het einddoel.
- Moment 3, antwoord B (11): de leerling vergelijkt niet. Antwoord C (4): alleen het gewicht. Antwoord D (15): 11 + 4.
- Moment 4, antwoord A (Q, midden) of B (R, verst): de leerling kiest op een bijzaak. Antwoord D (geen): de leerling denkt dat je alles moet weten voor je iets vastzet.
- Moment 5, antwoord 11: de leerling geeft de afstand van C, de knoop die het laatst vast kwam. Antwoord 15: steeds de kortste kant genomen (A, D, B, C, F). Antwoord 16: de route A, B, C, F; B is niet verbeterd van 5 naar 4 en F is via C bereikt.

**Begeleide inoefening (slide 15, 6 minuten), werkblad opdracht 1.** Kaart 3, zes rondes in een spoortabel.

- Vooraf zeg ik: de tabel op het werkblad is die van slide 10, maar elke ronde krijgt een eigen regel, zodat je kunt terugzien welke afstand je hebt verbeterd.
- Ronde 1 en 2 doe ik op het bord en de klas zegt mee (ik doe, jullie helpen): A vast, B 5 en D 2; D vast, B wordt 4 (verbeterd), E wordt 6.
- Ronde 3 en 4 in tweetallen (wij doen): B vast, C 13; E vast, C blijft 13 (15 is niet korter), F is 9.
- Ronde 5 en 6 alleen (jij doet): F vast, C wordt 11 (verbeterd); C vast.
- Na de tabel schrijft de klas de afstand van F op het wisbordje. Daarna lezen we de route af.

## Zelfstandig werken

**Slide 16, 8 minuten.** Pas beginnen als moment 2, 3 en 5 goed gingen. Anders doe ik de eerste vier rondes van opdracht 2 klassikaal en wordt de rest huiswerk.

De instructie telt mee in de acht minuten en staat ook op de slide:

- Wat: havo opdracht 2; vwo opdracht 2a, 2b en 3.
- Hoe: alleen, op papier. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: acht minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee en geef opmerkingen, geen cijfer. Wat huiswerk is, doe je thuis.
- Klaar: opdracht 4a.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 2a, 2b | vastzetting | Kaart 4 (zeven knopen): tabel en route | in de les | in de les | 6 (havo), 5 (vwo) |
| 2c | verdieping | Steeds de kortste kant: hoe lang wordt het? | in de les | overslaan (1b was dezelfde vraag) | 1 |
| 3 | verdieping | Negatief gewicht: Dijkstra faalt | extra | in de les | 2 in de les, de rest thuis |
| 4a | verdieping | Een graaf in het echt: drie situaties | huiswerk | huiswerk | 4 |
| 4b | synthese | De schoolkaart: tekenen, tabel en route | huiswerk | extra | 8 |
| 5 | verdieping | Alle routes proberen tegenover Dijkstra | extra | huiswerk | 8 |
| 6 | synthese | Python: `kortste_route.py` lezen en draaien | extra | extra | 15 |

Wat past er in acht minuten? Het werkblad en de tabel klaarleggen kost 1 minuut. Havo: 2a en 2b (6 minuten) en 2c (1 minuut). Vwo: 2a en 2b (5 minuten) en een begin met 3 (2 minuten). Zeven rondes in zes minuten is krap: wie 2a niet af heeft, maakt de laatste rondes thuis af. Wie klaar is, begint aan 4a.

Huiswerk havo: de rest van opdracht 2 en opdracht 4, ongeveer 15 minuten. Huiswerk vwo: de rest van opdracht 3, opdracht 4a en 5, ongeveer 20 minuten. Opdracht 6 is extra en heeft een computer nodig: ongeveer 15 minuten, opstarten meegeteld.

Wie bij moment 2, 3 of 5 onder de balk zat, werkt de eerste minuten met mij aan de eerste rondes van opdracht 2, de makkelijkste, en gaat daarna zelfstandig verder. Ik loop eerst langs de leerlingen die bij moment 5 een ander getal dan 9 hadden. Tijdens het rondlopen vraag ik naar de aanpak, niet naar het antwoord: bij opdracht 2 "Hoe controleer je dat?", bij opdracht 3 en 4 "Wat is je volgende stap?".

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Metrokaart: wat zijn de knopen, kanten en gewichten? (doel 3; stations, verbindingen, reistijden)
2. De kaart op de slide (A-B 1, B-D 9, A-C 2, C-D 3). Van A naar D: waarom is steeds de kortste kant fout? (doel 2; A, B, D is 10, A, C, D is 5)
3. Dezelfde kaart: welke afstand geeft Dijkstra aan D, en via welke knoop? (doel 1; 5 via C)

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … %. Vraag 2: met getallen … %, zonder … %. Vraag 3: 5 via C … %, anders … %. Ik sorteer de briefjes op vraag 2. Wie "het kost meer" schrijft zonder voorbeeld, heeft het tegenvoorbeeld uit B1.8 nog niet begrepen. Is bij een vraag minder dan 80% goed, dan begin ik de volgende les (B1.10 of B2.1) met één wisbordvraag van dat soort, hoogstens twee minuten.

**Slide 18, 1 minuut.** Vooruitblik. Vwo: B1.10 rekent uit hoe snel het werk groeit als je alle mogelijkheden zou proberen (opdracht 5 begint daar al mee; B1.10 pakt het op met 2ⁿ en noemt de ruitenketen in de voorkennis). Iedereen: B2.4 laat zien hoe een programma een graaf opslaat; dat staat in het lesplan van B2.4. Volgens de voorgestelde volgorde zit er een zomervakantie tussen deze les en die twee lessen, dus ik beloof de klas niets voor "volgende week".

## Differentiatie havo/vwo

- **Havo:** het algoritme met de hand uitvoeren op een kaart van zeven knopen, het tegenvoorbeeld voor "steeds de kortste kant" (2c) en een graaf in de eigen omgeving herkennen en doorrekenen (opdracht 4).
- **Vwo:** opdracht 3 (waarom de redenering negatieve gewichten niet toelaat: de zin van slide 13 gaat dan niet meer op) en opdracht 5 (het aantal routes wordt met elke ruit twee keer zo groot, bij Dijkstra gebeurt dat niet; de aanloop naar B1.10).
- **Sneller klaar (beide):** in de les opdracht 4a op papier; met een computer opdracht 6, het algoritme in Python lezen en draaien. De graaf als dictionary is een voorproefje: de uitleg komt in B2.4.
- **Meer steun nodig:** opdracht 1 met rondes 1 en 2 ingevuld; bij opdracht 2 alleen rondes 1 tot en met 4 en daarna de route.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Graaf | graaf | Knopen met kanten ertussen, en bij elke kant een gewicht | Een metrokaart: stations, verbindingen en reistijden | Een plattegrond op schaal |
| Afstand | afstand | De lengte van de kortste route vanaf het begin die je tot nu toe kent | D heeft op slide 10 uiteindelijk afstand 6 | Het gewicht van één kant |
| Vast | vast | Een knoop waarvan de afstand niet meer kan verbeteren | B met 3 op slide 10 | D met 7 na klik 1: die wordt later nog 6 |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De kortste kant bij elke kruising geeft de kortste route | De leerlingen kiezen steeds de kleinste kant (slide 3) | Eerst zelf laten zoeken (slide 3), pas daarna de naam van het algoritme | Slide 4: 14 tegenover 11, en opdracht 2c: 27 tegenover 12 | Hypothese |
| "Dichtstbijzijnde" is de knoop het dichtst bij de knoop die net vast kwam | De leerling zet de buur met de kleinste kant vast in plaats van de kleinste afstand in de tabel (D bij moment 2 komt hier soms vandaan) | Op slide 6 het verschil met slide 4 hardop zeggen | Slide 6: het dichtst bij het begin. In de tabel: de kleinste afstand, niet het kleinste gewicht | Hypothese |
| Een eenmaal opgeschreven afstand is definitief | De leerling verbetert D niet bij klik 5 van slide 10 | Bij klik 1 al zeggen dat een afstand nog kan verbeteren | Zeg: pas als hij vastligt is hij definitief | Hypothese |
| De dichtstbijzijnde knoop van het begin ligt vast, ook de buren van die knoop | De leerling zet na het vastzetten van B ook zijn buren vast | Bij elke ronde "Wie ligt vast?" vragen aan de klas | De regel: de kleinste afstand van de hele rest, niet van de buren van B | Hypothese |
| De route lees je voorwaarts af | De leerling begint bij A en volgt via | Bij klik 11 van slide 10 hardop van achter naar voren lezen | Via wijst terug: begin bij F | Hypothese |
| Een graaf is een plattegrond | De leerling zegt dat de tekening op schaal moet zijn | Gewichten als getal naast de kant laten zien (slide 8) | Een graaf zegt alleen wat verbonden is en wat het kost | Hypothese |
| Dijkstra werkt altijd | De leerling zegt dit bij opdracht 3 | Op slide 13 zeggen dat de redenering gewichten van 0 of meer aanneemt | Negatieve gewichten maken de redenering van slide 13 onwaar: een omweg kan dan korter worden | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- B1.9` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket, potlood en gum (de tabel wordt doorgestreept).
- Het bestand [`kortste_route.py`](kortste_route.py) voor opdracht 6 (extra), klaarzetten in de digitale leeromgeving. Het draait op elke Python 3-omgeving, bijvoorbeeld Thonny. Er komen geen foutmeldingen voor in deze les, dus er is geen verschil tussen Python-versies.
- Slide 3, 4, 5, 8, 9, 10, 13, 15, 16 en 17 gebruiken `Kaart` uit de map `components/` van deze les. Alles hangt van het kliknummer af: vooruit klikken, terug klikken en direct naar de slide springen geven hetzelfde beeld. Kaart 3 staat op slide 15 (opdracht 1), kaart 4 op slide 16 (opdracht 2), de kaart van het exit-ticket op slide 17. Het werkblad geeft kaart 3 en 4 ook als lijst van kanten, voor wie het bord slecht ziet of thuis verder werkt.
- Bron voor de naam Dijkstra: Edsger W. Dijkstra, "A note on two problems in connexion with graphs", Numerische Mathematik 1 (1959), bladzijde 269 tot 271, <https://link.springer.com/doi/10.1007/BF01386390>. Hij bedacht het algoritme in 1956 en publiceerde het drie jaar later (nagekeken op 6 december 2026 bij Springer en in een overzicht van Cornell University over de geschiedenis van het algoritme).
