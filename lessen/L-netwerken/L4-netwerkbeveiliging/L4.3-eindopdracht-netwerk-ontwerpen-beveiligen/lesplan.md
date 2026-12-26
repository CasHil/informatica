# Lesplan L4.3: Eindopdracht: een netwerk ontwerpen en beveiligen

Praktijk Beweegwijs heeft vijf medewerkers, één server in de achterkamer en patiënten op de wifi. Je leerlingen zien vijf zwakke plekken en zoeken bij elke plek uit wat er mis kan gaan, wat je eraan doet en wat er dan nog overblijft. Dat is precies wat ze in de eindopdracht doen: een netwerk ontwerpen voor een kleine organisatie, het beveiligen en hun advies toelichten.

| | |
| --- | --- |
| **Code** | L4.3 |
| **Domein** | L Netwerken (keuzethema), subdomein L4 Netwerksecurity; sluit het thema af |
| **Eindtermen** | L4 (gevaren van inbreuk analyseren en maatregelen adviseren), L3 (verdeling van functies en gegevens beschrijven), L1 en L2 (hoe een bezoeker via adres, naam en route een server bereikt) |
| **Niveau** | havo en vwo, met eigen eisen per niveau |
| **Duur** | 50 minuten in de les, plus 25 minuten (havo) of 35 minuten (vwo) thuis |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | L4.2 Een netwerk beveiligen: TLS, firewall en VPN |
| **Volgende les** | geen in dit thema (de eindopdracht sluit het thema Netwerken af) |
| **Voorkennis** | de keten dreiging, maatregel, wat dekt het, wat niet (L4.2); lezen, veranderen, vervalsen, tegenhouden, passief en actief (L4.1); client-server, peer-to-peer, cloud en zwakke schakel (L3.1); de drie eigenschappen en de lagen (E2.1); hash met zout, tweede stap, updates, back-up (E2.3); versleuteling (E2.2); de koppen internet en transport met Van, Aan en poort, en wat een router leest (L1.2); een netwerk met /n in een regel (L2.1); naam, resolver en geheugen van DNS (L2.2); de volle rij (L1.4); de cloud en de zwakke schakel (L3.1) |

**Dit is een practicumles.** Er komt geen nieuwe stof bij. De les opent met ophalen en een ontdekking (een netwerk met vijf zwakke plekken), je doet één rij van een advies hardop voor, en daarna werken tweetallen aan hun eigen advies met twee aftekenmomenten. Het product is klein: één A4 met ontwerp, dreigingen, maatregelen en restrisico, plus een gesprek van twee minuten per leerling.

**Waar deze les op voortbouwt.** De route van een bezoeker (werkblad stap 6) gebruikt de koppen en de poort (L1.2), de langste passende regel (L2.1) en de resolver (L2.2). Drukte als bron van dreiging komt uit L1.4 en L4.1, de keuze van indeling uit L3.1 en, voor vwo, de meerderheid uit L3.2. "Laag" heeft twee betekenissen: de kolom Laag in de maatregelentabel gebruikt de lagen van E1 (fysiek, logisch, toepassing), stap 6 de netwerklagen van L1.2. Zeg dat bij stap 4 en stap 6 erbij.

**Wat niet in deze les zit.** Echte systemen testen, scannen of aanvallen, ook niet "voor de oefening". Kosten tot op de euro, nieuwe maatregelen buiten E2, L4.1 en L4.2, en een presentatie voor de klas.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een netwerk **ontwerpen** voor een kleine organisatie en de keuze tussen client-server, peer-to-peer en cloud uitleggen met functies en gegevens (creëren). Je laat het zien bij werkblad stap 1 en 2, M1 en exit-ticket vraag 1.
2. bij elke dreiging in dat ontwerp de eigenschap, de plek en passief of actief **bepalen** en een maatregel met zijn grens **adviseren** (evalueren). Je laat het zien bij controle 3 en 4, M2 en exit-ticket vraag 2.
3. **uitleggen** wat er na de maatregelen overblijft, en een rij uit het eigen advies in twee minuten toelichten (begrijpen). Je laat het zien bij controle 2, exit-ticket vraag 3 en M4.

De doelen komen op slide 6, na de ontdekking: de klas ziet eerst zelf dat bij elke zwakke plek een dreiging, een maatregel en een grens horen. Dit is wat een beveiligingsadviseur doet.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over de vier vragen (controle 1), vraag over DNS | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Praktijk Beweegwijs, vijf zwakke plekken, de keten | Voorspelt, noemt eigenschap en passief of actief |
| 0:09 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:10 | Route en beoordeling | 7, 8 | Planning, aftekenen en de zeven onderdelen | Kijkt, stelt vragen |
| 0:13 | Voordoen, controle 2 en 3 | 9 tot 11 | Eén rij van het advies hardop | Zegt mee, schrijft een letter op |
| 0:18 | Practicum deel 1, controle 4 | 12 | Loopt rond, tekent M1 af | Scenario, schema, keuze, dreigingen |
| 0:28 | Practicum deel 2 | 13 | Tekent M2 af, stelt regelvragen | Maatregelen met grens, restrisico |
| 0:40 | Afronden | 14 | Loopt rond | Controlelijst, uitleg voorbereiden |
| 0:45 | Afsluiting | 15, 16 | Haalt de briefjes op, noemt de datum van M3 | Vult het briefje in |

Het langste stuk uitleg achter elkaar is de route en de beoordeling op slide 7 en 8: ongeveer 3 minuten.

> **Loopt de les uit?** Sla eerst slide 8 over en laat de leerlingen het blok "Hierop word je beoordeeld" op het werkblad zelf lezen. Is dat niet genoeg, sla dan controle 3 (slide 11) over en kort het afronden in tot 3 minuten. Sla het aftekenen om 0:28 en 0:40, de ontdekking en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Iemand adviseert een firewall tegen meelezen op de wifi. Wat klopt er niet? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: A, de firewall dekt niet wat onderweg gebeurt.
- D: vergeet de vraag "wat dekt het, wat niet". Zeg de vier vragen op (dreiging, maatregel, wat dekt het, wat niet): straks zijn dat de kolommen van het advies.
- B of C: kent de begrippen niet meer. Laat de klas L4.1 en L4.2 in twee zinnen samenvatten.

Minder dan 80% goed? Herhaal in één minuut de keten met de café-wifi uit L4.2. Vraag daarna mondeling (L2.2): "Een bezoeker typt een naam. Wat levert DNS op?" Goed: het IP-adres bij die naam. Dat komt terug in stap 6.

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Bij elke zwakke plek hoort een keten: dreiging, maatregel, grens (zelf ontdekt) | Maatregelen kiezen |
| 1 | 9, 10 | Wat na de maatregel overblijft, heet restrisico en hoort bij de maatregel | Kosten uitrekenen |

**Slide 3 tot en met 5, 6 minuten.**

1. **Slide 3, 2 minuten.** "Beweegwijs is een fysiotherapiepraktijk met vijf medewerkers." Laat het netwerk nog niet zien. Tweetallen schrijven op wat er mis kan gaan bij een praktijk met patiëntgegevens, een wachtkamer en een website.
2. **Slide 4, 3 minuten.** Het netwerk zonder merktekens: één server met dossiers, afspraken en website, één wifi, beheer op afstand open, geen kopie. Vraag bij klik 1 tot en met 5 eerst de eigenschap en passief of actief, en onthul dan. Laat na elke klik iemand uitleggen waarom die plek een dreiging is.
3. **Slide 5, 1 minuut.** De keten bij plek 3: een vreemd adres op de beheerpoort, de firewall uit L4.2, en de overgenomen laptop van de beheerder als grens.

## Voordoen (hardop denken)

**Slide 9, 3 minuten.** Eén rij uit het advies voor Beweegwijs, plek 3. Schrijf bij elke klik de rij in de tabel van het werkblad, en noem uit welke les elk onderdeel komt.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Eerst de plek. De beheerpoort van de server is open voor elk adres, dus iemand van buiten kan het proberen." |
| 2 | "Welke eigenschap? Komt hij erin, dan ziet hij de dossiers en kan hij ze veranderen: vertrouwelijkheid en integriteit. Hij moet iets doen, dus actief." |
| 3 | "Maatregel: de firewall uit L4.2. Poort 22 alleen toelaten voor het adres van de beheerder, de rest blokkeren." |
| 4 | "Wat dekt het, wat niet? Vreemde adressen blijven buiten. Ook met een gelekt wachtwoord komen ze er niet in. Maar wie de laptop van de beheerder overneemt, komt er wel door: de firewall ziet dan het goede adres." |
| 5 | "Wat kan er dan nog misgaan voor de praktijk? Wie via die laptop binnenkomt, kan dossiers lezen of veranderen. Een tweede stap (E2.3) en updates maken die kans kleiner. Dat kost een extra handeling per keer: dat is de afweging." |

**Slide 10 en 11, 2 minuten.** Controle 2 (restrisico) en controle 3 (wat scoort het hoogst) volgen direct.

## Begeleide inoefening en controle van begrip

Bij elke controle antwoordt iedereen tegelijk op het wisbordje. Ga pas verder als ongeveer 80% het goed heeft; anders doe je wat in de laatste kolom staat.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | Een firewall tegen meelezen op wifi: wat klopt niet? | A (hij dekt niet wat onderweg gebeurt) | voorkennis | De vier vragen opzeggen |
| 2 | 10 | Welke zin is een goed restrisico? | B (via een overgenomen laptop kan iemand nog dossiers lezen) | 3 | Slide 9, klik 4 en 5: verschil tussen grens en restrisico |
| 2b | 10 | Is "de maatregel kost veel" een grens? (ja of nee) | Nee | 2 | Zeg: een grens is wat de maatregel niet tegenhoudt |
| 3 | 11 | Welk antwoord scoort het hoogst bij maatregelen? | C (firewall op poort 22 voor vreemden, grens: overgenomen laptop van de beheerder) | 2 | Het beoordelingsmodel: niveau 1 tegenover niveau 3 |
| 4 | 12 | Schrijf je eerste dreiging op in drie delen | Plek, wat de aanvaller doet, eigenschap die daarbij past | 1, 2 | Twee voorbeelden op het bord (plek 2 en 4 van Beweegwijs) |

Wat foute antwoorden betekenen:

- Moment 2b, ja: haalt grens en kosten door elkaar.
- Moment 2: A vergeet de grens; vraag "Welke aanval komt er nog doorheen?" C noemt een nadeel (kosten) in plaats van wat overblijft. D kent poort 22 niet meer.
- Moment 3: A noemt alleen de maatregel (niveau 1), B geeft een reden maar geen grens (niveau 2), D kiest niet.
- Moment 4: de eigenschap past niet bij de handeling. Herhaal de tabel van L4.1: lezen is vertrouwelijkheid, veranderen en vervalsen zijn integriteit, tegenhouden is beschikbaarheid.

Je doet de rij voor Beweegwijs voor (slide 9). Samen doet de klas de eerste dreiging van het eigen scenario op het wisbordje (controle 4). Daarna maakt het tweetal de rest van het advies.

**Mijlpalen.** Alle vier staan op het planningsblad van het werkblad.

| Mijlpaal | Wanneer | Wat je ziet | Wat je vraagt |
| --- | --- | --- | --- |
| M1 Ontwerp en eerste dreiging | 0:28 | Schema, keuze met reden, één dreiging compleet en de tweede begonnen | "Waarom deze indeling?" of "Welke eigenschap, passief of actief?" |
| M2 Maatregelen met grens | 0:40 | Minstens drie dreigingen met maatregel en grens, restrisico begonnen | "Wat blijft er over?" of "Waarom deze en niet een andere?" |
| M3 Ingeleverd | de datum die je aan het begin van de les noemt | Het complete advies op de afgesproken plek | Controle op je lijst |
| M4 Uitleg | een moment dat je zelf kiest, twee minuten per leerling | Een rij uit het eigen advies, uitgelegd met de vier vragen | De vragen onder "Het gesprek" bij Beoordeling |

Loopt een tweetal achter bij M1, zeg dan: "Eerst een schema en twee dreigingen; maatregelen komen daarna." Loopt het achter bij M2, laat het dan eerst drie complete rijen maken en de vierde thuis.

## Zelfstandig werken

**Slide 12 tot en met 14, 27 minuten in tweetallen.** Begin pas als controle 3 en 4 goed gingen; doe anders eerst een rij samen. De instructie op slide 12 geldt voor deel 1, deel 2 en het afronden.

- Wat: scenario, schema, keuze en minstens vier dreigingen; daarna maatregelen en restrisico.
- Hoe: in het tweetal. De eerste twee minuten werkt het tweetal zonder hulp.
- Hoe lang: deel 1 tien minuten, deel 2 twaalf, afronden vijf.
- Hulp: eerst een ander tweetal, dan de docent.
- Klaar: begin aan stap 4 (maatregelen) of stap 6 (de route).

| Werkblad | Inhoud | Tijd in de les |
| --- | --- | --- |
| Planningsblad | Invullen | 1 minuut |
| Stap 1 | Scenario kiezen en het netwerk tekenen | 3 minuten |
| Stap 2 | Indeling kiezen, met reden | 2 minuten |
| Stap 3 | Minstens vier dreigingen (vwo vijf) | 4 minuten |
| Stap 4 | Maatregelen met grens, ongeveer twee minuten per rij | 8 minuten |
| Stap 5 | Restrisico | 1 minuut, de rest thuis |
| Stap 6 | De route van een bezoeker | thuis, 5 minuten |
| Stap 7 | Controlelijst, eigen werk en uitleg voorbereiden | 5 minuten, thuis afmaken |

Vraag bij stap 3 "Wat is je volgende stap?" en bij stap 4 "Hoe controleer je dat?". Geef geen cijfer. **Huiswerk:** havo ongeveer 25 minuten, vwo ongeveer 35 minuten: restrisico, stap 6, opschonen en controleren. Het advies is af als de controlelijst van stap 7 helemaal is afgevinkt. Past dat niet in je jaarplan, plan dan een extra les om af te ronden.

**Eigen werk en AI-hulp.** De afspraak: je kunt elke keuze in je advies zelf uitleggen. Wie hulp gebruikt van een AI, een boek of een klasgenoot, schrijft in stap 7 wat en waarvoor. Wie in het gesprek (M4) zijn eigen keuzes niet kan uitleggen, krijgt voor die onderdelen geen punten.

### Beoordeling

Punten per onderdeel = weging × niveau : 3. Cijfer = 1 + 9 × (totaal : 100), afgerond op één decimaal (de formule van het practicum D1.25). Alle onderdelen op niveau 2 geeft 66,7 punten (7,0), alle niveau 1 geeft 4,0, alle niveau 3 geeft 10,0. Onderdeel 1 tot en met 6 krijgt het tweetal samen, onderdeel 7 elke leerling apart.

| Onderdeel | Weging | Niveau 1 | Niveau 2 | Niveau 3 |
| --- | --- | --- | --- | --- |
| 1 Ontwerp en keuze | 20 | Schema met apparaten; keuze zonder reden | Duidelijk schema met verbindingen; keuze met een reden over gegevens of functies | Ook per onderdeel wie bewaart en wie doet wat; vergeleken met een andere indeling; zwakke schakel genoemd (vwo verplicht) |
| 2 Dreigingsanalyse | 20 | Zonder plek of eigenschap, of minder dan drie | Minstens vier (vwo vijf), elk met plek, handeling, juiste eigenschap, passief of actief | Ook verschillende plekken en eigenschappen, en een dreiging uit de gekozen indeling |
| 3 Maatregelen en grenzen | 25 | Zonder grens, of niet te koppelen aan een dreiging | Per dreiging een passende maatregel met laag en een concrete grens | Ook minstens drie soorten maatregelen en één maatregel afgewogen tegen een alternatief |
| 4 Restrisico en afweging | 10 | Een nadeel of kostenpost | Een restrisico dat bij een maatregel hoort, en wat de organisatie ermee kan. Vwo: met één afweging | Per maatregel, met een afweging tussen veiligheid en gemak of kosten, met keuze en reden |
| 5 Netwerkkennis | 10 | Alleen client en server, of een grote fout (een router leest het hele bericht) | Route met naam en resolver, adres, koppen internet en transport (poort), routers en protocol, juist | Ook per stap de netwerklaag, en waar de eigen maatregelen aangrijpen |
| 6 Verzorging en werkwijze | 5 | M3 te laat, of M1 en M2 gemist | Op tijd, leesbaar, hulp en bronnen vermeld | Ook controlelijst aangevinkt en een terugblik van één zin |
| 7 Uitleg in het gesprek | 10 | Legt de keten uit met hulp | Legt één rij zelfstandig uit met de vier vragen | Ook antwoord op een "wat als"-vraag en noemt een grens die niet in het advies staat |

Niveau 0 is ontbreekt of fout. Het model geldt voor havo en vwo; het verschil staat in niveau 2 (havo vier dreigingen en één restrisico, vwo vijf dreigingen en een afweging).

**Het gesprek (M4), twee minuten per leerling.** De leerling kiest een rij die hij zelf maakte. Stel twee of drie van deze vragen:

- "Waarom kies je deze indeling, en wat valt uit als de server uitvalt?"
- "Waar zit de aanvaller in deze rij, en merk je dat hij er is?"
- "Wat doet deze maatregel niet? Welke aanval komt er nog doorheen?"
- "Wat gebeurt er als je deze maatregel weglaat?"
- "Wat als de aanvaller zich aan de regels houdt, bijvoorbeeld een toegestane poort gebruikt?"
- "Waarom deze maatregel en niet een andere?"
- "Wat blijft er over, en wat kan de organisatie ermee?"

Een goed gesprek: de leerling noemt de vier vragen uit de les, legt de grens uit met een voorbeeld en kan een "wat als" aan. Niveau 1: noemt maatregel en doel, maar de grens niet. Niveau 0: kan de eigen rij niet uitleggen. Wie zijn eigen keuzes niet kan uitleggen, krijgt voor die onderdelen geen punten. Dat geldt ook voor een advies dat een AI schreef.

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Vier vragen op een briefje met naam:

1. Welke indeling koos je (client-server, peer-to-peer of cloud), en waarom? (doel 1)
2. Noem je zwaarste dreiging, met maatregel en grens, in één zin. (doel 2)
3. Wat blijft er over na die maatregel? (doel 3)
4. Hoeveel minuten heb je thuis nog nodig, en wat moet je nog doen?

Noteer na de les per vraag het percentage goed, en bij vraag 4 welke tweetallen achterlopen. Er is geen volgende les in dit thema: is bij een vraag minder dan 80% goed, stel dan juist die regelvraag bij M3 en M4.

**Slide 16, 1 minuut.** Noem de plek en de datum van M3, en zeg dat het gesprek volgt op een moment dat je zelf kiest. Het thema Netwerken is hiermee afgesloten.

## Differentiatie havo/vwo

- **Havo:** minstens vier dreigingen, vier maatregelen met een grens, één restrisico en een korte route van een bezoeker.
- **Vwo:** minstens vijf dreigingen, waarvan één die bij de gekozen indeling hoort (bijvoorbeeld de zwakke schakel van client-server, of een kopie die niet klopt bij peer-to-peer, met de meerderheid uit L3.2 als mogelijke maatregel). Bij het restrisico weegt vwo per maatregel veiligheid af tegen gemak of kosten.
- **Sneller klaar:** lees het advies voor aan een ander tweetal en vraag: "Welke aanval komt er nog doorheen?"
- **Meer steun nodig:** gebruik de voorbeeldrij in de tabellen, de vier vragen op een kaartje, of doe een rij samen met de docent.

## Misconcepties

| Begrip | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- |
| Dreiging | Een plek, wat de aanvaller daar doet en welke eigenschap het raakt | Een vreemd adres op de beheerpoort van de server | "Hackers" |
| Grens | Wat een maatregel niet tegenhoudt | Een firewall houdt een overgenomen laptop met een toegelaten adres niet tegen | Wat de maatregel kost |
| Restrisico | Wat er na de maatregel nog mis kan gaan voor de organisatie | Via een overgenomen laptop leest iemand dossiers | Een nadeel zoals de kosten |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Eén maatregel dekt alle dreigingen | Eén firewall voor alles | Slide 2: de vier vragen opzeggen (dreiging, maatregel, wat dekt het, wat niet) | Vraag: "Welke aanval komt er nog doorheen?" | [Thompson e.a. (2018)](https://digitalcommons.kennesaw.edu/jcerp/vol2018/iss1/5), Discussion: satisficing |
| De dreiging is "hackers" | Geen plek en geen eigenschap; controle 4 fout | Een dreiging heeft drie delen: plek, wat de aanvaller doet en eigenschap (slide 9 en controle 4) | Vraag: "Waar zit hij, wat doet hij, welke eigenschap?" | [Wu en Zappala (2018)](https://www.usenix.org/system/files/conference/soups2018/soups2018-wu.pdf), §3.3.3 (HTTPS) |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per tweetal. Slide 4 en 7 zijn animaties; terugklikken werkt.
- Wisbordjes en stiften, je lijst voor aftekenen en regelvragen, briefjes voor het exit-ticket, en papier voor het schema.
- Een plek om in te leveren (de elektronische leeromgeving of een gedeelde map), met de datum voor M3.
- De organisaties in de scenario's zijn voorbeelden en lijken niet op een echte organisatie. Er wordt geen echt netwerk gebruikt of getest.
