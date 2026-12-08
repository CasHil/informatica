# Lesplan K3.2: Programmeren in machinetaal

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

**Aanname over de buren.** K3.1 (door mij gebouwd) levert de instructiekaart van tien instructies, opcode en operand, en de woorden instructie en instructieset; ik gebruik ze zonder opnieuw uit te leggen. Wat vandaag de eerste keer is: zelf een programma schrijven. K3.3 (alleen vwo) behandelt volgens de titel sprongen, lussen en het geheugen; ik neem aan dat dat na deze les komt en beloof er niets over. In deze les staan dus alleen programma's zonder keuze en zonder herhaling; waar een leerling wil herhalen, zegt de les dat deze machine daar (nog) geen handig middel voor heeft. K4.1 bouw ik zelf: de slotslide geeft die les het idee "een instructie `MAAL` toevoegen".

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een rekenopgave in machinetaal **schrijven** met eerst een geheugenplan (wat staat in welke cel) en dan de instructies, en het programma met een getal testen waarvan het antwoord bekend is (toepassen). Je laat het zien door de instructies voor 3 × x + 5 te schrijven;
2. een tijdelijke cel **gebruiken** zodat een getal niet wordt overschreven voordat het is bewaard (toepassen). Je laat het zien door twee cellen om te wisselen;
3. een fout in een programma **opsporen** door uit te voeren wat er staat in plaats van wat je bedoelde, bijvoorbeeld een vergeten hekje (analyseren). Je laat het zien door te zeggen welke instructie het misgaat en waarom.

Waarom dit ertoe doet: een programma in machinetaal heeft geen variabelen met namen en geen foutmelding die zegt waar het misging. Wie vooraf plant wat waar staat en een fout kan opsporen met de hand, programmeert ook in Python beter. Het is ook de ervaring achter een vraag die in K4.1 terugkomt: waarom wil een chip soms meer instructies hebben.

De doelen komen op slide 6, na het wisselraadsel: de leerlingen hebben dan zelf gezien dat A maar één getal vasthoudt. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over 412, wisbordjes | Schrijft een letter, steekt op |
| 0:03 | Ontdekken: het wisselraadsel | 3, 4, 5 | Geeft het raadsel, typt een programma van een tweetal in de speeltuin | Schrijft een wisselprogramma (opdracht 1), voorspelt de uitkomst |
| 0:11 | Leerdoelen | 6 | Benoemt de doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1 + controle 1 | 7, 8 | De tijdelijke cel, klik voor klik; wisbordvraag | Zegt waar de 7 staat, schrijft, steekt op |
| 0:17 | Uitleg stap 2 (voordoen) + controle 2 | 9, 10, 11 | Plan, woorden, instructies, test met x is 5; wisbordvraag | Kijkt, voorspelt, rekent mee |
| 0:23 | Uitleg stap 3 + controle 3 | 12, 13 | De fout in 5 + 3; wisbordvraag vooraf | Voorspelt, ziet 910, zegt de fout |
| 0:27 | Begeleide inoefening + controle 4 | 14, 15 | Plan voor (ik doe), instructies samen, laat de rest alleen doen, laat de machine controleren | Opdracht 2, wisbordje, kijkt mee |
| 0:33 | Zelfstandig werken | 16 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:45 | Afsluiting | 17, 18 | Exit-ticket, vooruitblik | Vult briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 9 en 10: 6 minuten, tot controle 2. De klas voorspelt en rekent daarbij mee.

De tijden tellen op tot 50 minuten: 3 + 8 + 1 + 5 + 6 + 4 + 6 + 12 + 5 = 50.

**Loopt de les uit:** schrap de test met x is 5 (slide 10) en laat de leerlingen het resultaat zelf uitrekenen; daarna sla ik slide 15 over (de speeltuin als controle) en kort het zelfstandig werken in tot opdracht 3 en 5a. De rest is huiswerk. Controle 1 tot en met 4 en het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit K3.1: wat betekent 412? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: A (`BEWAAR 12`).
- Wie B kiest, leest de opcode niet goed (4 is `BEWAAR`, 1 is `LAAD`). De kaart mag erbij.
- Wie C kiest, voegt een hekje toe dat er niet staat. `BEWAAR` kent geen hekje: je bewaart altijd in een cel.
- Wie D kiest, leest 4 als `TEL`.
- Bij minder dan 80% goed: kaart erbij en twee omzettingen op het bord (303, 905).
- Mondelinge ophaalvraag uit E1.3 (een eerdere unit): "De teller staat op 3 en de instructie in cel 3 is `TEL 10`. Waar staat de teller daarna?" Op 4: de teller loopt door naar de volgende cel. Ik wacht minstens drie seconden en kies een leerling met een naamstokje. Wie het niet weet, heeft het ophalen en uitvoeren nog niet gezien; ik zeg het antwoord kort en gebruik het bij slide 13, waar de teller langs het eind van het programma loopt.
- Brugzin: "Vorige les las je instructies. Vandaag schrijf je er een programma mee. Eerst een raadsel."

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | A houdt maar één getal vast, dus wat je nog nodig hebt moet je eerst bewaren (zelf ontdekt) | Nog geen naam voor de tijdelijke cel |
| 1 | 7 | De tijdelijke cel: een extra cel om een getal veilig te zetten | Wisselen zonder derde cel (vwo-opdracht 7) |
| 2 | 9, 10 | Eerst een geheugenplan, dan de woorden, dan de instructies, en testen met een getal waarvan je het antwoord weet | Namen voor cellen, lussen |
| 3 | 12, 13 | Een fout vind je door uit te voeren wat er staat, niet wat je bedoelde | Foutmeldingen van een echte assembleertaal |

**Verbinding:** op slide 13 zeg ik dat het vergeten hekje dezelfde fout is als 206 en 706 in K3.1 (de vorige les): een celnummer of een getal. Op slide 9 gaat de opgave van formule via woorden naar instructies: drie weergaven van hetzelfde programma.

**Ontdekken (slide 3 tot en met 5, 8 minuten).** Dit is de kern van de les.

1. Slide 3 (4 minuten, werkblad opdracht 1). Cel 10 bevat 7 en cel 11 bevat 2. Opdracht: schrijf een programma (vanaf cel 0, eindigt met `STOP`) dat de getallen omwisselt. Tweetallen, kaart erbij, op papier. Ik zeg niets over een derde cel. Vraag aan wie klaar is: "Heb je het uitgevoerd, regel voor regel?"
2. Slide 4 (4 minuten). Ik typ het programma van een tweetal in de speeltuin. Eerst voorspelt de klas wat er in cel 10 en 11 komt. De klas let op wat er na afloop in cel 10 en 11 staat en op welke instructie de 7 kwijtmaakt. Dan klik ik op Draai: 2 en 2. "Waar ging de 7 heen? Welke instructie maakte hem kwijt?" Een leerling zegt het in eigen woorden (`BEWAAR 10` zette de 2 over de 7 heen; de 7 stond nergens anders). Als een tweetal al een derde cel gebruikte, laat ik dat tweetal zeggen waarom.
3. Slide 5: "A houdt maar één getal vast." Nu is het idee er.

## Voordoen (hardop denken)

Ik loop elk programma regel voor regel na en noem de waarden van A en van de cellen hardop. Haakt een leerling af (de leerling weet niet meer waar de 7 staat), dan zet ik de cellen op het bord en doe ik de laatste instructie nog eens voor.

**Slide 7, 5 minuten (stap 1).** Het goede wisselprogramma: `LAAD 10`, `BEWAAR 12`, `LAAD 11`, `BEWAAR 10`, `LAAD 12`, `BEWAAR 11`, `STOP`. Cel 12 is de tijdelijke cel.

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Cel 10 bevat 7, cel 11 bevat 2. Wat moet ik eerst veiligstellen? De 7." |
| 1 | "Laad cel 10: A is 7." |
| 2 | "Bewaar de 7 in cel 12. Nu staat de 7 op twee plekken, dus ik mag cel 10 straks overschrijven." |
| 3 | "Laad cel 11: A is 2." |
| 4 | "Bewaar in cel 10. Cel 10 is nu 2. De 7 is niet weg: die staat in cel 12." |
| 5 | "Laad cel 12: A is weer 7." |
| 6 | "Bewaar in cel 11. Cel 11 is 7." |
| 7 | "STOP." |

Regel in één zin: "Voor ik een cel overschrijf, kijk ik of de oude inhoud nog ergens anders staat, of niet meer nodig is."

**Slide 9 en 10, 6 minuten (stap 2).** De prijs van een bestelling kaartjes: 3 per kaartje plus 2 reserveringskosten. Ik denk hardop, in drie stappen, zonder meteen instructies te schrijven:

1. "Ik begin met het geheugenplan. De invoer x zet ik in cel 10, de uitkomst in cel 11. Het programma staat vanaf cel 0, daar blijf ik af."
2. "Mijn formule is 3 keer x plus 2. Er is geen `MAAL`, dus drie keer x is x laden en twee keer erbij tellen. Dan 2 erbij: dat is een getal, dus met een hekje."
3. "Nu pas de instructies: `LAAD 10`, `TEL 10`, `TEL 10`, `TEL #2`, `BEWAAR 11`, `TOON 11`, `STOP`."
4. Slide 10: "Ik test met een getal waarvan ik het antwoord ken: x is 5, dan is het 17." Klik voor klik 5, 10, 15, 17.

Controle 2 (slide 11): x is 6, wat komt er op het scherm? (20).

**Slide 13, 2 minuten (stap 3).** Eerst controle 3 op slide 12 (de klas voorspelt), daarna de klikken. De klas let op de waarde van A bij elke klik; een leerling verklaart waarom A na `TEL 3` 910 is. "LAAD 5: cel 5 is leeg, dat is 0. A is 0. TEL 3: cel 3 bevat 910, want daar staat `TOON 10`. A wordt 910. Bewaar, toon: 910." Zeg erbij: "Een getal dat er raar uitziet, is een aanwijzing: kijk of het een instructie is." Aanpak bij een fout: voer met de hand uit, schrijf per instructie A op, kijk waar A voor het eerst iets anders is dan je verwachtte.

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment antwoordt iedereen tegelijk op een wisbordje (of schrijft en toont), en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Waarom mislukte het eerste programma? | C (de 7 werd overschreven voor hij bewaard was) | 2 | Slide 7, klik 1 tot 4 nog eens, de klas zegt waar de 7 staat |
| 2 | 11 | Cel 10 bevat 6. Wat komt er op het scherm? | B (20) | 1 | Het programma met x is 6 uitvoeren op het bord |
| 3 | 12 | `LAAD 5`, `TEL 3`, `BEWAAR 10`, `TOON 10`, `STOP`: wat komt er op het scherm? | D (910) | 3 | Nu niet uitleggen; slide 13 laat het zien en ik vraag "wie ziet het?" |
| 4 | 14 | Hoeveel instructies is 4 × kaartjes + 3 × popcorn, STOP meegeteld? | 10 | 1 | De klas telt per stuk: laden, drie keer TEL 10, drie keer TEL 11, bewaren, tonen, stoppen |

Wat de foute antwoorden betekenen:

- Moment 1, A (`BEWAAR` werkt niet): de leerling geeft de machine de schuld; de machine deed precies wat er stond. B (A is te klein): de leerling denkt dat A een 7 niet kan vasthouden; A kan dat wel, maar maar één getal tegelijk. D (`LAAD` pakt de verkeerde cel): de fout zit bij het bewaren, niet bij het laden.
- Moment 2, A (18): de +2 is vergeten. C (14): maar één keer x erbij geteld. D (8): 6 + 2.
- Moment 3, A (8): de leerling leest zoals de schrijver het bedoelde. B (5) of C (3): de leerling ziet alleen de eerste of de tweede instructie.
- Moment 4, 8 of 9: de leerling mist TEL's (4k heeft drie keer `TEL 10`). 11: de leerling telt `LAAD` dubbel, of telt een derde keer `TEL 11`.

**Begeleide inoefening (slide 14 en 15, 6 minuten), werkblad opdracht 2.** Cel 10 bevat het aantal kaartjes k, cel 11 het aantal popcorns p. Een kaartje kost 4, een popcorn 3. Het totaal 4k + 3p komt in cel 12 en op het scherm.

- Ik doe (2 minuten) het plan voor: "Formule 4k + 3p. In woorden: k laden, drie keer k erbij is 4k. Dan drie keer p erbij is 3p. Bewaren, tonen, stoppen."
- Wij doen (1 minuut) de instructies voor 4k: de klas zegt `LAAD 10`, `TEL 10`, `TEL 10`, `TEL 10`.
- Jij doet (2 minuten) de rest alleen op papier. Daarna schrijft iedereen op het wisbordje hoeveel instructies het programma heeft (controle 4). Klik: tien.
- Slide 15 (1 minuut): ik typ het programma in de speeltuin met k = 2 en p = 3. De klas voorspelt: 17. Draai.

## Zelfstandig werken

**Slide 16, 12 minuten.** Alleen starten als controle 3 en 4 goed gingen. Anders eerst opdracht 2 klassikaal afmaken en de tijd inkorten. Alles op papier; er is geen computer nodig in de les.

De instructie telt mee in de twaalf minuten en staat ook op de slide:

- Wat: havo opdracht 3, 4, 5a en 5b; vwo opdracht 3, 5 en 7.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: twaalf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat huiswerk is, doe je thuis.
- Klaar: havo opdracht 7; vwo begint alvast aan opdracht 4.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 3 | verdieping | Drie cellen laten doorschuiven (a, b, c wordt b, c, a) met één tijdelijke cel | in de les | in de les | 5 havo, 3 vwo |
| 4 | vastzetting | Een vuistregel voor temperatuur (F = 2 × C + 30) | in de les | huiswerk | 3 |
| 5 | verdieping | Drie programma's met een fout: de fout vinden en herstellen | 5a en 5b in de les | 5a tot en met 5c in de les | 4 (havo en vwo) |
| 6 | verdieping | De machine in Python: `machine.py` draaien en eigen programma's testen | huiswerk | huiswerk | 15 |
| 7 | synthese | Twee cellen omwisselen zonder tijdelijke cel | extra | in de les | 5 |

Havo: opdracht 3 (5), 4 (3) en 5a en 5b (4). Vwo: opdracht 3 (3), 5 (4) en 7 (5). Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wie bij controle 3 of 4 onder de balk zat, werkt de eerste minuten met mij aan opdracht 3 met het geheugenplan al ingevuld (cel 13 is de tijdelijke cel) en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 3 en 4 vraag ik "Wat is je volgende stap?", bij 5 "Hoe controleer je dat?" (voer het uit met de hand en schrijf per instructie A op).

**Huiswerk:** opdracht 6, ongeveer 15 minuten inclusief het opstarten van de computer en Thonny, voor beide routes. Havo: wat niet af is erbij (hoogstens 3 minuten). Vwo: opdracht 4 erbij (3 minuten). De code gebruikt alleen wat in D1 is behandeld (functies aanroepen, een tekst met drie aanhalingstekens, een woordenboek met `10: 7`, D1.16; het patroon staat in het werkblad); de leerlingen hoeven `machine.py` niet te lezen.

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Wissel cel 10 en 11 om. Welke cel gebruik je extra? (doel 2)
2. Maak 3 × x + 5 (x in cel 10, uitkomst in cel 11). (doel 1; `LAAD 10`, `TEL 10`, `TEL 10`, `TEL #5`, `BEWAAR 11`, `STOP`)
3. `LAAD 5`, `TEL 4`, `BEWAAR 10`, `TOON 10`, `STOP`. Het moest 5 + 4 worden. Wat is er mis? (doel 3; de hekjes ontbreken: `LAAD #5` en `TEL #4`; nu toont het scherm 0, want cel 5 is leeg en cel 4 is `STOP`)
4. Wat snap je nog niet helemaal?

Na de les noteer ik per antwoord het percentage. Vraag 1: goed (een tijdelijke cel) … %, geen derde cel … %, anders … %. Vraag 2: goed … %, fout … %. Vraag 3: hekjes genoemd … %, anders … %. Is minder dan 80% goed bij vraag 1, dan zet ik aan het begin van K4.1 het wisselprogramma op het bord, de klas zegt bij elke instructie waar de 7 staat, en daarna volgt de ophaalvraag van K4.1. Wie bij vraag 1 geen derde cel gebruikt, krijgt het briefje terug met de vraag "waar staat je 7 na regel 2?".

Slide 18 is de vooruitblik op K4.1: voor 3 × x had je drie regels nodig. Een chipontwerper kan een instructie `MAAL` toevoegen. Wat kost dat?

## Differentiatie havo/vwo

- **Havo:** een geheugenplan maken en een programma van acht tot tien instructies schrijven (opdracht 2, 3 en 4), en twee fouten vinden (opdracht 5a, 5b).
- **Vwo:** dezelfde kern, sneller, en in opdracht 5c nadenken over wanneer een programma zonder `STOP` toch gaat werken en wanneer niet; in opdracht 7 twee cellen omwisselen zonder tijdelijke cel (met optellen en aftrekken) en het verschil vergelijken: één cel minder, maar meer instructies. Dat verschil (geheugen tegen aantal instructies) is het begin van de afweging in K4.1 en K4.2.
- **Sneller klaar (beide):** opdracht 6, 6c.
- **Meer steun nodig:** opdracht 3 met het geheugenplan al ingevuld (cel 13 is de tijdelijke cel); de leerling schrijft alleen de instructies.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Tijdelijke cel | tijdelijke cel | Een extra cel waarin je een getal veiligzet voordat je een cel overschrijft | Cel 12 in het wisselprogramma | De cel met de uitkomst |
| Geheugenplan | geheugenplan | Het overzicht van wat in welke cel staat, vóór je de instructies schrijft | Cel 10 is x, cel 11 is de prijs | De lijst van instructies |
| Overschrijven | overschrijven | Een cel een nieuwe inhoud geven, waardoor de oude weg is | `BEWAAR 10` terwijl de 7 nergens anders staat | `LAAD 10`, dat cel 10 alleen leest |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| `LAAD 11` en `BEWAAR 10` kopiëren, dus de oorspronkelijke cel blijft ook | Het eerste wisselprogramma: LAAD 11, BEWAAR 10, LAAD 10, BEWAAR 11 | De klas laat het eerste programma voorspellen vóór Draai (slide 4) | Slide 4: Draai, kijk naar cel 10 en 11 | Hypothese |
| A onthoudt de oude waarde nadat hij is overschreven | Leerling zegt "A had toch nog de 7" | Bij slide 7 bij elke klik de waarde van A hardop zeggen | Slide 7: A krijgt bij elke LAAD een nieuw getal | Hypothese |
| Een programma schrijf je van boven naar beneden zonder plan | Leerling begint meteen met instructies | Het voordoen begint met het geheugenplan (slide 9) | Slide 9: eerst het geheugenplan | Hypothese |
| `LAAD 5` is het getal 5 | Antwoord A bij controle 3 | Bij slide 13 de klas eerst laten voorspellen | Slide 13: 910; het hekje maakt het verschil | Hypothese |
| Een programma zonder STOP stopt vanzelf | Opdracht 5c: "dit werkt toch?" | Elk voorbeeld in de les eindigt met `STOP` | Een lege cel is 0 en 0 is `STOP`; zet er een getal neer en het gaat mis | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- K3.2` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, met de instructiekaart op de achterkant, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Componenten in `components/`: `Machine.vue` (dient doel 2 en 3) en `Kaart.vue` (beide kopieën van K3.1, zelfde regels; als een derde les ze nodig heeft, hoort `Machine.vue` in de gedeelde addon), `Speeltuin.vue` (dient doel 1 en 2: een eigen programma voorspellen en controleren; typ een programma, geef beginwaarden, Stap of Draai; bedien je zelf in het venster dat de klas ziet, hij hangt niet aan het kliknummer) en `motor.ts`.
- `machine.py` in deze map: dezelfde machine als gewone Python, voor opdracht 6 (huiswerk, dient doel 1 en 3) en voor K4.2. `from machine import draai`; `draai(programma, {10: 7, 11: 2}, spoor=True)` toont een spoortabel. Zet het bestand op de plek waar leerlingen het kunnen ophalen. Python 3.11 of nieuwer (elke Python 3 werkt voor dit bestand). De foutmeldingen die `machine.py` geeft (bijvoorbeeld "cel 4 bevat 7: dat is geen instructie") zijn van het bestand zelf en hangen niet af van de Python-versie; de regel `machine.MachineFout: ...` onder een traceback is hetzelfde in alle versies, alleen de opmaak van de traceback verschilt per versie.
- De Vue-motor (`motor.ts`) en `machine.py` volgen dezelfde regels; de uitkomsten van alle programma's in deze les zijn met `machine.py` nagerekend.
- De machine is verzonnen, geen bestaande processor. Er is hier niets nakijken.
