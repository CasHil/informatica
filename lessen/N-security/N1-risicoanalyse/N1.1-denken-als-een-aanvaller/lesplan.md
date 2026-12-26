# Lesplan N1.1: Beveiliging: denken als een aanvaller

Een slimme fietsenstalling: je opent het slot met je telefoon, een camera kijkt mee en de beheerder ziet wie er staat. Waar kan dat allemaal misgaan? Tweetallen schrijven zo veel mogelijk plekken op en missen er meestal een paar, vaak die waar mensen werken. Daarna kijken ze door de ogen van een dief, een buurman en een oud-medewerker. Zo leren ze een systeem onderzoeken zoals een aanvaller dat doet.

| | |
| --- | --- |
| **Code** | N1.1 |
| **Domein** | N Security (keuzethema), subdomein N1 Risicoanalyse |
| **Eindtermen** | N1 (risico's, bedreigingen en kwetsbaarheden analyseren, technisch en menselijk: hier de kernwoorden en de aanvallersblik) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | geen in N; uit de kern E2.3 Wachtwoorden veilig opslaan en andere beveiliging (en F4.2 voor de mens) |
| **Volgende les** | N1.2 Wat beveilig je? Vertrouwelijk, kloppend, beschikbaar |
| **Voorkennis** | de drie eigenschappen vertrouwelijkheid, integriteit en beschikbaarheid, de bedreiging afluisteren en de drie lagen (E2.1); social engineering als vorm van misbruik van de mens (F4.1, alleen als voorbeeld); een lijst van dictionaries met een lijst als waarde, `len()`, een `for`-lus over een lijst met een teller (D1.8, D1.14, D1.16, D1.17); de lus over een dictionary is niet nodig, want die is voor havo geen leerstof (D1.16) |

Deze les geeft de kernwoorden die elke volgende les van thema N gebruikt: aanvalsoppervlak, activum, aanvaller met motief, kwetsbaarheid en bedreiging. In E2.1 (de les met de drie eigenschappen en de drie lagen) heette een kwetsbaarheid nog "de zwakke plek"; hier krijgt die zijn vaste naam, en een bedreiging wordt preciezer: wat een aanvaller met een kwetsbaarheid kan doen. Kans en schade (N1.5), menselijke zwakke plekken in detail (N1.4) en maatregelen (N2) komen later.

**Alleen defensief.** Alle systemen in deze les bestaan niet echt: een fietsenstalling, een schoolportaal, een deurbel en een kantine-app. Leerlingen noemen plekken en zwakke plekken in woorden; ze proberen niets uit en bedenken niet hoe je een echt wachtwoord raadt. Zegt een leerling "dan ga ik het op school proberen", zeg dan: "Zonder toestemming is dat strafbaar. Wel kun je de school melden dat je een zwakke plek denkt te zien."

## Leerdoelen

Aan het eind van de les kan de leerling:

1. het aanvalsoppervlak van een systeem **tellen** als ingangen in een lijst van dictionaries (toepassen). Je ziet het bij moment 2, exit-vraag 1 en werkblad opdracht 3 en 4.
2. in een geval het activum, de aanvaller met zijn motief, de kwetsbaarheid en de bedreiging **aanwijzen** en uit elkaar houden (begrijpen). Je ziet het bij moment 3 en 4 en exit-vraag 2.
3. de aanvallersblik (buit, zwakste plek, wat kan hij daar doen) op een nieuw systeem **toepassen**, en een zwakke plek melden in plaats van uitproberen (toepassen). Je ziet het bij moment 5 en exit-vraag 3.

De doelen komen pas op slide 7: de klas heeft dan zelf negen plekken en vier soorten doelen gevonden, en het woord aanvalsoppervlak zou dat verklappen.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 1 tot 3 | Moment 1, een mondelinge vraag over `len`, overzicht van het thema | Schrijft een letter op, antwoordt |
| 0:03 | Ontdekken | 4 tot 6 | Beschrijft de stalling, toont de kaart en vier personen met een doel | Schrijft in tweetallen plekken op, koppelt personen aan plekken |
| 0:12 | Leerdoelen | 7 | Noemt de drie doelen | Luistert |
| 0:13 | Uitleg: aanvalsoppervlak | 8 tot 10 | Geeft de naam, laat de code voorspellen, moment 2 | Voorspelt de uitvoer, schrijft op |
| 0:17 | Uitleg: activum en aanvaller | 11 tot 13 | Legt de woorden uit, moment 3 | Schrijft een letter op |
| 0:21 | Uitleg: kwetsbaarheid en bedreiging | 14 tot 16 | Legt het paar uit, moment 4 | Schrijft een letter op |
| 0:25 | Voordoen | 17 | Denkt hardop bij het schoolportaal | Zegt de volgende vraag voor |
| 0:31 | Begeleide inoefening | 18 | Deurbel: ik doe, wij doen, jij doet, moment 5 | Werkblad opdracht 1, wisbordje |
| 0:36 | Zelfstandig werken | 19 | Loopt rond, begint bij wie twijfelde | Werkblad, eigen route |
| 0:46 | Afsluiting | 20 en 21 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 17: 6 minuten, waarin de klas vanaf klik 3 de volgende vraag voorzegt.

> **Loopt de les uit?** Sla slide 6 over (geef op slide 12 dan een voorbeeld uit de klas), laat slide 9 weg en doe moment 2 mondeling. Kort het zelfstandig werken in tot opdracht 2. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 2 minuten.** Moment 1: een vreemde leest op open wifi de berichten van Noor. Welke eigenschap raakt dat? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: A, vertrouwelijkheid (E2.1).
- B (integriteit): de leerling denkt dat meelezen ook veranderen is. Vraag: "Is er iets veranderd aan het bericht?"
- C (beschikbaarheid): de leerling denkt aan "het ging mis". Vraag: "Kon Noor haar bericht nog sturen?"

Daarna mondeling, met een naamstokje en drie seconden wachttijd: "Wat geeft `len(["slot", "camera"])`?" Twee. Weet de klas het niet, laat dan `len([7, 5, 8])` zien en loop slide 9 straks extra rustig na.

**Slide 3, 1 minuut.** Het overzicht van het thema: zes lessen die naar een eigen risicoanalyse toe werken. Zeg erbij: "Vandaag zijn wij de aanvaller. Alleen op papier, en alleen om te verdedigen."

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 4 tot 6 | Er zijn veel plekken waar het mis kan gaan, en wat je wilt bepaalt waar je kijkt | Namen |
| 1 | 8 tot 10 | Alle plekken samen zijn het aanvalsoppervlak; je kunt ze tellen en kleiner maken | Hoe gevaarlijk een plek is |
| 2 | 11 tot 13 | Een aanvaller wil een activum en heeft een motief | Soorten aanvallers |
| 3 | 14 tot 16 | Een kwetsbaarheid zit in het systeem, een bedreiging is wat een aanvaller ermee doet | Kans en schade (N1.5) |

**Slide 4, 4 minuten.** Beschrijf de stalling in drie zinnen: je opent het slot met een qr-code in de app, een camera kijkt mee en de beheerder ziet op een pagina wie er staat. In tweetallen schrijven de leerlingen zoveel mogelijk plekken op (werkblad opdracht 0a), zo precies mogelijk. Zeg tot slide 6 niets over aanvallers of namen; helpende vragen zijn "Wie heeft hier last van?" en "Wie komt daar eigenlijk bij?".

**Slide 5, 3 minuten.** De kaart, één klik per plek (negen). Bij elke klik tellen de leerlingen hardop mee wie die plek ook had (opdracht 0b). Meestal missen ze de mens (plek 1 en 9) en de database (plek 7).

**Slide 6, 2 minuten.** Vier personen met elk een doel. Vraag per persoon welke plek hij kiest: de dief het slot of de qr-code, de buurtbewoner de qr-code of het inloggen, de scholier de code van de app, de ex-medewerker de gedeelde login of de database. Een leerling zegt de ontdekking in eigen woorden: wat je wilt, bepaalt waar je kijkt.

**Slide 8 en 9, 3 minuten.** Slide 8 geeft de naam aanvalsoppervlak; zeg erbij dat een plek een deur is, geen fout. Op slide 9 voorspelt de klas eerst de uitvoer van de teller. Loop dan de code na en noem de waarden hardop: "totaal is 0, de app heeft drie ingangen, dus 3; het slot één, dus 4; de beheerpagina drie, dus 7."

**Slide 11 en 12, 3 minuten.** Eerst activum, dan aanvaller en motief. Motief is gewoon "waarom". Pas het toe op een nieuw geval: "Een scholier laat de app voor de lol crashen. Wat is zijn motief?" Goed: plezier of nieuwsgierigheid.

**Slide 14 en 15, 3 minuten.** Eerst kwetsbaarheid, dan bedreiging: een deur zonder slot en een inbreker die erdoor gaat. Zeg hardop dat de zwakke plek uit E2.1 nu kwetsbaarheid heet. Ook mensen horen bij het systeem: een gedeeld wachtwoord (plek 1) of een beheerder die zich laat misleiden (plek 9) is een kwetsbaarheid.

## Voordoen (hardop denken)

**Slide 17, 6 minuten.** Het schoolportaal, één klik per denkstap. Vanaf klik 3 zegt de klas de vraag voor de volgende klik.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Eerst de buit. Wat is hier waardevol? De cijfers. Ze moeten kloppen en niet iedereen mag ze lezen." |
| 2 | "Wie wil dat hebben, en waarom? Een leerling die een hoger cijfer wil. Dat is mijn aanvaller, en zijn motief is een betere uitslag." |
| 3 | "Waar is de zwakste plek? Niet het portaal zelf. Docenten gebruiken overal hetzelfde wachtwoord. Lekt dat uit, dan is dat een kwetsbaarheid, ook al is het portaal prima." |
| 4 | "Wat kan hij daar doen? Inloggen als docent en een cijfer veranderen. Dat is de bedreiging, en die raakt de integriteit." |
| 5 | "Tot slot het oppervlak. Hoeveel deuren heeft dit systeem? Zijn ze allemaal nodig? Wat zou ik dichtdoen?" |

Zeg erbij dat dit denkwerk is: je legt niet uit hoe je een echt wachtwoord raadt of een echt portaal aanvalt.

## Begeleide inoefening en controle van begrip

Bij elk moment antwoordt iedereen tegelijk op het wisbordje, en je gaat pas verder bij ongeveer 80% goed. Lukt dat niet, doe dan wat in de laatste kolom staat en geef een extra opgave van hetzelfde soort.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | Welke eigenschap raakt meelezen op open wifi? | A, vertrouwelijkheid | voorkennis | De drie woorden op het bord, elk met een voorbeeld uit E2.1 |
| 2 | 10 | "instellingen" verdwijnt uit de beheerpagina. Wat print de teller? | B (6) | 1 | De drie lijsten samen optellen op het bord |
| 2b | 10 | De beheerpagina heeft een goed slot. Hoort ze nog bij het aanvalsoppervlak? (ja of nee) | Ja | 1 | Zeg: een plek is een deur, ook met een slot erop; teken de negen plekken van slide 5 nog eens |
| 3 | 13 | Een dief wil de fiets. Wat is het activum? | C, de fiets | 2 | Vier labels aan vier woorden hangen: aanvaller, motief, activum, maatregel |
| 4 | 16 | Het slot controleert alleen het begin van de code. Wat is dat? | D, een kwetsbaarheid | 2 | Nog een geval: "het wachtwoord van de beheerpagina is welkom1" |
| 4b | 16 | De wifi van de stalling heeft geen wachtwoord. Is dat een bedreiging? (ja of nee) | Nee, een kwetsbaarheid | 2 | Vraag: "Zit het in het systeem, of is het wat een aanvaller doet?" |
| 5 | 18 | Deurbel: één activum en één kwetsbaarheid | zie hieronder | 3 | Opdracht 1b samen doen |

Wat de foute antwoorden zeggen:

- Moment 2, C (7): de leerling ziet niet dat er een ingang uit de lijst gaat. A (5): er gaat een heel onderdeel weg. D (8): er komt er een bij.
- Moment 2b, nee: de leerling denkt dat een plek met een slot niet meer meetelt, of dat het oppervlak alleen de fouten zijn.
- Moment 3, A (het slot): activum verward met maatregel. B (de dief): verward met de aanvaller. D: verward met het motief.
- Moment 4, C (een bedreiging): de leerling noemt wat er kan gebeuren in plaats van de zwakke plek. A of B: terug naar slide 11 tot en met 15.
- Moment 4b, ja: de leerling noemt een zwakke plek een bedreiging.
- Moment 5: "iemand kijkt mee" is een bedreiging, geen kwetsbaarheid; vraag "Is dat een zwakke plek of wat een aanvaller doet?" "De app" als activum is te grof; vraag "Wat in de app?"

**Slide 18, 5 minuten: werkblad opdracht 1, de slimme deurbel.**

- Ik doe: rij 1, die al op het werkblad staat. Buit de camerabeelden, aanvaller een nieuwsgierige buurman, zwakke plek een standaardwachtwoord, bedreiging: de buurman kijkt mee.
- Wij doen: rij 2, de klas zegt voor wat je invult.
- Jij doet: moment 5, op het wisbordje. Goed zijn onder meer de camerabeelden, wie er thuis is of het bellen zelf als activum, en een standaardwachtwoord, onversleutelde beelden of wifi zonder wachtwoord als kwetsbaarheid.

## Zelfstandig werken

**Slide 19, 10 minuten.** Begin pas als moment 4 en 5 goed gingen; anders eerst opdracht 1b klassikaal. De slide toont de instructie:

- Wat: havo opdracht 2 en 3, vwo opdracht 2 en 5. Vond je opdracht 1 lastig, begin dan met 1b.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp.
- Hoe lang: 10 minuten, met de timer op de slide.
- Hulp: eerst een hint onder aan het werkblad, dan de buur, dan jij.
- Klaar: opdracht 6. Opdracht 4 is huiswerk, ongeveer 10 tot 15 minuten. Zonder computer maakt de leerling 4a en 4b op papier.

| Opdracht | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- |
| 1b | Vier zinnen labelen | wie 1 lastig vond | wie 1 lastig vond | 3 |
| 2 | Kantine-app: activa, aanvaller, kwetsbaarheid, bedreiging | in de les | in de les | 6 (havo), 5 (vwo) |
| 3 (havo) | Oppervlak tellen en verkleinen op papier | in de les | overslaan | 4 |
| 4 | De teller in Python voorspellen, aanpassen en zelf schrijven | huiswerk (a tot en met d) | huiswerk (a tot en met f) | 10 tot 15 |
| 5 (vwo) | Wanneer is kleiner niet beter? | extra | in de les | 5 |
| 6 (extra) | Een eigen systeem op papier | extra | extra | 10 |

Loop eerst langs wie bij de wisbordjes twijfelde; wie bij moment 4 of 5 fout zat, werkt de eerste minuten met jou aan opdracht 1b. Geef feedback op de aanpak, bijvoorbeeld "Wat is je volgende stap?" of "Hoe controleer je dat?".

## Afsluiting (exit-ticket)

**Slide 20, 3 minuten.** Vier vragen op het briefje onderaan het werkblad, met naam, inleveren bij de deur:

1. Hoeveel ingangen heeft de kantine? (doel 1, goed: 6)
2. Een drankautomaat neemt elke ronde munt aan. Noem de kwetsbaarheid en de bedreiging. (doel 2)
3. Je ziet een zwakke plek in de app van school. Mag je die zomaar uitproberen? Wat doe je wel? (doel 3, goed: nee, melden bij de school of het NCSC)
4. Wat snap je nog niet helemaal?

Noteer na de les per vraag het percentage goed. Is vraag 2 onder 80%, geef dan aan het begin van N1.2 één extra voorbeeld van kwetsbaarheid en bedreiging op het bord, vóór de ophaalvraag.

**Slide 21, 1 minuut.** De grens: oefenen alleen op je eigen systeem of met toestemming. Vooruitblik op N1.2: wat gaat er precies stuk, en wat weegt het zwaarst?

## Differentiatie havo/vwo

- **Havo:** opdracht 2 en 3 in de les, thuis opdracht 4a tot en met 4d. De woorden toepassen op een nieuw geval en het oppervlak tellen op papier.
- **Vwo:** opdracht 2 en 5 in de les, thuis opdracht 4a tot en met 4f. Opdracht 5 laat zien dat een kleiner oppervlak gebruikers, geld en gemak kost.
- **Sneller klaar:** opdracht 6, een eigen systeem op papier.
- **Meer steun nodig:** opdracht 1b, vier zinnen labelen.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Alle plekken waar iets kan gebeuren | aanvalsoppervlak | Alle plekken waar een aanvaller iets kan proberen | De negen plekken van de kaart | Alleen de plekken waar het al misgaat |
| Wat de moeite waard is | activum | Alles waar iemand last van heeft als het verdwijnt of kapotgaat | De fiets, de camerabeelden | Het slot (de maatregel), de dief (de aanvaller) |
| Een zwakke plek | kwetsbaarheid | Een zwakke plek in het systeem zelf, ook als niemand die gebruikt | Een slot dat elke code goedkeurt | "Iemand kijkt mee" |
| Wat een aanvaller kan doen | bedreiging | Wat een aanvaller met een kwetsbaarheid kan doen | Iemand loopt met een fiets weg | Een slot dat elke code goedkeurt |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een aanvaller is een technisch genie | "Dat kan alleen een hacker" | Gewone personen aan plekken koppelen (slide 6) | Slide 6: een buurtbewoner die gratis wil stallen is ook een aanvaller | [Wash (2010)](http://www.rickwash.com/papers/rwash-homesec-soups10-final.pdf), §2.2.1 |
| Ik ben te onbelangrijk om aangevallen te worden | "Wie wil nou mijn gegevens?" | Het doel van de aanvaller laten bepalen waar hij kijkt (slide 6) | Een aanvaller zoekt het makkelijkste systeem, niet het belangrijkste | [Wash (2010)](http://www.rickwash.com/papers/rwash-homesec-soups10-final.pdf), §2.2.3 |
| Beveiligen is alleen software en techniek | Noemt alleen apparaten en code bij moment 5 | De mensen laten meetellen op de kaart (slide 5) | Slide 5: plek 1 en 9 zijn mensen | [Jindeel (2019)](https://hdl.handle.net/11299/206168), §5.4.2; [Geraci (2021)](https://hdl.handle.net/11299/219389), §4.1.6 |

## Materiaal

- De [dia's](slides.md). Slide 5 en 17 gaan per klik, ook terug.
- Het [werkblad](werkblad.md), één per leerling, met het exit-ticket onderaan. Deel het uit bij slide 4. De hints staan achteraan.
- Wisbordjes en stiften.
- Een computer met Python, thuis, voor opdracht 4.
- Voor jou als achtergrond: binnendringen in een computer of netwerk zonder toestemming is computervredebreuk (artikel 138ab Wetboek van Strafrecht). Hoe je een zwakke plek meldt, staat op ncsc.nl.
- Bronnen, geraadpleegd 8 december 2026: [Wetboek van Strafrecht, artikel 138ab](https://wetten.overheid.nl/BWBR0001854) en [Nationaal Cyber Security Centrum](https://www.ncsc.nl).
