# Lesplan UX2.3: Van schets naar klikbaar prototype

| | |
| --- | --- |
| **Code** | UX2.3 |
| **Domein** | UX User experience (keuzethema), subdomein UX2 Ontwerp |
| **Eindtermen** | P2 (gebruikersinteractie vormgeven en voor een eenvoudige toepassing implementeren), P1 (een ontwerpkeuze koppelen aan een verwacht effect). In curriculum.md heet het thema "P: User experience"; de lescodes beginnen met UX |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | UX2.2 De reis van een gebruiker |
| **Volgende les** | UX2.4 Practicum: bouwen en bijsturen |
| **Voorkennis** | de reis met dalpunt, oorzaak en ontwerpidee met effect en meetteken (UX2.2); persona en scenario (UX2.1); een tekstbestand bewaren en openen, en een bestand met code lezen (D1.18, D2.1) |

**Wat eraan voorafging.** UX2.2 is de vorige les: elk tweetal heeft een reis met een dalpunt, een oorzaak en een ontwerpidee met effect en meetteken (mijlpaal 1). De ophaalvraag van slide 2 neemt de woorden van UX2.2 slide 11 over ("een effect en een meetteken"), en de persona en het scenario komen uit UX2.1. UX2.2 liet de leerlingen nog geen schermen tekenen; de schets met kaders en pijlen maken ze vandaag zelf in opdracht 3, voor ze de schermenlijst invullen. Het voorbeeld is het idee van Noor uit UX2.2 (afspraak zonder account), uitgewerkt als Fietsklaar in `klikbaar.html`.

**Thema O is niet nodig.** Een havo-leerling kiest maar één thema uit O tot en met R, dus ik reken niet op O3.1 en O3.2. Heeft de klas die wel gehad, dan kent ze het papieren prototype en een bestand van dezelfde opzet (`klikbaar.html` van O3.2, app Leenbox, ook met `id` en `href="#naam"`): slide 3 en 4 zijn dan snel en de klas bouwt sneller. Nieuw hier is de schermenlijst met twee controlevragen (doodlopende knop, onbereikbaar scherm); die staat niet in O3. Wat een schets en een prototype zijn, leg ik niet uit als O3-stof; de schets met kaders en pijlen is gewoon werk in opdracht 3.

Het prototype is een HTML-bestand dat in elke browser opent en met elke tekstverwerker (Kladblok, TextEdit) bewerkt wordt: er wordt niets geïnstalleerd, en de leerlingen leren geen HTML. Ze passen tekst en namen aan. De schermenlijst met controle is de kern; het bestand is het middel. Python is er alleen voor het script `padcheck.py` (vwo, thuis), dat het bestand leest zoals D1.18 dat deed; de regels met `re.` (patronen) hoeven de leerlingen niet te begrijpen.

**Computers.** De les gebruikt vanaf 0:25 een computer per tweetal. Reken op opstarten: begeleide inoefening en zelfstandig werk zijn daarom 9 en 11 minuten, en de les bevat tot 0:25 geen computerwerk. Zonder computers (of als de browser van school het bestand blokkeert) werkt de les op papier: elk scherm een kaartje (A6), de naam rechtsboven, per knop een pijl met de naam van het kaartje waar hij heen leidt. De controle met de twee vragen is hetzelfde; opdracht 2 (het bestand) wordt dan een kaartje bijmaken en verbinden.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. de pijlen van een schets **omzetten** in een schermenlijst (scherm, knop, leidt naar) met een naam per scherm (toepassen). Je laat het zien door de schermenlijst in te vullen;
2. in een klikbaar bestand een scherm **toevoegen** en een knop laten verwijzen naar de naam van dat scherm (toepassen). Je laat het zien door na een tik het goede scherm te zien;
3. een doodlopende knop en een onbereikbaar scherm **vinden** met twee controlevragen (toepassen). Je laat het zien door in een schermenlijst de fouten aan te wijzen.

Waarom dit ertoe doet: een ontwerpidee op papier is een wens. Pas als iemand erop kan tikken, kun je zien of het werkt. Eindterm P2 vraagt de interactie vorm te geven en voor een eenvoudige toepassing te implementeren; dit is de eerste implementatie, en een tester merkt een kapotte knop meteen.

De doelen komen op slide 6, na de ontdekking. De slide toont per doel het werkwoord en het criterium. Dat is een bewuste keuze: de leerlingen zien eerst zelf dat een prototype kan stukgaan op een naam, voordat ik zeg wat ze ermee gaan kunnen.

Vaste woorden in deze les: **scherm** (een blok in het bestand met een naam), **naam** (wat achter `id=` staat), **knop** (een link met `href="#naam"`), **schermenlijst** (de tabel scherm, knop, leidt naar), **doodlopende knop** (een knop die naar een naam wijst die geen scherm heeft), **onbereikbaar scherm** (een scherm waar geen enkele knop naar wijst, behalve het eerste scherm `start`) en **klikbaar prototype**. De woorden HTML, `href` en `id` komen voor als lees- en schrijfwoorden; ze worden niet uitgelegd als taal. Niet in deze les: kleuren en opmaak, formulieren die echt iets opslaan, JavaScript.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over het ontwerpidee, tekent mijlpaal 1 af | Schrijft een letter, steekt op |
| 0:03 | Ontdekken: tik waar ik moet tikken | 3 | Tikt in het prototype wat de klas noemt, tot er niets gebeurt | Zegt waar ik moet tikken, ziet de knop stuk gaan |
| 0:07 | Ontdekken: wat is stuk | 4 | Laat voorspellen, dan de twee namen per klik | Voorspelt in tweetallen, kijkt |
| 0:10 | Ontdekken: de naam | 5 | Geeft de verbinding een naam | Luistert |
| 0:11 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1 en voordoen | 7 | Een scherm als blok met een naam, hardop denkend | Voorspelt, kijkt |
| 0:15 | Controle van begrip 1 | 8 | Wisbordvraag: welk deel is de naam | Schrijft, steekt op |
| 0:16 | Uitleg stap 2 en voordoen | 9 | Een knop wijst naar een naam | Voorspelt, kijkt |
| 0:20 | Controle van begrip 2 | 10 | Wisbordvraag: welk scherm moet bestaan | Schrijft, steekt op |
| 0:21 | Uitleg stap 3 en voordoen | 11 | De schermenlijst met twee controlevragen | Voorspelt, kijkt |
| 0:24 | Controle van begrip 3 | 12 | Wisbordvraag: onbereikbaar scherm | Schrijft, steekt op |
| 0:25 | Begeleide inoefening, controle 4 | 13 | Tekst voor, scherm samen, verbinden alleen, write-and-show | Werkblad opdracht 2 op de computer |
| 0:34 | Zelfstandig werken | 14 | Loopt rond, tekent mijlpaal 2 af | Schets, schermenlijst en eigen bestand |
| 0:45 | Afsluiting | 15, 16 | Exit-ticket, route | Vult briefje in |

Het langste stuk uitleg achter elkaar loopt van slide 5 tot en met 7 (0:10 tot 0:15): 5 minuten, met een voorspelling en de klas die meekijkt bij elke klik.

Tijdsom: 3 + 4 + 3 + 1 + 1 + 3 + 1 + 4 + 1 + 3 + 1 + 9 + 11 + 5 = 50 minuten (voorkennis 3, ontdekken 8, doelen 1, uitleg met controle 4 + 5 + 4, begeleide inoefening 9, zelfstandig werken 11, afsluiting 5 met de vooruitblik).

Loopt de les uit: slide 5 vervalt (de naam kan bij slide 4 klik 3), en het zelfstandig werken wordt 8 minuten met alleen de schermenlijst en twee schermen in het bestand; de rest is huiswerk. Sla controle 2 en 3 en het exit-ticket niet over: ze toetsen doel 2 en 3. Gaat het opstarten van de computers mis, schakel dan over op de papieren route en maak het bestand thuis of in UX2.4 af.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit UX2.2: wat hoort bij een ontwerpidee? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op. Terwijl ze schrijven, loop ik langs en teken ik mijlpaal 1 af.

- Goed antwoord: C (een effect en een meetteken).
- Wie A of D kiest, denkt dat een ontwerpidee over uiterlijk gaat: vraag welke oorzaak het oplost.
- Wie B kiest, haalt het door elkaar met uitleg aan de gebruiker; dat was de oplossing die we in UX2.2 niet wilden meten.
- Vervolgvraag, mondeling: "Wat was jullie meetteken?" Dat gebruiken ze bij de test in UX2.4.
- Tweede vraag, mondeling, uit D1.18 (een eerdere unit): "Waar blijven gegevens bewaard als een programma stopt?" In een bestand op de schijf; wat in variabelen staat, verdwijnt. Ik wacht minstens drie seconden en kies met een naamstokje. Ik heb dit straks nodig: het prototype is een tekstbestand dat blijft staan. Wie dit niet weet, kent het verschil tussen geheugen en bestand niet; ik zeg dan op slide 7 erbij dat dit bestand gewoon op de schijf staat.
- Noemden bij UX2.2 meer dan een kwart van de briefjes alleen "mooier maken" (exit-ticket vraag 3)? Neem dan extra tijd voor antwoord A en D en vraag: "Welke oorzaak lost dit op?"
- Brug: "Een ontwerpidee op papier is een wens. Vandaag maken we het aantikbaar."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Een knop werkt alleen als zijn naam gelijk is aan de naam van een scherm (zelf ontdekt) | Nog geen woorden als `id` of `href` |
| 1 | 7 | Een scherm is een blok met een naam (`id`) | Opmaak, kleuren, andere HTML |
| 2 | 9 | Een knop wijst naar een naam (`href="#naam"`): de pijl tussen twee schermen | De terugknop van de browser |
| 3 | 11 | De schermenlijst met twee vragen vindt de fouten voordat de tester ze vindt | Meer dan twee controles; wat padcheck niet ziet |

**Ontdekken (slide 3 tot en met 5, 8 minuten: 4 + 3 + 1).**

1. Tik waar ik moet tikken (slide 3, 4 minuten). Ik laat het prototype zien op het bord (het ontwerpidee van Noor uit UX2.2: afspraak zonder account). De klas bepaalt waar ik tik, voor de taak "maak een afspraak voor woensdag". Bij de derde tik, op Bevestig, gebeurt er niets. Ik zeg niets; ik wacht en vraag: "Wat is hier gebeurd?" en "Wat denkt de tester nu?"
2. Wat is stuk (slide 4, 3 minuten). Voorspelling in tweetallen: welk deel van de code klopt niet? Klik 1: de namen `bevestigd` en `klaar` lichten op. Klik 2: "De namen zijn niet gelijk." Klik 3: de knop is gerepareerd.
3. De naam (slide 5, 1 minuut). "Elke knop wijst naar de naam van een scherm."

De klas let op de twee namen die oplichten; een leerling verklaart waarom de knop niets doet. Bij slide 7, 9 en 11 let de klas op de namen (het scherm, de knop, de lijst) en verklaart een leerling na de klik waarom het wel of niet werkt.

**Verbinding:** op slide 9 (klik 3) zeg ik hardop dat een pijl op de schets in het bestand één `href` wordt, en op slide 11 zet de schermenlijst dezelfde pijlen in rijen (van weergave naar weergave: schets, bestand, lijst).

Vragen die helpen zonder te verklappen: "Waar moest de knop heen?", "Welke naam heeft dat scherm?", "Waar staat de naam op de knop?"

## Voordoen (hardop denken)

Ik loop de code regel voor regel na en noem de namen hardop. Haakt een leerling af, dan ga ik terug naar slide 7 klik 1 en doe ik het met het scherm gegevens opnieuw.

**Slide 7, 3 minuten, het scherm.** Eerst voorspellen: "Welk stukje code is de naam van dit scherm?" Twee klikken.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Het blok begint met section en eindigt met /section. Achter id staat de naam: tijd. Daar wijst straks een knop naar." |
| 2 | "De rest zijn teksten, tussen een > en een <. Die mag ik aanpassen. Alles buiten die teksten laat ik staan." |

**Slide 9, 4 minuten, de knop.** Eerst voorspellen: "Wat verandert er als ik achter het hekje klaar zet in plaats van gegevens?" Drie klikken.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "De knop Woensdag 16:00 moet naar het scherm waar je je gegevens ziet. Dat scherm heet gegevens. Achter het hekje zet ik gegevens, precies zo, zonder spatie." |
| 2 | "Het scherm hierachter heeft id gegevens. De twee namen zijn gelijk, dus de knop werkt." |
| 3 | "Dit is de pijl tussen twee schermen. Op papier teken je hem, in het bestand is het een naam. Elke pijl wordt één href. Heb ik drie pijlen, dan heb ik drie hrefs." |

**Slide 11, 3 minuten, de controle.** Eerst voorspellen: "Wat is er mis met deze lijst?" Vier klikken.

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Elke knop is een rij: van welk scherm, welke knop, waar naartoe." |
| 1 | "Vraag 1: bestaat het scherm waar de knop heen leidt? Bevestig leidt naar bevestigd, maar zo heet geen scherm. Een doodlopende knop: de tester tikt en er gebeurt niets." |
| 2 | "Vraag 2: wijst er een knop naar elk scherm, behalve start? Klaar en mislukt hebben geen pijl naar zich toe. Onbereikbaar: de tester kan ze nooit zien." |
| 3 | "Repareren: Bevestig leidt naar klaar. Donderdag leidt naar mislukt, want die tijd is net weg. Nu zijn beide vragen goed." |

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort, vóór het zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Welk deel is de naam van het scherm? | B (`id="tijd"`) | 2 | Slide 7 klik 1 herhalen met scherm gegevens |
| 2 | 10 | `href="#betalen"`: welk scherm moet bestaan? | D (een scherm met `id="betalen"`) | 2 | Slide 9 klik 1 en 2 samen herhalen |
| 3 | 12 | Scherm "betaald" bestaat, geen knop wijst ernaar: wat is dit? | A (een onbereikbaar scherm) | 3 | Slide 11 klik 1 en klik 2 naast elkaar zetten |
| 4 | 13 | Wat zie je na een tik op Donderdag 10:00? (write-and-show) | "Die tijd is net weg" | 1, 2 | Eén fout samen oplossen: de twee namen vergelijken |

**Begeleide inoefening (slide 13, 9 minuten), werkblad opdracht 2.** Het bestand `klikbaar.html` van Fietsklaar.

- Opstarten (2 minuten): bestand openen met een dubbelklik, daarna openen met Kladblok of TextEdit.
- Ik doe (2 minuten): "Afspraak maken" veranderen in "Plan een afspraak", opslaan, de browser verversen (F5). Hardop: "Alleen tussen > en <. Opslaan, verversen."
- Wij doen (3 minuten): het scherm `mislukt` toevoegen: het blok van `klaar` kopiëren, onder de rest plakken, `id="mislukt"`, titel "Die tijd is net weg", en de knop Donderdag 10:00 naar `#mislukt`. Per stap vraag ik: "Welke twee namen moeten gelijk zijn?"
- Jij doet (2 minuten): de knop Terug in `mislukt` naar `tijd` laten gaan. Controle 4: schrijf op wat je ziet na een tik op Donderdag 10:00.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A (`class="scherm"`): de leerling ziet het woord scherm. Antwoord C (`href`): de leerling kiest de naam van het volgende scherm. Antwoord D (de titel): de leerling denkt dat de zichtbare titel de naam is; die mag elke tekst zijn.
- Moment 2, antwoord A (`class="betalen"`): kijkt naar het woord, niet naar welk deel de naam is. Antwoord B (de tekst betalen): titels hebben geen vaste naam. Antwoord C (`href="#betalen"` op het scherm): zet de knop op het scherm.
- Moment 3, antwoord B (doodlopende knop): haalt de twee fouten door elkaar: een doodlopende knop wijst nergens heen, een onbereikbaar scherm is er een waar niets naartoe wijst. Antwoord D (mislukt): een scherm met een slechte uitkomst van de taak is een inhoud, geen fout in het pad.
- Moment 4: de oude titel of een leeg scherm betekent dat de naam niet gelijk is (spatie, hoofdletter, # vergeten). De leerling kijkt eerst zelf naar de twee namen; padcheck is voor vwo thuis.

## Zelfstandig werken

**Slide 14, 11 minuten.** Begin pas als controle 3 en 4 goed gingen. Gingen ze niet goed, doe dan eerst het kapotte pad van slide 11 samen en kort het zelfstandig werken in tot 8 minuten.

De instructie telt mee in de elf minuten en staat ook op de slide:

- Wat: opdracht 3, 4 en 5; havo met minstens drie schermen, vwo met vier (met mislukt).
- Hoe: in een tweetal, met het ontwerpidee uit UX2.2. De eerste twee minuten werkt het tweetal zonder hulp en loop ik alleen rond.
- Hoe lang: elf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik teken mijlpaal 2 af op papier. Wat niet af is, is huiswerk.
- Klaar: in het scherm met je ontwerpidee het meetteken laten zien.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 1 | vastzetting | Code lezen op papier (herhaalt controle 1 en 2) | huiswerk | huiswerk | 2 |
| 2 | demo | Het bestand aanpassen (begeleid) | al gedaan | al gedaan | 0 |
| 3 | synthese | Schets met kaders en pijlen, daarna de schermenlijst: minstens drie schermen (havo), vier met mislukt (vwo) | in de les | in de les | 4 |
| 4 | synthese | Bouw die schermen in een eigen kopie van het bestand | in de les, minstens drie | in de les, minstens vier | 5 (havo), 4 (vwo) |
| 5 | vastzetting | Controleer met de twee vragen, noteer in de tabel | in de les | in de les | 2 (havo), 2 (vwo) |
| 6 | verdieping | Foutenjacht op papier | huiswerk | huiswerk | 8 |
| 7 | verdieping | Het script `padcheck.py` | extra | huiswerk | 12 |

Wie bij controle 3 of 4 fout had, werkt de eerste minuten met mij aan opdracht 3, de makkelijkste, en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 3 vraag ik "Wat is je volgende stap?", bij 4 en 5 "Hoe controleer je dat de namen gelijk zijn?".

Havo: 4 + 5 + 2 = 11. Vwo: 4 + 4 + 2 + 1 minuut overgang = 11. Huiswerk havo: opdracht 1, het bestand verder bouwen tot minstens vier schermen en opdracht 6, ongeveer 17 minuten. Huiswerk vwo: opdracht 1, het bestand tot minstens vijf schermen, opdracht 6 en 7, ongeveer 27 minuten. De leerlingen halen het niet allemaal in de les; dat is de bedoeling, UX2.4 begint met het bestand.

**Mijlpaal 2** is: een schermenlijst waarin elke knop naar een bestaand scherm leidt en elk scherm behalve `start` een knop heeft die ernaar wijst, en een bestand met minstens drie schermen (vwo vier, met mislukt). Zo staat het ook in UX2.4. Ik teken af op papier, niet in het bestand.

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten, plus slide 16, 1 minuut.** Briefje met naam, inleveren bij de deur:

1. Op je schets wijst een pijl van scherm `tijd` naar scherm `gegevens`, bij de knop Woensdag 16:00. Schrijf de rij van de schermenlijst en de `href`. (doel 1; antwoord: tijd, Woensdag 16:00, gegevens; `href="#gegevens"`)
2. Een knop wijst naar `bevestigd`, het scherm heet `klaar`. Wat gebeurt er? (doel 2; antwoord: niets; de namen zijn niet gelijk)
3. Wat is een onbereikbaar scherm? (doel 3; antwoord: een scherm waar geen enkele knop naar wijst)
4. Wat snap je nog niet?

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … %. Vraag 2: goed … %, fout … %. Vraag 3: goed … %, fout … %. Noemen meer dan een kwart bij vraag 2 iets anders dan "niets, de namen zijn niet gelijk", dan zet ik in UX2.4 bij de ophaalvraag (de doodlopende knop) slide 4 van deze les er nog eens bij. Slide 16 laat de route zien; UX2.4 en UX2.5 bestaan: zie hun lesplannen.

## Differentiatie havo/vwo

- **Havo:** een schermenlijst met minstens drie schermen (synthese, opdracht 3), in het bestand minstens drie (synthese, opdracht 4), en de twee controlevragen (vastzetting, opdracht 5). Het bestand tot vier schermen thuis.
- **Vwo:** minstens vier schermen met een scherm voor mislukt in de les, en thuis opdracht 7 (verdieping): het script lezen, voorspellen wat het meldt, en uitleggen wat het niet ziet (twee schermen die alleen naar elkaar wijzen).
- **Sneller klaar (beide):** de tekst van het ontwerpidee in het prototype laten zien: het scherm dat het dalpunt oplost kopiëren en voorzien van het meetteken (bijvoorbeeld het aantal tikken tot de bevestiging).
- **Meer steun nodig:** het bestand `klikbaar.html` met één stap tegelijk, en de kaartjesroute: één kaartje per scherm, de naam rechtsboven, pijlen met de naam erbij.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Schermenlijst | schermenlijst | De tabel met per knop het scherm, de knop en waar hij heen leidt | De lijst van Fietsklaar op slide 11 | De schets met kaders en pijlen |
| Doodlopende knop | doodlopende knop | Een knop die naar een naam wijst die geen scherm heeft | Bevestig leidt naar `bevestigd`, het scherm heet `klaar` | Een knop die naar een bestaand scherm leidt |
| Onbereikbaar scherm | onbereikbaar scherm | Een scherm waar geen enkele knop naar wijst (behalve `start`) | Het scherm `klaar` zonder pijl ernaartoe | Een scherm met een slechte uitkomst, zoals `mislukt`, waar wel een knop naar wijst |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De titel van het scherm is zijn naam | Antwoord D bij controle 1; de knop werkt niet na een nieuwe titel | Slide 7: de naam staat achter `id=` en de titel is een tekst | De naam is wat achter `id=` staat; de titel mag alles zijn | Hypothese |
| Hoofdletters en spaties maken niet uit | Controle 4: de oude titel of een leeg scherm; knop wijst naar `Klaar`, scherm heet `klaar` | Slide 9 klik 1: precies hetzelfde, zonder spatie | Eerst zelf naar de twee namen kijken; het script vindt het ook | Hypothese |
| Een scherm bestaat als het in het bestand staat | Antwoord B bij controle 3 | Slide 11 klik 2: de tweede vraag naast de eerste | Een scherm waar niets naartoe wijst, kan niemand bereiken | Hypothese |
| Een prototype moet alles kunnen | Een leerling bouwt een echt formulier | Opdracht 3: de schermenlijst bepaalt wat je bouwt | Alleen wat de tester moet doen; wat het idee uit UX2.2 laat zien | Hypothese |
| Als het in de browser werkt, klopt het ontwerp | "Het werkt dus het is af" bij de afsluiting | Het meetteken in opdracht 3: wat tel je in een test? | Werken is de eerste stap; UX2.4 test of de tester het snapt | Hypothese |
| Het script ziet alle fouten | Vwo-leerling vertrouwt padcheck blind (opdracht 7c) | Opdracht 7c vooraf voorspellen | Twee schermen die alleen naar elkaar wijzen zijn niet bereikbaar vanaf start, maar het script meldt niets | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- UX2.3` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Het bestand [klikbaar.html](klikbaar.html) (Fietsklaar, vier schermen; laat de leerlingen er een eigen kopie van maken) en het script [padcheck.py](padcheck.py) (Python 3, geen extra pakketten; leest zoals D1.18). Test vooraf op een school-computer of het bestand met Kladblok of TextEdit te openen en op te slaan is. `:has()` in de stijl werkt vanaf Chrome/Edge 105 en Safari 15.4 (2022) en Firefox 121 (december 2023) (bron: web-features explorer: :has() (ook caniuse.com/css-has), https://web-platform-dx.github.io/web-features-explorer/features/has, geraadpleegd 2026-12-08); in een oudere browser verschijnt het eerste scherm niet vanzelf (open dan `klikbaar.html#start`). Let op: dit is alleen in een recente Chromium getest; test het vooraf ook in de browsers van school.
- Eigen onderdelen: `Prototype.vue` (de schermen van Fietsklaar en de code erachter, vier fasen: pad, code, scherm, knop) en `Padcontrole.vue` (de schermenlijst met twee controles); beide hangen alleen aan het kliknummer. `Planning.vue` is dezelfde kopie als in de andere UX2-lessen. De schermenlijst en de twee controlevragen zijn een eigen vereenvoudiging van deze les; een klikbaar prototype met alleen links is een gangbare manier om een idee snel aantikbaar te maken. Een tweede les (UX2.4) gebruikt het bestand verder, dus `klikbaar.html` en `padcheck.py` hoeven niet naar `addon/`.
- Zonder computers: kaartjes (A6) en stiften.
- Wisbordjes en stiften voor de controlemomenten (doel 1 tot en met 3).
- Fietsklaar is verzonnen; er staan geen echte merken in.
