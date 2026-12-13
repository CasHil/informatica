# Lesplan D1.18: Bestanden lezen en schrijven

| | |
| --- | --- |
| **Code** | D1.18 |
| **Domein** | D Programmeren, subdomein D1 Ontwikkelen |
| **Eindtermen** | D1 (programmacomponenten ontwikkelen in een imperatieve taal: gegevens bewaren in en teruglezen uit een tekstbestand) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D1.17 Structuren in elkaar: een lijst van dictionaries |
| **Volgende les** | D1.19 Een groot probleem opdelen |
| **Voorkennis** | een lijst maken, `append`, `len`, een element opvragen met zijn index (D1.13); met `for` door een lijst lopen (D1.14); een tekst is een rij tekens met een lengte, een tekst kun je niet veranderen, en een methode van tekst (`lower()`, `upper()`) geeft een nieuwe tekst terug (D1.15); `in` als vraag met True of False als antwoord (D1.16, alleen in opdracht 3c); teksten aan elkaar plakken met `+`, `int()` en `str()` (D1.3); een blok is ingesprongen en begint na een dubbele punt (D1.5); variabelen als vakjes in het geheugen (D1.2); het kader van een functie verdwijnt als de functie klaar is (D1.12); een lijst van dictionaries (D1.17, alleen in opdracht 6) |

## Leerdoelen

Aan het eind van de les kan de leerling:

1. **uitleggen** waarom gegevens in variabelen verdwijnen als het programma stopt, en gegevens in een bestand niet (begrijpen). Je laat het zien in twee zinnen.
2. een tekstbestand regel voor regel **lezen** met `with open(...)` en een `for`-lus, en de regels zonder regeleinde in een lijst zetten met `strip()` (toepassen). Je laat het zien door op te schrijven wat er in de lijst zit.
3. tekst naar een bestand **schrijven** met de modus `"w"` of `"a"` en `write`, met `\n` aan het eind van elke regel (toepassen). Je laat het zien door op te schrijven wat er daarna in het bestand staat.

De doelen komen op slide 6, na de ontdekking: de klas ziet eerst dat het gastenboek alles vergeet en bedenkt zelf dat een programma moet opschrijven en teruglezen.

Vaste woorden: het **geheugen** (tijdelijk) tegenover de **schijf** (blijvend), een **tekstbestand** met **regels**, het **regeleinde** (`\n`) en de **modus** (`"w"` of `"a"`; zonder modus is het lezen). Zeg "het bestand openen" en "het bestand sluiten".

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over `append` en een lus | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Speelt een gastenboek twee keer af, vraagt naar een highscore | Voorspelt, bedenkt wat het programma moet doen |
| 0:10 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:11 | Voordoen: lezen | 7 | Speelt de computer | Voorspelt de uitvoer, zegt mee |
| 0:15 | Voordoen: het regeleinde | 8 | Laat `\n` zien, haalt het weg met `strip()` | Zegt wat er in het vakje komt |
| 0:19 | Controle 3 | 9 | Wisbordvraag | Schrijft een letter op |
| 0:21 | Voordoen: schrijven | 10 | Speelt de computer | Zegt wat er in het bestand komt |
| 0:25 | Uitleg: `"w"` en `"a"` | 11 | Laat beide modi zien op hetzelfde bestand | Voorspelt, kijkt |
| 0:28 | Controle 5 | 12 | Wisbordvraag | Schrijft een letter op |
| 0:30 | Begeleide inoefening | 13 | Doet 1a voor, laat dan los | Werkblad opdracht 1 |
| 0:36 | Zelfstandig werken | 14 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:46 | Afsluiting | 15 en 16 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is 8 minuten (slide 7 en 8), met een voorspelling op het wisbordje erin.

> **Loopt de les uit?** Klik op slide 8 de derde regel (klik 8 tot en met 10) vlot door en doe 1b klassikaal. Is dat niet genoeg, kort dan het zelfstandig werken in tot zes minuten: havo maakt 2a tot en met 2c, vwo 3a. Sla slide 11 en het exit-ticket nooit over: wie `"w"` en `"a"` niet kent, wist thuis zijn eigen bestand.

## Voorkennis activeren

**Slide 2, 3 minuten.** `namen.append("Daan")` en dan een lus die elke naam print: wat komt er op het scherm? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: A (Sam, Noor, Daan).
- B (Sam, Noor): denkt dat `append` de lijst niet verandert.
- C (alleen Daan): denkt dat `append` de lijst vervangt.
- D (fout): twijfelt aan `for` over een lijst.

Vraag daarna: "Waar staan Sam, Noor en Daan terwijl het programma loopt?" In het geheugen, in het vakje `namen`. Die vraag heb je op slide 3 nodig.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Het geheugen wordt leeg als het programma stopt; wat moet blijven, schrijf je op en lees je terug | Het woord bestand, code |
| 1 | 7 | `with open(...) as bestand:` opent een bestand; `for` geeft de regels één voor één | `read()`, `close()`, andere mappen |
| 2 | 8 | Elke regel eindigt met `\n`; `strip()` haalt het eraf | `\t`, `rstrip` |
| 3 | 10 | Met `"w"` en `write` schrijf je; het regeleinde zet je er zelf achter | Getallen schrijven (`str()`, opdracht 5) |
| 4 | 11 | `"w"` maakt het bestand eerst leeg, `"a"` schrijft erachter | Andere modi, binaire bestanden |

Zeg bij stap 1 één zin over `encoding="utf-8"`: "Dit zet je er altijd bij, dan gaan letters als é en ë op elke computer goed."

**Slides 3 tot 5, 7 minuten.** Zeg tot slide 5 het woord bestand niet.

1. Slide 3, klik 1 tot en met 4: een gastenboek met een lege lijst, `input`, `append` en `print`. Typ Sam. Uitvoer: `Gasten: ['Sam']`.
2. Wisbordje: "Ik start het programma opnieuw en typ Noor. Wat komt er op het scherm?" Turf: wie heeft Sam en Noor, wie alleen Noor?
3. Klik 5: het programma stopt en het geheugen wordt leeg. Laat dat even staan. Klik 6 tot en met 9: `Gasten: ['Noor']`.
4. Vraag: "Waarom is Sam weg?" Het geheugen wordt leeg, en regel 1 begint weer met een lege lijst.
5. Slide 4: "Een spel onthoudt je highscore, ook als je telefoon uit is geweest. Hoe?" Tweetallen, één minuut: wat doet het spel vóór het stopt, en wat bij de start? Vraag wie "opslaan" schrijft: "Waar dan?" Klik.
6. Slide 5: het geheugen is tijdelijk, een bestand blijft.

**Verbinding:** op slide 4 leg je het bestand naast een agenda: wat je opschrijft, staat er morgen nog. Op slide 8 leg je `strip()` naast `lower()` uit D1.15: een methode die een nieuwe tekst teruggeeft.

## Voordoen (hardop denken)

Op slide 7, 8, 10 en 11 staat het programma, met daaronder het bestand op de schijf en het geheugen. Eén klik per denkstap. Kan een leerling niet zeggen wat er in `regel` zit, ga dan een klik terug.

**Slide 7, 4 minuten: lezen.** In het bestand staan Sam, Noor en Daan. Lees regel 1 voor als een zin: "Met het bestand gasten.txt open, onder de naam bestand." Laat dan de uitvoer voorspellen.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Er staat geen modus bij, dus ik ga lezen. Binnen dit blok heet het bestand: bestand." |
| 2 | "`for` loopt door het bestand zoals door een lijst. Elke ronde krijgt `regel` de volgende regel." |
| 3 | "Ik print de regel: Sam. Wat is er anders dan je voorspelde?" |
| 4 tot 7 | "De volgende regel: Noor, weer met een lege regel eronder." De klas zegt Daan voor. |
| 8 | "De regels zijn op. Na het blok sluit `with` het bestand vanzelf." |

Zeg over de lege regels: "Onthoud ze. Daar is de volgende slide voor."

**Slide 8, 4 minuten: het regeleinde.** Vraag eerst: "Waar kwamen de lege regels vandaan?" Laat een paar leerlingen gokken.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Nu zie je wat er echt in het bestand staat: achter elke regel `\n`. In een teksteditor zie je dat teken niet." |
| 2 | "In `regel` zit Sam met `\n` erachter: vier tekens. Net als de spatie in D1.15: je ziet hem niet, maar hij telt mee. En `print` zet zelf ook een Enter: samen een lege regel." |
| 3 | "`strip()` is een methode, net als `lower()`. Hij geeft de tekst zonder regeleinde terug. Daarom staat er `naam =` voor." |
| 4 | "Ik print `naam`: geen lege regel meer." |
| 5 tot 10 | De klas zegt bij elke klik wat er in het vakje komt. |

Zeg na klik 10: "Bij lezen schrijf je bijna altijd `regel.strip()`."

**Slide 10, 4 minuten: schrijven.** Het bestand bestaat nog niet.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Twee gasten in een lijst, in het geheugen. Het bestand bestaat nog niet." |
| 2 | "`"w"` is van write. Het bestand bestaat niet, dus Python maakt het. Het is nog leeg." |
| 3 en 4 | "`naam` is Sam. Wat schrijf ik? Sam plus `\n`. Anders dan `print` zet `write` zelf geen Enter." |
| 5 en 6 | "Noor komt op een nieuwe regel, omdat er achter Sam een `\n` staat." |
| 7 | "Na het blok sluit `with` het bestand. Nu staat alles op de schijf." |

Vraag na klik 4: "Wat gebeurt er als ik `+ "\n"` vergeet?" SamNoor op één regel. Zeg na klik 7: "Er kwam niets op het scherm. `write` schrijft naar het bestand, `print` naar het scherm."

**Slide 11, 3 minuten: `"w"` of `"a"`.** In het bestand staan twee namen. Het programma schrijft Daan erbij met `"w"`. Laat eerst voorspellen wat er daarna in het bestand staat.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "`"w"` betekent: begin met een leeg bestand. Wat erin stond, is weg, meteen bij het openen." |
| 2 | "Daan staat erin. Sam en Noor zijn we kwijt, zonder waarschuwing." |
| 3 | "Opnieuw, met het oude bestand. Nu `"a"`, van append. Dat woord ken je van de lijst." |
| 4 en 5 | "`"a"` laat staan wat er staat. Daan komt onder Noor." |

Vuistregel: "`"w"` als je de hele lijst opnieuw opschrijft. `"a"` als je er alleen iets bij zet."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 5 | Blijft een lijst in het geheugen bewaard als het programma stopt, ja of nee? | Nee | 1 | Ga terug naar slide 3, klik 5: het geheugen wordt leeg, een bestand op de schijf blijft |
| 2 | 8 | Hoeveel tekens telt `"Sam\n"`? | 4 | 2 | Schrijf S, a, m en `\n` in vier vakjes op het bord |
| 3 | 9 | `kleuren.txt` in een lijst lezen: wat print `len(kleuren), kleuren[1]`? | A (3 groen) | 2 | Speel het na op het bord, met een lijst die elke ronde groeit |
| 4 | 11 | In `open("gasten.txt", "a")`: is `"gasten.txt"` de modus, ja of nee? | Nee | 3 | Wijs bestandsnaam en modus apart aan op slide 11 |
| 5 | 12 | Met `"a"` achter rood: `write("groen")` en `write("blauw\n")`. Wat staat er in het bestand? | A (rood, groenblauw) | 3 | Slide 10, klik 3 tot en met 6; schrijf de tekens op het bord |
| 6 | 13 | Werkblad 1c: wat staat er in het bestand? | brood, thee | 2 en 3 | Doe 1c samen op het bord |

Wat een fout antwoord betekent:

- Moment 1, Ja: de leerling ziet het verschil niet tussen tijdelijk geheugen en een blijvend bestand op de schijf.
- Moment 2, 3: de leerling telt `\n` niet mee als teken. 5: de leerling telt `\` en `n` als twee tekens.
- Moment 3, B (3 rood): telt vanaf 1. C (1 groen): denkt dat het hele bestand één element wordt. D (fout): denkt dat de lijst na het blok van `with` weg is; alleen het bestand gaat dicht.
- Moment 4, Ja: de leerling verwart de bestandsnaam met de modus (`"w"` of `"a"`).
- Moment 5, B (drie regels): denkt dat `write` zelf een regeleinde zet. C (alleen groenblauw): verwart `"a"` met `"w"`. D (alles op één regel): vergeet dat er achter rood al `\n` stond.
- Moment 6, zeven regels: denkt dat `"w"` erachter schrijft. Brood en melk: telt vanaf 1. `broodthee`: ziet de `+ "\n"` niet.

**Slide 13, 6 minuten: werkblad opdracht 1.** Op papier.

- 1a speel jij de computer op het bord; de klas zegt voor.
- 1b in tweetallen: de een schrijft en zegt wat hij doet, de ander let op fouten. Help met een vraag ("Laat `"a"` staan wat er stond? Staat er achter elke tekst een `\n`?"), niet met het antwoord. Achter thee staat geen regeleinde.
- 1c alleen. Daarna moment 6 op het wisbordje.

## Zelfstandig werken

**Slide 14, 10 minuten.** Begin pas als moment 5 en 6 goed gingen. Anders doe je 1c samen op het bord en kort je het zelfstandig werken in.

Zeg vooraf: "Bewaar je programma eerst in je eigen map. Het tekstbestand komt in dezelfde map."

De slide zegt het al: havo maakt opdracht 2, dan 3a; vwo opdracht 3a, dan 5a tot en met 5c. De eerste twee minuten werkt iedereen alleen. Wie klaar is, maakt opdracht 7.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | vastzetting | De boodschappenlijst (op papier) | samen | samen |
| 2 | vastzetting | Een bestand maken, bekijken, `"w"` en `"a"` uitproberen | in de les | overslaan |
| 3a en 3b | vastzetting | Het gastenboek testen en aanpassen zodat het onthoudt | in de les | in de les |
| 3c en 3d | verdieping | Nummers erbij, geen dubbele namen | huiswerk | overslaan |
| 4 | vastzetting | Vijf vragen over een bestand (op papier) | huiswerk | huiswerk |
| 5a tot 5c | verdieping | Een highscore lezen en schrijven | overslaan | in de les |
| 5d en 5e | verdieping | Waarom `str()`, en waarom `"w"` | overslaan | huiswerk |
| 6 | verdieping | Een tabel inlezen als lijst van dictionaries | overslaan | huiswerk |
| 7 | synthese | Een boodschappenlijst met een menu | extra | extra |

Huiswerk havo is ongeveer 25 minuten, vwo ongeveer 30 minuten. Wie bij moment 5 of 6 fout had, maakt eerst met jou havo 2a of vwo 3a. Loop ook eerst langs wie bij het exit-ticket van D1.17 de lus fout had.

Vraag tijdens het rondlopen "Wat is je volgende stap?" (opdracht 2 en 3) of "Hoe controleer je dat?" (opdracht 5). Wat je vaak ziet:

- Het programma is niet bewaard: het tekstbestand staat dan op een onverwachte plek.
- De dubbele punt achter `with` vergeten, of het blok niet ingesprongen.
- Het regeleinde vergeten.
- Schrijven naar een bestand dat geopend is om te lezen.

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Op de slide staat een programma dat `dieren.txt` in de lijst `dieren` leest met `append(regel.strip())`. Vier vragen op een briefje met naam:

1. Waarom is een lijst na het stoppen weg en een bestand niet? (doel 1)
2. In `dieren.txt` staan kat en hond. Wat zit er in `dieren`? (doel 2, antwoord `["kat", "hond"]`)
3. Daarna schrijf je `"vis\n"` met `"w"`. Wat staat er in het bestand? (doel 3, antwoord alleen vis)
4. Wat snap je nog niet?

Na de les: vraag 1 goed … %. Vraag 2: `["kat", "hond"]` … %, met regeleinde … %. Vraag 3: alleen vis … %, drie dieren … %. Heeft minder dan 80% vraag 3 goed, zet dan aan het begin van de volgende les de twee modi nog eens op het bord.

**Slide 16.** Vooruitblik: je programma's worden groter. Hoe houd je overzicht?

## Differentiatie havo/vwo

- **Havo:** een bestand met één gegeven per regel schrijven en teruglezen, en kiezen tussen `"w"` en `"a"`. Opdracht 2 laat het bestand ook in een teksteditor zien. Daarna het gastenboek van slide 3, nu met geheugen (opdracht 3).
- **Vwo:** werkt met gegevens die geen losse tekst zijn: een getal met `int()` en `str()` en de `FileNotFoundError` (opdracht 5), en een tabel die je met `split(";")` inleest als lijst van dictionaries (opdracht 6).
- **Sneller klaar:** opdracht 7, een boodschappenlijst met een menu.
- **Meer steun nodig:** laat het lees- en schrijfvoorbeeld bovenaan het werkblad letterlijk overtypen, en daarna alleen de bestandsnaam en de regel in het blok aanpassen.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Bestand | bestand | Een plek op de schijf waar gegevens blijven als het programma stopt | `gasten.txt` | Een lijst in het geheugen |
| Regeleinde | regeleinde | Het teken `\n` aan het eind van elke regel, dat je niet ziet | `"Sam\n"` | Een spatie |
| Modus | modus | De letter in `open` die zegt wat je met het bestand doet | `"w"` en `"a"` | De bestandsnaam |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een programma onthoudt zijn variabelen tot de volgende keer | Voorspelt Sam en Noor op slide 3 | Laat slide 3 eerst voorspellen | Slide 3, klik 5: het geheugen wordt leeg | hypothese |
| `write` zet zelf een regeleinde | Moment 5, B; alles op één regel bij 2d | Vraag op slide 10 wat er gebeurt zonder `+ "\n"` | Slide 10, klik 4 | hypothese |
| `"w"` schrijft erbij | Voorspelling op slide 11; drie dieren in het exit-ticket | Laat slide 11 eerst voorspellen | Slide 11, klik 1: leeg bij het openen | hypothese |
| Een regel is alleen de tekst die je ziet | Moment 2; lege regels; `regel == "Sam"` is nooit waar | Verklaar op slide 8 de lege regels van slide 7 | Slide 8, klik 2; opdracht 4c en 4d | hypothese |
| `strip()` verandert de variabele zelf | `regel.strip()` op een eigen regel | Sluit aan bij `lower()` uit D1.15 | Slide 8, klik 3: bewaar de nieuwe tekst | hypothese |
| Na het blok van `with` zijn de gegevens weg | Moment 3, D | Zeg dat alleen het bestand dichtgaat | De lijst staat nog in het geheugen | hypothese |
| In een tekstbestand bewaar je getallen | `TypeError` bij `write(score)` | Zeg bij stap 3 dat `write` tekst wil | `str()` bij schrijven, `int()` bij lezen | hypothese |
| Het tekstbestand staat "in het programma" | Vindt het bestand niet | Laat het programma eerst bewaren | Opdracht 2a: het bestand in de map openen | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, naamstokjes, briefjes voor het exit-ticket.
- Een computer met Python (bijvoorbeeld Thonny) per leerling voor opdracht 2, 3, 5, 6 en 7. Opdracht 1 en 4 zijn op papier.
- Een teksteditor om een `.txt`-bestand te openen en te maken (Kladblok, Teksteditor of Thonny), geen Word.
- Test vooraf op een leerlingcomputer waar het bestand terechtkomt: bewaar een programma in een map en laat het een bestand schrijven. In Thonny komt het in de map van het programma. Een programma dat niet bewaard is, schrijft naar een map die leerlingen niet terugvinden. In een Python-omgeving in de browser werken bestanden soms niet; gebruik dan een geïnstalleerde Python.
- De foutmeldingen in deze les zijn die van Python 3.11 en nieuwer. De laatste regel is in oudere versies gelijk; vanaf 3.11 staat er een extra regel met `~` en `^` onder.
- Zonder `encoding="utf-8"` kiest Python op Windows een andere codering, en dan gaan é en ë mis als een bestand naar een andere computer gaat.
