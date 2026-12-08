# Lesplan J1.9: Hogere-ordefuncties en luie evaluatie

| | |
| --- | --- |
| **Code** | J1.9 |
| **Domein** | J Programmeerparadigma's, subdomein J1 Alternatief paradigma |
| **Eindtermen** | J1 (van het functionele paradigma de kenmerken beschrijven en er programma's in ontwikkelen: functies die functies krijgen of teruggeven, en luie evaluatie) |
| **Niveau** | alleen vwo; havo slaat deze les over. In het zelfstandig werken is er een basisroute en een verdiepingsroute |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | J1.8 Logisch programmeren: feiten en regels |
| **Volgende les** | geen: dit is de laatste vwo-les van thema J (J2.3 sluit het thema voor iedereen af) |
| **Voorkennis** | een functie als waarde meegeven aan `map` en `filter`, en `list(...)` eromheen om het resultaat te zien (J1.3, zie Aanname); een functie zonder bijwerkingen, en `print` als bijwerking (J1.2); functies met parameters en `return`, kaders die verdwijnen na `return` (D1.10, D1.11, D1.12); `while` (D1.7); `range` en `for` (D1.8, D1.14); een functie die zichzelf of andere functies aanroept (D1.28) |

**Aanname (nagekeken).** J1.3 bestond toen ik dit bouwde alleen als lege map. Bij het nakijken is J1.3 gelezen: het gebruikt `list(map(dubbel, ...))` en `list(filter(even, ...))` met benoemde functies en laat het `map`-object zonder `list` niet zien, zoals hier is aangenomen. Ik reken op: een functie als waarde meegeven (de naam zonder haakjes), `list(map(f, lijst))` en `list(filter(f, lijst))` met functies die met `def` zijn gemaakt, en dat de leerlingen weten dat `map` en `filter` een functie als argument krijgen. Ik reken er niet op dat J1.3 laat zien dat `map` en `filter` lui rekenen of dat het resultaat zonder `list` iets anders is; dat is het ontdekkingsmoment van deze les (slide 3 en 4). Als J1.3 dat wel al deed, wordt slide 3 een ophaalvraag en gaat het deck verder bij slide 5. Ik reken ook niet op `lambda` en gebruik alleen benoemde functies. J1.2 heeft zuivere functies en bijwerkingen behandeld; ik gebruik het woord bijwerking voor de `print` in `kwadraat`. Van J1.8 gebruik ik niets behalve dat het de vorige les is; het slot van J1.8 noemt J1.9 en belooft alleen "lui rekenen" en "functies die functies maken", en dat zijn de twee onderwerpen hier.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. **voorspellen** hoe vaak en in welke volgorde de functies van een luie keten van `map`, `filter` en `neem` worden aangeroepen (toepassen). Je laat het zien door het aantal aanroepen op te schrijven (controle 1 en 4, exit-ticket vraag 1);
2. een eigen luie reeks **schrijven** met `yield` (een generator) en er een aantal elementen uit halen (toepassen). Je laat het zien door `oneven()` te schrijven (exit-ticket vraag 2; controle 2 toetst of je de werking voorspelt);
3. een functie **schrijven** die een functie teruggeeft (zoals `groter_dan(grens)`) en die gebruiken in `map` of `filter` (toepassen). Je laat het zien door `kleiner_dan(grens)` te schrijven (exit-ticket vraag 3; controle 3 toetst of je de werking voorspelt).

Waarom dit ertoe doet: met lui rekenen werk je met reeksen die te groot of oneindig zijn, en je rekent alleen wat nodig is. Functies die functies maken zijn de bouwstenen van het functionele paradigma uit J1.2 en J1.3: samen bouw je programma's als een keten van kleine stappen zonder dat er iets verandert.

De doelen komen op slide 6, na de ontdekking. Dat is een bewuste keuze: de leerlingen zien eerst zelf dat `map` niet rekent, en pas daarna krijgt het een naam en een doel. De slide toont per doel het werkwoord en het criterium.

Vaste woorden in deze les: **lui rekenen** of **luie evaluatie** (pas rekenen als erom gevraagd wordt), **recept** (wat `map` en `filter` teruggeven, voor ze iets uitrekenen; in Python een iterator, dat woord laat ik weg), **luie reeks** en **generator** (een functie met `yield`), **`next`** (vraagt om het volgende element), **hogere-ordefunctie** (een functie die een functie krijgt of teruggeeft). Een **machine** is op slide 12 de functie die `groter_dan` teruggeeft, met de grens erin. Het Engelse woord closure noem ik één keer.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Vraag over `list(map(dubbel, ...))`, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4, 5 | Laat voorspellen wat het scherm toont, speelt de computer, geeft de naam | Voorspelt, kijkt, zegt wat er gebeurt |
| 0:11 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1, voordoen en controle 1 | 7, 8 | Speelt de keten van achteren naar voren, wisbordvraag | Voorspelt het aantal aanroepen, schrijft |
| 0:17 | Uitleg stap 2, voordoen en controle 2 | 9, 10 | Speelt `yield` stap voor stap, wisbordvraag | Zegt waar de functie staat, schrijft |
| 0:22 | Uitleg stap 3 en controle 3 | 11, 12, 13 | Laat zien hoe een functie een functie teruggeeft, wisbordvraag | Voorspelt `boven_10(30)`, schrijft |
| 0:28 | Naam | 14 | Zegt wat hogere orde betekent | Luistert, wijst aan in slide 7 |
| 0:29 | Begeleide inoefening en controle 4 | 15 | 1a en 1b op het bord, daarna loslaten | Werkblad opdracht 1 |
| 0:34 | Zelfstandig werken | 16 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 17, 18 | Exit-ticket, slotvraag | Vult briefje in |

Het langste stuk uitleg achter elkaar is stap 3 op slide 11 en 12: 5 minuten, met een voorspelling van de klas op slide 12, en daarna controle 3.

Optelling: 3 + 8 + 1 + 5 + 5 + 6 + 1 + 5 + 12 + 4 = 50 minuten.

Loopt de les uit: eerst vervalt slide 14 (de naam hogere orde zeg ik dan in het exit-ticket; scheelt een minuut). Daarna kort ik slide 5 in (de naam lui rekenen zeg ik bij slide 4; scheelt een minuut). Dan kort ik het zelfstandig werken in tot negen minuten: de basisroute doet 2a tot en met 2c, de verdieping 2c, 2d en 3b. Controle 1 tot en met 4 en het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit J1.3: wat staat er na `list(map(dubbel, [1, 2, 3]))`? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (`[2, 4, 6]`).
- Wie A (`[1, 2, 3]`) kiest, denkt dat `map` niets verandert.
- Wie C (6) kiest, verwart `map` met `sum` of `reduce`.
- Wie D (`[1, 4, 9]`) kiest, verwart `dubbel` met `kwadraat`.
- Tweede vraag, mondeling, uit D1.8 (een eerdere unit): "Wat print `for i in range(3): print(i * 2)`?" Drie regels: 0, 2 en 4. Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Wie dit niet kan nalopen, kan `telwerk` op slide 9 straks ook niet volgen; dan loop ik die langzamer na.
- Vervolgvraag, mondeling: "Waarom staat er `list()` omheen?" Ik laat een paar antwoorden komen en ga er niet op in: dat is precies waar de les over gaat.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | `map` rekent niet meteen, pas bij `next` (zelf ontdekt, daarna: lui rekenen) | Nog geen keten, geen `yield` |
| 1 | 7, 8 | In een keten vraagt elke stap aan de stap ervoor: alleen wat nodig is wordt gerekend | Geen woorden iterator of generator |
| 2 | 9, 10 | `yield` geeft terug en pauzeert: een eigen luie reeks, ook oneindig | Geen `send`, geen `yield from` |
| 3 | 11, 12, 13 | Een functie kan een functie teruggeven; die onthoudt de waarde waarmee hij gemaakt is | Geen `nonlocal`, geen `lambda` |
| 4 | 14 | De naam hogere-ordefunctie voor krijgen of geven | Geen vergelijking met andere talen |

**Verbinding:** op slide 4 wijs ik terug naar de opener (J1.3): de `list(...)` eromheen vraagt om het recept uit te rekenen, en op slide 14 vervangt `groter_dan(50)` de vaste `groter_dan_50` van slide 7 (van vorige les en weergave naar een flexibeler versie).

**Demo's (slide 4, 7, 9 en 12).** De klas voorspelt eerst. Bij slide 4 let ze op het moment waarop `reken` op het scherm komt, en een leerling verklaart waarom `list(m)` alleen `[9]` geeft. Bij slide 7 let ze op hoe vaak er "nee" komt voor er iets uitkomt, en een leerling verklaart waarom het geen miljoen aanroepen zijn. Bij slide 9 let ze op waar de functie staat na `yield`, en een leerling verklaart waarom `n` blijft staan. Bij slide 12 let ze op de grens in elke machine, en een leerling verklaart waarom dezelfde 30 twee antwoorden geeft.

**Ontdekken (slide 3, 4 en 5, 8 minuten).**

1. Slide 3 (2 minuten): voorspel wat het scherm toont. De `print` in `kwadraat` is een bijwerking (J1.2); daardoor zien we wanneer de functie draait. De meeste leerlingen kiezen A of B. Goed is C: alleen `klaar met map`.
2. Slide 4 (4 minuten): de computer wordt stap voor stap gespeeld. Bij elke klik vraag ik eerst wat er op het scherm komt. Klik 3: pas bij het eerste `next` draait `kwadraat`. De laatste klik is de verrassing: `list(m)` geeft alleen `[9]`, want 1 en 4 zijn al opgehaald.
3. Slide 5 (2 minuten): de naam. "Lui rekenen: alleen als het moet." Ik vraag: "In welke situatie wil je niet alles uitrekenen?" en bewaar de antwoorden voor slide 7.

Ik zeg tot slide 5 niets over lui rekenen of recept. Vragen die helpen: "Waarom staat dit hier al?" "Wanneer draait kwadraat?"

## Voordoen (hardop denken)

Ik loop de code regel voor regel na en zeg de waarden hardop (bij `kwadraat` het getal, bij `telwerk` de waarde van `n`). Haakt een leerling af (kan niet zeggen welk getal er nu wacht), dan ga ik terug naar de vorige klik en laat ik de leerling het getal aanwijzen.

**Slide 7, 4 minuten.** De keten `filter(groter_dan_50, map(kwadraat, range(1, 1_000_000)))` met `neem(reeks, 3)`. Eerst voorspellen: hoe vaak wordt `kwadraat` aangeroepen? Eén klik per getal.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "neem vraagt om het eerste element. filter vraagt aan map, map vraagt aan range: 1. kwadraat(1) is 1. Is 1 groter dan 50? Nee. Dus filter vraagt opnieuw." |
| 2 tot 7 | "Hetzelfde met 2, 3, 4, tot 7: 49, nog steeds niet groter dan 50." (de klas zegt "nee") |
| 8 | "8: kwadraat is 64. Groter dan 50: ja. Nu pas komt er iets uit: next 1 is klaar. Acht keer kwadraat voor één uitkomst." |
| 9, 10 | "9: 81, klaar. 10: 100, klaar. Drie uitkomsten, tien keer kwadraat." |

Ik wijs op de onderste regel: alles uitrekenen had 999 999 keer `kwadraat` gekost.

**Slide 9, 4 minuten.** `telwerk` met `yield`, één klik per stap.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "telwerk() draait nog niet. t is alleen een luie reeks." |
| 2, 3 | "Ik vraag om het volgende. Nu pas gaat telwerk draaien. n wordt 1." |
| 4 | "yield geeft 1 terug en pauzeert. Kijk naar het geheugen: n blijft staan. Bij een gewone functie verdween het kader na return." |
| 5 tot 7 | "Het volgende next gaat verder ná de yield. n was 1, wordt 2. Terug naar while True, weer yield: 2." |
| 8 tot 10 | "Hetzelfde voor 3. while True zou eindeloos duren, maar dat geeft niets: de functie loopt alleen zolang iemand om het volgende vraagt." |

## Begeleide inoefening en controle van begrip

Vijf controlemomenten (de voorkennisvraag op slide 2 telt niet mee). Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | `neem(reeks, 1)`: hoe vaak rekent `kwadraat`? | B (8) | 1 | Slide 7 opnieuw, klik 7 en 8; per klik: "Welk getal wacht nu?" |
| 2 | 10 | Drie keer `next(t)`: wat print de laatste regel? | C (3) | 2 | Slide 9 opnieuw vanaf klik 5; de klas zegt waar de functie nu staat |
| 3 | 13 | `boven_5 = groter_dan(5)`: wat printen `boven_5(5)` en `boven_5(9)`? | B (False True) | 3 | Slide 12 opnieuw; per klik: "Welke machine, welk getal?" |
| 4 | 15 | Wat komt uit `neem(map(kwadraat, filter(deelbaar_door(3), telwerk())), 3)`? (schrijven) | `[9, 36, 81]` | 1 en 3 | 1c nog één keer samen, van binnen naar buiten |

De goede letters wisselen: B (slide 2), C (slide 3), B (slide 8), C (slide 10), B (slide 13). Moment 4 is een lijst schrijven, geen letter.

**Begeleide inoefening (slide 15, 5 minuten), werkblad opdracht 1.**

- 1a, ik doe: `neem(map(maal(3), telwerk()), 4)`. Ik zeg: "telwerk geeft 1, 2, 3, 4. maal(3) is een machine die met 3 vermenigvuldigt: 3, 6, 9, 12."
- 1b, wij doen: `neem(filter(groter_dan(5), telwerk()), 2)`. "Welke getallen zijn groter dan 5? 6 en 7. Twee uitkomsten, dus stop." Antwoord `[6, 7]`.
- 1c, jij doet: de regel van slide 15, alleen. Na ongeveer anderhalve minuut de lijst op het wisbordje.

Wat de foute antwoorden betekenen:

- Moment 1, A (1): de leerling denkt dat één uitkomst één aanroep kost. C (10): onthoudt het getal van drie uitkomsten. D (1 000 000): denkt dat alles toch wordt uitgerekend.
- Moment 2, A (1): de leerling denkt dat elke `next` opnieuw begint. Dit is de belangrijkste fout: de functie onthoudt waar hij was. B (2): telt het aantal vorige aanroepen. D (4): geeft de waarde van `n` na het ophogen, niet de waarde die `yield` teruggaf.
- Moment 3, A: leest "groter dan" als "groter of gelijk aan". C: leest alles als niet waar. D: draait de twee getallen om.
- Moment 4, `[3, 6, 9]`: kwadraat vergeten. `[1, 4, 9]`: kwadraat voor het filter toegepast (de binnenste keten werkt eerst). `[9, 36, 81, 144]`: vier getallen in plaats van drie.

## Zelfstandig werken

**Slide 16, 12 minuten.** Alleen starten als moment 4 goed ging (ongeveer 80% heeft `[9, 36, 81]`). Anders eerst 1c nog één keer samen en de tijd inkorten tot negen minuten.

De instructie telt mee in de twaalf minuten en staat ook op de slide:

- Wat: basis opdracht 2, dan 3a; verdieping opdracht 2c, 2d, 3b en 3c.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp.
- Hoe lang: twaalf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee en geef geen cijfer. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 6.

| Opdracht | Soort | Inhoud | Basis | Verdieping | Minuten |
| --- | --- | --- | --- | --- | --- |
| 2a | vastzetting | Hoe vaak rekent `kwadraat` bij twee uitkomsten | in de les | overslaan | 2 |
| 2b, 2c | vastzetting | Wat toont `print(map(...))`, en een recept dat op is | in de les | 2c in de les | 3 |
| 2d | verdieping | Waarom `neem` stopt en `list` bij oneindig niet | in de les | in de les | 2 |
| 3a | vastzetting | `print` in `kwadraat` en tellen op de computer | in de les | overslaan | 5 (met opstarten) |
| 3b | synthese | Eigen generator `even()` | huiswerk | in de les | 5 |
| 3c | synthese | `fibonacci()` | huiswerk | in de les | 5 |
| 4a | synthese | `kleiner_dan(grens)` | huiswerk | huiswerk | 8 |
| 4b, 4c | synthese | `na_elkaar(f, g)` | extra | huiswerk | 15 |
| 5 | verdieping | Redeneren over lui rekenen: logbestand, `StopIteration`, wanneer het niet helpt | extra | huiswerk | 15 |
| 6 | synthese | `priemgetallen()` | extra | extra | 15 |

Basisroute in de les: 2a, 2b, 2c, 2d (7 minuten), dan 3a (5 minuten). Verdieping in de les: 2c en 2d (3 minuten), 3b (5 minuten) en 3c (5 minuten, mogelijk deels thuis). Computer starten en `lui.py` openen telt twee minuten mee binnen de 5 van 3a of 3b.

**Huiswerk:** basis ongeveer 20 minuten (3b, 3c, 4a), verdieping ongeveer 40 minuten (4a, 4b, 4c, 5), opdracht 6 voor wie meer wil.

Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Mijn vaste vragen: "Wie vraagt hier om het volgende element?" en "Waar staat de functie nu?" Over de aanpak vraag ik: "Hoe controleer je dat?" (bij 3b: met `neem`, kijk of de eerste getallen kloppen). Wie bij moment 3 of 4 onder de balk zat, werkt de eerste minuten met mij aan de makkelijkste opdracht, 1b, en gaat daarna zelfstandig verder met opdracht 2.

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Hoe vaak rekent `kwadraat` bij `neem(map(kwadraat, telwerk()), 2)`? (doel 1; antwoord: 2 keer, één per uitkomst)
2. Schrijf `oneven()`: 1, 3, 5, ... (doel 2; antwoord: `n = 1`, `while True:`, `yield n`, `n = n + 2`)
3. Schrijf `kleiner_dan(grens)`. (doel 3; antwoord: een functie met een binnenste `test(x)` die `x < grens` geeft en teruggeven van `test` zonder haakjes)
4. Wat snap je nog niet helemaal?

Na de les noteer ik per antwoord het percentage. Vraag 1: goed (2) … %, 1 000 000 of oneindig … %, anders … %. Vraag 2: goed … %, `return` in plaats van `yield` … %, anders … %. Vraag 3: goed … %, `test(x)` met haakjes teruggegeven … %. Dat zegt of `yield` is aangekomen. Er is geen volgende les over dit onderwerp. Is minder dan 80% goed bij vraag 2, dan krijgen die leerlingen hun briefje terug met de vraag "Waar staat de functie na een `yield`?" en loop ik slide 9 met hen na bij de eerstvolgende gelegenheid. Slide 18 is geen vooruitblik maar een slotvraag: "Waar rekent een programma te vroeg?" Dit is de laatste vwo-les van thema J.

## Differentiatie havo/vwo

- **Havo:** slaat deze les over (vwo-les).
- **Vwo basis:** een keten lezen en tellen (opdracht 1 en 2), tellen op de computer (3a), daarna thuis een eigen `yield`-reeks (3b) en `kleiner_dan` (4a).
- **Vwo verdieping:** `fibonacci()` (3c), `na_elkaar` (4b en 4c), redeneren over lui rekenen en `StopIteration` (opdracht 5).
- **Sneller klaar (beide):** opdracht 6, de priemgetallen.
- **Meer steun nodig:** opdracht 1b en 1c samen met een klasgenoot, en slide 7 en 9 nog eens.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Lui rekenen | lui rekenen | Pas rekenen als erom gevraagd wordt | `map(kwadraat, [1, 2, 3])` zonder `next` of `list` | Een lus die alles meteen uitrekent |
| Luie reeks | luie reeks | Een reeks waarvan elk element pas wordt gemaakt als iemand het vraagt | `telwerk()` met `yield` | Een lijst zoals `[1, 2, 3]` |
| Hogere-ordefunctie | hogere-ordefunctie | Een functie die een functie krijgt of teruggeeft | `map`, `filter`, `groter_dan` | `kwadraat` |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| `map` rekent meteen alles uit | Antwoord A of B op slide 3 | Eerst laten voorspellen vóór slide 4 | Slide 4: alleen `klaar met map`, pas bij `next` een `reken` | Hypothese |
| Een luie reeks kun je opnieuw gebruiken | Opdracht 2c: verwacht twee keer `[1, 4, 9]` | De laatste klik van slide 4 laten voorspellen | Slide 4, laatste klik: het recept is op; maak een nieuwe `map` | Hypothese |
| `return` en `yield` zijn hetzelfde | Gebruikt `return n` in `even()` | Zeggen "`return` stopt, `yield` pauzeert" (slide 9) | Slide 9: `yield` pauzeert, `return` stopt voorgoed | Hypothese |
| Elke `next` begint opnieuw | Moment 2, antwoord A | Bij slide 9 vragen "Waar staat de functie nu?" | Slide 9, klik 5 tot en met 7: de functie gaat verder ná de `yield`, `n` blijft | Hypothese |
| `return test()` in plaats van `return test` | Exit-ticket vraag 3 | Zeggen "zonder haakjes geef je de functie zelf" (slide 11) | Slide 11: zonder haakjes geef je de functie zelf | Hypothese |
| Lui rekenen is altijd sneller | Zegt dit bij opdracht 5c | Opdracht 5c laten maken vóór ik er iets over zeg | Opdracht 5c: bij een som van de hele reeks moet toch alles | Hypothese |
| `groter_dan(50)` geeft een getal terug | Wil `groter_dan(50) + 1` doen | De machine tekenen (slide 12) | Slide 12: het is een machine; roep hem aan met een getal | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- J1.9` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- [lui.py](lui.py): `kwadraat`, `groter_dan_50`, `neem`, `telwerk`, `groter_dan`, `maal` en `deelbaar_door`. Draait met alleen Python, zonder installatie of internet. Zet het bestand bij de leerlingen klaar.
- Wisbordjes en stiften (de controlemomenten), briefjes voor het exit-ticket (de doelen 1 tot en met 3).
- Computers met Python 3.11 of nieuwer (bijvoorbeeld Thonny) voor opdracht 3, 4, 5 en 6 (mag ook als huiswerk).
- Slide 7 en 12 gebruiken de onderdelen `PijplijnSpoor` (dient doel 1) en `FabriekSpoor` (dient doel 3) in `components/`: het eerste rekent de tabel zelf uit, het tweede is een vaste beeldreeks. Slide 4 en 9 gebruiken de gedeelde `CodeSpoor` (dient de ontdekking vóór doel 1, en doel 2).
- Foutmelding in opdracht 5b: `StopIteration` (zonder tekst erachter). Dit is hetzelfde in Python 3.11 en nieuwer en in oudere versies.
- `<map object at 0x...>` (opdracht 2b): het adres verschilt per computer.
