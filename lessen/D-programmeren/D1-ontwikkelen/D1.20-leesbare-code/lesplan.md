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
| **Voorkennis** | commentaar met `#` (D1.1); variabelen als vakjes, regels voor namen en `NameError` (D1.2); `if` (D1.5); functies, parameters en `return` (D1.10, D1.11); een functie leest liever geen vakjes van het hoofdprogramma (D1.12); de functiekaart (naam, erin, eruit) en het hoofdprogramma (D1.19). een lijst maken (D1.13) en er met `for` doorheen lopen, tellen met een `if` in de lus (D1.14); de lijst heet in het meervoud en de lusvariabele in het enkelvoud (D1.17); alleen in opdracht 5: een lijst van dictionaries (D1.17) |

**Aansluiting op D1.13 tot en met D1.18.** Opdracht 1 gebruikt een lijst met getallen en een lus die telt met een `if` (`for leeftijd in leeftijden:`): het recept van D1.14. D1.14 noemt het vakje dat elke ronde het volgende element krijgt de lusvariabele; dat woord gebruik ik ook. De namen in die lessen waren al goed gekozen (`cijfers` en `cijfer`, `leerlingen` en `leerling`); D1.17 zegt het hardop: de lijst in het meervoud, de lusvariabele in het enkelvoud. Bij opdracht 1a haal ik dat op, nu als regel. In D1.14 heet een teller in een lus over de indexen `i` (`for i in range(len(lijst))`); dat blijft goed, en ik noem het bij controle 1 als uitzondering. Opdracht 5 (huiswerk) gebruikt de quiz uit D1.19 met een lijst van dictionaries en `vraag["tekst"]` (D1.17); de leerling verandert daar alleen namen. Opdracht 2 gebruikt `round(bedrag, 2)` in één voorbeeld. D1.4 heeft `round` bewust niet behandeld; de leerling hoeft de regel alleen te lezen, en het commentaar erboven zegt wat hij doet. Tekst als rij tekens (D1.15) en bestanden (D1.18) komen niet voor.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. in een bestaand programma variabelen, functies en getallen met een betekenis een naam **geven** die zegt wat ze zijn (een getal als constante in hoofdletters), zonder dat de uitvoer verandert (toepassen). Je laat het zien door betere namen op te schrijven;
2. van een commentaarregel **beoordelen** of hij nuttig, overbodig of fout is (evalueren). Je laat het zien door een van de drie te kiezen en in een paar woorden te zeggen waarom;
3. een programma in de vaste volgorde **zetten**: constanten, functies, hoofdprogramma, met witregels ertussen (toepassen). Je laat het zien door de drie delen in de goede volgorde op te schrijven.

Waarom dit ertoe doet: code wordt één keer geschreven en vaak gelezen. In het practicum (D1.22 tot en met D1.25) werken de leerlingen vier lessen aan één programma, en moet iemand anders het kunnen lezen en beoordelen. Na een week is de leerling zelf ook "iemand anders".

De doelen komen op slide 6, na de twee programma's. Dat is een bewuste keuze: de leerlingen voelen eerst zelf het verschil, daarna krijgt het een naam.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Vraag over de functiekaart, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4, 5 | Laat twee keer hetzelfde programma zien, houdt de tijd bij | Schrijft in één zin waar het programma voor is, eerst in een minuut, dan in tien seconden |
| 0:10 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:11 | Uitleg stap 1, voordoen en controle 1 | 7, 8 | Geeft variabelen en de functie een naam, wisbordvraag | Zegt wat er in een vakje zit, schrijft, steekt op |
| 0:17 | Uitleg stap 2 en controle 2 | 9, 10 | Maakt van drie getallen constanten, wisbordvraag | Wijst de getallen met een betekenis aan, schrijft, steekt op |
| 0:21 | Uitleg stap 3 en controle 3 | 11, 12 | Voegt twee commentaarregels toe, wisbordvraag | Schrijft, steekt op |
| 0:25 | Uitleg stap 4 en controle 4 | 13, 14 | Zet het programma in de vaste volgorde, wisbordvraag | Noemt de drie delen, schrijft, steekt op |
| 0:28 | Begeleide inoefening en controle 5 | 15 | Eerste naam op het bord, daarna loslaten | Werkblad opdracht 1 |
| 0:34 | Zelfstandig werken | 16 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 17, 18 | Exit-ticket, vooruitblik | Vult briefje in |

Optelling: 3 + 7 + 1 + 6 + 4 + 4 + 3 + 6 + 12 + 4 = 50 minuten.

Het langste stuk uitleg achter elkaar is 4 minuten (slide 7). Daarna volgt controlemoment 1.

Loopt de les uit: controle 4 (slide 14) vervalt als eerste; de volgorde komt terug in opdracht 1d en in het exit-ticket (vraag 3). Scheelt dat te weinig, dan doe ik in opdracht 1 alleen a en b samen en worden 1c en 1d de start van het zelfstandig werken. Het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit D1.19: de functie heet `tel_onvoldoendes`, erin gaat een lijst met cijfers. Wat komt eruit? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op. Dit is een uitlegvraag: wat doet deze functie, afgaand op zijn naam en kaart? Wie hier fout zit, kan nog niet uitleggen wat een functie teruggeeft.

- Goed antwoord: A (een getal).
- Wie B kiest, denkt dat de onvoldoendes zelf terugkomen. Wie C kiest, verwart de functie met `is_over`.
- Wie D kiest, haalt `print` en `return` door elkaar. De leerlingen die dat ook op het exit-ticket van D1.19 (vraag 2) deden, vraag ik hier door: "Wat kan het hoofdprogramma doen met een uitkomst die alleen geprint is?"

Tweede vraag, mondeling, uit S.2 (een eerdere unit): "Je schreef twaalf regels korter op met `herhaal 4 keer`. Hoeveel regels schrijf je dan, en hoeveel opdrachten voert de robot uit?" Vier regels, en de robot doet nog steeds twaalf opdrachten. Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Korter en toch duidelijk opschrijven: dat is wat we vandaag met code doen.

Mijn brugzin: "Je hebt de code van deze functie niet gezien. Toch wist bijna iedereen wat eruit komt. Waardoor?" Door de naam. "En als hij `f2` had geheten?" Daarmee ben ik bij het programma van slide 3.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds een wisbordvraag. De vier stappen gaan over hetzelfde programma, dat stap voor stap leesbaar wordt; na elke stap is de uitvoer nog gelijk.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Twee programma's kunnen voor de computer gelijk zijn en voor een mens totaal verschillend (zelf ontdekt) | Nog geen regels |
| 1 | 7 | Een naam zegt wat er in het vakje zit of wat de functie doet | Geen stijlgids, geen Engelse namen |
| 2 | 9 | Een getal met een betekenis krijgt een naam in hoofdletters, bovenaan (constante) | Niet elk getal: 0 en 1 in een teller blijven staan |
| 3 | 11 | Commentaar zegt wat je niet aan de code ziet: wat een functie doet, of waarom iets zo moet | Geen docstrings (alleen vwo, opdracht 4) |
| 4 | 13 | Een vaste volgorde: constanten, functies, hoofdprogramma, met witregels | `import` bovenaan komt in D1.21 |

Bewust niet in deze les:

- **Het woord refactoren.** Ik zeg "opknappen zonder dat de uitvoer verandert". De werkwijze (na elke verandering uitvoeren) doe ik wel voor.
- **Regels over de lengte van regels, spaties rond operatoren en andere opmaak.** De editor en het voorbeeld doen dat werk.
- **Functies korter maken of splitsen.** Dat was D1.19.

Twee dingen zeg ik er uitdrukkelijk bij:

- De computer begrijpt een naam niet. Een vakje dat `totaal` heet, telt niets vanzelf op, en een vakje dat `leeftijd` heet, mag van Python ook een naam bevatten. De naam is een belofte aan de lezer.
- In D1.12 was de regel: een functie krijgt zijn gegevens via parameters en kijkt liever niet naar vakjes van het hoofdprogramma. Een constante is de uitzondering. Hij verandert nergens in het programma, dus er kan niets stiekem misgaan. De hoofdletters zijn de afspraak waaraan je dat ziet; Python zelf houdt je niet tegen (vwo, opdracht 4d).

**Verbinding:** op slide 11 verbind ik het commentaar boven de functie met de functiekaart van D1.19: dezelfde zin, nu in de code. Op slide 5 verbind ik leesbare code met de leefwereld van de leerling: je klasgenoot, je docent en jijzelf over drie weken lezen dezelfde code.

**Demo's (slide 5 en 9).** De klas voorspelt eerst op het wisbordje: op slide 5 wat er bij invoer 12 uit beide programma's komt, op slide 9 welke getallen iets betekenen. Ze let op de uitvoer en op de getallen waar ze zelf over struikelde. Daarna verklaart een leerling in eigen woorden waarom het tweede programma toch beter is, en waarom juist deze getallen een naam krijgen.

Hiermee los ik in wat D1.1 heeft beloofd: daar leerden de leerlingen dat alles na een `#` voor mensen is, en dat de regels over wanneer commentaar goed is in deze les komen.

**Ontdekken (slide 3 tot en met 5, 7 minuten).**

1. Slide 3 (3 minuten). Acht regels code met de namen `f`, `a`, `b`, `c`, `x`, `y`. "Schrijf in één zin op waar dit programma voor is. Niet wat elke regel doet: waar gebruik je het voor?" Wisbordje, alleen, één minuut. Bordjes omhoog. Ik lees er een paar voor en zeg niet wat goed is. Dan mondeling: "De korting gaat van 15 naar 20. Welke regel verander je?" Niemand kan het weten.
2. Slide 4 (2 minuten). Zelfde opdracht, tien seconden. Bordjes omhoog: kaartjes met groepskorting. "Welke regel verander je nu?" Regel 3.
3. "Welk van de twee vindt de computer beter?" De klas kiest.
4. Slide 5 (2 minuten). Eerst voorspellen: "Ik typ bij allebei 12 in. Wat komt eruit?" Dan de klik: bij allebei 135.0. Het is hetzelfde programma. Een leerling zegt in eigen woorden waarom het tweede toch beter is. Nu pas de naam: leesbare code.

Ik zeg tot slide 5 niets over namen of commentaar. Vragen die helpen: "Waar bleef je hangen bij het eerste programma?", "Wat las je bij het tweede het eerst?"

## Voordoen (hardop denken)

Ik loop de code regel voor regel na en noem de waarden hardop (invoer 12, uitvoer 135.0). Haakt een leerling af (weet niet wat `a` is), dan ga ik terug naar de regel waar `a` zijn waarde krijgt en laat ik de klas de naam zeggen.

Ik knap het programma van slide 3 op tot het programma van slide 4. Bij elke stap stel ik mezelf hardop dezelfde vraag: "Wat moet een lezer hier weten?" Na elke stap wijs ik op het vakje rechts: invoer 12, uitvoer 135.0.

**Slide 7, 4 minuten. Namen.**

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Ik begin bij `a`. Wat zit erin? Dat zie ik niet aan de naam, dus ik zoek waar hij vandaan komt. Regel 7: `f(x, 12.5)`. En `x` komt van regel 6: de gebruiker typt een aantal. Dus `a` is een aantal. En `b`? 12.5, dat lijkt een prijs. `c` is aantal keer prijs: het totaal." |
| 1 | "Ik verander elke naam op elke plek waar hij staat. Vergeet ik er één, dan kent Python die naam niet en krijg ik een `NameError`. Daarom voer ik na elke naam het programma uit. Kijk rechts: 12 erin, 135.0 eruit. Nog steeds." |
| 2 | "Nu de functie. Een functie doet iets, dus de naam begint met een werkwoord. Wat doet hij? Hij berekent het totaal. `bereken_totaal`. Kleine letters, en tussen de woorden een onderstreepje." |

Daarna: "De computer snapt die namen niet. Als ik `totaal` in `banaan` verander, werkt het programma nog precies zo. De naam is er voor de lezer."

**Slide 9, 2 minuten. Constanten.**

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Er staan nog drie getallen. 10, 15 en 12.5. Wat betekenen ze? Dat moest ik net raden." Ik vraag de klas welke getallen iets betekenen. |
| 1 | "Ik geef elk getal een vakje met een naam, bovenaan. De naam schrijf ik in hoofdletters. Dat is een afspraak tussen programmeurs: dit vakje verander ik nergens. Zo'n vakje heet een constante. Gaat de korting naar 20, dan verander ik één regel, en ik hoef niet te zoeken." |

**Slide 11, 2 minuten. Commentaar.**

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Is er nog iets wat een lezer niet aan de code kan zien? Ja, twee dingen. Wat de functie doet, zonder dat je het blok hoeft te lezen. En waarom de korting van het totaal af gaat." |
| 1 | "Boven de functie zet ik één zin: mijn functiekaart van vorige les. En bij de korting: één korting per groep, niet per kaartje. Dat is een keuze, en die zie je niet aan een minteken. Wat ik niet opschrijf: `# trek de korting af`. Dat staat er al." |

**Slide 13, 2 minuten. Opbouw.**

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Uit welke drie soorten regels bestaat dit programma?" De klas noemt ze. |
| 1 | "Ik zet er een witregel tussen, en ik houd altijd dezelfde volgorde aan. Wie mijn programma opent, leest onderaan wat het doet en erboven hoe. De volgorde is niet alleen netjes: Python leest van boven naar beneden, dus een functie moet er staan voordat het hoofdprogramma hem aanroept." |

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Na een vraag wacht ik minstens drie seconden en bij een mondelinge vraag kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort, voordat het zelfstandig werken begint.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Je telt de foute antwoorden. Welke naam is het best? | C (`aantal_fout`) | 1 | Nog een voorbeeld op het bord: `n`, `naam` of `speler_naam`? |
| 2 | 10 | Welk getal verdient een naam? | A (de 5.5) | 1 | Terug naar slide 9: bij elk getal de vraag "waarom juist dit getal?" |
| 3 | 12 | Welke commentaarregel is nuttig boven `prijs = prijs * 1.21`? | C (`# 21% btw erbij`) | 2 | Bij elke optie samen: "weet ik nu iets wat ik niet aan de code zag?" |
| 4 | 14 | Wat staat er onderaan je programma? | B (het hoofdprogramma) | 3 | De drie delen op het bord, een leerling zet ze in volgorde en zegt waarom |
| 5 | 15 | Werkblad opdracht 1b: jouw naam voor de functie `g` | een naam met een werkwoord die zegt wat er geteld wordt, zoals `tel_volwassenen` | 1 | Drie namen van bordjes op het bord, de klas kiest de beste |

**Begeleide inoefening (slide 15, 6 minuten), werkblad opdracht 1.** Een programma van acht regels dat telt hoeveel mensen 18 of ouder zijn, met de namen `g`, `l`, `n`, `i` en `p`.

- 1a: de naam voor `l` doe ik voor op het bord (ik doe). "Wat zit erin? Ik kijk bij de aanroep: `g(p)`, en `p` is een lijst met getallen. Ze worden vergeleken met 18. Het zijn leeftijden. Een lijst krijgt een naam in het meervoud: `leeftijden`." Voor `i` vraag ik: "Hoe heette de lusvariabele bij de lijst `leerlingen`?" (`leerling`, D1.17). De namen voor `i`, `n` en `p` in tweetallen (wij doen). Ik stel de tweetallen samen, met twee rollen: de een schrijft en zegt wat hij doet, de ander denkt mee en let op fouten. Ze wisselen bij 1b.
- 1b: de naam voor de functie, alleen (jij doet). Daarna op het wisbordje.
- 1c en 1d: de constante en de volgorde, alleen. Ik vraag twee leerlingen naar hun constante. Wie 1d niet af heeft, maakt hem af bij het zelfstandig werken.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A (`x`): kort is makkelijk typen, maar de lezer moet de rest van de code lezen. Antwoord B (`fout`): beter, maar is het een aantal, een tekst of `True`/`False`? Antwoord D: klopt, maar regels met zulke namen lees je niet meer. Zo lang als nodig, niet langer.
- Moment 2, antwoord B, C of D: de leerling denkt dat elk getal een constante moet worden. De toets: zou een lezer zich afvragen waarom juist dit getal?
- Moment 3, antwoord A (`# keer 1.21`): herhaalt de code. Dit is de fout die ik het meest verwacht: leerlingen denken dat meer commentaar altijd beter is. Antwoord B zegt niets, antwoord D legt Python uit in plaats van het programma.
- Moment 4, antwoord C (de functies): dan roept het hoofdprogramma een functie aan die Python nog niet kent. Antwoord A: constanten staan bovenaan, zodat iedereen ze vindt.
- Moment 5: `tel` is te vaag, `volwassenen` heeft geen werkwoord (het klinkt als een lijst), `bereken_n` gebruikt de oude naam.

## Zelfstandig werken

**Slide 16, 12 minuten.** Alleen starten als moment 5 goed ging. Anders zet ik drie namen van bordjes op het bord, kiest de klas de beste, en maakt iedereen daarna 1c en 1d voordat de eigen route begint.

De instructie telt mee in de twaalf minuten en staat ook op de slide:

- Wat: havo opdracht 2 en 3; vwo opdracht 3 en 4.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: twaalf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 6.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 2 | vastzetting | Zes commentaarregels beoordelen: nuttig, overbodig of fout. Op papier | in de les | overslaan |
| 3 | vastzetting | Een onleesbaar programma overtypen met betere namen en constanten; de uitvoer blijft 21 en 53 | in de les (a tot en met c), d en e huiswerk | in de les |
| 4 | verdieping | Een docstring en `help()`, namen voor `True`/`False`, namen die liegen, constanten die toch veranderen | overslaan | in de les (a en b), c en d huiswerk |
| 5 | synthese | De quiz uit D1.19 opknappen | huiswerk | huiswerk |
| 6 | synthese | Je eigen programma van D1.19 nalopen met de vijf vragen | extra | extra |

Wie bij moment 5 fout had, werkt de eerste minuten met mij aan de makkelijkste opdracht (havo 2a, vwo 3a) en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 en 3 vraag ik "Hoe controleer je dat je uitvoer nog gelijk is?", bij opdracht 4 "Wat is je volgende stap?".

Wat de leerling in twaalf minuten doet. Havo: zes commentaarregels beoordelen (4 minuten), daarna opdracht 3a op papier (2 minuten) en 3b en 3c op de computer: veertien regels typen en uitvoeren (6 minuten). Vwo: opdracht 3 helemaal (9 minuten), daarna 4a en 4b (3 minuten).

Huiswerk havo: opdracht 3d en 3e en opdracht 5, ongeveer 25 minuten. Huiswerk vwo: opdracht 4c en 4d en opdracht 5, ongeveer 25 minuten. Wat van de eigen route in de les niet af is, komt erbij. De leerlingen kijken het huiswerk zelf na met het antwoordblad.

Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Waar ik op let:

- Wie een naam op één plek verandert en een `NameError` krijgt. Ik laat de leerling de foutmelding voorlezen: welke naam kent Python niet?
- Wie bij opdracht 3 eerst alles overtypt met de oude namen. Dat mag, maar dan na elke nieuwe naam uitvoeren.
- Wie een andere uitvoer krijgt dan 21 en 53: er is dan meer veranderd dan een naam.

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Op de slide staat een functie van twee regels: `def f(p, n):` met `return p * n * 1.21`. Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. De functie rekent de prijs met btw uit van n producten. Geef `f`, `p` en `n` een betere naam. (doel 1, antwoord: bijvoorbeeld `bereken_prijs_met_btw(prijs, aantal)`)
2. Is `# vermenigvuldig p met n` nuttig commentaar? Waarom? (doel 2, antwoord: nee, het herhaalt de code)
3. Zet in de goede volgorde: functies, hoofdprogramma, constanten. (doel 3, antwoord: constanten, functies, hoofdprogramma)
4. Wat snap je nog niet?

Voorbeelden van goede antwoorden staan in het antwoordblad. Na de les noteer ik per antwoord het percentage. Vraag 1: goede naam met werkwoord … %, anders … %. Vraag 2: niet nuttig … %, nuttig … %. Vraag 3: goede volgorde … %, anders … %. Wie het commentaar nuttig vindt, krijgt het briefje terug met één vraag erop: "Wat weet je door dit commentaar dat je niet aan de code zag?" Is minder dan 80% goed bij vraag 2, dan zet ik aan het begin van de volgende les, voordat die begint, één voorbeeld van overbodig en één van nuttig commentaar op het bord.

Slide 18 is de vooruitblik: moet je alles zelf schrijven? Sommige functies heeft iemand anders al voor je gemaakt.

## Differentiatie havo/vwo

- **Havo:** namen, constanten, commentaar en volgorde toepassen op een kort programma met een beschrijving erbij, en commentaarregels sorteren in nuttig, overbodig en fout (opdracht 2 en 3).
- **Vwo:** doet hetzelfde sneller, slaat het sorteren over en gaat verder met de randen (opdracht 4): een docstring die `help()` laat zien, namen voor `True`/`False` die een `if` leesbaar maken, het verschil tussen een korte naam en een naam die liegt, en het feit dat Python een constante niet beschermt. De docstring is ook een opstap naar D1.21, waar `help()` de uitleg van andermans functies toont.
- **Sneller klaar (beide):** opdracht 6, het eigen programma van D1.19 nalopen met de vijf vragen van het werkblad.
- **Meer steun nodig:** bij opdracht 3 eerst in de beschrijving de zelfstandige naamwoorden onderstrepen (dagen, helm, korting). Dat zijn de namen.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Constante | constante | Een vakje met een naam in hoofdletters dat je nergens in het programma verandert | `KORTING = 15` | `teller = 0` in een lus |
| Commentaar | commentaar | Een regel na `#` voor mensen, die zegt wat je niet aan de code ziet | `# één korting per groep, niet per kaartje` | `# trek de korting af` |
| Leesbare code | leesbare code | Code die een ander (of jijzelf over een week) kan lezen zonder te raden | `bereken_totaal(aantal, prijs)` | `f(a, b)` |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De computer begrijpt de naam | Leerling verwacht dat `totaal` vanzelf optelt, of denkt dat het leesbare programma "beter werkt" | Op slide 5 eerst de uitvoer laten voorspellen | Slide 5: dezelfde uitvoer. Verander `totaal` in `banaan`: het werkt nog | Hypothese |
| Korte namen zijn beter, want minder typwerk | Antwoord A bij moment 1 | Slide 3 laten voelen: één minuut was niet genoeg | Je typt een naam één keer en leest hem tien keer | Hypothese |
| Hoe meer commentaar, hoe beter | Antwoord A bij moment 3; commentaar boven elke regel | Bij moment 3 elke optie toetsen met "weet ik nu iets nieuws?" | Opdracht 2: overbodig commentaar zegt niets nieuws, en fout commentaar is erger dan geen | Hypothese |
| Een naam hoef je maar op één plek te veranderen | `NameError` bij opdracht 3 | Op slide 7 na elke naam uitvoeren | Slide 7, klik 1: elke plek. Na elke naam uitvoeren | Hypothese |
| Elk getal moet een constante worden | Antwoord B, C of D bij moment 2; `EEN = 1` | De toets noemen bij slide 9 | De toets: zou een lezer vragen "waarom juist dit getal?" | Hypothese |
| Een constante kan niet veranderen | Leerling denkt dat Python een fout geeft | Zeggen dat hoofdletters een afspraak zijn (slide 9) | De hoofdletters zijn een afspraak tussen mensen (opdracht 4d) | Hypothese |
| De volgorde in het bestand maakt niet uit | Hoofdprogramma boven de functies | Op slide 13 zeggen dat Python van boven naar beneden leest | Moment 4: Python leest van boven naar beneden (D1.10) | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- D1.20` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket. De exit-tickets van D1.19 (vraag 2) voor de ophaalvraag.
- Computers met Python (bijvoorbeeld Thonny) voor opdracht 3, 4a en 6. Opdracht 1, 2 en 5 zijn op papier; 5d mag op de computer.
- Deze les toont geen foutmelding op een slide. Wie bij opdracht 3 een naam op één plek vergeet, krijgt in Python 3.11 en nieuwer `NameError: name 'd' is not defined. Did you mean: 'id'?`. De suggestie achter de punt slaat hier nergens op: `id` is een functie van Python zelf. In Python 3.9 en ouder ontbreekt de suggestie.
- Slide 3, 4, 7, 9, 11 en 13 gebruiken het eigen onderdeel `Opknappen` (in `components/`): één programma in zes standen, met geel wat in die stap is veranderd. Het beeld hangt alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld. Slide 3 en 4 tonen een vaste stand. Doel van `Opknappen`: het dient doel 1 (slide 7 en 9), doel 2 (slide 11) en doel 3 (slide 13).
- Beide versies van het programma staan in de antwoorden (Ontdekken). Wie wil laten zien dat ze dezelfde uitvoer geven, voert ze na slide 5 allebei uit met invoer 12.
