# Lesplan I1.2: Wat AI doet: waarnemen, leren, redeneren, handelen

Een zelfrijdende auto ziet een fietser. Wat moet er dan allemaal gebeuren voordat hij remt? De leerlingen schrijven zo veel mogelijk stappen op en verdelen die samen over vier vakken: waarnemen, leren, redeneren en handelen. Eén vak blijft bijna leeg, want hoe weet die auto eigenlijk wat een fietser is? Daarna herkennen ze de vier processen in andere systemen.

| | |
| --- | --- |
| **Code** | I1.2 |
| **Domein** | I Cognitive computing, subdomein I1 Intelligent gedrag |
| **Eindtermen** | I1 (de processen beschrijven die nodig zijn voor intelligent gedrag) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | I1.1 Wanneer noem je een computer intelligent? |
| **Volgende les** | I2.1 Zelf regels schrijven of een computer laten leren |
| **Voorkennis** | de test voor intelligent gedrag, vaste regels tegenover AI (I1.1); functies met return (D1.10, D1.11); if en rekenen (D1.4, D1.5); lijsten met `sum` en `len` (D1.13, D1.14) |

## Leerdoelen

Aan het eind van de les kan de leerling:

1. de vier processen waarnemen, leren, redeneren en handelen **noemen** en bij elk zeggen wat het doet (begrijpen). Je laat het zien met één zin per proces.
2. bij een voorbeeld **aanwijzen** welk proces het is (toepassen). Je laat het zien door bij situaties het proces op te schrijven.
3. **uitleggen** waarom een fout bij waarnemen het hele gedrag beïnvloedt (begrijpen). Je laat het zien in één zin.

De doelen komen pas op slide 5: de klas vindt de vier groepen eerst zelf in een eigen stappenlijstje.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over de test uit I1.1 | Schrijft een letter op |
| 0:04 | Ontdekken | 3 en 4 | De auto en de fietser: stappen ophalen en groeperen | Schrijft stappen, groepeert mee |
| 0:12 | Leerdoelen | 5 | Noemt de drie doelen | Luistert |
| 0:13 | Uitleg: waarnemen en leren | 6 tot 8 | Twee processen, met een wisbordvraag | Schrijft op |
| 0:18 | Uitleg: redeneren en handelen | 9 tot 11 | Twee processen, met een wisbordvraag | Schrijft op |
| 0:23 | Voordoen | 12 en 13 | De thermostaatcode, één ronde hardop | Zegt het proces, rekent mee |
| 0:30 | Controle van begrip | 14 | Wisbordvraag over een kapotte sensor | Schrijft op |
| 0:33 | Begeleide inoefening | 15 | Doet waarnemen voor, laat dan los | Werkblad opdracht 1 |
| 0:38 | Zelfstandig werken | 16 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:45 | Afsluiting | 17 en 18 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 12 en 13: 7 minuten, en de klas zegt bij elke functie het proces.

> **Loopt de les uit?** Sla slide 12 (de code) over en laat klik 5 op slide 13 vervallen. Kort het zelfstandig werken in; opdracht 3 en 4 worden dan huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Wat is de test voor intelligent gedrag? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: A ("Wat doet het bij iets nieuws?").
- B: de leerling verwart snel met slim.
- C: de leerling denkt aan een programma met vaste regels.

Vraag daarna mondeling: "Wat geeft `sum([30, 45]) / len([30, 45])` terug?" (37.5). Gaat dat mis, loop `sum` en `len` dan kort samen na: het gemiddelde komt terug bij leren.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 en 4 | Gedrag valt uiteen in vier soorten werk | Namen vooraf |
| 1 | 6 | Waarnemen: een signaal wordt bruikbaar | Hoe herkennen werkt (I2.3, neuraal netwerk) |
| 2 | 7 | Leren: kennis uit ervaring, het gedrag verandert | Hoe leren precies gaat (I2.1) |
| 3 | 9 | Redeneren: een besluit uit wat het systeem ziet en weet | Rekenen met kansen |
| 4 | 10 | Handelen, en de lus terug naar waarnemen | Robots en besturing |

**Slides 3 en 4, 8 minuten.** Noem de vier namen pas op slide 4.

1. Slide 3: "Een auto ziet een fietser. Wat gebeurt er in de auto?" Iedereen schrijft in één minuut stappen op kladpapier.
2. Drie of vier leerlingen lezen voor. Schrijf hun stappen op het bord, zonder te ordenen.
3. De klas groepeert stappen die op elkaar lijken.
4. Slide 4: per klik één vak. Vraag: "Welke stappen van het bord horen hier?" Blijft leren leeg, vraag dan: "Hoe weet de auto dat het een fietser is?"

**Slides 6 tot 11, 10 minuten.** Eén proces per slide, met na elke slide een nieuw voorbeeld voor de klas:

- Slide 6 (waarnemen): stel moment 1 op het wisbordje over een microfoon die geluid omzet in woorden (ja: een ruw signaal wordt bruikbaar).
- Slide 7 (leren): zeg dat leren verandert wat het systeem weet; daarna moment 2 (slide 8).
- Slide 9 (redeneren): vraag mondeling naar een schaakprogramma dat drie zetten vergelijkt en kiest (redeneren).
- Slide 10 (handelen): zeg dat handelen pas het uitvoeren is, en vraag mondeling naar een slagboom die omhooggaat (handelen); daarna moment 3 (slide 11).

## Voordoen (hardop denken)

**Slide 12, 3 minuten.** Per klik één functie van de thermostaat. De klas zegt welk proces het is voordat je klikt. Noem de waarden hardop: "`ruw` is 1850, gedeeld door 100 is 18,5."

**Slide 13, 4 minuten.** Eén ronde van de thermostaat, één klik per denkstap:

| Klik | Wat je zegt |
| --- | --- |
| 1 | "De sensor geeft 1850. Dat zegt me niets. Gedeeld door 100 is 18,5 graden." |
| 2 | "Wat weet ik over jou? 30, 45, 60, 30 en 45 minuten na vijf uur. Samen 210, gedeeld door 5 is 42." |
| 3 | "Het is 18,5, kouder dan 20. Opwarmen duurt 30 minuten, en 42 min 30 is 12. Het is 15 minuten na vijf, dus de ketel moet aan." |
| 4 | "En dan doe ik het: ketel aan." |
| 5 | "Morgen komt er een dag van 90 minuten bij. Dan wordt het gemiddelde 50, en om kwart over vijf blijft de ketel uit. Niemand heeft de code aangepast." |

Vanaf klik 2 zegt de klas de som voordat je klikt. Haakt iemand af, reken de eerste functie dan op het bord uit met dezelfde getallen.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 6 | Microfoon zet geluid om in woorden: waarnemen, ja of nee? | Ja | 2 | Vergelijk op slide 6 het sensorgetal met het geluidssignaal |
| 2 | 8 | Spamfilter wordt beter als jij berichten aanwijst: welk proces? | B (leren) | 2 | Slide 7: leren verandert wat het systeem weet |
| 3 | 11 | Navigatie-app berekent dat route 2 sneller is: welk proces? | C (redeneren) | 2 | Nog een voorbeeld op het bord |
| 4 | 14 | Sensor meet 10 graden te hoog: wat gaat mis? | D (alles erna) | 3 | Slide 13, klik 1 en 3 opnieuw met 28,5 graden |
| 5 | 15 | "Het bericht gaat naar de spammap": welk proces? | handelen | 1 en 2 | Vul handelen van opdracht 1 klassikaal in |

Wat een fout antwoord betekent:

- Moment 1, Nee: de leerling denkt dat waarnemen alleen kijken met een camera is.
- Moment 2, A: de leerling kijkt naar het lezen van het bericht. C: de leerling denkt dat beslissen hetzelfde is als beter worden.
- Moment 3, D: de leerling ziet de uitkomst als handelen. A: waarnemen en vergelijken lopen door elkaar.
- Moment 4, B: de leerling ziet de fout alleen waar hij ontstaat. A: de leerling denkt dat de lus de fout herstelt, maar de ketel blijft uit, dus de sensor ziet niets anders.
- Moment 5, redeneren: besluit en uitvoering lopen door elkaar.

**Slide 15, 5 minuten: werkblad opdracht 1.** Het spamfilter in vier processen.

1. Waarnemen doe jij voor op het bord: het filter leest de woorden van het bericht.
2. Leren doe je samen met de klas op wisbordjes. Help met een vraag ("Wat verandert er als jij spamberichten aanwijst?"), niet met het antwoord.
3. Redeneren en handelen doet iedereen alleen. Klik dan voor moment 5.

## Zelfstandig werken

**Slide 16, 7 minuten.** Begin pas als moment 1 tot 5 goed gingen.

Havo maakt opdracht 2 (4 minuten) en 3 (3 minuten), vwo opdracht 2 (4 minuten) en 4a en 4b (3 minuten). De eerste twee minuten werkt iedereen zonder hulp. Huiswerk is wat niet af is, en voor vwo 4c en 4d (ongeveer 10 minuten).

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | vastzetting | Het spamfilter in vier processen | samen | samen |
| 2 | vastzetting | Welk proces is dit? Zes situaties | in de les | in de les |
| 3 | vastzetting | De thermostaat met de hand | in de les | overslaan |
| 4 | verdieping | Een kapotte sensor, een zwak gemiddelde, leren tijdens gebruik | extra | a en b in de les, c en d thuis |
| 5 | synthese | De thermostaat in Python (computer) | extra | extra |

Wie bij een moment fout had, maakt eerst met jou opdracht 2. Vraag tijdens het rondlopen "Wat is je volgende stap?" (opdracht 2 en 3) of "Hoe controleer je dat?" (opdracht 4).

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Noem de vier processen en zeg bij elk wat het doet. (doel 1)
2. Welk proces is "een camera zet pixels om in een persoon"? (doel 2, antwoord: waarnemen)
3. Wat gaat er mis als waarnemen een fout geeft? (doel 3)

Na de les: vraag 1 goed … %, vraag 2 goed … %, vraag 3 goed … %. Heeft minder dan 80% vraag 1 goed, neem dan aan het begin van I2.1 extra tijd voor het verschil tussen leren en redeneren.

**Slide 18, 1 minuut.** Vooruitblik: leren was één van de vier. Waarom schrijf je dat niet gewoon als regels?

## Differentiatie havo/vwo

- **Havo:** de processen herkennen en de thermostaat met de hand nalopen (opdracht 2 en 3). Het gemiddelde is een eenvoudige vorm van leren.
- **Vwo:** opdracht 4. Een fout bij waarnemen werkt door, een gemiddelde heeft zwaktes, en leren tijdens het gebruik heeft een voordeel en een risico.
- **Sneller klaar:** opdracht 5, de thermostaat in Python.
- **Meer steun nodig:** doe opdracht 2a en 2b samen, met de vier processen uit het kader bovenaan het werkblad.

## Misconcepties

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een systeem dat iets afleidt, denkt en begrijpt zoals een mens | Zegt "de ketel snapt dat het koud is" | Slide 12 en 13: de klas zegt bij elke functie het proces, niet "het weet" | Slide 13, klik 3: het besluit is een som (42 min 30 is 12) | [Mertala en Fagerlund (2024)](https://doi.org/10.1016/j.ijcci.2023.100630), §4.2 (leerlingen uit het 5e en 6e leerjaar kennen AI menselijke gedachten, kennis en gevoelens toe) |

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Signalen bruikbaar maken | waarnemen | Ruwe signalen omzetten in iets bruikbaars | `1850` wordt 18,5 graden | Besluiten of de ketel aangaat |
| Beter worden door ervaring | leren | Kennis halen uit voorbeelden, zodat het gedrag verandert | Het gemiddelde van de aankomsttijden | Een vaste regel van een mens |
| Een besluit afleiden | redeneren | Uit wat het systeem ziet en weet een besluit afleiden | Koud en bijna tijd: ketel aan | De ketel echt aanzetten |
| Iets doen in de wereld | handelen | Het besluit uitvoeren; daarna neemt het systeem opnieuw waar | De ketel gaat aan | Het besluit "aan" |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling. Deel het blad pas uit bij slide 15, want bovenaan staan de vier processen.
- Per leerling een wisbordje, stift, vel kladpapier en briefje voor het exit-ticket.
- Een computer met Python alleen voor opdracht 5 (mag thuis).
- De thermostaatcode is getest met Python 3: op de dia gemiddelde 42.0 en "aan" bij 15, met een extra dag van 90 minuten 50.0 en "uit". Op het werkblad 40.0, "uit" bij 5 en "aan" bij 15; met een extra dag van 100 minuten 50.0 en "uit" bij 15.
- De zelfrijdende auto is een eenvoudige schets van de vier processen, geen beschrijving van een echt systeem.
