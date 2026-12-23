# Lesplan K3.2: Programmeren in machinetaal

Verwissel de getallen in twee vakjes. Klinkt makkelijk, maar bij bijna elk tweetal staat er na afloop twee keer een 2. Waar is de 7 gebleven? De machine doet precies wat er staat en niet wat je bedoelde. De leerlingen leren eerst een plan te maken en dan pas opdrachten te schrijven. Ze bouwen kleine programma's in machinetaal en sporen er fouten in op.

| | |
| --- | --- |
| **Code** | K3.2 |
| **Domein** | K Computerarchitectuur (keuzethema), subdomein K3 Machinetaal |
| **Eindtermen** | K3 (een eenvoudig programma in machinetaal schrijven aan de hand van een instructieset) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | K3.1 De instructieset: wat een processor kan |
| **Volgende les** | K4.1 Van telefoon tot supercomputer: waarom chips verschillen |
| **Voorkennis** | de oefenmachine met twintig cellen, de instructiekaart, opcode en operand, `#` (K3.1, [lesplan](../K3.1-de-instructieset/lesplan.md)); ophalen, decoderen en uitvoeren, A en de teller (E1.3); een rekenopgave met de hand uitvoeren en een spoortabel bijhouden (D1.2, D1.4) |

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een rekenopgave in machinetaal **schrijven**: eerst een plan van wat in welke cel staat, dan de instructies, en daarna testen met een getal waarvan je het antwoord weet (toepassen). Je laat het zien met 3 × x + 5.
2. een tijdelijke cel **gebruiken**, zodat een getal niet wordt overschreven voordat het bewaard is (toepassen). Je laat het zien door twee cellen om te wisselen.
3. een fout in een programma **opsporen** door uit te voeren wat er staat, niet wat er bedoeld was (analyseren). Je laat het zien door de foute instructie aan te wijzen en te zeggen waarom.

De doelen komen pas op slide 6: de klas ontdekt eerst met het wisselraadsel dat A maar één getal vasthoudt.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag: wat betekent 412? | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Geeft het wisselraadsel, draait een programma van een tweetal | Werkblad opdracht 1 in tweetallen |
| 0:11 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:12 | Uitleg: de tijdelijke cel | 7 en 8 | Wisselt klik voor klik, wisbordvraag | Zegt waar de 7 staat |
| 0:17 | Voordoen | 9 tot 11 | Plan, instructies, test met x = 5; wisbordvraag | Rekent mee |
| 0:23 | Uitleg: een fout zoeken | 12 en 13 | Wisbordvraag vooraf, dan de klikken | Voorspelt, wijst de fout aan |
| 0:27 | Begeleide inoefening | 14 en 15 | Doet het plan voor, draait het programma | Werkblad opdracht 2 |
| 0:33 | Zelfstandig werken | 16 | Loopt rond, begint bij wie twijfelde | Werkblad, eigen route |
| 0:45 | Afsluiting | 17 en 18 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 9 en 10: 6 minuten, met meerekenen.

> **Loopt de les uit?** Sla de test met x = 5 op slide 10 en de speeltuin op slide 15 over. Kort het zelfstandig werken in tot opdracht 3a en 4; de rest is huiswerk. Sla controle 3, 5, 6 en 7 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Wat betekent 412? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: A (`BEWAAR 12`).
- B: leest de opcode verkeerd (1 is `LAAD`).
- C: een hekje dat er niet staat. `BEWAAR` heeft geen hekje.
- D: leest 4 als `TEL`.

Heeft minder dan 80% het goed, doe dan twee omzettingen op het bord met de kaart erbij (303 en 905). Vraag daarna mondeling: "De teller staat op 3 en daar staat `TEL 10`. Waar staat de teller daarna?" Op 4. Dat heb je nodig op slide 13.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | A houdt maar één getal vast; wat je nog nodig hebt, bewaar je eerst | De naam tijdelijke cel |
| 1 | 7 | De tijdelijke cel | Wisselen zonder derde cel (opdracht 7) |
| 2 | 9 en 10 | Eerst een plan, dan de instructies, dan testen | Lussen |
| 3 | 12 en 13 | Een fout vind je door uit te voeren wat er staat | Foutmeldingen van echte machinetaal |

**Slides 3 tot 5, 8 minuten.** Zeg niets over een derde cel.

1. Slide 3: tweetallen maken werkblad opdracht 1 op papier, vier minuten. Vraag aan wie klaar is: "Heb je het regel voor regel uitgevoerd?"
2. Slide 4: typ het programma van een tweetal in de speeltuin en klik op **Laad**. Laat eerst voorspellen wat er in cel 10 en 11 komt, en klik dan op **Draai**. Meestal: 2 en 2.
3. Vraag: "Waar ging de 7 heen? Welke instructie maakte hem kwijt?" Gebruikte een tweetal al een derde cel, laat dat tweetal uitleggen waarom.
4. Slide 5: "A houdt maar één getal vast."

**Slide 13, 2 minuten.** Eerst controle 6 op slide 12, dan de klikken. "`LAAD 5`: cel 5 is leeg, dus A is 0. `TEL 3`: in cel 3 staat 910, want daar staat `TOON 10`. A wordt 910." Zeg erbij: "Ziet een getal er raar uit, kijk dan of het een instructie is." Een fout zoek je zo: voer met de hand uit, schrijf per instructie A op en kijk waar A voor het eerst anders is dan je verwachtte. Vraag op het wisbordje: "In een programma staat `TEL 5`, terwijl je het getal 5 wilt optellen. Wat moet er staan?" (`TEL #5`).

**Verbinding:** op slide 13 is het vergeten hekje dezelfde fout als 206 tegenover 706 in K3.1. Op slide 9 ga je van formule via woorden naar instructies.

## Voordoen (hardop denken)

**Slide 7, 5 minuten.** Het goede wisselprogramma, met cel 12 als tijdelijke cel. Zeg bij elke klik wat er in A staat.

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Cel 10 bevat 7, cel 11 bevat 2. Wat moet ik eerst veiligstellen? De 7." |
| 1 | "`LAAD 10`: A is 7." |
| 2 | "`BEWAAR 12`: de 7 staat nu op twee plekken. Cel 10 mag ik straks overschrijven." |
| 3 | "`LAAD 11`: A is 2." |
| 4 | "`BEWAAR 10`: cel 10 is 2. De 7 is niet weg, die staat in cel 12." |
| 5 | "`LAAD 12`: A is weer 7." |
| 6 | "`BEWAAR 11`: cel 11 is 7." |
| 7 | "`STOP`." |

Sluit af met de regel: "Voordat ik een cel overschrijf, kijk ik of de oude inhoud nog ergens anders staat." Sluit af met moment 1 (tijdelijke cel) en moment 2 (overschrijven) op het wisbordje.

**Slides 9 en 10, 6 minuten.** Een bestelling: 3 per kaartje plus 2 reserveringskosten. Schrijf niet meteen instructies op.

1. "Eerst het plan. Het aantal kaartjes x zet ik in cel 10, de uitkomst in cel 11."
2. "De formule is 3 keer x plus 2. Er is geen `MAAL`, dus ik laad x en tel twee keer x erbij. Dan 2 erbij: dat is een getal, dus met een hekje."
3. "Nu pas de instructies: `LAAD 10`, `TEL 10`, `TEL 10`, `TEL #2`, `BEWAAR 11`, `TOON 11`, `STOP`." Sluit slide 9 af met moment 4 op het wisbordje (geheugenplan).
4. Slide 10: "Ik test met een getal waarvan ik het antwoord weet: x is 5, dus 17." Klik: 5, 10, 15, 17.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Is cel 11 (de cel met de uitkomst) een tijdelijke cel? | Nee | 2 | Wijs cel 12 aan: een tijdelijke cel bewaart alleen een getal tussendoor |
| 2 | 7 | Overschrijft `LAAD 10` de inhoud van cel 10? | Nee | 2 | Wijs op slide 7 aan: `LAAD` leest alleen; alleen `BEWAAR` overschrijft een cel |
| 3 | 8 | Waarom mislukte het eerste programma? | C (de 7 werd overschreven) | 2 | Slide 7, klik 1 tot 4; de klas zegt waar de 7 staat |
| 4 | 9 | Is een lijst instructies al een geheugenplan? | Nee | 1 | Wijs de tabel op slide 9 aan: eerst leg je vast welk getal in welke cel staat |
| 5 | 11 | Cel 10 bevat 6. Wat komt er op het scherm? | B (20) | 1 | Voer het programma met x = 6 uit op het bord |
| 6 | 12 | `LAAD 5`, `TEL 3`, `BEWAAR 10`, `TOON 10`, `STOP`: wat komt er op het scherm? | D (910) | 3 | Leg het nog niet uit; slide 13 laat het zien |
| 7 | 14 | Hoeveel instructies heeft het programma van opdracht 2? | 10 | 1 | Tel samen: laden, drie keer `TEL 10`, drie keer `TEL 11`, bewaren, tonen, stoppen |

Wat een fout antwoord betekent:

- Moment 1, Ja: ziet nog geen verschil tussen een tijdelijke cel en de uitkomstcel.
- Moment 2, Ja: denkt dat `LAAD` de cel leegmaakt of verandert.
- Moment 3, A: geeft de machine de schuld. B: denkt dat A geen 7 kan vasthouden. D: zoekt de fout bij het laden in plaats van bij het bewaren.
- Moment 4, Ja: haalt het voorbereidende plan en de instructies door elkaar.
- Moment 5, A (18): de 2 vergeten. C (14): maar één keer x erbij. D (8): 6 + 2.
- Moment 6, A (8): leest wat de schrijver bedoelde. B (5) of C (3): kijkt naar één instructie.
- Moment 7, 8 of 9: te weinig `TEL`. 11: telt een instructie dubbel.

**Slides 14 en 15, 6 minuten: werkblad opdracht 2.**

1. Jij doet het plan voor (2a): "4k + 3p. Ik laad k en tel drie keer k erbij, dat is 4k. Dan drie keer p erbij. Bewaren, tonen, stoppen."
2. Samen de instructies voor 4k: vraag "Welke instructie zet k eerst in A, en hoe vaak tel je k erbij?" De klas zegt `LAAD 10` en drie keer `TEL 10`.
3. Iedereen schrijft de rest alleen op papier. Daarna moment 7 op het wisbordje.
4. Slide 15: het programma staat al in de speeltuin, met k = 2 en p = 3. De klas voorspelt 17; klik dan op **Draai**.

## Zelfstandig werken

**Slide 16, 12 minuten.** Begin pas als controle 6 en 7 goed gingen. Anders maak je eerst opdracht 2 samen af en houd je minder tijd over. In de les is geen computer nodig.

De route staat op de slide: havo maakt opdracht 3a, 3b, 4 en 5, vwo opdracht 3, 4 en 7. De eerste twee minuten werkt iedereen alleen. Wie klaar is: havo opdracht 7, vwo opdracht 5.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | ontdekken | Twee getallen omwisselen | samen | samen |
| 2 | vastzetting | Kaartjes en popcorn | samen | samen |
| 3 | verdieping | Drie programma's met een fout | a en b | a tot en met c |
| 4 | verdieping | Drie getallen doorschuiven | in de les | in de les |
| 5 | vastzetting | Celsius naar Fahrenheit | in de les | huiswerk |
| 6 | verdieping | De machine in Python | huiswerk | huiswerk |
| 7 | synthese | Wisselen zonder tijdelijke cel | extra | in de les |

Huiswerk: opdracht 6 (computer, ongeveer 15 minuten met opstarten), plus wat niet af is. De code gebruikt alleen wat in D1 aan bod kwam; de leerling hoeft `machine.py` niet te lezen.

Wie bij controle 6 of 7 onder de 80% zat, doet eerst met jou opdracht 4, met het plan al ingevuld (cel 13 is de tijdelijke cel). Vraag tijdens het rondlopen: "Wat is je volgende stap?" (opdracht 4 en 5) of "Hoe controleer je dat?" (opdracht 3: voer uit en schrijf per instructie A op).

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Vier vragen op een briefje met naam, inleveren bij de deur:

1. Wissel cel 10 en 11 om. Welke cel gebruik je extra? (doel 2)
2. Maak 3 × x + 5 (x in cel 10, uitkomst in cel 11). (doel 1)
3. `LAAD 5`, `TEL 4`, `BEWAAR 10`, `TOON 10`, `STOP`. Het moest 5 + 4 worden. Wat is er mis? (doel 3, antwoord: de hekjes ontbreken)
4. Wat snap je nog niet helemaal?

Na de les: vraag 1: tijdelijke cel … %, geen derde cel … %. Vraag 2 goed … %. Vraag 3: hekjes genoemd … %. Heeft minder dan 80% vraag 1 goed, zet dan aan het begin van K4.1 het wisselprogramma op het bord en laat de klas bij elke instructie zeggen waar de 7 staat.

**Slide 18.** Vooruitblik op K4.1: voor 3 × x had je drie regels nodig. Een ontwerper kan een instructie `MAAL` toevoegen. Wat kost dat?

## Differentiatie havo/vwo

- **Havo:** fouten opsporen (3a en 3b), een plan maken en programma's van acht tot tien instructies schrijven (opdracht 2, 4 en 5).
- **Vwo:** dezelfde kern, sneller. In 3c: wanneer werkt een programma zonder `STOP` toevallig? In opdracht 7: wisselen zonder tijdelijke cel, met één cel minder maar meer instructies. Die afweging komt terug in K4.1.
- **Sneller klaar:** opdracht 6c.
- **Meer steun nodig:** opdracht 4 met het plan al ingevuld; de leerling schrijft alleen de instructies.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Tijdelijke cel | tijdelijke cel | Een extra cel waarin je een getal veilig zet | Cel 12 in het wisselprogramma | De cel met de uitkomst |
| Plan | geheugenplan | Wat in welke cel staat, vóór je instructies schrijft | Cel 10 is x, cel 11 de prijs | De lijst instructies |
| Overschrijven | overschrijven | Een cel een nieuwe inhoud geven; de oude is weg | `BEWAAR 10` terwijl de 7 nergens anders staat | `LAAD 10`, dat alleen leest |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Twee cellen wisselen kan zonder tijdelijke cel: opslaan werkt in twee richtingen | Het eerste wisselprogramma | Laat op slide 4 eerst voorspellen | Slide 4: draai en kijk naar cel 10 en 11 | [Sorva (2012)](https://aaltodoc.aalto.fi/server/api/core/bitstreams/6f1c730e-019e-42ed-9833-aae9b7c541ac/content), bijlage A, nr. 12 (Sleeman e.a., 1986) |
| A onthoudt de oude waarde | "A had toch nog de 7" | Zeg op slide 7 bij elke klik wat A is | Elke `LAAD` geeft A een nieuw getal | [Sorva (2012)](https://aaltodoc.aalto.fi/server/api/core/bitstreams/6f1c730e-019e-42ed-9833-aae9b7c541ac/content), bijlage A, nr. 9 (du Boulay, 1986; Soloway e.a., 1982; Putnam e.a., 1986; Sleeman e.a., 1986; Doukakis e.a., 2007) |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling (met de instructiekaart op de achterkant).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Slide 4 en 15 hebben een speeltuin: typ een programma, geef beginwaarden, klik op **Laad** en dan op **Stap** of **Draai**. Bedien hem in het venster dat de klas ziet.
- `machine.py` (bij de bestanden van deze les), voor opdracht 6 en K4.2. Zet het bestand waar leerlingen het kunnen ophalen. De meldingen (zoals "cel 4 bevat 7: dat is geen instructie") komen uit het bestand zelf; alleen de opmaak van de traceback verschilt per Python-versie.
- De machine is geen bestaande processor.
