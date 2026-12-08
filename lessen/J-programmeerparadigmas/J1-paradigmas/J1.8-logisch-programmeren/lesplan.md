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

Aan het eind van deze les kan de leerling:

1. een vraag met een of twee variabelen aan een lijst feiten **beantwoorden** en alle antwoorden met de hand vinden (toepassen). Je laat het zien door alle antwoorden op te schrijven (controle 1 en 5, exit-ticket vraag 1);
2. een regel **opstellen** als twee of meer vragen die een variabele delen (grootouder, moeder, dochter), en daarmee een antwoord vinden dat in de feiten niet staat (toepassen). Je laat het zien door de vragen met de gedeelde variabele op te schrijven (controle 2, exit-ticket vraag 2);
3. **voorspellen** wat `past` en `vraag` teruggeven in een kleine Prolog-achtige motor in Python (toepassen). Je laat het zien door de uitkomst op te schrijven (controle 3 en 4) en in één zin te zeggen wat de programmeur opschrijft en wat de motor doet (exit-ticket vraag 3).

Waarom dit ertoe doet: dit is een heel andere manier van programmeren dan de lussen en functies uit D1. Je schrijft niet op hoe de computer iets doet, maar wat waar is. Dezelfde gedachte zit in databasevragen en in veel kennissystemen. Het is ook de eerste keer dat leerlingen een eigen programma lezen dat zelf zoekt, in plaats van een programma dat doet wat de leerling opschrijft.

De doelen komen op slide 5, na de ontdekking. Dat is een bewuste keuze: de leerlingen bedenken eerst zelf een regel voor "grootouder", en pas daarna krijgt dat de naam regel. De slide toont per doel het werkwoord en het criterium.

Vaste woorden in deze les: **feit** (een lijst woorden, bijvoorbeeld `ouder(sam, noor)`), **vraag** (een of meer patronen), **patroon** (een feit waarin een gat mag staan), **variabele** (een woord met een hoofdletter: een gat dat de computer invult, met overal dezelfde waarde), **antwoord** (een dictionary met de waarden van de variabelen), **regel** (twee of meer patronen die een variabele delen) en **motor** (de Python-functies `past`, `zoek` en `vraag`). Een doel is één patroon van een vraag. Het woord paradigma gebruik ik zoals in J1.1.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Vraag over `ouders[1][0]`, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4 | Laat acht feiten zien, laat een regel verzinnen | Beantwoordt a tot en met d in tweetallen |
| 0:11 | Leerdoelen | 5 | Benoemt de drie doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1 en controle 1 | 6, 7 | Speelt de computer bij `ouder(sam, X)`, wisbordvraag | Voorspelt, zegt "past" of "past niet", schrijft |
| 0:17 | Uitleg stap 2, voordoen en controle 2 | 8, 9 | Speelt de computer bij twee vragen met een gedeelde variabele, wisbordvraag | Voorspelt het aantal antwoorden, schrijft |
| 0:22 | Uitleg stap 3a, voordoen en controle 3 | 10, 11, 12 | Laat de lijsten zien, doet `past` voor, wisbordvraag | Zegt welke zin bij welke regel hoort, schrijft |
| 0:28 | Uitleg stap 3b en controle 4 | 13, 14 | Laat `zoek` zien en draait `logica.py`, wisbordvraag | Wijst basisgeval en stap aan, schrijft |
| 0:31 | Paradigma | 15 | Zegt wat de programmeur doet en wat de motor doet | Luistert, reageert op de omgekeerde vraag |
| 0:32 | Begeleide inoefening en controle 5 | 16 | 1a op het bord, daarna loslaten | Werkblad opdracht 1 |
| 0:36 | Zelfstandig werken | 17 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 18, 19 | Exit-ticket, vooruitblik | Vult briefje in |

Het langste stuk uitleg achter elkaar is stap 1 op slide 6: 4 minuten, met een voorspelling van de klas, en daarna controle 1.

Optelling: 3 + 8 + 1 + 5 + 5 + 6 + 3 + 1 + 4 + 10 + 4 = 50 minuten.

Loopt de les uit: eerst vervalt slide 15 (de zin zeg ik dan in het exit-ticket; scheelt een minuut). Daarna kort ik het zelfstandig werken in tot zes minuten: de basisroute doet dan alleen opdracht 2a en 2b, de verdieping 2c en 3a. Controle 1 tot en met 4 en het exit-ticket sla ik nooit over. Loopt slide 11 uit, dan laat ik `zoek` (slide 13) alleen zien en draai ik het live in `logica.py`, zonder de klikken.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit D1.13 en D1.17: `ouders = [["sam", "noor"], ["noor", "daan"], ["yara", "mees"]]`, wat staat er na `print(ouders[1][0])`? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: C (noor).
- Wie A (sam) kiest, leest `[0]` en dan weer `[0]`, of telt vanaf 1.
- Wie B (daan) kiest, neemt de twee indexen in omgekeerde volgorde.
- Wie D (yara) kiest, telt het tweede paar als het derde.
- Vervolgvraag, mondeling, uit D1.13 (een eerdere unit): "Wat is `ouders[2]`?" Het hele paar `["yara", "mees"]`. Deze lijst met lijstjes is straks de manier waarop de motor feiten bewaart. Ik wacht minstens drie seconden en kies de leerling met een naamstokje.
- Een fout antwoord op de traceervraag zegt dat de leerling de twee indexen nog niet van links naar rechts leest. Zo iemand kan `past` op slide 11 straks niet volgen; dan teken ik eerst de lijst met lijstjes en loop ik `ouders[1][0]` stap voor stap na.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | Uit feiten volgt iets wat niemand opschreef: een regel (zelf ontdekt) | Geen variabelen, geen code |
| 1 | 6, 7 | Een vraag heeft een gat (variabele); de computer probeert elk feit | Maar één variabele per vraag |
| 2 | 8, 9 | Twee vragen delen een variabele: dat is de regel | Regels die andere regels aanroepen |
| 3a | 10, 11, 12 | Feiten en vragen zijn lijsten met woorden; `past` vult gaten in | Geen structuren in feiten, geen `ongelijk` |
| 3b | 13, 14 | `zoek` probeert alle feiten bij alle doelen (recursie) | Geen uitleg over de volgorde van het zoeken en terugkeren |
| 4 | 15 | Jij schrijft wat waar is, de motor zoekt hoe | Geen vergelijking met alle paradigma's |

**Verbinding:** op slide 11 sluit ik de feiten als lijst met lijstjes aan op de opener (D1.17), en op slide 13 zeg ik dat `zoek` dezelfde recursie met een basisgeval en een stap is als in D1.28 (van een eerdere unit naar deze les).

**Demo's (slide 6 en 8).** De klas voorspelt eerst. Bij slide 6 let ze op welk woord op de plek van het gat komt bij elk feit dat past, en een leerling verklaart waarom `ouder(sam, yara)` past en `vrouw(noor)` niet. Bij slide 8 let ze op `Y`, dat in elk antwoord overal dezelfde waarde heeft, en een leerling verklaart waarom er bij Daan geen antwoord is.

**Ontdekken (slide 3 en 4, 8 minuten).**

1. Slide 3: acht feitenkaarten. In tweetallen werkblad ontdekken a en b (twee minuten). Dit is bijna niets: kinderen van Sam, ouder van Mees. Het zijn de eerste twee vragen aan een feitenlijst.
2. Slide 4: "Wie is grootouder van Mees?" Niemand schreef het op. Werkblad c en d, in tweetallen, drie minuten. Ik laat twee tweetallen hun redenering hardop zeggen.
3. Klik 1: de twee feiten (`ouder(sam, yara)` en `ouder(yara, mees)`) lichten op. "Wat hebben ze gemeen?" Yara staat in allebei.
4. Klik 2: de regel in gewone woorden. Ik zeg: "Jullie hebben net een programma geschreven." Nu pas heet het een regel.

Ik zeg tot klik 2 niets over variabelen. Vragen die helpen: "Waar zit de schakel?" "Werkt jouw regel ook voor Noor en Daan?"

## Voordoen (hardop denken)

Ik loop de code en de vragen regel voor regel na en zeg de waarden hardop (bij `past` het patroon, het feit en het antwoord tot nu toe). Haakt een leerling af (kan niet zeggen welk woord op de plek van het gat staat), dan ga ik terug naar slide 6 en laat ik de leerling bij één feit het gat aanwijzen.

**Slide 8, 4 minuten.** De vraag `ouder(X, Y), ouder(Y, Z)` op de standaardfeiten. Eerst voorspellen: hoeveel antwoorden? Drie. Eén klik per ronde (een ronde is: één doel aan alle feiten voorleggen).

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Twee doelen achter elkaar. Y staat in allebei. Dat is de schakel van net: Yara." |
| 1 | "Eerste doel: ouder(X, Y). Alle vijf de ouder-feiten passen. Bij elk feit vul ik X en Y in. De vrouw-feiten doen niet mee." |
| 2 | "Neem het eerste antwoord: X is sam, Y is noor. Nu weet ik wat Y is, dus het tweede doel wordt ouder(noor, Z). Wie heeft noor als ouder? Daan en fenna. Twee antwoorden." |
| 3 | "Tweede antwoord: Y is yara. Tweede doel: ouder(yara, Z). Mees. Eén antwoord." |
| 4 | "Y is daan. ouder(daan, Z): niemand. Geen antwoord." |
| 5 | "Y is fenna: niemand." |
| 6 | "Y is mees: niemand. Drie antwoorden. Niemand heeft grootouder uitgelegd aan de computer: de regel is de twee vragen samen." |

Ik benoem: een variabele is hier geen vakje dat verandert (zoals in Python), maar een gat dat in één antwoord overal dezelfde waarde heeft.

**Slide 11, 3 minuten.** `past(["ouder", "sam", "X"], ["ouder", "sam", "noor"], {})`, één klik per codestuk. Ik loop de zinnen door:

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Een patroon van drie woorden past niet op een feit van twee woorden. Dan meteen None." |
| 2 | "Ik maak een kopie van het antwoord tot nu toe. Zo blijft het oude antwoord heel, ook als dit feit niet past." |
| 3 | "Loop woord voor woord door het patroon. Woord ouder, dan sam, dan X." |
| 4 | "Een variabele zonder waarde, zoals X? Dan vul ik het woord van het feit in: X is noor." |
| 5 | "Een variabele vervang ik door zijn waarde. Bij ouder en sam gebeurt niets." |
| 6 | "Komt het woord overeen met het woord uit het feit? Zo niet: past niet." |
| 7 | "Alle woorden gehad zonder fout: geef het nieuwe antwoord terug, X is noor." |

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Welke antwoorden geeft `ouder(X, daan)`? | B (X = noor) | 1 | Slide 6 opnieuw vanaf klik 3, bij elk feit: "Welk woord staat op de plek van het gat?" |
| 2 | 9 | Welke vraag vindt de dochters van Noor? | D (`ouder(noor, K), vrouw(K)`) | 2 | Schakel tekenen op het bord, slide 8 klik 2 opnieuw |
| 3 | 12 | Wat geeft `past(["ouder","sam","X"], ["ouder","sam","noor"], {})` terug? | A (`{"X": "noor"}`) | 3 | Slide 11 opnieuw vanaf klik 4 |
| 4 | 14 | Hoeveel antwoorden geeft `vraag([["vrouw","X"]])`? | C (3) | 3 | Slide 6 klik 1 tot en met 8, tel de "past" |
| 5 | 16 | Hoeveel antwoorden geeft `ouder(X, Y), vrouw(Y)`? (schrijven, niet kiezen) | 3 | 1 en 2 | 1c nog één keer samen, doel voor doel |

**Begeleide inoefening (slide 16, 4 minuten), werkblad opdracht 1.**

- 1a, ik doe: `ouder(X, mees)`. Ik zeg: "Alleen ouder(yara, mees) past. X is yara."
- 1b, wij doen: `ouder(noor, K), vrouw(K)`. Eerst K is daan of fenna, dan welke een vrouw is: fenna.
- 1c, jij doet: `ouder(X, Y), vrouw(Y)`. Na één minuut: aantal antwoorden op het wisbordje.

Wat de foute antwoorden betekenen:

- Moment 1, A (sam): de leerling geeft de grootouder, twee schakels in plaats van één. C (noor en fenna): het gat staat op de verkeerde plek, dat zijn de kinderen van Noor. D (geen antwoord): `ouder(noor, daan)` over het hoofd gezien.
- Moment 2, A: het tweede doel controleert Noor zelf, de gedeelde variabele ontbreekt. B: `ouder` omgedraaid, dat zijn de ouders van Noor. C: `vrouw` als persoon behandeld.
- Moment 3, B (`None`): de leerling denkt dat het patroon niet past. C (`{}`): vergeet dat X een waarde krijgt. D (lijst): het antwoord is een dictionary met X als sleutel.
- Moment 4, A (1): de leerling stopt bij het eerste passende feit, de lus gaat door. B (2): Fenna gemist. D (8): alle feiten geteld, niet de feiten die passen.
- Moment 5, 5: alleen het eerste doel geteld. 8: alle feiten. 2: Fenna gemist.

## Zelfstandig werken

**Slide 17, 10 minuten.** Alleen starten als moment 5 goed ging (ongeveer 80% heeft 3). Anders eerst 1c nog één keer samen en de tijd inkorten tot zes minuten.

De instructie telt mee in de tien minuten en staat ook op de slide:

- Wat: basis opdracht 2, dan 3a; verdieping opdracht 2c, 3a en 4a.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp.
- Hoe lang: tien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee en geef geen cijfer. Alles met een computer mag huiswerk zijn.
- Klaar: opdracht 6.

| Opdracht | Soort | Inhoud | Basis | Verdieping | Minuten |
| --- | --- | --- | --- | --- | --- |
| 2a | vastzetting | Vraag voor kleinkinderen van Sam | in de les | overslaan | 2 |
| 2b | vastzetting | Vraag voor de moeder van Daan | in de les | overslaan | 2 |
| 2c | verdieping | Waarom `ouder(X, Y), ouder(Y, X)` niets geeft | in de les | in de les | 1 |
| 3a | vastzetting | Vier vragen voorspellen en op de computer controleren | in de les | in de les | 5 (met opstarten) |
| 4a | verdieping | `past` voorspellen met de hand | extra | in de les | 3 |
| 3b, 3c | synthese | Drie doelen; functie `kleinkinderen_van` | huiswerk | huiswerk | 12 |
| 4b | synthese | `ongelijk` toevoegen aan `zoek` | extra | huiswerk | 20 |
| 5 | verdieping | Lusversie tegenover de motor | huiswerk | huiswerk | 12 |
| 6 | synthese | Voorouders met recursie, en `[{}]` tegenover `[]` | extra | extra | 15 |

Basisroute in de les: 2a, 2b, 2c (5 minuten), dan 3a (5 minuten). Verdieping in de les: 2c (1 minuut), 3a (5 minuten), 4a (3 minuten); wie 3a niet af krijgt, doet de rest thuis. Computer starten en `logica.py` openen telt twee minuten mee binnen de vijf van 3a.

**Huiswerk:** basis ongeveer 25 minuten (3b, 3c, 5), verdieping ongeveer 45 minuten (3b, 3c, 4b, 5), opdracht 6 voor wie meer wil.

Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Mijn vaste vragen: "Welk gat staat in beide doelen?" en "Welk woord staat nu op de plek van het gat?" Over de aanpak vraag ik: "Hoe controleer je dat?" (bij 3a: voorspel eerst, draai dan en vergelijk). Wie bij moment 4 of 5 onder de balk zat, werkt de eerste minuten met mij aan de makkelijkste opdracht, 2a, en gaat daarna zelfstandig verder.

## Afsluiting (exit-ticket)

**Slide 18, 3 minuten, daarna 1 minuut voor slide 19.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Wat geeft `ouder(sam, Y), vrouw(Y)`? (doel 1; antwoord: Y = noor en Y = yara)
2. Schrijf een vraag die de grootouders van Daan vindt. (doel 2; antwoord: `ouder(X, Y), ouder(Y, daan)`, X = sam)
3. Wat doe jij, en wat doet de motor? (doel 3; antwoord: ik schrijf feiten en regels op, dus wat waar is; de motor zoekt uit welke feiten bij elkaar passen)

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … %. Vraag 2: goed … %, `ouder(X, Y), ouder(Z, daan)` … %, anders … %. Vraag 3: goed … %, fout … %. Dat zegt of de gedeelde variabele is aangekomen: schrijft een leerling `ouder(X, Y), ouder(Z, daan)`, dan is de schakel niet gelegd. Is minder dan 80% goed bij vraag 2, dan besteed ik aan het begin van J1.9 één minuut aan de gedeelde variabele, met de vraag voor de grootouders van Daan op het bord.

Slide 19 is de vooruitblik: tot nu toe waren er feiten en regels. In J1.9 rekent de computer pas als het nodig is, en maken we functies die functies teruggeven. Die twee ideeën heb ik daar echt in de les staan.

## Differentiatie havo/vwo

- **Havo:** slaat deze les over (vwo-les). Havo ziet het logische paradigma alleen als naam, als de lessen J1.7 en J2.1 het noemen.
- **Vwo basis:** vragen lezen en schrijven met één en twee doelen (opdracht 1 en 2), de motor draaien en voorspellen (3a), en de lusversie vergelijken (opdracht 5).
- **Vwo verdieping:** `past` met de hand naspelen (4a), de motor uitbreiden met `ongelijk` (4b) en een recursieve functie `voorouders` (opdracht 6).
- **Sneller klaar (beide):** opdracht 6.
- **Meer steun nodig:** opdracht 1b en 1c samen met een klasgenoot, en slide 8 nog eens.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Feit | feit | Iets wat waar is, als een lijst woorden | `ouder(sam, noor)` | `ouder(sam, X)` |
| Vraag | vraag | Een of meer patronen met gaten waarvan de computer alle antwoorden zoekt | `ouder(sam, X)` | Een functie met invoer en uitvoer |
| Variabele | variabele | Een woord met een hoofdletter: een gat met overal dezelfde waarde in één antwoord | `X` in `ouder(X, mees)` | Een vakje dat van waarde verandert |
| Regel | regel | Twee of meer patronen die een variabele delen | `ouder(X, Y), ouder(Y, Z)` | Een los feit |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een variabele is een vakje dat van waarde verandert (zoals in Python) | Leerling zegt "X wordt eerst noor, dan yara" in één antwoord | Elk antwoord als eigen ronde tekenen (slide 8) | Slide 8: Y is in één antwoord overal dezelfde waarde; elk antwoord is een eigen ronde | Hypothese |
| Hoofdletter en kleine letter maken niet uit | Leerling schrijft `Sam` in een vraag en wil een vaste naam | Het onderschrift van slide 6 hardop zeggen | Slide 6, onderschrift: de hoofdletter is het gat. Laat live `vraag([["ouder", "Sam", "X"]])` draaien: het geeft ongewenste antwoorden | Hypothese |
| De motor stopt bij het eerste antwoord | Moment 4, antwoord A | Eerst laten voorspellen hoeveel antwoorden (slide 8) | Slide 13: de lus loopt door tot alle feiten bekeken zijn | Hypothese |
| Volgorde van de doelen bepaalt het antwoord | Leerling zegt dat `vrouw(Y), ouder(X, Y)` iets anders geeft | De regel in gewone woorden zeggen (slide 4) | Beide volgordes draaien: dezelfde antwoorden, mogelijk in een andere volgorde | Hypothese |
| Een regel is een functie met een uitvoer en invoer | Leerling wil `grootouder(sam, Z)` "aanroepen" | Dezelfde regel in twee richtingen vragen (slide 15) | Slide 15: dezelfde regel vraagt in beide richtingen, er is geen vaste in- en uitvoer | Hypothese |
| Onze motor is Prolog | Leerling zegt "dit is Prolog in Python" | Bij de start zeggen dat de motor de kern is | Zeg het eerlijk: dit is de kern van het idee. Echt Prolog kan veel meer (regels die regels aanroepen, lijsten, terugkeren bij een fout) | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- J1.8` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- [logica.py](logica.py): de motor van deze les (dient doel 3), ongeveer 50 regels, draait met alleen Python (geen installatie, geen internet). Zet het bestand bij de leerlingen klaar; ze hoeven het niet over te typen. Opdracht 4b past het bestand aan.
- Wisbordjes en stiften (de controlemomenten), briefjes voor het exit-ticket (de doelen 1 tot en met 3).
- Computers met Python 3.11 of nieuwer (bijvoorbeeld Thonny) voor opdracht 3, 4, 5 en 6 (mag ook als huiswerk).
- Slide 6 en 8 zijn klikgestuurd (`VraagSpoor`, in `components/`): ze rekenen het spoor zelf uit met hetzelfde zoekalgoritme als `logica.py` (dient doel 1 en 2). Slide 3 en 4 gebruiken `FeitenKaarten` (dient de ontdekking vóór doel 2).
- De motor is klein en klopt voor wat hij doet, maar er is veel weggelaten. Echt Prolog (ontstaan rond 1972) heeft ook regels die andere regels aanroepen, lijsten in feiten en terugkeren bij een mislukte poging. Wie meer wil, kan SWI-Prolog proberen (niet nodig voor deze les).
- Foutmeldingen: de les toont er geen. Opdracht 4b noemt een `KeyError`; die tekst is hetzelfde op alle versies vanaf Python 3.

**Aanname over de buurlessen.** J1.1 heeft het woord paradigma geïntroduceerd en het verschil tussen stappen opschrijven (imperatief) en andere manieren van denken; ik leg dat in een zin uit op slide 15 voor als het niet hangt. J1.7 laat één probleem in drie paradigma's zien; of daar logisch programmeren bij zit, weet ik niet, de les werkt ook als dat niet zo is. Van J1.9 heb ik alleen de titel (Hogere-ordefuncties en luie evaluatie); ik beloof er op slide 19 alleen die twee onderwerpen aan.
