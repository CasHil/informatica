# Lesplan J1.6: Overerving en polymorfie

| | |
| --- | --- |
| **Code** | J1.6 |
| **Domein** | J Programmeerparadigma's (keuzethema), subdomein J1 Alternatief paradigma |
| **Eindtermen** | J1 (van minstens één extra paradigma de kenmerken beschrijven en er programma's in ontwikkelen: het objectgeoriënteerde paradigma, met overerving en polymorfie) |
| **Niveau** | havo en vwo, met een basisroute en een verdiepingsroute bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | J1.5 Objectgeoriënteerd: gegevens en gedrag samen |
| **Volgende les** | J1.7 Eén probleem, drie paradigma's |
| **Voorkennis** | de klasse `Rekening` met `__init__`, `storten` en `opnemen`, `self`, methode en attribuut (J1.5); `if` met `or` (D1.5, D1.6); een lijst en een `for`-lus daarover (D1.13, D1.14); het woord objectgeoriënteerd (J1.1, J1.5); toestand en bijwerking (J1.1, J1.2) |

**Aansluiting op de buurlessen.** J1.5 leerde de klasse `Rekening(eigenaar, saldo)` met `storten` (geen `return`) en `opnemen` (`False` als het bedrag groter is dan het saldo, anders `True`), en de woorden klasse, object, attribuut, methode en `self`. Havo en vwo beginnen hier gelijk. J1.7 gebruikt een eigen klasse `Product` met een subklasse `Fles`, dus herhaalt niets van deze les.

Woorden in deze les: **overerving**, **bovenklasse** (de klasse waar je van erft), **subklasse** (de klasse die erft; zeg niet "kindklasse"), **overschrijven** (een methode met dezelfde naam in de subklasse vervangt die van de bovenklasse, alleen voor objecten van de subklasse), **polymorfie** (dezelfde aanroep, ander gedrag per soort object) en de **zoekweg** (Python zoekt een methode eerst in de klasse van het object, daarna omhoog). `super()` komt alleen in de verdiepingsroute voor.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een subklasse **schrijven** die van een bovenklasse erft en een methode overschrijft (toepassen). Je laat het zien door in opdracht 1 de kop en de regel in `storten` van een Bonusrekening in te vullen.
2. bij een aanroep **voorspellen** welke methode Python uitvoert (toepassen). Je laat het zien door de klasse te noemen waar Python de methode vindt.
3. **uitleggen** wat polymorfie is (begrijpen). Je laat het zien in één zin, en door te zeggen waarom een lus niet verandert bij een nieuwe soort.

De doelen komen op slide 6, na de ontdekking: de klas ziet eerst zelf dat bijna alles gelijk blijft.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over `storten` en `opnemen` | Schrijft een letter op |
| 0:04 | Ontdekken | 3 tot 5 | Opdracht met de kopie, daarna de drie klassen in beeld | Onderstreept wat verandert, voorspelt per klik |
| 0:12 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:13 | Voordoen: erven | 7 en 8 | Speelt de computer bij een lege subklasse, wisbordvraag | Zegt waar Python zoekt |
| 0:20 | Voordoen: overschrijven | 9 en 10 | Speelt de computer bij een eigen `opnemen`, wisbordvraag | Voorspelt welke `opnemen` het wordt |
| 0:26 | Uitleg: polymorfie | 11 en 12 | Loopt de lus over drie soorten na, wisbordvraag | Voorspelt de uitvoer |
| 0:32 | Begeleide inoefening | 13 | Werkblad 1a voor, 1b samen, 1c alleen | Werkblad opdracht 1 |
| 0:38 | Zelfstandig werken | 14 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route, op papier |
| 0:46 | Afsluiting | 15 en 16 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 7: 5 minuten, met een leerling die de zoekweg aanwijst.

> **Loopt de les uit?** Laat eerst klik 3 op slide 4 weg. Klik daarna op slide 9 en 11 door zonder te laten voorspellen. Kort zo nodig het zelfstandig werken in tot vijf minuten; opdracht 3b wordt dan huiswerk. Sla slide 7, de wisbordvragen en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Ophaalvraag uit J1.5: wat print `print(sam.opnemen(200), sam.saldo)` na `sam.storten(30)` op saldo 100? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: C (`False 130`).
- A (`True 130`): vergeet de controle in `opnemen`.
- B (`False 100`): vergeet de storting.
- D (`False 230`): telt de 200 erbij.

Vraag daarna mondeling: "Wie is `self` bij `sam.opnemen(200)`?" (de kaart van sam) en, uit D1.14: "Wat print `for x in [2, 5, 7]: print(x + 1)`?" (3, 6 en 8). Valt de ophaalvraag tegen, teken dan de kaart van `sam` en loop de drie regels na: zonder `self` is overerving niet te volgen.

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Een nieuwe soort rekening verschilt in één methode; de rest hoef je niet te kopiëren | Code en namen |
| 1 | 7 en 8 | Een subklasse kan alles wat de bovenklasse kan; Python zoekt eerst in de klasse van het object, dan omhoog | Eigen methoden in de subklasse |
| 2 | 9 en 10 | Een methode met dezelfde naam in de subklasse overschrijft die van de bovenklasse | `super()` (opdracht 5) |
| 3 | 11 en 12 | Polymorfie: dezelfde aanroep in een lus, elk object doet wat bij zijn soort hoort | `isinstance`, meervoudige overerving |

**Slide 3, 4 minuten.** De klasse `Rekening` staat op het bord, met regelnummers. Tweetallen maken werkblad Ontdekken a en b: maak in gedachten een kopie en onderstreep wat je moet veranderen. Bijna iedereen onderstreept alleen de `if` in `opnemen`. Vraag: "Hoeveel regels blijven hetzelfde?" en "Wat als de bank wil dat `storten` geen bedrag onder 0 meer toestaat?" (Ontdekken c en d).

**Slide 4, 3 minuten.** Dezelfde drie klassen in beeld. Laat bij elke klik eerst voorspellen.

1. Alleen `opnemen` is anders.
2. Een verbetering in `storten` moet op drie plekken.
3. De nieuwe klassen schrijven alleen op wat anders is. Vraag: "Wat zou Python moeten kunnen?" De klas zegt iets als "zeggen dat het een Rekening is, behalve dat".

**Slide 5, 1 minuut.** De ontdekking in één zin, en de naam: overerving. Zeg tot hier de woorden overerving, subklasse en overschrijven niet.

## Voordoen (hardop denken)

Zeg bij elke aanroep de waarden van `saldo` en `bedrag` hardop, en vraag steeds: "Welke klasse zoekt Python eerst?" Haakt iemand af, laat die leerling dan de zoekweg op het schema met een vinger volgen.

**Slide 7, 5 minuten.** `class Betaalrekening(Rekening): pass`. Bovenaan het schema staat `Rekening` met drie methoden, eronder `Betaalrekening` zonder methoden.

| Klik | Aanroep | Wat je zegt |
| --- | --- | --- |
| 1 | `noor = Betaalrekening("Noor", 20)` | "Python zoekt `__init__`. Eerst in Betaalrekening: leeg. Dan omhoog naar Rekening: daar staat hij." |
| 2 | `noor.storten(10)` | "Dezelfde zoekweg. Het saldo wordt 30. Betaalrekening heeft geen enkele methode, en toch werkt het." |

**Slide 9, 4 minuten.** Betaalrekening krijgt een eigen `opnemen`; regel 3 is het enige verschil. Sam heeft een gewone Rekening met saldo 20, Noor een Betaalrekening met saldo 20. Laat de klas eerst voorspellen.

| Klik | Aanroep | Wat je zegt |
| --- | --- | --- |
| 1 | `noor.opnemen(100)` | "Python vindt `opnemen` meteen in Betaalrekening. 20 min 100 is -80, niet onder -100: True." |
| 2 | `sam.opnemen(100)` | "Sam is een gewone Rekening. 100 is meer dan 20: False. De methode van Rekening is niet weg." |
| 3 | `noor.storten(5)` | "Geen eigen `storten`, dus omhoog naar Rekening. -80 plus 5 is -75." |

Geef daarna het woord: de methode in de subklasse overschrijft die van de bovenklasse, alleen voor objecten van de subklasse.

**Slide 11, 4 minuten.** Sam (Rekening), Noor (Betaalrekening) en Daan (Spaarrekening) hebben alle drie saldo 80. De lus roept bij elk `r.opnemen(120)` aan. Laat de uitvoer eerst op het wisbordje voorspellen.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "`r` is sam, een gewone Rekening. 120 is meer dan 80: False, het saldo blijft 80." |
| 2 | "`r` is noor, een Betaalrekening. 80 min 120 is -40, niet onder -100: True." |
| 3 | "`r` is daan, een Spaarrekening. 120 is meer dan 50: False, het saldo blijft 80." |

Zeg na klik 3: "De regel in de lus is bij alle drie dezelfde. De lus weet niet welke soort rekening het is. Dat heet polymorfie." Zet er het alternatief naast: met een `if` per soort moet je elke lus aanpassen als er een soort bijkomt.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Betaalrekening heeft geen eigen `storten`. Wat doet `noor.storten(10)`? | B (`storten` van Rekening) | 2 | Slide 7, klik 1 en 2; teken de zoekweg samen op het bord |
| 2 | 10 | Daan heeft een Spaarrekening met saldo 200. Wat geeft `daan.opnemen(80)`? | D (False, Spaarrekening beslist) | 2 | Slide 9, klik 1 en 2, met "Welke klasse zoekt Python eerst?" |
| 3 | 12 | Er komt een Jeugdrekening bij. Moet de lus veranderen? | A (nee) | 3 | Slide 11 nog eens; zet de lus naast een versie met `if` per soort |
| 4 | 13 | Werkblad 1c: het saldo na de storting van 30 op een Bonusrekening met 100 | 133 | 1 en 2 | Maak 1b samen af en kort het zelfstandig werken in |

Wat een fout antwoord betekent:

- Moment 1, A: denkt dat een methode in de subklasse zelf moet staan. C: haalt een zusterklasse door elkaar met de bovenklasse. D: denkt dat een ontbrekende methode niets doet.
- Moment 2, A: laat de bovenklasse winnen. B: denkt dat een methodenaam maar één keer mag voorkomen. C: ziet de grens van 50 niet.
- Moment 3, B of C: denkt in een `if` per soort. D: ziet niet dat een eigen `opnemen` ook werkt.
- Moment 4, 130: ziet niet dat de eigen `storten` wint. 100: ziet de storting niet. 163: neemt 10 procent van 100.

**Slide 13, 6 minuten: werkblad opdracht 1.** De Bonusrekening.

- 1a doe jij op het bord: "Een Bonusrekening is een Rekening, dus `class Bonusrekening(Rekening):`. Alleen `storten` is anders, dus alleen die schrijf ik."
- 1b in tweetallen: `self.saldo = self.saldo + bedrag + bedrag // 10`.
- 1c alleen, op het wisbordje; daarna klik je: 133. Dat is moment 4.

## Zelfstandig werken

**Slide 14, 8 minuten.** Begin pas als moment 3 en 4 goed gingen. De slide noemt de routes; de eerste twee minuten werkt iedereen zonder hulp. Wijs de basisroute aan wie twijfelde bij moment 1 of 4; de rest kiest zelf.

| Opdracht | Soort | Inhoud | Basisroute | Verdiepingsroute |
| --- | --- | --- | --- | --- |
| 2 | vastzetting | Per regel de klasse noemen waar de methode staat | in de les | overslaan |
| 3a, 3b | verdieping | `(Rekening)` vergeten; een typfout in de methodenaam | in de les | overslaan |
| 3c | verdieping | Een eigen `__init__` zonder `super()` | huiswerk | in de les |
| 4 | synthese | Een Jeugdrekening typen en de lus testen (computer) | huiswerk | huiswerk |
| 5 | synthese | Spaarrekening met `rente` en `super()` | extra | in de les, op papier |
| 6 | verdieping | Overerving of een `if` per soort | extra | huiswerk |
| 7 | synthese | Dieren met `geluid()` | extra | extra |

Huiswerk: basisroute ongeveer 25 minuten, verdiepingsroute ongeveer 40 minuten. Wat je vaak ziet: bij opdracht 2 de bovenklasse laten winnen, bij 3b denken dat het goed gaat omdat er geen foutmelding komt, en bij 3c niet zien dat `saldo` nooit wordt gezet. Vraag dan: "Welke klasse zoekt Python eerst?" of "Hoe controleer je dat?"

## Afsluiting (exit-ticket)

**Slide 15, 3 minuten.** Op de slide staat `class Kluisrekening(Rekening)` waarvan `opnemen` altijd `False` geeft. Vier vragen op een briefje, met naam, inleveren bij de deur:

1. Je maakt `k = Kluisrekening("Sam", 100)`. Wat geeft `k.storten(20)`, en wat staat daarna in `k.saldo`? (doel 2; goed: niets, want `storten` heeft geen `return`, en 120)
2. Wat geeft `k.opnemen(5)`, en welke methode voert Python uit? (doel 2; goed: `False`, de `opnemen` van Kluisrekening)
3. Wat is polymorfie, in één zin? (doel 3)
4. Wat snap je nog niet?

Is minder dan 80% goed bij vraag 2, begin J1.7 dan met de tekening van een bovenklasse en een subklasse en de vraag "Welke klasse zoekt Python eerst?" Geef wie `Rekening` noemde het briefje terug met diezelfde vraag.

**Slide 16, 1 minuut.** Vooruitblik: je kent nu drie manieren van denken (lussen met een veranderend vakje, functies zonder bijwerkingen, objecten). In J1.7 los je één probleem op alle drie de manieren op.

## Differentiatie havo/vwo

- **Basisroute (havo en wie meer steun nodig heeft):** de zoekweg volgen (opdracht 2), fouten herkennen met en zonder melding (3a en 3b) en thuis de klassen typen en testen (4).
- **Verdiepingsroute (vwo en wie snel is):** een eigen `__init__` zonder `super()` (3c), een eigen attribuut via `super()` (5) en de afweging tussen overerving en een `if` (6). Vwo kent klassen ook uit D1.26 en D1.27, maar overerving is nieuw.
- **Extra (beide):** opdracht 7, dieren met `geluid()`.
- **Meer steun:** teken bij elke opdracht het schema van slide 7, met per aanroep de zoekweg als pijl.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Overerving | overerving (bovenklasse, subklasse) | Een subklasse krijgt alle methoden van de bovenklasse mee | `class Betaalrekening(Rekening):` | Een kopie van `Rekening` met een andere naam |
| Overschrijven | overschrijven | Een methode met dezelfde naam in de subklasse vervangt die van de bovenklasse | `opnemen` in `Betaalrekening` | Een methode met een andere naam, zoals `opnemn` |
| Polymorfie | polymorfie | Dezelfde aanroep, ander gedrag per soort object | `r.opnemen(120)` in een lus over drie soorten | Een `if` per soort in de lus |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een methode moet in de subklasse zelf staan | Moment 1, A | Laat eerst de lege subklasse zien (slide 7) | Slide 7: Python zoekt omhoog | Hypothese |
| De bovenklasse wint altijd | Moment 2, A | Vraag steeds "Welke klasse zoekt Python eerst?" | Slide 9: de zoekweg begint bij de klasse van het object | Hypothese |
| Overschrijven verandert de bovenklasse zelf | "Rekening is nu anders" bij slide 9 | Laat `sam.opnemen` eerst voorspellen | Slide 9, klik 2: Sam gebruikt de gewone methode | Hypothese |
| Een typfout in de methodenaam geeft een foutmelding | Verwacht een fout bij opdracht 3b | Zeg dat een nieuwe naam een nieuwe methode is | Opdracht 3b: Python vindt `opnemen` in de bovenklasse | Hypothese |
| Zusterklassen erven van elkaar | Moment 1, C | Teken alle klassen in één schema | Slide 7: beide hangen aan Rekening | Hypothese |
| Polymorfie betekent veel verschillende methodenamen | "Veel soorten, veel namen" | De lus met één regel (slide 11) | Slide 11: juist dezelfde naam in alle soorten | Hypothese |
| Overerving is altijd beter dan een `if` | Zegt dit bij de afsluiting | Laat opdracht 6 maken | Bij weinig soorten die niet veranderen kan een `if` korter zijn (J2.1) | Hypothese |
| De `__init__` van de bovenklasse draait ook | Opdracht 3c is een raadsel | Laat 3c eerst voorspellen | Opdracht 5: roep de bovenklasse aan met `super()` | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- J1.6` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- De klasse `Rekening` van J1.5 op het bord, met regelnummers.
- Computers met Python, bijvoorbeeld met Thonny, voor opdracht 4, 5 en 7. De rest is op papier.
- De foutmeldingen in opdracht 3 (`TypeError: Betaalrekening() takes no arguments` en `AttributeError: 'SpaarKapot' object has no attribute 'saldo'`) zijn in elke versie van Python 3 vrijwel gelijk.
- Slide 4 (`Kopieen`) en slide 7, 9 en 11 (`Zoekweg`) hangen alleen aan het kliknummer: vooruit, terug en springen geven hetzelfde beeld.
