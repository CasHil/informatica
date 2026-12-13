# Lesplan P.9: Bouwronde 4, afmaken en opruimen

| | |
| --- | --- |
| **Code** | P.9 |
| **Domein** | P Eindproject kern (samen A1, A3, D1, D2) |
| **Eindtermen** | A1 (ontwerpen en ontwikkelen: een product afmaken, de omvang bevriezen en het zo opleveren dat een ander het kan gebruiken), A3 (samenwerken: afspraken nakomen en elkaars werk testen), D1 (programmacode zo structureren dat anderen hem kunnen begrijpen en beoordelen), D2 (code herschrijven met de tests als vangnet zonder dat het gedrag verandert) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten; les 9 van een eindproject van twaalf lessen |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | P.8 Bouwronde 3: verwerken wat de demo opleverde |
| **Volgende les** | P.10 Testen met echte gebruikers |
| **Voorkennis** | de vijf vragen voor leesbare code en opknappen zonder dat de uitvoer verandert (D1.20); herschrijven in kleine stappen met de tests als vangnet, en een rode test: de laatste stap terugdraaien (D2.5); een bekend gebrek opschrijven (D1.25); de taken, het plan, de laten-liggen-lijst en het bouwlogboek met schatting en werkelijke tijd (P.8); de opdrachtkaart en een demo waarin de gebruiker bedient (P.7) |

**Mijlpaal 9** teken je in twee delen af: 9a de bevroren lijst en 9b het product af. De bevroren lijst, de opgeruimde code en de README zijn bewijs voor de onderdelen over het product en de samenwerking.

**Wat de groep heeft:** de eisenlijst en functiekaarten (P.2, P.3, bijgewerkt na P.8), versiebeheer en de stand-up (P.4, P.5), de testtabel (P.6), de opdrachtkaart (P.7), en het bouwlogboek met schatting en werkelijke tijd en de lijst van wat blijft liggen (P.8, werkblad opdracht 3 en 4). Wie in P.8 nog geen regelvraag kreeg, krijgt hem vandaag.

**Wat P.10 nodig heeft:** geregelde testers (werkblad opdracht 6) en een groep die haar bekende gebreken kan noemen.

**Het voorbeeld** is de voorraadhulp van Eva, Tim en Mo voor Dewi, uit P.7 en P.8.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. **benoemen** wat na het bevriezen nog mag (fouten herstellen, opruimen, de README) en wat niet (nieuwe functies), en wat niet af is opschrijven als bekend gebrek (begrijpen). Je ziet het in controle 1, werkblad opdracht 2 en exit-ticket vraag 1;
2. de code **opruimen** in kleine stappen, met na elke stap alle tests, en bij een rode test de laatste stap terugdraaien (toepassen). Je ziet het in controle 2, werkblad opdracht 3 en exit-ticket vraag 2;
3. een README **schrijven** die vier vragen beantwoordt en die een ander laten testen (creëren). Je ziet het in controle 3, werkblad opdracht 4 en 5 (mijlpaal 9b) en exit-ticket vraag 3.

De doelen komen op slide 6, nadat de klas op slide 3 tot 5 zelf heeft gemerkt dat niemand kan raden welk bestand het programma start.

Dit is een projectles: 15 minuten instructie (6 minuten opening, dan drie stukken met elk een controle), 30 minuten werk (bevriezen 7, opruimen 12, README 11) en 5 minuten afsluiting. Er komt geen nieuwe Python bij.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over herschrijven | Schrijft een letter op |
| 0:02 | Ontdekken | 3 tot 5 | De map van een groep: welk bestand start het? | Voorspelt, kijkt |
| 0:05 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:06 | Uitleg: bevriezen | 7 | Wat nog mag | Zegt de regels mee |
| 0:07 | Controle 1 | 8 | Wisbordvraag | Schrijft een letter op |
| 0:08 | Voordoen: opruimen | 9 | Ruimt op in stappen, met een rode test | Voorspelt groen of rood |
| 0:11 | Controle 2 | 10 | Wisbordvraag | Schrijft een letter op |
| 0:12 | Uitleg en voordoen: README | 11 en 12 | De vier vragen, een voorbeeld | Noemt de vier vragen |
| 0:14 | Controle 3 | 13 | Wisbordvraag | Schrijft een letter op |
| 0:15 | Bevriezen | 14 | Stand-up, tekent 9a af | Opdracht 1 en 2 |
| 0:22 | Opruimen | 15 | Loopt rond, stelt regelvragen | Opdracht 3 |
| 0:34 | README | 16 | Wisselt de groepen om 0:42, tekent 9b af | Opdracht 4 en 5 |
| 0:45 | Afsluiting | 17 en 18 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 9: 3 minuten, met een voorspelling halverwege.

> **Loopt de les uit?** Sla controle 3 (slide 13) over en zeg de vier vragen zelf nog eens. Is dat niet genoeg, laat bij het opruimen dan alleen namen, constanten en oude bestanden doen; dubbele code naar een functie wordt huiswerk. Kort de README-test (0:42) en het exit-ticket nooit in, ook vraag 4 niet.

## Voorkennis activeren

**Slide 2, 2 minuten.** "Je herschrijft code. Wat moet gelijk blijven?" Bordjes tegelijk omhoog.

- Goed: B, het gedrag.
- A, C of D: noemt wat je juist verandert. Vraag: "En wat verandert er niet?"

Vraag daarna mondeling: "Hoe weet je dat het gedrag gelijk bleef?" Alle tests, na elke stap. Dan, met een naamstokje: "Noem één van de vijf vragen voor leesbare code uit D1.20." Die heb je straks nodig bij het opruimen.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Een map moet zichzelf uitleggen | Regels voor de README |
| 1 | 7 | Bevriezen: geen nieuwe functies, wel fouten, opruimen en de README | Nieuwe regels voor versiebeheer |
| 2 | 9 | Opruimen in kleine stappen, met de tests als vangnet | Nieuwe soorten opruimen (het zijn de vragen van D1.20 en de stappen van D2.5) |
| 3 | 11 en 12 | Een README beantwoordt vier vragen, voor iemand die het product niet kent | Uitleg van de code (vwo: apart stuk), opmaak |

**Slides 3 tot 5, 3 minuten.** Zeg tot slide 5 niets over regels.

1. Slide 3: "Het is het einde van bouwronde 4. Eva, Tim en Mo geven hun map aan Dewi. Welk bestand start de voorraadhulp?" Iedereen schrijft een letter (A tot en met H). Turf.
2. Slide 4, klik 1: het is C (`voorraad_nieuw2_def.py`); de tests zijn E. "Kon Dewi dat raden?" Klik 2: de opgeruimde map, met een README met de startregel.
3. Een leerling zegt in eigen woorden wat er gebeurde. Dan slide 5: "Een map moet zichzelf uitleggen."

Helpende vragen: "Wat weet de maker dat Dewi niet weet?" en "Wat is er veranderd, behalve de namen?"

**Verbinding:** slide 5 is de les van P.7 (jij kent de weg, de gebruiker niet), nu voor de hele map. Slide 9 is herschrijven met de tests als vangnet uit D2.5, nu op het eigen product.

## Voordoen (hardop denken)

**Slide 7, 1 minuut.** "Bevriezen betekent: het plan is vol. Een nieuw idee schrijf je op voor later. Een fout die de hoofdtaak blokkeert, herstel je wel: dat is afmaken. Wat uit P.8 niet af is en niet blokkeert, wordt een bekend gebrek, met één zin voor de gebruiker: wat kan ze dan doen?"

**Slide 9, 3 minuten.** Loop de code regel voor regel na en noem de waarden hardop. Vraag bij elke klik: "Wat is de kleinste stap?" en "Zijn de tests nog groen?" Vóór klik 2 voorspelt de klas groen of rood.

| Klik | Wat je zegt |
| --- | --- |
| 0 | "De waarschuwing staat op twee plekken, met een 5 zonder naam. Alle drie de tests slagen: dat is mijn vangnet. Zonder tests ruim ik niet op." |
| 1 | "Stap 1: de 5 wordt MINIMUM, bovenaan. Alle tests groen." |
| 2 | "Stap 2: 'is het bijna op?' wordt een functie. Wie denkt dat het goed gaat? … Rood, alle drie. Ik typte `>` in plaats van `<`. Ik repareer niet verder op iets wat rood is: ik draai de laatste stap terug." |
| 3 | "Dezelfde stap opnieuw, nu met `<`. Groen. De vraag staat nu op één plek." |
| 4 | "Stap 3: `n`, `a` en `l` worden `naam`, `aantal` en `lijst`. De tests noemen alleen `verkoop` en `bestel`, dus die blijven gelijk. Alles groen." |

Slotzin: "Kleine stappen zijn niet traag. Grote stappen zijn traag: dan zoek je een fout in alles." Haakt iemand af, draai dan de laatste stap terug en laat de rode test voorlezen.

**Slides 11 en 12, 2 minuten.** "Vier vragen, in deze volgorde. Wat is het, en voor wie: één of twee zinnen. Hoe start je het: de exacte regel. Hoe doe je de hoofdtaak: de opdrachtkaart van P.7, met de stappen. Wat kan het niet: de bekende gebreken, met wat Dewi dan doet." Bij slide 12: "De startregel kopieer ik uit mijn terminal. Staat daar een fout in, dan start niemand het. En ik zeg eerlijk wat het niet kan: dan is het een eerlijk product, geen kapot product."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Je groepsgenoot bedenkt een leuke knop. Wat doe je? | D (idee voor later) | 1 | Slide 7 nog eens; nieuwe functie of blokkerende fout? |
| 1b | 8 | Een fout die de hoofdtaak blokkeert. Is dat een bekend gebrek? (ja of nee) | Nee | 1 | Zeg: die herstel je. Een bekend gebrek blokkeert de hoofdtaak niet |
| 2 | 10 | Na een opruimstap faalt een test. Wat doe je? | A (terugdraaien) | 2 | Slide 9, klik 2 en 3 |
| 2b | 10 | Je vervangt `5` door `MINIMUM`. Is dat opruimen? (ja of nee) | Ja | 2 | Vraag: "Verandert wat het programma doet?" Nee, dus opruimen |
| 2c | 10 | Je bouwt er een knop bij. Is dat opruimen? (ja of nee) | Nee | 2 | Zeg: opruimen verandert het gedrag niet, een knop wel |
| 3 | 13 | Welke zin hoort in de README voor Dewi? | C (de startregel) | 3 | Slide 11; zeg per optie welke vraag hij beantwoordt |
| 3b | 13 | De README legt elke functie uit. Is dat een goede README voor Dewi? (ja of nee) | Nee | 3 | Vraag: "Wie leest dit? Dewi?" Zij wil weten hoe ze het start |

Wat een fout antwoord betekent:

- Moment 1b, ja: de leerling ziet een blokkerende fout als iets wat je mag laten liggen.
- Moment 1, A: onderschat het werk; elke functie kost testen en uitleg. B: een README die iets belooft wat er niet is. C: een belofte die je misschien niet waarmaakt. Vervolgvraag: "En als Dewi zonder die knop niet verder kan?" Dan is het een blokkerende fout, en die herstel je.
- Moment 2, B of D: ziet de test als het probleem; bij opruimen is hij het bewijs. C: fouten stapelen zich op.
- Moment 2b, nee: de leerling ziet een naam of constante als nieuw gedrag. Moment 2c, ja: hij ziet een knop als opruimen.
- Moment 3, A: uitleg van code, voor ontwikkelaars. B: gaat over de makers. D: Dewi leest geen code.
- Moment 3b, ja: de leerling ziet een README als uitleg van de code.

**Wij doen, slide 10.** Doe samen een volgende opruimstap in het voorbeeld: boven de functie `verkoop` staat nog geen zin. De klas schrijft de zin op een wisbordje. Help met een vraag: "Wat doet `verkoop` in één zin?" Goed: bijvoorbeeld "Trekt het aantal af van de voorraad en meldt als een product bijna op is." Daarna ruimt elke groep zelf op (opdracht 3).
**Mijlpaal 9a, de bevroren lijst (slide 14).** Teken af als:

1. alle taken uit P.8 erop staan, met af of open, en de werkelijke tijd naast de schatting;
2. wat open is en niet blokkeert, een bekend gebrek is met een reden en een zin voor de gebruiker;
3. nieuwe ideeën apart staan, niet in het plan.

Doe tegelijk de steekproef op mijlpaal 8: open bij een paar groepen de eisenlijst en de functiekaarten. Klopt het niet, dan is bijwerken hun eerste klus (opdracht 2b).

**Mijlpaal 9b, het product af (slide 16).** Teken af als:

1. alle tests slagen; laat er één uitvoeren die jij aanwijst;
2. de map is opgeruimd: één programma, één testbestand, een README, eventueel een map `oud`;
3. een andere groep de README heeft getest, en de groep per punt een besluit heeft;
4. elk lid een regelvraag heeft gehad (in P.8 of nu), met niveau 0 tot en met 3.

## Zelfstandig werken

**Slides 14 tot 16, 30 minuten.** Begin pas als controle 1 en 2 goed gingen; doe anders eerst nog een voorbeeld op het bord. De eerste twee minuten van elk stuk werkt iedereen zonder hulp (behalve de stand-up). De computers staan al aan met het product open.

| Opdracht | Inhoud | Tijd | Havo | Vwo |
| --- | --- | --- | --- | --- |
| | Stand-up (slide 14) | 2 minuten | | |
| 1 | Schatting tegen werkelijke tijd | 2 minuten | drie taken | alle taken, plus 1c |
| 2 | De bevroren lijst | 3 minuten | in de les | in de les |
| 3 | Opruimen | 12 minuten | namen, constanten, commentaar, map | ook dubbele code naar een functie (3c) |
| 4 | De README | 8 minuten | de vier vragen | ook "Voor ontwikkelaars" |
| 5 | Een andere groep test de README | 3 minuten | in de les | in de les |
| 6 | Testers voor P.10 | | thuis of na de les | thuis of na de les |
| 7 | Het product van een andere groep starten | | extra | extra |

Wie bij controle 1 of 2 fout zat, begint met jou aan opdracht 3a (alle tests groen). Vraag bij opdracht 3 "Wat was je laatste stap, en wat zeiden de tests?" en bij opdracht 4 "Hoe weet je dat een ander dit kan starten?".

Een groep waarvan de tests falen, herstelt eerst de fout of de test; die tijd gaat af van het opruimen, niet van de README. Dubbele code naar een functie kost ongeveer 15 minuten per plek: dat is deels huiswerk.

Tijdbewaking:

- 0:15: "Stand-up: wat is af, wat is open, waar heb ik hulp bij nodig?"
- 0:17: "Opdracht 1 en 2. Hand omhoog voor het aftekenen."
- 0:22: "Opruimen. Eerst alle tests groen. Eén stap, dan alle tests."
- 0:30: "Nog vier minuten opruimen. Wat niet lukt, is huiswerk."
- 0:34: "README. Vier vragen, in deze volgorde."
- 0:42: "Wissel. Een ander leest alleen de README. Makers zwijgen."
- 0:45: "Leg vast en deel."

| Wat je ziet | Wat je vraagt |
| --- | --- |
| "Nog één kleine functie" | "Staat die op je lijst? Dan valt er iets af." |
| Opruimen zonder tests | "Welke test laat zien dat het gedrag gelijk blijft?" |
| Alles in één keer opruimen | "Wat was je laatste stap, en wat zeiden de tests?" |
| Een README die de code uitlegt | "Wie leest dit? Dewi?" |
| Een README die alleen op de laptop van de maker werkt | "Werkt het ook uit de gedeelde versie?" |

**Huiswerk:** verwerken wat de testende groep vond, opruimen en README afmaken, de bevroren lijst bijwerken. Havo ongeveer 20 minuten, vwo ongeveer 30 minuten.

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Eerst leggen de groepen vast en delen ze. Dan vier vragen op een briefje, alleen, met naam:

1. Wat mag na het bevriezen nog wel, en wat niet? (doel 1)
2. Je ruimt op en een test faalt. Wat doe je, en waarom? (doel 2)
3. Noem de vier vragen waar een README antwoord op geeft. (doel 3)
4. Wie test jullie in P.10, en wanneer? (regelt de testers)

Na de les: vraag 1 goed … %, vraag 2 terugdraaien … % (test aanpassen of weghalen … %), vraag 3 alle vier … %. Is vraag 2 bij minder dan 80% goed, begin P.10 dan met een voorbeeld op het bord: een opruimstap maakt een test rood; wat is je eerste stap? Is vraag 3 bij minder dan 80% goed, lees aan het begin van P.10 een README voor en laat zeggen welke vraag ontbreekt.

Sorteer de briefjes op vraag 4. Spreek een groep zonder testers vóór P.10 aan: testers regelen kost een of twee dagen (zie het lesplan van P.10).

**Slide 18.** "Volgende les testen echte gebruikers jullie product. Zorg dat ze er zijn."

## Differentiatie havo/vwo

- **Havo:** de vijf vragen van D1.20 op het hele product, de README met vier vragen, de bevroren lijst met minstens één bekend gebrek, schatting tegen werkelijk voor drie taken.
- **Vwo:** ook dubbele code naar een functie met een test erbij (opdracht 3c), het kopje "Voor ontwikkelaars", en opdracht 1c.
- **Sneller klaar:** opdracht 7. Niet aan het eigen product werken.
- **Meer steun nodig:** de beginzinnen bij opdracht 4. Begin met de tests: eerst alles groen. Een groep met een blokkerende fout herstelt die eerst; het opruimen wordt dan huiswerk.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Bevriezen | bevriezen | Afspreken dat er geen nieuwe functies meer bijkomen | Een knopidee opschrijven voor later | Het idee er toch even bij bouwen |
| Bekend gebrek | bekend gebrek | Iets wat het product niet kan, wat je weet en laat liggen (D1.25) | Geen zoekfunctie: "Blader met kiezen 1" | Een fout die de hoofdtaak blokkeert |
| Opruimen | opruimen | De code veranderen zonder het gedrag te veranderen | `5` vervangen door `MINIMUM` | Er een knop bij bouwen |
| README | README | Een tekstbestand dat een ander vertelt hoe hij het product gebruikt | De startregel `python voorraadhulp.py` | Uitleg van elke functie |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Opruimen is nog even iets bijbouwen | "Ik maak er meteen een knop bij" | Slide 7 en moment 1 | Opruimen verandert het gedrag niet | Hypothese |
| Een rode test is een slechte test | Moment 2, B of D | Slide 9, klik 2 | Bij opruimen heeft de test gelijk (D2.5) | Hypothese |
| Een README beschrijft de code | De README legt functies uit | Slide 11: vier vragen | De lezer is Dewi | Hypothese |
| Wat niet af is, mag je verzwijgen | Geen "wat het nog niet kan" | Slide 7: niet af wordt bekend gebrek | Slide 12: eerlijk zeggen wat het niet kan | Hypothese |
| Mijn map is duidelijk | De groep laat hem niet testen | Slide 4: niemand kon het raden | De README-test van opdracht 5 | Hypothese |
| De schatting klopte bijna | Geen vergelijking met het logboek | Opdracht 1 | Keer 1,5 is een vuistregel, geen wet | Hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Per groep een computer met het product open, en de gedeelde versie. Het plan en het bouwlogboek uit P.8.
- De koppeling van de groepen voor de README-test, vooraf gemaakt.
- Wisbordjes en stiften, naamstokjes, briefjes voor het exit-ticket, je lijst voor de regelvragen.
- Slide 4 en 9 zijn interactief. Bedien ze in het venster dat de klas ziet, niet in de presentatorweergave. Op slide 9 slagen alle tests in elke stand behalve stand 2, waar `>` alle drie laat falen.
