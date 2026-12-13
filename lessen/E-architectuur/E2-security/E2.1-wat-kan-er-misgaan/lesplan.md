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

De regel voor deze les, en ook voor E2.2 en E2.3: de laag van een bedreiging is **de laag waar de zwakke plek zit**, niet waar je de schade ziet. Bij open wifi gaat het signaal door de lucht, maar de zwakke plek is dat de pakketjes leesbaar zijn: logische laag. Een schadelijk programma rekent de les tot de logische laag; legt een leerling goed uit waarom het de toepassingslaag is, dan is dat ook goed.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. bij een geval de eigenschap in gevaar **benoemen**: vertrouwelijkheid, integriteit of beschikbaarheid (toepassen). Je laat het zien door bij een nieuw geval het juiste woord op het wisbordje te schrijven.
2. bij een bedreiging de laag **aanwijzen** waar de zwakke plek zit (fysiek, logisch of toepassing) en zeggen waarom (toepassen). Je laat het zien door laag en reden in één zin op te schrijven.
3. een nieuw geval **indelen** met eigenschap, laag en waarom, en zien dat één bedreiging meer dan één eigenschap kan raken (analyseren). Je laat het zien door dat in één zin op te schrijven.

De doelen komen pas op slide 6: de klas ontdekt de drie eigenschappen eerst zelf door te sorteren.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 en 3 | Wisbordvraag over de lagen, overzicht van de unit | Schrijft een letter op |
| 0:03 | Ontdekken | 4 en 5 | Zes gevallen, daarna de kaartjes op het scherm | Maakt in tweetallen groepen met een eigen naam |
| 0:11 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:12 | Uitleg: eigenschappen | 7 en 8 | Noemt de vier eigenschappen, wisbordvraag | Schrijft een letter op |
| 0:15 | Voordoen | 9 en 10 | Zet de kaartjes op de lagen, denkt hardop, wisbordvraag | Plaatst eerst zelf, bedenkt een geval |
| 0:23 | Uitleg: bedreigingen | 11 tot 13 | Vier namen, malware, phishing, twee wisbordvragen | Schrijft een letter op |
| 0:26 | Begeleide inoefening | 14 | Doet geval 1 voor, laat dan los | Werkblad opdracht 1 |
| 0:32 | Zelfstandig werken | 15 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:44 | Afsluiting | 16 en 17 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 9: 6 minuten, met een minuut denken voor de klas en een minuut waarin tweetallen een geval bedenken.

> **Loopt de les uit?** Sla slide 11 over; de vier namen staan ook bovenaan het werkblad. Kort het zelfstandig werken in tot opdracht 2. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Het scherm van een telefoon is stuk. Welke laag? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: A (de fysieke laag).
- B of C: denkt aan wat er op de telefoon draait. Laat de klas onderdelen van een telefoon op het bord in de drie lagen zetten.

Vraag daarna: "En een app die vastloopt?" (toepassingslaag). En: "Wat staat er op de buitenkant van een pakketje?" (Aan, Van en een nummer); dat heb je straks nodig bij open wifi.

**Slide 3, een halve minuut.** Deze les: wat er misgaat en waar. E2.2 en E2.3: de maatregelen.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 4 en 5 | Zes gevallen vallen in drie soorten schade | Namen, lagen |
| 1 | 7 en 8 | Vertrouwelijkheid, integriteit, beschikbaarheid; onloochenbaarheid alleen genoemd | Hoe je ze beschermt |
| 2 | 9 en 10 | Elk geval heeft een laag: waar zit de zwakke plek? | Maatregelen |
| 3 | 11 | Vier namen: diefstal of verlies, onderscheppen, overbelasting (DDoS), misbruik van een fout (SQL-injectie) | Hoe een aanval technisch werkt |
| 4 | 12 en 13 | Malware raakt meer eigenschappen; phishing misleidt de mens | Hoe je phishing herkent |

**Slides 4 en 5, 8 minuten.**

1. Slide 4: lees de zes gevallen voor (opdracht 0 op het werkblad).
2. Tweetallen, 4 minuten: "Welke gevallen horen bij elkaar? Geef elke groep een naam." Schrijf de woorden die je hoort op het bord ("lezen", "veranderd", "kapot").
3. Slide 5: twee of drie tweetallen noemen hun groepen.
4. Klik 1: de kaartjes schuiven in drie groepen. Laat een leerling uitleggen waarom. Klik 2: de namen. Koppel elke vakterm aan een woord op het bord.

Zeg tot klik 2 niets over de drie eigenschappen. Helpende vragen: "Wat is er beschadigd?" en "Is er iets veranderd, kan niemand erbij, of ziet iemand het die het niet mag?"

**Slide 7, 2 minuten.** Klik 4 is onloochenbaarheid: "Je kunt niet ontkennen dat je iets deed of verstuurde", zoals bij een bestelling met een digitale handtekening. Hoe dat werkt, komt in E2.2. De rest van de les gaat over de eerste drie.

**Slides 11 tot 13, 3 minuten.** Geef de bedreigingen hun namen (slide 11). Zeg bij overbelasting dat het ook zonder aanvaller kan: een druk kaartverkoopmoment. Pas de namen daarna toe op een nieuw geval, op de wisbordjes: "In de trein ziet iemand op de open wifi welke sites jij opent. Welke van de vier namen past?" Goed: afluisteren of onderscheppen (logische laag). Slide 13: phishing misleidt de mens, niet de machine.

## Voordoen (hardop denken)

**Slide 9, 6 minuten.** Dezelfde zes kaartjes, nu op drie lagen. Laat de klas eerst een minuut zelf plaatsen. Klik dan en stel bij elk kaartje dezelfde twee vragen:

1. "Waar zit de zwakke plek?"
2. "Welke eigenschap raakt het?"

| Kaartje | Wat je zegt |
| --- | --- |
| Usb-stick | "De zwakke plek is het ding zelf: je kunt hem oppakken. Fysieke laag. Een vinder ziet wat hij niet mag zien: vertrouwelijkheid." |
| Open wifi | "Het signaal gaat door de lucht, maar de zwakke plek is dat het pakketje leesbaar is. Pakketjes: logische laag. Vertrouwelijkheid." |
| 4 wordt 8 | "De zwakke plek zit in het programma: toepassingslaag. Er is iets veranderd: integriteit." |
| Trui van 1 euro | "Weer het programma van de winkel: toepassingslaag, integriteit. Twee kaartjes in één vak mag." |
| Lekkage | "Water in de serverruimte raakt hardware: fysieke laag. Niemand komt erbij: beschikbaarheid." |
| Ticketsite | "Te veel mensen tegelijk; de pakketjes komen er niet doorheen. Logische laag, beschikbaarheid." |

Klik 2 laat vier lege vakjes zien. Vraag: "Bestaat dit ook? Bedenk een geval." Tweetallen krijgen een minuut. Klik 3 toont voorbeelden; schrijf goede voorbeelden van de klas erbij.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | Scherm stuk: welke laag? | A (fysiek) | voorkennis | Telefoononderdelen in de lagen op het bord |
| 2 | 8 | Leerling kopieert stiekem het toetsbestand: wat is geraakt? | B (vertrouwelijkheid) | 1 | Twee kaartjes van slide 5 als vraag |
| 2b | 8 | Is een server die onbereikbaar is een voorbeeld van vertrouwelijkheid? (ja of nee) | Nee | 1 | Herhaal: vertrouwelijkheid gaat over wie het ziet; onbereikbaar is beschikbaarheid |
| 2c | 8 | Een leerling kopieert het toetsbestand. Is de integriteit geraakt? (ja of nee) | Nee | 1 | Vraag: "Is het bestand veranderd?" Een kopie verandert niets |
| 2d | 8 | Een vinder leest de klaslijst op een usb-stick. Is de beschikbaarheid geraakt? (ja of nee) | Nee | 1 | Vraag: "Kon de school er nog bij?" Ja, dus alleen vertrouwelijkheid |
| 3 | 10 | Kat trekt de stekker uit de server: welke laag, welke eigenschap? | C (fysiek, beschikbaarheid) | 2 | Slide 9: "Wat raak je aan om het te herstellen?" |
| 3b | 10 | Bij open wifi is de zwakke plek het signaal door de lucht. Ja of nee? | Nee | 2 | Herhaal: de zwakke plek is dat de pakketjes leesbaar zijn, dus de logische laag |
| 4 | 12 | Virus kopieert, verandert en sluit buiten: wat is geraakt? | D (alle drie) | 3 | Laat per werkwoord de eigenschap noemen |
| 4b | 13 | Nepmail vraagt je wachtwoord: wat is dit? | B (phishing) | 1 | Vraag: "Is er iets stuk aan de computer?" |
| 5 | 14 | Derde geval van opdracht 1: eigenschap en laag | beschikbaarheid, logische laag | 1, 2, 3 | Doe geval G van opdracht 2 samen |

Wat een fout antwoord betekent:

- Moment 2, A: "gestolen" voelt als "kwijt". Vraag: "Kan de docent het bestand nog openen?" D: kijkt niet per eigenschap.
- Moment 2b, 2c of 2d, ja: de leerling noemt bij elk geval dezelfde eigenschap en kijkt niet naar wat er precies mis is.
- Moment 3b, ja: de leerling zet de laag waar hij de schade ziet.
- Moment 3, B: de pakketjes zijn niet het probleem. A: niemand ziet iets wat hij niet mag zien. D: de app is in orde.
- Moment 4, A, B of C: leest één werkwoord. Elk werkwoord raakt een andere eigenschap.
- Moment 4b, A: er is geen nepverkeer. C: denkt dat elke aanval met code werkt. D: kijkt naar hardware.
- Moment 5, fysieke laag: de computers zelf zijn heel. Vertrouwelijkheid: de daders lezen niet mee, ze sluiten buiten.

**Slide 14, 6 minuten: werkblad opdracht 1.**

1. Doe het eerste geval voor: "Niemand kan erbij: beschikbaarheid. Stroom is hardware: fysieke laag."
2. Het tweede geval samen; de klas zegt voor (integriteit, toepassingslaag). Help met een vraag, niet met het antwoord: "Wat weet je nu al?"
3. Het derde geval doet iedereen alleen op het wisbordje (moment 5).

## Zelfstandig werken

**Slide 15, 12 minuten.** Begin pas als moment 5 goed ging.

De slide zegt het al: havo maakt opdracht 2 en 3, vwo opdracht 2 en 4. De eerste twee minuten werkt iedereen alleen. Er is geen computer nodig.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 0 | Welke gevallen horen bij elkaar? | samen | samen |
| 1 | Welke eigenschap, welke laag? | samen | samen |
| 2 | Zes nieuwe gevallen | in de les | in de les |
| 3 | Bedenk zelf een geval | in de les | overslaan |
| 4 | Licht een site door | extra | a en b in de les, c huiswerk |
| 5 | Wat zou je eraan doen? | huiswerk | huiswerk |
| 6 | Onloochenbaarheid en phishing | extra | extra |

Wie bij moment 4 of 5 fout had, maakt eerst met jou geval G tot en met I van opdracht 2. Vraag tijdens het rondlopen "Wat is je volgende stap?" (opdracht 2) of "Hoe controleer je dat?" (opdracht 3 en 4). Opdracht 5 kost thuis ongeveer 10 minuten; in E2.3 vergelijkt de klas die ideeën met de vakwoorden.

## Afsluiting (exit-ticket)

**Slide 16, 5 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Een leerling leest alle e-mailadressen in het beheerdersscherm. Welke eigenschap is geraakt? (doel 1)
2. Een server staat in de kelder. Bij hoogwater is hij weg. Welke laag, welke eigenschap, en waarom? Eén zin. (doel 2 en 3)
3. Wat snap je nog niet helemaal?

Na de les: vraag 1 goed … %. Vraag 2 goed … %, laag fout … %, eigenschap fout … %. Heeft minder dan 80% vraag 2 goed, begin E2.2 dan met een minuut lagen ophalen.

**Slide 17.** Vooruitblik: op open wifi kan een vreemde meekijken. Op de wifi heb jij geen invloed, wel op wat er in het pakketje zit.

## Differentiatie havo/vwo

- **Havo:** gevallen indelen en een eigen geval bedenken (opdracht 3).
- **Vwo:** een hele site doorlichten (opdracht 4), met de afweging tussen eigenschappen: een strenger slot maakt een systeem minder beschikbaar.
- **Sneller klaar:** opdracht 5 alvast beginnen, of opdracht 6.
- **Meer steun nodig:** doe opdracht 1 nog eens met de drie vragen: "Wat is er mis? Waar zit de zwakke plek? Welke eigenschap?"

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Geheim blijven | vertrouwelijkheid | Alleen wie het mag, ziet het | Een vreemde leest op open wifi mee | Een server die onbereikbaar is |
| Kloppen en heel blijven | integriteit | Gegevens kloppen en blijven heel | Een 4 die een 8 wordt | Een kopie maken |
| Bereikbaar zijn | beschikbaarheid | Je kunt erbij als het nodig is | Een ticketsite die omvalt | Een vinder die een usb-stick leest |
| Zwakke plek | zwakke plek | Het onderdeel dat de bedreiging misbruikt, en dus de laag | Leesbare pakketjes bij open wifi | Het signaal door de lucht |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Beveiliging gaat alleen over geheimhouden | Zegt bij elk geval "vertrouwelijkheid" | Laat eerst sorteren (slide 4 en 5) | "Wat is hier niet geheim, maar toch mis?" | hypothese |
| Een kopie stelen is iets kwijtraken | Moment 2, A | Noem bij elke eigenschap een kaartje (slide 7) | "Kan de docent het bestand nog openen?" | hypothese |
| Elke bedreiging raakt één eigenschap | Moment 4, A, B of C | Slide 9, klik 3: elk vakje kan gevuld | Per werkwoord de eigenschap noemen | hypothese |
| De laag is waar je de schade ziet | Ticketsite in de toepassingslaag | Vraag steeds "waar zit de zwakke plek?" | "Wat is overbelast: het programma of de verbinding?" | hypothese |
| Alles wat digitaal is, is toepassing | Alle kaartjes in de bovenste rij | Telefoononderdelen in de lagen (slide 2) | Nog eens onderdelen in de lagen zetten | hypothese |
| Er is altijd een aanvaller | Zegt "dat kan alleen een hacker" bij overbelasting | Slide 11: drukte kan hetzelfde doen | Een druk kaartverkoopmoment, zonder aanvaller | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket. Er is geen computer nodig.
- Slide 5 en 9 zijn interactief. Bedien ze in het venster dat de klas ziet, niet in de presentatorweergave.
- De gevallen gebruiken geen echte bedrijven, personen of gegevens.
- BIV (beschikbaarheid, integriteit, vertrouwelijkheid) heet in het Engels de CIA-triade. Bron: ISO/IEC 27000:2018 (iso.org), https://www.iso.org/standard/73906.html; NCSC (ncsc.nl). Geraadpleegd 8 december 2026.
