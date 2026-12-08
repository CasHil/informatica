# Lesplan B3.2: Eindige automaten tekenen en lezen

| | |
| --- | --- |
| **Code** | B3.2 |
| **Domein** | B Grondslagen, subdomein B3 Automaten |
| **Eindtermen** | B3 (eindige automaten gebruiken om algoritmen te karakteriseren: een automaat tekenen en lezen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | B3.1 Toestanden en overgangen |
| **Volgende les** | B3.3 Automaten die invoer herkennen |
| **Voorkennis** | toestand, invoer en overgangstabel van het draaihek, de lamp en de kluis (B3.1) |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een overgangstabel **omzetten** in een tekening van cirkels en pijlen met labels, met de begintoestand aangegeven (toepassen). Je laat het zien door de lamp uit de tabel te tekenen;
2. met de vinger een rij invoer **volgen** over een tekening en de eindtoestand **noemen** (toepassen). Je laat het zien door na elke invoer de toestand te zeggen;
3. in een tekening **aanwijzen** welke overgang ontbreekt of dubbel is (toepassen). Je laat het zien door per toestand de symbolen op de pijlen te tellen.

Waarom dit ertoe doet: een tekening zie je in één blik, een tabel moet je lezen. Ontwerpers van apparaten, spellen en protocollen tekenen eerst, en een ontbrekende pijl is zo een fout die je ziet voordat hij in een product zit.

De doelen komen op slide 6, na de ontdekking van de tekening. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over de tabel van het hek | Schrijft een letter, houdt hem omhoog |
| 0:03 | Ontdekken | 3 | Laat de klas het hek tekenen zonder tabel | Tekent in tweetallen |
| 0:07 | Ontdekken en naam geven | 4, 5 | Toont wat de tekeningen gemeen hebben, dan de beginpijl | Vergelijkt met eigen tekening |
| 0:10 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:11 | Uitleg stap 1 en voordoen tekenen | 7 | Tekent de kluis uit de tabel, drie zinnen per rij | Kijkt, zegt vanaf klik 3 de pijl mee |
| 0:17 | Controle 2 | 8 | Wisbordvraag over een lus | Schrijft, houdt het bordje omhoog |
| 0:18 | Voordoen lezen | 9 | Volgt BAAB met de vinger | Zegt de toestand mee |
| 0:22 | Controle 3 | 10 | Wisbordvraag lamp | Schrijft, houdt het bordje omhoog |
| 0:24 | Uitleg stap 2 | 11, 12 | Laat de kluis vastlopen, dan de regel | Voorspelt, kijkt |
| 0:28 | Controle 4 | 13 | Wisbordvraag spelfiguur | Schrijft, houdt het bordje omhoog |
| 0:30 | Begeleide inoefening | 14 | Tekent de lamp: ik, wij, jij | Werkblad opdracht 1 |
| 0:36 | Zelfstandig werken | 15 | Loopt rond | Werkblad, eigen route |
| 0:47 | Afsluiting | 16, 17 | Exit-ticket, vooruitblik | Vult briefje in |

Samen: 3 (voorkennis) + 7 (ontdekken, slide 3 tot en met 5) + 1 (doelen) + 6 (tekenen voordoen) + 1 (controle 2) + 4 (lezen voordoen) + 2 (controle 3) + 4 (vast en regel) + 2 (controle 4) + 6 (begeleide inoefening) + 11 (zelfstandig) + 3 (exit) = 50 minuten. De tijdstippen in de tabel zijn de beginmomenten.

Het langste stuk uitleg achter elkaar is het tekenen voordoen op slide 7: 6 minuten, waarin de klas vanaf klik 3 de pijl meezegt.

Loopt de les uit: kort het zelfstandig werken in tot 8 minuten en maak opdracht 3 of 2 huiswerk; sla slide 11 over (de uitleg van de regel op slide 12 is genoeg) als controle 3 vlot ging. Het exit-ticket vervalt nooit.

## Voorkennis activeren

**Slide 2, 3 minuten.** Ophaalvraag uit B3.1: het hek begint dicht en krijgt duw, munt, munt, duw. Welke toestand? Iedereen schrijft een letter en houdt die op mijn teken tegelijk omhoog.

- Goed antwoord: A (dicht). Weg: dicht, dicht, open, open, dicht.
- Wie B (open) kiest, vergeet de laatste duw of stopt na de munten.
- Vraag erbij: "In welke toestand begin je? Wat is de invoer?" Dat haalt de woorden toestand en invoer terug.
- Tweede vraag, mondeling, uit B1.9: "Je tekende een graaf. Hoe heten de punten en hoe heten de lijnen ertussen?" Knopen en kanten. Ik kies de leerling met een naamstokje, wacht minstens drie seconden en laat een tweede leerling het antwoord herhalen. Wie het niet weet, krijgt het woord terug; dat is geen probleem voor deze les, want de graaf komt alleen als vergelijking terug bij slide 4.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Een tabel kan een tekening zijn: cirkel, pijl, label, en een pijl van nergens naar de begintoestand (zelf ontdekt) | Nog geen eindtoestanden (B3.3) |
| 1 | 7 | Elk vakje van de tabel is één overgang; een lus, en één pijl met meer symbolen | Nog geen woorden die geaccepteerd worden |
| 2 | 9 | Lezen: je vinger op de begintoestand, pijl met het volgende symbool | Nog geen "ja of nee" aan het eind |
| 3 | 11, 12 | Compleet: per toestand per symbool precies één pijl | Geen niet-deterministische automaten |

**Ontdekken (slide 3 tot en met 5, 7 minuten).**

1. Slide 3. De klas ziet de tabel van het hek en tekent zonder woorden, "zo dat iemand die de tabel niet kent het snapt". Tweetallen, vier minuten, kladpapier of wisbordje. Ik zeg niet dat het cirkels en pijlen moeten zijn.
2. Ik loop rond en kies twee of drie tekeningen: één met cirkels en pijlen, één met een andere vorm (een lijstje, een rij vakjes). Ik laat ze zien en vraag: "Hoe weet je waar je begint? Wat teken je als het hek blijft staan?"
3. Slide 4: wat de tekeningen gemeen hebben, namelijk een cirkel per toestand, een pijl per overgang, een woord bij de pijl. Eén klik per onderdeel.
4. Slide 5: de pijl van nergens. Zonder die pijl weet de lezer niet waar hij begint.

**Verbinding:** op slide 7 zeg ik bij elke klik welke rij van de tabel bij welke pijlen hoort (van tabel naar tekening), en op slide 9 lees ik de tekening weer terug naar de invoer. Op slide 4 zeg ik dat cirkels en pijlen ook in B1.9 stonden: een graaf met knopen en kanten, hier met labels erbij.

**Demo's.** Slide 4 en 5: de klas vergelijkt eerst met de eigen tekening (voorspellen), ik zeg dat ze letten op wat elke tekening gemeen heeft en op de plek waar je begint (waarnemen), en een leerling verklaart waarom de beginpijl nodig is. Slide 9: de klas zegt vanaf klik 3 de toestand voor ik klik, ik zeg dat ze alleen naar de pijlen uit hun eigen cirkel kijken, en een leerling verklaart waarom een lus geen stap terug is. Slide 11: de klas voorspelt wat de kluis bij B doet, let op de cirkel waar hij blijft hangen, en een leerling verklaart waarom een ontbrekende pijl de machine vast laat zitten.

## Voordoen (hardop denken)

**Slide 7, 6 minuten (tekenen).** De kluis uit B3.1 (code A gevolgd door B). Eén klik per rij:

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Drie rijen, dus drie cirkels. De kluis begint in leeg: daar komt de pijl van nergens." |
| 2 | "Rij leeg. Bij A naar half: pijl van leeg naar half met A. Bij B blijft hij leeg: een lus met B." |
| 3 | "Rij half. Bij A blijft hij half: een lus. Bij B naar open: een pijl van half naar open." |
| 4 | "Rij open. A en B geven allebei open. Eén lus met A en B erbij, gescheiden door een komma." |

**Slide 9, 4 minuten (lezen).** Invoer B A A B, begin in leeg. Per klik dezelfde drie zinnen: "Waar staat mijn vinger?" "Wat is het volgende symbool?" "Welke pijl uit deze cirkel heeft dat label?"

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Vinger op leeg, de begintoestand. B. Uit leeg gaat een pijl met B; die gaat terug naar leeg." |
| 2 | "Op leeg. A. De pijl met A gaat naar half." |
| 3 | "Op half. A. Dat is een lus: ik blijf op half." |
| 4 | "Op half. B. De pijl met B gaat naar open. De invoer is op: ik ben in open." |

Ik zeg erbij dat je alleen kijkt naar de pijlen die uit je eigen cirkel vertrekken. Vanaf klik 3 zegt de klas de toestand voor ik klik.

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort, en pas daarna gaat de klas zelfstandig werken. Moment 1 is de ophaalvraag op slide 2.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | Hek, duw munt munt duw: welke toestand? | A (dicht) | voorkennis | Tabel nog eens samen lezen |
| 2 | 8 | Tabel: half geeft bij A weer half. Wat teken je? | C (een lus bij half met A) | 1 | Nog één vakje samen tekenen (open bij A) |
| 3 | 10 | Lamp uit; kort, lang, kort, kort | B (fel) | 2 | Nog één rij, nu met de vinger op het scherm |
| 4 | 13 | Wat klopt er niet aan deze spelfiguur? | D (dood mist een pijl voor genees) | 3 | Per cirkel samen tellen, eerst bij dood en dan bij gewond |

**Begeleide inoefening (slide 14, 6 minuten), werkblad opdracht 1.** De lamp tekenen uit de tabel.

- Ik doe: de drie cirkels, de beginpijl en de rij uit (kort naar zacht, lang een lus), met de zinnen van slide 7.
- Wij doen: de rij zacht. De klas zegt de pijlen.
- Jij doet: de rij fel en daarna de hele tekening afmaken, twee minuten alleen. Daarna de klik op slide 14 om te controleren.
- Op het werkblad staat de controle: tel de overgangen (drie toestanden keer twee symbolen is zes).

Wat de foute antwoorden betekenen:

- Moment 2, A of B: de leerling verwisselt van en naar of pakt de verkeerde rij.
- Moment 2, D: de leerling denkt dat "geen verandering" geen pijl nodig heeft.
- Moment 3, C (zacht): de leerling mist de laatste kort. Antwoord A (uit): de leerling leest de lange druk bij zacht verkeerd.
- Moment 3, D (geen pijl): de leerling heeft de pijlen niet per cirkel bekeken.
- Moment 4, B of C: de leerling telt niet per cirkel. B: telt de genees-pijl van gewond naar gezond bij gezond mee. C: ziet niet dat gewond raak én genees heeft.
- Moment 4, A: de leerling vindt dat een dode spelfiguur niets meer hoeft te doen.

## Zelfstandig werken

**Slide 15, 11 minuten.** Pas beginnen als moment 3 en 4 goed gingen. Anders de lamp klassikaal afmaken. Geen computer nodig; de figuren staan op het werkblad.

De instructie telt mee in de elf minuten en staat ook op de slide:

- Wat: havo opdracht 2 en 3; vwo opdracht 3 en 4. Vond je opdracht 1 lastig, maak die dan eerst af.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: elf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 5 en 6.

| Opdracht | Soort | Inhoud | Minuten | Havo | Vwo |
| --- | --- | --- | --- | --- | --- |
| 1 | demo | De lamp tekenen (begeleid) | zie boven | in de les | in de les |
| 2 | vastzetting | De spelfiguur lezen: tabel maken en rijen volgen | 5 | in de les | huiswerk |
| 3 | verdieping | Fouten zoeken in twee tekeningen | 4 | in de les | in de les |
| 4 | synthese | Een koffieautomaat ontwerpen | 6 | extra | in de les |
| 5 | verdieping | Tellen: hoeveel overgangen? | 2 | extra | huiswerk |
| 6 | synthese | Een eigen apparaat tekenen | 10 | extra, huiswerk | extra, huiswerk |

Havo in de les: 2 en 3 (5 + 4 = 9 minuten, plus twee minuten voor opstarten en nakijken). Vwo in de les: 3 en 4 (4 + 6 = 10 minuten, plus een minuut).

Wie bij moment 3 of 4 onder de balk zat, werkt de eerste minuten met mij aan opdracht 1, de makkelijkste opdracht, en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 1 en 2 vraag ik "Wat is je volgende stap?", bij 3 en 4 "Hoe controleer je dat?".

**Huiswerk:** havo ongeveer 10 minuten (opdracht 5 en 6 of een deel ervan), vwo ongeveer 10 minuten (opdracht 2 en 5).

## Afsluiting (exit-ticket)

**Slide 16, 3 minuten.** Drie vragen op een briefje met je naam; inleveren bij de deur:

1. Teken een lamp met een knop en een tik. De knop wisselt tussen uit en aan, een tik doet niets. De lamp begint uit. (doel 1)
2. Hoeveel overgangen heeft een automaat met vier toestanden en drie symbolen? (doel 3; goed: 12)
3. Hoe weet je waar een automaat begint? (doel 2; goed: de pijl van nergens)

Het goede antwoord op vraag 1 staat als figuur in de antwoorden (`figuren/exit.svg`).

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, beginpijl vergeten … %, lus vergeten … %, anders … %. Vraag 2: 12 … %, 4 of 7 … %, anders … %. Vraag 3: pijl van nergens … %, anders … %. Is minder dan 80% goed bij vraag 1, dan teken ik aan het begin van de volgende les de lamp nog eens met de klas, één rij per leerling. Is minder dan 80% goed bij vraag 2, dan tel ik de overgangen van de kluis nog eens samen per cirkel.

Slide 17 is de vooruitblik: wanneer zegt een automaat ja?

## Differentiatie havo/vwo

- **Havo:** tekenen uit een tabel en lezen van een tekening (opdracht 1: demo, opdracht 2: vastzetting, opdracht 3: verdieping). Een compleet diagram controleren door te tellen.
- **Vwo:** zelf een automaat ontwerpen uit een beschrijving, waarbij je bepaalt welke toestanden nodig zijn en dat de tekening compleet moet zijn (opdracht 4, synthese). Het tellen van overgangen met een formule (toestanden keer symbolen, opdracht 5, verdieping).
- **Sneller klaar (beide):** opdracht 6 (synthese).
- **Meer steun nodig:** opdracht 1 met de uitgewerkte rij uit, en samen tellen per cirkel.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Overgang | overgang | Eén vakje van de tabel, getekend als pijl met een label | Van `half` naar `open` met B | Een cirkel |
| Begintoestand | begintoestand | De toestand waar je vinger begint, aangewezen met de pijl van nergens | `leeg` bij de kluis | De cirkel die het meest links staat |
| Lus | lus | Een overgang van een toestand naar zichzelf | `half` blijft `half` bij A | Een pijl naar een andere cirkel |
| Compleet | compleet | Elke toestand heeft voor elk symbool precies één pijl | Zes overgangen bij drie toestanden en twee symbolen | Een tekening waarin bij `dood` een pijl ontbreekt |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een pijl is een stap in de tijd en geen overgang van A naar B | Tekent pijlen zonder richting of verwisselt van en naar | Elke pijl hardop zeggen als "van … naar …" | Slide 7: "van leeg naar half" hardop zeggen | Hypothese |
| Als niets verandert, hoef je geen pijl te tekenen | Antwoord D bij moment 2 | Slide 7, klik 2: eerst de lus bij B in leeg laten tekenen | Lus: ook "blijven" is een overgang | Hypothese |
| Een pijl hoort bij één symbool | Tekent twee pijlen voor "A, B" of vindt "kort, lang" fout | Bij klik 4 zeggen dat A en B dezelfde bestemming hebben | Slide 7, klik 4: één pijl kan meer overgangen dragen | Hypothese |
| Je begint bij de eerste cirkel die je ziet | Begint bij links of boven in plaats van bij de beginpijl | Slide 5: eerst vragen of het hek open of dicht begint | Slide 5: de beginpijl is het begin, niet de plek | Hypothese |
| Een ontbrekende pijl is "dan gebeurt er niets" | Antwoord A bij moment 4 | Elke keer per cirkel tellen, ook bij dood | Slide 11: de machine zit vast | Hypothese |

## Materiaal

- Unplugged-alternatief: [Nooddienstregeling bij de spoorwegen](https://www.informaticaunplugged.nl/de-werkvormen/nooddienstregeling-bij-de-spoorwegen/) van Informatica Unplugged (TU Delft en Radboud Universiteit, CC BY-NC-SA 4.0, ongeveer 15 minuten). Gebruik: geldige en ongeldige reeksen beoordelen, dient doel 2; als extra oefening als B3.1 hem niet gebruikte. Haal de PowerPoint en het werkblad van de site; ze staan bewust niet in deze map.
- Deck: `slides.md` in deze map (`npm run les -- B3.2` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md) met figuren uit `figuren/` (SVG), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften of kladpapier, briefjes voor het exit-ticket.
- Het onderdeel `Automaat` in `components/` dient doel 1 en 2 (tekenen en volgen) en werkt met klikken; het is identiek aan het onderdeel in B3.1 en B3.3.
- Aanname: B3.1 is gegeven (toestand, invoer, overgangstabel; draaihek, lamp, kluis). Van B3.3 ga ik alleen uit van de titel; ik beloof alleen dat een automaat daar ja of nee zegt over een rij invoer.
