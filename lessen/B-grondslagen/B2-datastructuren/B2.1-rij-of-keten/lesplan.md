# Lesplan B2.1: Rij of keten: array en gekoppelde lijst

| | |
| --- | --- |
| **Code** | B2.1 |
| **Domein** | B Grondslagen, subdomein B2 Datastructuren |
| **Eindtermen** | B2 (abstracte datastructuren vergelijken op elegantie en efficiëntie: de rij (array) en de keten (gekoppelde lijst), vergeleken met stappen tellen als in B1.7) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | B1.9 De kortste route: een algoritme op een graaf (voor vwo B1.10). Deze les leunt alleen op B1.7 |
| **Volgende les** | B2.2 Stapel en wachtrij |
| **Voorkennis** | een lijst maken, een element opvragen met een index (vanaf 0) en `len` (D1.13); een dictionary in een lijst en `["sleutel"]` (D1.16, D1.17); `None` als "niets" (D1.11); `for` met `range()` (D1.8); stappen tellen en de verdubbelproef: twee keer zoveel getallen, hoeveel keer zoveel werk (B1.7). Vwo, opdracht 5: een functie die een lijst verandert via zijn parameter (vwo-opdrachten D1.13 en D1.14), voor 5b `while` (D1.7), en voor 5c de klassen uit D1.26. Nieuw in 5b is de schrijfwijze `is not None` ("is niet niets"); het werkblad legt hem in één zin uit |

**Aanname over B1.7 en de rest van B1.** De leerlingen kennen de gewoonte om stappen te tellen, het ergste geval, en de verdubbelproef (+1, × 2, × 4). Ik gebruik het woord "lineair" voor "twee keer zoveel". Voor "blijft gelijk" zeg ik alleen die woorden; het woord "constant" laat ik weg, want B1.7 heeft het niet.

**Aansluiting op B2.2 en verder.** Deze les belooft twee dingen over B2.2. Slide 21: een stapel heeft een beperking die iets oplevert. En bij controle 4 en opdracht 3b: "de nieuwste achteraan in de rij zetten" komt terug. B2.2 doet beide: de stapel op een lijst zet het nieuwste achteraan met `append` (B2.2, slide 7). B2.2 gebruikt de telregels van deze les en opent met een ophaalvraag over voorin invoegen in een keten. B2.3 gebruikt de woorden knoop en wijzer en `None` als einde. De vergelijking "welke structuur voor welke taak" begint hier en wordt in B2.5 samengevat; daar beloof ik de leerlingen niets over.

**Wat deze les niet doet.** Geen verwijderen uit een keten, geen keten met een staartwijzer of dubbele wijzers (bewust: de telregel "achteraan toevoegen kost n" is het punt), geen formele O-notatie, en geen klassen voor havo. Hoe dictionaries van binnen zo snel zoeken, hoort bij de hashtabel (B2.6, alleen vwo).

Woorden in deze les: **rij** (alle elementen naast elkaar in vakjes met een index; vakterm **array**: dit is wat een Python-lijst van binnen is), **keten** (elk element in een eigen knoop, aan elkaar vast met wijzers; vakterm **gekoppelde lijst**), **knoop** (een element met een wijzer), **wijzer** (zegt waar de volgende knoop is), **kop** (de wijzer naar de eerste knoop). Het woord **index** blijft voor een plek in een rij. De nummers van de vakjes van het geheugen in de Python-code (slide 14) noem ik "vakjesnummer", zodat ze niet verward worden met de plaats in de keten.

Telregels (staan boven aan het werkblad): een vakje of knoop bekijken is 1 stap; een element naar een ander vakje zetten (opschuiven of neerzetten) is 1 stap; een nieuwe knoop maken of een wijzer aanpassen is 1 stap. De rij heeft altijd nog een leeg vakje achteraan. De keten heeft alleen een kop.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een keten **tekenen** met knopen, wijzers en een kop, en er een knoop in invoegen (voorin of na een gegeven knoop) door de wijzers in de goede volgorde aan te passen (toepassen). Je laat het zien door de keten na het invoegen te tekenen, met de nieuwe knoop en de wijzers op de goede plek;
2. het aantal stappen **tellen** voor opvragen op index, voorin invoegen en achteraan toevoegen, in een rij en in een keten, en **voorspellen** wat er gebeurt als n twee keer zo groot wordt (toepassen). Je laat het zien door de stappen bij n = 1000 en n = 2000 in een tabel in te vullen;
3. bij een gegeven taak een rij of een keten **kiezen** en die keuze met stappen **verdedigen** (evalueren). Je laat het zien door de keuze met het aantal stappen in één zin te beargumenteren.

Waarom dit ertoe doet: elk programma bewaart rijen gegevens, en de manier waarop je ze bewaart bepaalt of het programma snel blijft bij 100 of bij 100 000 namen. Er is geen structuur die overal wint. Dat is de kern van eindterm B2: vergelijken op efficiëntie (de stappen) en op elegantie (hoe eenvoudig is de structuur te gebruiken en hoe makkelijk gaat er iets mis).

De doelen komen op slide 9, na de ontdekking. Dat is een bewuste keuze: de leerlingen zien eerst zelf dat de ene structuur snel is waar de andere traag is. Daarna krijgt elke structuur een naam. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren en overzicht | 2, 3 | Vraag over het laatste element van een lijst, wisbordjes; dan het overzicht van de unit | Schrijft een letter, steekt op, luistert |
| 0:03 | Ontdekken | 4 | Yara dringt voor in een rij: laat het getal voorspellen | Schrijft een getal, kijkt |
| 0:05 | Ontdekken | 5 | Vraagt om een andere manier zonder opschuiven | Bedenkt met de buur een oplossing |
| 0:07 | Ontdekken | 6 | Laat de keten zien, vergelijkt met wat de klas tekende | Vergelijkt met eigen tekening |
| 0:09 | Ontdekken | 7 | Het vijfde element zoeken in beide, eerst voorspellen | Schrijft twee getallen, telt mee |
| 0:12 | Ontdekken | 8 | De ontdekking in één zin, dan de twee namen | Zegt de ontdekking in eigen woorden |
| 0:13 | Leerdoelen | 9 | Benoemt de drie doelen en het waarom | Luistert |
| 0:14 | Uitleg stap 1 | 10, 11 | De bouwstenen van een keten, wisbordvraag (controle 1) | Luistert, schrijft, steekt op |
| 0:17 | Voordoen en controle 2 | 12, 13 | Mila invoegen na Noor, hardop; wisbordvraag | Telt mee, schrijft, steekt op |
| 0:22 | Uitleg stap 2 | 14 | De keten in Python met een lijst van dictionaries | Volgt de wijzers met het oog |
| 0:25 | Uitleg stap 3 en controle 3 | 15, 16 | Dezelfde taken bij n = 1000, dan bij 2000 | Voorspelt elk getal, schrijft, steekt op |
| 0:29 | Controle 4 | 17 | Wisbordvraag: welke structuur past bij een taak | Schrijft, steekt op |
| 0:31 | Begeleide inoefening, controle 5 | 18 | Opdracht 1 van het werkblad: ik, wij, jij | Werkblad opdracht 1 |
| 0:36 | Zelfstandig werken | 19 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 20, 21 | Exit-ticket, vooruitblik | Vult briefje in |

Samen (één getal per rij van de tabel): 3 + 2 + 2 + 2 + 3 + 1 + 1 + 3 + 5 + 3 + 4 + 2 + 5 + 10 + 4 = 50 minuten.

Het langste stuk uitleg achter elkaar is het voordoen op slide 12: 4 minuten, waarin de klas meetelt en bij elke klik een stap noteert.

Loopt de les uit: sla slide 14 (de code) over en doe `pak` op het bord op een kaartje; de code staat dan in opdracht 4 van het werkblad. Scheelt dat te weinig, dan wordt het zelfstandig werken 7 minuten en vervalt opdracht 3c voor beide routes (huiswerk). Controle 4 en het exit-ticket sla ik nooit over: daar zit doel 3.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit D1.13: `print(lijst[len(lijst) - 1])` bij een lijst van vijf namen. Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (Lars). `len` is 5, de laatste index is 4.
- Wie A (Eva) kiest, telt vanaf 1 of vergeet de min één.
- Wie C (Sam) kiest, weet niet wat de index doet.
- Wie D kiest, gebruikt `len(lijst)` zelf als index: dat is `IndexError`. Dat is de fout uit D1.13.
- Mondeling erbij: "Python springt hier in één keer naar vakje 4." Ik zeg niet waarom dat kan. Dat komt aan het eind van de ontdekking terug.
- Tweede ophaalvraag, mondeling, uit B1.7 (een eerdere unit): "Lineair zoeken kost bij 1000 namen 1000 vergelijkingen. Hoeveel keer zoveel stappen kost het bij 2000 namen?" Twee keer zoveel. Ik kies een leerling met een naamstokje, wacht minstens drie seconden en laat een tweede leerling het in eigen woorden herhalen. Zegt iemand "één erbij", dan haalt hij binair zoeken (B1.3) door elkaar met lineair zoeken; dat komt terug bij controle 3.

**Slide 3, overzicht van de unit (binnen dezelfde drie minuten).** B2.1 is de eerste les van unit B2, dus ik laat in één minuut zien wat de unit oplevert: elke manier om gegevens te bewaren past bij andere taken, en we vergelijken ze door stappen te tellen. Vandaag rij en keten; daarna stapel en wachtrij, bomen en grafen. De ontdekking van de les verklap ik niet.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 4 tot 8 | Wat de rij snel kan (opvragen) is traag in de keten, en andersom (voorin invoegen): zelf ontdekt | Nog geen namen, geen code |
| 1 | 10 | De bouwstenen van een keten: knoop, wijzer, kop | Geen dubbele wijzers, geen staartwijzer |
| voordoen | 12 | Invoegen na een knoop: eerst zoeken, dan twee wijzers in de goede volgorde | Geen verwijderen |
| 2 | 14 | Een keten in Python: een lijst van dictionaries met vakjesnummers als wijzer | Geen klassen voor havo |
| 3 | 15 | Dezelfde taken bij n = 1000: het verschil wordt groot | Geen O-notatie, geen formules |

**Verbinding:** op slide 15 zet ik de rij en de keten naast elkaar in één tabel: wat de ene in één stap doet, kost de andere n stappen. Zo hangt deze les aan de verdubbelproef van B1.7: dezelfde vraag, "wat gebeurt er als n twee keer zo groot wordt?", nu voor twee structuren.

**Ontdekken (slide 4 tot en met 8, 10 minuten).** Bij elke demo voorspelt de klas eerst op een wisbordje. Ik zeg waarop ze let (het aantal verhuizingen of het aantal bekeken knopen) en een leerling verklaart daarna het verschil.


1. Slide 4 (2 minuten): vijf namen in een rij met een leeg zesde vakje. "Yara dringt voor. Hoeveel namen moeten van vakje wisselen?" Iedereen schrijft een getal. Dan de klik: iedereen schuift van achteren naar voren op. Vijf. Yara erbij: zes stappen.
2. Slide 5 (2 minuten): "Kan Yara voorin zonder dat iemand opschuift?" Tweetallen tekenen een idee. Ik loop rond en zeg niets over pijlen. Vragen die helpen: "Wat als elke naam wist wie er na hem komt?" Alleen als een tweetal vastloopt.
3. Slide 6 (2 minuten): de keten. Ik vergelijk met wat de klas tekende. Klik 1: Yara is een nieuwe knoop. Klik 2: de kop. Twee stappen, en niemand is verhuisd.
4. Slide 7 (3 minuten): "Zoek het vijfde element." Eerst voorspellen: twee getallen op het wisbordje. De rij springt: één stap. De keten loopt vijf knopen langs.
5. Slide 8 (1 minuut): de ontdekking in één zin ("wat de ene snel kan, doet de andere traag"), door een leerling in eigen woorden. Dan de namen array en gekoppelde lijst.

## Voordoen (hardop denken)

**Slide 12, 4 minuten: Mila invoegen na Noor.** Eén klik per denkstap. Ik zeg het hardop, de klas telt mee.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Eerst de rij. Mila moet in vakje 2, en daar staat Daan. Dus Daan moet opschuiven. En Eva ook, anders overschrijf ik haar. Ik begin dus bij Lars: Lars, Eva, Daan. Altijd van achteren naar voren. Drie stappen." |
| 2 | "Nu is vakje 2 vrij. Mila erin. Vier stappen." |
| 3 | "Nu de keten. Ik heb alleen de kop. Waar moet Mila achter? Achter Noor. Ik begin bij Sam. Stap 1." |
| 4 | "Dit is Noor. Hier moet ik zijn. Stap 2." |
| 5 | "Eerst maak ik een nieuwe knoop voor Mila. Haar wijzer wijst naar Daan, want die komt na haar. Stap 3." |
| 6 | "Pas nu laat ik Noor naar Mila wijzen. Stap 4. Let op de volgorde. Eerst Mila naar Daan, dan Noor naar Mila. Anders ben ik Daan kwijt." |

Slotzin: "Vier tegen vier. In het midden is er geen winnaar. De rij moet opschuiven, de keten moet zoeken."

**Slide 14, 3 minuten: de keten in Python.** Ik loop de code regel voor regel na en zeg de waarden hardop. Haakt een leerling af, dan teken ik de pijlen op het bord en loop ik `pak(geheugen, 0, 2)` nog een keer langs met de klas. Klik 1: ik loop de tabel langs: "Sam staat in vakje 0, zijn wijzer is 2. Kijk in vakje 2: Noor. Noor wijst naar 1: Daan. Daan wijst naar 3: Eva. Eva wijst naar `None`: het einde." Ik teken de pijlen mee. Klik 2: "`pak(geheugen, 0, 3)` loopt drie wijzers langs: 0, 2, 1, 3. Daar staat Eva." Mondelinge vraag: "En `pak(geheugen, 0, 2)`?" Daan.

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 11 | Je hebt alleen de kop. Hoeveel knopen bekijk je om Eva te vinden (kop, Sam, Noor, Daan, Eva, Lars)? | C (4) | 1, 2 | Slide 7 opnieuw, klik 2 tot en met 6, de klas telt mee |
| 2 | 13 | Wat gaat mis als Noor eerst naar Mila wijst? | A (de rest van de keten is kwijt) | 1 | Slide 12, klik 5 en 6 in omgekeerde volgorde, de klas zegt wat er gebeurt |
| 3 | 16 | Rij van 1000: voorin invoegen kost 1001 stappen. En bij 2000? | D (2001) | 2 | Rijen van 4 en 8 op het bord, tel de verplaatsingen |
| 4 | 17 | 1000 berichten, nieuwste voorin, je leest de eerste tien: welke structuur? | B (keten, voorin invoegen is 2 stappen) | 3 | De twee taken uitschrijven: invoegen en lezen, per structuur |
| 5 | 18 | Opdracht 1c: Mo achteraan in kop → Sam → Noor → Daan → Eva → Lars | rij 1, keten 7 | 1, 2 | Opdracht 1c samen op het bord uitschrijven |

**Begeleide inoefening (slide 18, 5 minuten), werkblad opdracht 1.**

- 1a, ik doe: index 3 opvragen. "Rij: één stap. Keten: Sam, Noor, Daan, Eva: vier stappen." Ik wijs de knopen aan.
- 1b, wij doen: Yara voorin, in tweetallen, twee minuten. Rij 6 (vijf verplaatsen en Yara neerzetten), keten 2.
- 1c, jij doet: Mo achteraan, alleen. Na twee minuten op het wisbordje. Rij 1, keten 7 (vijf knopen bekijken, een nieuwe knoop, de wijzer van Lars).
- 1d is huiswerk en toetst het tweede deel van doel 1: invoegen na een gegeven knoop, met de wijzers in de goede volgorde (rij 2, keten 6).

Wat de foute antwoorden betekenen:

- Moment 1, antwoord B (3): de leerling telt de wijzers in plaats van de knopen. Je bekijkt ook de laatste knoop zelf.
- Moment 1, antwoord A (1): de leerling denkt aan een rij.
- Moment 1, antwoord D (5): de leerling loopt te ver, tot Lars.
- Moment 2, antwoord C (de volgorde maakt niet uit): de leerling ziet de wijzers als losse dingen. Laat de klas het op papier proberen met één potlood. Antwoord B of D: de leerling leest de vraag niet nauwkeurig; terug naar slide 12, klik 5 en 6.
- Moment 3, antwoord A (1002): de leerling denkt aan "één erbij" zoals bij binair zoeken (B1.3). Antwoord B (1001): de leerling denkt dat het gelijk blijft. Dat geldt voor de keten, niet voor de rij. Antwoord C (4002): de leerling denkt kwadratisch.
- Moment 4, antwoord A: de leerling kijkt naar één taak en vergeet het invoegen, dat steeds terugkomt. Antwoord C: de leerling telt niet. Antwoord D (keten: opvragen is één stap): de leerling denkt dat je in een keten kunt springen; dat kan alleen in een rij.
- Moment 5, rij 6 of keten 2: de leerling kopieert opdracht 1b. Bij een rij is achteraan één stap (er is nog een leeg vakje). Bij een keten moet je eerst het einde vinden. Keten 5 of 6: de leerling bekijkt de knopen wel, maar vergeet de nieuwe knoop of de wijzer van Lars.

## Zelfstandig werken

**Slide 19, 10 minuten.** Begin pas als moment 3, 4 en 5 goed gingen. Ging moment 5 slecht, dan doe ik opdracht 1c eerst klassikaal op het bord, en wordt opdracht 3 voor havo huiswerk.

De instructie telt mee in de tien minuten en staat ook op de slide:

- Wat: havo opdracht 2, 3 en 4a; vwo opdracht 2, 3, 5a en 5b.
- Hoe: alleen, op papier. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: tien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 7 (computer).

Tijdsindeling per route (de computer is nodig voor opdracht 7; alles anders op papier):

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 2 | vastzetting | Stappen bij n = 1000 en n = 2000 in een tabel | in de les | in de les | 4 (havo), 3 (vwo) |
| 3 | verdieping | Kiezen: drie situaties | in de les | in de les | 3 (havo), 2 (vwo) |
| 4a | vastzetting | `pak` met een spoortabel | in de les | huiswerk | 3 |
| 4b | verdieping | Een foutmelding verklaren en een invoeging natellen | huiswerk | huiswerk | 6 |
| 5a, 5b | synthese | `voorin` schrijven en `lengte` | overslaan | in de les | 5 |
| 5c | synthese | Dezelfde keten als klasse (D1.26) | overslaan | extra | 10 |
| 6 | verdieping | Waarom `append` toch ongeveer één stap is | overslaan | huiswerk | 12 |
| 7 | verdieping | Tijd meten: `insert(0, …)` tegen `append` | extra | extra | 12 (met computer opstarten) |

Havo: 4 + 3 + 3 = 10 minuten. Vwo: 3 + 2 + 5 = 10 minuten. Opdracht 4a is voor vwo huiswerk omdat 5a en 5b dezelfde code gebruiken.

Huiswerk: havo ongeveer 13 minuten (opdracht 1d en 4b, plus 3c als die in de les niet af kwam). Vwo ongeveer 28 minuten (1d, 4a, 4b en 6).

Ik loop eerst langs de leerlingen die bij moment 2 of 3 twijfelden. Wie bij moment 3, 4 of 5 onder de balk zat, werkt de eerste minuten met mij aan opdracht 2a, de makkelijkste, en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 en 4a vraag ik "Hoe controleer je dat?", bij opdracht 3 en 5 "Wat is je volgende stap?".

## Afsluiting (exit-ticket)

**Slide 20, 3 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur. Onderaan schrijft de leerling wat hij nog niet snapt. De vragen staan op de slide in kort Nederlands; ik lees ze voluit voor.

1. Teken Yara voorin in `kop → Sam → Noor`. (doel 1; een nieuwe knoop Yara met een wijzer naar Sam, en de kop wijst naar Yara; Sam en Noor veranderen niet)
2. Bij 500 namen: hoeveel stappen kost een nieuwe naam voorin, in de rij en in de keten? (doel 2; rij 501, keten 2)
3. Index 300 opvragen: rij of keten, en waarom? Ik zeg erbij dat er nooit wordt ingevoegd. (doel 3; de rij: één stap tegen 301)

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … %. Vraag 2: rij 501 en keten 2 … %, omgedraaid (rij 2 en keten 501) … %, anders … %. Vraag 3: rij … %, keten … %. Is minder dan 80% goed bij vraag 2, dan toon ik aan het begin van B2.2 slide 6 van deze les (voorin invoegen, zes stappen tegen twee) en laat ik de klas de stappen nog een keer tellen, voordat de ophaalvraag van B2.2 begint.

Slide 21 is de vooruitblik: bij een rij en een keten kom je overal bij. Soms is dat te veel. Een stapel borden pak je alleen van boven. Wat levert die beperking op? Dat is B2.2.

## Differentiatie havo/vwo

- **Havo:** tellen aan de hand van plaatjes en tabellen, opdracht 2, 3 en 4a. De keten in Python wordt gelezen en met een spoortabel nagevolgd, niet geschreven. Opdracht 4b (huiswerk) is lezen en natellen; wie wil, probeert het thuis uit op de computer.
- **Vwo:** daarnaast zelf schrijven in Python: `voorin` (opdracht 5a, met een functie die de lijst `geheugen` verandert) en `lengte` met `while` (5b). Opdracht 5c laat wie D1.26 heeft gehad de keten als klasse bouwen. Opdracht 6 laat zien waarom `append` ondanks het kopiëren gemiddeld ongeveer een vast aantal stappen kost. Dat past bij het vergelijken van groei (B1.7, en voor vwo B1.10), zonder O-notatie.
- **Sneller klaar (beide):** opdracht 7: meten met `time.perf_counter()` dat `insert(0, …)` bij verdubbeling vier keer zoveel tijd kost en `append` twee keer zoveel. Dat is de verdubbelproef van B1.7 met de computer.
- **Meer steun nodig:** opdracht 1 met de tekening erbij, en bij opdracht 2 de rij van n = 1000 al ingevuld.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Rij | rij (vakterm array) | Alle elementen naast elkaar in vakjes met een index | Een Python-lijst | Namen op losse briefjes die naar elkaar wijzen |
| Keten | keten (vakterm gekoppelde lijst) | Elk element in een eigen knoop, aan elkaar vast met wijzers | `kop → Sam → Noor` | Een rij met een leeg vakje achteraan |
| Wijzer | wijzer | Zegt waar de volgende knoop is | De pijl van Sam naar Noor, in Python `"volgende": 2` | De index van een vakje in een rij |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een keten is altijd sneller dan een rij, want er schuift niets | Kiest keten bij elke taak (opdracht 3) | Slide 7 eerst laten voorspellen: daar wint de rij | Slide 7: het vijfde element kost vijf stappen | Hypothese |
| In een keten kun je direct naar een index springen | Antwoord A bij moment 1 | Zeggen dat je alleen de kop kent (slide 10) | Slide 10: je kent alleen de kop | Hypothese |
| Je telt de wijzers in plaats van de knopen | Antwoord B bij moment 1, keten 3 bij opdracht 1a | De telregels hardop lezen voor opdracht 1 | Telregel: een knoop bekijken is een stap | Hypothese |
| De volgorde van de wijzers maakt niet uit | Antwoord C bij moment 2 | Slide 12, klik 6: ik zeg "let op de volgorde" | Op papier met één potlood, of slide 12 klik 6 in omgekeerde volgorde | Hypothese |
| In een keten invoegen kost altijd twee stappen | Zegt dit bij invoegen na Noor | Slide 12: eerst zoeken, dan de wijzers | Slide 12: eerst zoeken (twee knopen), dan twee wijzers. Alleen voorin is het twee | Hypothese |
| Het vakjesnummer in de Python-code is de plaats in de keten | Zegt dat Sam op plek 0 staat en Noor op plek 1 | Het woord "vakjesnummer" gebruiken, niet "plek" | Slide 14: Noor staat in vakje 2, maar is de tweede in de keten | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- B2.1` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket. Doel: bij elk controlemoment en het exit-ticket antwoordt iedereen (doel 1, 2 en 3).
- Computers met Python voor opdracht 7 (dient doel 2: de voorspelling over de stappen met een meting controleren), en voor wie opdracht 4 en 5 wil uitproberen (mag ook als huiswerk). Opdracht 7 gebruikt `lijst.insert(0, x)` (nieuw, in één zin uitgelegd op het werkblad) en `time.perf_counter()` (B1.7, opdracht 7; het werkblad legt het opnieuw uit).
- Foutmelding in de antwoorden (opdracht 4b): `TypeError: list indices must be integers or slices, not NoneType`. Dit is de tekst van Python 3.11 en nieuwer. Op Python 3.10 en ouder is de tekst hetzelfde, maar staan er geen `^^^^`-tekens onder de regel in de traceback.
- De code op slide 14 past zonder verkleinen op de slide (12 regels).
- Slide 4, 6, 7, 10, 12 en 15 zijn animaties waarvan de stand alleen van het kliknummer afhangt: vooruit, terug en direct naar de slide springen geven hetzelfde beeld. De schuifbeweging van de rij is alleen versiering van die ene stand; het getal erbij verandert niet.
- "Een Python-lijst is een array" klopt voor CPython: een rij verwijzingen die Python bij het vol raken naar een grotere plek kopieert. Opdracht 6 rekent met verdubbelen. CPython maakt de rij telkens ongeveer een achtste groter (`list_resize` in `Objects/listobject.c`); dan wordt er vaker gekopieerd, maar het gemiddelde per `append` blijft een vast getal. Het idee is hetzelfde.
