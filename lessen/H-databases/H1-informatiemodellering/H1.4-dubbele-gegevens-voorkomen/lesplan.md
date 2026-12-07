# Lesplan H1.4: Dubbele gegevens voorkomen: normaliseren

| | |
| --- | --- |
| **Code** | H1.4 |
| **Domein** | H Databases, subdomein H1 Informatiemodellering (keuzethema) |
| **Eindtermen** | H1 (een informatiemodel opstellen voor een eenvoudige praktische situatie en daarmee een database definiëren; deze les: controleren of de tabellen van het model geen gegevens dubbel bewaren), met C5 als voorkennis |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | H1.3 Van model naar tabellen |
| **Volgende les** | H1.5 Een database bouwen met SQL |
| **Voorkennis** | tabel, rij, kolom, primaire sleutel en verwijzing (C5.1); gegevens ophalen uit meer tabellen met JOIN (C5.4); het idee van model en tabellen uit H1.1 tot en met H1.3. De les is op papier |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. in een lijst met dubbele gegevens aanwijzen wat dubbel staat en voorspellen welke fout dat geeft bij wijzigen, toevoegen en verwijderen;
2. per kolom van een lijst bepalen bij welk ding ze hoort, met de test "de ... van de ...";
3. een lijst normaliseren: één waarde per cel, elk ding in een eigen tabel, en controleren dat er niets verloren is gegaan.

Waarom dit ertoe doet: een database die hetzelfde feit op meer plekken bewaart, spreekt zichzelf vroeg of laat tegen. Wie goed normaliseert, hoeft nooit op meer dan één plek te wijzigen. Het is ook de controle op je eigen tabellen uit H1.3.

De doelen komen op slide 7, na de ontdekking. Dat is een bewuste keuze: de klas ontdekt eerst zelf drie fouten die dubbele gegevens geven, en knipt de lijst zelf in stukken. Daarna krijgt het idee een naam.

**Aanname:** H1.1 (entiteiten, attributen, verbanden), H1.2 (ER-diagram, sleutel) en H1.3 (van model naar tabellen, tussentabel) zijn gegeven. De klas weet daar dat een entiteit een tabel wordt, dat de verwijzing aan de N-kant komt en dat een veel-op-veel-verband een tussentabel krijgt; ik gebruik "tabel" en "verwijzing" en noem in opdracht 4c de tussentabel. Een "ding" in deze les is een entiteit uit H1.1; ik zeg dat één keer hardop bij slide 12. De les bouwt niet op de Smash-casus: ze heeft eigen gegevens (de schoolbieb, een pizzeria, een sportclub, concertkaartjes), maar opdracht 5e laat de leerling de tabellen uit H1.3 zelf controleren. H1.3 eindigt met de vraag "hoe voorkom je dat een feit op meer plekken staat?"; ik pak die op in de afsluiting van de ophaalvraag (slide 2). C5.1 (tabel, primaire sleutel, verwijzing) en C5.4 (JOIN, om de gegevens weer samen te zetten) komen uit de kern. De termen "normaliseren" en "redundantie" zijn nieuw. De officiële namen "eerste, tweede en derde normaalvorm" komen alleen in de vwo-opdracht (opdracht 6) voor. In deze les staan namen (Sam, Noor) als sleutel van een tabel, om de lijsten kort en leesbaar te houden. Dat botst met H1.2, waar de klas leerde dat een naam geen goede sleutel is (drie Sams). Daarom zeg ik bij slide 14 vooraf dat hier elke naam maar één keer voorkomt en dat je in het echt een nummer kiest, en op het werkblad staat dat ook. De bieb krijgt de nummers op slide 5 (klik 3): `uitleningen(uitleen_id, lid_id, boek_id, datum)`, `leden(lid_id, naam, klas)`, `klassen(klas, mentor)` en `boeken(boek_id, titel, schrijver)`. Die vorm bouwt H1.5. H1.5 bouwt de bieb van deze les met SQL; ik geef H1.5 de vier tabellen uit opdracht 1.

Woorden in deze les: **redundantie** (hetzelfde feit staat op meer dan één plek), **normaliseren** (een tabel zo opdelen dat elk feit op één plek staat), **één waarde per cel**, **de test "de ... van de ..."** (is een kolom een eigenschap van de rij, of van een ander ding). "Anomalie" noem ik alleen in een sprekersnotitie en op het werkblad (kleine letters), niet in de vragen. Een "feit" is een gegeven met zijn eigenaar, zoals "de mentor van 4H is Jansen". Een "ding" is een soort uit C2.1; in H1.1 heet dat een entiteit.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over de schooldatabase (C5.1), wisbordjes | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4, 5, 6 | De uitleenlijst van de bieb: drie situaties, dan de lijst in tabellen knippen | Zoekt in tweetallen wat misgaat, tekent streepjes bij kolommen die bij elkaar horen |
| 0:12 | Leerdoelen | 7 | Benoemt de drie doelen en het waarom | Luistert |
| 0:13 | Uitleg stap 1 en controle 1 | 8, 9 | Redundantie en de drie fouten | Schrijft, steekt op |
| 0:16 | Uitleg stap 2 en controle 2 | 10, 11 | Eén waarde per cel | Schrijft, steekt op |
| 0:19 | Uitleg stap 3 en controle 3 | 12, 13 | De test "de ... van de ..." | Doet de test, schrijft, steekt op |
| 0:23 | Voordoen | 14 | Pizzabestellingen splitsen, hardop | Luistert, zegt de test mee |
| 0:28 | Begeleide inoefening, wij doen | 15 | Sportclub splitsen, de klas zegt de test | Werkblad opdracht 2a tot en met 2d |
| 0:31 | Begeleide inoefening, jij doet, controle 4 | 16 | Concertkaartjes, één minuut stil | Werkblad opdracht 2e, wisbordje |
| 0:34 | Zelfstandig werken | 17 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:45 | Afsluiting | 18, 19 | Exit-ticket, vooruitblik | Vult briefje in |

Tijden: 3 + 9 + 1 + 3 + 3 + 4 + 5 + 3 + 3 + 11 + 4 + 1 = 50 minuten.

Loopt de les uit: laat klik 3 op slide 5 (de tabellen met nummers) vallen (H1.5 geeft de nummers zelf en begint met de vier tabellen), doe controle 2 mondeling en neem het zelfstandig werken terug tot 8 minuten (alleen opdracht 3a tot en met 3c voor havo en vwo; de rest wordt huiswerk). Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit C5.1: in de schooldatabase staat Sam in `leerlingen` en heeft hij vier cijfers in `cijfers`. Sam verhuist. Hoeveel rijen pas je aan? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: C (1). Alleen de rij van Sam in `leerlingen`. Elk cijfer wijst met `leerling_id` naar die rij.
- Wie A (4) kiest, denkt dat de woonplaats bij elk cijfer staat: de leerling heeft de tabellen van C5.1 niet voor ogen.
- Wie B (14) kiest, denkt aan de grote lijst uit C5.1 (14 aanpassingen).
- Wie D (24) telt alle cijfers.

Daarna zeg ik: "In C5.1 kozen jullie zelf voor losse tabellen. Vorige les eindigde met de vraag hoe je voorkomt dat een feit op twee plekken staat en elkaar tegenspreekt. Vandaag zien jullie zelf wat er misgaat en leer je voor elke tabel te beslissen."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen doet de leerling iets.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 6 | Zelf ontdekt: dubbele gegevens geven fouten, en je lost het op door tabellen te knippen waarin elke tabel over één ding gaat | Nog geen namen |
| 1 | 8 | Redundantie: hetzelfde feit op meer dan één plek geeft drie fouten | Geen bewuste kopieën (opdracht 7) |
| 2 | 10 | Eén waarde per cel | Geen naam "eerste normaalvorm" (opdracht 6) |
| 3 | 12 | Elke kolom hoort bij het ding dat ze beschrijft: de test "de ... van de ..." | Geen pijlen of afhankelijkheden (opdracht 6) |

**Ontdekken (slide 3 tot en met 6, 9 minuten).**

1. Slide 3, 5 minuten, werkblad opdracht 1: ik laat de uitleenlijst zien, zeg in één zin dat de bieb alle uitleningen in één lijst bijhoudt, en lees de drie situaties voor: a (nieuwe mentor van 4H: hoeveel plekken?), b (een nieuw boek, nog niet geleend: welke regel schrijf je?), c (rij 4 wissen: wat weet je dan niet meer?). Tweetallen schrijven de antwoorden op. Ik zeg niets over normaliseren. Vragen die helpen: "Wat staat hier steeds opnieuw?" "Wat moet je verzinnen om de regel te kunnen schrijven?"
2. Slide 4, 2 minuten: eerst twee tweetallen hun antwoord laten zeggen, dan klik 1 (zes plekken voor de mentor), klik 2 (het nieuwe boek: je moet een lid en een datum verzinnen), klik 3 (rij 4 wissen: het boek en Tim Ouwens zijn weg). Ik vraag: "Alle drie komen door hetzelfde. Waardoor?" Een leerling zegt: dingen die bij elkaar horen staan door elkaar, en dingen staan dubbel.
3. Slide 5, 2 minuten, werkblad opdracht 1d: klik 0, de tweetallen tekenen streepjes onder de kolommen die bij elkaar horen (1 minuut). Dan klik 1 (vier groepen in kleur), klik 2 (de vier tabellen), klik 3 (de nummers). Ik vraag: "Hoe weet je nu welk lid bij uitlening 4 hoort?" Ze zeggen: met een nummer, zoals in C5.1.
4. Slide 6: "Elke tabel gaat over één soort ding." Een leerling zegt het in eigen woorden. Ik zeg: "Dit knippen heet normaliseren."

## Voordoen (hardop denken)

**Slide 14, 5 minuten.** De pizzeria schrijft elke bestelling in één lijst: `bestellingen(bestel_id, klant, adres, pizza, prijs)`. Ik doe één test voor elke kolom, steeds met dezelfde zin "de ... van de bestelling", zodat de klas het patroon hoort. Eén klik per denkstap.

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Hier is de lijst van een pizzeria. Eén ding eerst: ik ga elke kolom testen met dezelfde zin, 'de ... van de bestelling'." |
| 1 | "Waar gaat één rij over? Over één bestelling. Daarom is `bestel_id` de sleutel: die is voor elke rij anders." |
| 2 | "De klant van de bestelling. Dat klinkt goed. Blijft." |
| 3 | "Het adres van de bestelling? Hmm. Nee: het adres van de klant. En kijk: Noor staat drie keer met Kerkstraat 4. Dit hoort niet in deze tabel." |
| 4 | "De pizza van de bestelling. Klinkt goed. Blijft." |
| 5 | "De prijs van de bestelling? Nee, de prijs van de pizza. Margherita staat drie keer met 9. Hoort ook ergens anders." |
| 6 | "Dus drie dingen: bestelling, klant, pizza. Elk een eigen tabel. De klant krijgt zijn adres, de pizza zijn prijs." |
| 7 | "Nu controleer ik: kan ik bestelling 3 nog helemaal teruglezen? Noor, pizza Salami. Adres uit klanten: Kerkstraat 4. Prijs uit pizzas: 11. Klopt. Niets verloren, niets dubbel." |

Wat ik bewust niet doe: nummers als sleutel voor klant en pizza (dat komt in H1.5 en H1.6), klanten met dezelfde naam. Als een leerling het vraagt: "Goed gezien. Dat los je volgende les op met een nummer."

## Begeleide inoefening en controle van begrip

Vier controlemomenten, plus de ophaalvraag. Elke keer schrijft iedereen op een wisbordje en steekt tegelijk op. Ik ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Rij 3 (film Wolk, regisseur Bos) wordt gewist. Wat weet je niet meer? | B (dat Wolk bestaat, en van wie) | 1 | Terug naar slide 4, klik 3. Dan nog één voorbeeld: rij 1 wissen. Wat ben je kwijt? Niets, want Zee en Aarts staan er nog |
| 2 | 11 | Hoe maak je van "tennis, judo" één waarde per cel? | D (Noor twee rijen) | 3, eerste stap | Slide 10 nog eens, met de vraag "hoe zoek je iedereen die judo doet?" |
| 3 | 13 | Welke kolom hoort niet bij de reis? | A (land) | 2 | De test hardop doen bij alle vier de kolommen: "het land van de reis?" Klinkt gek: het is het land van de bestemming |
| 4 | 16 | Welke tabellen horen bij kaart, bezoeker, adres, concert, datum? | C | 3 | Opdracht 3a en 3b klassikaal, daarna het zelfstandig werken inkorten tot opdracht 3 |

Wat de foute antwoorden betekenen:

- Ophaalvraag, A: telt de cijfers van Sam. B: de lijst van C5.1 (14 regels). D: telt alle cijfers.
- Moment 1, A (niets): denkt dat wissen alleen dat kaartje raakt. C (wie de regisseur van Zee is): verwart wat dubbel staat (Zee, Aarts) met wat maar één keer staat (Wolk, Bos). D (hoeveel kaartjes): telt, terwijl dat nog klopt (drie rijen).
- Moment 2, A, B of C: laat de lijst in de cel staan. Vraag: "Staan er nu twee waarden in één cel?"
- Moment 3, B (datum): "de datum van de reis" klinkt goed, de leerling doet de test niet. C (bestemming): idem. D (reis): denkt dat de sleutel er niet bij hoort.
- Moment 4, A: het adres staat nog bij het kaartje (dubbel bij een bezoeker met meer kaartjes). B: concert en datum hangen aan de bezoeker. D: het kaartje wijst nergens naar, dus je weet niet meer van wie hij is. Vraag: "Kun je kaart 3 nog helemaal teruglezen?"

**Wij doen (slide 15, 3 minuten), werkblad opdracht 2a tot en met 2d.** De sportclub: `inschrijvingen(nr, sporter, sport, trainer)`. De klas zegt de test, ik klik. Klik 0: waar gaat een rij over? Klik 1: de trainer van de inschrijving klinkt gek, hij hoort bij de sport. Klik 2: twee tabellen, en de controle: inschrijving 5 is Sam, judo, trainer Smid. Als een leerling zegt dat Sam nu nog twee keer staat (in `inschrijvingen`): "Klopt, en dat mag: in `inschrijvingen` is Sam een verwijzing, geen feit over Sam. Maar heeft Sam gegevens (geboortejaar)? Dan krijgt hij een eigen tabel: dat is opdracht 6."

**Jij doet (slide 16, 3 minuten), moment 4.** Eén minuut stil nadenken met de test, dan wisbordjes. Daarna schrijft iedereen de tabellen van opdracht 2e op het werkblad.

## Zelfstandig werken

**Slide 17, 11 minuten.** Alleen starten als moment 3 en 4 goed gingen. Anders opdracht 3a en 3b klassikaal doen en de zelfstandige tijd inkorten. De les is op papier: er is geen computer nodig en niets om op te starten.

| Opdracht | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- |
| 3 | Dierenartsenpraktijk: drie tabellen uit één lijst | in de les | in de les | havo 7, vwo 5 |
| 4 | Zomerkamp: één waarde per cel, dan splitsen | in de les | huiswerk | 4 |
| 5 | Is dit al goed? Wat is niet fout | huiswerk | huiswerk | n.v.t. |
| 6 | Wat bepaalt wat? De normaalvormen | niet | in de les (6a en 6b) | 6 |
| 7 | Soms staat het wel dubbel | huiswerk | huiswerk | n.v.t. |

Havo: opdracht 3 en 4 in de les, samen 11 minuten. Vwo: opdracht 3 en 6a en 6b in de les, samen 11 minuten. Wie klaar is, doet opdracht 5. Wie opdracht 3 niet afkrijgt, laat 3d en 3e voor huiswerk.

**Huiswerk:** havo opdracht 5 en 7 (ongeveer 15 minuten). Vwo opdracht 4, 6c, 6d en 7 (ongeveer 25 minuten).

Ik loop eerst langs de leerlingen die bij moment 3 of 4 een foute letter hadden, en ik vraag alleen: "Zeg de test hardop bij deze kolom."

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Noem twee fouten die dubbele gegevens geven. (doel 1: wijzigen, toevoegen of verwijderen)
2. `afspraken(afspraak, patiënt, tandarts, kamer)`: welke kolom hoort niet thuis, en waar zet je hem? (doel 2 en 3: `kamer` hoort bij de tandarts, dus `tandartsen(tandarts, kamer)` en in `afspraken` blijft `tandarts` als verwijzing)
3. Wat snap je nog niet helemaal?

Na de les sorteer ik de briefjes op vraag 2. Bij veel fouten begin ik H1.5 met één extra splitsopgave.

**Slide 19, 1 minuut:** vooruitblik. We hebben nu vier tabellen op papier: `uitleningen`, `leden`, `klassen` en `boeken`. Volgende les (H1.5) typen we ze in met SQL.

## Differentiatie havo/vwo

- **Havo:** de test "de ... van de ..." en het splitsen (opdracht 3 en 4), en opdracht 5 en 7 als huiswerk.
- **Vwo:** opdracht 6: schrijf op welke kolom welke bepaalt (een pijl), en gebruik de officiële namen eerste, tweede en derde normaalvorm. Een kolom die van een deel van een samengestelde sleutel afhangt (6c) is het nieuwe gevaar. Alles wat ze in de les doen blijft op papier.
- **Sneller klaar (beide):** opdracht 5 (met 5e: de tabellen van H1.3 controleren) en 7.
- **Meer steun nodig:** alleen opdracht 3a en 3b, en de test "de ... van de ..." met mij erbij, kolom voor kolom. Opdracht 3 mag bij elke kolom ook met een kleur gedaan worden.

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| "Dubbel" betekent elke waarde die vaker voorkomt | Leerling wil `leerling_id` in `cijfers` weghalen (opdracht 5a) | Een verwijzing herhaalt een nummer, maar het feit zelf staat één keer. Vraag: "Staat hier een gegeven over de leerling, of alleen zijn nummer?" |
| Een lijstje in een cel is hetzelfde als meer rijen | Antwoord A, B of C bij moment 2 | "Hoe zoek je iedereen die judo doet?" In een cel met een lijstje moet je in tekst zoeken |
| Alles splitsen is beter | Leerling maakt van elke kolom een tabel | Een kolom die bij de rij hoort ("de datum van de reis") blijft. Alleen wat bij een ander ding hoort, gaat weg |
| Na het splitsen is informatie weg | Zegt "nu weet je niet meer welke klant bij welke bestelling hoort" | De controle: lees bestelling 3 terug. Een verwijzing houdt het verband vast |
| De sleutel is "gewoon een nummer" en hoort er niet bij | Antwoord D bij moment 3 | De sleutel hoort bij de rij: de test "de ... van de ..." begint daarom met "waar gaat één rij over?" |
| Namen als sleutel is goed genoeg | Vraag "wat als er twee Sams zijn?" | Goed gezien, dat leerde H1.2 al. De les gebruikt namen om het kort te houden; de bieb krijgt op slide 5 (klik 3) een nummer en H1.5 bouwt die tabellen |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- H1.4` vanuit `tooling/projects/informatica`). De gegevens van de deck staan in `bieb.ts`; slide 3 tot en met 5 en 10, 14, 15 gebruiken `<SplitsSpoor>` (klikgestuurd: het beeld hangt alleen van het kliknummer af), een lesspecifiek onderdeel in `components/`.
- [Werkblad](werkblad.md), één per leerling, en [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket, potloden.
- Alle personen, boeken, klassen en bedrijven zijn verzonnen. Namen van plaatsen (Zeist, Utrecht, Bunnik) zijn echte plaatsen zonder verdere betekenis.
- Geen bronnen of cijfers die kunnen verouderen. De namen "eerste, tweede en derde normaalvorm" (Codd, jaren 70) komen uit de databasetheorie; in het examenprogramma staat alleen "een informatiemodel opstellen" (zie curriculum.md). Welke notatie het schoolboek gebruikt, kan afwijken (nakijken).
- Er staan geen foutmeldingen in deze les.
