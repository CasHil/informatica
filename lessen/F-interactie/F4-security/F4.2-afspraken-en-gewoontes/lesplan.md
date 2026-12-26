# Lesplan F4.2: Veilig werken met afspraken en gewoontes

De fotoclub deelt één account met acht leden en krijgt drie strenge regels. Hoelang houdt iedereen zich daaraan? Na een week plakt het wachtwoord op een geeltje, want de omweg is korter dan de regel. Een veilige weg moet dus ook de makkelijkste zijn. De leerlingen koppelen afspraken aan techniek en schrijven zelf vijf afspraken waar de club zich wel aan zal houden.

| | |
| --- | --- |
| **Code** | F4.2 |
| **Domein** | F Interactie, subdomein F4 Security (met E2 Security) |
| **Eindtermen** | F4 (bedreigingen en socio-technische maatregelen benoemen en relateren aan sociale en menselijke factoren), E2 (maatregelen relateren aan architectuurelementen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | F4.1 Social engineering: hoe oplichters mensen misleiden |
| **Volgende les** | P.1 Eindproject 1: een probleem en een gebruiker kiezen (eindproject; deze les bouwt daar niet op voor) |
| **Voorkennis** | uit F4.1: de vijf hefbomen, "stop, controleer, meld" en schaamte als reden om niets te melden; uit E2.2 en E2.3: versleuteling, de tweede stap bij het inloggen, updates, back-up (en firewall, hash met zout) |

Uit E2 komen tweestapsverificatie (in E2.3 "de tweede stap"), updates, back-up en versleuteling. Nieuw in deze les zijn de wachtwoordmanager, de goedkeuringsstap (vierogenprincipe), accounts met rollen (minste rechten) en logbestanden (meldcultuur). Zeg bij die nieuwe technieken in één zin wat het systeem doet: de les gaat over de afspraak, niet over de techniek.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. bij een afspraak (zoals updatebeleid of vierogenprincipe) de technische maatregel **noemen** die hem steunt, en zeggen wat misgaat zonder de afspraak (toepassen). Je laat het zien door bij een afspraak de techniek en het gevolg van weglaten op te schrijven.
2. **uitleggen** waarom een zware regel mislukt: mensen kiezen de weg met de minste moeite, dus de veilige weg moet de makkelijkste zijn (begrijpen). Je laat het zien door de omweg te noemen die mensen bij een zware regel kiezen.
3. afspraken **schrijven** voor het gedeelde account van een schoolclub (wie, wat, wanneer, met techniek) en ze toetsen met vier vragen (creëren). Je laat het zien door een afspraak te schrijven die drie van de vier vragen haalt.

De doelen komen pas op slide 6: de klas vindt de kernzin van slide 5 eerst zelf, en doel 2 zou die verklappen.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag: een hefboom en een maatregel | Schrijft twee woorden op |
| 0:04 | Ontdekken | 3 tot 5 | Drie regels van de Fotoclub, vier wegen | Schat, voorspelt, ziet de omweg winnen |
| 0:12 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:13 | Uitleg: manager en updates | 7 en 8 | Afspraak met techniek, wisbordvraag | Voorspelt de techniek |
| 0:17 | Uitleg: vierogen en minste rechten | 9 en 10 | Afspraak met techniek, wisbordvraag | Voorspelt de techniek |
| 0:21 | Uitleg: meldcultuur en incidentplan | 11 en 12 | Afspraak met techniek, wisbordvraag | Voorspelt de techniek |
| 0:25 | Uitleg: vier vragen | 13 | Vier vragen om een afspraak te toetsen | Leest mee |
| 0:27 | Voordoen | 14 en 15 | Maakt hardop een afspraak van een wens; wisbordvraag | Zegt de vraag mee |
| 0:30 | Begeleide inoefening | 16 | Afspraak over meldingen in tweetallen | Opdracht 1 |
| 0:34 | Zelfstandig werken | 17 | Loopt rond | Opdracht 2, eigen route |
| 0:45 | Afsluiting | 18 en 19 | Exit-ticket, slot van domein F | Vult het briefje in |

Het langste stuk uitleg achter elkaar is slide 13 en 14: 4 minuten, en de klas zegt de vier vragen mee.

> **Loopt de les uit?** Sla slide 3 over en noem de drie regels bij slide 4 in één zin. Laat bij opdracht 2 vier afspraken schrijven in plaats van vijf. Doe moment 4 en 5 mondeling. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Iedereen schrijft een hefboom uit F4.1 en een technische maatregel uit E2 op het wisbordje.

- Goed uit F4.1: haast, autoriteit, angst, beloning, vertrouwdheid.
- Goed uit E2: versleuteling, hash met zout, de tweede stap, updates, firewall, back-up. Toegangsbeheer en logbestanden komen niet uit E2, maar reken ze goed.
- Vraag twee leerlingen: "Hoe hangen die twee samen?" Goed: een aanvaller gaat via de mens om de techniek heen. "Vandaag de andere kant: wat doet een club eraan?"

Wie niets uit E2 kan noemen: tweede stap en updates komen op slide 7 terug. Kijk vooraf bij de exit-tickets van F4.1 of de klas "stop, controleer, meld" nog kent.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Mensen nemen de weg met de minste moeite; een zware regel wordt omzeild | Namen van afspraken |
| 1 | 7 | Afspraak en techniek steunen elkaar: manager met tweestapsverificatie, updatebeleid | Hoe de tweede stap werkt (E2.3) |
| 2 | 9 | De schade van één mens beperken: vierogenprincipe, minste rechten | Rechten instellen in een echt systeem |
| 3 | 11 | Vooraf regelen wat er gebeurt als het misgaat: meldcultuur, incidentplan | Een volledig noodplan, meldplicht |
| 4 | 13 | Vier vragen om een afspraak te toetsen | Beleid voor een bedrijf |

**Slides 3 tot 5, 8 minuten.**

1. Slide 3: lees de situatie voor. Een schoolclub deelt één account, en de voorzitter bedacht drie regels. Iedereen schrijft op hoeveel van de acht leden dit na een half jaar nog volgen (0 tot 8). Vraag: "Wat doet iemand die het niet volhoudt?" Geef nog niets weg.
2. Slide 4, vijf klikken. Klik 1: de weg volgens de regel, zes stappen. Klik 2: de omweg met het geeltje, drie stappen. Laat de klas vóór klik 3 stemmen: regel of geeltje? Klik 3: de omweg wint. Klik 4 en 5: de wachtwoordmanager, twee stappen; veilig is nu ook het makkelijkst.
3. Slide 5: "De veilige weg moet de makkelijkste zijn." Zeg niet dat leden lui zijn: mensen zijn gewoon mensen. Sluit af met een wisbordvraag (moment 1): "Is het gebruiken van een wachtwoordmanager een omweg, ja of nee?" (nee: het is een veilige én makkelijke weg; een geeltje is wel een omweg).

Helpende vragen: "Wat zou jij doen als je haast hebt?" en "Hoeveel stappen kost dit?"

**Slides 7, 9 en 11, elk 3 minuten.** Lees links de afspraak voor en laat de klas de techniek voorspellen. Klik dan, en laat een leerling uitleggen wat er misgaat zonder de afspraak. Sluit slide 7 af met een wisbordvraag (moment 2): "Is de regel 'iedereen moet goed opletten' een technische maatregel, ja of nee?" (nee: dat is een regel voor mensen; automatische updates zijn wel techniek). Koppel op slide 11 "zonder straf" aan de schaamte uit F4.1.

## Voordoen (hardop denken)

**Slide 14, 2 minuten.** Pas de vier vragen toe op één wens: "Gebruik sterke wachtwoorden." Eén klik per vraag.

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Gebruik sterke wachtwoorden. Is dat concreet? Nee. Wie doet wat, wanneer? Dat weet ik niet." |
| 1 | "Concreet: het wachtwoord van de club staat in de wachtwoordmanager, en elk lid kan erbij." |
| 2 | "Is het makkelijker dan de omweg? Een geeltje is makkelijk. Dus de club betaalt de manager, en nieuwe leden regelen het op hun eerste avond." |
| 3 | "Welke techniek steunt het? Tweestapsverificatie. Die zet de club dus ook aan." |
| 4 | "En als iemand het kwijtraakt of op een nepmail klikt? Dan meldt hij het bij de penningmeester, zonder straf." |

Zeg daarna de hele afspraak in één keer, en ga door naar moment 6.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 5 | Is een wachtwoordmanager gebruiken een omweg, ja of nee? | Nee (veilige én makkelijke weg) | 2 | Zet de wachtwoordmanager op slide 4 naast het geeltje |
| 2 | 7 | Is de regel "iedereen moet goed opletten" een technische maatregel, ja of nee? | Nee (regel voor mensen, geen techniek) | 1 | Zet "automatische updates" naast "goed opletten" |
| 3 | 8 | Iedereen zet tweestapsverificatie uit. Wat gebeurt er? | B (één gestolen wachtwoord is genoeg) | 1 | "Wat als niemand updatet?" |
| 4 | 10 | Alleen Noor mag leden toevoegen. Welke afspraak? | C (minste rechten) | 1 | Slide 9: "Wie heeft welk recht?" |
| 5 | 12 | Een lid klikte op een nepmail. Beste reactie? | D (bedanken, incidentplan volgen) | 1 en 2 | "Wat wil je dat iemand de volgende keer doet?" |
| 6 | 15 | Welke afspraak is de beste voor het clubaccount? | A (manager, regelen op de eerste avond) | 2 en 3 | Loop bij elk antwoord de vier vragen langs |
| 6b | 15 | Is "iedereen moet veilig zijn" een afspraak, ja of nee? | Nee (geen wie, wat, wanneer) | 3 | Vraag: "Wie doet wat, en wanneer?" Zet er naast: "Daan werkt elke eerste maandag alles bij" |
| 7 | 16 | Elk tweetal laat zijn afspraak over meldingen zien | Wie, wat, wanneer, zonder straf | 3 | Doe nog één afspraak klassikaal |

Wat een fout antwoord betekent:

- Moment 1, ja: noemt elke kortere weg een omweg. Een omweg gaat om een regel heen en maakt het onveilig.
- Moment 2, ja: haalt afspraak en techniek door elkaar. Techniek is wat het systeem zelf doet.
- Moment 3, A: haalt dingen door elkaar; een hash beschermt opgeslagen wachtwoorden, niet het inloggen. C of D: ziet de band tussen afspraak en techniek niet.
- Moment 4, A: denkt aan "meer mensen", maar bij vierogen moeten er twee meedoen. B of D: kent de namen nog niet.
- Moment 5, A: het lek wordt groter. B of C: straf op een melding betekent dat de volgende niet meldt.
- Moment 6, B: een wens zonder wie en wanneer. C: een zware regel die de omweg uitlokt. D: makkelijk, maar niet veilig.
- Moment 6b, ja: noemt een wens een afspraak. Een afspraak zegt wie wat doet en wanneer.
- Moment 7, "meld alles", of geen tijd of persoon: niet concreet. Vraag: "Wie meldt wat aan wie, en wanneer?"

**Slide 16, 4 minuten: opdracht 1.** Het voordoen was slide 14.

1. Tweetallen schrijven één afspraak over meldingen voor de Fotoclub (3 minuten, timer op de slide). Twijfelt een tweetal, geef dan geen tekst voor maar vraag: "Wie meldt wat aan wie, en wanneer?"
2. Elk tweetal houdt de afspraak omhoog: moment 7. Lees er twee hardop voor; de klas zegt welke vraag ontbreekt (1b).

Goed voorbeeld: "Wie iets raars ziet, meldt het dezelfde dag bij de voorzitter. De voorzitter zegt dank en straft niet."

## Zelfstandig werken

**Slide 17, 11 minuten.** Begin pas als moment 6 en 7 goed gingen. Zo niet, doe dan eerst één afspraak van opdracht 2 klassikaal en kort de tijd in.

De slide zegt het al: havo maakt 2a en 2b met de zinsbouw, vwo 2a tot en met 2d in eigen woorden. De eerste twee minuten werkt iedereen alleen. Niemand levert iets in.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 1 | Een afspraak over meldingen | samen (slide 16) | samen (slide 16) |
| 2 | Vijf afspraken voor het clubaccount | a en b, met zinsbouw | a tot en met d |
| 3 | Wat gaat er mis zonder afspraak? | huiswerk | huiswerk |
| 4 | Drie slechte afspraken verbeteren | a huiswerk | a tot en met c huiswerk |
| 5 | Een incidentplan in vijf regels (extra) | wie klaar is | wie klaar is |

Het huiswerk kost havo ongeveer 15 minuten, vwo ongeveer 20. Wie bij moment 6 of 7 fout had, schrijft eerst met jou één afspraak van opdracht 2. Vraag tijdens het rondlopen "Wat is je volgende stap?" (2a) of "Hoe controleer je dat met de vier vragen?" (2b tot en met 2d).

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Een briefje met naam, inleveren bij de deur:

1. Noem een afspraak, de techniek erbij, en wat misgaat zonder de afspraak. (doel 1)
2. Waarom mislukt "elke week een nieuw wachtwoord"? (doel 2)
3. Schrijf één afspraak die drie van de vier vragen haalt. (doel 3)

Na de les: per vraag goed … %. Let bij vraag 3 op afspraken die meer dan één vraag missen. Heeft minder dan 80% vraag 3 goed, laat die leerlingen dan eerst opdracht 4 maken en geef het briefje terug met een vraag; P.1 bouwt hier niet op voort.

**Slide 19.** Slot van domein F: techniek zonder afspraken wordt omzeild, afspraken zonder techniek worden vergeten.

## Differentiatie havo/vwo

- **Havo:** vijf afspraken met de zinsbouw en de vier vragen als checklist (opdracht 2a en 2b). De nadruk ligt op het paar afspraak en techniek.
- **Vwo:** dezelfde afspraken zonder zinsbouw, en daarna de omweg voorspellen en de veilige weg makkelijker maken (2c en 2d). In opdracht 4 ook een afweging: wie keurt goed als de tweede persoon er niet is?
- **Sneller klaar:** opdracht 5, het incidentplan.
- **Meer steun nodig:** de zes afspraken met hun technieken staan bovenaan het werkblad; hang de vier vragen op het bord.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Afspraak | afspraak | Wie doet wat, en wanneer | "Daan werkt elke eerste maandag alle apparaten bij" | "Iedereen moet veilig zijn" |
| Techniek | techniek | Wat het systeem zelf doet om de afspraak te steunen (in E2: maatregel) | Automatische updates | Een regel dat iedereen oplet |
| Omweg | omweg | De weg met de minste moeite om een zware regel heen | Het wachtwoord op een geeltje | De wachtwoordmanager |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een strengere regel is veiliger | "Langer wachtwoord, vaker wisselen"; exit-ticket vraag 2 | Laat op slide 4 de stappen per weg tellen | Slide 4: de omweg wint | [NIST SP 800-63B-4](https://pages.nist.gov/800-63-4/sp800-63b.html), §3.1.1.2 (geen verplichte samenstellingsregels, geen verplicht periodiek wisselen); [Inglesant en Sasse (2010)](https://doi.org/10.1145/1753326.1753384) (strenge wachtwoordregels werken productiviteit en veiligheid tegen) |
| Wie een fout meldt, moet gestraft worden | Moment 5, B of C | Noem op slide 11 "zonder straf" als afspraak | Straf leidt tot zwijgen, en zwijgen helpt de aanvaller | [Ebert e.a. (2025)](https://doi.org/10.1093/cybsec/tyaf019), samenvatting (straffeloosheid is een ontwerpfactor die melden bevordert) |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket. Er is geen computer nodig.
- Slide 4, 7, 9 en 11 hebben een stap-voor-stap-animatie. Bedien ze in het venster dat de klas ziet, niet in de presentatorweergave.
- De Fotoclub en de leden bestaan niet echt. Er komen geen echte organisaties of wachtwoorden in voor.
- Over wachtwoorden verplicht wisselen (slide 3, 4 en exit-ticket vraag 2): NIST en het NCSC raden af om wisselen zonder reden te verplichten, omdat het omwegen oplevert. Bronnen: NIST SP 800-63B-4, Digital Identity Guidelines (2025), https://pages.nist.gov/800-63-4/sp800-63b.html; NCSC, Authenticatie, een eerste kennismaking (ncsc.nl); geraadpleegd 8 december 2026.
