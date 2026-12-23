# Lesplan R2.2: Eenvoudige regels, ingewikkeld gedrag

Drie regels, een rooster en vijf levende hokjes. Meer is het niet. De klas tekent de volgende stap, en nog een, en ineens is de figuur een vakje opgeschoven. Hij beweegt, terwijl er in de regels niets over bewegen staat. De leerlingen voeren een generatie met de hand uit, spelen met een programma dat hetzelfde doet en verwonderen zich over wat er uit zulke simpele regels kan komen.

| | |
| --- | --- |
| **Code** | R2.2 |
| **Domein** | R Computational science, subdomein R2 Simuleren |
| **Eindtermen** | R2 (modellen en simulaties bouwen en gebruiken om verschijnselen te onderzoeken: een model zonder toeval met ingewikkeld gedrag), R1 (aspecten modelleren in computationele termen: toestanden en regels per cel), D1 (programmacomponenten ontwikkelen: een lijst van lijsten, geneste lussen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | R2.1 Een epidemie simuleren |
| **Volgende les** | R2.3 Klopt het model? Vergelijken met metingen |
| **Voorkennis** | een model als toestanden plus regels, en alle toestanden tegelijk veranderen door te lezen uit het oude en te schrijven in een nieuw exemplaar (R2.1); twee haken achter elkaar lezen (D1.17, bij een lijst van dictionaries); `for` met `range` (D1.8); functies met `return` (D1.10, D1.11) |

**Nieuw.** Een lijst van lijsten (`rooster[r][k]`, eerst de rij, dan de kolom) en een lus in een lus zijn nog niet behandeld. Slide 13 en 14 leggen ze uit; leerlingen lezen ze alleen. Ook nieuw: het woord *emergent*. `volgende()` is de `dag()` van R2.1: lees uit het oude rooster, schrijf in een nieuw.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. één generatie met de hand **uitvoeren** met de drie regels (toepassen). Je laat het zien door de levende buren van een cel te tellen en de nieuwe toestand op te schrijven.
2. `rooster[r][k]` **lezen** als rij `r`, kolom `k` (begrijpen). Je laat het zien door de waarde van een cel in een rooster in code te noemen.
3. **uitleggen** dat het gedrag van een patroon (bewegen, groeien) uit de regels volgt zonder erin te staan, en dat dit model geen toeval heeft (begrijpen). Je laat het zien door op te schrijven waar de beweging van het zweefvliegtuig vandaan komt.

De doelen komen pas op slide 10: de klas ziet eerst zelf dat een patroon beweegt terwijl de regels daar niets over zeggen.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 en 3 | Twee wisbordvragen, een mondelinge traceervraag | Schrijft een letter op |
| 0:04 | Ontdekken: de regels | 4 | Leest de drie regels voor | Luistert |
| 0:06 | Ontdekken: de knipper | 5 | Laat de volgende generatie tekenen (controle 1) | Tekent op het wisbordje |
| 0:09 | Ontdekken: het zweefvliegtuig | 6 en 7 | Laat voorspellen, klikt vier generaties door | Voorspelt, kijkt |
| 0:12 | Ontdekken: groei | 8 en 9 | Vijf cellen worden er 121 | Voorspelt een getal |
| 0:15 | Leerdoelen | 10 | Noemt de drie doelen | Luistert |
| 0:16 | Voordoen | 11 | Denkt hardop bij vier cellen, controle 2 | Zegt mee vanaf klik 3, schrijft op |
| 0:23 | Controle van begrip | 12 en 13 | Twee wisbordvragen (controle 3 en 4) | Schrijft op |
| 0:26 | Uitleg: de code | 14 | Loopt `volgende` door, controle 5 | Wijst regels aan, schrijft op |
| 0:30 | Controle van begrip | 15 | Wisbordvraag over emergent gedrag (controle 6) | Schrijft een letter op |
| 0:32 | Begeleide inoefening | 16 | Doet de eerste cel van opdracht 1a voor | Opdracht 1a in tweetallen |
| 0:35 | Zelfstandig werken | 17 | Loopt rond, begint bij wie twijfelde | Werkblad, eigen route |
| 0:46 | Afsluiting | 18 en 19 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 11: 7 minuten, en de klas zegt vanaf klik 3 mee.

> **Loopt de les uit?** Sla slide 8 (de groei) over en houd slide 13 kort: leg `rooster[r][k]` uit en vraag alleen `rooster[2][0]`. Opdracht 2d tot en met 2f worden dan huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slides 2 en 3, 4 minuten.** Iedereen houdt het wisbordje tegelijk omhoog.

- Slide 2: waarom schrijft het epidemiemodel in een kopie? Goed: B (iedereen verandert tegelijk). A of D: zoekt het bij `random` of de seed.
- Slide 3: welke toestand hoort niet bij het epidemiemodel? Goed: D (overleden). C: haalt hersteld en immuun door elkaar.

Daarna mondeling: "`leerlingen = [{"naam": "Mo", "cijfer": 6}, {"naam": "Eva", "cijfer": 8}]`. Wat print `leerlingen[1]["cijfer"]`?" Acht. Wie 6 zegt, telt vanaf 1; wie Eva zegt, leest de tweede haak niet. Dat heb je nodig bij `rooster[r][k]` op slide 13.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 4 tot 9 | Drie regels per cel geven gedrag dat niet in de regels staat | De naam, code |
| 1 | 11 | Eerst de buren tellen, dan beslissen | De rand, behalve "buiten het rooster is dood" |
| 2 | 13 | `rooster[r][k]`: eerst de rij, dan de kolom | Een lus over het rooster |
| 3 | 14 | Eén generatie in code: lees uit het oude rooster, schrijf in een nieuw | Hoe `buren` werkt; zelf een lus in een lus schrijven |
| 4 | 15 | Het woord emergent | Voorbeelden uit andere vakken, behalve in woorden |

**Slides 4 tot 9, 11 minuten.** Zeg tot slide 9 niets over "emergent", "Conway" of "Game of Life".

1. Lees de drie regels voor (slide 4). Zeg erbij: "Er is geen toeval. Dezelfde start geeft altijd hetzelfde."
2. Slide 5: iedereen tekent de volgende generatie van drie cellen op het wisbordje (controle 1). Klik daarna.
3. Slide 6: iedereen voorspelt met een letter wat er na vier generaties gebeurt.
4. Slide 7: klik vier generaties door. "Wat is hetzelfde gebleven, wat is veranderd?" De vorm is gelijk, de plek niet.
5. Slide 8: laat eerst een getal voorspellen. Klik dan: van 5 naar 11, 27, 79 en 121 cellen.
6. Slide 9: "Waar staat in de regels dat iets beweegt of groeit?" Nergens.

**Slide 13, 2 minuten.** "Het rooster is een lijst met lijsten erin. `rooster[0]` is de hele bovenste rij. Met de tweede haak pak je daar één cel uit: eerst waar je moet zijn, dan wat je daar pakt." Dezelfde twee haken als bij `leerlingen[1]["cijfer"]`.

**Slide 14, 4 minuten.** Vraag bij elke klik: "Welke zin van slide 11 is dit?"

1. Klik 1: "Het nieuwe rooster begint helemaal dood. Wat ik niet op 1 zet, blijft dood: dat is regel 3."
2. Klik 2: "De buitenste lus gaat over de rijen, de binnenste over de kolommen. Zo komt elke cel één keer langs." Lees de lus voor; leerlingen schrijven hem niet.
3. Klik 3 en 4: de eerste en de tweede regel. Zeg bij `n = buren(rooster, r, k)`: "Voor rij 1, kolom 2 is dat 3."
4. Klik 5: "Het nieuwe rooster is de volgende generatie."

Zeg over `buren` alleen dat hij de acht cellen om `r` en `k` telt en cellen buiten het rooster overslaat. Vraag aan het eind van slide 14 op het wisbordje: "Je werkt in een rooster van 5 bij 5 alleen de eerste rij bij. Is dat één generatie, ja of nee?" (controle 5).

## Voordoen (hardop denken)

**Slide 11, 7 minuten.** Het zweefvliegtuig in een rooster van 5 bij 5. Zeg bij elke cel dezelfde vier zinnen:

1. "Leeft deze cel?"
2. "Hoeveel van de acht buren leven?"
3. "Welke regel past?"
4. "Wat wordt hij?"

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Dit is generatie 0. Alle cellen veranderen tegelijk, dus ik kijk steeds naar dit rooster." |
| 1 | "De cel bovenaan leeft. Eén levende buur. Te weinig, dus dood." |
| 2 | "Deze cel is dood. Drie levende buren. Precies drie, dus hij wordt levend." |
| 3 | "Deze cel is dood. Vijf levende buren. Niet precies drie, dus hij blijft dood." |
| 4 | "Deze cel leeft, met drie buren. Twee of drie is goed, dus hij blijft levend." |
| 5 | "Zo doe ik alle 25 cellen. Dit is de nieuwe generatie." Wijs aan welke cellen doodgingen en welke erbij kwamen. |

Vanaf klik 3 zegt de klas de vier zinnen mee. Vraag na klik 1 op het wisbordje: "Telt een levende cel zichzelf mee als buur, ja of nee?" (controle 2).

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 5 | Teken de volgende generatie van drie cellen in een rij | Drie cellen onder elkaar | 1 | Cel voor cel samen, zoals op slide 11 |
| 2 | 11 | Telt een levende cel zichzelf mee als buur, ja of nee? | Nee | 1 | Wijs op slide 11 de acht gele buurvakjes aan: het midden telt niet mee |
| 3 | 12 | Levend, 4 levende buren: wat wordt hij? | A (dood) | 1 | De drie regels van slide 4 nog eens |
| 4 | 13 | `rooster[0][1]`, `rooster[2][0]`, `rooster[1][1]` | 1, 1 en 0 | 2 | Wijs drie cellen aan op het bord |
| 5 | 14 | Je werkt alleen de eerste rij van een rooster bij. Is dat één generatie, ja of nee? | Nee | 1 | Zeg: in één generatie veranderen alle cellen van het hele rooster tegelijk |
| 6 | 15 | Waar staat dat het zweefvliegtuig beweegt? | C (nergens) | 3 | Terug naar slide 7: geen regel voor bewegen |

Wat een fout antwoord betekent:

- Moment 1, meer dan drie cellen: laat levende cellen altijd leven. Minder dan drie: mist de nieuwe cellen boven en onder het midden.
- Moment 2, ja: de leerling telt de cel zelf mee en krijgt telkens één buur te veel.
- Moment 3, B: onthoudt alleen "3", of denkt "meer buren is beter". D: haalt de rand erbij.
- Moment 4, 0, 0 en 0: rij en kolom verwisseld. Iets anders: telt vanaf 1.
- Moment 5, ja: de leerling denkt dat een paar cellen bijwerken al een generatie is.
- Moment 6, A: wijst een regel voor één cel aan. B: denkt aan toeval; dit model heeft geen toeval.

**Slide 16, 3 minuten: werkblad opdracht 1a.** De L van drie cellen, op het bord in een rooster van 6 bij 6.

1. Doe de eerste cel hardop voor.
2. De klas doet de rest in tweetallen.
3. Op het wisbordje: hoeveel cellen leven er? Goed: 4, een blok van twee bij twee.

Onder de 80%: wijs de dode cel in rij 1, kolom 2 aan. Die heeft drie levende buren en wordt levend.

## Zelfstandig werken

**Slide 17, 11 minuten.** Begin pas als controle 3, 4 en 6 goed gingen; doe anders eerst de T van opdracht 1 klassikaal. De T is op papier, dus leerlingen beginnen terwijl de computer opstart.

Iedereen maakt opdracht 1b tot en met 1d en opdracht 2. Wie klaar is: havo opdracht 3, vwo opdracht 4, daarna opdracht 5. De eerste twee minuten werkt iedereen alleen.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 1a | De L met de hand | samen | samen |
| 1b tot en met 1d | De T met de hand, twee generaties | in de les | in de les |
| 2 | `leven.py`: zweefvliegtuig, knipper, blok | in de les | in de les |
| 3 | De T in het programma | in de les of huiswerk (12 min) | overslaan |
| 4 | De R-pentomino, geen toeval | extra | in de les of huiswerk (12 min) |
| 5 | Een regel veranderen | extra | extra |

Werk de eerste minuten met wie bij controle 3, 4 of 6 fout zat aan de T. Vraag tijdens het rondlopen bij opdracht 1 en 2 "Hoe controleer je dat?" en bij opdracht 3 en 4 "Wat is je volgende stap?".

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Op een briefje met naam, inleveren bij de deur:

1. Een levende cel heeft één levende buur. Wat nu? (doel 1, antwoord dood)
2. Welke rij en kolom is `rooster[2][4]`? (doel 2, antwoord rij 2, kolom 4: de derde rij en de vijfde kolom)
3. Waar staat de beweging van het zweefvliegtuig? (doel 3, antwoord nergens: het komt uit het samenspel)
4. Wat snap je nog niet?

Na de les: vraag 1: dood … %, blijft levend … %. Vraag 2: goed … %, verwisseld … %, vanaf 1 geteld … %. Vraag 3: nergens … %, een regel of toeval … %. Heeft minder dan 80% vraag 2 goed, laat dan aan het begin van R2.3 op het bord zien dat een index bij 0 begint.

**Slide 19.** "Tot nu toe bouwden we modellen en draaiden we ze. Klopt een model ook met de werkelijkheid? Dat controleren we in R2.3." Noem nu pas de naam: het Spel van het leven (Game of Life), van John Conway, 1970.

## Differentiatie havo/vwo

- **Havo:** de regels met de hand toepassen, de code lezen en de T laten draaien (opdracht 3).
- **Vwo:** opdracht 4. Dezelfde start geeft altijd dezelfde uitkomst, anders dan bij de epidemie. En uit de regels van één cel volgt geen korte formule voor het geheel.
- **Sneller klaar:** opdracht 5, een regel veranderen.
- **Meer steun nodig:** doe de T van opdracht 1 klassikaal, en laat bij opdracht 2 alleen a tot en met d maken.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Generatie | generatie | Eén stap van het model, waarin alle cellen tegelijk veranderen | De knipper na één stap | Eén cel die verandert |
| Buren | buren | De acht cellen om een cel heen | De cellen om rij 1, kolom 2 | De cel zelf |
| Emergent gedrag | emergent gedrag | Gedrag van het geheel dat niet in de regels voor één cel staat | Het zweefvliegtuig beweegt | "Levend met 2 of 3 buren blijft levend" |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Het patroon wordt door één regel of een leider bestuurd (er is een regel voor bewegen) | Moment 6, A of D | Zeg op slide 4 dat de regels over één cel gaan | Slide 7: de cellen bewegen niet, de vorm wel | [Resnick (1996)](https://doi.org/10.1207/s15327809jls0501_1), samenvatting; [Chi (2005)](https://doi.org/10.1207/s15327809jls1402_1), 'Centralized control' |
| Cellen veranderen na elkaar in plaats van tegelijk (een cel kijkt al naar het nieuwe rooster) | Opdracht 1: het patroon schuift scheef | Zeg op slide 11 steeds dat je naar generatie 0 kijkt | De kopie van R2.1 | [Chi (2005)](https://doi.org/10.1207/s15327809jls1402_1), 'Sequential versus simultaneous interactions' |
| `rooster[r][k]`: eerst de kolom | Moment 4 | Eerst waar je moet zijn, dan wat je daar pakt | Het rooster is een lijst van rijen | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 152 |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket. Op het bord een leeg rooster van 6 bij 6.
- Het bestand [leven.py](leven.py) op de leeromgeving. Computers met Python 3.11 of nieuwer (bijvoorbeeld Thonny).
- De roosters op de dia's rekenen met dezelfde drie regels en dezelfde dode rand als `leven.py` en geven dezelfde getallen.
- De regels zijn het "Spel van het leven" van John Conway: M. Gardner, "Mathematical Games: The fantastic combinations of John Conway's new solitaire game 'life'", Scientific American 223 (4), oktober 1970, blz. 120-123, https://www.ibiblio.org/lifepatterns/october1970.html (geraadpleegd 8 december 2026). De R-pentomino stopt op een rooster zonder rand na 1103 generaties, bij 116 cellen.
- Voor de vwo-leerling die ernaar vraagt: het segregatiemodel van Schelling is een model uit de sociale wetenschap met eenvoudige regels per persoon (T. C. Schelling, "Dynamic Models of Segregation", Journal of Mathematical Sociology 1, 143-186, 1971, https://www.suz.uzh.ch/dam/jcr:00000000-68cb-72db-ffff-ffffff8071db/04.02%7B_%7Dschelling%7B_%7D71.pdf, geraadpleegd 8 december 2026).
