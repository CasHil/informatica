# Lesplan H2.2: Welk paradigma past bij welke toepassing?

| | |
| --- | --- |
| **Code** | H2.2 |
| **Domein** | H Databases, subdomein H2 Databaseparadigma's (keuzethema) |
| **Eindtermen** | H2 (naast het relationele paradigma minstens één ander paradigma beschrijven en afwegen; deze les: het afwegen van tabel, document en graaf voor een toepassing) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | H2.1 Niet alles is een tabel: documenten en grafen |
| **Volgende les** | H2.3 Practicum: een database voor een echte situatie |
| **Voorkennis** | het document (een dictionary met lijsten en dictionaries erin) en de graaf als dictionary van lijsten (H2.1); redundantie, "hetzelfde feit op meer dan één plek" (H1.4); regels die de database bewaakt (H1.6); tabellen koppelen met JOIN en tellen met COUNT (C5.3, C5.4). De les is op papier; alleen opdracht 6 (huiswerk) heeft een computer nodig |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. van het relationele paradigma, het documentparadigma en het graafparadigma een sterk en een zwak punt noemen;
2. bij een wijziging van één gegeven tellen op hoeveel plekken je het moet aanpassen, in documenten en in tabellen, en zeggen wat er misgaat als je er één vergeet;
3. bij een toepassing een vorm kiezen met de drie vragen en twee redenen geven.

Waarom dit ertoe doet: de eindterm is niet alleen een ander paradigma beschrijven, maar het ook afwegen. Wie alleen weet dat er documenten en grafen bestaan, kiest op gewoonte. Wie weet wat elke vorm makkelijk en moeilijk maakt, kiest op wat de toepassing vaak doet en wat er mis mag gaan.

De doelen komen op slide 7, na de ontdekking: de klas telt zelf op hoeveel plekken de naam van Eva Lind moet veranderen, en ziet dat een tabel hier wint en een document bij het tonen van een hele pagina.

**Aanname:** H2.1 is de vorige les: de klas kent het document met lijsten en dictionaries erin, het vakje dat kan ontbreken, de graaf als dictionary van lijsten met twee soorten lijnen, en de drie vormen tabel, document en graaf als "vorm". H2.1 zei dat het woord **paradigma** voor deze les bleef; dat gebeurt op slide 6. H2.1 belooft op zijn laatste slide de opening van deze les: Eva Lind verandert haar naam, dat doet slide 3. Het exit-ticket van H2.1 (vraag 3) is de ophaalvraag op slide 2. Van H1.4 neem ik redundantie over; van H1.6 de regels die de database bewaakt (`CHECK`, `FOREIGN KEY`); van C5.3 `COUNT`; van C5.4 `JOIN`. `UPDATE` hebben alleen vwo-leerlingen uit H1.5 gezien; ik laat het alleen in `afweging.py` staan (huiswerk, leerlingen voeren alleen uit). H2.3 is een relationeel practicum zonder documenten of grafen; de drie vragen komen terug in H2.4. H3 (linked data, vwo) komt niet voor.

Woorden in deze les: **paradigma** (een manier om gegevens te ordenen met eigen sterke en zwakke punten: **relationeel** = tabellen met sleutels en koppelingen, **document**, **graaf**), **kopie** (hetzelfde gegeven in meer dan één document), **tegenspraak** (twee plekken zeggen iets anders over hetzelfde), **redundantie** (uit H1.4). De eindterm zegt "paradigma": dat woord leren de leerlingen hier. Voor de rest gebruik ik "vorm" als gewoon woord.

Eerlijk over de vakinhoud: echte databases vervagen de grenzen. Relationele databases kunnen ook JSON bewaren en documentdatabases kunnen tellen. Het lesplan zegt dat bij slide 10 en het gaat steeds om "wat is het makkelijkst" en niet om "wat kan niet".

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over via via, wisbordjes | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4, 5, 6 | Eva Lind trouwt: plekken tellen in documenten en tabel, dan de hele pagina lezen | Zoekt en telt op papier, voorspelt met het wisbordje |
| 0:12 | Leerdoelen | 7 | Benoemt de doelen en het waarom | Luistert |
| 0:13 | Uitleg stap 2 en controle 1 | 8, 9 | Een kopie moet je overal bijhouden | Schrijft, steekt op |
| 0:16 | Uitleg stap 3 en controle 2 | 10, 11 | Eén ding lezen of veel dingen tellen | Schrijft, steekt op |
| 0:19 | Uitleg stap 4 en controle 3 | 12, 13 | Een route van 1 tot 4 stappen | Voorspelt, schrijft, steekt op |
| 0:23 | Uitleg stap 5 | 14 | De drie vragen | Luistert, vult aan |
| 0:25 | Voordoen | 15 | De webwinkel, hardop | Zegt mee |
| 0:29 | Controle 4 | 16 | Drie situaties | Schrijft T, D of G, steekt op |
| 0:31 | Begeleide inoefening, controle 5 | 17 | Ik doe, wij doen, jij doet | Werkblad opdracht 1 en 2, wisbordje |
| 0:36 | Zelfstandig werken | 18 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 19, 20 | Exit-ticket, vooruitblik | Vult briefje in |

Tijden: 3 + 9 + 1 + 3 + 3 + 4 + 2 + 4 + 2 + 5 + 10 + 4 = 50 minuten.

Loopt de les uit: laat slide 10 en 11 vallen (eén ding lezen of tellen; de tabel is al in slide 5 gezien) en doe controle 3 mondeling. Neem het zelfstandig werken terug tot 6 minuten (alleen opdracht 3a tot en met 3c voor beide routes). Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit H2.1: welke vorm past het eerst bij "wie kent wie via via"? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (graaf). De verbindingen zijn het gegeven en je volgt lijnen.
- Wie A kiest (alle drie even goed), denkt dat het niet uitmaakt: dat onderzoeken we vandaag.
- Wie C kiest (tabel), redeneert "je kunt ook koppelen met JOIN". Klopt, maar het kost per stap een koppeling. Dat zien we op slide 12.
- Wie D kiest (document), ziet de lijnen niet.

Heb ik in de briefjes van H2.1 gezien dat veel leerlingen vraag 3 fout hadden? Dan doe ik hier eerst één voorbeeld op het bord: "Is Yara bevriend met iemand die ook Milan kent?", met de graaf van H2.1. Daarna zeg ik: "Vorige les leerden jullie twee nieuwe vormen. Vandaag: wanneer kies je welke? Eerst een verhaal over Eva Lind, dat ik vorige les beloofde."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5, 6 | Een wijziging en een pagina lezen kosten per vorm iets anders; elke vorm heet een paradigma (zelf ontdekt) | Geen sterke en zwakke punten, nog geen regels om te kiezen |
| 1 | 8 | Een kopie in een document moet je overal bijhouden; een vergeten kopie geeft een tegenspraak | Geen `UPDATE`, geen verwijzingen in documenten (alleen vwo, opdracht 3d) |
| 2 | 10 | Wat vaak gebeurt, bepaalt wat past: één ding lezen of veel dingen tellen | Geen indexen, geen snelheid in milliseconden |
| 3 | 12 | Bij een graaf is een stap een ronde van dezelfde lus; in een tabel is elke stap een koppeling erbij | Geen `WITH RECURSIVE`, geen breedte eerst opnieuw |
| 4 | 14 | De drie vragen om te kiezen | Geen kosten, geen echte producten of merken |

**Ontdekken (slide 3 tot en met 6, 9 minuten).**

1. Slide 3, 3 minuten. De drie documenten van H2.1 staan op het scherm. In tweetallen, op papier: "Eva Lind trouwt en heet voortaan Eva Dekker. Op hoeveel plekken pas je de naam aan?" Iedereen schrijft een getal op het wisbordje. Goed: 2. Dan: "Stel dat dit 40 boeken zijn en Eva schreef er 12. Hoeveel plekken? En als je er één vergeet?" Ik laat een paar leerlingen zeggen wat er dan gebeurt, maar leg niets uit.
2. Slide 4, 2 minuten. Voorspel: "Op hoeveel plekken als Eva Lind in een eigen tabel staat?" Klik 1 laat de plekken zien, klik 2 de aantallen: 1 plek tegen 2 plekken.
3. Slide 5, 3 minuten. Voorspel: "De hele pagina van *Code en koffie* tonen: hoeveel losse stukjes zoek je bij elkaar, in tabellen en in documenten?" Klik 1 laat zien welke rijen en welk document, klik 2 telt: 4 tabellen tegen 1 document.
4. Slide 6, 1 minuut. Een leerling zegt de ontdekking in eigen woorden na: de tabel wint bij wijzigen, het document bij een hele pagina lezen. Dan noem ik het woord: een paradigma, een manier om gegevens te ordenen, met eigen sterke en zwakke punten. Ik schrijf op het bord: relationeel (tabellen), document, graaf.

Ik zeg tot slide 6 niets over "beter". Vragen die helpen: "Wie won bij wijzigen? Wie won bij lezen?" "Wat gebeurt er als je een plek mist?"

## Voordoen (hardop denken)

**Slide 15, 4 minuten.** De casus is een webwinkel met kleding (maat, kleur), boeken (schrijver) en lampen (watt). Elke productpagina toont alles van één product. Eén klik per denkstap; ik zeg elke stap hardop:

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Vraag 1. Hebben alle producten dezelfde vakjes? Kleding heeft een maat, een boek een schrijver, een lamp een aantal watt. Nee. Een tabel krijgt dan veel lege vakjes, dat zagen we bij de boeken." |
| 2 | "Vraag 2. Wat gebeurt het vaakst? Bezoekers openen een productpagina: één product, alles erbij. Dat is één ding lezen." |
| 3 | "Vraag 3. Hoe erg is een tegenspraak? Staat er op één pagina een verkeerde kleur, dan is dat vervelend maar niet ernstig. Ik herstel het in dat document." |
| 4 | "Dus: document. Mijn twee redenen: elk product heeft eigen vakjes, en de pagina leest één ding." |

Daarna het tweede deel op het bord, zonder animatie: de betalingen van dezelfde winkel. "Vraag 1: ja, elke betaling heeft bedrag, datum en klant. Vraag 2: tellen en optellen over veel betalingen. Vraag 3: een verkeerd bedrag is ernstig. Dus: tabel, met regels zoals in H1.6." De klas zegt dit deel mee in koor, bij elke vraag. Ik sluit af: "Dezelfde winkel gebruikt dus twee vormen. Dat is gewoon."

**Slide 8, 2 minuten.** Ik loop met de code mee: "Ik loop langs alle documenten. In elk document loop ik langs de auteurs. Staat daar Eva Lind? Dan vervang ik die. Vergeet ik een document, dan staat er in het ene Eva Lind en in het andere Eva Dekker. Is dat dezelfde persoon? De database weet het niet." Ik zeg het woord redundantie hardop: de klas kent het uit H1.4.

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | In 40 documenten staat Eva Lind, je past er 39 aan: wat is het gevolg? | C (één persoon heeft twee namen) | 1, 2 | Slide 4 terug, en opnieuw: wat gebeurt er als je er in 40 documenten één mist |
| 2 | 11 | Hoeveel van elk product per maand: welke vorm past eerst? | A (tabel) | 1 | Slide 10 terug: de tabel voorlezen met de vraag erbij |
| 3 | 13 | Waarom is "via via via" lastig in een tabel? | D (elke stap is een extra koppeling) | 1 | Slide 12 klik 0 tot en met 3 opnieuw, en vragen: "wat verandert er links?" |
| 4 | 16 | Graaf, tabel of document bij drie situaties | G, T, D | 3 | Slide 14 terug: de drie vragen bij de verkeerde situatie samen doorlopen |
| 5 | 17 | Abonnementen en betalingen van de fotoapp: vorm en één woord als reden | tabel, met "tegenspraak" of "tellen" | 3 | Opdracht 2 samen doen voor het zelfstandig werken |

Wat de foute antwoorden betekenen:

- Moment 1, A: denkt dat de computer de tegenspraak ziet; een document is alleen tekst. B: denkt dat de database zelf weet dat het dezelfde persoon is. D: ziet niet dat 39 wel goed zijn.
- Moment 2, B: kijkt naar één product in plaats van alle producten ("hoeveel documenten moet je langs?"). C: ziet geen lijnen tussen producten. D: haalt "beide kunnen alles" uit slide 10 en vergeet de laatste zin.
- Moment 3, A: denkt dat een tabel geen namen kan bewaren: de data is niet het probleem, het zoeken is. B: haalt "één waarde per cel" door elkaar met "één kolom". C: vergeet C5.4, SQL kan koppelen.
- Moment 4, vraag 2 met D: "een document is flexibel". Vraag: "Wat gebeurt er als het saldo in twee documenten staat en één klopt niet?" Vraag 1 met T: "je kunt ook koppelen". Terug naar slide 12.
- Moment 5, document met "flexibel": vraag naar vraag 3. Graaf: vraag naar vraag 2, wat gebeurt het vaakst?

**Begeleide inoefening (slide 17, 5 minuten), werkblad opdracht 1 en 2.** Ik doe: ik loop samen met de klas de drie vragen langs voor het onderdeel "profielen" van de fotoapp (2 minuten): eigen vakjes (een lijst talen of een website), één profiel lezen, een tegenspraak is mild: document. Iedereen schrijft het mee in opdracht 1. Jij doet: iedereen doet de drie andere onderdelen alleen (3 minuten, opdracht 2). Daarna schrijft iedereen de vorm van "abonnementen en betalingen" op het wisbordje, met één woord als reden, en toont het (moment 5). Ik loop langs.

## Zelfstandig werken

**Slide 18, 10 minuten.** Alleen starten als moment 3, 4 en 5 goed gingen. Anders eerst opdracht 2 samen doen en de tijd inkorten. Alles op papier.

| Opdracht | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- |
| 3 | Wijzigen tellen (a, b, c) | in de les | in de les | havo 4, vwo 4 |
| 3d | Een kopie vermijden met een verwijzing | niet | huiswerk | n.v.t. |
| 4 | Vier situaties kiezen en één reden | in de les | niet | havo 5 |
| 5 | De bioscoop-app, advies in vijf zinnen | niet | in de les | vwo 6 |
| 6 | `afweging.py` draaien en veranderen | huiswerk (a tot en met d) | huiswerk (a tot en met e) | havo 15, vwo 25 |
| 7 | Een eigen app in drie onderdelen | extra | extra | 10 |

Havo: opdracht 3 en 4 (9 minuten, met 1 minuut over). Vwo: opdracht 3a tot en met 3c en opdracht 5 (10 minuten, krap: 5b mag huiswerk worden).

**Huiswerk:** havo opdracht 6a tot en met 6d (ongeveer 15 minuten, met computer; `afweging.py` in dezelfde map). Vwo opdracht 3d, 6 met 6e (ongeveer 30 minuten, met computer). Zonder computer: lees de code van `afweging.py` en beantwoord 6b en 6d op papier.

## Afsluiting (exit-ticket)

**Slide 19, 3 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Document: één sterk en één zwak punt (doel 1).
2. Bij welke app past een document? Geef een reden (doel 3).
3. Naam wijzigen in 12 boeken: hoeveel plekken in documenten en in tabellen? (doel 2; antwoord 12 en 1)
4. Wat snap je nog niet helemaal?

Na de les sorteer ik de briefjes op vraag 2. Dat bepaalt wat ik aan het begin van H2.4 herhaal: die les opent met een ophaalvraag over de vorm, en bij veel foute antwoorden doe ik daar eerst één casus samen, met de drie vragen hardop. H2.3 zelf gebruikt de drie vragen niet.

**Slide 20, 1 minuut:** vooruitblik. Met de drie vragen kun je kiezen. In H2.3 bouw je zelf een relationele database, van verhaal tot bewezen werkende vragen (het repaircafé); de drie vragen heb je weer nodig in de eindopdracht H2.4, bij de afweging. Meer zeg ik niet over het practicum.

## Differentiatie havo/vwo

- **Havo:** de drie vragen gebruiken om bij vier gegeven situaties een vorm te kiezen met één reden (opdracht 4). Wijzigen tellen in documenten en in tabellen (opdracht 3a tot en met 3c).
- **Vwo:** afwegen voor een toepassing met meer onderdelen en zelf het nadeel van elke keuze noemen (opdracht 5), en zien dat een document met verwijzingen op een tabel gaat lijken (opdracht 3d en 6e). Het vwo mengt vormen in één app en verdedigt dat.
- **Sneller klaar (beide):** opdracht 7, een eigen app in drie onderdelen.
- **Meer steun nodig:** opdracht 1 met de drie vragen als kaartje op tafel; opdracht 3b samen doen.

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| Eén vorm is altijd het beste | "Tabellen zijn beter" of "documenten zijn modern" | De Eva-Lind-slides: de tabel won bij wijzigen, het document bij lezen |
| Een document kan niet tellen, een tabel kan geen flexibele vakjes | Antwoord C bij moment 2, of "dat kan niet" | Echte databases kunnen veel; het gaat om wat het makkelijkst is en wat je zelf moet doen (slide 10) |
| Kopieën zijn niet erg | Moment 1, antwoord D | Slide 8: een vergeten kopie geeft een tegenspraak die niemand ziet |
| Een tabel is voor betalingen, dus alles wat op geld lijkt is een tabel | Kiest tabel bij alle gegevens met cijfers | Vraag 3: hoe erg is een tegenspraak? Een recept met een verkeerde temperatuur is minder erg dan een verkeerd saldo |
| Je moet één vorm voor de hele app kiezen | "Kies je een document, dan alles document" | Slide 15: de betalingen en de productpagina's van één winkel |
| Een graaf is beter omdat alles met alles verbonden is | Kiest graaf bij moment 5 | Vraag 2: wat gebeurt het vaakst? Een betaling optellen heeft geen lijnen nodig |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- H2.2` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, kladpapier, briefjes voor het exit-ticket.
- Voor opdracht 6 (huiswerk): `afweging.py` uit deze map. Draait met Python 3.11 of nieuwer; er is niets te installeren, want `sqlite3` zit bij Python. Het bestand bevat zelf SQL (een `UPDATE` en een `SELECT` met drie `JOIN`'s); de leerlingen voeren het alleen uit en veranderen alleen `OUD` en `NIEUW`. In de slides komt geen foutmelding voor, dus er is geen verschil per Python-versie.
- Alle namen, titels en gegevens zijn verzonnen. De eindterm komt uit het examenprogramma informatica havo/vwo (H2 Databaseparadigma's), zoals in `curriculum.md` genoemd; nakijken: of het schoolboek dezelfde namen gebruikt (bijvoorbeeld "relationeel" en "NoSQL").
- Slide 4, 5 en 12 hebben een eigen animatie die alleen van het kliknummer afhangt: vooruit, terug en direct springen geven hetzelfde beeld. Op slide 12 telt de zoekopdracht links wandelingen van precies dat aantal stappen, en de functie rechts geeft iedereen binnen dat aantal stappen zonder dubbelen. Het gaat om de vorm van het werk, niet om hetzelfde antwoord.
