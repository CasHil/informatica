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

**Aansluiting.** N2.1 eindigde met de vraag "hoe krijgt de ander de sleutel?"; het hangslot uit E2.2 is het antwoord. Van N2.1 gebruikt deze les alleen "één sleutel voor versleutelen en ontsleutelen". De woorden zijn "gedeelde sleutel" en "sleutelpaar"; symmetrisch en asymmetrisch staan alleen tussen haakjes op het werkblad.

**Wat nieuw is.** E2.2 liet zien dát een open slot en een eigen sleutel het sleutelprobleem oplossen. Deze les laat zien waaróm: het aantal gedeelde sleutels groeit met het kwadraat, een slot kan bestaan dankzij een valdeur, en de vier vragen helpen kiezen. Het kistje van HTTPS (E2.2) komt terug op slide 12, nu met de reden.

**Niet in deze les.** Hoe een echt slot met getallen werkt (RSA, N2.6), sleutellengtes, Diffie-Hellman, certificaten en handtekeningen (N2.3). De valdeur is hier een lijst met namen en kluisnummers, die de klas doorzoekt met lineair en binair zoeken (B1.2, B1.3). Zeg op slide 10 eerlijk dat een echt slot geen boek is.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. **uitrekenen** hoeveel gedeelde sleutels n mensen nodig hebben (n × (n − 1) : 2) en dat vergelijken met n sleutelparen (toepassen). Je ziet het als de leerling beide aantallen opschrijft voor 20 en voor 660 mensen;
2. in eigen woorden **uitleggen** waarom een open slot openbaar kan zijn: de bewerking is heen makkelijk en terug heel moeilijk, behalve met het geheim (de valdeur), aan de hand van een lijst met namen en nummers (begrijpen). Je ziet het als de leerling dat in twee zinnen opschrijft;
3. in een situatie een keuze tussen een gedeelde sleutel, een sleutelpaar of beide (hybride) **verantwoorden** (evalueren). Je ziet het als de leerling bij een situatie de keuze, een reden met een getal of feit en de grens opschrijft.

Waarom dit ertoe doet: versleuteling is niet "aan of uit". Een goed advies zegt welke sleutels bij welke situatie passen en wat de keuze niet dekt; dat vraagt de eindopdracht (N2.5).

De doelen staan pas op slide 6. De klas telt eerst zelf hoe snel het aantal sleutels groeit.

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
| 0:31 | Begeleide inoefening | 15, 16 | Samen doen, zelf doen (controle 5) | Opdracht 1 |
| 0:36 | Zelfstandig werken | 17 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 18, 19 | Exit-ticket, vooruitblik | Vult briefje in |

Totaal: 3 + 7 + 1 + 4 + 8 + 5 + 3 + 5 + 10 + 4 = 50 minuten.

Het langste stuk uitleg achter elkaar is 3 minuten (slide 8, 10, 12 en 14), steeds gevolgd door een wisbordvraag of een opdracht.

> **Loopt de les uit?** Sla eerst slide 15 over: noem de twee vriendinnen in één zin bij slide 14. Kort daarna de zoekwedstrijd in tot één ronde en het zelfstandig werken tot opdracht 2 en 4a. Het ontdekken, controle 3 en het exit-ticket blijven altijd.

## Voorkennis activeren

**Slide 2, 3 minuten (controle 1).** Sam heeft een open slot en een eigen sleutel: welke zin klopt? Iedereen schrijft een letter en steekt op je teken tegelijk op.

- Goed: B, het slot geeft hij aan iedereen en de sleutel houdt hij. A denkt dat het slot geheim moet blijven, C haalt slot en sleutel door elkaar, D ziet niet dat Noor het slot moet kunnen gebruiken.
- Minder dan 80% goed: teken in één minuut het hangslot op het bord (slot naar Noor, kistje, sleutel bij Sam).
- Vraag met een naamstokje: "Hoeveel vergelijkingen heeft binair zoeken hoogstens bij 1000 getallen?" (tien, B1.3). Die heb je straks nodig bij de valdeur.

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Per tweetal een gedeelde sleutel groeit veel sneller dan het aantal mensen; een sleutelpaar per persoon groeit mee (zelf ontdekt) | Nog geen som |
| 1 | 7, 8 | Het aantal gedeelde sleutels is n × (n − 1) : 2 | De formule met letters en het kwadraat zijn voor vwo (opdracht 2d en 2e) |
| 2 | 9, 10, 11 | Een open slot kan bestaan omdat de bewerking heen makkelijk en terug heel moeilijk is, behalve met het geheim (de valdeur) | De echte som, priemgetallen en RSA (N2.6) |
| 3 | 12, 13 | Een sleutelpaar is traag, dus: eerst een sleutelpaar om een sleutel af te spreken, daarna een gedeelde sleutel (hybride) | Sleutellengtes, namen van algoritmen |

**Slide 3, 2 minuten.** Zet zes namen op het bord: Sam, Noor, Daan, Yara, Lotte en Bram. Elk tweetal heeft een eigen sleutel nodig; laat iedereen gokken hoeveel (vaak 6, 12 of 36). Tweetallen tekenen daarna zes punten met alle lijnen ertussen en tellen de lijnen.

**Slide 4, 4 minuten.** Laat in de animatie van slide 4 voor elke klik voorspellen. Klik 0 tot en met 3 tonen 3, 6, 10 en 15 sleutels, klik 4 geeft 45 bij tien mensen. Klik 5 toont dezelfde tien mensen met een sleutelpaar per persoon, klik 6 duizend mensen (499 500 tegen 1000).

**Slide 5, 1 minuut.** Laat een leerling in eigen woorden zeggen dat het aantal sleutelparen gewoon meegroeit. Helpt het niet, vraag dan: "Wat gebeurt er met het aantal lijnen als er één persoon bijkomt?"

Laat bij elke demo (slide 4, 9, 10 en 12) eerst voorspellen en daarna een leerling uitleggen wat er gebeurde. Koppel op slide 10 de lijst aan halveren en doorlopen uit B1.2 en B1.3, en op slide 12 hybride aan het kistje van HTTPS uit E2.2.

## Voordoen (hardop denken)

**Slide 10, 3 minuten (de valdeur).** Vraag eerst: "Hoeveel stappen hoogstens, bij 40 namen en bij een miljoen?" Zeg dan per klik:

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Naam naar nummer: de lijst staat op naam, dus ik halveer. Bij 40 namen hoogstens 6 stappen." |
| 2 | "Nummer naar naam: de lijst staat niet op nummer. Ik moet alles doorlopen, hoogstens 40." |
| 3 | "Bij een miljoen namen: 20 stappen tegenover een miljoen. Dat verschil groeit steeds sneller." |
| 4 | "Wie ook een tweede lijst heeft, op nummer gesorteerd, zoekt de andere kant ook in 20 stappen. Dat is de valdeur: een geheim waarmee je terug kunt." |
| 5 | "Eerlijk: een echt slot gebruikt geen boek maar een som. Welke som, laat N2.6 zien. Het idee blijft hetzelfde." |

Zegt iemand dat je die tweede lijst zelf kunt maken: bij 40 namen wel, bij een boek zo groot als een echt slot niet (opdracht 6e).

**Slide 14, 3 minuten (een buurtapp van vijftig buren).** Eén klik per vraag:

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Hoeveel mensen? Vijftig. Een gedeelde sleutel per tweetal is 50 keer 49, gedeeld door twee: 1225 sleutels. Dat spreekt niemand allemaal af." |
| 2 | "Kennen ze elkaar? Niet allemaal. Dan kun je geen sleutel in de pauze afspreken." |
| 3 | "Hoeveel gegevens? Korte berichten. Het sleutelpaar is traag, maar voor een kort bericht merk je dat niet." |
| 4 | "Keuze: een sleutelpaar per buur, dus 50 paren. De grens: hoe weet ik dat het open slot echt van die buur is? Dat lossen we volgende les op." |

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje; wacht minstens drie seconden. Ga pas verder bij ongeveer 80% goed, anders doe je eerst wat in de laatste kolom staat.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | Open slot en sleutel van Sam: welke zin klopt? | B (slot aan iedereen, sleutel blijft bij Sam) | voorkennis | Het hangslot op het bord tekenen |
| 2 | 8 | 100 mensen, een sleutel per tweetal: hoeveel? | C (4950) | 1 | De rij van zes mensen opnieuw tellen |
| 2b | 8 | Is een open slot met een eigen sleutel een gedeelde sleutel? (ja of nee) | Nee | 1 | Zeg: een gedeelde sleutel hebben twee mensen allebei; teken het hangslot op het bord |
| 2c | 8 | Zijn twee gedeelde sleutels samen een sleutelpaar? (ja of nee) | Nee | 1 | Zeg: een sleutelpaar hoort bij één persoon, als open slot en eigen sleutel |
| 3 | 11 | Waarom kan een slot openbaar zijn? | A (heen makkelijk, terug heel moeilijk, behalve met een geheim) | 2 | Slide 10, klik 3 en 4 naast elkaar |
| 3b | 11 | Een bewerking is heen én terug even lastig. Is dat een valdeur? (ja of nee) | Nee | 2 | Slide 10, klik 3: heen makkelijk, terug heel moeilijk, behalve met het geheim |
| 4 | 13 | Groot bestand naar een server die je niet kent | D (eerst een sleutelpaar, dan een gedeelde sleutel) | 3 | Slide 12, klik 1 en 2: de klas zegt het probleem van elke rij |
| 4b | 13 | Je stuurt alles met alleen een sleutelpaar. Is dat hybride? (ja of nee) | Nee | 3 | Slide 12, klik 1: hybride is eerst een sleutelpaar, dan een gedeelde sleutel |
| 5 | 16 | School met 660 mensen: keuze met reden en getal | sleutelparen (660 tegenover 217 470) | 1 en 3 | Een klas van 30 samen (435 gedeelde sleutels) |

Wat de foute antwoorden betekenen:

- Moment 2b, ja: de leerling verwart een gedeelde sleutel met een open slot. Moment 2c, ja: de leerling denkt dat een sleutelpaar twee gedeelde sleutels is.
- Moment 2: A (100) telt mensen in plaats van tweetallen, B (200) verwart een sleutelpaar met gedeelde sleutels, D (10 000) vergeet dat je niet met jezelf praat en dat elk tweetal twee keer telt.
- Moment 3b, ja: de leerling denkt dat moeilijk in beide richtingen veilig is.
- Moment 3: B denkt dat ingewikkeld veilig is, C vergeet dat de meeluisteraar het slot mag zien, D ziet een openbaar slot als zwakte.
- Moment 4b, ja: de leerling denkt dat een sleutelpaar alles moet doen.
- Moment 4: A let niet op de hoeveelheid gegevens, B vergeet dat je met een vreemde niets kunt afspreken, C vergeet de meeluisteraar uit E2.1.
- Moment 5: "gedeelde sleutel" zonder aantal is niet uitgerekend; bij "sleutelpaar" zonder reden vraag je "waarom niet gedeeld?".

**Slide 15 en 16, 5 minuten (opdracht 1).** Doe op slide 15 de twee vriendinnen samen: de klas zegt de vier vragen mee, jij schrijft. Antwoord: een gedeelde sleutel, met als grens dat die geheim moet blijven. Op slide 16 doet iedereen de school met 660 mensen op het wisbordje (controle 5) en daarna opdracht 1b en 1c.

## Zelfstandig werken

**Slide 17, 10 minuten.** Begin pas als controle 4 en 5 goed gingen; zo niet, doe eerst een klas van 30 samen en beperk het werk tot opdracht 2 en 4a. Geen computer in de les.

Op de slide staat:

- Wat: havo opdracht 2, 3b, 3c en 4a; vwo opdracht 2a, 2c, 2d, 2e, 3b, 3c en 4a. Lastig? Begin met 2a.
- Hoe: alleen. De eerste twee minuten loop je alleen rond.
- Hulp: eerst je buur, dan de docent.
- Klaar: opdracht 6.

| Opdracht | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- |
| 2a tot en met 2c | Sleutels tellen met een tabel en de som | in de les | 2a en 2c in de les | 3 (vwo 2) |
| 2d en 2e | Het kwadraat: 10 keer zoveel mensen, 100 keer zoveel sleutels | niet | in de les | 2 |
| 3b en 3c | De zoekwedstrijd nabespreken: stappen tellen, invullen | in de les | in de les | 3 (vwo 2) |
| 3d en 3e | Een miljoen namen; de woorden invullen | thuis | thuis | 2 |
| 4a | Kiezen en verantwoorden: situatie i en iii | in de les | in de les | 3 |
| 4b | Situatie ii en iv | thuis | thuis | 3 |
| 5 | Python: sleutels tellen met een functie | thuis | thuis | 15 |
| 6 | Python: de valdeur met een dictionary | extra | extra | 10 |

Wie controle 4 of 5 fout had, begint met jou aan opdracht 2a. Geef tijdens het rondlopen opmerkingen over de aanpak, geen cijfer: "Wat is je volgende stap?" bij opdracht 2 en 3, "Hoe controleer je dat?" bij opdracht 4.

**Huiswerk.** Opdracht 3d, 3e, 4b en 5, samen ongeveer 20 minuten; vwo noemt bij 4b ook getallen. Opdracht 6 is extra.

## Afsluiting (exit-ticket)

**Slide 18, 3 minuten.** Vier vragen op een briefje met naam, inleveren bij de deur:

1. Twintig mensen: hoeveel gedeelde sleutels, hoeveel sleutelparen? (doel 1; 190 en 20)
2. Waarom mag een open slot openbaar zijn? (doel 2; heen makkelijk, terug heel moeilijk, behalve met het geheim)
3. Je stuurt een groot bestand naar een webwinkel die je niet kent. Welke keuze, en waarom? (doel 3; hybride)
4. Wat snap je nog niet helemaal?

Tel na de les per vraag hoeveel procent goed is. Onder 80% bij vraag 3: begin de volgende les met één minuut de vier vragen op een nieuwe situatie. Onder 80% bij vraag 1 of 2: stel die vraag begin volgende les nog eens aan een willekeurige leerling.

**Slide 19, 1 minuut.** Een sleutelpaar lost het aantal sleutels op, maar Noor krijgt een open slot "van Sam". Hoe weet ze dat het echt van Sam is? Daarmee begint N2.3.

## Differentiatie havo/vwo

- **Havo:** sleutels tellen met een tabel en de som met getallen (opdracht 2a tot en met 2c), de valdeur (opdracht 3) en kiezen met de vier vragen (opdracht 4). Geen formule met letters.
- **Vwo:** daarnaast het kwadraat (opdracht 2d en 2e), getallen bij elke keuze (opdracht 4) en Python voor het schalen (opdracht 5f). RSA volgt in N2.6.
- **Sneller klaar:** opdracht 6, de valdeur in Python.
- **Meer steun nodig:** opdracht 2a samen met jou, met de tekening van zes punten, en de vier vragen bij elke keuze.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Gedeelde sleutel | gedeelde sleutel | Eén sleutel die twee mensen allebei hebben | De sleutel van twee neven voor hun gedeelde bestand | Een open slot met een eigen sleutel |
| Sleutelpaar | sleutelpaar | Een open slot en een eigen sleutel die bij één persoon horen | Sam met zijn slot in een openbaar boek | Twee gedeelde sleutels |
| Valdeur | valdeur | Een bewerking die heen makkelijk is en terug heel moeilijk, behalve met het geheim | Naam naar nummer opzoeken, terug met de tweede lijst | Een bewerking die beide kanten even lastig is |
| Hybride | hybride | Eerst een sleutelpaar om een sleutel af te spreken, daarna die gedeelde sleutel | Een groot bestand naar een server die je niet kent | Alles met alleen een sleutelpaar |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een sleutelpaar is twee gedeelde sleutels | Moment 2, antwoord B | Bij slide 4 klik 5 zeggen: een paar hoort bij één persoon | Slide 4, klik 5: een paar hoort bij één persoon, het slot is openbaar | Hypothese |
| Het open slot moet geheim blijven | Moment 1, antwoord A | Bij slide 2 laten zeggen wie het slot mag zien | Slide 10: de lijst op naam mag iedereen zien; terugzoeken blijft veel werk | Hypothese |
| Ingewikkeld is veilig | Moment 3, antwoord B | Bij slide 10 het aantal stappen noemen, niet "ingewikkeld" | Veilig is: het aantal stappen dat de aanvaller nodig heeft (slide 10, klik 3) | Hypothese |
| Een sleutelpaar is altijd beter | "Dan gebruik je altijd twee sleutels" | Slide 12 vóór de keuzes: eerst de snelheid | Een sleutelpaar is traag; bij twee mensen die elkaar kennen volstaat één sleutel (slide 15) | Hypothese |
| Een sleutelpaar maakt alles veilig | "Dan is het klaar" | Bij elke keuze de grens hardop zeggen (slide 14) | Hoe weet je dat het slot van die persoon is? (N2.3) | Hypothese |
| Het aantal gedeelde sleutels is n × n | Moment 2, antwoord D | Slide 7: eerst zes mensen tellen | Niet met jezelf, en elk tweetal telt één keer | Hypothese |

## Materiaal

- De [dia's](slides.md). De animatie op slide 4 dient doel 1, die op slide 10 doel 2 en die op slide 12 doel 3; je kunt ze terugklikken.
- Het [werkblad](werkblad.md) met de kluislijst voor de zoekwedstrijd, één per leerling.
- Wisbordjes, stiften, briefjes voor het exit-ticket en een rekenmachine.
- Python voor opdracht 5 en 6 (thuis); in de les is geen computer nodig.
- Alle getallen zijn nagerekend met Python 3. De namen en kluisnummers bestaan niet echt. Halveren op de lijst kost hoogstens 6 stappen; Yara en Wout kosten bij doorlopen 39 en 38 stappen. De getallen 6 en 20 zijn ⌊log₂ n⌋ + 1 (B1.3) voor n = 40 en n = 1 000 000.
- Slide 12 rekent met een sleutelpaar dat 100 keer zoveel kost per stukje; dat is een rekenvoorbeeld. In de praktijk is een sleutelpaar duizenden keren trager dan een gedeelde sleutel zoals AES (meet het met `openssl speed`), en één bewerking kan maar een beperkt aantal bytes aan. Daarom werkt echte software hybride (bron: RFC 8017, sectie 7.1.1, https://www.rfc-editor.org/rfc/rfc8017; OpenSSL, openssl-speed, docs.openssl.org/man3.0/man1/openssl-speed.html; geraadpleegd 2026-12-08).
- TLS 1.3 spreekt de sleutel af met Diffie-Hellman, niet met een kistje; de dia's houden hier het beeld van E2.2 aan (bron: RFC 8446, sectie 1.2, https://www.rfc-editor.org/rfc/rfc8446, geraadpleegd 2026-12-08).
- Achtergrond als een leerling naar kwantumcomputers vraagt: het algoritme van Shor (1994) kan zo'n slot in theorie kraken, en sinds 2024 zijn er nieuwe NIST-standaarden die daartegen bestand zijn (FIPS 203, 204 en 205; Shor, IEEE FOCS 1994, https://doi.org/10.1109/SFCS.1994.365700; geraadpleegd 2026-12-08).
