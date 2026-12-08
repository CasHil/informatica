# Lesplan I1.2: Waarnemen, leren, redeneren, handelen

| | |
| --- | --- |
| **Code** | I1.2 |
| **Domein** | I Cognitive computing, subdomein I1 Intelligent gedrag |
| **Eindtermen** | I1 (de processen beschrijven die nodig zijn voor intelligent gedrag) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | I1.1 Wat noemen we intelligent? |
| **Volgende les** | I2.1 Regels schrijven of laten leren |
| **Voorkennis** | de test voor intelligent gedrag, programma met vaste regels tegenover AI, cognitive computing (I1.1); functies met parameters en return (D1.10, D1.11); if en rekenen (D1.4, D1.5); lijsten met sum en len (D1.13, D1.14) |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. de vier processen waarnemen, leren, redeneren en handelen **noemen** en bij elk omschrijven wat het doet (begrijpen). Je laat het zien door bij elk proces één zin op te schrijven (opdracht 1, exit-ticket 1);
2. bij een voorbeeld **aanwijzen** welk proces het is (toepassen). Je laat het zien door bij situaties het proces op te schrijven (controle 1, 2 en 4, opdracht 2);
3. **uitleggen** waarom een fout bij waarnemen het hele gedrag beïnvloedt (begrijpen; de processen vormen een lus, dus alles erna bouwt erop voort). Je laat het zien door in één zin op te schrijven wat er misgaat als waarnemen een fout geeft (controle 3, exit-ticket 3).

Waarom dit ertoe doet: als je later zelf een systeem bouwt, bouw je deze vier delen. Weet je waar het misgaat, dan weet je waar je moet zoeken. Het sluit aan op I1.1: daar zag je dát gedrag intelligent kan zijn, nu hoe het systeem dat voor elkaar krijgt.

De doelen komen op slide 5, na de ontdekking. De leerlingen vinden de vier groepen eerst zelf in hun eigen stappenlijstjes. De doelen-slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Test uit I1.1, wisbordjes | Schrijft een letter, steekt op |
| 0:04 | Ontdekken | 3, 4 | Vraag over de auto, stappen ophalen, groeperen | Schrijft stappen, ordent mee |
| 0:12 | Leerdoelen | 5 | Noemt de doelen en het waarom | Luistert |
| 0:13 | Uitleg stap 1 en 2 | 6, 7, 8 | Waarnemen en leren, controle 1 | Wisbordje |
| 0:18 | Uitleg stap 3 en 4 | 9, 10, 11 | Redeneren en handelen, controle 2 | Wisbordje |
| 0:23 | Voordoen | 12, 13 | Code lezen, hardop denken bij één ronde | Zegt het proces, rekent mee |
| 0:30 | Controle van begrip | 14 | Controle 3 | Wisbordje |
| 0:33 | Begeleide inoefening | 15 | Opdracht 1: ik doe, wij doen, jij doet | Vult werkblad in |
| 0:38 | Zelfstandig werken | 16 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:45 | Afsluiting | 17 | Exit-ticket | Vult briefje in |
| 0:49 | Vooruitblik | 18 | Zegt wat er volgende les komt | Luistert |

Samen: 4 + 8 + 1 + 5 + 5 + 7 + 3 + 5 + 7 + 4 + 1 = 50 minuten.

Het langste stuk uitleg achter elkaar is het voordoen op slide 12 en 13: 7 minuten, waarin de klas bij elke functie het proces zegt en vanaf klik 2 de som.

Loopt de les uit: sla de codeslide (12) over en laat de lus (slide 13, klik 5) vervallen. Kort het zelfstandig werken in, opdracht 3 en 4 worden dan huiswerk. Het exit-ticket vervalt nooit.

## Voorkennis activeren

**Slide 2, 4 minuten.** Wat is de test voor intelligent gedrag (I1.1)? Iedereen schrijft een letter en steekt op mijn teken tegelijk op.

- Goed antwoord: A (Wat doet het bij iets nieuws?).
- B (Hoe snel is het?): de leerling verwart snel met slim.
- C (Hoeveel regels heeft het?): de leerling denkt aan een programma met vaste regels.
- Mondelinge vervolgvraag: noem een programma met vaste regels en een AI-systeem uit vorige les (lift, foto-app).
- Tweede vraag, mondeling, uit D1.13 (een eerdere unit): "Wat geeft `sum([30, 45]) / len([30, 45])` terug?" Goed: 37.5 (75 gedeeld door 2). Ik wacht minstens drie seconden, kies de leerling met een naamstokje en laat een tweede leerling het antwoord in eigen woorden herhalen. Wie hier afhaakt, kan de code van slide 12 straks niet lezen: ik loop dan `sum` en `len` kort samen na. Het gemiddelde komt vandaag terug bij leren.

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | Gedrag valt uiteen in vier soorten werk (zelf gevonden) | Nog geen namen vooraf |
| 1 | 6 | Waarnemen: signaal wordt betekenis | Hoe herkennen werkt (neuraal netwerk, I2.3) |
| 2 | 7 | Leren: kennis uit ervaring, gedrag verandert | Hoe leren precies gaat (I2.1 en verder) |
| 3 | 9 | Redeneren: besluit uit wat je ziet en weet | Rekenen met kansen |
| 4 | 10 | Handelen, en de lus terug naar waarnemen | Robots en besturing |

**Ontdekken (slide 3 en 4, 8 minuten).**

1. Slide 3: de vraag "Een auto ziet een fietser. Wat gebeurt er in de auto?" Iedereen schrijft in één minuut stappen op kladpapier.
2. Drie of vier leerlingen lezen voor, ik schrijf op het bord zonder te ordenen.
3. De klas groepeert stappen die op elkaar lijken.
4. Slide 4: per klik één vak. "Welke stappen van het bord horen hier?" Het vak "leren" blijft meestal leeg op het bord. Daar vraag ik: "Hoe weet de auto dat het een fietser is?"
5. De vier namen noem ik pas bij slide 4, na het groeperen.

**Verbinding:** op slide 12 en 13 koppel ik elke functie in de code aan een van de vier processen van slide 6 tot en met 10 (van code naar de vier processen), en op slide 4 zet ik de vier processen naast het lijstje dat de klas zelf schreef.

Bij de demo op slide 13 voorspelt de klas elke som vóór ik klik. Ze let op welk proces bij elke klik werkt, en bij klik 5 verklaart een leerling waarom het gedrag morgen anders is zonder dat de code veranderde.

## Voordoen (hardop denken)

**Slide 12 en 13, 7 minuten.** Eerst de code lezen (slide 12): per klik één functie, de klas zegt vóór ik klik welk proces het is. Dan één ronde (slide 13). Eén klik per denkstap:

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Ik begin bij wat er binnenkomt. De sensor geeft 1850. Dat zegt me niets. Gedeeld door 100 is 18,5 graden. Nu weet ik hoe koud het is." |
| 2 | "Wat weet ik over jou? Vijf dagen: 30, 45, 60, 30 en 45 minuten na vijf uur. Samen 210, gedeeld door 5 is 42. Dat is wat ik geleerd heb." |
| 3 | "Nu combineer ik. Het is 18,5, kouder dan 20. Het is 15 minuten na vijf. Opwarmen duurt 30 minuten. 42 min 30 is 12. 15 is later dan 12, dus ik moet nu aan." |
| 4 | "En dan doe ik het: ketel aan." |
| 5 | "Morgen komt er een dag bij. Dan is mijn gemiddelde anders. Bij 90 erbij wordt het 50, dan zet hij de ketel om 15 nog niet aan. Het gedrag veranderde, zonder dat iemand de code aanpaste." |

Vanaf klik 2 laat ik de klas de som zelf zeggen vóór ik klik.

Bij de code (slide 12) loop ik de functies regel voor regel na en noem ik de waarden hardop: "`ruw` is 1850, gedeeld door 100 is 18,5." Haken leerlingen af (de ophaalvraag over `sum` en `len` ging mis, of controle 1 of 2 valt tegen), dan reken ik de eerste functie op het bord uit met dezelfde getallen voordat ik verder ga.

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment antwoordt iedereen tegelijk op een wisbordje en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Spamfilter wordt beter als jij berichten aanwijst: welk proces? | B (leren) | 2 | Slide 7: "met meer ervaring gedraagt het zich anders" |
| 2 | 11 | Navigatie-app vindt route 2 vijf minuten korter: welk proces? | C (redeneren) | 2 | Eén extra voorbeeld op het bord |
| 3 | 14 | Sensor meet 10 graden te hoog: wat gaat mis? | D (alles erna) | 3 | Slide 13 klik 1 en 3 opnieuw, met 28,5 graden |
| 4 | 15 | "Het bericht gaat naar de spammap": welk proces? | handelen | 1 en 2 | Opdracht 1, handelen klassikaal |

Wat de foute antwoorden betekenen:

- Moment 1, A: de leerling kijkt naar het lezen van het bericht. C: de leerling denkt dat een besluit nemen verbeteren is.
- Moment 2, D: de leerling ziet de uitkomst als handelen. Handelen is pas het sturen of tonen. A: lezen van wegdata en vergelijken van routes door elkaar.
- Moment 3, B: de leerling ziet de fout alleen waar hij ontstaat. A: de leerling denkt dat de lus fouten vanzelf herstelt; hier blijft de ketel uit, dus verandert er niets aan wat de sensor ziet.
- Moment 4, redeneren: besluit en uitvoering door elkaar.

Doel 1 wordt gecontroleerd bij moment 4 (de vier namen in opdracht 1) en in het exit-ticket.

**Begeleide inoefening (slide 15, 5 minuten), werkblad opdracht 1.** Het spamfilter in vier processen. Waarnemen doe ik voor, leren doen we samen in tweetallen, redeneren en handelen doet iedereen alleen. Daarna moment 4.

## Zelfstandig werken

**Slide 16, 7 minuten.** Begin pas als moment 1 tot 4 goed gingen. Gingen ze niet goed, doe dan eerst opdracht 1 handelen klassikaal en kort de tijd in.

De instructie telt mee in de zeven minuten en staat ook op de slide:

- Wat: havo opdracht 2 en 3; vwo opdracht 2 en 4.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: zeven minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat je niet afkrijgt, en opdracht 5, doe je thuis.
- Klaar: opdracht 5.

| Opdracht | Soort | Inhoud | Havo | Vwo | Tijd |
| --- | --- | --- | --- | --- | --- |
| 2 | vastzetting | Welk proces is dit? Zes situaties | in de les | in de les | 4 min |
| 3 | vastzetting | De thermostaat nalopen met de hand | in de les | overslaan | 3 min |
| 4 | verdieping | Wat gaat er mis? | extra | a en b in de les, c huiswerk | 3 min in de les |
| 5 | synthese | Het programma op de computer | huiswerk | huiswerk | 15 min (inclusief opstarten) |

Huiswerk: havo ongeveer 15 minuten (opdracht 5), vwo ongeveer 25 minuten (opdracht 4c en 5). Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wie bij moment 1 tot 4 onder de balk zat, werkt de eerste minuten met mij aan de makkelijkste opdracht (opdracht 2) en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 en 3 vraag ik "Wat is je volgende stap?", bij 4 "Hoe controleer je dat?".

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Noem de vier processen en zeg bij elk wat het doet. (doel 1)
2. Welk proces is "een camera zet pixels om in een persoon"? (doel 2, antwoord: waarnemen)
3. Wat gaat er mis als waarnemen een fout geeft? (doel 3)

Na de les noteer ik per vraag het percentage. Vraag 1: goed … %, fout … %. Vraag 2: goed … %, fout … %. Vraag 3: goed … %, fout … %. Is minder dan 80% goed bij vraag 1, dan neem ik in I2.1 bij de eerste wisbordvraag (welk proces verandert wat een systeem weet?) extra tijd om het verschil tussen leren en redeneren uit te leggen.

Slide 18 is de vooruitblik: leren was één van de vier. Hoe laat je een systeem leren, en waarom schrijf je dat niet gewoon als regels?

## Differentiatie havo/vwo

- **Havo:** de processen herkennen en de thermostaat met de hand nalopen (opdracht 2 en 3). Het gemiddelde als eenvoudige vorm van leren.
- **Vwo:** opdracht 4: een fout bij waarnemen laten doorwerken, de zwakte van een gemiddelde benoemen, en het verschil tussen leren vooraf en tijdens het gebruik met voordeel en risico.
- **Sneller klaar (beide):** opdracht 5, het programma draaien en aanpassen.
- **Meer steun nodig:** opdracht 2 a en b en de uitleg-slides 6 tot 10, waar de vier definities staan.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Signalen bruikbaar maken | waarnemen | Ruwe signalen omzetten in iets bruikbaars | Sensor `1850` wordt `18.5` graden | Besluiten of de ketel aangaat |
| Beter worden door ervaring | leren | Kennis halen uit voorbeelden, zodat het gedrag verandert | Het gemiddelde van de aankomsttijden | Een vaste regel die een mens schreef |
| Een besluit afleiden | redeneren | Uit wat je ziet en weet een besluit afleiden | Koud en bijna tijd: ketel aan | De ketel echt aanzetten |
| Iets doen in de wereld | handelen | De uitkomst uitvoeren, waarna het systeem opnieuw waarneemt | De ketel gaat aan | Het besluit "aan" |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Leren is hetzelfde als beslissen | Antwoord C bij moment 1 | Bij slide 7 zeggen dat leren verandert wat het systeem weet | Slide 7: leren verandert wat het systeem weet | Hypothese |
| Elke uitkomst is handelen | Antwoord D bij moment 2 | Bij slide 10 zeggen dat handelen pas het uitvoeren is | Handelen is het uitvoeren in de wereld | Hypothese |
| Elk systeem heeft alle vier de processen | Zoekt een proces dat er niet is | Ook voorbeelden kiezen met maar twee of drie processen | De thermostaat uit opdracht 3 heeft een eenvoudig leren; een lift heeft alleen waarnemen en handelen | Hypothese |
| De lus herstelt fouten | Antwoord A bij moment 3 | Eerst laten voorspellen wat de sensor daarna meet (slide 13) | Opdracht 4a: de ketel blijft uit, dus de sensor blijft dezelfde fout geven | Hypothese |
| Waarnemen is "kijken" | Noemt alleen camera's | Bij slide 6 ook de sensor met een getal laten zien | Slide 6: ook getallen van een sensor | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- I1.2` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket. Doel: controle van begrip bij alle controlemomenten (doel 1 tot en met 3). Kladpapier dient de ontdekking: de leerling vindt zelf de vier groepen (doel 1). Een computer is alleen nodig voor opdracht 5 (huiswerk); die dient doel 2, omdat de leerling de processen in code ziet.
- De thermostaatcode is uitgevoerd met Python 3: gemiddelde 42.0, besluit "uit" bij 10 minuten en "aan" bij 15, na een extra dag van 90 minuten gemiddelde 50.0 en "uit" bij 15. Geen foutmeldingen in de les.
- De zelfrijdende auto is een eenvoudige schets van de vier processen, geen beschrijving van een echt systeem.
- Aanname over I1.1: daar zijn de termen intelligent gedrag, kunstmatige intelligentie, cognitive computing, programma met vaste regels en "wat doet het bij iets nieuws?" geïntroduceerd. Aanname over I2.1: die les werkt het "leren" uit en de tegenstelling regels tegenover leren. Aanname over I2.3: neuronen en netwerken komen daar; pixels herkennen wordt niet uitgewerkt, hier alleen "signaal wordt betekenis". In I2.2 heet leren vooraf trainen (zie notities slide 7).
- Er staan geen foutmeldingen in de les; versieverschillen tussen Python 3.11 en ouder spelen niet.
- Alle beelden hangen alleen van het kliknummer af, dus terug klikken en springen werkt.
