# Lesplan J2.3: Eindopdracht, bouwen en de keuze verantwoorden

| | |
| --- | --- |
| **Code** | J2.3 |
| **Domein** | J Programmeerparadigma's, subdomein J2 Keuze van een paradigma |
| **Eindtermen** | J2 (voor een probleem een afweging maken tussen paradigma's), J1 (van minstens één extra paradigma de kenmerken beschrijven en er programma's in ontwikkelen en evalueren), D1 (programmacomponenten ontwikkelen in een imperatieve taal), A1 (ontwerpen en ontwikkelen: plannen, bouwen, testen en terugkijken) |
| **Niveau** | havo en vwo, met eigen eisen voor havo en vwo |
| **Duur** | 50 minuten in de les (startles), daarna ongeveer 3 uur (havo) of 4 uur (vwo) thuis; sluit het thema Programmeerparadigma's af |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | J2.2 Practicum: een programma in een nieuw paradigma |
| **Volgende les** | geen: dit is de laatste les van het thema Programmeerparadigma's |
| **Voorkennis** | de drie paradigma's en wat er verandert en waar de regel woont (J1.7); de drie vragen, de drie criteria begrijpelijk, wijzigbaar en testbaar, de keuzekaart en zwakke argumenten (J2.1); omzetten met het vangnet, mijlpalen, de vergelijking in vier zinnen en de wijzigingstest (J2.2); functioneel, objectgeoriënteerd en recursie (J1.2 tot en met J1.6); testen met gewone gevallen en randgevallen (D2.3, D1.9); lijst van dictionaries (D1.17) |

**Dit is de startles van de eindopdracht.** In 50 minuten krijgt de klas de opdracht, de beoordeling en een plan dat je aftekent, en begint ze aan de code. Het meeste werk gebeurt thuis. Wie mijlpaal 3 van J2.2 niet haalde, bespreekt eerst met je wat er is omgezet, voordat je mijlpaal 1 aftekent. Hoe zwaar het cijfer meetelt, staat in het PTA van je school. Het beoordelingsmodel staat bij slide 9.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. met de drie vragen een probleem analyseren en een paradigma **kiezen** met een reden die uit het probleem volgt (analyseren). Je laat het zien door op het planblad bij elke vraag ja of nee te schrijven, en het paradigma met één reden.
2. **uitleggen** waarop de eindopdracht beoordeeld wordt en wat het zwaarst telt (begrijpen). Je laat het zien door te zeggen wat er minstens in je werk moet zitten en welk niveau een verantwoording zonder nadeel haalt.
3. een plan met mijlpalen en uren **opstellen** dat in de beschikbare tijd past (creëren). Je laat het zien met een planblad waarvan de uren optellen tot drie (havo) of vier (vwo).

De doelen komen op slide 5, na de vergelijking van twee verantwoordingen: de klas heeft dan zelf gezien wat een goede verantwoording heeft.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over een zwakke keuze | Schrijft een letter op |
| 0:03 | Ontdekken | 3 en 4 | Twee verantwoordingen naast elkaar | Kiest in tweetallen de betere, zegt waarom |
| 0:11 | Leerdoelen | 5 | Noemt de drie doelen | Luistert |
| 0:12 | Uitleg: de opdracht | 6 en 7 | Drie onderdelen, één regel, vijf problemen | Leest het werkblad mee |
| 0:15 | Controle 1 | 8 | Wisbordvraag over wat erin moet | Schrijft een letter op |
| 0:17 | Uitleg: de beoordeling | 9 | Zeven onderdelen | Leest mee |
| 0:20 | Controle 2 | 10 | Wisbordvraag over het niveau zonder nadeel | Schrijft een letter op |
| 0:22 | Voordoen | 11 | Denkt hardop bij een plan voor een sportclub | Zegt mee |
| 0:28 | Controle 3 | 12 | Wisbordvraag over de uren | Schrijft een letter op |
| 0:30 | Begeleide inoefening | 13 | Planblad; tekent mijlpaal 1 af | Kiest een probleem, vult het planblad in |
| 0:37 | Zelfstandig werken | 14 | Loopt rond, begint bij wie twijfelde | Gegevens, eerste functie, één test |
| 0:46 | Afsluiting | 15 | Exit-ticket, inleverdata | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 11: 6 minuten.

> **Loopt de les uit?** Laat op slide 9 alleen de zeven namen zien; de klas leest de beoordeling thuis. Kort daarna het zelfstandig werken in. Sla controle 4, het aftekenen van mijlpaal 1 en het exit-ticket nooit over: wie zonder plan naar huis gaat, haalt de inleverdatum niet.

## Voorkennis activeren

**Slide 2, 3 minuten.** "Ik koos functioneel, want het is sneller." Wat ontbreekt? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: A (het probleem). Een keuze zonder het probleem is een gok.
- B, C of D: zoekt een stuk code, maar de vraag gaat over de redenering.

Vraag daarna: "Wat is er nog meer zwak aan deze zin?" ("sneller" zonder meting). En: "Wat gebeurt er als `gemiddelde` uit J2.2 een lege lijst krijgt?" (`ZeroDivisionError`). Dat randgeval hoort straks in de tests. Was bij het exit-ticket van J2.2 vraag 3 minder dan 80% goed, laat dan eerst een vergelijking met een criterium, een reden en een nadeel op het bord zien.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 en 4 | Een goede verantwoording heeft vijf dingen | Het beoordelingsmodel |
| 1 | 6 en 7 | Drie onderdelen; minstens één versie is niet imperatief | Een "juist" paradigma per probleem |
| 2 | 9 | Zeven onderdelen; de afweging en de werking tellen het zwaarst | De niveaus per onderdeel (werkblad) |
| 3 | 11 | Een plan: probleem, drie vragen, keuze, nadeel en alternatief, uren | Een planningstool |

**Slides 3 en 4, 8 minuten.**

1. Klik 0: twee verantwoordingen van hetzelfde programma. Tweetallen krijgen een minuut: "Welke is beter, en waarom?" Ze schrijven het in vier woorden op. Dan handen: Sam of Noor?
2. Vraag: "Wat heeft Noor wat Sam niet heeft?" Laat de klas dingen noemen.
3. Daarna één klik per rij; de klas voorspelt eerst een vinkje of een kruisje. Bij rij 5: "'Ik heb het getest' is een bewering, 'zes tests, alle geslaagd' is bewijs."
4. Een leerling vat samen. Schrijf de vijf woorden op het bord: probleem, criteria, nadeel, alternatief, bewijs. Dan slide 4.

Zeg erbij: "Beide programma's werken even goed. Het verschil zit alleen in de verantwoording."

**Slides 6 en 7, 3 minuten.** De drie onderdelen: de kern, een tweede versie, een verantwoording met tests. De regel: minstens één versie is functioneel of objectgeoriënteerd. Imperatief kan het best passen, als de tweede versie dat niet is. Bij de vijf problemen: het paradigma volgt uit de drie vragen; bij C en E zijn er twee verdedigbaar. Een eigen idee mag, na jouw goedkeuring.

**Slide 9, 3 minuten.** Zeven onderdelen, samen 100 punten, elk op niveau 0 tot en met 3; niveau 2 is wat je van iedereen verwacht. Zeg: "Alles op niveau 2 is een 7,0." De afweging en de werking tellen het zwaarst. Noem ook het gesprek (onderdeel 7) en de regels over eigen werk; zeg of een AI-hulp mag.

### Het beoordelingsmodel

Elk onderdeel krijgt een niveau van 0 tot en met 3. Niveau 2 is wat je van iedereen verwacht.

| # | Onderdeel | Punten | Niveau 2 |
| --- | --- | --- | --- |
| 1 | Probleem en keuze | 15 | De drie vragen zijn toegepast op het eigen probleem en de keuze volgt uit een eigenschap van het probleem |
| 2 | De afweging | 20 | Twee criteria met een reden, een echt nadeel en een alternatief |
| 3 | Het programma werkt | 20 | Alle kerneisen werken in de gewone gevallen en de basiseisen van het niveau zijn gehaald |
| 4 | Het paradigma echt gebruikt | 15 | De leerling wijst het kenmerk in de code aan |
| 5 | Tests | 10 | Havo zes tests met één randgeval, vwo acht met twee; allemaal uitgevoerd, met de uitkomst erbij |
| 6 | Vergelijking met de tweede versie | 10 | Dezelfde uitkomst en een verschil dat in de code te zien is; vwo ook de wijzigingstest |
| 7 | Uitleg in het gesprek | 10 | De leerling legt in eigen woorden uit wat een regel doet en waarom hij er staat |

Punten per onderdeel zijn het aantal punten maal het niveau, gedeeld door 3. Het cijfer is 1 + 9 × (totaal : 100). Alles op niveau 1 is een 4,0, alles op niveau 2 een 7,0 en alles op niveau 3 een 10,0. Een verantwoording zonder nadeel of alternatief haalt bij onderdeel 2 hoogstens niveau 1. Een klasse als doos met losse functies, of een `map` met een functie die print, haalt bij onderdeel 4 hoogstens niveau 1.

## Voordoen (hardop denken)

**Slide 11, 6 minuten.** Het plan voor een sportclub (niet in het menu), één klik per regel van het planblad.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Eerst het probleem in één zin: een sportclub houdt leden en hun aanwezigheid bij." |
| 2 | "Blijft er iets bestaan dat verandert? Ja: elk lid heeft een aanwezigheid die groeit. Een reeks bewerkingen? Niet vooral. Een vaste volgorde? Nee." |
| 3 | "Dus objectgeoriënteerd, omdat elk lid een toestand heeft." |
| 4 | "Wat kost het? Meer regels vooraf. Alternatief: een lijst van dictionaries, maar dan staan de regels verspreid. Zonder nadeel haal ik hoogstens niveau 1." |
| 5 | "Ik heb drie uur. Uur 1 de kern met tests, uur 2 de tweede versie, uur 3 de verantwoording en de controle. De kern laat ik zien bij mijlpaal 2." |

Werk het sportclubprobleem niet verder uit: de klas heeft een eigen probleem.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Wat moet er minstens in je werk zitten? | C (twee versies van één onderdeel) | 2 | Lees de drie onderdelen van slide 6 voor en wijs ze aan op het werkblad |
| 2 | 10 | Geen nadeel: welk niveau? | B (hoogstens niveau 1) | 2 | Lees onderdeel 2 op het werkblad voor |
| 3 | 12 | Welk plan past in drie uur? | D | 3 | Vul de uren van het planblad samen in |
| 4 | 13 | Probleem, drie vragen en paradigma | Een paradigma dat uit de drie vragen volgt | 1 | Doe het planblad voor één probleem klassikaal |

Wat een fout antwoord betekent:

- Moment 1, A: past niet bij eindterm J1. B: vergeet het programma. D: een klasse én een lus is geen eis.
- Moment 2, A: ziet niet dat het nadeel een eis is. C: te streng. D: haalt onderdelen door elkaar.
- Moment 3, A: geen marge voor fouten. B: test te laat. C: mist de inleverdatum.
- Moment 4, een paradigma zonder reden: "Welke van de drie vragen was ja?" Een ander paradigma dan jij zou kiezen, is niet per se fout.

**Slide 13, 7 minuten: het planblad.**

1. Regel 1 doe jij voor: een probleem kiezen.
2. Regel 2 doet de klas samen, bij het probleem van één leerling. Help met een vraag, niet met het antwoord: "Wat weet je nu al?"
3. De rest vult iedereen alleen in. Dan gaan probleem, drie vragen en paradigma op het wisbordje: dat is moment 4.
4. Loop langs, lees het planblad en teken mijlpaal 1 af.

## Zelfstandig werken

**Slide 14, 9 minuten.** Begin pas als moment 3 en 4 goed gingen en mijlpaal 1 is afgetekend. Iedereen zet de gegevens in een programma, schrijft de eerste functie of klasse en één test. De eerste twee minuten werkt iedereen zonder hulp (dat is ook de tijd voor het opstarten); daarna eerst de buur, dan jij. Wie klaar is, schrijft een tweede test. Wat niet af is, is huiswerk.

Wie bij moment 3 of 4 fout had, maakt eerst met jou het planblad af. Vraag tijdens het rondlopen: "Hoe controleer je dat je eerste functie klopt?"

**Thuis.** Een schatting van de tijd, op basis van J2.2; pas die aan als de eerste inleveringen langer duren.

| Onderdeel | Havo | Vwo |
| --- | --- | --- |
| De kern bouwen en testen (mijlpaal 2) | 100 minuten | 120 minuten |
| De tweede versie | 30 minuten | 45 minuten, plus de wijzigingstest |
| De verantwoording | 40 minuten | 50 minuten |
| Controle en inleveren | 10 minuten | 15 minuten |
| **Totaal** | **3 uur** | **ongeveer 4 uur** |

**Mijlpalen.** De school bepaalt de data; zet ze op het werkblad en noem ze bij het exit-ticket.

| Mijlpaal | Wat je ziet | Wanneer |
| --- | --- | --- |
| 1 Plan | Het planblad is helemaal ingevuld | In de les |
| 2 Kern en tests | De kern draait en de tests staan; geef binnen drie werkdagen één opmerking | Voorstel: zeven dagen na deze les |
| 3 Inleveren | Alles volgens de checklist | Voorstel: veertien dagen na deze les |
| 4 Gesprek | Vijf minuten, twee regelvragen, waarvan één over de tweede versie | Na het inleveren, in lestijd of een mentoruur |

Wat je vaak ziet, en wat je dan vraagt:

- Een probleem dat te groot is: "Welke twee eisen kun je weglaten?"
- Een keuze zonder reden: "Welke van de drie vragen was ja?"
- Een verantwoording zonder nadeel: "Wat zou iemand zeggen die dit niet kiest?"
- Een klasse met alleen losse functies: "Wat zijn hier de gegevens, en wat is het gedrag?"

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Twee vragen op een briefje, met naam, inleveren bij de deur:

1. Schrijf je plan in drie zinnen: probleem en drie vragen, keuze met reden, uren. (doel 1 en 3)
2. Welke mijlpaal lever je wanneer in? (doel 2)

Na de les: vraag 1 met een plan dat klopt … %, keuze zonder reden … %, uren die niet optellen … %. Is minder dan 80% goed, bespreek die plannen dan apart vóór mijlpaal 2. Dit is de laatste les van het thema.

## Differentiatie havo/vwo

- **Havo:** een kern van minstens drie functies of twee klassen met drie methoden, zes tests (één randgeval), een tweede versie van één functie of methode, één pagina verantwoording.
- **Vwo:** een kern van minstens vier functies of twee klassen met vier methoden, acht tests (twee randgevallen), een tweede versie van de kern met de wijzigingstest, anderhalve pagina verantwoording met regel 7.
- **Sneller klaar:** een tweede onderdeel in een ander paradigma, en de afweging aanscherpen.
- **Meer steun nodig:** kies probleem A of B (die sluiten aan bij J2.2) en gebruik de keuzekaart van J2.1 als sjabloon.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Verantwoording | verantwoording | Waarom je dit paradigma koos, met de vijf dingen | Noors tekst op slide 3 | Een bouwverslag |
| Tweede versie | tweede versie | Eén onderdeel of de kern in een ander paradigma | Een `filter` naast een lus | Dezelfde code met andere namen |
| Planblad | planblad | Zes regels: probleem, vragen, keuze, nadeel, tweede paradigma, uren | Het sportclubplan (slide 11) | Alleen een lijstje uren |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De verantwoording vertelt wat je deed | Een tekst over de volgorde van bouwen | Slide 3 | Noor zegt waarom, niet wat ze deed | Hypothese |
| Een goede keuze heeft geen nadeel | Geen nadeel; moment 2, A of D | Noem het nadeel hardop (slide 11, klik 4) | Zonder nadeel hoogstens niveau 1 | Hypothese |
| De tweede versie is een kopie | Het kenmerk ontbreekt | De regel op slide 6 | "Waar zit het kenmerk in deze versie?" | Hypothese |
| Meer paradigma's is beter | Klassen, `map` en `filter` zonder reden | Slide 9: de afweging telt het zwaarst | De keuze moet bij het probleem passen | Hypothese |
| Een eigen probleem is altijd beter | Een idee dat de uren overschrijdt | Moment 3 en het planblad | Mijlpaal 1: kleiner maken | Hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling; de leerling bewaart het en levert het met het werk in.
- Wisbordjes en stiften, de klassenlijst voor de parafen, briefjes voor het exit-ticket, de inleverdata.
- Computers met Python 3.11 of nieuwer; thuis ook Python (bijvoorbeeld Thonny).
- Slide 3 is interactief en werkt met klikken. Bedien hem in het venster dat de klas ziet, niet in de presentatorweergave.
- De regels over eigen werk volgen D1.25; de regels van de school gaan vóór. Beslis vooraf of een AI-hulp mag.
