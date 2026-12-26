# Lesplan H2.2: Welke soort database past bij welke toepassing?

Schrijfster Eva Lind trouwt en verandert haar naam. In een tabel pas je dat op één plek aan, in losse documenten bij elk boek opnieuw. Maar wil je de hele pagina van één boek laten zien, dan is het document juist handiger. Geen enkele vorm wint altijd. De leerlingen tellen, vergelijken en kiezen met drie vragen welke vorm bij een toepassing past, met redenen erbij.

| | |
| --- | --- |
| **Code** | H2.2 |
| **Domein** | H Databases, subdomein H2 Databaseparadigma's (keuzethema) |
| **Eindtermen** | H2 (naast het relationele paradigma minstens één ander paradigma beschrijven en afwegen; deze les: het afwegen van tabel, document en graaf voor een toepassing) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | H2.1 Databases zonder tabellen: documenten en grafen |
| **Volgende les** | H2.3 Practicum: een database voor een echte situatie |
| **Voorkennis** | het document (een dictionary met lijsten en dictionaries erin) en de graaf als dictionary van lijsten (H2.1); redundantie, "hetzelfde feit op meer dan één plek" (H1.4); regels die de database bewaakt (H1.6); tabellen koppelen met JOIN en tellen met COUNT (C5.3, C5.4). De les is op papier; alleen opdracht 6 (huiswerk) heeft een computer nodig |


**De kern van de les.** Elke vorm maakt iets makkelijk en iets anders moeilijk. De klas telt eerst zelf op hoeveel plekken de naam van Eva Lind verandert, in documenten en in een tabel, en hoeveel stukjes een hele boekpagina kost. Daarna leert de klas drie vragen om een vorm te kiezen, en past die toe op een fotoapp.

**Nieuwe woorden.** **Paradigma**: een manier om gegevens te ordenen, met eigen sterke en zwakke punten (relationeel, document, graaf). **Kopie**: hetzelfde gegeven in meer dan één document. **Tegenspraak**: twee plekken zeggen iets anders over hetzelfde. **Redundantie** kent de klas uit H1.4. Buiten het woord paradigma zeg je gewoon "vorm".

Echte databases vervagen de grenzen: relationele databases kunnen JSON bewaren en documentdatabases kunnen tellen. Het gaat dus steeds om wat het makkelijkst is, niet om wat niet kan. Zeg dat bij slide 10.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. van tabel, document en graaf een sterk en een zwak punt **noemen** (onthouden). Je laat het zien door op het exit-ticket één sterk en één zwak punt van het document op te schrijven;
2. bij een wijziging **tellen** op hoeveel plekken je het gegeven aanpast, in documenten en in tabellen, en zeggen wat er misgaat als je er één vergeet (toepassen). Je laat het zien door op het exit-ticket beide aantallen op te schrijven;
3. bij een toepassing met de drie vragen een vorm **kiezen** en twee redenen geven (beoordelen). Je laat het zien in werkblad opdracht 2, bij de fotoapp.

Waarom dit ertoe doet: de eindterm vraagt niet alleen beschrijven, maar ook afwegen. De doelen komen op slide 7, na de ontdekking.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over via via | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot en met 6 | Eva Lind trouwt: plekken tellen, dan een hele pagina lezen | Telt in tweetallen, voorspelt |
| 0:12 | Leerdoelen | 7 | Noemt de drie doelen | Luistert |
| 0:13 | Uitleg en controle 1 | 8 en 9 | Een kopie moet je overal bijhouden | Schrijft een letter op |
| 0:16 | Uitleg en controle 2 | 10 en 11 | Eén ding lezen of veel dingen tellen | Schrijft een letter op |
| 0:19 | Uitleg en controle 3 | 12 en 13 | Een route van 1 tot 4 stappen | Voorspelt, schrijft een letter op |
| 0:23 | Uitleg | 14 | De drie vragen | Luistert, vult aan |
| 0:25 | Voordoen | 15 | De webwinkel, hardop | Zegt mee |
| 0:29 | Controle 4 | 16 | Drie situaties | Schrijft T, D of G |
| 0:31 | Begeleide inoefening, controle 5 | 17 | Opdracht 1 samen, opdracht 2 alleen | Vult de tabellen in |
| 0:36 | Zelfstandig werken | 18 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:46 | Afsluiting | 19 en 20 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar zijn slide 14 en 15: 6 minuten, waarin de klas bij elke vraag meezegt.

> **Loopt de les uit?** Sla slide 10 en 11 over (de tabel kwam al op slide 5) en doe controle 3 mondeling. Kort het zelfstandig werken in tot 6 minuten: iedereen maakt opdracht 3a tot en met 3c. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Welke vorm past het eerst bij "wie kent wie via via"?

- Goed: B (graaf). De verbindingen zijn het gegeven en je volgt lijnen.
- A (alle drie even goed): denkt dat het niet uitmaakt. Zeg: "Dat onderzoeken we vandaag."
- C (tabel): "je kunt ook koppelen met JOIN". Klopt, maar elke stap kost een koppeling (slide 12).
- D (document): ziet de lijnen niet.

Vraag daarna mondeling: "Wat is redundantie, en welk probleem geeft het?" (H1.4: hetzelfde feit op meer dan één plek; een vergeten plek geeft tegenspraak). Weet de klas het niet meer, noem dan het voorbeeld uit H1.4 nog één keer: de mentor van een klas. Je hebt het nodig bij slide 8.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot en met 6 | Een wijziging en een pagina kosten per vorm iets anders; elke vorm heet een paradigma | Sterke en zwakke punten, regels om te kiezen |
| 1 | 8 | Een kopie moet je overal bijhouden; een vergeten kopie geeft een tegenspraak | `UPDATE`, verwijzingen in documenten (vwo, opdracht 3d) |
| 2 | 10 | Wat vaak gebeurt, bepaalt wat past: één ding lezen of veel dingen tellen | Indexen, snelheid |
| 3 | 12 | In een graaf is een stap een extra ronde van de lus; in een tabel een extra koppeling | `WITH RECURSIVE` |
| 4 | 14 | De drie vragen om te kiezen | Echte producten of merken |

**Slide 3, 3 minuten, in tweetallen op papier.** De drie documenten van H2.1 staan op het scherm. "Eva Lind trouwt en heet voortaan Eva Dekker. Op hoeveel plekken pas je de naam aan?" Goed: 2. Vraag dan: "En als Eva 12 van 40 boeken schreef? En als je er één vergeet?" Laat leerlingen antwoorden, maar leg nog niets uit.

**Slide 4, 2 minuten.** Laat voorspellen: "Op hoeveel plekken als Eva Lind in een eigen tabel staat?" Klik 1 toont de plekken, klik 2 de aantallen: 1 plek tegen 2.

**Slide 5, 3 minuten.** Laat voorspellen: "Hoeveel losse stukjes zoek je bij elkaar om de hele pagina van *Code en koffie* te tonen?" Klik 1 toont de rijen en het document, klik 2 telt: 4 tabellen tegen 1 document.

**Slide 6, 1 minuut.** Een leerling zegt de ontdekking in eigen woorden: de tabel wint bij wijzigen, het document bij een hele pagina lezen. Noem dan het woord paradigma en schrijf op het bord: relationeel (tabellen), document, graaf. Zeg tot hier niets over "beter".

**Slide 12, 4 minuten.** Laat eerst voorspellen wat er links verandert bij elke stap erbij. Klik dan van 1 tot 4 stappen: links komt er steeds een koppeling bij, rechts draait dezelfde lus een ronde meer.

## Voordoen (hardop denken)

**Slide 8, 2 minuten.** Lees de code regel voor regel en zeg de waarden hardop: "`boek` is nu *Het stille meer*, `i` is 0, daar staat Eva Lind." Zeg daarna: "Vergeet ik één document, dan staat er in het ene Eva Lind en in het andere Eva Dekker. Is dat dezelfde persoon? De database weet het niet." Noem het woord redundantie. Haakt iemand af, schrijf de documenten dan op het bord en loop met je vinger langs de lus.

**Slide 15, 4 minuten.** Een webwinkel met kleding (maat, kleur), boeken (schrijver) en lampen (watt). Elke productpagina toont alles van één product. Eén klik per gedachte:

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Vraag 1. Hebben alle producten dezelfde vakjes? Kleding heeft een maat, een boek een schrijver, een lamp een aantal watt. Nee. Een tabel krijgt dan veel lege vakjes." |
| 2 | "Vraag 2. Wat gebeurt het vaakst? Bezoekers openen één productpagina, met alles erbij. Dat is één ding lezen." |
| 3 | "Vraag 3. Hoe erg is een tegenspraak? Een verkeerde kleur op een pagina is vervelend, maar niet ernstig." |
| 4 | "Dus: document. Twee redenen: elk product heeft eigen vakjes, en de pagina leest één ding." |

Doe daarna op het bord de betalingen van dezelfde winkel; de klas zegt elke vraag mee. "Vraag 1: ja, bedrag, datum en klant. Vraag 2: tellen en optellen. Vraag 3: een verkeerd bedrag is ernstig. Dus: tabel, met regels zoals in H1.6." Sluit af met: "Dezelfde winkel gebruikt dus twee vormen. Dat is gewoon."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft; anders volgt de actie uit de laatste kolom.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | In 40 documenten staat Eva Lind, je past er 39 aan: wat is het gevolg? | C (één persoon heeft twee namen) | 1 en 2 | Slide 4 terug: wat gebeurt er als je er één mist? |
| 1b | 9 | Mondeling: Eva Lind staat één keer in de tabel `auteurs`. Is dat een kopie, ja of nee? | Nee | 2 | Slide 4: in de tabel pas je één plek aan |
| 1c | 9 | Mondeling: twee personen heten allebei Eva Lind. Is dat een tegenspraak, ja of nee? | Nee (een tegenspraak gaat over hetzelfde gegeven op twee plekken) | 2 | Slide 8: "Is dat dezelfde persoon?" |
| 2 | 11 | Hoeveel van elk product per maand: welke vorm past het eerst? | A (tabel) | 1 | Slide 10 terug, de tabel voorlezen met de vraag erbij |
| 3 | 13 | Waarom is "via via via" lastig in een tabel? | D (elke stap is een extra koppeling) | 1 | Slide 12 opnieuw: "Wat verandert er links?" |
| 4 | 16 | Graaf, tabel of document bij drie situaties | G, T, D | 3 | Slide 14 terug, de drie vragen bij de foute situatie samen |
| 4b | 16 | Mondeling: is Python een paradigma, ja of nee? En de graaf? | Nee, en ja | 1 | Slide 6: relationeel, document, graaf |
| 5 | 17 | Abonnementen en betalingen: vorm en één woord als reden | tabel, met "tegenspraak" of "tellen" | 3 | Opdracht 2 samen, vóór het zelfstandig werken |

Wat een fout antwoord betekent:

- Moment 1b, ja: de leerling ziet elk gegeven als kopie. Moment 1c, ja: de leerling haalt een tegenspraak door elkaar met dezelfde naam. Moment 4b, ja bij Python: de leerling houdt een paradigma voor een programmeertaal.
- Moment 1, A: denkt dat de computer de tegenspraak ziet. B: denkt dat de database weet dat het dezelfde persoon is. D: ziet niet dat 39 wel goed zijn.
- Moment 2, B: kijkt naar één product in plaats van alle. C: ziet lijnen die er niet zijn. D: onthoudt "beide kunnen alles" en vergeet de laatste zin van slide 10.
- Moment 3, A: denkt dat een tabel geen namen kan bewaren; het zoeken is het probleem. B: haalt "één waarde per cel" en "één kolom" door elkaar. C: vergeet dat SQL kan koppelen (C5.4).
- Moment 4: D bij de betalingen, "een document is flexibel". Vraag: "Wat als het saldo in twee documenten staat en één klopt niet?"
- Moment 5: document "omdat het flexibel is": vraag naar vraag 3. Graaf: vraag naar vraag 2.

**Slide 17, 5 minuten: werkblad opdracht 1 en 2, en controle 5.**

1. Loop met de klas de drie vragen langs voor de profielen (2 minuten): eigen vakjes, één profiel lezen, een tegenspraak is mild. Dus: document. Iedereen schrijft mee in opdracht 1.
2. Iedereen doet opdracht 2 alleen (3 minuten).
3. Iedereen schrijft de vorm van de abonnementen en betalingen op het wisbordje, met één woord als reden (controle 5).

## Zelfstandig werken

**Slide 18, 10 minuten.** Begin pas als controle 3, 4 en 5 goed gingen. Alles gaat op papier. Vertel:

- Havo: opdracht 3 en 4. Vwo: opdracht 3a tot en met 3c en 5.
- De eerste twee minuten werkt iedereen alleen. Hulp: eerst het kader met de drie vragen, dan je buur, dan de docent.
- Klaar: opdracht 7.

| Opdracht | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- |
| 3a tot en met 3c | Wijzigen tellen | in de les | in de les | 4 |
| 3d en 3e | Een kopie vermijden met een verwijzing | niet | thuis | |
| 4 | Vier situaties, een vorm met een reden | in de les | niet | 5 |
| 5 | De bioscoop-app, een advies | niet | in de les | 6 |
| 6 | `afweging.py` op de computer | thuis (a tot en met d) | thuis | 15 tot 25 |
| 7 | Een eigen app in drie onderdelen | extra | extra | |

Voor vwo is het krap: 5b mag huiswerk worden.

**Huiswerk.** Havo: opdracht 6a tot en met 6d, ongeveer 15 minuten. Vwo: opdracht 3d, 3e en 6a tot en met 6f, ongeveer 30 minuten. Zonder computer leest de leerling de code van `afweging.py` en beantwoordt 6b en 6d op papier.

Wie bij controle 3, 4 of 5 fout had, maakt eerst met jou opdracht 2. Vraag tijdens het rondlopen: "Welke van de drie vragen heb je gesteld?" of "Hoe controleer je je reden?"

## Afsluiting (exit-ticket)

**Slide 19, 3 minuten.** Vier vragen op een briefje met naam:

1. Noem één sterk en één zwak punt van een document. (doel 1)
2. Bij welke app past een document? Geef een reden. (doel 3)
3. Een naam staat in 12 boeken. Op hoeveel plekken pas je hem aan in documenten, en op hoeveel in tabellen? (doel 2; 12 en 1)
4. Wat snap je nog niet helemaal?

Na de les: vraag 1 goed … %, een punt van de tabel genoemd … %. Vraag 2 goed … %, "omdat het flexibel is" … %. Vraag 3: 12 en 1 … %, 12 en 12 … %, anders … %. Heeft minder dan 80% vraag 2 goed, doe aan het begin van H2.4 eerst één casus samen met de drie vragen.

**Slide 20, 1 minuut.** Vooruitblik: in H2.3 bouw je zelf een relationele database voor een repaircafé. De drie vragen heb je weer nodig in H2.4, bij de afweging.

## Differentiatie havo/vwo

- **Havo:** wijzigen tellen (opdracht 3a tot en met 3c) en bij vier situaties een vorm kiezen met één reden (opdracht 4).
- **Vwo:** een app met meer onderdelen afwegen en het nadeel van elke keuze noemen (opdracht 5). Zien dat een document met verwijzingen op een tabel gaat lijken (opdracht 3d, 3e, 6e en 6f).
- **Sneller klaar:** opdracht 7.
- **Meer steun nodig:** het kader met de drie vragen als kaartje op tafel; opdracht 3b samen.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Een manier om gegevens te ordenen | paradigma | Tabellen, documenten of een graaf, elk met eigen sterke en zwakke punten | Het documentparadigma | Een programmeertaal |
| Hetzelfde gegeven op meer dan één plek | kopie | Een gegeven dat je overal moet bijhouden | Eva Lind in twee documenten | Eva Lind één keer in de tabel `auteurs` |
| Twee plekken die iets anders zeggen over hetzelfde | tegenspraak | Het gevolg van een vergeten kopie | Eén keer Eva Lind en één keer Eva Dekker | Twee personen met dezelfde naam |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Kopieën zijn niet erg (bij een document hoef je geen kopieën te vermijden) | D bij controle 1 | Slide 3 en 4: de klas telt op hoeveel plekken Eva Lind verandert | Slide 8: een vergeten kopie geeft een tegenspraak die niemand ziet | [Peltola e.a. (2026)](https://doi.org/10.1145/3803400.3809335), tabel 1 en 2 (studenten noemen "no need to avoid redundancy" als reden dat het ontwerp van een documentdatabase en een kolommendatabase makkelijk is) |
| Tabellen passen altijd, want dat ben je gewend | "Tabellen zijn beter" of "documenten zijn modern" | De drie vragen op slide 14 en 15, bij elke situatie opnieuw | Slide 4 en 5: de tabel wint bij wijzigen, het document bij lezen | [Peltola e.a. (2026)](https://doi.org/10.1145/3803400.3809335), tabel 1 (de meest genoemde moeilijkheid bij het ontwerpen van een documentdatabase: "I am accustomed to relational database design", 25 van 68 studenten) |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Slide 4, 5 en 12 hebben een animatie. Bedien ze in het venster dat de klas ziet, niet in de presentatorweergave.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Voor opdracht 6 (huiswerk): `afweging.py` uit deze map en Python 3.11 of nieuwer; `sqlite3` zit bij Python. De leerlingen voeren het alleen uit en veranderen `OUD` en `NIEUW`. Er komt geen foutmelding in voor, dus er is geen verschil per versie.
