# Lesplan D1.20: Leesbare code, namen, commentaar, opbouw

| | |
| --- | --- |
| **Code** | D1.20 |
| **Domein** | D Programmeren, subdomein D1 Ontwikkelen |
| **Eindtermen** | D1 (programmacomponenten ontwikkelen in een imperatieve taal, zo gestructureerd dat anderen ze kunnen begrijpen: betekenisvolle namen, commentaar en een vaste opbouw) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D1.19 Een groot probleem opdelen |
| **Volgende les** | D1.21 Bibliotheken gebruiken |
| **Voorkennis** | commentaar met `#` (D1.1); variabelen als vakjes, regels voor namen en `NameError` (D1.2); `if` (D1.5); functies, parameters en `return` (D1.10, D1.11); een functie leest liever geen vakjes van het hoofdprogramma (D1.12); de functiekaart en het hoofdprogramma (D1.19); een lijst (D1.13) en er met `for` doorheen lopen en tellen (D1.14); de lijst in het meervoud, de lusvariabele in het enkelvoud (D1.17); alleen in opdracht 5: een lijst van dictionaries (D1.17) |

**Aansluiting.** Er komt geen nieuwe Python bij. Opdracht 1 is het telrecept van D1.14; de regel "lijst in het meervoud, lusvariabele in het enkelvoud" uit D1.17 wordt nu een vaste regel. Een teller `i` in `for i in range(len(lijst))` (D1.14) blijft goed. Opdracht 2 heeft één regel met `round`, dat D1.4 niet behandelde; de leerling hoeft die alleen te lezen.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. in een bestaand programma variabelen, functies en getallen met een betekenis een naam **geven** die zegt wat ze zijn (een getal als constante in hoofdletters), zonder dat de uitvoer verandert (toepassen). Je laat het zien door betere namen op te schrijven.
2. van een commentaarregel **beoordelen** of hij nuttig, overbodig of fout is (evalueren). Je laat het zien door een van de drie te kiezen en in een paar woorden te zeggen waarom.
3. een programma in de vaste opbouw **zetten**: constanten, functies, hoofdprogramma, met witregels ertussen (toepassen). Je laat het zien door de drie delen in de goede volgorde op te schrijven.

De doelen komen op slide 6, nadat de klas het verschil tussen de twee programma's zelf heeft gevoeld. In het practicum (D1.22 tot en met D1.25) moet een ander het programma van de leerling kunnen lezen.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over de functiekaart | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Toont twee keer hetzelfde programma, houdt de tijd bij | Schrijft op waar het programma voor is |
| 0:10 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:11 | Uitleg: namen, controle 1 | 7 en 8 | Geeft variabelen en functie een naam | Zegt wat er in een vakje zit |
| 0:17 | Uitleg: constanten, controle 2 | 9 en 10 | Maakt van drie getallen constanten | Wijst getallen met een betekenis aan |
| 0:21 | Uitleg: commentaar, controle 3 | 11 en 12 | Voegt twee commentaarregels toe | Schrijft een letter op |
| 0:25 | Uitleg: opbouw, controle 4 | 13 en 14 | Zet het programma in de vaste opbouw | Noemt de drie delen |
| 0:28 | Begeleide inoefening | 15 | Doet de eerste naam voor, laat dan los | Werkblad opdracht 1 |
| 0:34 | Zelfstandig werken | 16 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:46 | Afsluiting | 17 en 18 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is 4 minuten (slide 7); daarna volgt controle 1.

> **Loopt de les uit?** Sla controle 4 (slide 14) over: de opbouw komt terug in opdracht 1d en het exit-ticket. Is dat niet genoeg, doe dan van opdracht 1 alleen a en b samen; c tot en met e worden het begin van het zelfstandig werken. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** De functie heet `tel_onvoldoendes`, erin gaat een lijst met cijfers. Wat komt eruit? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: A (een getal).
- B: denkt dat de onvoldoendes zelf terugkomen. C: verwart de functie met `is_over`.
- D: haalt `print` en `return` door elkaar. Vraag de leerlingen die dat ook op het exit-ticket van D1.19 deden: "Wat kan het hoofdprogramma doen met een uitkomst die alleen geprint is?"

Vraag daarna mondeling, uit S.2: "Je schreef twaalf regels korter op met `herhaal 4 keer`. Hoeveel regels schrijf je dan, en hoeveel opdrachten voert de robot uit?" Vier regels, en de robot doet nog steeds twaalf opdrachten.

Brugzin: "Je hebt de code van deze functie niet gezien. Toch wist bijna iedereen wat eruit komt. Waardoor? En als hij `f2` had geheten?"

## Uitleg in kleine stappen

De vier stappen gaan over hetzelfde programma, dat steeds leesbaarder wordt. Na elke stap is de uitvoer nog gelijk.

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Voor de computer gelijk, voor een mens heel verschillend | Regels |
| 1 | 7 | Een naam zegt wat er in het vakje zit of wat de functie doet | Een stijlgids, Engelse namen |
| 2 | 9 | Een getal met een betekenis wordt een constante, bovenaan | 0 en 1 in een teller |
| 3 | 11 | Commentaar zegt wat je niet aan de code ziet | Docstrings (vwo, opdracht 4) |
| 4 | 13 | Vaste opbouw: constanten, functies, hoofdprogramma | `import` (D1.21) |

De vijf vragen bovenaan het werkblad vatten de vier stappen samen; latere lessen verwijzen ernaar. Zeg "opknappen zonder dat de uitvoer verandert", niet "refactoren". Zeg er twee dingen uitdrukkelijk bij:

- "De computer begrijpt een naam niet. Een vakje dat `totaal` heet, telt niets vanzelf op. De naam is een belofte aan de lezer."
- "In D1.12 zeiden we: een functie kijkt liever niet naar vakjes van het hoofdprogramma. Een constante mag wel, want die verandert nergens. De hoofdletters zijn de afspraak; Python houdt je niet tegen."

**Slides 3 tot 5, 7 minuten.** Zeg tot slide 5 niets over namen of commentaar.

1. Slide 3: "Schrijf in één zin op waar dit programma voor is. Niet wat elke regel doet: waar gebruik je het voor?" Wisbordje, alleen, één minuut. Lees er een paar voor zonder te zeggen wat goed is. Vraag dan: "De korting gaat van 15 naar 20. Welke regel verander je?" Niemand kan het weten.
2. Slide 4: dezelfde opdracht, tien seconden. "Welke regel verander je nu?" Regel 3.
3. "Welk van de twee vindt de computer beter?" De klas kiest.
4. Slide 5: "Ik typ bij allebei 12 in. Wat komt eruit?" Klik: bij allebei 135.0. Een leerling zegt waarom het tweede toch beter is. Nu pas het woord leesbare code.

Helpende vragen: "Waar bleef je hangen bij het eerste programma?" en "Wat las je bij het tweede het eerst?"

**Verbinding:** het commentaar boven de functie (slide 11) is de functiekaart van D1.19 in de code. D1.1 beloofde dat deze les zegt wanneer commentaar goed is.

## Voordoen (hardop denken)

Je knapt het programma van slide 3 op tot het programma van slide 4. Vraag bij elke stap hardop: "Wat moet een lezer hier weten?" Wijs na elke stap op de uitvoer: 12 erin, 135.0 eruit. Weet een leerling niet wat `a` is, ga dan terug naar de regel waar `a` zijn waarde krijgt.

**Slide 7, 4 minuten: namen.**

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Wat zit er in `a`? Dat zie ik niet, dus ik zoek waar hij vandaan komt. Regel 7: `f(x, 12.5)`, en `x` is het aantal dat de gebruiker typt. `b` is 12.5, een prijs. `c` is het totaal." |
| 1 | "Ik verander elke naam op elke plek. Vergeet ik er één, dan krijg ik een `NameError`. Daarom voer ik na elke naam uit. 12 erin, 135.0 eruit." |
| 2 | "Een functie doet iets, dus de naam begint met een werkwoord: `bereken_totaal`. Kleine letters, een onderstreepje tussen de woorden." |

Daarna: "Als ik `totaal` in `banaan` verander, werkt het programma precies zo. De naam is er voor de lezer."

**Slide 9, 2 minuten: constanten.**

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Er staan nog drie getallen: 10, 15 en 12.5. Wat betekenen ze?" Laat de klas ze aanwijzen. |
| 1 | "Elk getal krijgt een naam in hoofdletters, bovenaan. Dat is een constante: dit vakje verander ik nergens. Gaat de korting naar 20, dan verander ik één regel." |

**Slide 11, 2 minuten: commentaar.**

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Wat kan een lezer nog niet aan de code zien? Wat de functie doet, zonder het blok te lezen. En waarom de korting van het totaal af gaat." |
| 1 | "Boven de functie zet ik één zin: mijn functiekaart. Bij de korting: één korting per groep, niet per kaartje. `# trek de korting af` schrijf ik niet, want dat staat er al." |

**Slide 13, 2 minuten: opbouw.**

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Uit welke drie soorten regels bestaat dit programma?" De klas noemt ze. |
| 1 | "Witregels ertussen, en altijd dezelfde volgorde. Python leest van boven naar beneden, dus een functie moet er staan voordat het hoofdprogramma hem aanroept." |

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Je telt de foute antwoorden. Welke naam is het best? | C (`aantal_fout`) | 1 | Op het bord: `n`, `naam` of `speler_naam`? |
| 2 | 10 | Welk getal verdient een naam? | A (de 5.5) | 1 | Slide 9: "Waarom juist dit getal?" |
| 3 | 12 | Welk commentaar is nuttig boven `prijs = prijs * 1.21`? | C (`# 21% btw erbij`) | 2 | Per optie: "Weet ik nu iets nieuws?" |
| 4 | 14 | Wat staat er onderaan je programma? | B (het hoofdprogramma) | 3 | Een leerling zet de drie delen op volgorde |
| 5 | 15 | Werkblad 1b: jouw naam voor de functie `g` | een werkwoord plus wat er geteld wordt (`tel_volwassenen`) | 1 | Drie namen op het bord, de klas kiest |

Wat een fout antwoord betekent:

- Moment 1, A (`x`): kort typen, maar de lezer moet alles lezen. B (`fout`): een aantal, een tekst of `True`? D: klopt, maar te lang om te lezen.
- Moment 2, B, C of D: denkt dat elk getal een constante moet worden. De toets: vraagt een lezer zich af waarom juist dit getal?
- Moment 3, A (`# keer 1.21`): herhaalt de code; de fout die je het meest verwacht. B zegt niets, D legt Python uit in plaats van het programma.
- Moment 4, C: dan roept het hoofdprogramma een functie aan die Python nog niet kent. A: constanten staan bovenaan.
- Moment 5: `tel` is te vaag, `volwassenen` heeft geen werkwoord, `bereken_n` houdt de oude naam.

**Slide 15, 6 minuten: werkblad opdracht 1.**

1. 1a: doe `l` voor op het bord. "Bij de aanroep zie ik `g(p)`, en `p` is een lijst met getallen die met 18 vergeleken worden. Leeftijden. Een lijst krijgt een meervoud: `leeftijden`." Vraag bij `i`: "Hoe heette de lusvariabele bij de lijst `leerlingen`?"
2. `i`, `n` en `p` in tweetallen: de een schrijft en zegt wat hij doet, de ander let op fouten. Help met een vraag ("Waar krijgt dit vakje zijn waarde? Wat zit erin?"), niet met het antwoord.
3. 1b alleen, daarna moment 5 op het wisbordje.
4. 1c tot en met 1e alleen. Vraag twee leerlingen naar hun constante. Wat niet af is, gaat mee naar het zelfstandig werken.

## Zelfstandig werken

**Slide 16, 12 minuten.** Begin pas als moment 5 goed ging. De eerste twee minuten werkt iedereen alleen. Wie klaar is, maakt opdracht 6.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | vastzetting | Een telprogramma opknappen (op papier) | samen | samen |
| 2 | vastzetting | Zes commentaarregels beoordelen (op papier) | in de les | overslaan |
| 3 | vastzetting | De fietsverhuur opknappen; uitvoer blijft 21 en 53 | a tot c in de les, d en e thuis | in de les |
| 4 | verdieping | Docstring, namen voor `True`/`False`, constanten | overslaan | a tot c in de les, d en e thuis |
| 5 | verdieping | De quiz uit D1.19 opknappen | huiswerk | huiswerk |
| 6 | synthese | Het eigen cijferrapport van D1.19 | extra | extra |

Huiswerk is voor havo en vwo ongeveer 25 minuten; laat leerlingen controleren dat de uitvoer na elke verandering gelijk blijft. Wie bij moment 5 fout had, begint met jou aan havo 2a of vwo 3a.

Vraag tijdens het rondlopen "Hoe controleer je dat je uitvoer nog gelijk is?" (opdracht 2 en 3) of "Wat is je volgende stap?" (opdracht 4). Let op:

- Wie een naam op één plek verandert en een `NameError` krijgt: laat de foutmelding voorlezen. Welke naam kent Python niet?
- Wie eerst alles met de oude namen overtypt: mag, maar dan na elke nieuwe naam uitvoeren.
- Wie geen 21 en 53 meer krijgt: er is meer veranderd dan een naam.

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Op de slide staat `def f(p, n):` met `return p * n * 1.21`. Vier vragen op een briefje met naam:

1. Geef `f`, `p` en `n` een betere naam. (doel 1, bijvoorbeeld `bereken_prijs_met_btw(prijs, aantal)`)
2. Is `# vermenigvuldig p met n` nuttig commentaar? Waarom? (doel 2, nee: het herhaalt de code)
3. Zet in de goede volgorde: functies, hoofdprogramma, constanten. (doel 3)
4. Wat snap je nog niet?

Na de les: vraag 1 goed … %. Vraag 2 "niet nuttig" … %. Vraag 3 goed … %. Wie het commentaar nuttig vindt, krijgt het briefje terug met de vraag: "Wat weet je hierdoor dat je niet aan de code zag?" Heeft minder dan 80% vraag 2 goed, zet dan aan het begin van D1.21 één overbodig en één nuttig commentaar op het bord.

**Slide 18.** Vooruitblik: moet je alles zelf schrijven? Sommige functies heeft iemand anders al voor je gemaakt.

## Differentiatie havo/vwo

- **Havo:** namen, constanten, commentaar en opbouw toepassen op een kort programma, en commentaar beoordelen (opdracht 2 en 3).
- **Vwo:** doet opdracht 3 sneller en gaat verder met opdracht 4: een docstring met `help()` (opstap naar D1.21), namen voor `True`/`False`, een naam die niet klopt, en een constante die Python niet beschermt.
- **Sneller klaar:** opdracht 6: het eigen cijferrapport nalopen met de vijf vragen.
- **Meer steun nodig:** laat bij opdracht 3 eerst in de beschrijving de zelfstandige naamwoorden onderstrepen (dagen, helm, korting). Dat zijn de namen.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Constante | constante | Een vakje met een naam in hoofdletters dat je nergens verandert | `KORTING = 15` | `teller = 0` in een lus |
| Commentaar | commentaar | Een regel na `#` die zegt wat je niet aan de code ziet | `# één korting per groep, niet per kaartje` | `# trek de korting af` |
| Leesbare code | leesbare code | Code die een ander kan lezen zonder te raden | `bereken_totaal(aantal, prijs)` | `f(a, b)` |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De computer begrijpt de naam | "Het leesbare programma werkt beter" | Laat op slide 5 de uitvoer voorspellen | Verander `totaal` in `banaan`: het werkt nog | hypothese |
| Korte namen zijn beter | Moment 1, A | Slide 3: één minuut was niet genoeg | Je typt een naam één keer en leest hem tien keer | hypothese |
| Hoe meer commentaar, hoe beter | Moment 3, A; commentaar bij elke regel | Toets elke optie: "weet ik nu iets nieuws?" | Opdracht 2 | hypothese |
| Een naam verander je op één plek | `NameError` bij opdracht 3 | Voer op slide 7 na elke naam uit | Slide 7, klik 1 | hypothese |
| Elk getal moet een constante worden | Moment 2, B tot D; `EEN = 1` | Noem de toets bij slide 9 | "Waarom juist dit getal?" | hypothese |
| Python beschermt een constante | Verwacht een foutmelding | Zeg op slide 9 dat het een afspraak is | Opdracht 4e | hypothese |
| De volgorde in het bestand maakt niet uit | Hoofdprogramma boven de functies | Slide 13: Python leest van boven naar beneden | Moment 4 | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, naamstokjes, briefjes voor het exit-ticket. De exit-tickets van D1.19 (vraag 2) voor de ophaalvraag.
- Computers met Python (bijvoorbeeld Thonny) voor opdracht 3, 4 en 6. Opdracht 1, 2 en 5 zijn op papier; 5d mag op de computer.
- Wie bij opdracht 3 een naam op één plek vergeet, krijgt vanaf Python 3.11 `NameError: name 'd' is not defined. Did you mean: 'id'?`. De suggestie slaat hier nergens op. Oudere versies geven geen suggestie.
- Slide 3, 4, 7, 9, 11 en 13 tonen hetzelfde programma in zes standen, met geel wat in die stap is veranderd. Voer beide versies eventueel live uit met invoer 12 om te laten zien dat de uitvoer gelijk is.
