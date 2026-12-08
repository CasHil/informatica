# Lesplan L1.5: Practicum: je eigen protocol

| | |
| --- | --- |
| **Code** | L1.5 |
| **Domein** | L Netwerken (keuzethema), subdomein L1 Netwerkcommunicatie |
| **Eindtermen** | L1 (beschrijven en analyseren hoe netwerkcomponenten communiceren, schalingseffecten herkennen), D1 (programmacomponenten ontwikkelen) |
| **Niveau** | alleen vwo (verdieping van thema L); havo slaat deze les over |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | L1.4 Wat gebeurt er als het druk wordt? |
| **Volgende les** | L2.1 Adressen en routes |
| **Voorkennis** | een protocol als afspraak over formaat en volgorde (L1.1), bevestigen, time-out en opnieuw sturen (L1.3), verlies door drukte en afremmen (L1.4), pakketjes met stuknummer (E1.6); Python: functies met parameters en return (D1.10, D1.11), lijsten en `for` (D1.13, D1.14), dictionaries (D1.16) |

**Aansluiting op L1.1 tot en met L1.4.** L1.1 voerde het woord protocol in (formaat en volgorde); L1.3 de woorden bevestiging, time-out en opnieuw sturen, met een zender die na een stilte alleen opnieuw stuurt wat onbevestigd is. L1.4 liet zien dat een volle rij pakketjes laat wegvallen en dat afzenders afremmen; het kanaal "druk" van vandaag is die router: hoogstens vier pakketjes per ronde komen door. L1.4 vermeed het woord venster en zei "hoeveel pakketjes de afzender per ronde stuurt". Dat zeg ik ook, en pas bij opdracht 2 geef ik dat aantal de naam **venster**: het aantal pakketjes dat de zender per ronde mag sturen. Het model van L1.3 (alles in één keer sturen, dan wachten) is het begin van dit beeld. TCP (L1.2) is het echte protocol dat dit allemaal doet; dat zeg ik op slide 6 en niet vaker. L2 en L4 komen niet voor. Ik beloof niets over L2.1; de les eindigt zonder vooruitblik.

**Wat het practicum is.** Dit is geen eindopdracht van het thema (dat is L4.3 voor havo en vwo), maar een verdiepend practicum van één les: de leerling schrijft zelf de twee kanten van een protocol, test het honderden keren tegen een gesimuleerd slecht kanaal en kiest met getallen. Voor het schoolexamen is het niet nodig; wie het toch wil laten tellen, kan de beoordeling onder "Zelfstandig werken" gebruiken.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een zender en een ontvanger in Python **schrijven** die een bericht compleet laten aankomen over een kanaal dat pakketjes en bevestigingen kwijtraakt (creëren). Je laat het zien door `test_alles` op wisselvallig 20 van 20 te halen;
2. met de testgetallen (goed aangekomen, rondes, aantal berichten) twee protocollen **vergelijken** en een keuze met getallen onderbouwen (analyseren). Je laat het zien door bij twee testregels het protocol te kiezen en in één zin te zeggen waarom;
3. uit een mislukte test **afleiden** welk deel van het protocol ontbreekt of fout is (analyseren). Je laat het zien door bij een testregel op te schrijven wat er in zender of ontvanger mist.

Waarom dit ertoe doet: een protocol bedenken is makkelijk, een protocol bedenken dat het slechte weer overleeft is het echte werk. Wie zelf een zender en ontvanger schrijft, snapt waarom echte protocollen zoals TCP bevestigingen, time-outs en vensters hebben.

De doelen komen op slide 6, na het dobbelsteenspel. Dat is een bewuste keuze: de leerlingen vinden eerst zelf dat je moet bevestigen en alleen opnieuw moet sturen wat mist, en dat één keer geluk niets bewijst. Daarna zeg ik wat ze ermee gaan doen. De slide toont per doel het werkwoord en het criterium. Elk doel is op hetzelfde niveau gecontroleerd: doel 1 bij controle 4 en mijlpaal M1, doel 2 bij controle 5 en in vraag 2 van het exit-ticket, doel 3 bij controle 2 en in vraag 1.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag, controle 1 | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4, 5 | Legt het dobbelsteenspel uit, loopt rond, schrijft de regels van de klas op het bord | Bedenkt in tweetallen regels, speelt, telt de berichten |
| 0:12 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:13 | Uitleg stap 1 | 7, 8 | Laat het startprotocol zien dat mislukt, controle 2 | Voorspelt, antwoordt op controle 2 |
| 0:16 | Uitleg stap 2 | 9 | Laat de twee functies en de test zien | Opent protocol.py, draait de test, leest de uitkomst |
| 0:18 | Voordoen | 10, 11 | Denkt hardop bij negen klikken, controle 3 | Zegt de volgende stap mee, antwoordt op controle 3 |
| 0:22 | Begeleide inoefening | 12, 13, 14, 15 | Ik doe de ontvanger, wij doen de zender, jij draait de test; controle 4 en 5 | Typt mee, draait de test, schrijft zijn getal op |
| 0:30 | Zelfstandig werken | 16 | Loopt rond, tekent milestones af | Werkblad opdracht 2 en 3 (verdieping: 4) |
| 0:45 | Afsluiting | 17, 18 | Exit-ticket | Vult briefje in |

Totale tijd: 3 (voorkennis) + 9 (ontdekken) + 1 (doelen) + 3 (stap 1) + 2 (stap 2) + 4 (voordoen) + 8 (begeleide inoefening) + 15 (zelfstandig) + 5 (afsluiting) = 50 minuten.

Het langste stuk uitleg achter elkaar is het voordoen op slide 10: 4 minuten, met een voorspelling van de klas bij elke klik.

Dit is een practicumles; daarom is er geen overzichtsslide en wijkt de verdeling af van de gewone les: meer zelfstandig werken en bouwen, minder uitleg.

**Loopt de les uit?** Eerst kort ik de nabespreking van het spel in (slide 5 in één zin). Daarna wordt opdracht 3 van het werkblad (fouten zoeken) huiswerk en doen alleen de snelle leerlingen opdracht 2d. Het voordoen op slide 10 doe ik nooit in minder dan de negen klikken, en het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Opener, een traceervraag uit D1.16, mondeling: ik schrijf `d = {}`, `d[2] = "a"`, `d[2] = "b"`, `print(len(d))` op het bord en vraag wat er wordt afgedrukt. Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Goed: 1, want het tweede `d[2]` overschrijft het eerste. Wie 2 zegt, denkt dat een dictionary alles bewaart; ik laat het stap voor stap zien. Dat gebruik ik bij de ontvanger op slide 12. Daarna één ophaalvraag uit L1.3: er komt geen bevestiging voor pakketje 3. Wat doet de zender? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: C (alleen pakketje 3 opnieuw sturen), zoals in L1.3 (slide 8, het herstel van één kwijt stuk).
- Wie A kiest (eindeloos wachten), denkt dat het pakketje nog komt. Vraag: "Hoe lang dan?"
- Wie B kiest (alles opnieuw), stuurt te veel. Vraag: "Wat kost dat?" Dat getal telt vandaag mee.
- Wie D kiest (stoppen), heeft de bevestiging nog niet als herstelmiddel gezien. Terug naar L1.3 slide 8.
- Bij minder dan 80% goed: ik herhaal in één minuut L1.3 slide 8, het herstel van één kwijt stuk, voor ik het dobbelsteenspel start.
- Na de klik: "Jullie weten dus wat je moet doen als iets kwijtraakt. Vandaag bedenken jullie zelf alle regels, en daarna testen we of ze het slechte weer overleven."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Regels voor zender én ontvanger moeten tegen verlies kunnen, en een protocol beoordeel je niet op één keer (zelf ontdekt) | Nog geen code, nog geen venster |
| 1 | 7 | Zonder bevestiging weet de zender niet wat mist: het startprotocol stuurt één keer en zwijgt | Hoe je het oplost |
| 2 | 9 | Het protocol zijn twee functies, het kanaal is een simulator die twintig keer opnieuw dobbelt | Hoe de simulator werkt |
| 3 | 10 | Bevestig alles wat binnenkomt, ook een tweede keer, en stuur alleen opnieuw wat nog open staat | Het woord venster en de time-out als instelling: die ontdekken de leerlingen zelf in het zelfstandig werken |
| 4 | 15 | Beoordeel eerst op betrouwbaar (x van 20), dan op zuinig (aantal berichten) | Statistiek: twintig keer is genoeg voor een eerlijke vergelijking, meer niet |

**Ontdekken (slide 3 tot en met 5, 9 minuten).** Het dobbelsteenspel in tweetallen. Per tweetal: een dobbelsteen, zes strookjes met nummer en woord (0 Yara, 1 kom, 2 vanavond, 3 om, 4 zeven, 5 uur), twee lege strookjes voor de regels. Een tweetal is zender en ontvanger. Als er een drietal overblijft: de derde dobbelt.

1. **Regels bedenken (2 minuten).** Elk tweetal schrijft op een strookje hoogstens drie regels: wat de zender doet en wat de ontvanger doet. Ik zeg niet welke regels nodig zijn. Eén vaste regel voor iedereen: de zender zegt "klaar" als hij denkt dat alles binnen is.
2. **Spelen (4 minuten).** Elke ronde legt de zender hoogstens drie strookjes in het midden; meer past er niet in de brievenbus. De ontvanger dobbelt voor elk strookje dat hij krijgt: 1 of 2 is kwijt (onder de tafel), 3 tot en met 6 komt aan. De ontvanger mag strookjes terugleggen met nummers (bevestigingen). De zender dobbelt voor elke bevestiging die hij krijgt, ook 1 of 2 is kwijt. Ze tellen alle strookjes en bevestigingen die ze hebben neergelegd. Is het bericht compleet als de zender "klaar" zegt? Zo ja, dan telt het getal; anders is het mislukt.
3. **Nabespreking (slide 5, 3 minuten).** Ik vraag het getal van een paar tweetallen en schrijf op het bord: wie slaagde, wie had de minste strookjes, welke regels ze hadden. Verwacht: nummers en "ontvanger meldt wat binnen is" (alle slagers), "zender stuurt alleen opnieuw wat niet gemeld is" (de zuinigen). Daarna: "Wie heeft geluk gehad? Zou jullie protocol het ook de tweede keer halen?" Dat is de ontdekking: één keer geluk bewijst niets, je moet vaak testen. Dan slide 5: een computer kan het spel twintig keer spelen.

**Verbinding:** op slide 12 en 13 zeg ik bij elke regel code welke klik van slide 10 het is (van animatie naar code), en op slide 10 dat de bevestiging, de time-out en het venster uit L1.3 en L1.4 nu zelf in de code komen.

Ik zeg tot slide 5 niets over bevestigingen, time-outs of vensters. Vragen die helpen: "Wat doet de ontvanger als hij hetzelfde strookje twee keer krijgt?", "Hoe weet de zender dat hij klaar is?", "Waarom legde je er niet gewoon alle zes in?"

## Voordoen (hardop denken)

**Slide 7 (stap 1, drie klikken) en slide 10 (negen klikken, 4 minuten).** Eén klik per denkstap. Voor klik 1 van slide 10 vraag ik de klas: "Wat ziet de zender als er in ronde 2 niets terugkomt?"

Slide 7 (het startprotocol), kort:

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "De zender stuurt alle zes de woorden en doet dan niets meer. Kijk wat er onderweg gebeurt." |
| 2 | "Twee woorden zijn kwijt: 1 en 4. De ontvanger zegt niets, dus de zender weet van niets." |
| 3 | "Ook na honderd rondes blijft dit bericht gaten houden. Vraag: wat mist er in dit protocol?" Dan slide 8 (controle 2). |

Slide 10 (met bevestigingen):

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Ronde 1. Alles is open, dus de zender stuurt alle zes." |
| 2 | "Binnen zijn 0, 2, 3 en 5. De ontvanger bevestigt ze alle vier. De bevestiging van 3 raakt kwijt." |
| 3 | "Ronde 2. De zender heeft ok voor 0, 2 en 5. Open blijven 1, 3 en 4, en alleen die stuurt hij opnieuw. Van 3 weet hij niet dat het al binnen was." |
| 4 | "Weer verlies: 4 raakt kwijt. De ontvanger had 3 al, maar bevestigt toch. Nu komt die bevestiging wel aan." |
| 5 | "Ronde 3. Alleen 4 staat nog open. De zender stuurt één pakketje." |
| 6 | "4 is binnen. Het bericht is compleet, maar de zender weet het nog niet: de bevestiging raakt kwijt." |
| 7 | "Ronde 4. Voor 4 kwam niets terug. De zender weet niet of het pakketje of de bevestiging kwijt is. Hij stuurt 4 nog eens." |
| 8 | "De ontvanger krijgt 4 voor de tweede keer. Moet hij zeggen: dat had ik al? Nee: hij bevestigt gewoon opnieuw, want zijn eerste bevestiging was misschien kwijt." |
| 9 | "Ronde 5. Niets staat meer open. Nu pas zegt de zender: klaar. Negentien berichten voor zes woorden." |

De klas voorspelt bij elke klik wat de zender ziet en let op wat open blijft staan. Na klik 8 verklaart een leerling waarom de ontvanger het dubbele pakketje toch bevestigt.

Na klik 9: "Twee regels samengevat: de ontvanger bevestigt alles wat binnenkomt, ook een tweede keer. De zender stuurt alleen wat nog niet bevestigd is."

**Slide 12 en 13, in de begeleide inoefening.** Ik loop de code regel voor regel na en noem de waarden hardop. Haakt een leerling af, dan ga ik terug naar de klik van slide 10 die bij de regel hoort en laat ik hem de waarden van `binnen`, `bevestigingen` en `open` zeggen. Daar denk ik hardop bij de code: "De ontvanger krijgt een lijst pakketjes. Voor elk pakketje bewaar ik het woord onder zijn nummer. Een tweede keer overschrijft hetzelfde nummer, dat kan geen kwaad. En dan zet ik het nummer in de lijst bevestigingen." En bij de zender: "Eerst haal ik weg wat bevestigd is. Dat moet met `if nummer in open`, want een bevestiging kan twee keer komen. Dan kijk ik of er nog iets open staat: zo niet, klaar. En wat open staat, stuur ik."

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | Geen bevestiging voor pakketje 3: wat doet de zender? | C (alleen 3 opnieuw) | voorkennis | L1.3 slide 8 in één minuut herhalen |
| 2 | 8 | Wat ontbreekt in het startprotocol? | B (bevestigen en opnieuw sturen) | 3 | Slide 7 klik 2 nog eens: wat weet de zender? |
| 3 | 11 | Pakketje 4 komt voor de tweede keer. Wat doet de ontvanger? | D (opnieuw bevestigen) | 1 | Slide 10, klik 6 tot 8 nog eens: wat was er met de bevestiging? |
| 4 | 14 | Draai test_alles. Schrijf op: goed aangekomen bij wisselvallig | 20 van 20 | 1 | Naast de leerling zitten: ontvanger nog zonder `return`? |
| 5 | 15 | Twee protocollen op "druk": welke kies je? | A (Q: even snel, zuiniger) | 2 | Eerst "goed aangekomen" vergelijken, dan het aantal berichten |

**Begeleide inoefening (slide 12 tot en met 15, 8 minuten), werkblad opdracht 1.**

- Slide 12, ik doe (2 minuten): ik schrijf de ontvanger in protocol.py; leerlingen typen mee. Eén regel is nieuw: `bevestigingen.append(nummer)`.
- Slide 13, wij doen (3 minuten): de zender. Ik laat de klas de volgorde zeggen (eerst weghalen, dan klaar-check, dan sturen) en schrijf de regels; leerlingen typen mee. Opstartproblemen (Thonny, bestanden niet in dezelfde map) los ik nu op, niet later.
- Slide 14, jij doet (2 minuten): iedereen draait `test_alles`. Ik vraag het getal bij wisselvallig op het wisbordje (controle 4). Verwacht: 20 van 20.
- Slide 15 (1 minuut): controle 5, de twee testregels vergelijken.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A: wacht tot het vanzelf komt. Vraag wie het pakketje dan stuurt.
- Moment 1, antwoord B: stuurt alles opnieuw. Dat werkt, maar kost veel; het getal komt straks terug.
- Moment 2, antwoord A: denkt dat de nummers ontbreken. Ze staan er wel: de nummers zijn er al, maar niemand meldt wat binnen is.
- Moment 2, antwoord C: denkt dat sneller sturen helpt. Zonder bevestiging weet de zender niet wat mist.
- Moment 2, antwoord D: denkt dat het kanaal te slecht is. Een protocol moet juist met een slecht kanaal werken.
- Moment 3, antwoord A: negeert het dubbele pakketje. Dan blijft de zender wachten op een bevestiging die nooit meer komt.
- Moment 3, antwoord B: denkt dat het woord twee keer in het bericht komt. Het nummer zorgt ervoor dat het één plek krijgt.
- Moment 3, antwoord C: wil alles weggooien. Zie het nummer als sleutel: hetzelfde nummer overschrijft zichzelf.
- Moment 4, getal 0 van 20 op alle kanalen behalve rustig: de ontvanger geeft geen lijst terug of de zender wist `open` niet bij. Kijk naar de `return`.
- Moment 4, foutmelding `TypeError: 'NoneType' object is not iterable`: een functie geeft niets terug (geen `return`). De melding is zo in alle versies vanaf Python 3.8.
- Moment 5, antwoord B: denkt dat meer berichten betrouwbaarder is. Beide zijn 20 van 20.
- Moment 5, antwoord C: denkt dat "goed aangekomen" alleen telt. Dat is eerst, dan telt het aantal berichten.
- Moment 5, antwoord D: wil meer testen. Twintig runs is hier genoeg; het verschil is groot.

## Zelfstandig werken

**Slide 16, 15 minuten.** Begin pas als moment 4 en 5 goed gingen. Gingen ze niet goed, neem dan opdracht 1c klassikaal en kort het zelfstandig werken in tot 10 minuten (opdracht 2d en 3 vervallen). De instructie telt mee in de minuten en staat ook op de slide:

- Wat: basis opdracht 2 en 3; verdieping opdracht 2 en 4. De mijlpalen M1 tot en met M3 staan op de slide.
- Hoe: in het tweetal dat ik heb samengesteld, met twee rollen: de bestuurder typt en zegt wat hij doet, de navigator denkt mee en let op fouten. Ze wisselen elke vijf minuten. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond. Ik zeg erbij waarom ik de tweetallen zo samenstel: zo helpen een snellere en een minder snelle leerling elkaar.
- Hoe lang: vijftien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik teken de mijlpalen af tijdens het rondlopen. Wat huiswerk heet, doe je thuis.
- Klaar: opdracht 5.

Elke leerling heeft protocol.py al open; opstarten kost dus geen tijd meer. Mijlpalen die ik aftrek: **M1** wisselvallig 20 van 20 (klaar uit de begeleide inoefening, ik teken het onderweg af), **M2** druk 20 van 20 met minder dan 40 berichten, **M3** (verdieping) ver weg 20 van 20 met minder dan 40 berichten.

| Opdracht | Soort | Inhoud | Basis | Verdieping | Minuten |
| --- | --- | --- | --- | --- | --- |
| 2a, 2b | verdieping | Op "druk": eerst meten, dan een venster toevoegen (3 regels) | in de les | in de les | 4 |
| 2c | synthese | Tabel invullen voor venster 1 tot en met 8 (een lus) | in de les | in de les | 3 |
| 2d | verdieping | Beste venster kiezen en uitleggen | in de les | in de les | 2 |
| 3 | verdieping | Drie mislukte tests lezen en de fout benoemen | in de les | huiswerk | 4 |
| 4 | synthese | Time-out op "ver weg": M3 | huiswerk | in de les | 10 (verdieping), 12 (thuis) |
| 5 | synthese | Eén instelling voor alle vier de kanalen, en een eigen kanaal bedenken | extra | huiswerk | 10 (thuis) |

Telt per route: basis 4 + 3 + 2 + 4 = 13 minuten, plus 2 voor tekenen en oplossen van fouten; verdieping 4 + 3 + 2 + 10 = 19 minuten, dus de verdieping start opdracht 4 in de les en maakt hem thuis af. Realistisch is dat niet iedereen in de basisroute opdracht 2c in drie minuten doet: de eerste test na elke wijziging duurt een seconde, het typen van de lus is het werk.

Wie bij moment 4 of 5 onder de balk bleef, werkt de eerste minuten met mij aan opdracht 1c en gaat daarna zelfstandig verder. Ik geef opmerkingen over de aanpak, geen cijfer: bij opdracht 2 vraag ik "Wat is je volgende stap?", bij 3 en 4 "Hoe controleer je dat?".

**Huiswerk:** basis opdracht 4 (ongeveer 12 minuten); verdieping de rest van 4, opdracht 3 en opdracht 5 (ongeveer 20 minuten). Opdracht 5 is voor wie klaar is extra.

**Beoordeling (alleen als je het practicum wilt laten tellen).** Op protocol.py en de antwoorden op het werkblad:

| Onderdeel | Niveau 1 | Niveau 2 | Niveau 3 | Gewicht |
| --- | --- | --- | --- | --- |
| Betrouwbaar | rustig en wisselvallig 20 van 20 | ook druk 20 van 20 | alle vier de kanalen 20 van 20 | 40% |
| Zuinig | geen vergelijking met getallen | venster gekozen met de tabel | venster en time-out gekozen met getallen | 30% |
| Redeneren | benoemt een fout niet | benoemt de fout uit de testregel | legt ook uit waarom een te grote of te kleine instelling kost | 20% |
| Code leesbaar | namen en volgorde onduidelijk | duidelijke namen | duidelijke namen en korte opmerkingen | 10% |

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten, slide 18 sluit af.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. In een test komt "wisselvallig: goed aangekomen 0 van 20". Noem één ding dat in het protocol kan ontbreken. (doel 3, antwoord: bevestigingen, of opnieuw sturen)
2. Protocol P: 20 van 20, 51,0 berichten. Protocol Q: 20 van 20, 33,6 berichten, even snel. Welk kies je en waarom? (doel 2, antwoord: Q)
3. Wat snap je nog niet helemaal?

Doel 1 is gecontroleerd in moment 4 (iedereen schrijft zijn getal) en door milestone M1 op het werkblad. Na de les noteer ik per vraag het percentage. Vraag 1: bevestigingen of opnieuw sturen … %, "het kanaal is slecht" of "Python" … %. Vraag 2: Q met reden … %, P … %. Bij antwoorden als "het kanaal is slecht" of "Python" laten zien dat de leerling de testregel niet kan lezen; die leerling begint de volgende keer met opdracht 3. Er is geen vaste volgende les die hierop voortbouwt (havo slaat deze les over): ik gebruik de percentages om te zien of vwo de testregel kan lezen.

## Differentiatie havo/vwo

- **Havo:** slaat deze les over. Het thema loopt zonder deze les door naar L2.1.
- **Vwo, basis:** opdracht 2 (bevestigen, venster) en 3 (fouten lezen). Dat zijn de milestones M1 en M2.
- **Vwo, verdieping:** opdracht 4 (time-out op een kanaal waar de bevestiging drie rondes onderweg is) en opdracht 5 (één instelling voor alle kanalen, en een eigen kanaal bedenken). Hier ontdekken ze zelf dat de beste time-out volgt uit de reistijd van een pakketje plus de bevestiging, en dat een instelling die op het ene kanaal goed is, op het andere duur of traag is.
- **Sneller klaar (beide):** opdracht 5.
- **Meer steun nodig:** de ontvanger en de zender van slide 12 en 13 staan ook op het werkblad; wie vastloopt, mag opdracht 1 afkijken van het bord en daarna zelf opdracht 2a beginnen.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Bevestiging | bevestiging | Een bericht van de ontvanger dat een pakketje is aangekomen | `bevestigingen.append(nummer)` | Het pakketje zelf |
| Venster | venster | Het aantal pakketjes dat de zender per ronde mag sturen | Venster 4: hoogstens vier per ronde | Het aantal plekken in de rij van de router |
| Time-out | time-out | Het aantal rondes dat de zender wacht voor hij opnieuw stuurt | Time-out 3 op "ver weg" | De duur van de hele test |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Als het één keer lukt, is het protocol goed | Leerling stopt na één test | Eerst het spel: één keer geluk bewijst niets (slide 5) | De test draait twintig keer; laat zien dat 14 van 20 mogelijk is bij een protocol dat te vroeg "klaar" zegt | Hypothese |
| Een tweede pakketje met hetzelfde nummer kun je negeren | Moment 3, antwoord A | Slide 10 laten voorspellen wat er met de bevestiging gebeurt | Slide 10, klik 6 tot 8: de eerste bevestiging was kwijt | Hypothese |
| De ontvanger hoeft alleen nieuwe pakketjes te bevestigen | Testuitkomst: 0 van 20 op wisselvallig | Opener met `d[2]` (slide 2): hetzelfde nummer overschrijft zichzelf | Opdracht 3a: de zender blijft eindeloos wachten | Hypothese |
| Meer sturen is veiliger | Moment 5, antwoord B | Eerst "goed aangekomen" vergelijken, dan het aantal berichten | Beide zijn 20 van 20; het kost 51 tegen 34 berichten | Hypothese |
| `remove` mag altijd | `ValueError: list.remove(x): x not in list` op "ver weg" | Op slide 13 zeggen dat een bevestiging twee keer kan komen | Eerst `if nummer in open` | Hypothese |
| Het venster maakt het sneller | Venster 1 tot 4 is trager | De tabel van opdracht 2c laten voorspellen | Venster 4 en groter: even snel, maar hoe groter, hoe meer berichten | Hypothese |
| Een lange time-out is veilig | Time-out 5 | Opdracht 4c eerst laten voorspellen | Het kost rondes: 16,0 in plaats van 11,2 | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- L1.5` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- In `materiaal/`: [kanaal.py](materiaal/kanaal.py) (de simulator, niet aanpassen) en [protocol.py](materiaal/protocol.py) (het beginbestand). Zet beide in de leeromgeving of op een gedeelde schijf klaar, in dezelfde map voor elke leerling. Python 3.11 of nieuwer; Thonny is een voorbeeld, elke editor volstaat. Er staat geen versieverschil in de foutmeldingen die in de les voorkomen (`TypeError: 'NoneType' object is not iterable` en `ValueError: list.remove(x): x not in list`).
- Nieuw in de code: `lijst.remove(x)` (haalt x uit een lijst) staat in geen eerdere D-les; leg het op slide 13 in één zin uit. `import` en `from kanaal import ...` komen uit D1.21; `dict.get` uit D1.16; `break` en `continue` uit D1.7.
- Het dobbelsteenspel (slide 3 tot en met 5) dient doel 1 en 2: de leerlingen ontdekken dat je moet bevestigen en dat één keer geluk niets bewijst. De simulator `kanaal.py` dient doel 2 en 3.
- Per tweetal: een dobbelsteen, zes strookjes met 0 Yara, 1 kom, 2 vanavond, 3 om, 4 zeven, 5 uur en twee lege strookjes. Wisbordjes en stiften, briefjes voor het exit-ticket.
- De vier kanalen in de simulator: **rustig** (niets kwijt), **wisselvallig** (30% van de pakketjes en 30% van de bevestigingen kwijt), **druk** (20% kwijt en hoogstens vier pakketjes per ronde komen door), **ver weg** (20% kwijt, en een pakketje en een bevestiging doen er elk een ronde langer over). Een ronde: de zender stuurt, het kanaal laat door, de ontvanger bevestigt, het kanaal laat door, en de bevestiging komt aan het begin van de volgende ronde (bij "ver weg" twee rondes later).
- Een test draait twintig keer met vaste dobbelzaden 1 tot en met 20. Dat maakt de uitkomst herhaalbaar: twee leerlingen met hetzelfde protocol krijgen dezelfde getallen. Getallen van een afwijkende maar goede oplossing mogen een paar tienden verschillen.
- Echte protocollen doen hetzelfde, maar slimmer: TCP bevestigt, heeft een time-out en een venster dat groeit en krimpt. Dit model is een sterke vereenvoudiging (vaste rondes, vaste verliesfractie, geen echte tijd). Het is een leermodel, geen meting van het echte internet. Tip: bekijk vooraf welke woorden jouw schoolboek gebruikt voor venster en time-out.
- Slide 7 en 10 zijn click-driven (`<Ronden>`): klik in het venster dat de klas ziet; terug en springen werkt.
