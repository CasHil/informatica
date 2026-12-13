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

**Aansluiting.** De klas kent uit J1.3 `list(map(f, lijst))` en `list(filter(f, lijst))` met benoemde functies, maar heeft nog niet gezien dat `map` lui rekent: dat is de ontdekking van deze les. `lambda` komt niet voor. Uit J1.2 kent de klas het woord bijwerking; de `print` in `kwadraat` is er een.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. **voorspellen** hoe vaak en in welke volgorde de functies van een luie keten van `map`, `filter` en `neem` worden aangeroepen (toepassen). Je laat het zien door het aantal aanroepen op te schrijven.
2. een eigen luie reeks **schrijven** met `yield` en er een aantal elementen uit halen (toepassen). Je laat het zien door `oneven()` te schrijven.
3. een functie **schrijven** die een functie teruggeeft, zoals `groter_dan(grens)`, en die gebruiken in `map` of `filter` (toepassen). Je laat het zien door `kleiner_dan(grens)` te schrijven.

De doelen komen op slide 6, na de ontdekking: de klas ziet eerst zelf dat `map` niet meteen rekent.

Vaste woorden: **lui rekenen** (pas rekenen als erom gevraagd wordt), **recept** (wat `map` en `filter` teruggeven voordat ze rekenen; het woord iterator laat je weg), **luie reeks** (een functie met `yield`; het woord generator noem je één keer), **`next`** (vraagt om het volgende element), **hogere-ordefunctie** (krijgt of geeft een functie) en **machine** (op slide 12: de functie die `groter_dan` teruggeeft, met de grens erin).

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over `list(map(dubbel, ...))` | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Laat voorspellen, speelt de computer, geeft de naam | Voorspelt, kijkt |
| 0:11 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:12 | Voordoen: een keten | 7 en 8 | Speelt de keten getal voor getal, wisbordvraag | Voorspelt het aantal aanroepen |
| 0:17 | Voordoen: `yield` | 9 en 10 | Speelt `telwerk` stap voor stap, wisbordvraag | Zegt waar de functie staat |
| 0:22 | Uitleg: functie als uitkomst | 11 tot 13 | `groter_dan` en de machines, wisbordvraag | Voorspelt `boven_10(30)` |
| 0:28 | Naam | 14 | Hogere orde | Wijst het aan in slide 7 |
| 0:29 | Begeleide inoefening | 15 | 1a voor, 1b samen, 1c alleen | Werkblad opdracht 1 |
| 0:34 | Zelfstandig werken | 16 | Loopt rond, begint bij wie twijfelde | Werkblad, eigen route |
| 0:46 | Afsluiting | 17 en 18 | Exit-ticket, slotvraag | Vult het briefje in |

Het langste stuk uitleg achter elkaar is `groter_dan` op slide 11 en 12: 5 minuten, met een voorspelling op slide 12.

> **Loopt de les uit?** Sla slide 14 over en noem het woord hogere orde bij het exit-ticket. Noem de naam lui rekenen al op slide 4 en sla slide 5 over. Kort het zelfstandig werken in tot negen minuten. Sla controle 1 tot en met 4 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Wat staat er na `list(map(dubbel, [1, 2, 3]))`? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (`[2, 4, 6]`).
- A: denkt dat `map` niets verandert.
- C (6): verwart `map` met `sum`.
- D: verwart `dubbel` met `kwadraat`.

Vraag daarna mondeling: "Wat print `for i in range(3): print(i * 2)`?" (0, 2 en 4). Wie dat niet kan nalopen, kan `telwerk` op slide 9 ook niet volgen; loop die dan langzamer na. Vraag ten slotte: "Waarom staat er `list()` omheen?" Laat een paar antwoorden komen en ga er niet op in: daar gaat de les over.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | `map` rekent pas bij `next`: lui rekenen | Een keten, `yield` |
| 1 | 7 en 8 | In een keten wordt alleen gerekend wat nodig is | De woorden iterator en generator |
| 2 | 9 en 10 | `yield` geeft terug en pauzeert: een eigen luie reeks | `send`, `yield from` |
| 3 | 11 tot 13 | Een functie geeft een functie terug, die de grens onthoudt | `nonlocal`, `lambda` |
| 4 | 14 | De naam hogere-ordefunctie | Andere talen |

**Slides 3 tot 5, 8 minuten.** Zeg tot slide 5 niets over lui rekenen of een recept.

1. Slide 3 (2 minuten): de klas voorspelt wat het scherm toont (werkblad Ontdekken a). De meeste leerlingen kiezen A of B; goed is C.
2. Slide 4 (4 minuten): vraag bij elke klik eerst wat er op het scherm komt. Bij klik 3 draait `kwadraat` pas, door het eerste `next`. De laatste klik verrast: `list(m)` geeft alleen `[9]`.
3. Slide 5 (2 minuten): de naam. Vraag: "Wanneer wil je niet alles uitrekenen?" Bewaar de antwoorden voor slide 7.

Helpende vragen: "Waarom staat dit hier al?" en "Wanneer draait `kwadraat`?"

**Slide 11, 2 minuten.** `groter_dan(grens)` maakt binnenin een functie `test` en geeft die terug. Zeg bij klik 3: "Geen haakjes: ik geef de functie zelf, niet de uitkomst." Vraag aan het eind: "De aanroep `groter_dan(50)` is klaar. Hoe weet `test` dan nog dat het 50 was?" Laat gokken; slide 12 geeft het antwoord.

**Slide 12, 3 minuten.** Laat eerst voorspellen wat `boven_10(30)` geeft. Klik dan. Na klik 5: "Hetzelfde getal, een andere machine, een ander antwoord." Zeg het woord closure één keer.

**Slide 14, 1 minuut.** `map` en `filter` krijgen een functie, `groter_dan` geeft er een: allebei hogere orde. Wijs terug naar slide 7: `groter_dan_50` kan nu `groter_dan(50)` worden. Stel dan moment 3b: is `kwadraat` een hogere-ordefunctie?

## Voordoen (hardop denken)

**Slide 7, 4 minuten.** De keten `filter(groter_dan_50, map(kwadraat, range(1, 1_000_000)))` met `neem(reeks, 3)`. Laat eerst voorspellen hoe vaak `kwadraat` draait. Eén klik per getal.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "neem vraagt om het eerste element. filter vraagt het aan map, map aan range: 1. Kwadraat 1. Groter dan 50? Nee. Dus vraagt filter opnieuw." |
| 2 tot 7 | "Hetzelfde met 2, 3, 4, tot 7: 49, nog steeds niet groter dan 50." De klas zegt "nee". |
| 8 | "8: kwadraat 64. Groter dan 50: ja. Nu pas komt er iets uit. Acht keer kwadraat voor één uitkomst." |
| 9 en 10 | "9: 81. 10: 100. Drie uitkomsten, tien keer kwadraat." |

Wijs op de onderste regel: alles uitrekenen had 999 999 keer `kwadraat` gekost.

**Slide 9, 4 minuten.** `telwerk` met `yield`. Zeg vooraf: "`return` stopt een functie voorgoed. `yield` pauzeert hem."

| Klik | Wat je zegt |
| --- | --- |
| 1 | "telwerk() draait nog niet. t is alleen een luie reeks." |
| 2 en 3 | "Ik vraag om het volgende. Nu pas gaat telwerk draaien. n wordt 1." |
| 4 | "yield geeft 1 terug en pauzeert. Kijk: n blijft staan. Bij een gewone functie verdween het kader na return." |
| 5 tot 7 | "Het volgende next gaat verder ná de yield, niet bij regel 2. n wordt 2, en weer yield: 2." |
| 8 tot 10 | "Hetzelfde voor 3. while True duurt eindeloos, maar de functie loopt alleen zolang iemand om het volgende vraagt." |

Kan een leerling niet zeggen welk getal er nu wacht, ga dan een klik terug en laat de leerling het aanwijzen.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | `neem(reeks, 1)`: hoe vaak rekent `kwadraat`? | B (8) | 1 | Slide 7, klik 7 en 8: "Welk getal wacht nu?" |
| 2 | 10 | Drie keer `next(t)`: wat print de laatste regel? | C (3) | 2 | Slide 9 vanaf klik 5: waar staat de functie nu? |
| 3 | 13 | Wat print `boven_5(5), boven_5(9)`? | B (False True) | 3 | Slide 12: "Welke machine, welk getal?" Daarna `boven_10(10)` |
| 3b | 14 | Is `kwadraat` een hogere-ordefunctie? (ja of nee) | Nee, hij krijgt geen functie en geeft er geen terug | 3 | Slide 12 en 14: een hogere-ordefunctie krijgt of geeft een functie |
| 4 | 15 | Welke lijst geeft werkblad 1c? | `[9, 36, 81]` | 1 en 3 | Maak 1c samen, van binnen naar buiten |

Wat een fout antwoord betekent:

- Moment 1, A (1): denkt dat één uitkomst één aanroep kost. C (10): onthoudt het getal van slide 7. D: denkt dat alles toch wordt uitgerekend.
- Moment 2, A (1): denkt dat elke `next` opnieuw begint. Dit is de belangrijkste fout. B (2): telt de vorige aanroepen. D (4): geeft `n` na het ophogen.
- Moment 3, A: leest "groter dan" als "groter of gelijk aan". D: draait de twee getallen om.
- Moment 3b, ja: de leerling noemt elke functie die in een keten staat een hogere-ordefunctie.
- Moment 4, `[3, 6, 9]`: kwadraat vergeten. `[1, 4, 9]`: kwadraat vóór het filter. `[9, 36, 81, 144]`: vier getallen.

**Slide 15, 5 minuten: werkblad opdracht 1.**

- 1a doe jij voor: "telwerk geeft 1, 2, 3, 4. maal(3) is een machine die met 3 vermenigvuldigt: 3, 6, 9, 12."
- 1b samen: "Welke getallen zijn groter dan 5? 6 en 7. Twee uitkomsten, dus stop." Help met een vraag, niet met het antwoord: "Wat weet je nu al?"
- 1c alleen. Na anderhalve minuut de lijst op het wisbordje: dat is moment 4.

## Zelfstandig werken

**Slide 16, 12 minuten.** Begin pas als moment 4 goed ging; maak anders eerst 1c samen en houd negen minuten over. De slide noemt de routes. De eerste twee minuten werkt iedereen zonder hulp; daarna eerst de buur, dan jij. Computer opstarten en `lui.py` openen kost twee minuten.

| Opdracht | Soort | Inhoud | Basis | Verdieping |
| --- | --- | --- | --- | --- |
| 2a, 2b | vastzetting | Aanroepen tellen; wat `print(map(...))` toont | in de les | overslaan |
| 2c, 2d | verdieping | Een recept dat op is; `neem` tegenover `list` | in de les | in de les |
| 3a | vastzetting | Tellen met `print` op de computer | in de les | overslaan |
| 3b, 3c | synthese | `telwerk` aanpassen tot `even()`, en `fibonacci()` met `yield` schrijven | huiswerk | in de les |
| 4a | synthese | `groter_dan` aanpassen tot `kleiner_dan(grens)` | huiswerk | huiswerk |
| 4b tot 4d | synthese | `na_elkaar(f, g)` | extra | huiswerk |
| 5 | verdieping | Wanneer lui rekenen helpt; `StopIteration` | extra | huiswerk |
| 6 | synthese | `priemgetallen()` | extra | extra |

Huiswerk: basis ongeveer 20 minuten (3b, 3c, 4a), verdieping ongeveer 40 minuten (4 en 5).

Wie bij moment 3 of 4 fout had, maakt eerst met jou 1b. Vaste vragen tijdens het rondlopen: "Wie vraagt hier om het volgende element?" en "Waar staat de functie nu?" Bij 3b: "Hoe controleer je dat?" (met `neem`).

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Vier vragen op een briefje, met naam, inleveren bij de deur:

1. Hoe vaak rekent `kwadraat` bij `neem(map(kwadraat, telwerk()), 2)`? (doel 1; twee keer)
2. Schrijf `oneven()`: 1, 3, 5, ... (doel 2; `n = 1`, `while True:`, `yield n`, `n = n + 2`)
3. Schrijf `kleiner_dan(grens)`. (doel 3; een binnenste `test(x)` met `x < grens`, en `return test` zonder haakjes)
4. Wat snap je nog niet helemaal?

Na de les: vraag 2 goed … %, `return` in plaats van `yield` … %, anders … %. Is minder dan 80% goed, geef die leerlingen hun briefje terug met de vraag "Waar staat de functie na een `yield`?" en loop slide 9 met ze na.

**Slide 18.** Geen vooruitblik maar een slotvraag: "Waar rekent een programma dat jij kent te vroeg?"

## Differentiatie havo/vwo

- **Havo:** slaat deze les over.
- **Vwo basis:** een keten lezen en tellen (opdracht 1 tot en met 3a), thuis `even()` en `kleiner_dan`.
- **Vwo verdieping:** `fibonacci()` (3c), `na_elkaar` (4b tot en met 4d) en opdracht 5.
- **Sneller klaar:** opdracht 6, de priemgetallen.
- **Meer steun nodig:** maak 1b en 1c samen met een klasgenoot en bekijk slide 7 en 9 nog eens.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Lui rekenen | lui rekenen | Pas rekenen als erom gevraagd wordt | `map(kwadraat, [1, 2, 3])` zonder `next` | Een lus die alles meteen uitrekent |
| Luie reeks | luie reeks | Elk element wordt pas gemaakt als iemand erom vraagt | `telwerk()` met `yield` | De lijst `[1, 2, 3]` |
| Hogere-ordefunctie | hogere-ordefunctie | Een functie die een functie krijgt of teruggeeft | `map`, `filter`, `groter_dan` | `kwadraat` |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| `map` rekent meteen alles uit | A of B op slide 3 | Laat eerst voorspellen | Slide 4: pas bij `next` verschijnt `reken` | Hypothese |
| Een recept kun je opnieuw gebruiken | 2c: twee keer `[1, 4, 9]` | Laat de laatste klik van slide 4 voorspellen | Het recept is op; maak een nieuwe `map` | Hypothese |
| `return` en `yield` zijn hetzelfde | `return n` in `even()` | "`return` stopt, `yield` pauzeert" (slide 9) | Slide 9, klik 4 | Hypothese |
| Elke `next` begint opnieuw | Moment 2, A | Vraag op slide 9: "Waar staat de functie nu?" | Slide 9, klik 5 tot en met 7 | Hypothese |
| `return test()` in plaats van `return test` | Exit-ticket vraag 3 | "Zonder haakjes geef je de functie zelf" (slide 11) | Slide 11, klik 3 | Hypothese |
| Lui rekenen is altijd sneller | Opdracht 5c | Laat 5c maken voor je er iets over zegt | Een som over alles moet toch alles uitrekenen | Hypothese |
| `groter_dan(50)` geeft een getal | Wil `groter_dan(50) + 1` doen | Teken de machine (slide 12) | Het is een machine; roep hem aan met een getal | Hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- [lui.py](lui.py) met de hulpfuncties van het werkblad. Zet het bij de leerlingen klaar.
- Computers met Python 3.11 of nieuwer (bijvoorbeeld Thonny) voor opdracht 3 tot en met 6; mag ook thuis. `StopIteration` (opdracht 5b) is op alle versies gelijk; het adres in `<map object at 0x...>` (opdracht 2b) verschilt per computer.
- Slide 4, 7, 9 en 12 zijn interactief en werken met klikken. Bedien ze in het venster dat de klas ziet, niet in de presentatorweergave.
