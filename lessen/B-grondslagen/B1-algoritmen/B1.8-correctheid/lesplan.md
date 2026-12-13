# Lesplan B1.8: Correctheid, klopt het altijd?

| | |
| --- | --- |
| **Code** | B1.8 |
| **Domein** | B Grondslagen, subdomein B1 Algoritmen |
| **Eindtermen** | B1 (correctheid van algoritmen onderzoeken: precondities en postconditie, testen met randgevallen, een tegenvoorbeeld zoeken, redeneren met een zin die na elke ronde waar blijft), D2 (testen van programmacode) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | B1.7 Efficiëntie: stappen tellen |
| **Volgende les** | B1.9 De kortste route: een algoritme op een graaf |
| **Voorkennis** | testgevallen in drie soorten (gewoon, rand, ongeldig), een randgeval als paar aan weerszijden van de grens, verwacht komt uit de eis (D2.3); een programma naspelen met een spoortabel (D2.1, D2.2); lijsten, index, `len()` (D1.13); `for ... in lijst` en `range` (D1.8, D1.14); selection sort met rondes, `plek_van_kleinste` en wisselen (B1.4); de drie eisen aan een algoritme, vooral "voor elke invoer" en "stopt altijd" (B1.1) |

Woorden in deze les: **correct** (voor elke geldige invoer de goede uitvoer, en het stopt), **tegenvoorbeeld** (één invoer waarbij het fout gaat), **randlijsten** (leeg, één getal, al gesorteerd, omgekeerd, dubbele getallen, allemaal gelijk), **invariant** (een zin die na elke ronde waar blijft), **preconditie** (voorwaarde vooraf) en **postconditie** (garantie achteraf). Nieuw in code: `[0] * len(lijst)` maakt een lijst met evenveel nullen, en `sorted()` geeft een gesorteerde kopie (alleen als controle, opdracht 6 en 7).

B1.1 beloofde een bewijs voor het wisselgeld-algoritme met euromunten. Dat is te zwaar: vwo test in opdracht 5f alle bedragen tot 1000 cent. Zeg erbij dat dat nog geen bewijs is.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. bij een foute functie een tegenvoorbeeld **vinden** met de zes randlijsten, en bij binair zoeken de preconditie en de postconditie **noemen** (toepassen). Je laat het zien door een lijst op te schrijven waarbij de functie fout gaat.
2. **uitleggen** waarom veel geslaagde tests nog geen bewijs zijn en één tegenvoorbeeld wel (begrijpen). Je laat het zien in twee zinnen over 50 geslaagde tests.
3. met de zin "na ronde k staan de k kleinste vooraan" **bepalen** wat na ronde k vooraan staat, en in een foute versie in welke ronde het misgaat (toepassen). Je laat het zien door de getallen vooraan op te schrijven en de ronde aan te wijzen.

De doelen komen op slide 6, na de zwarte doos: de klas merkt eerst zelf dat zes geslaagde tests niets bewijzen.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over een randgeval | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Zwarte doos: typt de lijsten van de klas in | Bedenkt lijsten, zoekt de fout |
| 0:09 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:10 | Voordoen | 7 | Speelt het tegenvoorbeeld [3, 1, 3] na | Zegt mee |
| 0:13 | Controle van begrip | 8 | Wat weet je na 1000 tests? | Kiest een letter |
| 0:14 | Uitleg: randlijsten | 9 | De zes soorten, eerst voorspellen | Zegt de uitvoer voor |
| 0:16 | Controle van begrip | 10 | Welke lijst ontmaskert `grootste_getal`? | Kiest een letter |
| 0:18 | Voordoen | 11 en 12 | Selection sort met de zin, dan de redenering | Voorspelt wat vooraan staat |
| 0:24 | Controle van begrip | 13 en 14 | Twee wisbordvragen over de zin | Kiest een letter |
| 0:27 | Uitleg: pre en post | 15 | Binair zoeken op een gesorteerde en een ongesorteerde lijst | Noemt de preconditie |
| 0:30 | Begeleide inoefening | 16 | Testtabel, drie foute versies | Werkblad opdracht 1 |
| 0:34 | Zelfstandig werken | 17 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:45 | Afsluiting | 18 en 19 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is slide 11 en 12: 6 minuten, met bij elke stap de vraag "Klopt de zin nog?".

> **Loopt de les uit?** Sla slide 5 over en zeg bij slide 4: "Alle lijsten testen kan niet." Doe bij opdracht 1 alleen versie A en D, en kort daarna het zelfstandig werken in tot 7 minuten. Sla controle 3, 4 en 5 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Gratis bezorging vanaf 25 euro: welk paar test de rand? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (24 en 25), aan elke kant van de grens één.
- C (25 en 26): blijft aan één kant. A of D: twee gewone waarden of twee uitersten.

Daarna twee vragen, mondeling:

- "Waarom test je niet gewoon alle bedragen?" Dat is de vraag van de les.
- Schrijf op het bord: `plek = 0`, dan `for ander in [3, 1, 3]:` met `if ander < 3:` en `plek = plek + 1`. "Wat is `plek` hierna?" Eén. Drie: leest de `if` niet. Twee: telt de gelijke 3 mee. Lukt dit niet, doe de lus dan eerst regel voor regel voor; slide 7 gebruikt dezelfde regels.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee, en tussen de stappen doet de klas iets.

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Geslaagde tests bewijzen niets; alles testen kan niet | Namen, code |
| 1 | 7 en 8 | Eén tegenvoorbeeld bewijst dat het fout is | De reparatie (opdracht 6) |
| 2 | 9 en 10 | Zes vaste soorten randlijsten | Tekst of negatieve getallen |
| 3 | 11 en 12 | Een zin die na elke ronde waar blijft, bewijst dat selection sort klopt | Formeel bewijs, andere algoritmen |
| 4 | 15 | Preconditie en postconditie | Een bewijs dat de postconditie altijd geldt |

**Slides 3 tot 5, 6 minuten.** Zeg niets over hoe het programma werkt.

1. Slide 3: "Ik heb een sorteerprogramma gebouwd. Maak het kapot."
2. Slide 4: de klas roept lijsten. Vraag eerst "Wat verwacht je?", typ dan. Lijsten met verschillende getallen slagen allemaal.
3. Stokt het na vijf of zes lijsten: "Welk soort lijst hebben we nog niet geprobeerd?" Een dubbel getal faalt: `[3, 1, 3]` geeft `[1, 3, 0]`. Laat een leerling zeggen wat de lijsten die slaagden gemeen hadden.
4. Slide 5: laat voorspellen hoeveel lijsten van 5 getallen (1 tot en met 10) er zijn. Klik door: 100 000, 10 miljard, een 1 met 20 nullen. "Eén getal erbij is tien keer zoveel lijsten. Alles testen kan niet."

**Slide 15, 3 minuten.** Binair zoeken naar 27, links in een gesorteerde lijst, rechts in dezelfde getallen door elkaar. Klik 1 controleert de voorwaarde, vier klikken de rondes, de laatste de garantie.

- Laat voorspellen wat rechts uitkomt: −1, terwijl 27 erin staat.
- Vraag: "Wat moet waar zijn voordat het programma begint?" De lijst is gesorteerd: dat is de **preconditie**. "Wat belooft het dan?" De plek van het doel, of −1: de **postconditie**.
- "Is rechts de schuld van binair zoeken?" Nee: de fout zit bij wie het met een ongesorteerde lijst aanroept.

**Verbinding:** op slide 7 hoort de uitvoer [1, 3, 0] van slide 4 bij de regels code die hem veroorzaken. Slide 11 bouwt op selection sort uit B1.4, slide 15 op binair zoeken uit B1.3.

## Voordoen (hardop denken)

**Slide 7, 3 minuten.** Het programma zet elk getal op de plek "hoeveel getallen zijn kleiner dan ik". Stel jezelf steeds drie vragen: "Waar gaat dit getal heen?", "Is die plek al bezet?" en "Wat gebeurt er dan?"

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Het tegenvoorbeeld heeft twee keer de 3. Dat hadden we niet geprobeerd." |
| 2 | "Eerst drie nullen: `[0] * 3` geeft `[0, 0, 0]`." |
| 3 tot 5 | "Eerste getal: 3. Alleen de 1 is kleiner, dus de 3 gaat naar plek 1." |
| 6 en 7 | "Tweede getal: 1. Niemand is kleiner, dus plek 0." |
| 8 en 9 | "Derde getal: weer 3. Weer is alleen de 1 kleiner. Weer plek 1." |
| 10 | "Maar plek 1 is al bezet. De tweede 3 gaat eroverheen, en plek 2 blijft leeg." |
| 11 | "Een 3 is weg en er staat een 0 bij." |

Haakt iemand af, zet dan een klik terug en laat een tweede leerling de laatste stap herhalen.

**Slides 11 en 12, 6 minuten.** Slide 11: twee klikken per ronde, eerst de kleinste van de rest, dan de wissel. Vraag voor elke wissel: "Welke getallen staan er na deze ronde vooraan?" Bij klik 4 staat de 2 al goed; de zin blijft toch waar. Geef bij klik 9 de naam: **invariant**.

Slide 12, steeds met de vraag "Klopt de zin nog?":

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Vóór ronde 1 staat er niets vooraan. Nul kleinste vooraan: dat klopt." |
| 2 | "Stel dat de zin klopt na ronde k. Ik zoek de kleinste van de rest. Alles vooraan is kleiner of gelijk, dus hij hoort er direct achter." |
| 3 | "Na de laatste ronde staan er n − 1 kleinste vooraan. Het laatste getal is het grootste. En het stopt na n − 1 rondes." |

Sluit af: "Dit geldt voor elke lijst, ook met dubbele getallen. Het is geen test maar een redenering."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Slaagt voor 1000 lijsten. Wat weet je? | C (het klopt voor deze 1000) | 2 | Slide 5: een druppel in de zee |
| 1b | 8 | `grootste_getal([4, 9, 2])` geeft 9, en dat klopt. Is [4, 9, 2] een tegenvoorbeeld? (ja of nee) | Nee | 1 | Herhaal: een tegenvoorbeeld is een invoer waarbij het fout gaat, niet waarbij het slaagt |
| 2 | 10 | Welke lijst ontmaskert `grootste_getal` (start op 0)? | B ([-4, -2, -9]) | 1 | Speel [-4, -2, -9] samen na |
| 2b | 10 | Is een lijst van 1000 verschillende getallen een randlijst? (ja of nee) | Nee | 1 | Herhaal: een randlijst is een van de zes soorten, geen grote lijst |
| 3 | 13 | 9 4 7 1 6 3: wat staat na ronde 3 vooraan? | D (1 3 4) | 3 | Slide 11, klik 6: vul de zin hardop in |
| 4 | 14 | Foute versie op 5 3 4 1 2: in welke ronde gaat het mis? | C (ronde 2) | 3 | Vul ronde voor ronde de zin in |
| 4b | 14 | Is "op 5 3 4 1 2 geeft deze functie 1 2 3 4 5" een invariant? (ja of nee) | Nee | 3 | Herhaal: een invariant is een zin die na elke ronde waar blijft, geen test op één lijst |
| 5 | 15 | Wat is de preconditie van binair zoeken? | De lijst is gesorteerd | 1 | Klik 1 van slide 15 opnieuw |
| 5b | 15 | Is "het programma stopt" de postconditie van binair zoeken? (ja of nee) | Nee | 1 | Herhaal: de postconditie zegt iets over de uitkomst, de plek of −1 |
| 6 | 16 | Welke rij vangt versie A, C en D? | A: rij 6, C: rij 5, D: rij 3 | 1 | Schrijf `- 2` en `- 1` uit op het bord |

Wat een fout antwoord betekent:

- Moment 1, A of D: veel tests zijn een bewijs. B: geslaagde tests ruimen alle fouten op.
- Moment 1b, ja: de leerling denkt dat elke invoer een tegenvoorbeeld is, ook als het slaagt.
- Moment 2b, ja: de leerling denkt dat een randlijst een grote of rare lijst is.
- Moment 2, A of C: een gewone lijst. D: ziet niet dat 0 hier het goede antwoord is.
- Moment 3, A: de eerste drie van de beginrij. B: de stand na ronde 1. C: de stand na ronde 2.
- Moment 4, B: kijkt of de hele rij gesorteerd is in plaats van naar de zin. D: ziet de fout pas laat.
- Moment 4b, ja: de leerling ziet een invariant als een test.
- Moment 5b, ja: de leerling haalt een eis aan het programma (het stopt) door elkaar met de garantie over de uitkomst.
- Moment 5, "het doel zit in de lijst": een wens, geen voorwaarde. "De uitkomst is de plek": de postconditie. "Het stopt": een eis uit B1.1.
- Moment 6, een andere rij: de soort ontbreekt in de tabel, vaak "dubbele getallen" of "leeg".

**Slide 16, 4 minuten: werkblad opdracht 1.** De eis: `is_gesorteerd(lijst)` geeft `True` als geen getal kleiner is dan het getal ervoor.

- Rij 1 vul jij in op het bord; rij 2 en 3 in tweetallen; rij 4 tot en met 6 alleen.
- Zeg bij rij 3: "Een lege lijst is gesorteerd. Dat bepaalt de eis."
- Vraag bij elke versie eerst het rijnummer op het wisbordje, klik dan (moment 6).
- Versie B slaagt voor alle zes. "Klopt B dan altijd?" Laat de vraag open: dat weet je pas met een redenering.

## Zelfstandig werken

**Slide 17, 11 minuten.** Begin pas als moment 3 tot en met 6 goed gingen; anders doe je opdracht 3a klassikaal.

De slide noemt de route. De eerste twee minuten werkt iedereen alleen. Alles op papier. Wie klaar is, maakt opdracht 6a tot en met 6c.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 2 | Een tegenvoorbeeld zoeken bij drie functies | in de les | b tot en met d in de les |
| 3 | De zin bij selection sort | a in de les, b thuis | a thuis, b in de les |
| 4 | De foute versie: in welke ronde gaat het mis? | a en b in de les, c en d thuis | thuis |
| 5 | Insertion sort heeft een andere zin; wisselgeld | overslaan | a tot en met c in de les, d thuis, e en f extra |
| 6 | Python: repareer de zwarte doos en test hem | thuis | thuis |
| 7 | Preconditie en postconditie; klopt het en stopt het? | a tot en met d thuis | thuis |

Huiswerk: havo ongeveer 30 minuten, vwo ongeveer 50 minuten (opdracht 6 met de computer). Stel de vraag van 2d in de laatste halve minuut klassikaal.

Wie bij moment 3 tot en met 6 fout had, begint met jou aan 2a (havo) of 2b (vwo). Loop eerst langs wie bij moment 3 of 4 een foute letter koos. Vraag "Hoe controleer je dat?" (opdracht 2) of "Wat is je volgende stap?" (opdracht 3 en 4).

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Vier vragen op een briefje met naam, inleveren bij de deur:

1. Een functie slaagt voor 50 tests. Is hij goed? (doel 2; niet zeker, maar één tegenvoorbeeld bewijst dat het fout is)
2. Noem drie soorten lijsten die je altijd test. (doel 1; leeg, één getal, dubbele getallen, al gesorteerd, omgekeerd, allemaal gelijk)
3. Selection sort op 8 3 6 1: wat staat na ronde 2 vooraan? (doel 3; 1 en 3)
4. Wat is de preconditie van binair zoeken, en wat als hij niet klopt? (doel 1; de lijst is gesorteerd; anders mag het een fout antwoord geven)

Na de les: vraag 1 niet zeker … %, vraag 2 drie goede soorten … %, vraag 3 goed … %, vraag 4 goed … %. Wie bij vraag 1 "ja" schrijft, denkt nog dat tests bewijzen. Is een vraag onder de 80%, begin B1.9 dan met één wisbordvraag van dat soort.

**Slide 19.** Vooruitblik: een routeplanner die bij elke kruising de kortste weg neemt. Klopt dat altijd? In B1.9 zoeken ze een tegenvoorbeeld op een kaart.

## Differentiatie havo/vwo

- **Havo:** randlijsten kiezen en een tegenvoorbeeld vinden (opdracht 1 en 2), de zin invullen en de foute ronde aanwijzen (opdracht 3a en 4). De redenering in 3b is invullen.
- **Vwo:** schrijft de redenering zelf (3b), vindt de zin bij insertion sort (5) en onderscheidt in opdracht 7g tot en met 7i "het antwoord klopt als het stopt" van "het stopt altijd".
- **Sneller klaar:** opdracht 6a tot en met 6c op papier; 6d en 6e thuis op de computer.
- **Meer steun nodig:** laat je rij 1 van opdracht 1 op het bord staan, en vul bij 3a ronde 1 samen in.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Tegenvoorbeeld | tegenvoorbeeld | Eén invoer waarbij een programma een verkeerde uitvoer geeft | [3, 1, 3] bij `plaats_sorteer` | Een lijst waarbij het slaagt |
| Randlijst | randlijst | Een van de zes soorten lijsten waarbij een aanname kan falen | De lege lijst | 1000 verschillende getallen |
| Preconditie en postconditie | voorwaarde vooraf, garantie achteraf | Wat waar moet zijn voordat het begint, en wat het dan belooft | Gesorteerde lijst; de index van het doel of −1 | "Het programma stopt" |
| Invariant | de zin | Een uitspraak die na elke ronde waar blijft | Na ronde k staan de k kleinste vooraan | Een test op één lijst |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Veel geslaagde tests betekent dat het klopt | Moment 1, A of D; "ja" op het exit-ticket | Slide 4: zes tests slagen, toch een fout | Slide 5: alles testen kan niet | hypothese |
| Een randgeval is een rare of grote lijst | Noemt een lijst van 1000 getallen | Slide 9: zes vaste soorten | Een randlijst is een soort, geen grootte | hypothese |
| De zin gaat over de hele rij | Moment 4, B | Vraag op slide 11: "Wat staat er vooraan?" | De zin gaat alleen over de voorste k getallen | hypothese |
| Een invariant is een test | "Ik voer de zin uit" | Begin slide 12 met "Stel dat de zin klopt na ronde k" | Het is een redenering voor elke lijst | hypothese |
| Binair zoeken is kapot als het −1 geeft op een ongesorteerde lijst | "Het werkt niet" bij slide 15 | Klik 1 van slide 15: eerst de voorwaarde | De fout zit bij wie het aanroept | hypothese |
| Ging het goed, dan was de preconditie niet nodig | "Bij 9 werkte het toch" | Zeg op slide 15 dat rechts toeval kan zijn | Opdracht 7e: bij welke getallen is het geluk? | hypothese |
| Een lege lijst is ongeldig | Vult rij 3 niet in | Zeg dat de eis het bepaalt | Geen getal is kleiner dan het vorige, dus leeg is gesorteerd | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python voor opdracht 6 (thuis) en [`munten.py`](munten.py) voor opdracht 5f (vwo, extra), klaargezet in de digitale leeromgeving.
- Slide 4 is interactief: bedien hem in het venster dat de klas ziet. Ga je van de slide af, dan zijn de tests gewist. Getallen van 1 tot en met 99, hoogstens 8 per lijst.
- Slide 16 toont bij versie D alleen `IndexError`. De volledige melding, `IndexError: list index out of range`, is in elke Python 3 gelijk.
- Unplugged: [Doolhof](https://www.informaticaunplugged.nl/de-werkvormen/doolhof/) van Informatica Unplugged (TU Delft en Radboud Universiteit, CC BY-NC-SA 4.0, ongeveer 15 minuten). De rechterhandregel faalt bij het vierde doolhof: een tegenvoorbeeld (doel 1). Haal de bestanden van hun site.
