# Lesplan N2.2: Geheimschrift met twee sleutels

| | |
| --- | --- |
| **Code** | N2.2 |
| **Domein** | N Security (keuzethema), subdomein N2 Maatregelen |
| **Eindtermen** | N2 (keuzes voor technische maatregelen verantwoorden: hier de keuze tussen een gedeelde sleutel, een sleutelpaar of beide) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | N2.1 Geheimschrift met één sleutel |
| **Volgende les** | N2.3 Bewijzen wie je bent |
| **Voorkennis** | het hangslot met een open slot (publieke sleutel) en een eigen sleutel (private sleutel), HTTPS met een sessiesleutel en de sleutel afspreken met een vreemde (E2.2); de drie eigenschappen en de bedreiging afluisteren (E2.1); rest bij deling, `%` en `//` (D1.4); lineair en binair zoeken met het aantal stappen (B1.2, B1.3); `for` en `while` (D1.7, D1.8) en een dictionary (D1.16), alleen opdracht 5 en 6 |

**Aanname.** N2.1 (Geheimschrift met één sleutel) is gelijktijdig gebouwd. Ik heb zijn lesplan gelezen: het gaat over de vaste vervanging, het sleutelwoord en patronen, en eindigt met de slotvraag "hoe krijgt de ander de sleutel?". Dat is precies waar deze les op aansluit; de vraag zelf komt uit E2.2 (het sleutelprobleem). Ik leun voor het gevolg op N2.1 niet verder dan "één sleutel voor versleutelen en ontsleutelen", en de ophaalvraag (slide 2) gaat over het hangslot van E2.2. Ik gebruik de woorden "gedeelde sleutel" (één sleutel voor beide kanten) en "sleutelpaar" (open slot plus eigen sleutel) en zet de vakwoorden symmetrisch en asymmetrisch alleen als tussenhaakje op het werkblad. Over N1.1 tot en met N1.5 neem ik aan dat leerlingen bedreigingen en kwetsbaarheden kennen; ik gebruik daar niets van behalve de bedreiging meeluisteren (E2.1).

**Wat E2.2 al deed, en wat hier nieuw is.** E2.2 liet zien dát een open slot en een eigen sleutel het sleutelprobleem oplossen en dat HTTPS dit gebruikt; het vwo-spoor deed een Diffie-Hellman met p = 23. Hier komt bij waaróm een sleutelpaar nodig is (het aantal gedeelde sleutels groeit met het kwadraat), waarom zo'n slot kan bestaan (heen makkelijk, terug heel moeilijk, behalve met het geheim: de valdeur, hier als lijst met namen en nummers) en wanneer je wat kiest (de vier vragen, met de naam hybride). Het kistje van HTTPS (E2.2 slide 15) komt terug op slide 12, nu met de reden. L4.2 (TLS, certificaten) is een andere keuzemodule en wordt hier niet voorondersteld; wie L4.2 deed, ziet het slotje terug in N2.3.

**Wat bewust weg is.** Hoe een slot echt werkt met getallen (RSA: N2.6, vwo), elliptische krommen, sleutellengtes in bits, het afspreken met Diffie-Hellman (E2.2, vwo), certificaten en handtekeningen (N2.3), kwantumcomputers (alleen een opmerking bij Materiaal). Welke som de valdeur is in een echt slot (priemgetallen vermenigvuldigen en ontbinden) is bewust niet hier: dat is de kern van N2.6 (vwo), die met een eigen wedstrijd begint. Hier is de valdeur een lijst met namen en kluisnummers, die de klas zelf doorzoekt met wat ze al kennen (lineair en binair zoeken, B1.2 en B1.3). Ik zeg op slide 10 eerlijk dat een echt slot geen boek is.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. **uitrekenen** hoeveel gedeelde sleutels n mensen nodig hebben (n × (n − 1) : 2) en dat vergelijken met n sleutelparen (toepassen). Je laat het zien door beide aantallen op te schrijven voor 20 en voor 660 mensen;
2. in eigen woorden **uitleggen** waarom een open slot openbaar kan zijn: de bewerking is heen makkelijk en terug heel moeilijk, behalve met het geheim (de valdeur), aan de hand van een lijst met namen en nummers (begrijpen). Je laat het zien door dat in twee zinnen op te schrijven;
3. in een situatie een keuze tussen een gedeelde sleutel, een sleutelpaar of beide (hybride) **verantwoorden** (evalueren). Je laat het zien door bij een situatie de keuze, een reden met een getal of feit en de grens op te schrijven.

Waarom dit ertoe doet: wie een systeem beveiligt, moet kiezen en die keuze kunnen verdedigen. Versleuteling is niet "aan of uit": een goed advies zegt welke sleutels bij welke situatie passen, en wat de keuze niet dekt. Dat is de eindterm van N2 en het advies in de eindopdracht (N2.5).

De doelen komen op slide 6, na de ontdekking. Dat is bewust: de klas telt eerst zelf hoe snel het aantal sleutels groeit, daarna zeg ik wat ze ermee gaan kunnen. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over het hangslot (controle 1) | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4, 5 | Zes vrienden, gok, dan de lijnentekening | Gokt, tekent in tweetallen, telt |
| 0:10 | Leerdoelen | 6 | Noemt de doelen en het waarom | Luistert |
| 0:11 | Uitleg stap 1 | 7, 8 | Het aantal sleutels als som, controle 2 | Voorspelt, rekent mee, steekt op |
| 0:15 | Uitleg stap 2 | 9, 10, 11 | Zoekwedstrijd met de lijst, de valdeur, controle 3 | Zoekt in tweetallen, steekt op |
| 0:23 | Uitleg stap 3 | 12, 13 | Traag en snel, hybride, controle 4 | Voorspelt, steekt op |
| 0:28 | Voordoen | 14 | Kiest en verantwoordt hardop met de vier vragen | Zegt de vragen mee |
| 0:31 | Begeleide inoefening | 15, 16 | Wij doen, jij doet (controle 5) | Werkblad opdracht 1 |
| 0:36 | Zelfstandig werken | 17 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 18, 19 | Exit-ticket, vooruitblik | Vult briefje in |

Totale tijd: 3 (voorkennis) + 7 (ontdekken) + 1 (doelen) + 4 (stap 1) + 8 (stap 2) + 5 (stap 3) + 3 (voordoen) + 5 (begeleid) + 10 (zelfstandig) + 4 (afsluiting, inclusief inleveren) = 50 minuten (de minuten staan in de sprekersnotities per slide).

Het langste stuk uitleg achter elkaar is 3 minuten (slide 8, slide 10, slide 12 en het voordoen op slide 14), telkens gevolgd door een wisbordvraag of een opdracht.

**Loopt de les uit:** eerst vervalt slide 15 (wij kiezen): ik doe de twee vriendinnen in één zin bij slide 14 en ga direct naar slide 16. Daarna kort ik de zoekwedstrijd (slide 9) in tot één ronde. Dan kort ik het zelfstandig werken in tot opdracht 2 en 4a. Het ontdekken, controle 3 en het exit-ticket gaan nooit weg.

## Voorkennis activeren

**Slide 2, 3 minuten (controle 1).** Eén ophaalvraag uit E2.2: Sam heeft een open slot en een eigen sleutel, welke zin klopt? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (het open slot geeft hij aan iedereen, de sleutel houdt hij).
- Wie A kiest, denkt dat het slot geheim moet blijven. Wie C kiest, zet slot en sleutel op één hoop. Wie D kiest, ziet niet dat Noor het slot moet kunnen gebruiken.
- Bij minder dan 80% goed teken ik het hangslot (open slot naar Noor, kistje, sleutel bij Sam) in één minuut op het bord.
- Ophaalvraag uit een eerdere unit, mondeling, uit B1.3: "Hoeveel vergelijkingen heeft binair zoeken hoogstens bij 1000 getallen?" Tien. Ik kies de leerling met een naamstokje en wacht minstens drie seconden. Dat heb ik straks nodig bij de valdeur. Weet de klas het niet, dan laat ik zien dat 1000 vijfhonderd, 250, 125 … tot 1 halveert.
- Overgang: "Vorige les (N2.1) eindigde met de vraag: hoe krijgt de ander de sleutel? Het hangslot uit E2.2 was het antwoord. Een slot en een sleutel per persoon. Waarom is dat zo handig? Dat gaan we uitrekenen."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen doet de leerling iets.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Per tweetal een gedeelde sleutel groeit veel sneller dan het aantal mensen; een sleutelpaar per persoon groeit mee (zelf ontdekt) | Nog geen som |
| 1 | 7, 8 | Het aantal gedeelde sleutels is n × (n − 1) : 2 | De formule met letters en het kwadraat zijn voor vwo (opdracht 2d) |
| 2 | 9, 10, 11 | Een open slot kan bestaan omdat de bewerking heen makkelijk en terug heel moeilijk is, behalve met het geheim (de valdeur) | De echte som, priemgetallen en RSA (N2.6) |
| 3 | 12, 13 | Een sleutelpaar is traag, dus: eerst een sleutelpaar om een sleutel af te spreken, daarna een gedeelde sleutel (hybride) | Sleutellengtes, namen van algoritmen |

**Verbinding:** op slide 10 koppel ik de lijst met namen aan het zoeken van B1.2 en B1.3 (halveren tegenover doorlopen), en op slide 12 klik 3 koppel ik hybride aan het kistje van HTTPS uit E2.2: dezelfde oplossing, nu met de reden.

**Bij elke demo** (slide 4, 9, 10 en 12) voorspelt de klas eerst, zeg ik waarop ze let (het aantal lijnen tegenover het aantal mensen, wie het eerst klaar is, de stappen aan beide kanten, de drie totalen) en verklaart een leerling na afloop wat er gebeurde.

**Ontdekken (slide 3 tot en met 5, 7 minuten).**

1. Slide 3, 2 minuten: zes namen op het bord: Sam, Noor, Daan, Yara, Lotte, Bram. Elk tweetal heeft een eigen gedeelde sleutel nodig, anders kan een derde meelezen. Iedereen schrijft een gok op het wisbordje. Ik laat een paar gokken zien (meestal 6, 12 of 36). Daarna in tweetallen: teken zes punten en alle lijnen tussen de punten; elke lijn is één sleutel; tel de lijnen.
2. Slide 4, 4 minuten: `SleutelNet`. Voor elke klik voorspelt de klas. Klik 0 tot en met 3: drie, vier, vijf en zes mensen (3, 6, 10, 15). Klik 4: tien mensen (45). Klik 5: dezelfde tien mensen, nu met een sleutelpaar per persoon (10 paren, geen lijnen). Klik 6: duizend mensen (499 500 tegenover 1000).
3. Slide 5, 1 minuut: "Een sleutelpaar per persoon: het aantal groeit mee." Een leerling zegt het in eigen woorden.

Vragen die helpen: "Wat gebeurt er met het aantal lijnen als er één persoon bijkomt?", "Wie moet die sleutels allemaal afspreken, en hoe?"

## Voordoen (hardop denken)

**Slide 10, 3 minuten (de valdeur).** Eerst voorspellen: "Hoeveel stappen hoogstens, bij 40 namen en bij een miljoen?" Dan per klik:

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Naam naar nummer: de lijst staat op naam, dus ik halveer. Bij 40 namen hoogstens 6 stappen." |
| 2 | "Nummer naar naam: de lijst staat niet op nummer. Ik moet alles doorlopen, hoogstens 40." |
| 3 | "Bij een miljoen namen: 20 stappen tegenover een miljoen. Dat verschil groeit steeds sneller." |
| 4 | "Maar wie ook een tweede lijst heeft, op nummer gesorteerd, zoekt de andere kant ook in 20 stappen. Dat is de valdeur: een geheim waarmee je terug kunt. Alleen de eigenaar heeft die lijst." |
| 5 | "Eerlijk: een echt slot gebruikt geen boek maar een som. Welke som, laat N2.6 zien (alleen vwo). Het idee blijft hetzelfde." Zegt iemand dat je die tweede lijst zelf kunt maken? Bij 40 namen wel, bij een boek zo groot als een echt slot niet (opdracht 6c). |

**Slide 14, 3 minuten (kiezen en verantwoorden, een buurtapp van vijftig buren).** Eén klik per denkstap, dezelfde vier vragen:

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Eerst: hoeveel mensen? Vijftig. Een gedeelde sleutel per tweetal is 50 keer 49, gedeeld door twee: 1225 sleutels. Dat spreekt niemand allemaal af." |
| 2 | "Kennen ze elkaar? Niet allemaal. Dan kun je geen sleutel in de pauze afspreken." |
| 3 | "Hoeveel gegevens? Korte berichten. Het sleutelpaar is traag, maar voor een kort bericht merk je dat niet." |
| 4 | "Keuze: een sleutelpaar per buur, dus 50 paren. En de grens: hoe weet ik dat het open slot echt van die buur is? Dat lossen we volgende les op." |

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort; pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | Open slot en sleutel van Sam: welke zin klopt? | B (slot aan iedereen, sleutel blijft bij Sam) | voorkennis | Het hangslot op het bord tekenen |
| 2 | 8 | 100 mensen, een sleutel per tweetal: hoeveel? | C (4950) | 1 | De rij van zes mensen opnieuw tellen |
| 3 | 11 | Waarom kan een slot openbaar zijn? | A (heen makkelijk, terug heel moeilijk, behalve met een geheim) | 2 | Slide 10, klik 3 en 4 naast elkaar |
| 4 | 13 | Groot bestand naar een server die je niet kent | D (eerst een sleutelpaar, dan een gedeelde sleutel) | 3 | Slide 12, klik 1 en 2: de klas zegt het probleem van elke rij |
| 5 | 16 | School met 660 mensen: keuze met reden en getal | sleutelparen (660 tegenover 217 470) | 1 en 3 | Een klas van 30 samen (435 gedeelde sleutels) |

Wat de foute antwoorden betekenen:

- Moment 2, A (100): de leerling telt de mensen, niet de tweetallen. B (200): twee sleutels per persoon, dus het sleutelpaar verward met de gedeelde sleutel. D (10 000): 100 × 100, de leerling vergeet dat je niet met jezelf praat en dat elk tweetal twee keer voorkomt.
- Moment 3, B: ingewikkeld is veilig; bij Caesar (E2.2) bleek dat 25 sleutels niet genoeg waren, veilig is een groot aantal stappen. C: de meeluisteraar ziet het slot wel, dat is de afspraak. D: dat een slot openbaar is, is geen zwakte.
- Moment 4, A: alleen het sleutelpaar; de leerling let niet op de hoeveelheid gegevens. B: alleen een gedeelde sleutel; met een vreemde kun je niets afspreken. C: de meeluisteraar van E2.1 is vergeten.
- Moment 5: "gedeelde sleutel" zonder het aantal te noemen is niet uitgerekend; "sleutelpaar" zonder reden krijgt de vraag "waarom niet gedeeld?".

**Begeleide inoefening (slide 15 en 16, 5 minuten), werkblad opdracht 1.**

- Ik doe: de buurtapp (slide 14). De vier vragen: hoeveel mensen, kennen ze elkaar, hoeveel gegevens, wat is de grens.
- Wij doen (slide 15, 2 minuten): twee vriendinnen delen een map met foto's. De klas zegt de vier vragen mee, ik schrijf. Antwoord: gedeelde sleutel, grens: de sleutel moet geheim blijven.
- Jij doet (slide 16, 3 minuten, controle 5): de school met 660 mensen op het wisbordje, keuze met reden en getal. Daarna werkblad opdracht 1b.

## Zelfstandig werken

**Slide 17, 10 minuten.** Begin pas als controle 4 en 5 goed gingen. Gingen ze niet goed, doe dan eerst nog een scenario samen (bijvoorbeeld een klas van 30) en kort het zelfstandig werken in tot opdracht 2 en 4a. Geen computer in de les.

De instructie telt mee in de tien minuten en staat ook op de slide:

- Wat: havo opdracht 2, 3b, 3c en 4a; vwo opdracht 2a, 2c, 2d, 3b, 3c en 4a. Vond je het lastig, begin dan met 2a.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: tien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 6.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 2a tot en met 2c | vastzetting | Sleutels tellen met een tabel en de som | in de les | 2a en 2c in de les (2 minuten) | 3 |
| 2d | verdieping | Het kwadraat: 10 keer zoveel mensen, 100 keer zoveel sleutels | niet | in de les | 2 |
| 3b en 3c | vastzetting | De zoekwedstrijd nabespreken: stappen tellen, invullen | in de les | in de les | 3 (vwo 2) |
| 3d en 3e | verdieping | Schatten: een miljoen namen; de woorden invullen | huiswerk | huiswerk | 2 |
| 4a | verdieping | Kiezen en verantwoorden: situatie i en iii (werkblad: i en iii) | in de les | in de les | 3 |
| 4b | verdieping | Situatie ii en iv | huiswerk | huiswerk | 3 |
| 5 | synthese | Python: sleutels tellen met een functie | huiswerk | huiswerk | 15 |
| 6 | synthese | Python: de valdeur met een dictionary (extra) | extra | extra | 10 |

Wie bij controle 4 of 5 fout had, werkt de eerste minuten met mij aan opdracht 2a en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 en 3 vraag ik "Wat is je volgende stap?", bij 4 "Hoe controleer je dat?".

De eerste minuut gaat op aan opstarten (werkblad pakken, rekenmachine erbij). Havo: 1 + 3 (opdracht 2a tot en met 2c) + 3 (3b en 3c) + 3 (4a) = 10. Vwo: 1 + 2 (2a en 2c) + 2 (2d) + 2 (3b en 3c, korter omdat de wedstrijd net is gedaan) + 3 (4a) = 10.

**Huiswerk:** opdracht 5 (computer, ongeveer 15 minuten, inclusief opstarten), 3d en 3e (2 minuten) en 4b (3 minuten) voor beide routes: ongeveer 20 minuten. Vwo geeft bij 4b ook getallen, dat is ongeveer 1 minuut extra. Opdracht 6 is extra (10 minuten).

## Afsluiting (exit-ticket)

**Slide 18, 3 minuten, plus 1 minuut voor de vooruitblik en het inleveren (slide 19).** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Twintig mensen: hoeveel gedeelde sleutels, hoeveel sleutelparen? (doel 1; 190 en 20)
2. Waarom mag een open slot openbaar zijn? (doel 2; heen makkelijk, terug heel moeilijk, behalve met het geheim)
3. Je stuurt een groot bestand naar een webwinkel die je niet kent. Welke keuze, en waarom? (doel 3; hybride)
4. Wat snap je nog niet helemaal?

Na de les noteer ik per antwoord het percentage. Vraag 1: 190 en 20 goed … %, anders … %. Vraag 2: goed … %, fout … %. Vraag 3: hybride … %, alleen sleutelpaar … %, alleen gedeelde sleutel … %, anders … %. Heeft minder dan 80% vraag 3 goed, dan begin ik de volgende les met één minuut de vier vragen (hoeveel mensen, kennen ze elkaar, hoeveel gegevens, wat is de grens) op een nieuwe situatie. Is vraag 1 of 2 onder de 80%, dan vraag ik het aan het begin van de volgende les nog eens aan een willekeurige leerling.

Slide 19 is de vooruitblik: een sleutelpaar lost het aantal sleutels op, maar Noor krijgt een open slot "van Sam". Hoe weet ze dat het echt van Sam is? Dat is de opening van N2.3, die ik zelf heb gebouwd; de vraag staat daar op slide 3.

## Differentiatie havo/vwo

- **Havo:** sleutels tellen met een tabel en de som met getallen (opdracht 2a tot en met 2c), de valdeur met twee cijfers (opdracht 3), en kiezen met de vier vragen (opdracht 4). Geen formule met letters.
- **Vwo:** daarnaast het kwadraat: 10 keer zoveel mensen is 100 keer zoveel gedeelde sleutels (opdracht 2d), bij de keuzesituaties getallen noemen (4a en 4b), en Python voor het schalen (opdracht 5d). In N2.6 komt de volledige uitleg van RSA.
- **Sneller klaar (beide):** opdracht 6, de valdeur in Python.
- **Meer steun nodig:** opdracht 2a samen met mij met de tekening van zes punten; de vier vragen bij elke keuze.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Gedeelde sleutel | gedeelde sleutel | Eén sleutel die twee mensen allebei hebben | De sleutel van twee neven voor hun gedeelde bestand | Een open slot met een eigen sleutel |
| Sleutelpaar | sleutelpaar | Een open slot en een eigen sleutel die bij één persoon horen | Sam met zijn slot in een openbaar boek | Twee gedeelde sleutels |
| Valdeur | valdeur | Een bewerking die heen makkelijk is en terug heel moeilijk, behalve met het geheim | Naam naar nummer opzoeken, terug met de tweede lijst | Een bewerking die beide kanten even lastig is |
| Hybride | hybride | Eerst een sleutelpaar om een sleutel af te spreken, daarna die gedeelde sleutel | Een groot bestand naar een server die je niet kent | Alles met alleen een sleutelpaar |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een sleutelpaar is twee gedeelde sleutels | Moment 2, antwoord B | Bij slide 4 klik 5 steeds zeggen: een paar hoort bij één persoon | Slide 4, klik 5: een paar hoort bij één persoon, het slot is openbaar | Hypothese |
| Het open slot moet geheim blijven | Moment 1, antwoord A | De klas bij slide 2 laten zeggen wie het slot mag zien | Slide 10: de lijst op naam mag iedereen zien; terug zoeken blijft veel werk zonder de tweede lijst | Hypothese |
| Ingewikkeld is veilig | Moment 3, antwoord B | Bij slide 10 het aantal stappen noemen, niet het woord ingewikkeld | Veilig is: het aantal stappen dat de aanvaller nodig heeft (slide 10, klik 3) | Hypothese |
| Het sleutelpaar is altijd beter dan een gedeelde sleutel | "Dan gebruik je altijd twee sleutels" | Slide 12 voordat de keuzes komen: eerst de snelheid | Slide 12: een sleutelpaar is traag; bij twee mensen die elkaar kennen volstaat één sleutel (slide 15) | Hypothese |
| Een sleutelpaar maakt alles veilig | "Dan is het klaar" | Bij elke keuze de grens hardop zeggen (slide 14) | De grens in elke keuze: hoe weet je dat het slot van die persoon is? (N2.3) | Hypothese |
| Het aantal gedeelde sleutels is n × n | Moment 2, antwoord D | Slide 7: eerst zes mensen tellen | Slide 7: niet met jezelf, en elk tweetal telt één keer | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- N2.2` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften (controle van begrip bij alle doelen), briefjes voor het exit-ticket (controle van doel 1, 2 en 3), rekenmachine.
- Opdracht 5 en 6 vragen een computer met Python (mag thuis); in de les is geen computer nodig. Thonny is een voorbeeld; elke Python-omgeving werkt.
- Slide 4, 10 en 12 zijn kliksgestuurd (`SleutelNet` voor doel 1, `Valdeur` voor doel 2, `Hybride` voor doel 3) en dus terug te klikken; het beeld hangt alleen aan het kliknummer.
- De kluislijst van opdracht 3 (de lijst voor de zoekwedstrijd) dient doel 2.
- Alle getallen zijn nagerekend met Python 3. Alle namen en berichten zijn verzonnen; er zijn geen echte gegevens gebruikt.
- De snelheidsverhouding op slide 12 (een sleutelpaar rekent 100 keer zoveel per stukje als een gedeelde sleutel) is een rekenvoorbeeld voor de orde van grootte, geen meting. In de praktijk is versleutelen met een sleutelpaar duizenden keren trager dan met een gedeelde sleutel zoals AES (te meten met het commando `openssl speed` op een eigen computer). Ook is er een maximum aantal bytes dat één bewerking met een sleutelpaar aankan, en daarom gebruikt echte software hybride versleuteling (bron: K. Moriarty e.a. (2016), PKCS #1: RSA Cryptography Specifications Version 2.2, RFC 8017 (sectie 7.1.1); OpenSSL Documentation, openssl-speed (docs.openssl.org/man3.0/man1/openssl-speed.html), https://www.rfc-editor.org/rfc/rfc8017, geraadpleegd 2026-12-08).
- Moderne TLS (TLS 1.3, RFC 8446, 2018) spreekt de sleutel af met een Diffie-Hellman-uitwisseling, niet met een kistje; dit deck blijft bij het beeld van E2.2 en vereenvoudigt de details bewust (bron: E. Rescorla (2018), The Transport Layer Security (TLS) Protocol Version 1.3, RFC 8446 (sectie 1.2), https://www.rfc-editor.org/rfc/rfc8446, geraadpleegd 2026-12-08).
- Kwantumcomputers: een voldoende grote kwantumcomputer kan de som met een valdeur die op priemgetallen rust in theorie kraken (algoritme van Shor, 1994). Er bestaan nieuwe standaarden die hiertegen bestand zijn (NIST, 2024). Dit staat niet in de les, maar is achtergrond voor als een leerling ernaar vraagt (bron: Peter W. Shor (1994), Algorithms for Quantum Computation: Discrete Logarithms and Factoring, IEEE FOCS 1994; NIST Post-Quantum Cryptography Standards (FIPS 203, 204 en 205, augustus 2024), https://doi.org/10.1109/SFCS.1994.365700, geraadpleegd 2026-12-08).
- De lijst in opdracht 3 heeft 40 verzonnen voornamen en kluisnummers van drie cijfers (alles verzonnen, geen echte kluizen). Ik heb met Python gecontroleerd dat halveren op die lijst hoogstens 6 stappen kost en dat 258 (Yara) en 393 (Wout) bij doorlopen 39 en 38 stappen kosten. De getallen 6 en 20 zijn ⌊log₂ n⌋ + 1 uit B1.3, voor n = 40 en n = 1 000 000.
- Deze les toont geen foutmelding.
