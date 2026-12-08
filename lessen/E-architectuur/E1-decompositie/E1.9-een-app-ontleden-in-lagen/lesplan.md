# Lesplan E1.9: Een app ontleden in lagen

| | |
| --- | --- |
| **Code** | E1.9 |
| **Domein** | E Architectuur, subdomein E1 Decompositie |
| **Eindtermen** | E1 (structuur en werking van digitale artefacten uitleggen met de lagen fysiek, logisch en toepassing, hun componenten en de interactie daartussen), A2 (informatica als perspectief: een systeem bekijken met de bril van de lagen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | E1.8 Het web: client, server en HTTP |
| **Volgende les** | E2.1 Wat kan er misgaan? Bedreigingen |
| **Voorkennis** | de drie lagen fysiek, logisch en toepassing (E1.1), het besturingssysteem (E1.4), vertalen naar machinecode (E1.5), pakketjes (E1.6), adressen, DNS en routers (E1.7), verzoek, antwoord en statuscode (E1.8), een functie die een andere functie aanroept en een antwoord terugkrijgt (D1.11) |

**Aansluiting op E1.1 en E1.6.** Deze les blijft bij de drie lagen van E1.1: kabels, radio en chips horen bij de fysieke laag, het besturingssysteem en wat het voor het netwerk doet bij de logische laag, en apps bij de toepassingslaag. E1.6 legde zelf de vier netwerklagen naast die drie: de laag toepassing is de toepassingslaag, transport en internet zijn software in het besturingssysteem (logische laag), en verbinding is wifi of kabel (fysieke laag). Op slide 9 (klik 4) zeg ik dat: HTTP is de afspraak van de laag toepassing, IP die van de laag internet. Routers zijn zelf ook computers met lagen; die teken ik niet uit. **Keuze:** de database van een dienst zit in de toepassingslaag (het is software van de dienst zelf), de schijf is fysiek. Het lesplan en het werkblad zeggen dat expliciet, omdat andere bronnen hem anders indelen. Het begrip stuurprogramma komt uit E1.1.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. de onderdelen van een app op de telefoon en op de server **indelen** in de fysieke, de logische of de toepassingslaag (toepassen). Je laat het zien door bij een berichten-app een onderdeel per laag te noemen;
2. **uitleggen** hoe één actie (een tik) door de lagen reist: omlaag op de telefoon, over het netwerk, omhoog en omlaag op de server, en terug, waarbij een laag alleen met zijn buren praat (begrijpen). Je laat het zien door de lagen op te noemen waar een bericht doorheen gaat;
3. met de lagen **bepalen** in welke laag een storing zit, of welke laag verandert bij een wijziging (toepassen). Je laat het zien door bij "één app doet niets, de rest werkt" de laag te noemen.

Waarom dit ertoe doet: elke app is een stapel van onderdelen op twee computers. Wie ze kan ontleden, ziet waar iets stuk is en wat er verandert bij een update. Het is ook de bril (A2) waarmee we in E2 kijken naar wat er kan misgaan.

De doelen komen op slide 6, na de ontdekking. Dat is een bewuste keuze: de leerlingen zetten eerst zelf de reis van één tik in volgorde en zien daarna dat die reis lagen heeft. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over het besturingssysteem | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4, 5 | Deelt kaartjes uit, laat de reis zien | Zet in tweetallen tien kaartjes in volgorde |
| 0:12 | Leerdoelen | 6 | Benoemt de doelen en het waarom | Luistert |
| 0:13 | Uitleg stap 1, controle 1 | 7, 8 | Ontleedt de rooster-app: onderdelen per laag | Kijkt, beantwoordt controle 1 |
| 0:17 | Uitleg stap 2, controle 2 | 9, 10 | Laat zien wie met wie praat | Voorspelt, beantwoordt controle 2 |
| 0:22 | Uitleg stap 3, controle 3 | 11, 12 | Storingen opsporen met "wat werkt nog wel?" | Voorspelt, beantwoordt controle 3 |
| 0:26 | Begeleide inoefening, controle 4 | 13, 14 | Ik doe, wij doen, jij doet | Werkblad opdracht 1 |
| 0:34 | Zelfstandig werken | 15 | Loopt rond | Werkblad, eigen route |
| 0:46 | Afsluiting | 16, 17 | Exit-ticket met terugblik op E1 | Vult briefje in |

Het langste stuk uitleg achter elkaar is stap 2 op slide 9: 4 minuten, met een voorspelling vooraf en controle 2 erna.

Tijdsom: 3 (voorkennis) + 9 (ontdekken) + 1 (doelen) + 4 (stap 1 en controle 1) + 5 (stap 2 en controle 2) + 4 (stap 3 en controle 3) + 8 (begeleide inoefening met controle 4) + 12 (zelfstandig) + 4 (afsluiting) = 50 minuten.

**Loopt de les uit?** Eerst vervalt slide 11 (storingen met Voorspel): ik doe één voorbeeld mondeling en ga direct naar controle 3. Daarna kort ik het zelfstandig werken in: opdracht 4 (havo) en 5 (vwo) worden huiswerk. Ontdekken en exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit E1.1 en E1.4: waar hoort het besturingssysteem? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (de logische laag).
- Wie A kiest, denkt dat alles wat je niet ziet "fysiek" is. Fysiek is wat je kunt aanraken.
- Wie C kiest, haalt het besturingssysteem en de apps door elkaar: een app doet iets voor jou, het besturingssysteem doet iets voor de apps.
- Wie D kiest, is de drie lagen vergeten: terug naar E1.1.
- Vervolgvraag, mondeling: "En de browser?" (toepassingslaag).
- Tweede vraag, mondeling, uit D1.11: "Een functie roept een andere functie aan. Waar komt het antwoord van de tweede functie terecht?" Goed: bij de functie die haar aanriep, via `return`. Dat is straks de reis omlaag en weer omhoog: elke laag vraagt de laag eronder en krijgt het antwoord terug. Zegt een leerling "op het scherm", dan zeg ik het antwoord en ga ik door.
- Uitkomst van het exit-ticket van E1.8: was minder dan 80% goed bij vraag 2, dan vraag ik mondeling: "Bij een 4xx ligt het aan de vrager en bij een 5xx aan de server. Welke is 404?" (de vrager). Dat kost een halve minuut.
- Ik wacht na elke mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Eén tik reist omlaag, over het netwerk, omhoog en terug (zelf ontdekt) | Nog geen woorden onderdeel en interactie |
| 1 | 7 | Een onderdeel heeft één taak in één laag | Alle onderdelen (processor, werkgeheugen) |
| 2 | 9 | Interactie: lagen praten alleen met hun buren; HTTP en IP als afspraak tussen gelijke lagen | Meer lagen, namen van andere afspraken |
| 3 | 11 | Wat werkt nog wel? Dat wijst de laag aan | Storingen in het netwerk of op de server (alleen op het werkblad) |

**Ontdekken (slide 3 tot en met 5, 9 minuten).**

1. Slide 3: ik deel per tweetal een set van tien kaartjes uit [kaarten.md](kaarten.md), door elkaar. Opdracht: "Je tikt op Morgen in de rooster-app. Leg de kaartjes in de volgorde waarin het gebeurt." 5 minuten. Ik zeg geen woord over lagen.
2. Ik loop rond en luister waar ze twijfelen: bij de pakketjes en bij de server. Vragen die helpen: "Wat moet eerst gebeuren?", "Wie weet wat een rooster is?"
3. Slide 4: ik klik de reis stap voor stap. De klas controleert de eigen volgorde. Na klik 3 vraag ik: "Welke rij komt steeds terug?" Na klik 10: "Wat hebben alle stappen gemeen?"
4. Slide 5: de klas zegt de ontdekking in eigen woorden: omlaag, over het netwerk, omhoog.

De goede volgorde: F, C, H, A, J, D, B, I, E, G.

**Verbinding:** op slide 4 zeg ik dat de reis van de kaartjes de drie lagen van E1.1 volgt (omlaag, over het netwerk, omhoog), en op slide 9 (klik 4) koppel ik HTTP en IP aan E1.6, E1.7 en E1.8 (van vorige lessen naar deze app).

**Demo's (slide 9 en 11).** De klas voorspelt eerst: op slide 9 of de app rechtstreeks met de wifi-chip praat, op slide 11 welke laag het is. Ik zeg waarop ze letten: op slide 9 op wie met wie praat, op slide 11 op wat nog wel werkt. Daarna verklaart een leerling waarom de app de wifi-chip niet zelf bedient.

## Voordoen (hardop denken)

**Slide 7, 3 minuten.** Ik ontleed de rooster-app op de ontleedkaart, één klik per laag. Ik zeg bij elke laag dezelfde drie zinnen: "Wat ziet de gebruiker? Wat regelt de software eronder? Wat kun je aanraken?"

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Ik begin bij wat de gebruiker ziet: de rooster-app, toepassingslaag, die toont het rooster. Daaronder het besturingssysteem: logische laag, het regelt de tik en het netwerk. Onderaan wat je kunt aanraken: het touchscreen en de wifi-chip." |
| 2 | "De server heeft ook drie lagen. Bovenin het server-programma en de database met de roosters. Daaronder een besturingssysteem. Onderaan een netwerkkaart en een schijf." |

Ik maak één keuze hardop: "De database zet ik in de toepassingslaag: hij hoort bij de dienst. De schijf waar de gegevens echt op staan is fysiek, je kunt hem aanraken."

**Slide 9, 4 minuten.** Eerst voorspellen: "Praat de rooster-app rechtstreeks met de wifi-chip?" Dan klikken:

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Op de telefoon vraagt elke laag alleen aan de laag eronder. De app vraagt het besturingssysteem, dat vraagt de wifi-chip. Het antwoord gaat omhoog." |
| 2 | "Op de server precies zo." |
| 3 | "Tussen de twee computers reizen de pakketjes als signalen over kabels en radio, via routers. Een router is zelf ook een computer met lagen; die laten we nu weg." |
| 4 | "Toch praat elke laag in gedachten met zijn tegenhanger: de app met het server-programma in HTTP (de laag toepassing uit E1.6), het besturingssysteem met het besturingssysteem in IP-pakketjes (de laag internet). Dat zijn de afspraken van E1.7 en E1.8." |

**Slide 11, 3 minuten.** Voorspellen: "Welke laag is het?" per rij. Hardop: "Als alle apps stuk zijn, kijk ik onder de apps. Als één app stuk is, kijk ik in die app. Ik vraag me af: wat werkt nog wel?"

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Welk onderdeel hoort in de fysieke laag van de server? | D (de schijf) | 1 | Slide 7, klik 2: "kan ik het aanraken?" per onderdeel |
| 2 | 10 | Wie geeft het verzoek door aan de wifi-chip? | B (het besturingssysteem) | 2 | Slide 9, klik 1, pijlen op het bord |
| 3 | 12 | Rooster-app laadt niet, chat-app wel: waar zoek je? | A (rooster-app of rooster-server) | 3 | Nog een voorbeeld: alle apps stuk, wifi-icoon weg |
| 4 | 14 | Welk onderdeel zit op de server, niet op de telefoon? | C (database met berichten) | 1 | Opdracht 1c klassikaal |

Wat de foute antwoorden betekenen:

- Moment 1, A: de leerling ziet de database als "fysiek" omdat er gegevens in staan; de database is software, de schijf het ding. B of C: de leerling kijkt naar een programma; programma's zijn logisch of toepassing.
- Moment 2, A: de leerling laat een laag over: een app kent geen chips. C: de leerling haalt de server en de telefoon door elkaar. D: het scherm is invoer en uitvoer, geen doorgever.
- Moment 3, B, C of D: de leerling zoekt onder de apps, terwijl die nog werken. Terug naar "wat werkt nog wel?".
- Moment 4, A, B of D: de leerling noemt een onderdeel van de telefoon. Let op wie het toetsenbord of chatvenster kiest.

**Begeleide inoefening (slide 13, 6 minuten), werkblad opdracht 1.** Noor stuurt Sam het bericht Hoi.

- Ik doe (1a, 1 minuut): de toepassingslaag van de telefoon. "Wat ziet Noor? Het chatvenster. Die zet ik in de toepassingslaag."
- Wij doen (1b, 2 minuten): in tweetallen de logische en de fysieke laag van de telefoon.
- Jij doet (1c, 3 minuten): alleen, de drie lagen van de server. Dan controle 4.
- Opdracht 1d (volgorde van de reis) is voor wie sneller klaar is.

## Zelfstandig werken

**Slide 15, 12 minuten.** Alleen starten als moment 3 en 4 goed gingen. Anders eerst 1c klassikaal en de tijd inkorten.

De instructie telt mee in de twaalf minuten en staat ook op de slide:

- Wat: havo opdracht 2, 3 en 4; vwo opdracht 2, 3 en 5.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: twaalf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat huiswerk heet, doe je thuis.
- Klaar: opdracht 3e of opdracht 6.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 2 | vastzetting | Wie vraagt wat aan wie | in de les (a en b) | in de les (alleen a) | 3 (vwo 2) |
| 3 | vastzetting | Waar zit de storing | in de les (a tot en met d) | in de les (a tot en met d) | 4 (vwo 3) |
| 4 | verdieping | Wat verandert er | in de les | extra | 5 |
| 5 | synthese | Eigen app ontleden, database, grenzen van drie lagen | extra | in de les (a en b), c als huiswerk | 7 |
| 6 | synthese | Zelf een app ontleden | huiswerk | huiswerk | 15 |

Havo: 3 + 4 + 5 = 12 minuten. Vwo: 2 + 3 + 7 = 12 minuten. Opdracht 3e is extra. Alles kan op papier: computers zijn niet nodig.

Wie bij moment 3 of 4 fout had, werkt de eerste minuten met mij aan opdracht 1c en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 en 3 vraag ik "Hoe controleer je dat?", bij opdracht 4 en 5 "Wat is je volgende stap?".

**Huiswerk (geschat).** Havo: opdracht 6 (15 minuten) plus wat van opdracht 4 niet af is (3 minuten). Vwo: opdracht 5c (5 minuten) en opdracht 6 (15 minuten).

## Afsluiting (exit-ticket)

**Slide 16, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Noem een onderdeel per laag. (doel 1)
2. Door welke lagen gaat een bericht? (doel 2)
3. Eén app doet niets, de rest werkt. Welke laag? (doel 3: toepassingslaag)
4. Welke les van E1 hielp het meest? (terugblik op E1, geen vast antwoord)

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … %. Vraag 2: goed … %, fout … %. Vraag 3: toepassingslaag … %, andere laag … %, anders … %. Is minder dan 80% goed bij vraag 2 of 3, dan pak ik dat aan het begin van E2.1 zelf kort aan met één mondelinge vraag over de lagen; dat staat niet in het lesplan van E2.1, dus ik reken er een paar minuten voor. Slide 17 kijkt vooruit naar E2: elke laag en elke verbinding is een plek waar iets mis kan gaan. E2.1 is de volgende les en behandelt bedreigingen; versleuteling (ook het https dat in de les voorbijkomt) is E2.2.

## Differentiatie havo/vwo

- **Havo:** het idee en de handeling: een app in lagen zetten en een reis volgen (vastzetting), een storing en een wijziging aan een laag koppelen (verdieping).
- **Vwo:** opdracht 5 (synthese). Een eigen app ontleden, een argument voor en tegen de indeling van de database geven, en bedenken wat drie lagen goed en slecht beschrijven (A2: wat levert de bril op?).
- **Sneller klaar (beide):** opdracht 1d en opdracht 3e.
- **Meer steun nodig:** opdracht 1 met de lagen en de lijst onderdelen erbij, en de animatie van slide 4 als geheugensteun.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Onderdeel | onderdeel | Iets met één taak in één laag | de wifi-chip | "de hele telefoon" |
| Laag | laag | Een groep onderdelen die op dezelfde manier met de rest samenwerken: fysiek, logisch of toepassing | het besturingssysteem in de logische laag | de vier netwerklagen van E1.6 |
| Interactie | praten met de buren | Een laag vraagt alleen de laag eronder of erboven | de app vraagt het besturingssysteem | de app die de wifi-chip rechtstreeks bedient |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een app praat rechtstreeks met de hardware | Antwoord A bij moment 2 | Eerst laten voorspellen (slide 9) | Slide 9, klik 1: elke laag praat met zijn buren | Hypothese |
| Alles wat je niet ziet is "fysiek" | Antwoord A bij de ophaalvraag | Bij elk onderdeel vragen "kan ik het aanraken?" | Fysiek is wat je kunt aanraken | Hypothese |
| Een database is een fysiek onderdeel | Antwoord A bij moment 1 | Database en schijf apart noemen (slide 7) | Database is software, de schijf het ding | Hypothese |
| De server is één ding in plaats van drie lagen | Zet "de server" in één cel | Slide 7 met de server als aparte klik | Slide 7, klik 2: ook de server heeft drie lagen | Hypothese |
| Een storing zit altijd in de app | Antwoord op opdracht 3d | "Wat werkt nog wel?" vooraf zeggen (slide 11) | Wat werkt nog wel? Dit kan ook het netwerk zijn | Hypothese |
| Bij een nieuwe telefoon verandert de server | Antwoord op opdracht 4c | Bij een wijziging eerst vragen welke laag verandert | Alleen de app (de toepassingslaag van de telefoon) is nieuw | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- E1.9` vanuit `tooling/projects/informatica`).
- [Kaartjes](kaarten.md) (dienen doel 2: de klas ontdekt de reis van een tik): één set van tien per tweetal, afdrukken, knippen en schudden.
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften (controlemomenten voor alle drie de doelen), briefjes voor het exit-ticket.
- Computers niet nodig.
- Slide 4, 7, 9 en 11 zijn klikgestuurd: terug klikken en springen werkt. Bedien ze in het venster dat de klas ziet.
- De rooster-app, de berichten-app en alle adressen zijn verzonnen. rooster.example.nl hoort bij het voorbeelddomein example.nl (RFC 2606). Echte apps gebruiken meestal https en vaak andere afspraken dan GET (bijvoorbeeld een open verbinding voor nieuwe berichten); dat laten we weg. Versleuteling is E2.2.
