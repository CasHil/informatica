# Lesplan UX2.4: Practicum, bouwen en bijsturen

| | |
| --- | --- |
| **Code** | UX2.4 |
| **Domein** | UX User experience (keuzethema), subdomein UX2 Ontwerp |
| **Eindtermen** | P2 (gebruikersinteractie vormgeven, voor een eenvoudige toepassing implementeren en ontwerpbeslissingen verantwoorden), P1 (het verwachte effect van een ontwerpkeuze benoemen en met een test vergelijken). In curriculum.md heet het thema "P: User experience"; de lescodes beginnen met UX |
| **Niveau** | havo en vwo, met eigen basiseisen (havo: vijf schermen, één tester, één wijziging; vwo: zes schermen, twee testers, een afweging tussen twee problemen) |
| **Duur** | 50 minuten; practicumles, de voorlaatste van het thema |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | UX2.3 Van schets naar klikbaar prototype |
| **Volgende les** | UX2.5 Eindopdracht: een toepassing met verantwoording |
| **Voorkennis** | het klikbare bestand met schermen, namen en knoppen, de schermenlijst en de twee controlevragen (UX2.3); de reis met dalpunt, ontwerpidee, effect en meetteken (UX2.2); persona en scenario (UX2.1); denken, doen en voelen als effect (UX1.2) |

**Wat de vorige lessen opleveren.** UX2.3 is gegeven. Elk tweetal heeft een reis met dalpunt, oorzaak en ontwerpidee met effect en meetteken (UX2.2, mijlpaal 1; UX2.1 gaf de persona en het scenario). Uit UX2.3 heeft elk tweetal een schermenlijst (scherm, knop, leidt naar) die de twee controlevragen doorstond (mijlpaal 2) en een eigen kopie van `klikbaar.html` met minstens drie schermen (havo) of vier met een scherm voor mislukt (vwo). Thuis hadden ze een vierde of vijfde scherm en foutenjacht (opdracht 6) als huiswerk; de leerlingen halen dat niet allemaal, en UX2.3 zegt dat zo ook. Het script `padcheck.py` was alleen voor vwo thuis (opdracht 7); wie het niet draaide, doet het nu in blok A (Python 3, een minuut). Het bestand heet bij het Fietsklaar-voorbeeld `fietsklaar-v1.html`; de leerlingen met een eigen app hebben een eigen naam. Wie het bestand kwijt is, bewaart het op een stick, in een gedeelde map of in de cloud van school; wie niets heeft, begint met de schermenlijst en bouwt opnieuw uit `klikbaar.html`. UX2.3 beloofde dat ik hier met slide 4 van UX2.3 begin als meer dan een kwart van de briefjes bij vraag 2 (knop wijst naar `bevestigd`, scherm heet `klaar`) iets anders dan "niets, de namen zijn niet gelijk" noemde; dat doe ik dan in plaats van de ophaalvraag, en de ophaalvraag schuift mee.

Ik reken niet op thema O: testen met een taak zonder aanwijzing, hardop denken en zwijgen leg ik hier in drie zinnen uit (slide 6) en laat ik zien met een verzonnen test; heeft de klas O2.1 en O3.2 gehad, dan is dit herhaling. De leerlingen werken in tweetallen en testen elkaar in groepen van vier. Computers zijn nodig: elk tweetal een. Alle voorbeelden gaan over Fietsklaar, de verzonnen app van Noor uit UX2.2 en UX2.3.

**Dit is een practicumles, en de tijdsverdeling wijkt af van het lesmodel.** Er komt één nieuw idee bij (tikken tellen en per versie één wijziging met een verwachting), verdeeld over twee korte uitlegstappen. De uitleg en de ontdekking duren samen 15 minuten, de tweetallen werken 28 minuten aan hun bestand in drie blokken (bouwen 11, testen 9, bijsturen 8), en de controle van begrip zit in drie wisbordvragen en in het aftekenen. Er is geen apart zelfstandig werken zonder begeleiding: elk blok begint met een controlemoment. Van de didactiekronde vervallen hier twee punten: het voordoen van code regel voor regel en de volgorde traceren, uitleggen, schrijven (dit is geen programmeerles), en het overzicht van de unit (dit is niet de eerste les).

**Planning en aftekenen.** Vandaag teken ik drie mijlpalen af van de zes van de route UX2.2 tot en met UX2.5. De volledige route staat hieronder; het beoordelingsmodel (acht onderdelen met niveaus en weging) staat in het lesplan en de antwoorden van UX2.5.

| Les | Mijlpaal | Wat | Wie tekent af |
| --- | --- | --- | --- |
| UX2.2 | 1 | Reis met dalpunt, oorzaak, ontwerpidee | docent |
| UX2.3 | 2 | Schermenlijst klopt, bestand heeft minstens drie schermen | docent |
| UX2.4, 0:16 tot 0:27 | 3 | Versie 1 loopt van `start` tot de bevestiging; minstens vijf schermen (vwo zes); bewaard als v1 | docent |
| UX2.4, 0:28 tot 0:37 | 4 | Test gedaan: testnotitie ingevuld (taak zonder aanwijzing, tikken, waar zocht hij, wat zei hij, gevoel) | docent, met de naam van de tester |
| UX2.4, 0:37 tot 0:45 | 5 | Versie 2 bewaard met één wijziging; verwachting in een getal; wijziging en probleem in het logboek | docent |
| UX2.5 | 6 | Verantwoording en dossier ingeleverd | docent, met beoordeling |

Ik teken in de les ongeveer twaalf tweetallen af (een halve minuut per mijlpaal per tweetal). Wie niet aan de beurt kwam, laat het zien aan het begin van UX2.5 en schrijft intussen door.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een test **afnemen**: een tester een taak zonder aanwijzing laten doen (toepassen). Je laat het zien door de tikken, de plek waar hij zoekt, wat hij zegt en zijn gevoel te noteren;
2. uit de notitie het probleem met de meeste extra tikken **kiezen** en daar één wijziging bij bedenken (toepassen). Je laat het zien door het probleem te noemen en een verwachting in een getal op te schrijven die de test kan weerleggen;
3. **uitleggen** waarom je per versie maar één ding verandert (begrijpen). Je laat het zien door versie 1 te bewaren, in versie 2 precies één wijziging te maken en bij twee wijzigingen tegelijk te zeggen wat je dan niet weet.

Waarom dit ertoe doet: een prototype dat alleen de maker kan gebruiken, zegt niets. Met één tester, één taak en één wijziging per keer leer je wat een ontwerp doet, en kun je later zeggen waarom het werkt. Dat is eindterm P2 (ontwerpbeslissingen verantwoorden), met P1 (het effect dat je verwacht).

De doelen komen op slide 5, na de ontdekking. Dat is een bewuste keuze: de leerlingen voorspellen eerst zelf hoeveel tikken een nieuwe tester nodig heeft en zien dat dat meer is dan de maker, voordat ik zeg wat ze ermee gaan doen.

Vaste woorden in deze les: **tik** (een tik op het scherm; in een browser: een klik), **taak** (een opdracht uit het scenario zonder aanwijzing), **tester** (iemand die het prototype nog niet kent), **notulist**, **testnotitie**, **extra tik** (een tik die niet nodig was), **meetteken** (uit UX2.2: wat je telt of ziet), **wijziging**, **verwachting** (een getal vooraf), **versie 1 en versie 2**, **mijlpaal**. Niet in deze les: statistiek, twee testers die je uitslag vergelijkt (dat doet vwo thuis), A/B-test op echte gebruikers, de verantwoording schrijven (UX2.5).

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over de doodlopende knop, tekent mijlpaal 2 af | Schrijft een letter, houdt het bordje omhoog |
| 0:03 | Ontdekken: hoeveel tikken | 3 | Laat voorspellen, dan de verzonnen test per klik | Schrijft een getal, kijkt |
| 0:06 | Ontdekken: de naam | 4 | Geeft de extra tik een naam | Luistert |
| 0:07 | Leerdoelen | 5 | Benoemt de drie doelen en het waarom | Luistert |
| 0:08 | Uitleg stap 1 en voordoen | 6 | Hoe je een test noteert, hardop denkend | Voorspelt, kijkt |
| 0:11 | Controle van begrip 1 | 7 | Wisbordvraag: de tester vraagt hulp | Schrijft, houdt het bordje omhoog |
| 0:12 | Uitleg stap 2 en voordoen | 8 | Eén wijziging met een verwachting in een getal | Voorspelt, kijkt |
| 0:14 | Controle van begrip 2 | 9 | Wisbordvraag: twee wijzigingen tegelijk | Schrijft, houdt het bordje omhoog |
| 0:15 | Planning | 10 | Loopt de mijlpalen 3 tot en met 5 af | Luistert |
| 0:16 | Practicum A: bouwen (mijlpaal 3) | 11 | Loopt rond, tekent af | Maakt versie 1 af, bewaart als v1 |
| 0:27 | Controle van begrip 3 | 12 | Wisbordvraag: welke taak | Schrijft, houdt het bordje omhoog |
| 0:28 | Practicum B: testen (mijlpaal 4) | 13 | Loopt rond, zwijgt, tekent af | Test het andere tweetal, noteert |
| 0:37 | Practicum C: bijsturen (mijlpaal 5) | 14 | Loopt rond, tekent af | Kiest een probleem, maakt versie 2 |
| 0:45 | Afsluiting | 15, 16 | Exit-ticket, vooruitblik op de eindopdracht | Vult briefje in |

Samen: 3 + 3 + 1 + 1 + 3 + 1 + 2 + 1 + 1 + 11 + 1 + 9 + 8 + 5 = 50 minuten (voorkennis 3, ontdekken 4, doelen 1, uitleg met controle 4 + 3, planning 1, bouwen 11, controle 1, testen 9, bijsturen 8, afsluiting 5 met de vooruitblik).

Loopt de les uit: slide 4 en slide 10 vervallen (de naam kan bij slide 3 en de planning staat op het werkblad), en het bouwen wordt 9 minuten (wie niet af is, test met de route van de taak; de rest is huiswerk). De testrondes kort ik niet in (liever één schermpje minder dan een test in de haast). Sla controle 1, 2 en 3 en het exit-ticket niet over: controle 1 en 3 toetsen doel 1, controle 2 doel 3 en het exit-ticket doel 1, 2 en 3.

Het langste stuk uitleg achter elkaar is het voordoen op slide 6: 3 minuten, waarna controle 1 volgt. Het ontdekken op slide 3 telt niet mee, want de klas voorspelt en schrijft zelf.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit UX2.3: een knop wijst naar iets wat niet bestaat. Hoe heet dat? Iedereen schrijft een letter op het wisbordje en houdt het bordje op mijn teken tegelijk omhoog. Terwijl ze schrijven, loop ik langs en teken ik mijlpaal 2 af bij wie die nog niet had.

- Goed antwoord: C (een doodlopende knop).
- Wie A kiest, haalt de twee fouten door elkaar: onbereikbaar is een scherm zonder knop die ernaar wijst.
- Wie B kiest, denkt aan het scherm mislukt uit UX2.3 (een toestand van de app); dat is inhoud, geen fout in het pad.
- Wie D kiest, kijkt naar iets uit UX2.1 en heeft de woorden uit de vorige les niet onthouden.
- Vervolgvraag, mondeling: "Wat was jullie meetteken in UX2.2?" Dat gebruiken ze vandaag in de test.
- Ophaalvraag uit een eerdere les, mondeling (UX1.2): "Een melding laat je je schuldig voelen. Is dat een effect op denken, doen of voelen?" Voelen (affectief). Wie dat niet weet, kent de drie soorten effect nog niet goed genoeg; dan herhaal ik ze kort voordat het gevoelscijfer in de testnotitie aan bod komt (slide 6, klik 4). Ik wacht minstens drie seconden en kies de leerling met een naamstokje.
- Brug: "Een prototype dat klopt, is nog niet een prototype dat werkt voor een ander. Dat testen we vandaag."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | Een nieuwe tester heeft meer tikken nodig dan de maker, en elke extra tik wijst naar een probleem (zelf ontdekt) | Nog geen notitie, geen versies |
| 1 | 6 | Je test met één taak zonder aanwijzing, je zwijgt, en je noteert tikken, plek, uitspraak en gevoel | Statistiek, meerdere testers |
| 2 | 8 | Per versie één wijziging, met een verwachting in een getal vooraf | Een volledige lijst met ernst en score |

**Ontdekken (slide 3 en 4, 4 minuten: 3 + 1).**

1. Hoeveel tikken (slide 3, 3 minuten). Ik leg uit: dit is het prototype van Noor uit UX2.3, ik als maker doe de taak in 3 tikken (Afspraak maken, Woensdag 16:00, Bevestig). Voorspelling vooraf op het wisbordje: hoeveel tikken heeft een tester nodig die het nooit zag? Ik tel de verdeling op het bord. Daarna drie klikken: per klik twee tikken erbij, geel is een extra tik. Aan het eind: 6 tikken, 3 nodig, de extra tikken zitten bij `tijd` en `gegevens`.
2. De naam (slide 4, 1 minuut). "Elke extra tik wijst naar een probleem."

Waarop de klas let: de gele cirkels. Een leerling verklaart waarom het er zes zijn en geen drie.

Vragen die helpen zonder te verklappen: "Waarom 6 en niet 3?", "Waar zitten de gele cirkels?", "Wat zei de tester volgens jou op dat moment?" De test op de slide is verzonnen.

**Verbinding:** op slide 6 (klik 1 en 4) koppel ik de tikken en het gevoelscijfer aan het meetteken en het dalpunt uit de reis van UX2.2 (van de vorige les naar deze les). Op slide 3 zet ik de maker tegenover de nieuwe tester.

## Voordoen (hardop denken)

**Slide 6, 3 minuten, de testnotitie.** Eerst voorspellen: "Wat zou jij opschrijven?" Vier klikken; klik 0 toont de eerste regel, dus vijf regels.

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Taak: maak een afspraak voor woensdag. Niet: tik op Afspraak maken. Dan zeg ik het antwoord al." |
| 1 | "Ik tel de tikken en weet hoeveel er nodig waren. Zes, drie nodig. Het verschil is mijn meetteken." |
| 2 | "Waar zocht hij? Ik schrijf op wat ik zie: hij tikte op Andere tijd kiezen. Geen oordeel als dom." |
| 3 | "Wat zei hij? Ik laat hem hardop denken. Als hij vraagt wat hij moet doen, antwoord ik niet; ik schrijf op wat hij vroeg." |
| 4 | "Achteraf vraag ik: hoe voelde dit, van 1 tot 5? Dat vergelijk ik met het cijfer uit de reis. Dat zegt of het dalpunt is opgelost." |

Ik zeg erbij: één tester is geen bewijs, het is een eerste signaal. Waarop de klas let: wat ik wel en niet opschrijf. Een leerling verklaart waarom ik de tester niet zeg waar hij moet tikken.

**Slide 8, 2 minuten, één wijziging.** Eerst voorspellen: "Wat verandert er als ik hier een link van maak?" Drie klikken.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Het grootste probleem zit bij Andere tijd kiezen. Mijn ene wijziging: een klein tekstlinkje in plaats van een knop. Ik bewaar eerst versie 1 en verander alleen de kopie." |
| 2 | "Mijn verwachting: 3 tikken. Ik schrijf het op voor de test. Anders kan ik achteraf altijd zeggen dat ik het wist." |
| 3 | "De uitslag: 4 tikken. Mijn verwachting klopte niet: de tik op de titel is gebleven. Dat is geen mislukking: het eerste probleem is weg en ik heb een nieuw gevonden." |

Waarop de klas let bij slide 8: het aantal tikken in versie 2. Een leerling verklaart waarom het er vier zijn en niet drie.

## Begeleide inoefening en controle van begrip

Dit is een practicumles: het voordoen en drie wisbordvragen vervullen de rol van de begeleide inoefening, en het aftekenen is de controle tijdens het werk. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgt de actie uit de laatste kolom, met een extra voorbeeld van hetzelfde soort.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | De tester vraagt: waar moet ik tikken? Wat doe je? | B (zwijgen en opschrijven waar hij zoekt) | 1 | Slide 6 klik 3 herhalen: de vraag is een waarneming |
| 2 | 9 | Je verandert twee dingen en versie 2 heeft 4 tikken (versie 1: 6). Wat weet je? | D (je weet niet welke wijziging hielp) | 3 | Slide 8 klik 1 en 2 herhalen: één wijziging, één verschil |
| 3 | 12 | Welke taak geef je de tester? | C (Maak een afspraak voor woensdag) | 1 | De taak van elk tweetal klassikaal herschrijven |

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A of C (zeggen waar het staat, de knop aanwijzen): helpen. Dan merk je nooit dat de knop niet te vinden is. Antwoord D (de taak uitleggen): als de taak onduidelijk is, is dat een probleem van de taak, en dat noteer je.
- Moment 2, antwoord A (beide hielpen): neemt aan dat beide wijzigingen werken; een van de twee kan ook niets doen of schaden. Antwoord B (de test was fout): legt de schuld buiten het ontwerp. Antwoord C (versie 1 was beter): draait het getal om; 4 is minder dan 6.
- Moment 3, antwoord A (zoek de knop Bevestig): noemt de knop al. Antwoord B (test of de app mooi is): vraagt een mening. Antwoord D (tik op Afspraak maken, dan op Woensdag): geeft de weg.

## Zelfstandig werken

**Slide 11, 13 en 14, 28 minuten, in drie blokken.** Begin pas met blok A na controle 2. Heeft minder dan 80% het goed, dan eerst slide 8 met een eigen voorbeeld op het bord. Computers aan; reken op 2 minuten opstarten in blok A. Wat niet af is, is huiswerk.

De instructie telt mee in blok A en staat op slide 11. Ze zegt de zes punten:

- Wat: blok A versie 1 afmaken en bewaren als v1 (havo minstens vijf schermen, vwo zes), blok B testen, blok C bijsturen; de route per blok staat in de tabel.
- Hoe: in je tweetal, in je eigen bestand. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: 11, 9 en 8 minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik teken mijlpaal 3, 4 en 5 af; wat niet af is, is huiswerk.
- Klaar: kijk of je meetteken uit UX2.2 telbaar is in het prototype; daarna opdracht 7 voor wie versie 2 al heeft.

| Blok | Soort | Tijd | Wat | Havo | Vwo |
| --- | --- | --- | --- | --- | --- |
| A Bouwen | synthese | 11 min | Versie 1 afmaken, schermenlijst controleren, bewaren als v1, taakkaart schrijven (werkblad opdracht 1 en het begin van opdracht 2) | minstens 5 schermen, 1 mislukt-scherm | minstens 6 schermen (met mislukt), `padcheck.py` gedraaid |
| B Testen | verdieping | 9 min | Twee tests van 4 minuten, 1 minuut wisselen (opdracht 2) | 1 tester, 1 testnotitie | 1 tester in de les, een tweede thuis |
| C Bijsturen | synthese | 8 min | Probleem kiezen, kopie v2, één wijziging, verwachting (opdracht 3 en 4) | probleem met de meeste extra tikken, 6 minuten wijziging en verwachting | probleem kiezen met een afweging tegen het tweede probleem (3 minuten), dan wijziging en verwachting (5 minuten) |

Opdracht 6 (vwo, huiswerk) en 7 (extra) zijn verdieping. Wie bij controle 2 of 3 onder de balk zat, werkt in blok A eerst met mij aan de makkelijkste opdracht: de taakkaart en het bewaren als v1 (opdracht 1). Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: in blok A vraag ik "Hoe controleer je dat elke knop ergens heen leidt?", in blok C "Wat is je volgende stap?".

Havo: blok A 11, blok B 9, blok C 2 + 6 = 8. Vwo: A 11, B 9, C 3 + 5 = 8. Huiswerk havo: versie 2 afmaken en het logboek invullen, ongeveer 10 minuten; wie wil, doet een korte hertest met iemand thuis. Huiswerk vwo: de tweede tester (ongeveer 10 minuten), het vergelijken van de twee notities (opdracht 6, ongeveer 8 minuten) en het logboek, samen ongeveer 20 minuten.

De taakkaart (één zin uit het scenario, zonder aanwijzing) schrijven ze in de laatste twee minuten van blok A; controle 3 toetst hem daarna, en wie een andere letter dan C koos, herschrijft hem in de minuut van de overgang. Over hulp (ook AI-hulp) zeg ik bij blok C één zin: wat de leerling bij opdracht 5 (logboek) invult, geldt ook in UX2.5; mijn keuze staat in de antwoorden van UX2.5. Ik loop in blok A eerst langs de tweetallen die in UX2.3 niet af waren. Mijlpaal 3 teken ik af door ze de hele taak voor mij te laten tikken. In blok B zwijg ik zelf ook: wie de tester helpt, hoor ik. Mijlpaal 4 teken ik af op de notitie, met de naam van de tester. In blok C teken ik mijlpaal 5 af zodra versie 2, de wijziging en de verwachting op papier staan.

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten, plus slide 16, 1 minuut.** Briefje met naam, inleveren bij de deur:

1. Waarom zwijg je als de tester vastloopt? (doel 1; antwoord: dan zie je waar hij zoekt; helpen verbergt het probleem)
2. Een test: 7 tikken, 3 nodig. Wat is je meetteken? (doel 1; antwoord: 4 extra tikken, of 7 tegenover 3)
3. Scherm A kostte 1 extra tik, scherm B 3. Welk probleem pak je eerst? (doel 2; antwoord: B, de meeste extra tikken; vwo zet er het gevoelscijfer bij)
4. Wat verander je in versie 2, en wat schrijf je vooraf op? (doel 2 en 3; antwoord: één wijziging, en een verwachting in een getal, bijvoorbeeld "4 tikken of minder")
5. Wat snap je nog niet? (op de achterkant, staat niet op de slide)

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout (helpen of de taak uitleggen) … %. Vraag 2: goed (4 extra tikken) … %, fout (7) … %. Vraag 3: goed (B) … %, fout (A) … %. Vraag 4: goed (één wijziging en een getal) … %, fout (geen getal of twee wijzigingen) … %. Noemen meer dan een kwart geen getal bij vraag 4, dan begin ik UX2.5 met slide 8 van deze les (dat staat daar ook in het lesplan). Slide 16 laat de route zien: UX2.5 is de eindopdracht met mijlpaal 6 en het cijfer; die les bouw ik ook, dus de belofte klopt.

## Differentiatie havo/vwo

- **Havo:** minstens vijf schermen met een scherm voor mislukt, één tester, één wijziging bij het probleem met de meeste extra tikken, en een verwachting in een getal. Het logboek en versie 2 afmaken thuis.
- **Vwo:** minstens zes schermen, `padcheck.py` gedraaid, één tester in de les en een tweede thuis, en bij het kiezen van het probleem een afweging tegen het tweede probleem (extra tikken én het gevoelscijfer uit de reis). Thuis vergelijken ze de twee notities: wat is gelijk, wat verschilt, en wat zegt dat over één tester.
- **Sneller klaar (beide):** een korte hertest van versie 2 met een nieuwe tester, en het getal vergelijken met de verwachting. Dat is het materiaal voor de verantwoording van UX2.5.
- **Meer steun nodig:** de taakkaart met het scenario van de persona, de testnotitie met de invulvelden, en bij het kiezen van het probleem de vraag: "Waar zitten de gele cirkels?"

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Extra tik | extra tik | Een tik die de tester niet nodig had voor de taak | Tik 2 op de titel Kies een tijd | Een tik op Afspraak maken |
| Wijziging | wijziging | Eén verandering in versie 2 ten opzichte van versie 1 | Andere tijd kiezen wordt een tekstlinkje | Een link én een nieuwe kleur tegelijk |
| Verwachting | verwachting | Een getal dat je opschrijft vóór de test en dat de test kan weerleggen | "4 tikken of minder" | "Het wordt beter" |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De tester moet het prototype snappen | Antwoord A of C bij controle 1; de notulist legt uit | Eerst voorspellen wat de tester doet (slide 6) | Slide 6: zwijgen en opschrijven; een tester die vastloopt is data | Hypothese |
| Eigen tikken zijn de maat | Het tweetal test zichzelf | Slide 3: eerst laten voorspellen voor een tester die het nooit zag | Slide 3: de maker kent de weg; een nieuwe tester niet | Hypothese |
| Een verwachting is een mening | "Het wordt beter" | Op het werkblad staat een voorbeeld met een getal | Slide 8 klik 2: een getal vooraf; dan kan de test je tegenspreken | Hypothese |
| Twee wijzigingen zijn efficiënter | Antwoord A of C bij controle 2 | Slide 8: eerst laten voorspellen wat er verandert | Slide 8: één wijziging, één verschil; dan weet je welke hielp | Hypothese |
| Een verwachting die niet klopte is een mislukking | Leerling verzwijgt of verandert hem achteraf | Op slide 8 klik 3 laat ik zelf een verwachting zien die niet klopte | Slide 8 klik 3: de uitslag liet zien dat een ander probleem bleef | Hypothese |
| Eén tester bewijst dat het ontwerp goed is | "Het werkt, de tester kon het" | Ik zeg vooraf: dit is een eerste signaal | Slide 6: één tester is een eerste signaal, geen bewijs | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- UX2.4` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling (taakkaart, testnotitie, kiezen van het probleem, versie 2, logboek), en de [antwoorden](antwoorden.md) met een uitgewerkt voorbeeld en de checklists voor mijlpaal 3, 4 en 5.
- Computers (één per tweetal), de bestanden uit UX2.3 (`klikbaar.html`; `padcheck.py` controleert versie 1 in blok A, dat is mijlpaal 3) en een manier om het bestand te bewaren: stick, gedeelde map of cloud van school. Wisbordjes, briefjes voor het exit-ticket.
- Eigen onderdelen: `Tikpad.vue` (de test van Fietsklaar in drie fasen: sporen, notitie, versies; hangt alleen aan het kliknummer; dient doel 1 en 3) en `Planning.vue` (de route UX2.2 tot en met UX2.5; kopie van `addon/components/Route.vue` met andere teksten; dient doel 3, de route van versie 1 naar versie 2). Beide kunnen naar `addon/components/` als thema UX ze breder gebruikt.
- De test op slide 3 en slide 8 is verzonnen om het idee te laten zien, geen onderzoek. Fietsklaar is verzonnen; er staan geen echte merken in. De uitgewerkte voorbeelden in de antwoorden zijn verzonnen.
- Het testen met een taak zonder aanwijzing, hardop denken en zwijgen is een gangbare werkwijze in gebruiksvriendelijkheidsonderzoek. Ik noem hier geen vaste bron; als je er een wilt, past "Rocket Surgery Made Easy" van Steve Krug (2010) bij deze les (bron: Steve Krug, Rocket Surgery Made Easy: The Do-It-Yourself Guide to Finding and Fixing Usability Problems (New Riders, 2010), https://search.worldcat.org/title/Rocket-surgery-made-easy-:-the-do-it-yourself-guide-to-finding-and-fixing-usability-problems/oclc/499491845, geraadpleegd 2026-12-08).
