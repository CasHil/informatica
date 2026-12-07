# Lesplan E2.1: Wat kan er misgaan? Bedreigingen

| | |
| --- | --- |
| **Code** | E2.1 |
| **Domein** | E Architectuur, subdomein E2 Security |
| **Eindtermen** | E2 (enkele bedreigingen en veelgebruikte technische maatregelen benoemen en relateren aan architectuurelementen: hier de bedreigingen en de laag waar ze aanvallen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | E1.9 Een app ontleden in lagen |
| **Volgende les** | E2.2 Versleuteling |
| **Voorkennis** | de drie lagen fysiek, logisch en toepassing, en dat elk digitaal artefact uit zulke lagen bestaat (E1.1); dat een bericht als pakketjes over meerdere computers reist (E1.6); client en server (E1.8) |

**De lagen zoals E1.1 en E1.9 ze gebruiken.** De *fysieke laag* is alles wat je kunt aanraken (apparaat, schijf, kabel, stroom, koeling, wifi-chip). De *logische laag* is de software die de onderdelen aanstuurt: het besturingssysteem, en het verzorgen van adressen en pakketjes. De *toepassingslaag* is het programma of de app waar de gebruiker mee werkt, met zijn eigen gegevens (E1.9 rekent ook de database van een dienst hiertoe). Regel voor deze les en voor E2.2 en E2.3: de laag van een bedreiging is **de laag waar de zwakke plek zit**, niet waar je de schade ziet. Bij open wifi gaat het signaal door de lucht (fysiek), maar de zwakke plek is dat de pakketjes leesbaar zijn; pakketjes horen bij de logische laag (E1.9, slide 9). Een schadelijk programma rekenen we tot de logische laag, omdat het misbruik maakt van wat het besturingssysteem toestaat; noemt een leerling het toepassingslaag en legt hij dat goed uit, dan is dat verdedigbaar.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. bij een geval zeggen welke eigenschap in gevaar is: vertrouwelijkheid, integriteit of beschikbaarheid;
2. bij een bedreiging zeggen in welke laag de zwakke plek zit (fysiek, logisch of toepassing) en waarom;
3. een nieuw geval in één zin indelen (eigenschap, laag en waarom) en zien dat één bedreiging meer dan één eigenschap kan raken.

Waarom dit ertoe doet: je kunt niets beveiligen als je niet weet wat er mis kan gaan en waar. Elke maatregel in E2.2 en E2.3 is het antwoord op een bedreiging uit deze les.

De doelen staan op slide 5, na het sorteren. Dat is bewust: de klas ontdekt de drie eigenschappen eerst zelf, daarna krijgen ze een naam en een doel.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over de lagen (controle 1) | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4 | Zes gevallen, daarna de kaartjes op het scherm | Maakt in tweetallen groepen met een eigen naam |
| 0:11 | Leerdoelen | 5 | Noemt de drie doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1 | 6, 7 | De drie eigenschappen, wisbordvraag (controle 2) | Schrijft, steekt op |
| 0:15 | Uitleg stap 2 en voordoen | 8 | Zet de zes kaartjes op de lagen, denkt hardop | Plaatst eerst zelf, bedenkt een geval voor een leeg vakje |
| 0:21 | Controle van begrip | 9 | Wisbordvraag laag en eigenschap (controle 3) | Schrijft, steekt op |
| 0:23 | Uitleg stap 3 en 4 | 10, 11 | Vier namen voor bedreigingen; malware raakt meer dan één eigenschap (controle 4) | Schrijft, steekt op |
| 0:25 | Begeleide inoefening | 12 | Ik doe, wij doen, jij doet (controle 5) | Werkblad opdracht 1 |
| 0:31 | Zelfstandig werken | 13 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:44 | Afsluiting | 14, 15 | Exit-ticket, vooruitblik | Vult briefje in |

Tijdsom: 3 + 8 + 1 + 3 + 6 + 2 + 2 + 6 + 13 + 5 + 1 = 50 minuten (de minuten staan in de sprekersnotities per slide).

**Loopt de les uit:** sla slide 10 over (de vier namen staan ook in het blokje "Wat je nu weet" op het werkblad) en kort het zelfstandig werken in tot opdracht 2. Het exit-ticket gaat nooit weg.

## Voorkennis activeren

**Slide 2, 3 minuten (controle 1).** Een telefoon valt en het scherm is stuk. Welke laag? Iedereen schrijft een letter en steekt op mijn teken tegelijk op.

- Goed antwoord: A, de fysieke laag.
- Wie B of C kiest, denkt aan wat de telefoon draait in plaats van aan de hardware zelf. Laat de klas telefoononderdelen in de drie lagen zetten op het bord.
- Mondelinge vervolgvragen: "En een app die vastloopt?" (toepassingslaag.) "En het besturingssysteem dat een pakketje doorgeeft?" (logische laag, zie de regel onder de tabel bovenaan.)

Daarna de overgang: "Straks gaat er in zes situaties iets mis. Bij elke situatie wil ik straks weten in welke laag het zit."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen doet de leerling iets.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | Zes gevallen vallen in drie soorten schade (zelf ontdekt) | Nog geen namen, geen lagen |
| 1 | 6, 7 | Die drie soorten heten vertrouwelijkheid, integriteit en beschikbaarheid | Nog niet hoe je ze beschermt |
| 2 | 8, 9 | Bij elk geval hoort een laag: waar zit de zwakke plek | Nog geen maatregelen |
| 3 | 10 | Bedreigingen hebben namen (diefstal of verlies, afluisteren, overbelasting, misbruik van een fout) | Malware, techniek van aanvallen |
| 4 | 11 | Eén bedreiging (malware) kan meer dan één eigenschap raken | Hoe malware binnenkomt |

**Ontdekken (slide 3 en 4, 8 minuten).**

1. Slide 3: de zes gevallen staan op het werkblad (opdracht 0). Ik lees ze voor: een vinder leest een verloren usb-stick, een vreemde ziet op open wifi de sites van Noor, een 4 wordt een 8 in het cijferprogramma, een trui kost 1 euro in plaats van 49, een lekkage legt de server stil, een ticketsite valt om.
2. In tweetallen, 4 minuten: "Welke gevallen horen bij elkaar? Geef elke groep een naam." Ik loop rond en schrijf de woorden op die ik hoor ("lezen", "veranderd", "kapot") op het bord.
3. Slide 4, stadium 0: de zes kaartjes door elkaar. Twee of drie tweetallen noemen hun groepen met hun eigen woorden.
4. Klik 1: de kaartjes schuiven in drie groepen van twee. Klik 2: de namen verschijnen. Ik vraag eerst wat de klas zelf zou zeggen, en koppel de vakterm aan het woord op het bord.

Ik zeg tot klik 2 niets over de drie eigenschappen. Vragen die helpen: "Wat hebben deze twee gemeen?", "Wat is er in dit geval beschadigd?", "Is er iets veranderd, of kan niemand erbij, of ziet iemand het die het niet mag?"

## Voordoen (hardop denken)

**Slide 8, 6 minuten.** Dezelfde zes kaartjes, nu op drie lagen. Eerst laat ik de klas denken ("Zet de zes kaartjes op de drie lagen", een minuut), dan klik ik en denk ik hardop. Ik stel steeds dezelfde twee vragen: "Waar zit de zwakke plek? Welke eigenschap raakt het?"

| Kaartje | Wat ik zeg |
| --- | --- |
| Usb-stick | "Waar zit de zwakke plek? In het ding zelf: je kunt hem oppakken. Dat is de fysieke laag. Welke eigenschap? Een vinder ziet wat hij niet mag zien: vertrouwelijkheid." |
| Open wifi | "Het signaal gaat door de lucht, maar dat is niet de zwakke plek. De zwakke plek is dat het pakketje leesbaar is voor wie meeluistert. Pakketjes horen bij de logische laag. Eigenschap: vertrouwelijkheid." |
| 4 wordt 8 | "De zwakke plek zit in het programma dat het cijfer opslaat: de toepassingslaag. Er is iets veranderd: integriteit." |
| Trui van 1 euro | "Weer het programma van de winkel: toepassingslaag, integriteit. Twee kaartjes in één vak: dat mag." |
| Lekkage | "Water in de serverruimte is hardware: fysieke laag. Niemand komt erbij: beschikbaarheid." |
| Ticketsite | "Te veel mensen tegelijk. De pakketjes en de server komen er niet doorheen: logische laag. Niemand komt erbij: beschikbaarheid." |

Klik 2 laat vier lege vakjes zien. Ik vraag: "Bestaat dit ook? Bedenk een geval." Een minuut in tweetallen. Klik 3 toont mijn voorbeelden; elk vakje blijkt te kunnen. Voorbeelden van de klas die ook goed zijn, schrijf ik erbij.

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | Scherm stuk: welke laag? | A (fysiek) | voorkennis | De lagen op het bord, met onderdelen van een telefoon |
| 2 | 7 | Leerling kopieert stiekem het toetsbestand: welke eigenschap? | B (vertrouwelijkheid) | 1 | Twee kaartjes van slide 4 hardop als vraag |
| 3 | 9 | Kat trekt de stekker uit de server: wat en waar? | C (fysiek, beschikbaarheid) | 2 | Slide 8 terug, klik 1: "Wat zou je aanraken om het te herstellen?" |
| 4 | 11 | Virus kopieert, wijzigt en sluit buiten: wat is geraakt? | D (alle drie) | 3 | Per werkwoord de eigenschap laten noemen |
| 5 | 12 | Derde geval van opdracht 1 op het wisbordje: eigenschap en laag | beschikbaarheid, logische laag | 1, 2, 3 | Opdracht 1 herhalen met geval G van opdracht 2 |

Wat de foute antwoorden betekenen:

- Moment 2, antwoord A: "gestolen" voelt als "kwijt". Een kopie laat het origineel staan. Vraag: "Kan de docent het bestand nog openen?"
- Moment 2, antwoord D: de leerling kijkt niet per eigenschap. Vraag per eigenschap: "Is er iets veranderd? Kan hij er nog bij?"
- Moment 3, antwoord B: de laag klopt niet. De pakketjes zijn niet het probleem, de server krijgt geen stroom.
- Moment 3, antwoord A: de eigenschap klopt niet. Vraag: "Ziet iemand iets wat hij niet mag zien?"
- Moment 3, antwoord D: de app is in orde, hij heeft alleen geen stroom.
- Moment 4, antwoord A, B of C: de leerling leest één werkwoord. Elk werkwoord (kopieert, wijzigt, sluit buiten) raakt een andere eigenschap.
- Moment 5, "fysieke laag" bij het versleutelende programma: de computers zelf zijn heel; het programma op het besturingssysteem is het probleem.
- Moment 5, "vertrouwelijkheid": lezen de daders mee? Nee, ze sluiten buiten.

**Begeleide inoefening (slide 12, 6 minuten), werkblad opdracht 1.**

- Ik doe: "Bij een stroomstoring ligt het schoolnetwerk een uur plat." Ik schrijf op het bord en zeg hardop: "Wat is er mis? Niemand kan erbij: beschikbaarheid. Waar zit de zwakke plek? Stroom is hardware: fysieke laag."
- Wij doen: "Een hacker verandert de openingstijden op de site van een sportschool." De klas zegt voor, ik schrijf. Antwoord: integriteit, toepassingslaag.
- Jij doet (controle 5): "Een schadelijk programma versleutelt alle bestanden van de bibliotheek." Wisbordje, twee woorden, tegelijk omhoog.

## Zelfstandig werken

**Slide 13, 13 minuten.** Alleen starten als controle 5 goed ging. Anders eerst opdracht 1 herhalen met geval G (opdracht 2) en het zelfstandig werken inkorten tot opdracht 2. Er is geen computer nodig.

| Opdracht | Inhoud | Havo | Vwo | Tijd |
| --- | --- | --- | --- | --- |
| 2 | Zes nieuwe gevallen: eigenschap en laag | in de les | in de les | 6 minuten |
| 3 | Een eigen geval bedenken en ruilen | in de les | overslaan | 6 minuten |
| 4 | Een kaartverkoop-site doorlichten, één bedreiging per laag (a en b; c is huiswerk) | extra | in de les | 6 minuten |
| 5 | Wat zou je eraan doen? Eigen ideeën bij zes bedreigingen | huiswerk | huiswerk | 10 minuten |

Opstarten (papier en pen klaar, opdracht opzoeken) kost 1 minuut. Havo: 1 + 6 + 6 = 13. Vwo: 1 + 6 + 6 = 13 (opdracht 4a en 4b in de les; 4c, de vraag over de spanning tussen eigenschappen, is huiswerk van ongeveer 4 minuten). Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden.

**Huiswerk:** opdracht 5, ongeveer 10 minuten voor beide routes (vwo: plus 4 minuten voor 4c). Zij schrijven bij elke bedreiging een idee op wat je ertegen kunt doen; in E2.3 vergelijken ze die ideeën met de vakwoorden (E2.3, begeleide inoefening en opdracht 4).

## Afsluiting (exit-ticket)

**Slide 14, 5 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Een leerling leest alle e-mailadressen in het beheerdersscherm. Welke eigenschap? (doel 1; antwoord: vertrouwelijkheid)
2. Een server staat in de kelder. Bij hoogwater is hij weg. Zeg in één zin: welke laag, welke eigenschap, waarom? (doel 2 en 3; antwoord: fysieke laag, want de server is hardware; beschikbaarheid, want niemand komt er meer bij)
3. Wat snap je nog niet helemaal?

Na de les sorteer ik de briefjes op vraag 2. Bij veel fouten in de laag begin ik E2.2 met een minuut lagen ophalen. Slide 15 is de vooruitblik: op open wifi kan een vreemde meekijken. Jij hebt geen invloed op de wifi, wel op wat er in het pakketje zit.

## Differentiatie havo/vwo

- **Havo:** gevallen herkennen, eigenschap en laag benoemen, en een eigen geval maken (opdracht 3). Een leeg vakje in het schema vullen is genoeg.
- **Vwo:** een heel systeem doorlichten (opdracht 4): per laag een bedreiging bedenken en zeggen welke het ergste is en waarom. De laatste vraag van opdracht 4 (4c, huiswerk) gaat over de spanning tussen eigenschappen: een strenger slot maakt het systeem minder beschikbaar.
- **Sneller klaar (beide):** opdracht 5 alvast beginnen, of een geval uit het nieuws dat de klas kent zoeken en indelen (zonder namen van personen).
- **Meer steun nodig:** opdracht 1 nog een keer, met de drie vragen van de tabel als hulp ("Wat is er mis? Waar zit de zwakke plek? Welke eigenschap?").

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| Beveiliging gaat alleen over geheimhouden | Bij elk geval zegt de leerling "vertrouwelijkheid" | Slide 4: de kaartjes van integriteit en beschikbaarheid, "wat is hier niet geheim, maar toch mis?" |
| Een kopie stelen is hetzelfde als iets kwijtraken | Controle 2, antwoord A | "Kan de docent het bestand nog openen?" |
| Elke bedreiging past in precies één eigenschap | Antwoord A, B of C bij controle 4 | Per werkwoord de eigenschap laten noemen |
| De laag is waar je de schade ziet, niet waar de zwakke plek zit | Een leerling noemt bij ticketsite "toepassingslaag" omdat de site niet laadt | Vraag: "Wat is er stuk of overbelast, het programma of de verbinding?" |
| Alles wat digitaal is, zit in de toepassingslaag | Alle kaartjes in de bovenste rij | De lagen met telefoononderdelen (controle 1) |
| Aanvallers zijn altijd mensen met genie | Zegt "dat kan alleen een hacker" bij overbelasting | Een druk kaartverkoopmoment kan zonder aanvaller hetzelfde doen: bedreiging is niet altijd opzet |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- E2.1` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Geen computer nodig.
- Slide 4 en 8 zijn kliksgestuurd (`Gevallen.vue`) en dus terug te klikken; bedien ze in het venster dat de klas ziet, niet in de presentatorweergave.
- Alle gevallen zijn verzonnen; namen zijn neutrale voornamen. Er zijn geen echte bedrijven, personen of gegevens gebruikt.
- Begrippen: "BIV" (beschikbaarheid, integriteit, vertrouwelijkheid) is de Nederlandse volgorde; in het Engels heet hetzelfde de CIA-triade. Bron voor de drie eigenschappen: gangbare standaard in informatiebeveiliging (bijvoorbeeld ISO/IEC 27000); nakijken: of de school een eigen begrippenlijst gebruikt.
