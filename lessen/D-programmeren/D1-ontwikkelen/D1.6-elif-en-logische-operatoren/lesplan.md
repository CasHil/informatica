# Lesplan D1.6: Meer keuzes: elif, and, or, not

| | |
| --- | --- |
| **Code** | D1.6 |
| **Domein** | D Programmeren, subdomein D1 Ontwikkelen |
| **Eindtermen** | D1 (programmacomponenten ontwikkelen in een imperatieve taal: keuzes met meer takken en samengestelde voorwaarden) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D1.5 Keuzes maken met if en else |
| **Volgende les** | D1.7 Herhalen met while |
| **Voorkennis** | vergelijkingen met `==`, `!=`, `<`, `>`, `<=`, `>=` geven `True` of `False`; `if` en `else` met een ingesprongen blok; de inspringing bepaalt wat bij een blok hoort (D1.5); `input()`, `int()` en `float()` (D1.3); een expressie wordt eerst één waarde (D1.4) |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. bij een keten van `if`, `elif` en `else` en een gegeven invoer het blok **voorspellen** dat draait (toepassen). Je laat het zien door op te schrijven wat er op het scherm komt en in één zin te zeggen waarom de rest van de keten wordt overgeslagen;
2. de uitkomst van een voorwaarde met `and` of `or` **bepalen** (toepassen). Je laat het zien door onder elke vergelijking True of False te schrijven en dan de uitkomst van het geheel;
3. een voorwaarde met `and` of `or` voor een regel in gewone taal **schrijven** (toepassen). Je laat het zien door die voorwaarde op te schrijven, bijvoorbeeld "jonger dan 12 of 65 of ouder".

Waarom dit ertoe doet: echte regels hebben bijna nooit maar twee uitkomsten of maar één voorwaarde. Een cijfer is onvoldoende, voldoende of goed. Je mag naar binnen als je oud genoeg bent en een kaartje hebt. Wie alleen losse ifs kent, schrijft programma's die twee antwoorden tegelijk geven.

De doelen komen op slide 6, na de fout met de kaartjes. De slide toont per doel het werkwoord en het criterium. Dat is een bewuste keuze: de leerlingen hebben dan zelf gezien dat losse ifs niet genoeg zijn, en zelf bedacht dat het programma moet stoppen bij de eerste vraag die klopt.

**Wat deze les bewust niet uitlegt.** De titel van de les noemt ook `not`, en een if in een if hoort inhoudelijk ook bij dit onderwerp. Dat past niet eerlijk in 50 minuten: de les heeft al vier nieuwe ideeën (de keten, de volgorde, `and`, `or`). `not` en een if in een if staan daarom met een korte uitleg op het werkblad (opdracht 5 en 6). Vwo maakt opdracht 5 in de les en opdracht 6 thuis, havo maakt opdracht 5 thuis. De leerdoelen en het exit-ticket vragen er niet naar. D1.7 tot en met D1.9 gebruiken `not` niet; `and` en `or` komen terug in D1.9. Het lesplan van D1.7 heeft geen tijd ingeruimd om opdracht 5 te bespreken: ik zet de antwoorden van opdracht 5 bij het binnenkomen van D1.7 op het bord, de leerlingen kijken zelf na, en ik neem alleen 5c klassikaal door als daar vragen over zijn.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Vraag over `if` en `else`, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4, 5 | Geeft het kaartjesprogramma, daarna de muntsorteerder | Voert het programma met de hand uit, vindt de fout, bedenkt een oplossing |
| 0:09 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:10 | Uitleg stap 1 en voordoen | 7 | Denkt hardop bij de keten met `elif` | Voorspelt het bakje, zegt mee vanaf de tweede munt |
| 0:14 | Controle van begrip | 8 | Wisbordvraag | Schrijft, steekt op |
| 0:16 | Uitleg stap 2 | 9 | De vragen omgewisseld, wisbordvraag | Schrijft de prijs, legt uit |
| 0:19 | Ontdekken en uitleg stap 3 | 10 | Vier bezoekers, daarna de naam `and` | Schrijft per geval ja of nee |
| 0:22 | Ontdekken en uitleg stap 4 | 11 | Vier klanten, daarna de naam `or` | Schrijft per geval ja of nee |
| 0:25 | Voordoen | 12 | Denkt hardop bij `and` in een programma | Kijkt, zegt de uitkomst van links en rechts |
| 0:28 | Controle van begrip | 13 | Wisbordvraag | Schrijft, steekt op |
| 0:30 | Begeleide inoefening | 14 | 1a op het bord, daarna loslaten | Werkblad opdracht 1 |
| 0:35 | Zelfstandig werken | 15 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route, deels op de computer |
| 0:45 | Afsluiting | 16, 17 | Exit-ticket, vooruitblik | Vult briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 7: 4 minuten, met een voorspelling van de klas bij elke munt.

De tijden tellen op tot 50 minuten: 3 + 6 + 1 + 4 + 2 + 3 + 3 + 3 + 3 + 2 + 5 + 10 + 5. De les is vol: vier nieuwe ideeën.

Loopt de les uit: klik op slide 4 de munt 30 snel door (de tweetallen hebben hem al met de hand gedaan), laat de vervolgvraag op slide 9 vervallen en laat bij 1b de rij met 25 vervallen. Is dat niet genoeg, dan kort ik het zelfstandig werken in: havo maakt opdracht 2 dan thuis. Slide 13 en het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit D1.5. Je typt 12. Wat print dit programma?

```python
leeftijd = int(input("Leeftijd? "))
if leeftijd < 12:
    print("kind")
else:
    print("geen kind")
```

Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (`geen kind`). `12 < 12` is False, dus het blok onder `else` draait.
- Wie A (`kind`) kiest, leest `<` als `<=`.
- Wie C (allebei) kiest, denkt dat beide blokken draaien.
- Wie D (niets) kiest, denkt dat het programma stopt bij False.
- Vervolgvraag, mondeling: "Hoeveel wegen heeft dit programma?" Twee. "Vandaag hebben we er meer nodig."
- Ophaalvraag uit een eerdere unit (S.2), mondeling: "Bij de robot van S.2 merkte de robot een fout in je stappenplan niet op. Wat gebeurt er dan als je twee opdrachten in de verkeerde volgorde zet?" Hij voert ze gewoon in die volgorde uit. Dat heb ik straks nodig bij de volgorde van de vragen in een keten (slide 9). Ik geef de beurt willekeurig. Een antwoord als "de robot snapt het zelf wel" laat zien dat de leerling denkt dat de computer de bedoeling kent.
- De opener is een traceervraag. Wie hem fout heeft, kan de keten van vandaag nog niet nalopen: dan teken ik eerst het diagram van D1.5, zie hieronder.

Als het exit-ticket van D1.5 op vraag 2 tegenviel, teken ik hier eerst het diagram van D1.5 (één vraag, twee wegen) op het bord met 12 als balletje.

Daarna de bioscoop (slide 3): die haalt voorkennis van buiten school op. Iedereen kent kaartjes met een kinderprijs en een gewone prijs.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Losse ifs stellen elk hun eigen vraag; je wilt stoppen bij de eerste True (zelf ontdekt) | Het woord `elif` valt pas op slide 5 |
| 1 | 7, 8 | `if`, `elif`, `else` vormen één keten: alleen het blok bij de eerste True draait | Geen if in een if; geen keten zonder `else` |
| 2 | 9 | De volgorde van de vragen doet ertoe | Geen vergelijkingen aan twee kanten (`12 <= x < 18`) |
| 3 | 10 | `and`: alleen True als allebei True zijn (eerst met ja en nee ontdekt) | Geen `and` en `or` door elkaar in één voorwaarde |
| 4 | 11, 12 | `or`: True als er minstens één True is; links en rechts staat een hele vergelijking | Geen `not`, geen voorrang van `and` boven `or`, geen variabelen van het type bool |

**Verbinding:** op slide 12 koppel ik de tabellen van slide 10 en 11 aan de voorwaarde in de code (van weergave naar weergave): de vier rijen worden True and False, en de klas leest de uitkomst in de tabel af.

De woorden: ik zeg de hele les "keten" voor `if`, `elif`, `else` samen, "blok" voor de ingesprongen regels (zoals in D1.5) en "voorwaarde" voor alles tussen `if` of `elif` en de dubbele punt. De vier gevallen van slide 10 en 11 noem ik "de tabel"; het woord waarheidstabel valt alleen op het werkblad van vwo.

**Ontdekken 1: de fout (slide 3 tot en met 5, 6 minuten).**

1. Slide 3. De prijzen: onder de 12 betaal je 5 euro, van 12 tot en met 17 betaal je 8 euro, vanaf 18 betaal je 12 euro. Het programma heeft drie losse ifs. In tweetallen, op het wisbordje, zonder computer: voer het programma met de hand uit voor 30, 15 en 8.
2. Na twee minuten: bordjes omhoog voor 8. Er komen twee regels, `5 euro` en `8 euro`. Ik vraag: "Waarom gaat het bij 30 en 15 goed?" en "Hoe zou jij dit oplossen?" Ik schrijf de voorstellen op het bord.
3. Slide 4. De muntsorteerder met losse ifs. De munt 30 komt langs drie vragen en geeft één regel uitvoer. Voor de munt 8 voorspelt de klas eerst: langs hoeveel vragen komt hij? Langs alle drie, en bij twee is het antwoord True. De klas let op bij welke vragen de munt True krijgt en hoeveel regels er op het scherm komen. Een leerling verklaart waarom de 8 twee regels geeft.
4. Ik vraag: "Welke vraag had Python voor de 8 niet meer hoeven stellen?" Daarna pas slide 5: "Stop bij de eerste True", en de naam `elif`.

Leerlingen stellen bij stap 2 vaak een andere oplossing voor: de tweede vraag strenger maken ("12 of ouder en jonger dan 18"). Die werkt ook. Ik schrijf hem op het bord en kom erop terug bij slide 10: dat is precies `and`. Vragen die helpen: "Wat weet je al over de 8 na de eerste vraag?", "Wat zou een mens aan de kassa doen na het eerste ja?"

**Ontdekken 2: twee voorwaarden in één regel (slide 10 en 11, 6 minuten).**

1. Slide 10. De regel: "Je mag naar binnen als je 16 of ouder bent en een kaartje hebt." Vier bezoekers, één per rij. Per rij schrijft iedereen ja of nee, tegelijk omhoog, dan klik ik.
2. Na de vierde rij: "Wanneer is het antwoord ja?" Alleen als allebei ja zijn. Dan klik 5: dat heet `and`.
3. Slide 11. Een andere regel met dezelfde vier gevallen: "Je krijgt korting met een schoolpas of met een kortingsbon." Rij 1 is de interessante: wie allebei heeft, krijgt ook korting.
4. Na de vierde rij: "Wanneer is het antwoord nee?" Alleen als allebei nee zijn. Dan klik 5: dat heet `or`.

## Voordoen (hardop denken)

**Slide 7, 4 minuten.** Het kaartjesprogramma als keten. Ik wijs eerst aan wat er veranderd is: de tweede `if` is `elif` geworden, de derde is `else` geworden. `elif` heeft een eigen voorwaarde, `else` niet. Ik stel bij elke munt dezelfde twee vragen, zodat de leerlingen het patroon horen:

1. "Wat is de volgende vraag?"
2. "True of False? Bij True stop ik, bij False ga ik door."

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Ik typ 8. In het vakje leeftijd zit 8." |
| 2 | "Wat is de eerste vraag? Is 8 kleiner dan 12?" |
| 3 | "True. Bij True stop ik: dit blok draait, er komt '5 euro' op het scherm. De rest van de keten kijk ik niet meer naar. Python stelt de vraag '8 kleiner dan 18' niet eens." |
| 4 | "Opnieuw, nu typ ik 15." |
| 5 | "Wat is de eerste vraag? Is 15 kleiner dan 12?" |
| 6 | "False. Bij False ga ik door. Wat is de volgende vraag? Is 15 kleiner dan 18?" |
| 7 | "True. Ik stop: '8 euro'. Let op: ik kom alleen bij deze vraag als de eerste False was. In dit bakje komt dus alleen wie 12 of ouder is. Dat staat nergens, de keten regelt het." |
| 8 | "Nu 30." |
| 9 | "Is 30 kleiner dan 12?" |
| 10 | "False, door. Is 30 kleiner dan 18?" |
| 11 | "False, door. Er zijn geen vragen meer. Dan draait het blok onder else: '12 euro'. else vangt alles op wat overblijft." |

Ik loop de code regel voor regel na en noem de waarde van `leeftijd` en van elke vergelijking hardop. Haken leerlingen af (ze noemen bij de munt 15 het verkeerde bakje, of kijken niet meer mee), dan ga ik terug naar de muntsorteerder van slide 4 en laat ik een leerling de munt zelf op het bord laten vallen. Vanaf klik 5 zegt de klas de twee vragen mee. Voor de laatste klik van elke munt voorspelt de klas het bakje. De klas let op welke vragen nog gesteld worden na de eerste True (geen). Een leerling verklaart waarom de munt 15 niet in het eerste bakje komt. Ik benoem expliciet: er draait altijd precies één blok, net als bij `if` en `else`.

**Slide 12, 3 minuten.** De regel van de zaal als programma. Ik typ 17 en nee.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Ik typ 17. Dat wordt een getal." |
| 2 | "Ik typ nee. Dat blijft tekst, daar hoeft geen int() omheen." |
| 3 | "Nu regel 3. Er staan twee vergelijkingen met and ertussen. Ik reken eerst links uit: 17 groter dan of gelijk aan 16, dat is True. Dan rechts: is 'nee' gelijk aan 'ja'? False. Nu staat er True and False. Uit de tabel: and is alleen True als allebei True zijn. Dus False." |
| 4 | "De hele voorwaarde is False. Dan draait het blok onder else: 'Helaas.'" |

Bij klik 3 schrijf ik op het bord `True and False` en daaronder `False`, net zoals een som in D1.4 steeds korter werd. Daarna zeg ik de valkuil hardop: "Ik schrijf niet `leeftijd >= 16 and "ja"`. Links en rechts van and moet een hele vergelijking staan."

## Begeleide inoefening en controle van begrip

Zes momenten waarop iedereen antwoordt, plus de voorkennisvraag. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en geef ik de beurt willekeurig met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken. Bij moment 3 en 4 is elke rij een eigen vraag.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Je typt 9 bij de keten met cijfers. Wat print het programma? | A (`goed`) | 1 | De keten als muntsorteerder op het bord, met 9 en daarna 6 als munt |
| 2 | 9 | De vragen zijn omgewisseld. Wat betaalt een kind van 8? | 8 euro | 1 | Klik 1 tot en met 3 opnieuw, en vragen welke vraag nooit gesteld wordt |
| 3 | 10 | Vier bezoekers: mag hij naar binnen? | ja, nee, nee, nee | 2 | De regel voorlezen met nadruk op "en" |
| 4 | 11 | Vier klanten: krijgt hij korting? | ja, ja, ja, nee | 2 | De twee tabellen naast elkaar op het bord: één ja tegenover één nee |
| 5 | 13 | In `x` zit 7. Welke voorwaarde is True? | B (`x > 5 or x > 10`) | 2 | Onder elke vergelijking van A en B True of False schrijven |
| 6 | 14 | De uitvoer van opdracht 1c bij zaterdag en 19 | `gesloten` | 2 | 1c samen op het bord |

**Begeleide inoefening (slide 14, 5 minuten), werkblad opdracht 1.** Een keten met vier blokken over de temperatuur. Per invoer schrijft de leerling bij elke vraag True, False of "niet gesteld", en daarna de uitvoer.

- 1a (invoer 20): ik vul de rij op het bord in, de klas zegt voor (ik doe, jullie helpen): False, False, True, stoppen. Uitvoer: `lekker`.
- 1b (invoer 5 en 25): in tweetallen (wij doen). Bij 5 is de derde vraag niet gesteld. Bij 25 zijn alle drie de vragen False.
- 1c (een ander programma, met `or`): alleen (jij doet), eerst alleen de rij met zaterdag en 19.
- Daarna op het wisbordje: de uitvoer bij zaterdag en 19. De andere twee rijen van 1c vult de leerling in aan het begin van het zelfstandig werken; vijf minuten is te kort voor alle zes de rijen van opdracht 1.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord B (goed en voldoende): de leerling leest `elif` als een losse `if`. Dit is de fout van de kaartjes: terug naar slide 7, de munt 8.
- Moment 1, antwoord C (voldoende): de leerling zoekt de laatste vraag die klopt, niet de eerste. Antwoord D: denkt dat `else` altijd draait.
- Moment 2, 5 euro: de leerling zoekt de vraag die het best past. Python zoekt de eerste die True is.
- Moment 3, ja bij rij 2 of 3: de leerling vindt één ja genoeg, en leest "en" als "of".
- Moment 4, nee bij rij 1: de leerling leest "of" als "het een of het ander, niet allebei". In Python telt allebei ook.
- Moment 5, antwoord A: alleen naar links gekeken (True and False is False). Antwoord C: alleen naar rechts gekeken. Antwoord D: beide kanten zijn False, of de tekens `<` en `>` zijn omgedraaid gelezen.
- Moment 6, `open`: `or` gelezen als `and`. De winkel is al gesloten als één van de twee klopt.

## Zelfstandig werken

**Slide 15, 10 minuten.** Begin pas als moment 5 en 6 goed gingen. Gingen ze niet goed, doe dan eerst opdracht 1c klassikaal en kort het zelfstandig werken in: iedereen doet dan alleen opdracht 3a en 3b.

De instructie telt mee in de tien minuten en staat ook op de slide:

- Wat: havo opdracht 2 en 3; vwo opdracht 3 en 5.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: tien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 4, daarna 8.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 2 | vastzetting | Acht voorwaarden met `and` en `or`: True of False (papier) | in de les | overslaan |
| 3 | vastzetting (3a, 3b), verdieping (3c, 3d) | Programma: de kaartjes repareren met `elif`, testen op de grenzen, een vierde prijs toevoegen | 3a en 3b in de les, 3c en 3d thuis afmaken | in de les |
| 4 | synthese (4a), verdieping (4b) | Programma met `and`; een bekende fout met `or` opsporen | huiswerk | huiswerk |
| 5 | verdieping | `not`: korte uitleg en drie vragen | huiswerk | in de les |
| 6 | verdieping | Een if in een if tegenover `and` | extra | huiswerk |
| 7 | verdieping | Een voorwaarde met `not` herschrijven (de regels van De Morgan, informeel) | niet | huiswerk |
| 8 | synthese | Programma: schrikkeljaar | extra | extra |

Wie bij moment 5 of 6 fout had, werkt de eerste minuten met mij aan opdracht 3a, de makkelijkste opdracht, en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 vraag ik "Wat is je volgende stap?", bij opdracht 3 en 4 "Hoe controleer je dat?".

Haalbaarheid: de laatste twee rijen van 1c kosten één minuut. Opdracht 2 kost drie minuten. Opdracht 3a en 3b kosten zes minuten (twee woorden veranderen, één voorwaarde weghalen, vijf keer testen). Havo is daarmee klaar met de les. Vwo doet opdracht 3 in zes minuten, inclusief de vierde prijs, en leest en maakt opdracht 5 in drie minuten. Wie eerder klaar is, begint aan het huiswerk (opdracht 4) en maakt daarna opdracht 8.

**Huiswerk.** Havo: opdracht 3c en 3d afmaken, opdracht 4 en opdracht 5, samen ongeveer 25 minuten. Vwo: opdracht 4, 6 en 7, samen ongeveer 30 minuten. Opdracht 3 en 4a zijn op de computer; wie thuis geen Python heeft, schrijft het programma op papier en vult de tabel met de hand in.

Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wat ik veel zie:

- `elif` of `else` laten inspringen, waardoor het bij het blok erboven lijkt te horen (Python meldt een fout);
- een voorwaarde achter `else` zetten;
- `else if` typen in plaats van `elif`;
- aan één kant van `and` of `or` geen hele vergelijking schrijven (`dag == "zaterdag" or "zondag"`). Dat geeft geen foutmelding en is daarom de gevaarlijkste: opdracht 4b gaat erover.

## Afsluiting (exit-ticket)

**Slide 16, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur. Het programma staat op de slide:

```python
if punten >= 20:
    print("goud")
elif punten >= 10:
    print("zilver")
else:
    print("brons")
```

1. In `punten` zit 25. Wat print het programma, en waarom maar één regel? (doel 1, voorspellen; antwoord: `goud`, want de eerste vraag is True en de rest van de keten wordt overgeslagen)
2. True of False: `3 > 5 or 3 < 4` en `3 > 5 and 3 < 4`? (doel 2, bepalen; antwoord: True en False)
3. Schrijf de voorwaarde: jonger dan 12 of 65 of ouder. (doel 3, schrijven; antwoord: `leeftijd < 12 or leeftijd >= 65`)
4. Wat snap je nog niet helemaal?

Na de les noteer ik per antwoord het percentage. Vraag 1: goud … %, zilver of "goud en zilver" … %, anders … %. Vraag 2: True en False … %, andersom … %, anders … %. Vraag 3: `or` met twee hele vergelijkingen … %, `and` … %, rechts geen hele vergelijking … %. Is minder dan 80% goed bij vraag 3, dan laat ik aan het begin van D1.7 de klas eerst één voorwaarde samen opschrijven, namelijk die voor het aftellen (`teller > 0`), voordat ik de eerste slide van D1.7 laat zien. De antwoorden van opdracht 5 (`not`) zet ik bij het binnenkomen op het bord.

Slide 17 is de vooruitblik, in de laatste minuut: je programma kan nu kiezen, maar loopt nog steeds één keer van boven naar beneden. Hoe laat je iets herhalen?

## Differentiatie havo/vwo

- **Havo:** voorwaarden met `and` en `or` uitrekenen (opdracht 2) hoort bij de basis. Het kaartjesprogramma repareren en testen (3a en 3b) gebeurt in de les; de vierde prijs (3c en 3d) en `not` (opdracht 5) zijn huiswerk. Havo hoeft voorwaarden niet te herschrijven.
- **Vwo:** slaat opdracht 2 over, voegt in de les een vierde prijs toe en legt uit waarom de plek in de keten ertoe doet (3c en 3d). Vwo leert `not` in de les (opdracht 5) en redeneert thuis over gelijkwaardige voorwaarden: een if in een if tegenover `and` (opdracht 6), en met een tabel nagaan dat `not (a and b)` hetzelfde is als `not a or not b` (opdracht 7). Dat is de informele versie van de regels van De Morgan, zonder die naam te hoeven kennen.
- **Sneller klaar (beide):** opdracht 8, het schrikkeljaar: drie vergelijkingen met `%`, `and` en `or` in één voorwaarde, met haakjes.
- **Meer steun nodig:** bij opdracht 3 eerst de muntsorteerder van slide 7 natekenen en de munt 8 erlangs laten vallen. Bij opdracht 2 eerst onder elke vergelijking True of False schrijven, daarna pas `and` of `or` toepassen.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Keten | keten | `if`, `elif` en `else` samen, waarvan hoogstens één blok draait | `if leeftijd < 12:` met daaronder `elif` en `else` | Drie losse `if`s onder elkaar |
| Voorwaarde | voorwaarde | Alles tussen `if` of `elif` en de dubbele punt, met als uitkomst True of False | `leeftijd >= 16 and kaartje == "ja"` | `print("5 euro")` |
| and | `and` | True als allebei de kanten True zijn | `3 < 5 and 4 < 5` | `3 < 5 and 4 > 5` (dat is False) |
| or | `or` | True als minstens één kant True is | `3 < 5 or 4 > 5` | `dag == "zaterdag" or "zondag"` (rechts geen hele vergelijking) |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| `elif` is hetzelfde als nog een `if` | Antwoord B bij moment 1 | Eerst de losse ifs met de munt 8 laten voorspellen (slide 4) | Slide 4 naast slide 7: de munt valt door of stopt | Hypothese |
| Python kiest de vraag die het best past | 5 euro bij moment 2 | Het woord "eerste" vaak zeggen: de eerste True wint | Slide 9: de eerste True wint, de rest wordt niet gesteld | Hypothese |
| `else` draait altijd aan het eind | Antwoord D bij moment 1 | Bij slide 7 laten zien dat het else-blok vervaagt als een eerdere vraag True is | Slide 7, munt 8: het else-blok vervaagt | Hypothese |
| "of" betekent: één van de twee, niet allebei | Nee bij rij 1 van moment 4 | Rij 1 van slide 11 eerst laten voorspellen | Slide 11: `or` is True als er minstens één True is | Hypothese |
| Bij `and` is één True genoeg | Ja bij rij 2 of 3 van moment 3; antwoord A bij moment 5 | De regel van slide 10 hardop lezen met nadruk op "en" | Slide 10: één nee is genoeg om buiten te blijven | Hypothese |
| Je hoeft de variabele maar één keer te noemen | Schrijft `dag == "zaterdag" or "zondag"` of `x > 5 and < 10` | Bij slide 12 zeggen dat links en rechts een hele vergelijking staat | Slide 12 en werkblad opdracht 4b | Hypothese |
| Achter `else` hoort een voorwaarde | Schrijft `else leeftijd >= 18:` | Bij slide 7 zeggen: `else` heeft geen eigen vraag | `else` betekent: alles wat overblijft | Hypothese |
| Na een `elif` moet je de vorige vraag herhalen | Schrijft `elif leeftijd >= 12 and leeftijd < 18:` | Slide 7, klik 7 laten zien | Slide 7, klik 7: je komt hier alleen als de vorige False was. Het is niet fout, wel dubbel | Hypothese |
| `else if` werkt ook | Typt `else if` en krijgt een SyntaxError | `elif` als één woord laten typen bij opdracht 3a | In Python is het één woord: `elif` | Hypothese |

## Materiaal

- Unplugged-alternatief: [Dobbelen met booleans](https://www.informaticaunplugged.nl/de-werkvormen/dobbelen-met-booleans/) van Informatica Unplugged (TU Delft en Radboud Universiteit, CC BY-NC-SA 4.0, ongeveer 20 minuten). Gebruik: Yahtzee-achtig spel met regels als NIET (3 OF 6), dient doel 2. Haal de PowerPoint en het werkblad van de site; ze staan bewust niet in deze map.
- Deck: `slides.md` in deze map (`npm run les -- D1.6` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python 3.11 of nieuwer (bijvoorbeeld Thonny) voor opdracht 3 en voor 4, 6 en 8. Deze les toont geen letterlijke foutmeldingen. Wie `else if` typt of een voorwaarde achter `else` zet, krijgt in Python 3.10 en nieuwer `SyntaxError: expected ':'`, in oudere versies `SyntaxError: invalid syntax`.
- Slide 4, 7, 9, 10, 11 en 12 hangen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld.
