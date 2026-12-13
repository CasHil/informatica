# Lesplan J1.8: Logisch programmeren: feiten en regels

| | |
| --- | --- |
| **Code** | J1.8 |
| **Domein** | J Programmeerparadigma's, subdomein J1 Alternatief paradigma |
| **Eindtermen** | J1 (van een extra paradigma, het logische, de kenmerken beschrijven en er een programma in ontwikkelen en evalueren: feiten, regels, vragen en een zoekmotor) |
| **Niveau** | alleen vwo; havo slaat deze les over. In het zelfstandig werken is er een basisroute en een verdiepingsroute |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | J1.7 Eén probleem, drie paradigma's |
| **Volgende les** | J1.9 Hogere-ordefuncties en luie evaluatie |
| **Voorkennis** | een lijst met lijstjes erin lezen: `ouders[1][0]` van links naar rechts (D1.13, D1.17); een dictionary met sleutels en waarden, `in` en een waarde veranderen (D1.16); `for` met `range` en door een lijst lopen (D1.8, D1.14); functies met parameters en `return`, en `None` als er niets terugkomt (D1.10, D1.11); `.upper()` op een tekst (D1.15); recursie met een basisgeval en een recursieve stap (D1.28) |

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een vraag met een of twee variabelen aan een lijst feiten **beantwoorden** en alle antwoorden met de hand vinden (toepassen). Je laat het zien door alle antwoorden op te schrijven.
2. een regel **opstellen** als twee of meer vragen die een variabele delen (grootouder, moeder, dochter), en daarmee iets vinden wat niet in de feiten staat (toepassen). Je laat het zien door de vragen met de gedeelde variabele op te schrijven.
3. **voorspellen** wat `past` en `vraag` teruggeven in een kleine Prolog-achtige motor in Python (toepassen). Je laat het zien door de uitkomst op te schrijven, en in één zin te zeggen wat de programmeur opschrijft en wat de motor doet.

De doelen komen op slide 5, na de ontdekking: de klas bedenkt eerst zelf een regel voor "grootouder".

Vaste woorden: **feit** (`ouder(sam, noor)`), **vraag** (een of meer patronen), **patroon** of **doel** (één lijstje woorden met mogelijk een gat), **variabele** (een woord met een hoofdletter: een gat met in één antwoord overal dezelfde waarde), **antwoord** (een dictionary met de waarden van de variabelen), **regel** (patronen die een variabele delen) en **motor** (`past`, `zoek` en `vraag`).

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over `ouders[1][0]` | Schrijft een letter op |
| 0:03 | Ontdekken | 3 en 4 | Acht feiten, dan: wie is grootouder van Mees? | Werkblad Ontdekken, in tweetallen |
| 0:11 | Leerdoelen | 5 | Noemt de drie doelen | Luistert |
| 0:12 | Uitleg: één variabele | 6 en 7 | Speelt de computer bij `ouder(sam, X)`, wisbordvraag | Roept "past" of "past niet" |
| 0:17 | Voordoen: gedeelde variabele | 8 en 9 | Denkt hardop bij twee doelen, wisbordvraag | Voorspelt het aantal antwoorden |
| 0:22 | Uitleg: `past` | 10 tot 12 | Feiten als lijsten, doet `past` voor, wisbordvraag | Volgt regel voor regel |
| 0:28 | Uitleg: `zoek` | 13 en 14 | Laat `zoek` zien, draait `logica.py`, wisbordvraag | Wijst basisgeval en stap aan |
| 0:31 | Paradigma | 15 | Eén zin: jij schrijft wat waar is | Luistert |
| 0:32 | Begeleide inoefening | 16 | 1a voor, 1b samen, 1c alleen | Werkblad opdracht 1 |
| 0:36 | Zelfstandig werken | 17 | Loopt rond, begint bij wie twijfelde | Werkblad, eigen route |
| 0:46 | Afsluiting | 18 en 19 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is `past` op slide 10 en 11: 5 minuten, daarna controle 3.

> **Loopt de les uit?** Sla slide 15 over en zeg die zin bij het exit-ticket. Laat `zoek` op slide 13 alleen live draaien in `logica.py`, zonder de klikken. Kort het zelfstandig werken in tot zes minuten. Sla controle 1 tot en met 4 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Wat staat er na `print(ouders[1][0])`? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: C (noor).
- A (sam): leest `[0]` en `[0]`, of telt vanaf 1.
- B (daan): neemt de twee indexen in omgekeerde volgorde.
- D (yara): telt het tweede paar als het derde.

Vraag daarna mondeling: "Wat is `ouders[2]`?" (het hele paar `["yara", "mees"]`). Zo bewaart de motor straks de feiten. Gaat dit mis, teken dan de lijst met lijstjes op het bord en loop `ouders[1][0]` stap voor stap na; anders kan de klas `past` niet volgen.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 en 4 | Uit feiten volgt iets wat niemand opschreef: een regel | Variabelen, code |
| 1 | 6 en 7 | Een vraag heeft een gat; de computer probeert elk feit | Meer dan één variabele |
| 2 | 8 en 9 | Twee doelen delen een variabele: dat is de regel | Regels die regels aanroepen |
| 3 | 10 tot 12 | Feiten zijn lijsten met woorden; `past` vult gaten in | `ongelijk` |
| 4 | 13 en 14 | `zoek` probeert elk feit bij elk doel (recursie) | De volgorde van het zoeken |
| 5 | 15 | Jij schrijft wat waar is, de motor zoekt hoe | Andere paradigma's |

**Slides 3 en 4, 8 minuten.** Zeg tot klik 2 niets over variabelen of regels.

1. Slide 3: tweetallen maken Ontdekken a en b (twee minuten).
2. Slide 4: "Wie is grootouder van Mees?" Tweetallen maken c en d (drie minuten). Laat twee tweetallen hun redenering hardop zeggen.
3. Klik 1: de twee feiten lichten op. Vraag: "Wat hebben ze gemeen?" Yara staat in allebei.
4. Klik 2: de regel in gewone woorden. Zeg: "Jullie hebben net een programma geschreven." Nu pas heet het een regel.

Helpende vragen: "Waar zit de schakel?" en "Werkt jouw regel ook voor Noor en Daan?"

**Slide 6, 4 minuten.** Laat eerst voorspellen: "Welke antwoorden verwacht je?" Klik dan per feit. Vanaf klik 4 roept de klas "past" of "past niet". Na klik 8: "De computer kijkt elk feit na, van boven naar beneden. Twee antwoorden."

**Slide 10, 2 minuten.** De feiten zijn een lijst met lijstjes, net als `ouders` op slide 2. Een patroon is zo'n lijstje met een hoofdletter op de plek van het gat. `is_variabele` kijkt of de eerste letter een hoofdletter is.

**Slide 13, 3 minuten.** `zoek` is recursie zoals in D1.28: een basisgeval (alle doelen gedaan) en een stap (het volgende doel). Zeg bij klik 4: "Dit is slide 8 in code." Draai daarna `logica.py`: de twee regels onderaan geven de antwoorden van slide 6 en 8. Voeg `["ouder", "mees", "lars"]` toe en vraag opnieuw: de regel blijft gelijk.

**Slide 15, 1 minuut.** "Jij schrijft op wat waar is. De motor zoekt hoe." Vraag: "Wie zijn de kleinkinderen van Sam? En wie is grootouder van Mees?" Dezelfde regel werkt in twee richtingen; met lussen schrijf je twee functies.

## Voordoen (hardop denken)

**Slide 8, 4 minuten.** De vraag `ouder(X, Y), ouder(Y, Z)`. Laat eerst voorspellen hoeveel antwoorden er komen (drie). Eén klik per ronde.

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Twee doelen achter elkaar. Y staat in allebei. Dat is de schakel van net: Yara." |
| 1 | "Eerste doel: ouder(X, Y). Alle vijf de ouder-feiten passen. De vrouw-feiten doen niet mee." |
| 2 | "X is sam, Y is noor. Het tweede doel wordt dus ouder(noor, Z). Daan en Fenna: twee antwoorden." |
| 3 | "Y is yara. Tweede doel: ouder(yara, Z). Mees: één antwoord." |
| 4 | "Y is daan. ouder(daan, Z): niemand. Geen antwoord." |
| 5 | "Y is fenna: niemand." |
| 6 | "Y is mees: niemand. Drie antwoorden. De regel is de twee vragen samen." |

Zeg erbij: "Een variabele is hier geen vakje dat verandert, zoals in Python. Het is een gat dat in één antwoord overal dezelfde waarde heeft."

**Slide 11, 3 minuten.** `past(["ouder", "sam", "X"], ["ouder", "sam", "noor"], {})`, één klik per stukje code. Zeg bij `past` steeds het patroon, het feit en het antwoord tot nu toe.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Een patroon van drie woorden past niet op een feit van twee woorden. Dan meteen None." |
| 2 | "Ik maak een kopie van het antwoord. Zo blijft het oude antwoord heel als dit feit niet past." |
| 3 | "Ik loop woord voor woord door het patroon: ouder, dan sam, dan X." |
| 4 | "Een variabele zonder waarde, zoals X? Dan krijgt hij het woord van het feit: X is noor." |
| 5 | "Een variabele vervang ik door zijn waarde. Bij ouder en sam gebeurt niets." |
| 6 | "Is het woord gelijk aan het woord in het feit? Zo niet, dan past het niet." |
| 7 | "Alle woorden gehad zonder fout: geef het nieuwe antwoord terug, X is noor." |

Kan een leerling niet zeggen welk woord op de plek van het gat staat, ga dan terug naar slide 6 en laat de leerling bij één feit het gat aanwijzen.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Welke antwoorden geeft `ouder(X, daan)`? | B (X = noor) | 1 | Slide 6 vanaf klik 3: "Welk woord staat op de plek van het gat?" |
| 1b | 7 | Is `ouder(sam, X)` een feit? (ja of nee) | Nee, het heeft een gat: het is een vraag | 1 | Slide 6, klik 1: een feit is waar, een vraag zoekt |
| 2 | 9 | Welke vraag vindt de dochters van Noor? | D | 2 | Teken de schakel K op het bord, dan slide 8 klik 2 |
| 2b | 9 | Heeft Y in één antwoord twee verschillende waarden? (ja of nee) | Nee, in één antwoord overal dezelfde waarde | 2 | Slide 8, klik 2 en 3: elk antwoord is een eigen ronde |
| 3 | 12 | Wat geeft deze aanroep van `past` terug? | A (`{"X": "noor"}`) | 3 | Slide 11 vanaf klik 4 |
| 4 | 14 | Hoeveel antwoorden geeft `vraag([["vrouw", "X"]])`? | C (3) | 3 | Slide 6, tel hoe vaak "past" staat |
| 5 | 16 | Hoeveel antwoorden geeft `ouder(X, Y), vrouw(Y)`? | 3 | 1 en 2 | Maak 1c samen, doel voor doel |

Wat een fout antwoord betekent:

- Moment 1b, ja: de leerling ziet een gat niet als verschil tussen feit en vraag.
- Moment 1, A (sam): geeft de grootouder. C: het gat staat op de verkeerde plek. D: `ouder(noor, daan)` over het hoofd gezien.
- Moment 2, A: de gedeelde variabele ontbreekt. B: `ouder` omgedraaid. C: `vrouw` behandeld als persoon.
- Moment 2b, ja: de leerling denkt dat een variabele van waarde verandert, zoals in Python.
- Moment 3, B (`None`): denkt dat het patroon niet past. C (`{}`): vergeet dat X een waarde krijgt. D: het antwoord is een dictionary, geen lijst.
- Moment 4, A (1): denkt dat de motor stopt bij het eerste antwoord. B (2): Fenna gemist. D (8): alle feiten geteld.
- Moment 5, 5: alleen het eerste doel geteld. 8: alle feiten. 2: Fenna gemist.

**Slide 16, 4 minuten: werkblad opdracht 1.**

- 1a doe jij voor: "Alleen ouder(yara, mees) past. X is yara."
- 1b samen: eerst is K daan of fenna, dan blijft alleen fenna een vrouw. Help met een vraag, niet met het antwoord: "Wat weet je nu al?"
- 1c alleen. Na een minuut het aantal antwoorden op het wisbordje: dat is moment 5.

## Zelfstandig werken

**Slide 17, 10 minuten.** Begin pas als moment 5 goed ging; maak anders eerst 1c samen en houd zes minuten over. De slide noemt de routes. De eerste twee minuten werkt iedereen zonder hulp; daarna eerst de buur, dan jij. Computer opstarten en `logica.py` openen kost twee minuten.

| Opdracht | Soort | Inhoud | Basis | Verdieping |
| --- | --- | --- | --- | --- |
| 2a, 2b | vastzetting | Een vraag aanpassen tot de kleinkinderen; een vraag voor de moeder schrijven | in de les | overslaan |
| 2c | verdieping | Waarom `ouder(X, Y), ouder(Y, X)` niets geeft | in de les | in de les |
| 3a | vastzetting | Vier vragen voorspellen en op de computer controleren | in de les | in de les |
| 3b, 3c | synthese | Drie doelen; de functie `kleinkinderen_van` | huiswerk | huiswerk |
| 4a | verdieping | `past` voorspellen met de hand | extra | in de les |
| 4b, 4c | synthese | Broers en zussen; `ongelijk` toevoegen aan `zoek` | extra | huiswerk |
| 5 | verdieping | De lusversie naast de motor | huiswerk | huiswerk |
| 6 | synthese | Voorouders met recursie; `[{}]` en `[]` | extra | extra |

Huiswerk: basis ongeveer 25 minuten (3b, 3c, 5), verdieping ongeveer 45 minuten (3b, 3c, 4b, 4c, 5).

Wie bij moment 4 of 5 fout had, maakt eerst met jou 2a. Vaste vragen tijdens het rondlopen: "Welk gat staat in beide doelen?", "Welk woord staat nu op de plek van het gat?" en bij 3a: "Wat had je voorspeld?"

## Afsluiting (exit-ticket)

**Slide 18, 3 minuten.** Drie vragen op een briefje, met naam, inleveren bij de deur:

1. Wat geeft `ouder(sam, Y), vrouw(Y)`? (doel 1; Y = noor en Y = yara)
2. Schrijf een vraag die de grootouders van Daan vindt. (doel 2; `ouder(X, Y), ouder(Y, daan)`, X = sam)
3. Wat doe jij, en wat doet de motor? (doel 3; ik schrijf op wat waar is, de motor zoekt welke feiten passen)

Na de les: vraag 2 goed … %, `ouder(X, Y), ouder(Z, daan)` … %, anders … %. Dat laatste foute antwoord betekent dat de gedeelde variabele niet is aangekomen. Is minder dan 80% goed, begin J1.9 dan met één minuut over de grootouders van Daan.

**Slide 19, 1 minuut.** Vooruitblik: in J1.9 rekent de computer pas als het nodig is, en maak je functies die functies teruggeven.

## Differentiatie havo/vwo

- **Havo:** slaat deze les over. Havo kent het logische paradigma alleen als naam, uit J1.7 en J2.1.
- **Vwo basis:** vragen lezen en schrijven met een of twee doelen (opdracht 1 en 2), de motor draaien (3a) en de lusversie vergelijken (opdracht 5).
- **Vwo verdieping:** `past` met de hand (4a), de motor uitbreiden met `ongelijk` (4b en 4c).
- **Sneller klaar:** opdracht 6.
- **Meer steun nodig:** maak 1b en 1c samen met een klasgenoot en bekijk slide 8 nog eens.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Feit | feit | Iets wat waar is, als een lijst woorden | `ouder(sam, noor)` | `ouder(sam, X)` |
| Vraag | vraag | Patronen met gaten; de computer zoekt alle antwoorden | `ouder(sam, X)` | Een functie met invoer en uitvoer |
| Variabele | variabele | Een gat met in één antwoord overal dezelfde waarde | `X` in `ouder(X, mees)` | Een vakje dat van waarde verandert |
| Regel | regel | Twee of meer patronen die een variabele delen | `ouder(X, Y), ouder(Y, Z)` | Een los feit |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een variabele verandert van waarde, zoals in Python | "X wordt eerst noor, dan yara" | Teken elk antwoord als eigen ronde (slide 8) | Y heeft in één antwoord overal dezelfde waarde | Hypothese |
| Hoofdletter of kleine letter maakt niet uit | Schrijft `Sam` als vaste naam | Lees het bijschrift van slide 6 voor | Draai `vraag([["ouder", "Sam", "X"]])`: te veel antwoorden | Hypothese |
| De motor stopt bij het eerste antwoord | Moment 4, A | Laat eerst het aantal voorspellen (slide 8) | Slide 13: de lus loopt alle feiten af | Hypothese |
| De volgorde van de doelen bepaalt het antwoord | Denkt dat `vrouw(Y), ouder(X, Y)` iets anders geeft | Zeg de regel in gewone woorden (slide 4) | Draai beide: dezelfde antwoorden | Hypothese |
| Een regel is een functie met vaste invoer en uitvoer | Wil `grootouder(sam, Z)` "aanroepen" | Vraag in twee richtingen (slide 15) | Dezelfde regel werkt in beide richtingen | Hypothese |
| Onze motor is Prolog | "Dit is Prolog in Python" | Zeg dat dit de kern is | Echt Prolog kan veel meer, zoals regels die regels aanroepen | Hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- [logica.py](logica.py): de motor (ongeveer 50 regels, alleen Python). Zet het bij de leerlingen klaar en open het in je eigen editor voor slide 13.
- Computers met Python 3.11 of nieuwer (bijvoorbeeld Thonny) voor opdracht 3 tot en met 6; mag ook thuis. Opdracht 4c noemt een `KeyError`; die melding is op alle versies gelijk.
- Slide 3, 4, 6 en 8 zijn interactief en werken met klikken. Bedien ze in het venster dat de klas ziet, niet in de presentatorweergave. Het spoor op slide 6 en 8 volgt hetzelfde zoekalgoritme als `logica.py`.
- Achtergrond: echt Prolog (rond 1972) kan regels die regels aanroepen, lijsten in feiten en terugkeren bij een mislukte poging. Wie meer wil: SWI-Prolog (niet nodig voor deze les).
