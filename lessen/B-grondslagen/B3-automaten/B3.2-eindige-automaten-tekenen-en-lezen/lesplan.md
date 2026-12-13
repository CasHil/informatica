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

Aan het eind van de les kan de leerling:

1. een overgangstabel **omzetten** in een tekening met cirkels, pijlen met labels en een beginpijl (toepassen). Je laat het zien door de lamp uit de tabel te tekenen.
2. met de vinger een rij invoer **volgen** over een tekening en de eindtoestand **noemen** (toepassen). Je laat het zien door na elke invoer de toestand te zeggen.
3. in een tekening **aanwijzen** welke overgang ontbreekt of dubbel is (toepassen). Je laat het zien door per toestand de symbolen op de pijlen te tellen.

Waarom het ertoe doet: een tekening zie je in één blik, een tabel moet je lezen. Wie eerst tekent, ziet een ontbrekende pijl voordat de fout in een apparaat zit. De doelen komen op slide 6, na de ontdekking van de tekening.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over het hek (moment 1) | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Laat het hek tekenen zonder voorbeeld, toont wat de tekeningen gemeen hebben, dan de beginpijl | Tekent in tweetallen, vergelijkt |
| 0:10 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:11 | Voordoen tekenen en controle 2 | 7, 8 | Tekent de kluis uit de tabel; wisbordvraag | Zegt vanaf klik 3 de pijl mee |
| 0:18 | Voordoen lezen en controle 3 | 9, 10 | Volgt B A A B met de vinger; wisbordvraag | Zegt de toestand mee |
| 0:24 | Uitleg en controle 4 | 11, 12, 13 | Laat de kluis vastlopen, dan de regel; wisbordvraag | Voorspelt, telt per cirkel |
| 0:30 | Begeleide inoefening | 14 | De lamp tekenen: ik, wij, jij | Werkblad opdracht 1 |
| 0:36 | Zelfstandig werken | 15 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:47 | Afsluiting | 16, 17 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het tekenen op slide 7: 6 minuten, waarin de klas vanaf klik 3 de pijl meezegt.

> **Loopt de les uit?** Sla slide 11 over als controle 3 vlot ging; de regel op slide 12 is genoeg. Kort het zelfstandig werken in tot 8 minuten en geef opdracht 2 of 3 mee als huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Het hek begint dicht en krijgt duw, munt, munt, duw. Welke toestand? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: A (dicht). Dicht, dicht, open, open, dicht.
- B (open) vergeet de laatste duw.
- Vraag erbij: "In welke toestand begin je? Wat is de invoer?" Zo komen de woorden toestand en invoer terug.
- Mondeling, uit B1.9: "Hoe heten de punten en de lijnen van een graaf?" Knopen en kanten. Wacht drie seconden en kies een leerling met een naamstokje.

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Een tabel kan een tekening zijn: cirkel, pijl, label en een beginpijl | Geen eindtoestanden (B3.3) |
| 1 | 7 | Elk vakje van de tabel is één pijl; een lus; één pijl met meer symbolen | Geen geaccepteerde woorden |
| 2 | 9 | Lezen: vinger op de begintoestand, dan de pijl met het volgende symbool | Geen ja of nee aan het eind |
| 3 | 11, 12 | Compleet: per toestand per symbool precies één pijl | Geen niet-deterministische automaten |

**Slides 3 tot 5, 7 minuten: ontdekken.**

1. Slide 3 (4 minuten): de klas ziet de tabel van het hek en tekent in tweetallen, "zo dat iemand die de tabel niet kent het snapt". Zeg niet dat het cirkels en pijlen moeten zijn.
2. Loop rond en laat twee of drie tekeningen zien: één met cirkels en pijlen, één met een andere vorm. Vraag: "Hoe weet je waar je begint? Wat teken je als het hek blijft staan?"
3. Slide 4: wat de tekeningen gemeen hebben, één klik per onderdeel. Zeg erbij dat cirkels en pijlen ook in B1.9 stonden: een graaf, hier met labels.
4. Slide 5: de pijl van nergens. Een leerling verklaart waarom die nodig is.

**Slides 11 en 12, 4 minuten: een ontbrekende pijl.** De klas voorspelt wat de kluis bij B doet. Hij blijft hangen: in half is geen pijl voor B. Een leerling verklaart waarom de machine dan vastzit. Slide 12 geeft de regel: per toestand per symbool precies één pijl.

## Voordoen (hardop denken)

**Slide 7, 6 minuten: tekenen.** De kluis uit B3.1 (code A gevolgd door B). Zeg bij elke klik welke rij van de tabel bij welke pijlen hoort.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Drie rijen, dus drie cirkels. De kluis begint in leeg: daar komt de pijl van nergens." |
| 2 | "Rij leeg. Bij A naar half: een pijl van leeg naar half met A. Bij B blijft hij leeg: een lus met B." |
| 3 | "Rij half. Bij A blijft hij half: een lus. Bij B naar open: een pijl van half naar open." |
| 4 | "Rij open. A en B geven allebei open: één lus met A, B." |

**Slide 9, 4 minuten: lezen.** Invoer B A A B, begin in leeg. Zeg bij elke klik: "Waar staat mijn vinger? Wat is het volgende symbool? Welke pijl uit deze cirkel heeft dat label?"

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Vinger op leeg. B. De pijl met B gaat terug naar leeg." |
| 2 | "Op leeg. A. De pijl met A gaat naar half." |
| 3 | "Op half. A. Een lus: ik blijf op half." |
| 4 | "Op half. B. De pijl met B gaat naar open. De invoer is op: ik ben in open." |

Zeg erbij dat je alleen kijkt naar pijlen uit je eigen cirkel. Vanaf klik 3 zegt de klas de toestand voordat je klikt; een leerling verklaart waarom een lus geen stap terug is.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft; anders doe je wat in de laatste kolom staat, met een extra opgave van hetzelfde soort.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | Hek: duw, munt, munt, duw. Welke toestand? | A (dicht) | voorkennis | Lees de tabel samen nog eens |
| 2 | 8 | Half geeft bij A weer half. Wat teken je? | C (een lus bij half met A) | 1 | Teken samen nog één vakje (open bij A) |
| 2b | 8 | Een pijl van de ene cirkel naar een andere cirkel. Is dat een lus? (ja of nee) | Nee | 1 | Herhaal: een lus begint en eindigt bij dezelfde cirkel |
| 2c | 8 | Is een cirkel een overgang? (ja of nee) | Nee | 1 | Herhaal: een overgang is een pijl, één vakje van de tabel |
| 3 | 10 | Lamp uit; kort, lang, kort, kort | B (fel) | 2 | Nog één rij, met de vinger op het scherm |
| 3b | 10 | De cirkel die het meest links staat. Is dat de begintoestand? (ja of nee) | Nee | 2 | Herhaal: de pijl van nergens wijst de begintoestand aan, niet de plek |
| 4 | 13 | Wat klopt er niet aan deze spelfiguur? | D (dood mist een pijl voor genees) | 3 | Tel samen per cirkel, eerst bij dood |
| 4b | 13 | Drie toestanden en twee symbolen: is een tekening met vijf pijlen compleet? (ja of nee) | Nee | 3 | Herhaal: compleet is zes pijlen, per cirkel één per symbool |

Wat een fout antwoord betekent:

- Moment 2b, ja: de leerling noemt elke pijl een lus.
- Moment 2c, ja: de leerling ziet de cirkel als de overgang.
- Moment 3b, ja: de leerling begint bij de cirkel die hij het eerst ziet.
- Moment 4b, ja: de leerling telt de pijlen en let niet op de symbolen per cirkel.
- Moment 2: A of B verwisselt van en naar of pakt de verkeerde rij. D denkt dat "niets verandert" geen pijl nodig heeft.
- Moment 3: C (zacht) mist de laatste kort. A (uit) leest de lange druk bij zacht verkeerd. D heeft niet per cirkel gekeken.
- Moment 4: B of C telt niet per cirkel. A vindt dat een dode spelfiguur niets meer hoeft te doen.

**Slide 14, 6 minuten: werkblad opdracht 1, de lamp tekenen.**

- Ik doe: de drie cirkels, de beginpijl en de rij uit (kort naar zacht, lang een lus).
- Wij doen: de rij zacht. De klas zegt de pijlen.
- Jij doet: de rij fel en de rest van de tekening, 2 minuten alleen. Controleer daarna met de klik. Bij fel is één pijl met "kort, lang" goed, twee pijlen ook.
- Opdracht 1b en 1c zijn de controle: drie toestanden keer twee symbolen is zes overgangen.

## Zelfstandig werken

**Slide 15, 11 minuten.** Begin pas als moment 3 en 4 goed gingen; maak anders de lamp klassikaal af. Geen computer nodig.

Op de slide staat:

- Havo: opdracht 2 en 3. Vwo: opdracht 3 en 4.
- De eerste twee minuten werk je alleen.
- Vast? Eerst je buur, dan ik.
- Lastig? Maak opdracht 1 af. Klaar? Opdracht 5 en 6.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 1 | De lamp tekenen (begeleid) | in de les | in de les |
| 2 | De spelfiguur lezen: tabel en rijen volgen | in de les, 5 min. | huiswerk |
| 3 | Fouten zoeken in twee tekeningen | in de les, 4 min. | in de les, 4 min. |
| 4 | Een koffieautomaat ontwerpen | extra | in de les, 6 min. |
| 5 | Overgangen tellen | extra | huiswerk |
| 6 | Een eigen apparaat tekenen | extra | extra |

Huiswerk: vwo ongeveer 10 minuten (opdracht 2 en 5). Wie bij moment 3 of 4 onder de 80% zat, maakt eerst met jou opdracht 1 af. Vraag tijdens het rondlopen "Wat is je volgende stap?" (opdracht 1 en 2) of "Hoe controleer je dat?" (opdracht 3 en 4).

## Afsluiting (exit-ticket)

**Slide 16, 3 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur.

1. Teken een lamp met een knop en een tik. De knop wisselt tussen uit en aan, een tik doet niets. De lamp begint uit. (doel 1; goed: twee cirkels, uit met de beginpijl en aan; een pijl met knop heen en een pijl met knop terug; bij beide cirkels een lus met tik)
2. Hoeveel overgangen heeft een automaat met vier toestanden en drie symbolen? (doel 3: 12)
3. Hoe weet je waar een automaat begint? (doel 1: de pijl van nergens)

Noteer na de les per vraag het percentage goed; let bij vraag 1 op een vergeten beginpijl of lus. Is vraag 1 onder de 80%, teken de lamp dan aan het begin van de volgende les samen, één rij per leerling. Is vraag 2 onder de 80%, tel de overgangen van de kluis dan samen per cirkel.

**Slide 17, 1 minuut.** Vooruitblik: wanneer zegt een automaat ja?

## Differentiatie havo/vwo

- **Havo:** tekenen uit een tabel, lezen van een tekening, en controleren door te tellen (opdracht 1 tot en met 3).
- **Vwo:** zelf een automaat ontwerpen uit een beschrijving, compleet (opdracht 4), en tellen met toestanden keer symbolen (opdracht 5).
- **Sneller klaar:** opdracht 6.
- **Meer steun nodig:** doe bij opdracht 1 de rij uit nog eens voor en tel samen per cirkel.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Overgang | overgang | Eén vakje van de tabel, getekend als pijl met een label | Van `half` naar `open` met B | Een cirkel |
| Begintoestand | begintoestand | De toestand waar de pijl van nergens naar wijst | `leeg` bij de kluis | De cirkel die het meest links staat |
| Lus | lus | Een overgang van een toestand naar zichzelf | `half` blijft `half` bij A | Een pijl naar een andere cirkel |
| Compleet | compleet | Elke toestand heeft voor elk symbool precies één pijl | Zes overgangen bij drie toestanden en twee symbolen | Een tekening waarin bij `dood` een pijl ontbreekt |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een pijl heeft geen richting | Tekent pijlen zonder punt of verwisselt van en naar | Zeg elke pijl hardop als "van … naar …" | Slide 7: "van leeg naar half" | hypothese |
| Als niets verandert, hoef je geen pijl te tekenen | D bij moment 2 | Slide 7, klik 2: eerst de lus bij B in leeg | Ook "blijven" is een overgang | hypothese |
| Een pijl hoort bij één symbool | Tekent twee pijlen voor "A, B" of vindt "kort, lang" fout | Zeg bij klik 4 dat A en B dezelfde bestemming hebben | Slide 7, klik 4 | hypothese |
| Je begint bij de eerste cirkel die je ziet | Begint links of boven | Vraag op slide 5 eerst of het hek open of dicht begint | De beginpijl wijst het begin aan, niet de plek | hypothese |
| Een ontbrekende pijl betekent "er gebeurt niets" | A bij moment 4 | Tel steeds per cirkel, ook bij dood | Slide 11: de machine zit vast | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md) met de figuren, één per leerling.
- Wisbordjes en stiften of kladpapier, briefjes voor het exit-ticket.
- De automaat op de slides werkt met klikken; hij komt ook terug in B3.1 en B3.3.
- Unplugged-alternatief: [Nooddienstregeling bij de spoorwegen](https://www.informaticaunplugged.nl/de-werkvormen/nooddienstregeling-bij-de-spoorwegen/) van Informatica Unplugged (TU Delft en Radboud Universiteit, CC BY-NC-SA 4.0, ongeveer 15 minuten): geldige en ongeldige reeksen beoordelen, voor doel 2, als B3.1 hem nog niet gebruikte. Haal de PowerPoint en het werkblad van de site.
