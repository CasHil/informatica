# Lesplan B2.6: De hashtabel, direct op de goede plek

| | |
| --- | --- |
| **Code** | B2.6 |
| **Domein** | B Grondslagen, subdomein B2 Datastructuren |
| **Eindtermen** | B2 (abstracte datastructuren vergelijken op elegantie en efficiëntie: hoe een dictionary een sleutel in één stap vindt, en wanneer dat niet zo is) |
| **Niveau** | alleen vwo (in curriculum.md niveau v); havo slaat de les over en neemt de 1 uit de kostentabel van B2.5 aan |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | B2.5 De juiste datastructuur kiezen |
| **Volgende les** | B3.1 Toestanden en overgangen |
| **Voorkennis** | een dictionary schrijven en opzoeken op sleutel (D1.16); een lijst met `append`, `len` en `for` (D1.13, D1.14); functies met parameters en `return` (D1.10, D1.11); de rest bij delen met `%` (D1.4); de kostentabel van B2.5 bij n = 10 000, waarin zoeken op naam in een dictionary 1 stap kost en in een lijst of keten 10 000; lineair zoeken (B1.2). Opdracht 6: verdubbelen bij `append` (B2.1, vwo-opdracht 6) en `import` (D1.21) |

**Aansluiting op B2.1 tot en met B2.5.**

- **B2.5** heeft de kostentabel bij n = 10 000 met vier bewerkingen (zoeken op naam, opvragen op index, toevoegen, voorin invoegen) voor de lijst, de keten en de dictionary. Zoeken op naam kost daar 10 000, 10 000 en 1. B2.5 zegt erbij dat de 1 het gewone geval is en belooft op slide 18 dat deze les verklaart hoe het kan. Slide 2 haalt de tabel op; slide 12 zegt wanneer de 1 niet klopt.
- **B2.1** liet vwo in opdracht 6 uitrekenen dat `append` gemiddeld een vast aantal stappen kost als de rij bij het groeien steeds twee keer zo groot wordt. Opdracht 6c van deze les gebruikt hetzelfde idee voor de hashtabel.
- **B2.3**: de zoekboom zoekt in ongeveer log₂ n stappen en houdt de sleutels op volgorde. De hashtabel is sneller maar kent geen volgorde; dat verschil stond in B2.5, opdracht 5c, en komt terug op slide 17.
- **B1.2** en **B1.7**: zoeken in een emmer is lineair zoeken; "gemiddeld halverwege" kennen ze van daar.
- `ord(letter)` is nieuw: ik geef het als gegeven regel, de leerlingen gebruiken alleen het getal dat eruit komt, en op het werkblad staat de tabel met alle lettercodes. De betekenis (het nummer van een teken in de standaardcode) hoort bij C4.4; deze les belooft daar niets over.

**Wat deze les niet doet.** Geen echte hashfuncties van Python, geen bewijs over gemiddelde kosten, geen open adressering. Python lost botsingen anders op dan deze les (hij zoekt in dezelfde tabel een andere plek in plaats van een lijstje per emmer) en hij gebruikt voor tekst een hashwaarde die per programmastart verschilt. Het idee (hashfunctie, botsing en een tabel die meegroeit) is hetzelfde. Dat zeg ik tegen de klas bij slide 12. Ik laat daarom `hash("Sam")` in Python niet zien: de uitkomst verschilt per keer en dat leidt af.

Woorden in deze les: **hashfunctie** (de regel van naam naar nummer), **emmer** (een vakje dat meer dan één sleutel kan bevatten), **botsing** (twee sleutels in dezelfde emmer), **hashtabel** (de rij emmers). De sleutels in de les zijn namen; de waarde laat ik in de slides weg, alleen de sleutel verhuist.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. met de hashfunctie van de les (som van de lettercodes, rest bij delen door het aantal emmers) de emmer van een sleutel **uitrekenen** (toepassen). Je laat het zien door de emmer van een naam te berekenen en de naam in een tabel te zetten of op te zoeken;
2. **uitleggen** wat een botsing is en hoe een emmer die oplost (begrijpen). Je laat het zien door het in twee zinnen op te schrijven en het aantal vergelijkingen van een zoektocht te noemen, ook als de emmer leeg is;
3. **verklaren** waarom zoeken in een dictionary gemiddeld 1 stap kost en wanneer dat niet zo is (begrijpen). Je laat het zien door te zeggen welke twee dingen het zoeken traag maken: een slechte hashfunctie en een tabel met te weinig emmers.

Waarom dit ertoe doet: de dictionary is een van de meest gebruikte datastructuren in Python, en bijna elke programmeertaal heeft er een. Wie begrijpt hoe zoeken in één stap kan, weet ook wanneer het niet in één stap kan en waarom een lijst geen sleutel mag zijn. Het is ook de laatste structuur van B2 die we vergelijken: snel zoeken, maar zonder volgorde.

De doelen komen op slide 6, na de ontdekking. Dat is een bewuste keuze: de klas verzint eerst zelf een regel en ziet dat sommige regels beter spreiden dan andere. Daarna geef ik dat een naam. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag uit B2.5, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken: het spel | 3, 4 | Geeft de opdracht, laat daarna drie regels zien | Verzint in tweetallen een regel, telt de drukste vakjes |
| 0:11 | Naam geven | 5 | Zegt het in één zin: hashfunctie, emmer, botsing | Luistert |
| 0:12 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:13 | Uitleg stap 1, voordoen en controle 1 | 7, 8 | Rekent de emmer van "Sem" uit, één klik per letter | Zegt de codes voor, wisbordje |
| 0:18 | Uitleg stap 2 en controle 2 | 9, 10, 11 | Vult en doorzoekt de tabel | Voorspelt de emmer, wisbordje |
| 0:26 | Uitleg stap 3 en controle 3 | 12, 13 | Laat zien hoe voller emmers trager zijn | Voorspelt, wisbordje |
| 0:29 | Begeleide inoefening en controle 4 | 14 | Bo, Ravi, Kai samen, daarna Mila, Fenna, Lars alleen | Werkblad opdracht 1 |
| 0:35 | Zelfstandig werken | 15 | Loopt rond | Werkblad, basis of verdieping |
| 0:45 | Afsluiting | 16, 17 | Exit-ticket, terugblik op B2 | Vult briefje in |

Optelling: 3 + 8 + 1 + 1 + 5 + 8 + 3 + 6 + 10 + 5 = 50 minuten.

Het langste stuk uitleg achter elkaar is het vullen en doorzoeken van de tabel op slide 9 en 10: 7 minuten, waarin de klas bij elke naam de emmer voorspelt.

Loopt de les uit: sla de tweede rij van slide 12 over (de eerste en de derde dragen het idee) en kort de begeleide inoefening in tot twee namen (Bo en Lars, de rest klaar op het bord); kort het zelfstandig werken in tot zeven minuten, met alleen opdracht 2. Controle 2, controle 4 en het exit-ticket sla ik nooit over: daar zit het uitrekenen en zoeken in een tabel.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit B2.5: welke bewerking kost bij een dictionary 1 stap en bij een lijst 10 000? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk het bordje omhoog.

- Goed antwoord: C (zoeken op naam).
- Wie A kiest, kijkt naar de lijst, niet naar het verschil: opvragen op index is bij een lijst ook 1 stap, en bij een dictionary kan het niet.
- Wie B kiest, verwart de dictionary met de keten: voorin invoegen kost bij de keten 2 stappen en bij de lijst 10 001; een dictionary kan het niet.
- Wie D kiest, ziet niet dat toevoegen overal maar 1 of 2 stappen kost.
- Vervolgvraag, mondeling: "Hoe kan een dictionary een naam vinden zonder alle namen langs te lopen?" Dat is het raadsel van vandaag. In B2.5 hebben we dat aangenomen.
- Ophaalvraag uit een eerdere unit (B1.2), mondeling: "Je zoekt een naam in een lijst van tien namen met lineair zoeken. Hoeveel vergelijkingen kost dat in het ergste geval, en gemiddeld?" Tien, en gemiddeld ongeveer vijf (5,5). Ik kies de leerling met een naamstokje, wacht minstens drie seconden en laat een tweede leerling het antwoord herhalen. Dat getal gebruik ik op slide 4.
- Traceervraag op een wisbordje, over `%` en een lus (D1.4, D1.14): `totaal = 0`, `for getal in [3, 4]:`, `totaal = totaal + getal`, `print(totaal % 5)`. Antwoord: 2 (3 + 4 = 7, de rest bij delen door 5 is 2). Wie 7 schrijft, vergeet de rest bij delen; wie 1 of 3 schrijft, loopt de lus niet na. Zo'n leerling is nog niet klaar voor de code van slide 7: ik doe die dan eerst met de som van twee getallen.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | Een regel die van een naam een nummer maakt, en sommige regels spreiden beter (zelf ontdekt) | Nog geen namen voor dingen, geen Python |
| 1 | 7 | De hashfunctie van de les: som van de lettercodes, rest bij delen door het aantal emmers | Geen botsingen, geen tabel |
| 2 | 9, 10 | Een emmer kan meer dan één sleutel bevatten; zoeken is rekenen en dan één emmer bekijken | Geen groeien van de tabel |
| 3 | 12 | Zoeken is snel zolang de emmers kort zijn: een slechte functie of een volle tabel maakt het traag | Geen bewijs, geen open adressering |

**Verbinding:** op slide 7 koppel ik elke regel van de code aan een stap van de regel "som van de lettercodes" uit het spel (van weergave naar weergave), en op slide 12 koppel ik de 1 uit de kostentabel van B2.5 aan het aantal namen per emmer.

**Ontdekken: het spel (slide 3 en 4, 8 minuten).**

1. Slide 3: tien namen en tien vakjes, 0 tot en met 9. Opdracht: verzin een regel die van elke naam een vakje maakt, zodat je een naam kunt terugvinden zonder te zoeken. Dezelfde naam moet altijd in hetzelfde vakje komen. Doel: zo min mogelijk namen in het drukste vakje.
2. In tweetallen, vier minuten, op papier. Ik loop rond en luister naar de regels: aantal letters, eerste letter, letters optellen.
3. Een paar tweetallen noemen hun regel en hun drukste vakje. Ik schrijf de getallen op het bord.
4. Slide 4: de drie regels, één per klik. Vóór elke klik voorspelt de klas het drukste vakje. Ik zeg waarop de klas let: hoeveel namen in het drukste vakje zitten. De uitkomsten: aantal letters 5 (vakje 4), eerste letter 3 (vakje 9), som van de lettercodes 2. Het gemiddelde aantal vergelijkingen is 2,4, 1,4 en 1,2.
5. Een leerling zegt in eigen woorden wat er gebeurt: "als de regel de namen goed spreidt, hoef je maar in één vakje te kijken." Slide 5 geeft er de namen aan.

Ik zeg tot slide 5 niets over een hashfunctie, emmers of botsingen. Vragen die helpen: "Wat gebeurt er met Sam en Sem?" (Bij de derde regel gaan ze uiteen.) "Wat kost zoeken in een lijst van tien namen?" (Gemiddeld 5,5.)

## Voordoen (hardop denken)

**Slide 7, 4 minuten, plus controle 1.** De hashfunctie voor "Sem", 10 emmers. Eén klik per stap. Ik loop de code regel voor regel na en zeg bij elke klik de waarden van `letter` en `totaal` hardop. Haakt een leerling af, dan klik ik terug naar de laatste klik die hij nog volgde en vraag ik: "Wat is het totaal nu?" Ik zeg elke ronde dezelfde drie zinnen:

1. "Welke letter is aan de beurt?"
2. "Wat is de code?"
3. "Wat is het totaal nu?"

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "De sleutel is Sem. Dat is wat ik wil terugvinden." |
| 2 | "Ik begin met totaal 0." |
| 3 | "Eerste letter: S." |
| 4 | "ord geeft de code van de letter. S is 83. Totaal wordt 83." |
| 5 | "Tweede letter: e." |
| 6 | "e is 101. 83 plus 101 is 184." |
| 7 | "Derde letter: m." |
| 8 | "m is 109. 184 plus 109 is 293." |
| 9 | "Ik deel 293 door 10 en neem de rest: 3. Sem gaat naar emmer 3. Dezelfde naam geeft altijd 293, dus altijd emmer 3. En de rest bij delen door 10 is altijd een getal van 0 tot en met 9, dus altijd een emmer die bestaat." |

Ik zeg erbij dat Sam 289 geeft, dus emmer 9, en Sem 293, dus emmer 3: bijna dezelfde naam, een heel andere emmer.

**Slide 9, 4 minuten.** Vijf namen staan er al in (Jesse 6, Iris 7, Sam 9, Eva 4, Finn 5). Eén klik per nieuwe naam. Wat ik zeg:

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Lieke: 76 plus 105 plus 101 plus 107 plus 101 is 490. Rest bij delen door 10 is 0. Emmer 0 is leeg, Lieke gaat erin." |
| 2 | "Sem: 293, emmer 3. Leeg, erin." |
| 3 | "Roos: 419, emmer 9. Daar zit Sam al. Wat nu? Een emmer is een lijstje: Roos komt erachter. Dit is een botsing, en niemand gaat verloren." |
| 4 | "Luuk: 417, emmer 7. Daar zit Iris. Weer een botsing: Luuk komt achter Iris." |
| 5 | "Daan: 372, emmer 2. Leeg, erin." |

**Slide 10, 3 minuten.** Zoeken gaat zoals invoegen: reken de emmer uit en kijk alleen daar. Klik 1: Luuk, emmer 7, twee vergelijkingen. Klik 2: Nina, emmer 0, Lieke is Nina niet: één vergelijking, niet gevonden. Klik 3: Jip, emmer 1 is leeg: nul vergelijkingen. Ik benoem: we hebben nooit de andere emmers bekeken.

**Slide 12, 2 minuten.** Vóór elke klik voorspelt de klas de laatste kolom; ik zeg waarop ze let (het aantal namen per emmer) en een leerling verklaart waarom rij 3 het snelst is. De tabel met drie rijen (altijd 0: 1000 namen in één emmer, gemiddeld ongeveer 500 vergelijkingen; goede functie met 10 emmers: ongeveer 100 per emmer, ongeveer 50 vergelijkingen; goede functie met 1000 emmers: gemiddeld 1 per emmer, tussen 1 en 2 vergelijkingen). In een emmer met k namen zoek je gemiddeld halverwege, (k + 1) gedeeld door 2. Bij de derde rij zeg ik eerlijk dat ook een goede functie niet precies één naam per emmer geeft: sommige emmers blijven leeg, in andere zitten er twee of drie. Onze tien namen in tien emmers kwamen op 1,2. Het blijft een klein, vast getal, hoe groot de tabel ook is, en dat is wat B2.5 "1 stap" noemde. Ik zeg er twee dingen bij. Eén: daarom laat Python de tabel van een dictionary groeien zodra hij ongeveer twee derde vol is, en dan krijgt elke sleutel een nieuwe plek (opdracht 6). Twee: Python lost botsingen net anders op dan ons lijstje per emmer, en gebruikt een andere hashfunctie. De 1 uit B2.5 is dus het gewone geval bij een goede functie en een niet te volle tabel; in het ergste geval, alle sleutels in één emmer, kost zoeken n.

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en geef ik de beurt willekeurig, met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort, en pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Welke emmer krijgt Eva (E = 69, v = 118, a = 97) bij 10 emmers? Opties 3, 4, 28, 284 | B (4) | 1 | Sem nog een keer, zonder animatie; de klas zegt de som voor |
| 2 | 11 | Je zoekt Roos: hoeveel namen vergelijk je? | A (2) | 2 | Roos samen op het bord, alleen emmer 9 bekijken |
| 3 | 13 | Wat maakt zoeken in een dictionary traag? | D (veel sleutels in dezelfde emmer) | 3 | Terug naar slide 12, rij 1 en rij 3 |
| 4 | 14 | Lars in 7 emmers: welke emmer en hoeveel vergelijkingen? | emmer 3 en 2 vergelijkingen | 1 en 2 | Lars samen op het bord |

Wat de foute antwoorden betekenen:

- Moment 1, D (284): de leerling vergeet de rest bij delen; het totaal is geen emmer. A (3): telt de letters, de eerste regel uit de ontdekking. C (28): deelt door 10 en neemt de uitkomst in plaats van de rest.
- Moment 2, B (1): ziet de botsing niet. C (10): loopt alle namen langs. D (9): verwart het emmernummer met het aantal vergelijkingen.
- Moment 3, A: denkt dat een lange sleutel traag zoeken geeft; dat kost wat rekentijd, geen vergelijkingen. B: lege emmers kosten niets. C: Sam en Sem liepen juist uiteen.
- Moment 4: 1 vergelijking betekent: de leerling ziet Ravi niet staan (Lars is achter Ravi gezet). Een andere emmer: reken- of codefout bij 76 + 97 + 114 + 115 = 402.

**Begeleide inoefening (slide 14, 6 minuten), werkblad opdracht 1.** Zeven emmers (0 tot en met 6) en zes namen: Bo, Ravi, Kai, Mila, Fenna, Lars. De tabel met lettercodes staat op het werkblad.

- Ik doe: Bo. "Codes opzoeken: 66 en 111. Samen 177. 177 gedeeld door 7 is 25, rest 2. Emmer 2."
- Wij doen: Ravi (82, 97, 118, 105: 402, rest 3) en Kai (75, 97, 105: 277, rest 4). De klas zegt de codes voor, ik schrijf.
- Jij doet: Mila (387, rest 2: botsing met Bo), Fenna (488, rest 5), Lars (402, rest 3: botsing met Ravi). Op het wisbordje: de emmer van Lars en het aantal vergelijkingen voor Lars (3 en 2). Dat is controle 4.

Ravi en Lars hebben dezelfde som door toeval. Dat is een mooi voorbeeld van een botsing.

## Zelfstandig werken

**Slide 15, 10 minuten.** Begin pas als controle 2, 3 en 4 goed gingen. Gingen ze niet goed, doe dan opdracht 1 nog één keer klassikaal en kort het zelfstandig werken in tot zeven minuten.

De instructie telt mee in de tien minuten en staat ook op de slide:

- Wat: basis opdracht 2 en 3; verdieping opdracht 2, 3c, 3d en 5.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: tien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat huiswerk heet, doe je thuis.
- Klaar: opdracht 7.

Alles in de les gebeurt op papier; opdracht 4 en 6d hebben een computer nodig en zijn huiswerk. Op het werkblad staat de tabel met lettercodes.

| Opdracht | Soort | Inhoud | Basis | Verdieping | Minuten |
| --- | --- | --- | --- | --- | --- |
| 2 | vastzetting | Zes namen in een tabel met 7 emmers; van drie namen is de som al gegeven | in de les | in de les | 5 basis, 4 verdieping |
| 3a, 3b | vastzetting | Altijd 0 tegenover een goede functie | in de les | huiswerk | 3 |
| 3c, 3d | verdieping | Waarom botsingen onvermijdelijk zijn, en wanneer de 1 niet klopt | in de les | in de les | 2 |
| 4 | synthese | Python: hashtabel zelf bouwen en aanpassen | huiswerk (4a, 4b) | huiswerk (4a tot en met 4c) | 15 basis, 20 verdieping |
| 5 | verdieping | Waarom een lijst geen sleutel mag zijn (`unhashable`) | niet | in de les | 4 |
| 6a, 6b, 6c | verdieping | De tabel groeit: rekenen en uitleggen | huiswerk | huiswerk | 6 |
| 6d | verdieping | De echte dictionary zien groeien met `sys.getsizeof` | extra | huiswerk | 5 |
| 7 | synthese | Extra: twee namen in dezelfde emmer zoeken | extra | extra | 6 |

Minuten in de les: basis 5 + 3 + 2 = 10; verdieping 4 + 2 + 4 = 10. Een rekenmachine mag bij het optellen en bij de rest. Huiswerk: basis ongeveer 21 minuten (4a, 4b, 6a tot en met 6c), verdieping ongeveer 34 minuten (3a, 3b, 4, 6). Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wie bij controle 2, 3 of 4 onder de balk zat, werkt de eerste minuten met mij aan de makkelijkste opdracht (2) en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 vraag ik "Hoe controleer je dat?" (reken de som nog eens na) en bij opdracht 3 "Wat is je volgende stap?".

## Afsluiting (exit-ticket)

**Slide 16, 4 minuten.** Vier korte vragen op een briefje, naam erop, inleveren bij de deur. De lettercodes van Lot staan op het scherm.

1. Lot (L = 76, o = 111, t = 116): welke emmer bij 7 emmers? (doel 1, toepassen). Antwoord: 76 + 111 + 116 = 303, 303 % 7 = 2 (7 × 43 = 301), emmer 2. Een nieuwe naam, niet Eva van controle 1: daar kwam bij 10 emmers ook 4 uit, dus dat zou niets meten.
2. Wat is een botsing, en wat doet de tabel ermee? (doel 2, begrijpen). Antwoord: twee sleutels met dezelfde emmer; ze staan allebei in die emmer en bij zoeken vergelijk je ze één voor één.
3. Waarom zoekt een dictionary meestal in 1 stap, en wanneer niet? (doel 3, begrijpen). Antwoord: de hashfunctie wijst direct de emmer aan, en daarin staan maar een paar sleutels; het is traag als bijna alle sleutels in één emmer zitten.
4. Wat snap je nog niet helemaal?

Na de les sorteer ik de briefjes op vraag 3 en noteer ik per antwoord het percentage. Vraag 1: goed (emmer 2) … %, 43 … %, anders … %. Vraag 2: goed … %, fout … %. Vraag 3: "wanneer niet" genoemd … %, alleen "de hashfunctie" … %. Wie alleen "de hashfunctie" schrijft zonder "wanneer niet", krijgt opdracht 3d terug als huiswerk. Is minder dan 80% goed bij vraag 3, dan begin ik B3.1 met één wisbordvraag: "Wanneer kost zoeken in een dictionary meer dan 1 stap?"

**Slide 17** is de terugblik op B2: lijst, keten, stapel, wachtrij, boom, graaf en de hashtabel, elk met eigen kosten. De hashtabel zoekt het snelst, maar kent geen volgorde; de zoekboom zoekt iets trager en houdt alles gesorteerd. Er is geen belofte aan een volgende les. De volgende les is B3.1 (toestanden en overgangen), voor havo en vwo gelijk.

## Differentiatie havo/vwo

- **Havo:** de les is vwo-stof. Havo laat de 1 uit de kostentabel van B2.5 als gegeven staan en slaat B2.6 over.
- **Basis (vwo):** een hashfunctie uitrekenen, botsingen oplossen met emmers, zoeken tellen (vastzetting), begrijpen waarom het snel of traag is (opdracht 2 en 3, Python in opdracht 4).
- **Verdieping (vwo):** opdracht 5 (waarom een lijst geen sleutel kan zijn: `TypeError: unhashable type: 'list'`), opdracht 6 (groeien van de tabel, waarom alle sleutels verhuizen, en in 6d de echte dictionary zien groeien) en het uitbreiden van de Python-code in opdracht 4c.
- **Sneller klaar (beide):** opdracht 7.
- **Meer steun nodig:** opdracht 1 nog een keer met de eerste twee namen ingevuld; bij opdracht 2 eerst alleen de emmernummers uitrekenen.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| De regel van naam naar nummer | hashfunctie | De regel die van een sleutel het nummer van een emmer maakt | Som van de lettercodes, rest bij delen door 10 | Zoeken door alle namen langs te lopen |
| Een vakje voor sleutels | emmer | Een plek in de tabel die meer dan één sleutel kan bevatten | Emmer 9 met Sam en Roos | Een vakje dat maar één naam toelaat |
| Twee sleutels in dezelfde emmer | botsing | Twee verschillende sleutels waarvan de hashfunctie dezelfde emmer geeft | Roos komt achter Sam in emmer 9 | Twee keer dezelfde naam opzoeken |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een dictionary vindt altijd in 1 stap | Zegt "altijd 1" bij opdracht 3d of bij moment 3 | Bij slide 12 de klas de laatste kolom laten voorspellen | Slide 12, rij 1: alles in één emmer | Hypothese |
| Twee namen in één emmer is een fout | Verwijdert de eerste naam bij een botsing | Bij slide 9 vragen: "Wat doet Roos?" voor ik klik | Slide 9, klik 3: Roos komt achter Sam, niemand verdwijnt | Hypothese |
| De hashwaarde is het aantal vergelijkingen | Antwoord D bij moment 2 | Bij slide 10 emmernummer en aantal vergelijkingen apart noemen | Slide 10: emmer 7 is een plek, de vergelijkingen zijn het aantal namen dat je bekijkt | Hypothese |
| Namen die op elkaar lijken komen in dezelfde emmer | Zegt dit bij moment 3 (antwoord C) | Bij slide 7 Sam en Sem naast elkaar uitrekenen | Slide 7: Sam en Sem komen in emmer 9 en 3 | Hypothese |
| De hashfunctie van Python is de som van de lettercodes | Neemt het over buiten de les | Bij slide 12 zeggen dat Python een andere functie gebruikt | Slide 12: Python gebruikt een andere functie en lost botsingen anders op | Hypothese |
| Een goede hashfunctie geeft nooit botsingen | Schrijft bij 3c "neem een betere functie" | Bij slide 12 zeggen dat ook een goede functie botst | Opdracht 3c en 7: meer mogelijke namen dan emmers; bij tien emmers botst het meestal al na vier of vijf namen | Hypothese |
| Elke sleutel mag, ook een lijst | Probeert `{["a"]: 1}` | Opdracht 5 vooraf noemen als vraag | Opdracht 5: veranderen verplaatst de sleutel naar een andere emmer | Hypothese |

## Materiaal

- Unplugged-alternatief: [Zeeslag](https://www.informaticaunplugged.nl/de-werkvormen/zeeslag/) van Informatica Unplugged (TU Delft en Radboud Universiteit, CC BY-NC-SA 4.0, ongeveer 20 minuten). Gebruik: ronde 3 (hashing) als ontdekopening, dient doel 1. Haal de PowerPoint en het werkblad van de site; ze staan bewust niet in deze map.
- Deck: `slides.md` in deze map (`npm run les -- B2.6` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, met de tabel met lettercodes, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket, naamstokjes voor de beurten.
- De demo RegelDemo (slide 3 en 4) dient de ontdekking voor doel 1; de animatie Hashtabel (slide 9 tot en met 11) dient doel 2.
- Computers met Python voor opdracht 4, 6d en 7, als huiswerk.
- Slide 4, 7, 9, 10 en 12 hangen aan het kliknummer: ze tonen bij teruggaan of overslaan van klikken hetzelfde beeld. Bedien ze in het venster dat de klas ziet.
- Rekenmachines (de gewone van wiskunde) voor het optellen van de lettercodes en de rest bij delen door 7.
- Foutmelding in opdracht 5: `TypeError: unhashable type: 'list'` (nagelopen met Python 3.11, 3.12 en 3.13). De laatste regel is in alle versies van Python 3 gelijk; vanaf Python 3.11 staat er in de melding ook een regel met `^` onder het stuk code waar het misging, in oudere versies ontbreekt die regel. Vanaf Python 3.14 is de laatste regel langer: `TypeError: cannot use 'list' as a dict key (unhashable type: 'list')`; dat is niet nagelopen, er was bij het nakijken geen 3.14 beschikbaar. Het werkblad noemt daarom alleen het stuk `unhashable type: 'list'`, dat in elke versie staat.
- De som van de lettercodes is geen hashfunctie die Python gebruikt; hij is gekozen omdat leerlingen hem met de hand kunnen uitrekenen. Python heeft een eigen functie en lost botsingen anders op. De uitspraak "een dictionary groeit als hij ongeveer twee derde vol is" is nagelopen met `sys.getsizeof` in CPython 3.11, 3.12 en 3.13 (het programma van opdracht 6d): de dictionary wordt groter bij de 1e sleutel (de lege dictionary krijgt zijn eerste tabel) en daarna bij de 6e, 11e, 22e, 43e en 86e sleutel. Dat past bij een tabel van 8, 16, 32, 64 en 128 plekken die groeit zodra er meer dan twee derde gevuld zou raken (5 van 8, 10 van 16, 21 van 32, 42 van 64, 85 van 128). Andere Python-implementaties en toekomstige versies kunnen andere getallen geven.
