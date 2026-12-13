# Lesplan P.1: Een kans zien, voor wie maak je wat?

| | |
| --- | --- |
| **Code** | P.1 |
| **Domein** | P Eindproject kern, les 1 van 12 |
| **Eindtermen** | A1 (ontwerpen en ontwikkelen: een probleem van een gebruiker verkennen en een probleemstelling opstellen), A6 (werken in contexten: de context van een gebruiker beschrijven en erin werken) |
| **Niveau** | havo en vwo; vwo voegt een wetenschappelijke context toe (A6) |
| **Duur** | 50 minuten; les 1 van het eindproject van twaalf lessen (P.1 tot en met P.12) |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | de laatste les van het kernprogramma (F4.2 Afspraken en gewoontes als beveiliging) |
| **Volgende les** | P.2 Eisen opstellen |
| **Voorkennis** | een klacht in drie delen: wat deed ik, wat verwachtte ik, wat gebeurde er (F1.1); een ontwerpfout is meestal niet de fout van de gebruiker (F1.1); gegevens bij een situatie vinden, een kaart per ding (C2.1); doelen van gegevensverwerking (C1.1); eisen opschrijven, kern en uitbreidingen, een eis is te testen (D1.9, D1.22) |

**Het eindproject in het kort.** Leerlingen werken twaalf lessen in een groep van drie of vier aan een Python-programma voor een echte gebruiker buiten de groep. P.1 tot en met P.3 zijn onderzoek en ontwerp, P.4 tot en met P.9 plannen en bouwen (demo in P.7), P.10 tot en met P.12 testen, presenteren en terugkijken. Het cijfer is 70% samen (zeven productonderdelen) en 30% alleen (samenwerken, eigen bijdrage uitleggen met twee regelvragen, terugblik); de korte versie staat op het werkblad.

**Groepen.** Deel de groepen vooraf in (drie of vier leerlingen, ongeveer gelijk tempo, havo en vwo apart) en hang de lijst bij de deur. Met groepen van drie of vier is er werk voor iedereen (bouwen, onderzoeken, testen, uitleggen) en kun je tien groepen aftekenen in plaats van dertig leerlingen. De rollen verdeel je pas in P.4.

**Aanname over de buren.** F1.1 en C2.1 zijn gedaan; de les gebruikt de klacht in drie delen en de kaarten met gegevens. P.2 bouwt de eisenlijst uit het interviewblad van vandaag en heeft een reserveblad voor groepen zonder interview.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. in een interview naar verhalen **vragen** (de laatste keer dat het misging) in plaats van naar wensen, en in zo'n verhaal een feit **aanwijzen** dat het probleem laat zien (toepassen). Je laat het zien door een vraag te schrijven die om een verhaal vraagt en in het groepsinterview het ene feit op te schrijven;
2. de context van een gebruiker **beschrijven** (begrijpen): wie er meedoen, welke woorden en regels erbij horen en welke gegevens erin voorkomen. Je laat het zien door één persoon, twee woorden met uitleg en één gegeven uit zijn wereld op te schrijven;
3. een probleemstelling in één zin **schrijven** (toepassen): wie, situatie, wat misgaat, gevolg. Je laat het zien door die zin zonder oplossing op te schrijven en met de drie toetsen te laten zien dat het een kans is voor dit project.

De doelen komen pas op slide 8, na de ontdekking. Zeg daar ook de korte versie van het project en je regel over AI-hulp: hulp om iets te begrijpen mag, code of een interview laten schrijven niet, en wat leerlingen overnemen staat in het logboek.

Dit is een startles en wijkt af van de gewone lesopbouw: er komt geen Python bij. Het interview met de echte gebruiker is huiswerk, want de gebruiker zit niet in de klas.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 en 3 | Wisbordvraag over de klacht, overzicht van het project | Schrijft een letter op |
| 0:03 | Ontdekken | 4 tot 7 | Speelt Noor, laat twee soorten vragen zien | Tekent een app, stelt Noor een vraag |
| 0:13 | Leerdoelen | 8 | Noemt de doelen en de korte versie van het project | Luistert |
| 0:14 | Uitleg en controle 1 | 9 en 10 | Probleem tegenover oplossing, wisbordvraag | Schrijft een letter op |
| 0:17 | Uitleg, voordoen, controle 2 | 11 tot 13 | Doet een interview voor, wisbordvraag | Zegt mee, schrijft een letter op |
| 0:24 | Begeleide inoefening, controle 3 | 14 | Deelt gebruikerskaarten uit | Interviewt in de groep, schrijft één feit op |
| 0:30 | Uitleg en controle 4 en 5 | 15 tot 18 | Contextkaart, probleemstelling, drie toetsen | Schrijft op het wisbordje |
| 0:36 | Zelfstandig werken | 19 | Loopt langs, keurt gebruikers goed | Werkblad blad 1 en 2, in de groep |
| 0:46 | Afsluiting | 20 en 21 | Exit-ticket, huiswerk | Vult het briefje alleen in |

Het langste stuk uitleg achter elkaar is het voordoen van het interview op slide 12: 4 minuten, en de klas zegt de gedachte per klik mee.

> **Loopt de les uit?** Maak de tekening op slide 4 één minuut en sla het nabespreken na het groepsinterview over. Sla daarna slide 15 over: de contextkaart staat op het werkblad. Sla controle 2 en 5, de goedkeuring van de gebruiker en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** "Noor zegt: de app is stom. Wat mis je?" Iedereen schrijft een letter en houdt het bordje op jouw teken omhoog.

- Goed: A (wat ze deed, verwachtte en zag gebeuren), de drie delen van een klacht uit F1.1.
- B (leeftijd) of C (een cijfer): zegt niet wat er misging.
- D (een betere app): springt naar een oplossing. Laat het nu liggen; je komt erop terug bij slide 9.

Vraag daarna mondeling, met een naamstokje: "Een bakkerij houdt bestellingen bij. Noem één ding waar gegevens bij horen, en één gegeven op de kaart van dat ding." Goed is bijvoorbeeld de bestelling met het tijdstip. Noemt iemand een gegeven als ding, zeg dan: "Een ding is wie of wat, een gegeven is één feit erover."

Brug: "Een klacht in drie delen is eigenlijk een klein verhaal. Vandaag halen we verhalen op bij iemand die zelf iets nodig heeft."

**Slide 3, een halve minuut.** Het project in drie stukken, elke les een mijlpaal. "Vandaag zitten we in het eerste stuk."

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 4 tot 7 | Een vraag naar een verhaal laat het probleem zien, een vraag naar een wens een oplossing | Namen, regels |
| 1 | 9 | Een probleem zit in het leven van de gebruiker, een oplossing in jouw hoofd | Eisen (P.2) |
| 2 | 11 en 12 | Drie vragen halen het verhaal naar boven | Een enquête of lange vragenlijst |
| 3a | 15 | Een context heeft eigen mensen, woorden en gegevens | Persona's |
| 3b | 16 | Een probleemstelling is één zin met vier delen, zonder oplossing | Eisen (P.2) |
| 3c | 17 | Een kans voldoet aan drie toetsen: bereikbaar, software, klein | Het idee beoordelen |

Niemand bedenkt vandaag een product en niemand typt code. Begint een groep over een app, vraag dan: "Wat gaat er mis, en voor wie?"

**Slides 4 tot 7, 10 minuten.** Zeg tot slide 7 niets over wensen of verhalen.

1. Slide 4, 2 minuten: "Noor is trainer van een jeugdteam. Ze zegt: maak een app voor mijn team. Teken in één minuut wat jij zou maken." Bordjes omhoog: bijna iedereen tekent iets anders, en niemand heeft Noor iets gevraagd.
2. Slide 5, 4 minuten: elke groep schrijft één vraag aan Noor. Kies er vier, liefst twee over wensen en twee over een gebeurtenis, en antwoord volgens het Noor-script onder Materiaal. Zet ze in twee kolommen op het bord, zonder kopjes. Vraag: "Met welk antwoord kun je aan de slag?"
3. Slide 6, 3 minuten: laat voor elke klik voorspellen wat Noor zegt, en laat de getallen in haar verhaal aanwijzen. Een leerling legt uit waarom het tweede antwoord meer oplevert; een tweede zegt het na in eigen woorden.
4. Slide 7, 1 minuut: "Vraag niet wat iemand wil. Vraag wat er gebeurde." Nu pas noem je de woorden gebruiker, context en probleem.

Helpende vragen: "Wat weet je na het eerste antwoord dat je nog niet wist?" (niets) en "En na het tweede?" (de getallen, en dat ze te laat weet wie er komt).

**Verbinding:** de klacht uit F1.1 is al een klein verhaal (slide 2), en de gegevens op de contextkaart zijn de kaarten van C2.1 (slide 15).

## Voordoen (hardop denken)

**Slide 9, 2 minuten.** "Dit is een probleem: ouders reageren te laat. Het zit in Noors leven. Dit is een oplossing: een chat met een herinnering. Die kan goed zijn, maar ik weet nog niet of hij het probleem oplost. Ik begin dus bij het probleem."

**Slide 12, 4 minuten.** Jij bent de interviewer; Daan beheert de kantine van een hockeyclub. Eén klik per regel, de gedachte rechts zeg je hardop.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Ik begin met een open vraag: wat is lastig aan de kantine?" |
| 2 | "Hij zegt: het is altijd druk. Dat is een mening. Ik vraag naar de laatste keer." |
| 3 | "Ik vraag: vertel over afgelopen zaterdag. Niet: wat gebeurt er meestal." |
| 4 | "Nu heb ik feiten: twaalf uur, drie teams tegelijk, de cola was op." |
| 5 | "Ik vraag wat hij toen deed, want dan zie ik wat het kost." |
| 6 | "Twaalf minuten in de rij bij de supermarkt. Ik zeg niet: dan heb je een voorraadapp nodig." |

Slotzin: "Ik heb nog geen probleemstelling, maar wel wat ik nodig heb: te weinig voorraad op drukke momenten."

**Slides 15 tot 17, 4 minuten.** Laat de klas op slide 15 één woord uit Noors wereld noemen dat een buitenstaander misschien niet kent (bijvoorbeeld "afgelast" of "minimaal 8"). Laat op slide 16 Noors zin in delen verschijnen en wijs aan: wie (Noor, trainer van een jeugdteam), situatie (bij regen), wat misgaat (ze weet te laat wie er komt), gevolg (kinderen gaan voor niets naar het veld). "Er staat geen app in. Staat er een oplossing in, dan is het geen probleemstelling." Daarna de drie toetsen op slide 17 met Noor als voorbeeld; een bekende influencer zakt al voor de eerste toets. Sluit slide 17 af met een wisbordvraag (moment 4): "Een groep kiest een groepslid als gebruiker. Mag dat, ja of nee?" (nee: de gebruiker is een echt iemand buiten de groep die je drie keer kunt spreken).

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 10 | Welke zin is een probleem, geen oplossing? | B (kinderen staan voor niets op het veld) | 3 | Sorteer samen nog twee zinnen: "Kun je zien of het gelukt is?" |
| 2 | 13 | Welke vraag levert een verhaal op? | C (vertel over de laatste keer dat de kassa uitviel) | 1 | Herschrijf A, B en D samen naar "de laatste keer dat …" |
| 3 | 14 | Schrijf het ene feit op dat het probleem laat zien | Een getal, tijd of naam, zoals "12 minuten in de rij" | 1 | Eén groep leest het verhaal voor, de klas zoekt het feit |
| 4 | 17 | Een groep kiest een groepslid als gebruiker. Mag dat, ja of nee? | Nee (echt iemand buiten de groep) | 3 | Lees afspraak 1 en 2 op het werkblad samen voor |
| 5 | 18 | Welke probleemstelling is bruikbaar? | D (Yara vergeet telefonische bestellingen, waardoor klanten soms niets krijgen) | 3 | Herschrijf zin A samen met de vier delen |

Wat een fout antwoord betekent:

- Moment 1, A, C of D: de leerling noemt iets wat je maakt of doet. Vraag: "Hoe weet je dan dat het probleem weg is?"
- Moment 2, A: een mening. B: de gebruiker zegt altijd ja. D: een wens, dus een oplossing.
- Moment 3, "het is druk": een mening. Vraag: "Hoeveel? Wanneer? Wie?"
- Moment 4, ja: ziet het verschil niet tussen voor jezelf bouwen en voor een echte gebruiker die in P.10 test.
- Moment 5, A of C: alleen een oplossing. B: een mening zonder wie en zonder gevolg.

**Slide 14, 6 minuten: het groepsinterview.**

1. Wij doen: de klas bedenkt in één minuut samen de eerste vraag ("Vertel over de laatste keer dat …").
2. Geef elke groep een van de drie gebruikerskaarten (zie Materiaal). Rollen: interviewer, gebruiker (leest alleen de kaart en zegt pas iets als hij gevraagd wordt), schrijver. Een vierde leerling telt de verhaalvragen. Stelt een groep een wensvraag, zeg de vraag niet voor maar vraag: "Naar welk concreet moment kun je vragen?"
3. Na drie minuten klik je: moment 3 op het wisbordje.
4. Bespreek twee minuten na: "Welke vraag gaf het beste verhaal? Welke gaf niets?"

## Zelfstandig werken

**Slide 19, 10 minuten, in de groep.** Begin pas als moment 2 en 5 goed gingen; anders herhaal je eerst slide 16. Er zijn geen computers nodig.

| Stap | Inhoud | Tijd | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | Elk groepslid noemt twee mensen die hij kan bereiken | 1 minuut | in de les | in de les |
| 2 | Kiezen met de drie toetsen en laten goedkeuren | 3 minuten | in de les | in de les |
| 3 | Contextkaart en eerste probleemstelling | 3 minuten | in de les | in de les; de vraag van de onderzoeker thuis |
| 4 | Het interviewplan | 3 minuten | in de les | in de les |

De eerste twee minuten werkt iedereen zonder hulp. Alleen stap 2 moet vandaag af: jouw paraaf is mijlpaal 1, deel a. Wat niet af is, is huiswerk; wie klaar is, breidt het interviewplan uit met een tweede situatie.

Wie bij moment 2 of 5 fout zat, begint met jou aan stap 1. Vraag bij stap 2: "Hoe weet je dat je hem drie keer kunt spreken?" en bij stap 3: "Hoe weet je dat er geen oplossing in je zin staat?"

Tijdbewaking:

- 0:40: elke groep heeft een gebruiker. Zo niet, vraag: "Wie van jullie kan hem de komende weken drie keer spreken?"
- 0:44: "Schrijf op blad 2 wie de gebruiker is en wanneer jullie hem spreken."

Wat je vaak ziet, en wat je dan vraagt:

| Wat je ziet | Wat je vraagt |
| --- | --- |
| "Wij zijn de gebruiker" | "Wie buiten je groep heeft dit echt nodig?" |
| "Mensen vergeten dingen" | "Welke mensen? Wanneer was de laatste keer?" |
| Een onbereikbare gebruiker | "Kun je hem de komende weken drie keer spreken?" |
| Eén leerling schrijft, de rest kijkt | Geef de pen door |
| Het idee is al een bestaande app | "Wat doet die app niet voor jouw gebruiker?" |

**Huiswerk** (ongeveer 25 minuten, vwo 35):

- Twee groepsleden nemen het interview af: één vraagt, één schrijft. Minstens twee verhalen met feiten, met toestemming, op blad 3.
- De anderen zoeken uit wat de gebruiker nu gebruikt en vullen de contextkaart aan.
- Vwo: een tweede betrokkene kort spreken of de vraag van de onderzoeker uitwerken.
- Lukt het interview niet voor de volgende les, dan meldt de groep dat vooraf. Een telefoongesprek of een geschreven vraag mag dan ook.

## Afsluiting (exit-ticket)

**Slides 20 en 21, 4 minuten.** Drie vragen op een briefje, alleen, met naam en groep, inleveren bij de deur:

1. Schrijf jullie probleemstelling in één zin, en zeg hoe je de gebruiker bereikt. (doel 3)
2. Schrijf een vraag die om een verhaal vraagt. (doel 1)
3. Schrijf uit zijn wereld één persoon die meedoet, twee woorden met uitleg en één gegeven. (doel 2)

Na de les: vraag 1 goed … %, vraag 2 goed … %, vraag 3 goed … %. Heeft minder dan 80% vraag 2 goed, oefen dan aan het begin van P.2 één minuut met het omzetten van een wensvraag naar "de laatste keer dat …". Noemen twee groepsleden een andere gebruiker, begin bij die groep in P.2 met de vraag welke gebruiker het wordt.

Slide 21: "Eerst het interview, daarna maken we er eisen van."

## Differentiatie havo/vwo

- **Havo:** een gebruiker uit een herkenbare omgeving (school, club, bijbaan, thuis). De contextkaart heeft vier vragen. Eén interview.
- **Vwo:** de vijfde regel van de contextkaart (A6): welk vak of onderzoeksgebied speelt een rol, en welke vraag zou een onderzoeker stellen? Bij een biologiepracticum bijvoorbeeld: wat meet je, en hoe betrouwbaar is dat? Vwo-groepen spreken ook een tweede betrokkene, of leggen uit waarom dat niet nodig is. **Nakijken:** of A6 in het examenprogramma (examenblad.nl) hiermee goed is ingevuld.
- **Sneller klaar:** het interviewplan uitbreiden met een tweede situatie en de bestaande oplossing van de gebruiker beschrijven.
- **Meer steun nodig:** kies uit de voorbeelden op blad 1 en gebruik de uitgeschreven interviewvragen.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Gebruiker | gebruiker | Een echt iemand buiten de groep die je drie keer kunt spreken | Noor, trainer van een jeugdteam | Een groepslid, een bekende influencer |
| Context | context | De wereld van de gebruiker: wie meedoet, welke woorden en gegevens | De contextkaart van Noor | De oplossing die je zelf bedenkt |
| Probleemstelling | probleemstelling | Eén zin met wie, situatie, wat misgaat en gevolg, zonder oplossing | "Noor weet bij regen te laat wie er komt, waardoor …" | "Een app voor de trainer" |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Het begint met een idee voor een app | "Wij maken een app voor …" | Slide 4: iedereen tekent, niemand vraagt | "Wat weet je eigenlijk over Noor?" | Hypothese |
| De gebruiker weet wat hij nodig heeft | Moment 2, D | Slide 6: voorspellen wat Noor zegt | Haar wens (rooster, chat) had ze al | Fitzpatrick, *The Mom Test* (2013) |
| "Zou een app je helpen?" is een goede vraag | Moment 2, B | Slide 11: noem zelf geen oplossing | Het antwoord is altijd ja | Fitzpatrick, *The Mom Test* (2013) |
| Wij zijn zelf de gebruiker | De gebruiker zit in de groep (stap 2) | De afspraken op het werkblad | De gebruiker test het product in P.10 | Hypothese |
| Een probleem is groot of algemeen | "Mensen zijn vergeetachtig" | De vier delen op slide 16 | Eén gebruiker, één situatie, één gevolg | Hypothese |
| Een probleemstelling noemt de oplossing | Moment 5, A of C | De proef op slide 16 | Terug naar wat er misgaat | Hypothese |
| Interviewen is vragen stellen tot je klaar bent | Tien vragen over het product (moment 3, exit-ticket 2) | De drie vragen van slide 11 | Terug naar de drie vragen | Hypothese |
| Echte persoonsgegevens horen in het product | De groep wil namen van spelers erin | Afspraak 4 op het werkblad | Het product krijgt proefgegevens | Hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md) (één per leerling).
- De groepsindeling, bij de deur.
- Wisbordjes en stiften, briefjes voor het exit-ticket. Geen computers.
- **Noor-script (slide 5):** op een wensvraag zegt Noor "Een rooster en een chat" of "Ja, vast". Op een vraag naar de laatste keer: "Vorige week donderdag regende het. Om 16:30 appte ik de groep, om 18:00 hadden 9 van de 14 ouders gereageerd. Ik zei de training af, maar 3 kinderen stonden toch op het veld. Ik belde 5 ouders (20 minuten). Minimaal 8 spelers is de clubregel."
- **Drie gebruikerskaarten (slide 14, uitprinten en knippen):**
  - **Sam (fietsenstalling):** wensvraag -> "Een scherm bij de ingang." Laatste keer -> "Afgelopen maandag na de vakantie om 8:10 was de stalling (310 plekken, ruim 330 fietsen) vol. 23 fietsen stonden buiten de rekken, 4 in de brandgang. Ik verplaatste ze in een kwartier en kwam te laat bij de eerste les."
  - **Yara (bakkerij op zaterdag):** wensvraag -> "Een website waar klanten zelf bestellen." Laatste keer -> "Afgelopen zaterdag om 11:00 kwam een klant een verjaardagstaart halen die ik niet had gebakken. Van 17 telefonische bestellingen op losse briefjes waren er 2 weg. De baas maakte er snel een."
  - **Daan (docent biologie, vwo):** wensvraag -> "Een app die metingen meteen opneemt." Laatste keer -> "Vorige week bij een practicum ademhaling van 28 leerlingen waren 3 blaadjes onleesbaar en schreef iemand 600 in plaats van 60. Ik werkte 40 minuten om alles in te voeren en vond de fout pas bij het gemiddelde."
