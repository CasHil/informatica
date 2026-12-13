# Lesplan UX2.3: Van schets naar klikbaar prototype

| | |
| --- | --- |
| **Code** | UX2.3 |
| **Domein** | UX User experience (keuzethema), subdomein UX2 Ontwerp |
| **Eindtermen** | P2 (gebruikersinteractie vormgeven en voor een eenvoudige toepassing implementeren), P1 (een ontwerpkeuze koppelen aan een verwacht effect). In het examenprogramma heet het thema "P: User experience"; de lescodes beginnen met UX |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | UX2.2 De reis van een gebruiker |
| **Volgende les** | UX2.4 Practicum: bouwen en bijsturen |
| **Voorkennis** | de reis met dalpunt, oorzaak en ontwerpidee met effect en meetteken (UX2.2); persona en scenario (UX2.1); een tekstbestand bewaren en openen, en een bestand met code lezen (D1.18, D2.1) |

**Voor de les.** Elk tweetal heeft uit UX2.2 een reis met dalpunt, oorzaak en ontwerpidee met effect en meetteken (mijlpaal 1). Het voorbeeld is het idee van Noor uit UX2.2 (afspraak zonder account), uitgewerkt als de app Fietsklaar in `klikbaar.html`. Wie O3.2 had, kent een bestand van dezelfde opzet en bouwt sneller.

**Wat leerlingen wel en niet leren.** Het prototype is een HTML-bestand dat in elke browser opent en in Kladblok of TextEdit te bewerken is. De leerlingen leren geen HTML: ze passen alleen teksten en namen aan. De kern is de schermenlijst met twee controlevragen; het bestand is het middel.

**Computers.** Vanaf 0:25 heeft elk tweetal een computer; tot dan is er geen computerwerk. Werken de computers niet, of blokkeert de browser het bestand, dan werkt de les op papier: één kaartje (A6) per scherm, de naam rechtsboven, per knop een pijl met de naam van het kaartje waar hij heen leidt.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. de pijlen van een schets **omzetten** in een schermenlijst (scherm, knop, leidt naar), met een naam per scherm (toepassen). Je ziet het bij opdracht 3 en exit-ticket vraag 1;
2. in een klikbaar bestand een scherm **toevoegen** en een knop naar de naam van dat scherm laten wijzen (toepassen). Je ziet het bij controle 1, 2 en 4 en exit-ticket vraag 2;
3. een doodlopende knop en een onbereikbaar scherm **vinden** met twee controlevragen (toepassen). Je ziet het bij controle 3, opdracht 5 en exit-ticket vraag 3.

De doelen komen op slide 6, nadat de klas zelf heeft gezien dat een prototype stukgaat op één naam.

Vaste woorden: **scherm**, **naam** (wat achter `id=` staat), **knop** (een link met `href="#naam"`), **schermenlijst**, **doodlopende knop**, **onbereikbaar scherm** en **klikbaar prototype**. Niet in deze les: kleuren en opmaak, formulieren die echt iets opslaan, JavaScript.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over het ontwerpidee, tekent mijlpaal 1 af | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot en met 5 | Tikt in het prototype tot er niets gebeurt, laat voorspellen | Zegt waar je moet tikken, voorspelt wat stuk is |
| 0:11 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:12 | Uitleg en controle 1 | 7 en 8 | Een scherm is een blok met een naam | Kiest het deel dat de naam is |
| 0:16 | Uitleg en controle 2 | 9 en 10 | Een knop wijst naar een naam | Kiest het scherm dat moet bestaan |
| 0:21 | Uitleg en controle 3 | 11 en 12 | De schermenlijst met twee controlevragen | Kiest de soort fout |
| 0:25 | Begeleide inoefening, controle 4 | 13 | Doet voor, doet samen, laat los | Opdracht 2 op de computer |
| 0:34 | Zelfstandig werken | 14 | Loopt rond, tekent mijlpaal 2 af | Opdracht 3, 4 en 5 |
| 0:45 | Afsluiting | 15 en 16 | Exit-ticket, route | Vult het briefje in |

Het langste stuk uitleg achter elkaar is slide 5 tot en met 7: 5 minuten, met een voorspelling vooraf.

> **Loopt de les uit?** Laat slide 5 vallen en noem de naam al bij slide 4, klik 3. Maak het zelfstandig werken 8 minuten: alleen de schermenlijst en twee schermen in het bestand, de rest is huiswerk. Sla controle 2 en 3 en het exit-ticket nooit over. Gaat het opstarten van de computers mis, schakel dan over op de kaartjes.

## Voorkennis activeren

**Slide 2, 3 minuten.** "Wat hoort bij een ontwerpidee?" Bordjes tegelijk omhoog. Loop intussen langs en teken mijlpaal 1 af.

- Goed: C (een effect en een meetteken).
- A of D: denkt dat een ontwerpidee over het uiterlijk gaat. Vraag: "Welke oorzaak lost het op?"
- B: haalt het door elkaar met uitleg aan de gebruiker.

Vraag daarna: "Wat was jullie meetteken?" Dat hebben ze nodig bij de test in UX2.4. Stel met een naamstokje een tweede vraag, uit D1.18: "Waar blijven gegevens bewaard als een programma stopt?" (in een bestand op de schijf). Zeg als brug: "Een ontwerpidee op papier is een wens. Vandaag maken we het aantikbaar."

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot en met 5 | Een knop werkt alleen als zijn naam gelijk is aan die van een scherm | De woorden `id` en `href` |
| 1 | 7 | Een scherm is een blok met een naam (`id`) | Opmaak, kleuren, andere HTML |
| 2 | 9 | Een knop wijst naar een naam (`href="#naam"`): de pijl tussen twee schermen | De terugknop van de browser |
| 3 | 11 | De schermenlijst met twee vragen vindt de fouten vóór de tester | Wat padcheck niet ziet |

**Slides 3 tot en met 5, 8 minuten.**

1. Slide 3 (4 minuten): laat het prototype van Fietsklaar zien. De taak is "maak een afspraak voor woensdag"; de klas zegt waar je tikt. Bij de derde tik, op Bevestig, gebeurt er niets. Wacht even en vraag: "Wat is hier gebeurd? Wat denkt de tester nu?"
2. Slide 4 (3 minuten): laat tweetallen voorspellen welk deel van de code niet klopt. Klik 1: de namen `bevestigd` en `klaar` lichten op. Klik 2: ze zijn niet gelijk. Klik 3: de knop is gerepareerd. Laat een leerling uitleggen waarom de knop niets deed.
3. Slide 5 (1 minuut): "Elke knop wijst naar de naam van een scherm."

**Verbinding:** zeg op slide 9 bij klik 3 dat een pijl op de schets één `href` in het bestand wordt. Op slide 11 staan dezelfde pijlen als rijen in de schermenlijst.

## Voordoen (hardop denken)

Lees de code regel voor regel en noem de namen hardop. Haakt een leerling af, ga dan terug naar slide 7, klik 1, en doe het opnieuw met het scherm gegevens.

**Slide 7, 3 minuten.** Vraag eerst: "Welk stukje code is de naam van dit scherm?"

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Het blok begint met section en eindigt met /section. Achter id staat de naam: tijd. Daar wijst straks een knop naar." |
| 2 | "De rest zijn teksten, tussen een > en een <. Die mag ik aanpassen. Alles daarbuiten laat ik staan." |

**Slide 9, 4 minuten.** Vraag eerst: "Wat verandert er als ik achter het hekje klaar zet in plaats van gegevens?"

| Klik | Wat je zegt |
| --- | --- |
| 1 | "De knop Woensdag 16:00 moet naar het scherm met je gegevens. Dat heet gegevens. Achter het hekje zet ik gegevens, precies zo." |
| 2 | "Het scherm hierachter heeft id gegevens. De twee namen zijn gelijk, dus de knop werkt." |
| 3 | "Dit is de pijl tussen twee schermen. Op papier teken je hem, in het bestand is het een naam. Drie pijlen zijn drie hrefs." |

**Slide 11, 3 minuten.** Vraag eerst: "Wat is er mis met deze lijst?"

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Elke knop is een rij: van welk scherm, welke knop, waar naartoe." |
| 1 | "Vraag 1: bestaat het scherm waar de knop heen leidt? Bevestig leidt naar bevestigd, maar zo heet geen scherm. Een doodlopende knop." |
| 2 | "Vraag 2: wijst er een knop naar elk scherm, behalve start? Naar klaar en mislukt wijst niets. Onbereikbaar: de tester ziet ze nooit." |
| 3 | "Repareren: Bevestig leidt naar klaar, Donderdag leidt naar mislukt. Nu zijn beide vragen goed." |

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Welk deel is de naam van het scherm? | B (`id="tijd"`) | 2 | Slide 7, klik 1, opnieuw met het scherm gegevens |
| 2 | 10 | `href="#betalen"`: welk scherm moet bestaan? | D (`id="betalen"`) | 2 | Slide 9, klik 1 en 2, samen opnieuw |
| 3 | 12 | "betaald" bestaat, geen knop wijst ernaar. Wat is dit? | A (onbereikbaar scherm) | 3 | Zet slide 11, klik 1 en 2, naast elkaar |
| 3b | 12 | Een knop leidt naar `tijd`, en dat scherm bestaat. Is dit een doodlopende knop? (ja of nee) | Nee | 3 | Zet slide 11, klik 1: bestaat het scherm waar de knop heen leidt? |
| 3c | 12 | De schets met kaders en pijlen: is dat een schermenlijst? (ja of nee) | Nee (de lijst heeft per knop een rij) | 1 | Slide 11, klik 0: maak van één pijl één rij |
| 4 | 13 | Wat zie je na een tik op Donderdag 10:00? | "Die tijd is net weg" | 1, 2 | Los samen één fout op: vergelijk de twee namen |

Wat een fout antwoord betekent:

- Moment 1, A (`class="scherm"`): ziet het woord scherm. C (`href`): kiest het volgende scherm. D (de titel): denkt dat de titel de naam is.
- Moment 2, A (`class`): kijkt naar het woord, niet naar de naam. B (de tekst): titels zijn geen naam. C: zet de knop op het scherm.
- Moment 3, B: haalt doodlopend en onbereikbaar door elkaar. D: ziet een slechte uitkomst als een fout in het pad.
- Moment 3b, ja: de leerling noemt elke knop doodlopend die niets doet voor hem. Vraag: "Bestaat dat scherm?"
- Moment 3c, ja: de leerling denkt dat de schets al de lijst is.
- Moment 4, de oude titel of een leeg scherm: de namen zijn niet gelijk (spatie, hoofdletter, hekje vergeten).

**Slide 13, 9 minuten: werkblad opdracht 2.**

1. Opstarten (2 minuten): open het bestand met een dubbelklik, daarna met Kladblok of TextEdit.
2. Doe stap 4 voor (2 minuten): verander "Afspraak maken", sla op en ververs. Zeg: "Alleen tussen > en <. Opslaan, F5."
3. Doe stap 5 samen (3 minuten): het scherm `mislukt`. Vraag bij elke stap: "Welke twee namen moeten gelijk zijn?" Help met een vraag, niet met het antwoord: "Wat weet je nu al over de naam van het scherm?"
4. Stap 6 doet iedereen zelf (2 minuten). Bij stap 7 voorspelt iedereen eerst wat er verschijnt; bij stap 8 tikt iedereen en schrijft op wat hij ziet. Dat is controle 4: iedereen steekt het bordje op.

## Zelfstandig werken

**Slide 14, 11 minuten: opdracht 3, 4 en 5.** Begin pas als controle 3 en 4 goed gingen; los anders eerst het kapotte pad van slide 11 samen op en maak het 8 minuten. Zeg: "Werk in je tweetal. De eerste twee minuten zonder hulp. Vast? Eerst je buur, dan ik." Begin bij de tweetallen die controle 3 of 4 fout hadden, met opdracht 3. Vraag tijdens het rondlopen: "Wat is je volgende stap?" en "Hoe controleer je dat de namen gelijk zijn?"

| Opdracht | Inhoud | Havo | Vwo | Tijd |
| --- | --- | --- | --- | --- |
| 1 | Code lezen | thuis | thuis | 2 minuten |
| 3 | Schets en schermenlijst | minstens drie schermen | minstens vier, met mislukt | 4 minuten |
| 4 | Bouwen in het bestand | minstens drie schermen | minstens vier | 5 (havo), 4 (vwo) minuten |
| 5 | De twee controlevragen | in de les | in de les | 2 minuten |
| 6 | Fouten zoeken in de klimhal | thuis | thuis | 8 minuten |
| 7 | Het script `padcheck.py` | extra | thuis | 12 minuten |

Huiswerk: havo maakt opdracht 1 en 6 en bouwt het bestand uit tot vier schermen (ongeveer 17 minuten). Vwo maakt ook opdracht 7 en bouwt tot vijf schermen (ongeveer 27 minuten). Het bestand en de lijst gaan mee naar UX2.4.

**Mijlpaal 2:** alle knoppen leiden naar een bestaand scherm, naar elk scherm behalve `start` wijst een knop, en het bestand heeft minstens drie schermen (vwo: vier, met mislukt). Teken af op het werkblad.

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Briefje met naam, inleveren bij de deur:

1. Een pijl van tijd naar gegevens, knop Woensdag 16:00. Schrijf de rij en de href. (doel 1; tijd, Woensdag 16:00, gegevens; `href="#gegevens"`)
2. Een knop wijst naar bevestigd, het scherm heet klaar. Wat gebeurt er? (doel 2; niets, de namen zijn niet gelijk)
3. Wat is een onbereikbaar scherm? (doel 3; een scherm waar geen enkele knop naar wijst)
4. Wat snap je nog niet?

Na de les: vraag 1 goed … %, vraag 2 goed … %, vraag 3 goed … %. Noemt meer dan een kwart bij vraag 2 iets anders dan "niets, de namen zijn niet gelijk", laat dan in UX2.4 bij de ophaalvraag slide 4 van deze les nog eens zien.

**Slide 16, 1 minuut.** De route: UX2.4 is het practicum (mijlpaal 3 tot en met 5), UX2.5 de eindopdracht.

## Differentiatie havo/vwo

- **Havo:** minstens drie schermen in de lijst en in het bestand, en de twee controlevragen. Thuis tot vier schermen.
- **Vwo:** minstens vier schermen met een scherm voor mislukt, en thuis opdracht 7: het script lezen, voorspellen wat het meldt en uitleggen wat het niet ziet.
- **Sneller klaar:** zet het meetteken in het scherm met het ontwerpidee, bijvoorbeeld het aantal tikken tot de bevestiging.
- **Meer steun nodig:** werk in het bestand één stap tegelijk, of gebruik de kaartjes: één per scherm, de naam rechtsboven, pijlen met de naam erbij.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Schermenlijst | schermenlijst | Per knop een rij: scherm, knop, leidt naar | De lijst van Fietsklaar op slide 11 | De schets met kaders en pijlen |
| Doodlopende knop | doodlopende knop | Een knop die wijst naar een naam zonder scherm | Bevestig leidt naar `bevestigd`, het scherm heet `klaar` | Een knop naar een bestaand scherm |
| Onbereikbaar scherm | onbereikbaar scherm | Een scherm waar geen knop naar wijst (behalve `start`) | Het scherm `klaar` zonder pijl ernaartoe | `mislukt` met een knop ernaartoe |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De titel van een scherm is zijn naam | Moment 1, D | Slide 7: de naam staat achter `id=` | De titel mag alles zijn; de naam niet | Hypothese |
| Hoofdletters en spaties maken niet uit | Moment 4: oude titel of leeg scherm | Slide 9, klik 1: precies hetzelfde | Vergelijk eerst zelf de twee namen | Hypothese |
| Een scherm in het bestand is bereikbaar | Moment 3, B | Slide 11, klik 2 naast klik 1 | Waar geen knop naartoe wijst, komt niemand | Hypothese |
| Een prototype moet alles kunnen | Een leerling bouwt een echt formulier | De schermenlijst bepaalt wat je bouwt | Alleen wat de tester moet doen | Hypothese |
| Werkt het in de browser, dan klopt het ontwerp | "Het werkt, dus het is af" | Het meetteken in opdracht 3d | Werken is stap één; UX2.4 test of de tester het snapt | Hypothese |
| Het script ziet alle fouten | Vwo vertrouwt padcheck blind | Laat opdracht 7d eerst voorspellen | Twee schermen die alleen naar elkaar wijzen, meldt het niet | Hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Het bestand [klikbaar.html](klikbaar.html) (Fietsklaar, vier schermen) en het script [padcheck.py](padcheck.py) (Python 3, geen extra pakketten), op de computers of op een gedeelde schijf. Test vooraf op een schoolcomputer of je het bestand met Kladblok of TextEdit kunt openen en opslaan.
- Een computer per tweetal vanaf 0:25. Zonder computers: kaartjes (A6) en stiften.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Slide 3, 4, 7, 9 en 11 zijn animaties: elke klik is één stap. Slide 16 toont de route van UX2.2 tot en met UX2.5.
- **Bronnen:** `:has()` in de stijl van het bestand werkt vanaf Chrome/Edge 105, Safari 15.4 (2022) en Firefox 121 (december 2023) (bron: web-features explorer: :has() (ook caniuse.com/css-has), https://web-platform-dx.github.io/web-features-explorer/features/has, geraadpleegd 2026-12-08). In een oudere browser verschijnt het eerste scherm niet vanzelf; open dan `klikbaar.html#start`. Het bestand is alleen in een recente Chromium getest: test het ook in de browsers van school. De schermenlijst en de twee controlevragen zijn een eigen vereenvoudiging voor deze les.
