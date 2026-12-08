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

**Aanname.** Nagekeken tegen de echte J1.5 en J1.7. Ik reken op wat J1.5 heeft geleerd: de klasse `Rekening(eigenaar, saldo)` met `storten` (het saldo gaat omhoog, geen `return`) en `opnemen` (geeft `False` als het bedrag groter is dan het saldo, anders `True` met een lager saldo), en de woorden klasse, object, attribuut, methode en `self`. Havo en vwo zijn hier gelijk begonnen, want J1.5 behandelt klassen vanaf nul. Het woord `super()` en een overschreven `__init__` komen alleen in de verdiepingsroute voor. J1.7 gebruikt klasse, methode, overerving en polymorfie zoals hier, met een eigen klasse `Product` en een subklasse `Fles`; ik gebruik rekeningen, zodat J1.7 niets herhaalt. Het woord "overschrijven" betekent in deze les alleen: een methode in de subklasse met dezelfde naam als in de bovenklasse. J1.6 belooft in de afsluiting alleen dat J1.7 één probleem op drie manieren oplost.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een subklasse **schrijven** die van een bovenklasse erft, en daarin een methode overschrijven (toepassen). Je laat het zien door in opdracht 1 de kop en de regel in `storten` van een Bonusrekening in te vullen. Controle 4 toetst dat: het antwoord 133 klopt alleen als jouw regel klopt;
2. bij een aanroep van een methode op een object **voorspellen** welke methode Python uitvoert: eerst de klasse van het object, daarna omhoog (toepassen). Je laat het zien door de klasse te noemen waar Python de methode vindt (controle 1 en 2, exit-ticket vraag 1 en 2);
3. **uitleggen** wat polymorfie is en laten zien in een lus over een lijst met objecten van verschillende soorten (begrijpen). Je laat het zien door in één zin te zeggen wat polymorfie is en waarom de lus niet verandert bij een nieuwe soort (controle 3, exit-ticket vraag 3).

Waarom dit ertoe doet: zonder overerving kopieer je code, en moet je elke verbetering op meerdere plekken doen. Met overerving schrijf je alleen op wat een soort anders doet. En met polymorfie kan een programma werken met allerlei soorten dingen zonder te weten welke soort het voor zich heeft: een nieuwe soort erbij betekent een nieuwe klasse, niet een aangepaste lus. In J1.7 zie je wat dat oplevert.

De doelen komen op slide 6, na de ontdekking. Dat is een bewuste keuze: de leerlingen zien eerst zelf dat bijna alles gelijk blijft, en dan pas krijgt het een naam. De slide toont per doel het werkwoord en het criterium.

Vaste woorden in deze les: **overerving**, de **bovenklasse** (de klasse waar je van erft) en de **subklasse** (de klasse die erft; ik zeg niet "kindklasse"). **Overschrijven**: een methode met dezelfde naam in de subklasse, die die van de bovenklasse vervangt voor objecten van de subklasse. **Polymorfie**: dezelfde aanroep, ander gedrag per soort object. De **zoekweg** is de volgorde waarin Python een methode zoekt: eerst de klasse van het object, daarna omhoog. Klasse, object, methode, attribuut en `self` zoals in J1.5.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Vraag over `storten` en `opnemen`, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:04 | Ontdekken | 3, 4, 5 | Geeft de opdracht met de betaalrekening, laat dan de drie klassen naast elkaar zien | Onderstreept welke regels veranderen, voorspelt per klik |
| 0:12 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:13 | Uitleg stap 1 en voordoen | 7 | Speelt de computer: de zoekweg bij een subklasse zonder methoden | Zegt waar Python zoekt |
| 0:18 | Controle 1 | 8 | Wisbordvraag | Schrijft, steekt op |
| 0:20 | Uitleg stap 2 en voordoen | 9 | Speelt de computer: overschrijven | Voorspelt welke `opnemen` het wordt |
| 0:24 | Controle 2 | 10 | Wisbordvraag | Schrijft, steekt op |
| 0:26 | Uitleg stap 3 en voordoen | 11 | Speelt de lus over drie soorten rekeningen | Voorspelt de uitvoer |
| 0:30 | Controle 3 | 12 | Wisbordvraag over een vierde soort | Schrijft, steekt op |
| 0:32 | Begeleide inoefening en controle 4 | 13 | 1a op het bord, daarna loslaten | Werkblad opdracht 1 |
| 0:38 | Zelfstandig werken | 14 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route, op papier |
| 0:46 | Afsluiting | 15, 16 | Exit-ticket, vooruitblik | Vult briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 7: 5 minuten, met een leerling die de zoekweg aanwijst. Daarna volgt controle 1.

Optelling: 4 + 8 + 1 + 5 + 2 + 4 + 2 + 4 + 2 + 6 + 8 + 3 + 1 = 50 minuten.

Loopt de les uit: eerst vervalt de klik 3 op slide 4 (de klas heeft het idee dan al gezien; scheelt een minuut). Daarna vervalt het voorspellen per klik op slide 9 en 11: ik klik door en zeg de zoekweg erbij (scheelt twee minuten). Is dat niet genoeg, dan kort ik het zelfstandig werken in tot vijf minuten; opdracht 3b wordt dan huiswerk. Stap 1 (slide 7), controle 1 tot en met 3 en het exit-ticket sla ik nooit over.

Huiswerk: basisroute ongeveer 25 minuten (opdracht 3c en 4, op de computer), verdiepingsroute ongeveer 40 minuten (opdracht 4, 5, 6, op de computer). Wat van de eigen route in de les niet af is, komt erbij.

## Voorkennis activeren

**Slide 2, 4 minuten.** Eén ophaalvraag uit J1.5. De klasse `Rekening` staat op het bord of op het werkblad.

```python
sam = Rekening("Sam", 100)
sam.storten(30)
print(sam.opnemen(200), sam.saldo)
```

Wat print dit? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: C (`False 130`). Na `storten` is het saldo 130. `opnemen(200)` is meer dan 130, dus `False`, en het saldo blijft 130.
- Wie A (`True 130`) kiest, vergeet de controle in `opnemen`.
- Wie B (`False 100`) kiest, vergeet de storting.
- Wie D (`False 230`) kiest, telt de 200 erbij.
- Vervolgvraag, mondeling: "Wie is `self` bij `sam.opnemen(200)`?" De kaart van `sam`.
- Tweede vraag, mondeling, uit D1.14 (een eerdere unit): "Wat print `for x in [2, 5, 7]: print(x + 1)`?" Drie regels: 3, 6 en 8. Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Wie dit niet weet, loopt de lus op slide 11 nog niet zelf na; dan loop ik die daar langzamer na.

Valt de ophaalvraag tegen (minder dan 80% goed), dan teken ik de kaart van `sam` en loop ik de drie regels na. Zonder `self` en de controle in `opnemen` is overerving niet te volgen.

Waar deze les op bouwt, uit de lessen zelf:

- J1.5: een klasse met `__init__`, `storten` en `opnemen`, het object voor de punt wordt `self`, een methode kan met `return` melden of het gelukt is.
- D1.6: de voorwaarde `bedrag > 50 or bedrag > self.saldo`, met `or`.
- D1.13 en D1.14: een lijst en een `for`-lus daarover, voor de lus op slide 11.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Een nieuwe soort rekening verschilt in één methode van de rest; de rest hoef je niet te kopiëren (zelf ontdekt) | Nog geen code voor overerving, geen namen |
| 1 | 7, 8 | Een subklasse (`class Betaalrekening(Rekening):`) kan alles wat de bovenklasse kan; Python zoekt een methode eerst in de klasse van het object en gaat dan omhoog | Nog geen eigen methoden in de subklasse |
| 2 | 9, 10 | Een methode met dezelfde naam in de subklasse overschrijft die van de bovenklasse, alleen voor die subklasse | Geen `super()`, geen overschreven `__init__` (verdiepingsroute, opdracht 5) |
| 3 | 11, 12 | Polymorfie: dezelfde aanroep in een lus, elk object doet wat bij zijn soort hoort | Geen `isinstance`, geen meervoudige overerving |

**Verbinding:** op slide 9 wijst een leerling bij regel 3 de regel aan die de klas in de ontdekking onderstreepte (van de vorige les en de ontdekking naar de code), en op slide 11 is de lus dezelfde `for`-lus over een lijst als in D1.14, nu met objecten erin.

**Demo's (slide 4, 9 en 11).** De klas voorspelt per klik. Bij slide 4 let ze op welke regels in de drie klassen gelijk zijn, en een leerling verklaart waarom een verbetering in `storten` op drie plekken moet. Bij slide 9 en 11 let ze op de klasse waar de pijl van de zoekweg eindigt, en een leerling verklaart waarom `sam.opnemen` niet verandert.

Bewust niet in deze les: `super()`, meervoudige overerving, abstracte klassen, en de vraag wanneer overerving een slechte keuze is (J2.1 en de verdieping in opdracht 6). Wat J1.7 daarvan nodig heeft, vult J1.7 zelf in.

**Ontdekken (slide 3, 4 en 5, 8 minuten).**

1. Slide 3 (4 minuten). Op het bord staat de klasse `Rekening` van J1.5 (`__init__`, `storten`, `opnemen`). De bank wil een nieuwe soort: een Betaalrekening mag tot 100 euro negatief staan. In tweetallen (werkblad Ontdekken a): maak in gedachten een kopie van `Rekening`, noem hem `Betaalrekening` en onderstreep wat je moet veranderen. Daarna Ontdekken b: dezelfde vraag voor een Spaarrekening waarvan je per keer niet meer dan 50 mag opnemen. Ik bespreek: bijna iedereen onderstreept alleen de `if` in `opnemen`. Vragen die helpen: "Hoeveel regels blijven hetzelfde?" "Wat gebeurt er als de bank wil dat `storten` voortaan alleen positieve bedragen toestaat?"
2. Slide 4 (3 minuten). Hetzelfde in beeld: drie klassen, drie methoden, alleen `opnemen` is anders (klik 1). Klik 2: een verbetering in `storten` moet op drie plekken. Klik 3: wat als de nieuwe klassen alleen opschrijven wat anders is? Eerst voorspellen: "Wat zou Python moeten kunnen?" De klas zegt iets als: "zeggen dat het een Rekening is, behalve dat".
3. Slide 5 (1 minuut). De ontdekking in één zin. Nu krijgt het een naam: overerving.

Ik zeg tot slide 5 de woorden overerving, subklasse en overschrijven niet.

## Voordoen (hardop denken)

Ik loop de code bij elke aanroep regel voor regel na en zeg de waarden van `saldo` en `bedrag` hardop. Haakt een leerling af (kan de zoekweg niet aanwijzen), dan ga ik terug naar het schema van slide 7 en laat ik de leerling de zoekweg met een vinger volgen.

**Slide 7, 5 minuten.** `class Betaalrekening(Rekening): pass`. Ik speel de computer, één klik per aanroep. Vaste vraag: "Welke klasse zoekt Python eerst?" Ik wijs op het schema: bovenaan `Rekening` met drie methoden, eronder `Betaalrekening` zonder methoden.

| Klik | Aanroep | Wat ik zeg |
| --- | --- | --- |
| 1 | `noor = Betaalrekening("Noor", 20)` | "Python zoekt `__init__`. Eerst in de klasse van het object: Betaalrekening. Staat hij daar? Nee, die klasse is leeg. Dan omhoog naar de bovenklasse Rekening: daar staat hij. Die wordt uitgevoerd, en Noor krijgt eigenaar en saldo." |
| 2 | `noor.storten(10)` | "Dezelfde zoekweg: eerst Betaalrekening, daar niet, dan Rekening. Het saldo wordt 30. Let op wat er niet staat: geen enkele methode in Betaalrekening, en toch werkt het. De haakjes achter de naam zeggen: erft van Rekening." |

**Slide 9, 4 minuten.** Betaalrekening krijgt een eigen `opnemen`, en regel 3 (`if self.saldo - bedrag < -100`) is het enige verschil met `Rekening`. Eerst laat ik de klas voorspellen: "Sam heeft een gewone Rekening met saldo 20, Noor een Betaalrekening met saldo 20."

| Klik | Aanroep | Wat ik zeg |
| --- | --- | --- |
| 1 | `noor.opnemen(100)` | "Python zoekt `opnemen` in Betaalrekening en vindt hem direct. 20 min 100 is -80, niet onder -100, dus True en het saldo wordt -80." |
| 2 | `sam.opnemen(100)` | "Sam is een gewone Rekening. Python zoekt in Rekening en vindt de gewone opnemen: 100 is meer dan 20, dus False. De methode van Rekening is niet weg: hij geldt nog steeds voor gewone rekeningen." |
| 3 | `noor.storten(5)` | "Betaalrekening heeft geen eigen storten. Python gaat omhoog naar Rekening. -80 plus 5 is -75." |

Het woord: de methode in de subklasse overschrijft die van de bovenklasse, alleen voor objecten van de subklasse.

**Slide 11, 4 minuten.** Drie rekeningen met saldo 80: Sam (Rekening), Noor (Betaalrekening), Daan (Spaarrekening). De lus: `for r in [sam, noor, daan]: print(r.eigenaar, r.opnemen(120), r.saldo)`. Eerst voorspellen op het wisbordje: "Wat print de lus?" Dan klikken en de zinnen zeggen.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "`r` is sam, een gewone Rekening. 120 is meer dan 80: False, het saldo blijft 80." |
| 2 | "`r` is noor, een Betaalrekening. 80 min 120 is -40, niet onder -100: True, het saldo is -40." |
| 3 | "`r` is daan, een Spaarrekening. 120 is meer dan 50: False, het saldo blijft 80." |

Na klik 3: "Kijk naar de regel in de lus. Hij is bij alle drie dezelfde. De lus weet niet welke soort rekening het is. Dat heet polymorfie: veel vormen, één aanroep." Dan het alternatief: "Zonder dit had je een `if` per soort in de lus gehad. Bij een nieuwe soort moet dan elke lus worden aangepast."

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. De ophaalvraag (slide 2) en de voorspellingen op slide 4, 9 en 11 zijn geen controlemomenten.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Betaalrekening heeft geen eigen `storten`: wat gebeurt er bij `noor.storten(10)`? | B (Python gebruikt `storten` van Rekening) | 2 | Terug naar slide 7, klik 1 en 2, en de zoekweg samen op het bord tekenen |
| 2 | 10 | Daan heeft een Spaarrekening met saldo 200: wat geeft `daan.opnemen(80)`? | D (False, want Spaarrekening beslist) | 2 | Terug naar slide 9, klik 1 en 2, met de vraag "Welke klasse zoekt Python eerst?" |
| 3 | 12 | Er komt een Jeugdrekening bij: moet de lus veranderen? | A (nee, dezelfde aanroep werkt voor elke soort) | 3 | Terug naar slide 11, klik 1 tot en met 3, en de lus op het bord naast een versie met `if` per soort zetten |
| 4 | 13 | Werkblad 1c: wat staat er na de storting van 30 op een Bonusrekening met saldo 100? | 133 | 1 en 2 | 1b samen afmaken op het bord, zelfstandig werken inkorten |

**Begeleide inoefening (slide 13, 6 minuten), werkblad opdracht 1.** Een Bonusrekening krijgt bij elke storting 10 procent erbij, naar beneden afgerond (`bedrag // 10`).

- 1a (ik doe): de kop. "Een Bonusrekening is een Rekening, dus `class Bonusrekening(Rekening):`. Welke methode is anders? `storten`. Dus alleen die schrijf ik."
- 1b (wij doen, in tweetallen): de regel in `storten`. Het antwoord is `self.saldo = self.saldo + bedrag + bedrag // 10`.
- 1c (jij doet): `yara = Bonusrekening("Yara", 100)`, `yara.storten(30)`, `print(yara.saldo)`. Eerst voorspellen op het wisbordje, dan klikken: 133.

Wat de foute antwoorden betekenen:

- Ophaalvraag: zie boven.
- Moment 1, antwoord A (AttributeError): de leerling denkt dat een methode in de subklasse zelf moet staan. C (storten van Spaarrekening): haalt zusterklassen door elkaar met de bovenklasse. D (overgeslagen): denkt dat een ontbrekende methode niets doet.
- Moment 2, antwoord A (True, Rekening beslist): laat de bovenklasse winnen; de zoekweg begint onderaan. B (foutmelding): denkt dat een methodenaam maar één keer mag. C (False, want 200 te weinig): rekent met het saldo en ziet de grens van 50 niet.
- Moment 3, antwoord B of C: denkt in soorten in de lus (een `if` per soort). D: ziet niet dat een eigen `opnemen` ook gewoon werkt.
- Moment 4, antwoord 130: ziet niet dat de eigen `storten` van de subklasse wint. 100: ziet de storting niet. 163: telt 10 procent van 100 in plaats van van 30.

## Zelfstandig werken

**Slide 14, 8 minuten.** Alleen starten als moment 3 en 4 goed gingen. Anders maak ik 1b samen af op het bord en kort ik het zelfstandig werken in; wat dan niet lukt, wordt huiswerk.

De instructie telt mee in de acht minuten en staat ook op de slide:

- Wat: basisroute opdracht 2, 3a en 3b; verdiepingsroute opdracht 3c en 5. Opdracht 4 en verder is huiswerk.
- Hoe: alleen, op papier. De eerste twee minuten werkt iedereen zonder hulp.
- Hoe lang: acht minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee en geef geen cijfer. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 7, of begin aan opdracht 4.

| Opdracht | Soort | Inhoud | Basisroute | Verdiepingsroute |
| --- | --- | --- | --- | --- |
| 2 | vastzetting | Per aanroep zeggen welke klasse de methode levert (tabel) | in de les (4 min) | overslaan |
| 3a | verdieping | Een fout: `(Rekening)` vergeten achter de klassenaam (TypeError) | in de les (2 min) | overslaan |
| 3b | verdieping | Een fout: een typfout in de naam van de methode, zonder foutmelding | in de les (2 min) | overslaan |
| 3c | verdieping | Een fout: een overschreven `__init__` die de bovenklasse niet aanroept (AttributeError) | huiswerk (3 min) | in de les (3 min) |
| 4 | synthese | De klassen en de lus zelf typen, en een Jeugdrekening toevoegen (computer) | huiswerk (15 min) | huiswerk (10 min) |
| 5 | synthese | `Spaarrekening` met een eigen `rente` en `super()` | extra | in de les (5 min), op papier |
| 6 | verdieping | Overerving of een `if` per soort: vergelijk en beargumenteer | extra | huiswerk (10 min) |
| 7 | synthese | Dieren met `geluid()` | extra | extra |

Wat de leerling in acht minuten doet. Basisroute: opdracht 2 (4 minuten) en 3a en 3b (4 minuten), alles op papier. Verdiepingsroute: 3c (3 minuten) en 5 (5 minuten) op papier. Wie sneller is, begint aan 4, maar de computer opstarten kost twee minuten, dus de rest wordt huiswerk. Wie welke route neemt: ik wijs de basisroute aan voor wie bij moment 1 of 4 twijfelde, de rest kiest zelf.

Huiswerk basisroute: 3c en 4, ongeveer 25 minuten. Huiswerk verdiepingsroute: 4, 5 (op de computer proberen) en 6, ongeveer 40 minuten.

Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wat ik veel zie: bij 2 de bovenklasse laten winnen terwijl de subklasse zelf een methode heeft, bij 3b geen foutmelding vinden en denken dat het goed gaat, en bij 3c niet zien dat `saldo` nooit wordt gezet. Mijn vaste vraag: "Welke klasse zoekt Python eerst?" Daarnaast een vraag op het niveau van de aanpak: "Hoe controleer je dat?" (bij 3b en 5: loop het programma na met de waarden). Wie bij moment 3 of 4 onder de balk zat, werkt de eerste minuten met mij aan de makkelijkste opdracht, 1b, en gaat daarna zelfstandig verder met opdracht 2.

## Afsluiting (exit-ticket)

**Slide 15, 3 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur. Op de slide staat `class Kluisrekening(Rekening)` met één methode: `opnemen` geeft altijd `False`.

1. Je maakt `k = Kluisrekening("Sam", 100)`. Wat geeft `k.storten(20)` en wat staat daarna in `k.saldo`? (doel 2; antwoord: niets, `storten` heeft geen `return`; 120; de `storten` van Rekening)
2. Wat geeft `k.opnemen(5)`, en welke methode voert Python uit? (doel 2; antwoord: `False`; die van Kluisrekening, want Python zoekt eerst in de klasse van het object)
3. Wat is polymorfie, in één zin? (doel 3; antwoord: een aanroep op objecten van verschillende soorten, en elk object doet wat bij zijn eigen soort hoort)
4. Wat snap je nog niet?

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … %. Vraag 2: goed (`False`, de `opnemen` van Kluisrekening) … %, `Rekening` genoemd … %, anders … %. Vraag 3: goed … %, fout … %. Is minder dan 80% goed bij vraag 2, dan begin ik J1.7 met de tekening van een bovenklasse en een subklasse en de vraag "Welke klasse zoekt Python eerst?" Wie `Rekening` noemt, ziet de zoekweg nog niet; die leerlingen krijgen hun briefje terug met diezelfde vraag.

Slide 16 is de vooruitblik: je kent nu drie manieren om te denken (lussen met een veranderend vakje, functies zonder bijwerkingen, objecten). In J1.7 los je één probleem op alle drie de manieren op.

## Differentiatie havo/vwo

- **Basisroute (havo en wie meer steun nodig heeft):** de zoekweg volgen in een tabel (opdracht 2), fouten herkennen die een melding geven of niet (3a en 3b), en thuis de klassen typen en testen (4). Dat is wat doel 1 tot en met 3 vragen.
- **Verdiepingsroute (vwo en wie snel is):** slaat 2, 3a en 3b over en werkt de fijne kant uit: een overschreven `__init__` die de bovenklasse niet aanroept (3c), een subklasse met een eigen attribuut via `super()` (5), en een afweging tussen overerving en een `if` per soort (6).
- **Vwo en D1.26 en D1.27:** vwo-leerlingen kennen klassen uit D1.26 en D1.27 (en uit J1.5), maar overerving is ook voor hen nieuw.
- **Sneller klaar (beide):** opdracht 7, dieren met `geluid()`.
- **Meer steun nodig:** bij elke opdracht het schema van slide 7 tekenen: bovenklasse boven, subklassen eronder, en per aanroep de zoekweg met een pijl. Of de ontdekking van slide 4 nog eens met kaartjes.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Overerving | overerving (bovenklasse, subklasse) | Een subklasse krijgt alle methoden van de bovenklasse mee | `class Betaalrekening(Rekening):` | Een kopie van `Rekening` met een andere naam |
| Overschrijven | overschrijven | Een methode met dezelfde naam in de subklasse vervangt die van de bovenklasse, alleen voor die subklasse | `opnemen` in `Betaalrekening` | Een methode met een andere naam, zoals `opnemn` |
| Polymorfie | polymorfie | Dezelfde aanroep, ander gedrag per soort object | `r.opnemen(120)` in een lus over drie soorten | Een `if` per soort in de lus |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een methode moet in de subklasse zelf staan | Antwoord A bij moment 1 | Eerst de lege subklasse laten zien (slide 7) | Slide 7: de lege subklasse kan toch alles; Python zoekt omhoog | Hypothese |
| De bovenklasse wint altijd | Antwoord A bij moment 2 | Bij elke aanroep vragen "Welke klasse zoekt Python eerst?" | Slide 9: de zoekweg begint bij de klasse van het object | Hypothese |
| Overschrijven verandert de bovenklasse zelf | Zegt "Rekening is nu anders" bij slide 9 | Eerst voorspellen wat `sam.opnemen` doet (slide 9) | Slide 9, klik 2: `sam.opnemen` gebruikt nog steeds de gewone methode | Hypothese |
| Een typfout in de methodenaam geeft een foutmelding | Verwacht een fout in opdracht 3b | Zeggen dat een nieuwe naam gewoon een nieuwe methode is | Opdracht 3b: Python vindt `opnemen` gewoon in de bovenklasse, het gedrag klopt alleen niet | Hypothese |
| Een subklasse en een zusterklasse erven van elkaar | Antwoord C bij moment 1 | Het schema met alle klassen tekenen (slide 7) | Het schema van slide 7: Betaalrekening en Spaarrekening hangen aan Rekening, niet aan elkaar | Hypothese |
| Polymorfie is dat elke klasse andere methodenamen heeft | Zegt "veel soorten, veel namen" | De lus met één regel laten zien (slide 11) | Slide 11: juist dezelfde naam, `opnemen`, in alle soorten | Hypothese |
| Overerving is altijd beter dan een `if` per soort | Zegt dit bij de afsluiting | Opdracht 6 laten maken vóór ik er iets over zeg | Opdracht 6 en J2.1: bij een soort die zelden verandert kan een `if` korter zijn; overerving loont bij veel soorten die nog groeien | Hypothese |
| Als `__init__` in de subklasse staat, wordt die van de bovenklasse ook uitgevoerd | Opdracht 3c: `AttributeError` is een raadsel | Opdracht 3c eerst voorspellen laten | Opdracht 3c en 5: je moet de bovenklasse zelf aanroepen met `super()` | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- J1.6` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften (de controlemomenten: iedereen antwoordt), briefjes voor het exit-ticket (de doelen 2 en 3).
- De klasse `Rekening` van J1.5 op het bord of op papier bij de hand.
- Computers met Python (bijvoorbeeld Thonny) voor opdracht 4, 5 en 7. De opdracht Ontdekken en opdracht 1, 2, 3 en 6 zijn op papier.
- De foutmeldingen in opdracht 3 zijn die van Python 3.11 en nieuwer (nagelopen met 3.13): `TypeError: Betaalrekening() takes no arguments` en `AttributeError: 'SpaarKapot' object has no attribute 'saldo'`. Beide zijn in elke versie van Python 3 gelijk of vrijwel gelijk.
- Slide 4 gebruikt het eigen onderdeel `Kopieen` (drie klassen als schema, dient de ontdekking vóór doel 1). Slide 7, 9 en 11 gebruiken het eigen onderdeel `Zoekweg` (een klassenschema met per aanroep de weg die Python volgt, dient doel 2). Beide hangen alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld.
