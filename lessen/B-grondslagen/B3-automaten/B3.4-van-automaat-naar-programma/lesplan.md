# Lesplan B3.4: Van automaat naar programma

| | |
| --- | --- |
| **Code** | B3.4 |
| **Domein** | B Grondslagen, subdomein B3 Automaten |
| **Eindtermen** | B3 (eindige automaten gebruiken om algoritmen te karakteriseren: een automaat omzetten in een programma), D1 (programmacomponenten ontwikkelen in een imperatieve taal: een dictionary en een lus over invoer) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | B3.3 Automaten die invoer herkennen |
| **Volgende les** | B3.5 Wat een eindige automaat niet kan (alleen vwo); havo gaat verder met B4.1 |
| **Voorkennis** | een eindige automaat lezen: toestand, overgang, begintoestand, eindtoestand, een woord accepteren of afwijzen (B3.1 tot en met B3.3); een dictionary schrijven en opzoeken met een sleutel, `in`, `KeyError` (D1.16); een waarde opzoeken in een dictionary in een dictionary, zoals `leerlingen[1]["cijfer"]` (D1.17); `for symbool in woord` over tekst (D1.15); functies met `return` (D1.10, D1.11); de spoortabel (D1.7) |

**Aansluiting op B3.1 tot en met B3.3.** Uit die lessen komt: een cirkel per toestand, een pijl per overgang met het symbool erbij, de pijl van nergens naar de begintoestand, een lus, en de dubbele cirkel (de "ring") voor een eindtoestand. Een woord is geaccepteerd als je na het laatste symbool in een eindtoestand staat, anders is het afgewezen (B3.3). Twee dingen zijn in deze les anders dan daar, en ik zeg ze allebei hardop:

- **Namen van toestanden.** In B3.1 tot en met B3.3 heet een toestand naar wat hij onthoudt (even en oneven, start, b en bb). Hier heten ze q0, q1, q2. De reden zeg ik bij slide 2: de namen worden straks sleutels in een dictionary, en een toestand die "a" of "b" heet, verwar je daar met het symbool a of b. Bij de automaat voor een even aantal a's (slide 13, opdracht 1) zeg ik erbij: q0 is de toestand die in B3.3 even heette, q1 heette oneven.
- **Een ontbrekende pijl.** In B3.2 is een tekening compleet als elke toestand voor elk symbool precies één pijl heeft; ontbreekt er een, dan zit de automaat vast. Alle automaten van B3.3 zijn compleet, zo nodig met een toestand fout waar je nooit meer uit komt. Vanaf slide 11 spreek ik af: een pijl mag ontbreken, en vastzitten betekent afgewezen. Dat is een korte schrijfwijze voor een pijl naar een toestand fout. Tot slide 11 zijn alle automaten in deze les compleet.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een eindige automaat met hoogstens vier toestanden **opschrijven** als dictionary in een dictionary (`tabel["q1"]["b"]`), en uit zo'n tabel aflezen waar een pijl heen gaat (toepassen). Je laat het zien door de tabel, `begin` en `eind` van een getekende automaat te schrijven;
2. met de hand **uitvoeren** wat de functie `accepteert` doet voor een woord (toepassen). Je laat het zien door per symbool de toestand in een spoortabel te noteren en `True` of `False` te zeggen;
3. **voorspellen** wat de functie doet als er voor een symbool geen pijl is (toepassen). Je laat het zien door de uitkomst op te schrijven en in één zin te zeggen waarom `if symbool not in tabel[toestand]` daar nodig is.

Waarom dit ertoe doet: een automaat op papier controleert niets. Pas als je hem als gegevens en een lus opschrijft, kan een computer hem uitvoeren, en kan hij een wachtwoord, een postcode of een commando in een spel controleren. Het mooie is dat de lus voor elke automaat hetzelfde blijft: je verandert alleen de tabel.

De doelen komen op slide 6, na de ontdekking. Dat is een bewuste keuze: de leerlingen werken eerst zelf een woord uit met alleen regels en merken dat ze steeds hetzelfde doen. Daarna zeg ik wat ze gaan leren. De slide toont per doel het werkwoord en het criterium.

Vaste woorden in deze les: **toestand**, **overgang**, **begintoestand**, **eindtoestand**, **accepteren** (uit B3.1 tot en met B3.3), **overgangstabel** (de tabel als dictionary), **spoortabel** (D1.7) en **laatje** (D1.16: op het laatje staat de sleutel, erin zit de waarde). Ik zeg "afgewezen" en niet "verworpen".

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag bij een getekende automaat, wisbordjes | Schrijft een letter, houdt het bordje omhoog |
| 0:04 | Ontdekken | 3, 4, 5 | Geeft zes regels zonder tekening, laat daarna de tekening het woord lopen, vraagt wat ze steeds deden | Werkt abaab uit in tweetallen, controleert, zegt wat ze steeds deden |
| 0:11 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1, controle 1 | 7, 8 | Pijlen worden laatjes in een dictionary; wisbordvraag | Voorspelt de regel per klik, schrijft, houdt het bordje omhoog |
| 0:17 | Voordoen, controle 2 | 9, 10 | Denkt hardop bij de lus, wisbordvraag | Zegt de drie zinnen mee, voorspelt de uitkomst |
| 0:25 | Uitleg stap 3, controle 3 | 11, 12 | Laat zien wat er zonder pijl gebeurt, wisbordvraag | Voorspelt, schrijft, houdt het bordje omhoog |
| 0:29 | Begeleide inoefening, controle 4 en 5 | 13, 14 | Ik doe q0, wij doen q1, jij doet de spoortabel | Schrijft het laatje van q1, vult de spoortabel in |
| 0:34 | Zelfstandig werken | 15 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 16, 17 | Exit-ticket, vooruitblik | Vult briefje in |

Samen: 4 + 7 + 1 + 5 + 8 + 4 + 5 + 12 + 4 = 50 minuten.

Het langste stuk uitleg achter elkaar is het voordoen op slide 9: 6 minuten, waarin de klas vanaf klik 5 de drie zinnen meezegt.

Loopt de les uit: sla de tweede en derde klik van slide 5 over (de leerlingen zeggen het zelf al), laat in slide 9 de derde ronde (het symbool b) zelf lopen zonder elke klik uit te spreken, en kort het zelfstandig werken in tot opdracht 2; opdracht 3 wordt dan huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Eén ophaalvraag over het lezen van een getekende automaat (B3.3). Dat is een traceervraag: wie hier fout naloopt, is nog niet klaar om een tabel en een lus te schrijven. De automaat "eindigt op ab" is nieuw, het lezen en de eindtoestand niet. De klas leest het woord aab. In welke toestand eindig je? Iedereen schrijft een letter op het wisbordje en houdt die op mijn teken tegelijk omhoog.

- Goed antwoord: B (q2). a gaat naar q1, de tweede a blijft in q1, b gaat naar q2.
- Wie A (q0) of C (q1) kiest, leest de pijlen verkeerd: ik herhaal "begin bij q0, volg per symbool één pijl".
- Wie D kiest, denkt dat de automaat vast zit: hier heeft elke toestand voor a en b een pijl.
- Vervolgvraag: "Is aab dan geaccepteerd?" Ja, q2 is een eindtoestand. Zeg erbij dat deze automaat woorden accepteert die op ab eindigen; die automaat gebruiken we de hele les.
- Ik zeg bij deze slide waarom de toestanden nu q0, q1 en q2 heten (zie de aansluiting hierboven) en vraag: "Welke naam zou je q1 geven naar wat hij onthoudt, zoals in de vorige les?" Bijvoorbeeld: a gezien.
- Tweede vraag, mondeling, uit D1.16: `d = {"a": 1, "b": 2}`. Wat geeft `d["b"]`? Twee: de waarde bij de sleutel. Ik kies de leerling met een naamstokje, wacht minstens drie seconden en laat een tweede leerling het antwoord in eigen woorden herhalen. Wie "b" zegt, geeft de sleutel als antwoord. Dat is dezelfde fout als bij moment 1, dus ik haal D1.16 nu kort terug: het laatje heeft een sleutel, het antwoord is wat erin zit.
- Uit B3.3: bleek uit de briefjes van die les dat het kiezen van eindtoestanden (vraag 3, de lamp) nog niet goed ging? Dan vraag ik hier ook: "Waarom heeft q2 de dubbele cirkel en q1 niet?".

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Een tabel met regels en één ding dat steeds hetzelfde doet is genoeg (zelf ontdekt) | Nog geen dictionary, geen Python |
| 1 | 7 | Elke toestand wordt een laatje met zijn pijlen: een dictionary in een dictionary | Geen tuples, geen klasse, geen bestand |
| 2 | 9 | Een lus over het woord houdt de toestand bij; de laatste regel beslist over accepteren | Geen functie met de tabel als parameter |
| 3 | 11 | Is er geen pijl voor dit symbool, dan is het woord afgewezen en stopt de lus | Geen `try`, geen `.get()`, geen onbereikbare toestanden |

**Ontdekken (slide 3 tot en met 5, 7 minuten).**

1. Slide 3 (3 minuten): de tekening is weg. Alleen zes regels, een begintoestand en een eindtoestand. Opdracht: is abaab geaccepteerd? Tweetallen, op papier. Ik zeg niets over een tabel of een dictionary.
2. Slide 4 (2 minuten): een tweetal zegt zijn uitkomst (q2, geaccepteerd) en de toestanden onderweg (q0, q1, q2, q1, q1, q2). Dan klik ik: de automaat loopt het woord, de band toont het symbool, de cirkel van de toestand licht op.
3. Slide 5 (2 minuten): "Wat deed je bij elk symbool?" Twee of drie leerlingen zeggen het in eigen woorden. Dan klik ik de drie zinnen erbij: kijk waar je bent en welk symbool komt, zoek de regel, ga naar de nieuwe toestand.

**Verbinding:** op slide 7 zeg ik bij elke klik welke pijl bij welk paar in het laatje hoort (van tekening naar code), en op slide 9 zeg ik dat de cirkel die oplicht de waarde van `toestand` is (van code terug naar tekening).

**Demo's.** Slide 4: de klas heeft eerst zelf een uitkomst voorspeld; ik zeg dat ze hun rijtje met de lichtende cirkel vergelijken (waarnemen), en een leerling verklaart waarom de tekening hetzelfde antwoord geeft. Slide 7: de klas voorspelt de regel voor ik klik, ik zeg dat ze letten op de pijlen die uit één cirkel vertrekken, en een leerling verklaart waarom q0 twee paren heeft. Slide 9: vanaf klik 5 zegt de klas de drie zinnen, ik zeg dat ze letten op de waarde van `toestand` in het vakje en de cirkel die oplicht, en een leerling verklaart waarom `toestand` na elk symbool verandert. Slide 11: de klas voorspelt wat er met b in q0 gebeurt, let op het laatje q0, en een leerling verklaart wat er zonder de regel met `not in` zou gebeuren.

Vragen die helpen: "Wat had je nodig om verder te kunnen?", "Wat doe je als het woord langer is?", "Zou een computer dit ook kunnen?"

## Voordoen (hardop denken)

**Slide 7, 4 minuten.** Van pijlen naar een dictionary. Eerst voorspelt de klas de regel, dan klik ik.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Uit q0 vertrekken twee pijlen: met a naar q1, met b terug naar q0. Dat worden twee paren in het laatje q0: bij a hoort q1, bij b hoort q0." |
| 2 | "Uit q1: met a blijf ik in q1, met b ga ik naar q2. Wie zegt de regel voor?" |
| 3 | "Uit q2: met a naar q1, met b naar q0. Drie toestanden, drie laatjes, in elk laatje twee paren. Samen zes: de zes regels van slide 3." |
| 4 | "Twee dingen staan nog niet in de tabel: waar ik begin, en welke toestanden de dubbele cirkel hebben. `eind` is een lijst, want een automaat kan meer eindtoestanden hebben." |
| 5 | "Ik lees van links naar rechts: eerst het laatje q1 open, daarin zoek ik de sleutel b. Daar zit q2." |

**Slide 9, 6 minuten.** De functie `accepteert` met het woord aab. De tabel, `begin` en `eind` staan al klaar (slide 7). Eén klik per denkstap. Per symbool zeg ik elke ronde dezelfde drie zinnen, zodat de leerlingen het patroon horen:

1. "De lus pakt het volgende symbool." (regel 3)
2. "Is er een pijl voor dit symbool in deze toestand?" (regel 4)
3. "Zoek in de tabel de nieuwe toestand en bewaar die in hetzelfde vakje." (regel 6)

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "De functie krijgt het woord aab. Er is nog niets uitgevoerd." |
| 1 | "Regel 2: ik begin in de begintoestand. Het vakje `toestand` wordt q0." |
| 2 | "Regel 3: de lus pakt het eerste symbool, een a. Het vakje `symbool` wordt a." |
| 3 | "Regel 4: staat a in het laatje q0? Ja, dus ik ga door." |
| 4 | "Regel 6: tabel van q0 en a geeft q1. Het vakje `toestand` wordt q1. In de tekening zie je dezelfde pijl oplichten." |
| 5 tot 7 | "Weer een a. q1 heeft een pijl voor a, de tabel zegt q1. De toestand blijft q1." (vanaf hier zegt de klas de drie zinnen mee) |
| 8 tot 10 | "Een b. q1 heeft een pijl voor b, de tabel zegt q2. Nu ben ik in q2." |
| 11 | "Regel 7: het woord is op. Zit ik in een eindtoestand? q2 staat in `eind`, dus de functie geeft True terug." |

Ik loop de code regel voor regel na en noem bij elke regel de waarden hardop: de waarde van `toestand` en van `symbool`. Haakt een leerling af (kan niet zeggen welke regel nu loopt), dan ga ik terug naar de tekening naast de code, noem ik bij de lichtende cirkel de waarde van `toestand` en begin ik de ronde met de a opnieuw.

Ik benoem expliciet: de lus beslist niet zelf. Hij houdt alleen bij waar je bent. Pas de laatste regel zegt ja of nee. Ik koppel terug naar de tekening: de cirkel die oplicht is de waarde van `toestand`.

**Slide 11, 3 minuten.** Dezelfde functie, een andere automaat: alleen het woord ab, de meeste pijlen ontbreken. Eerst voorspellen ("wat gebeurt er met een b in q0?"), dan klikken:

- "Het woord is ba. Klik 1: ik begin in q0. Klik 2: de lus pakt de b."
- "Klik 3: regel 4, staat b in het laatje q0? Het laatje heeft alleen a. Nee."
- "Klik 4: return False en de functie stopt meteen. Zonder die regel gaf `tabel["q0"]["b"]` een KeyError. Dat kennen jullie uit D1.16."
- "In B3.2 zeiden we: de automaat zit vast. Vanaf nu spreken we af dat vastzitten afgewezen betekent. Je kunt ook een toestand fout tekenen waar alle ontbrekende pijlen heen gaan, zoals in B3.3. Dat is hetzelfde, maar meer tekenwerk en meer laatjes."

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort, en pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Wat geeft `tabel["q1"]["b"]`? (de tabel staat op de slide) | C (q2) | 1 | Slide 7, klik 3 opnieuw; nog een voorbeeld: `tabel["q2"]["a"]` is q1 |
| 2 | 10 | `accepteert("abb")` met de tabel van slide 7 | B (False) | 2 | Spoortabel van abb samen op het bord: q0, q1, q2, q0 |
| 3 | 12 | `accepteert("abb")` met de tabel waarin q2 leeg is | D (False) | 3 | Slide 11 nog eens, klik 3 en 4, nu met abb |
| 4 | 13 | Schrijf het laatje van q1 voor de even-a-automaat op je wisbordje | `"q1": {"a": "q0", "b": "q1"}` | 1 | Nog een laatje samen, het laatje van q0 aflezen uit de pijlen |
| 5 | 14 | `accepteert("abaa")` bij de even-a-automaat | A (False) | 2 | Opdracht 1d klassikaal: q0, q1, q1, q0, q1 |

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A of B: de leerling leest de verkeerde sleutel of het verkeerde laatje. Antwoord D: de leerling ziet de sleutel als antwoord; het antwoord is de waarde bij die sleutel.
- Moment 2, antwoord A (True): de leerling stopt bij q2, maar het woord is dan nog niet op. Antwoord C (KeyError): de leerling denkt dat er een pijl ontbreekt, terwijl elke toestand hier een pijl voor a en voor b heeft. Antwoord D ("q0"): de leerling geeft de toestand terug in plaats van True of False.
- Moment 3, antwoord B (True): de leerling stopt in q2 en ziet niet dat er nog een b komt. Antwoord A (KeyError): de leerling vergeet dat regel 4 en 5 dit opvangen.
- Moment 4: een foutje met aanhalingstekens of omgedraaide a en b. Laat zien dat toestanden en symbolen teksten zijn, dus tussen aanhalingstekens.
- Moment 5, antwoord B (True): de leerling telt twee a's of leest de verkeerde laatste toestand. Antwoord C (KeyError): de leerling denkt aan een ontbrekende pijl, maar hier heeft elke toestand een pijl voor a en b.

**Begeleide inoefening (slide 13, 4 minuten), werkblad opdracht 1a tot en met 1d.** De automaat "even aantal a's" (twee toestanden, eindtoestand q0).

- Ik doe: het laatje van q0 aflezen en op het bord schrijven. "Bij a ga ik naar q1, bij b blijf ik in q0."
- Wij doen (controle 4): het laatje van q1 op het wisbordje; daarna klik ik het goede antwoord.
- Jij doet: begin en eind (klik 3), daarna alleen de spoortabel van abaa op het werkblad (opdracht 1d), dan controle 5.

## Zelfstandig werken

**Slide 15, 12 minuten.** Begin pas als moment 4 en 5 goed gingen. Anders eerst opdracht 1d klassikaal en de tijd inkorten tot 9 minuten.

De instructie telt mee in de twaalf minuten en staat ook op de slide:

- Wat: havo opdracht 2 en 3; vwo opdracht 2, 3 en 5.
- Hoe: opdracht 2 en 5 alleen op papier; opdracht 3 op de computer in een tweetal met twee rollen. De bestuurder typt en zegt wat hij doet, de navigator denkt mee en let op fouten; ze wisselen na opdracht 3b. Ik stel de tweetallen samen en leg uit waarom. De eerste twee minuten werkt iedereen zonder hulp van mij.
- Hoe lang: twaalf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Opdracht 4 is huiswerk.
- Klaar: opdracht 6.

| Opdracht | Soort | Inhoud | Minuten havo | Minuten vwo |
| --- | --- | --- | --- | --- |
| 2 | vastzetting | Automaat "bevat ba" omzetten in een dictionary en woorden volgen (papier) | 5 | 4 |
| 3 | verdieping | De functie intypen, voorspellen, draaien, andere tabel invullen (computer; opstarten meegerekend, de computers staan al aan) | 7 | 5 |
| 4 | verdieping | Geen pijl: voorspellen en de `KeyError` zelf maken | huiswerk (10) | huiswerk (10) |
| 5 | synthese | Terug van tabel naar tekening, en hoeveel laatjes voor 100 b's | extra | 3 |
| 6 | synthese | Eén functie voor alle automaten (parameters) | extra | extra |

Wie bij moment 4 of 5 onder de balk zat, werkt de eerste minuten met mij aan opdracht 1d, de makkelijkste opdracht, en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 vraag ik "Wat is je volgende stap?", bij opdracht 3 en 4 "Hoe controleer je dat?".

Huiswerk: opdracht 4 voor beide routes, ongeveer 10 minuten; wie opdracht 3 niet af had, maakt die ook af (havo ongeveer 15 minuten in totaal, vwo 10 tot 15). Opdracht 6 is vrijwillig.

Opdracht 2 en 5 kunnen op papier; opdracht 3, 4 en 6 hebben een computer met Python nodig (Thonny of een andere editor). Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden.

## Afsluiting (exit-ticket)

**Slide 16, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Schrijf het laatje voor q1 met de pijlen q1 + a → q1 en q1 + b → q2. (doel 1; antwoord: `"q1": {"a": "q1", "b": "q2"}`)
2. Wat doet de lus als er voor een symbool geen pijl is? (doel 3; antwoord: hij stopt en geeft `False` terug, het woord is afgewezen)
3. Wat snap je nog niet helemaal?

Doel 2 is gecontroleerd bij moment 2 en 5. Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, sleutels omgedraaid … %, aanhalingstekens vergeten … %, anders … %. Vraag 2: goed … %, anders … %. Wie het laatje niet goed heeft, krijgt het briefje bij het binnenkomen van de volgende les terug met het goede laatje erbij en maakt thuis opdracht 1 nog een keer. Is minder dan 80% goed bij vraag 2, dan laat ik aan het begin van de volgende les bij het terugkrijgen van de briefjes de ontbrekende pijl nog eens zien op een voorbeeld op het bord. De volgende les (vwo B3.5, havo B4.1) herhaalt de dictionary niet, dus dit gebeurt buiten de lestijd.

Slide 17: één functie werkt voor elke automaat, alleen de tabel verandert. Vwo: in B3.5 kijken we wat een eindige automaat niet kan. Havo: B4.1 gaat over grammatica's.

## Differentiatie havo/vwo

- **Havo:** opdracht 2 (vastzetting) en 3 (verdieping). De automaat is steeds gegeven; de leerling schrijft de tabel en voorspelt. Geen redenering over de grootte van de tabel.
- **Vwo:** dezelfde basis, in opdracht 5 (synthese) de andere kant op (van tabel naar tekening) en de vraag hoeveel laatjes een automaat voor "precies 100 b's" nodig heeft. Dat bereidt B3.5 voor: een automaat onthoudt door toestanden, en elke toestand kost een laatje.
- **Sneller klaar (beide):** opdracht 6 (synthese), de functie met parameters, zodat één functie alle automaten uitvoert.
- **Meer steun nodig:** opdracht 1 nog een keer met de tekening naast de tabel, en per pijl één regel kleuren.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Tabel | tabel | Een dictionary in een dictionary: per toestand een laatje met per symbool de nieuwe toestand | `tabel["q1"]["b"]` geeft `"q2"` | Een lijst met pijlen |
| Laatje | laatje | De dictionary van één toestand: sleutel is het symbool, waarde is de nieuwe toestand | `{"a": "q1", "b": "q0"}` | De hele tabel |
| Ontbrekende pijl | ontbrekende pijl | Een toestand heeft voor dit symbool geen paar in zijn laatje: het woord is afgewezen | `"q2": {}` en het symbool b | Een lus (dat is wel een pijl) |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De lus beslist of het woord geaccepteerd is | Leerling zet `return True` in de lus bij een eindtoestand | Bij elke klik zeggen: de lus houdt alleen de toestand bij | Slide 9, klik 11: pas na het laatste symbool kijk je of je in een eindtoestand staat | Hypothese |
| Sleutels en waarden zijn losse woorden, geen teksten | Aanhalingstekens ontbreken, `NameError` | Bij elke klik op slide 7 de aanhalingstekens meelezen | Slide 7: de laatjes hebben teksten als sleutel, zoals in D1.16 | Hypothese |
| Een pijl mag nooit ontbreken, of: zonder pijl loopt het programma vast met een fout | Verbazing bij slide 11 (in B3.2 en B3.3 waren de automaten compleet), antwoord A bij moment 3 | Vooraf zeggen dat de afspraak verandert (aansluiting boven) | Slide 11: een ontbrekende pijl is de afspraak "afgewezen"; regel 4 en 5 voeren die afspraak uit | Hypothese |
| De tabel hoort bij de functie | Leerling kopieert de hele functie voor een andere automaat | Bij opdracht 3 zeggen: alleen de gegevens veranderen | Slide 9 en 17: de functie blijft, de tabel wisselt (opdracht 3 en 6) | Hypothese |
| Eindtoestand is de laatste toestand op de tekening | Leerling zet `eind = ["q1"]` omdat q1 de laatste is | Bij slide 13 zeggen dat q0 hier de eindtoestand is | Opdracht 1: in de even-a-automaat is de eindtoestand q0 | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- B3.4` vanuit `tooling/projects/informatica`). Slide 7, 9 en 11 hangen aan het kliknummer en werken bij terugklikken en springen.
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md). De tekeningen in het werkblad staan in de map `afb/`.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python 3.11 of nieuwer voor opdracht 3, 4 en 6 (Thonny is een voorbeeld). Opdracht 4 laat een `KeyError` zien. De laatste regel (`KeyError: 'b'`) is in alle Python 3-versies hetzelfde; vanaf 3.11 staat er in de foutmelding onder de coderegel ook een regel met `~` en `^` die aanwijst waar het misgaat (`~~~~~~~~~~~~~~~^^^^^^^^^` onder `tabel[toestand][symbool]`). In oudere versies ontbreekt die regel. Nagelopen met Python 3.13.
- De componenten dienen doel 2 en 3: `ProgrammaSpoor` laat de functie stap voor stap lopen, `AutomaatSpoor` en `AutomaatTekening` laten de bijbehorende tekening zien. De componenten `AutomaatTekening`, `AutomaatSpoor`, `ProgrammaSpoor` en `TabelCode` staan in `components/`; de automaten in `components/automaten.ts`. Slide 4 hangt ook aan het kliknummer.
