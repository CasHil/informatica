# Lesplan D1.26: Klassen en objecten

| | |
| --- | --- |
| **Code** | D1.26 |
| **Domein** | D Programmeren, subdomein D1 Ontwikkelen |
| **Eindtermen** | D1 (programmacomponenten ontwikkelen in een imperatieve taal, met abstractie: gegevens en de functies die erbij horen samen in één klasse) |
| **Niveau** | alleen vwo; havo slaat deze les over. In het zelfstandig werken is er een basisroute en een verdiepingsroute |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D1.25 Practicum eigen programma: afronden, presenteren en terugkijken |
| **Volgende les** | D1.27 Objecten laten samenwerken |
| **Voorkennis** | een dictionary per ding, met sleutels als eigenschappen, en een waarde veranderen met een toekenning (D1.16, D1.17); `KeyError` (D1.16); functies met parameters en `return` (D1.11); het kader met tijdelijke vakjes van een functie en de bladwijzer bij de aanroep (D1.12); het naamkaartje: twee namen kunnen aan hetzelfde ding hangen, en een functie kan via zijn parameter de inhoud van een lijst of dictionary veranderen (vwo-opdracht 5 van D1.13 en D1.14, opdracht 6 van D1.17); het woord methode en de punt (`scores.append(12)`, `naam.lower()`; D1.13, D1.15) |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. van een gegeven klasse objecten **maken** (`noor = Speler("Noor")`) en een attribuut lezen met een punt (`noor.levens`) (toepassen). Je laat het zien door de regel te schrijven die een speler met een gegeven naam maakt (controlemoment 1 en exit-ticket vraag 1);
2. een methode **schrijven** en bij een aanroep zeggen welk object `self` is (toepassen; bij `noor.raak()` is dat het object van `noor`). Je laat het zien door een methode te schrijven en bij een aanroep `self` aan te wijzen (controlemoment 2, opdracht 1a en 1b en exit-ticket vraag 2);
3. **voorspellen** wat een programma met twee of meer objecten van dezelfde klasse print: elk object heeft zijn eigen attributen (toepassen). Je laat het zien door de uitvoer op te schrijven (controlemoment 3 en 4 en exit-ticket vraag 3).

Waarom dit ertoe doet: in het practicum had bijna iedereen dingen met eigenschappen (spelers, vragen, producten) en losse functies die daar iets mee deden. In een groter programma raakt dat uit elkaar: niemand bewaakt dat elk ding dezelfde eigenschappen heeft, en je moet zelf onthouden welke functie bij welk ding hoort. Een klasse zet de gegevens en de functies die erbij horen op één plek. Bijna alle grote programma's zijn zo opgebouwd, en alles wat de leerlingen al gebruikten met een punt (`lijst.append`, `tekst.lower`, `bestand.write`) blijkt zo te werken.

De doelen komen op slide 6, na de ontdekking. Dat is een bewuste keuze: de leerlingen schrijven eerst zelf een functie die spelers maakt, en zien zelf dat alle functies dezelfde eerste parameter hebben. Daarna krijgt het een naam. De slide toont per doel het werkwoord en het criterium.

Vaste woorden in deze les: een **klasse** is de mal (het woord "mal" gebruik ik als beeld, "klasse" als vakterm). Een **object** is één ding dat met de mal is gemaakt. Een **attribuut** is een eigenschap van een object (`noor.levens`); het meervoud is attributen. Een **methode** is een functie in een klasse (het woord uit D1.15; meervoud methoden). Een object teken ik als een **kaart**, zoals de dictionary in D1.17, met **naamkaartjes** eraan (D1.13). Ik zeg "een object maken", niet "instantiëren".

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Vraag over een functie die een dictionary verandert, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4, 5 | Laat een fout opsporen in drie spelers als dictionary, vraagt om een oplossing | Voorspelt, zoekt de fout, schrijft `maak_speler` |
| 0:11 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1 | 7 | Zet het programma van de leerlingen naast dezelfde klasse | Zegt welke regels bij elkaar horen |
| 0:15 | Uitleg stap 2 en voordoen | 8 | Speelt de computer: een object maken met `__init__` | Voorspelt de tweede kaart |
| 0:19 | Controle 1 | 9 | Wisbordvraag | Schrijft, steekt op |
| 0:21 | Uitleg stap 3 en voordoen | 10 | Speelt de computer: een methode aanroepen | Zegt bij elke aanroep wie `self` is |
| 0:25 | Controle 2 | 11 | Wisbordvraag | Schrijft, steekt op |
| 0:27 | Uitleg stap 4 en controle 3 | 12 | Wisbordvraag over twee objecten, daarna de regel | Schrijft, steekt op |
| 0:30 | Begeleide inoefening en controle 4 | 13 | 1a op het bord, daarna loslaten | Werkblad opdracht 1 |
| 0:36 | Zelfstandig werken | 14 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route, deels op de computer |
| 0:46 | Afsluiting | 15, 16 | Exit-ticket, vooruitblik | Vult briefje in |

Optelling: 3 + 8 + 1 + 3 + 4 + 2 + 4 + 2 + 3 + 6 + 10 + 4 = 50 minuten.

Het langste stuk uitleg achter elkaar zijn slide 7 en 8 samen: 7 minuten (0:12 tot 0:19), met bij elke klik een vraag aan de klas.

Loopt de les uit: eerst vervalt op slide 7 het hardop nalopen van klik 3 en 4 (ik klik ze door en zeg alleen "dit komt zo"; scheelt een minuut). Daarna vervalt opdracht 1b uit de begeleide inoefening: ik geef de methode `genees` dan kant en klaar op het bord (scheelt twee minuten). Is dat niet genoeg, dan kort ik het zelfstandig werken in tot zeven minuten; opdracht 3b en 5a worden dan ook voor de verdiepingsroute huiswerk. Stap 3 (slide 10 en 11), controle 3 en het exit-ticket sla ik nooit over: D1.27 rekent erop dat de leerlingen weten wat `self` is.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit D1.17, met de speler die daar ook stond. Wat zet dit programma op het scherm?

```python
def raak(speler):
    speler["levens"] = speler["levens"] - 1

noor = {"naam": "Noor", "levens": 3}
raak(noor)
print(noor["levens"])
```

Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (2). De parameter `speler` is een tweede naamkaartje aan de dictionary van `noor`. De functie verandert via dat kaartje de inhoud.
- Wie A (3) kiest, denkt dat de functie een kopie krijgt. Dat is de regel van D1.12 te ver doorgetrokken: een toekenning aan de naam `speler` zelf zou buiten niets veranderen, een toekenning aan een sleutel op de kaart wel. Dit is het naamkaartje uit opdracht 5 van D1.13 en opdracht 6 van D1.17.
- Wie C (1) kiest, telt twee keer af.
- Wie D (een foutmelding) kiest, denkt dat een functie de dictionary van het hoofdprogramma niet kan gebruiken.
- Vervolgvraag, mondeling: "Bij welk ding hoort de functie `raak`?" Bij een speler. "Waar zie je dat aan?" Aan de parameter. Dat antwoord heb ik bij het ontdekken nodig.
- Tweede vraag, mondeling, uit C5.1 (een eerdere unit): "Een tabel met leerlingen is een lijst van dictionaries. Wat is dan een rij, en wat is een kolom?" Een rij is één dictionary, dus één ding. Een kolom is één sleutel, dus één eigenschap. Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Wie dit niet weet, ziet een dictionary nog niet als één ding met eigenschappen: ik teken dan de kaart van Noor met zijn sleutels. Een object blijkt straks zo'n rij te zijn.

Valt deze vraag tegen (minder dan 80% goed), dan teken ik de kaart van Noor op het bord met twee naamkaartjes eraan, `noor` en `speler`, en loop ik regel 2 na. Zonder dit beeld is `self` straks niet te volgen.

Waar deze les op bouwt, nagelopen in de lessen zelf:

- D1.16 en D1.17: een dictionary beschrijft één ding, de sleutels zijn zijn eigenschappen. In D1.17 heet zo'n dictionary een kaart. Een sleutel die niet bestaat geeft bij het lezen een `KeyError`; een toekenning aan een nieuwe sleutel voegt stil een paar toe.
- D1.12: bij een aanroep komt er een kader met tijdelijke vakjes, en de regel van de aanroep krijgt een bladwijzer. Mijn animatie gebruikt dezelfde bladwijzer.
- D1.13 (opdracht 5) en D1.17 (opdracht 6), alleen vwo: het naamkaartje. Twee namen kunnen aan hetzelfde ding hangen. Deze les is alleen voor vwo, dus ik mag erop bouwen.
- D1.15: "methode" is iets wat je met een punt achter een waarde aanroept. Vandaag schrijven de leerlingen er zelf een.
- Het practicum (D1.22 tot en met D1.25) gebruik ik alleen als aanleiding ("wie had dingen met eigenschappen?"). Ik reken niet op wat iemand daar precies heeft gebouwd.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Eén functie die alle spelers maakt, voorkomt dat er een speler scheef wordt gemaakt; en alle functies hebben dezelfde eerste parameter (zelf ontdekt) | Nog geen `class`, geen nieuwe woorden |
| 1 | 7 | Een klasse is hetzelfde programma in een andere vorm: de maker en de functies onder één naam | Nog niet hoe Python het uitvoert |
| 2 | 8 | Een object maken: Python maakt een lege kaart en `__init__` vult hem via `self`; een attribuut lees je met een punt | Nog geen eigen methoden |
| 3 | 10 | Een methode aanroepen: het object voor de punt wordt `self` | Geen methode die een andere methode aanroept |
| 4 | 10 (klik 5 tot en met 7), 12 | Elk object heeft zijn eigen attributen | Geen twee namen aan één object (D1.27) |

Bewust niet in deze les: overerving, attributen van de klasse zelf, `__str__` (alleen in opdracht 5c van de verdiepingsroute), afschermen van attributen, en objecten die andere objecten vasthouden (D1.27). Een methode met een extra parameter en een methode met `return` zijn geen nieuwe ideeën maar D1.11 in een klasse; ze komen in de begeleide inoefening (opdracht 1a en 1b).

**Ontdekken (slide 3 tot en met 5, 8 minuten).**

1. Slide 3 en het werkblad, opdracht Ontdekken, in tweetallen (4 minuten). Een programma met drie spelers als dictionary en twee losse functies. Bij Yara staat `"leven"` in plaats van `"levens"`. De leerlingen voorspellen de uitvoer (a), zeggen op welke regel Python stopt en op welke regel de fout zit (b), en schrijven een functie `maak_speler(naam)` waarmee deze fout niet meer kan (c). Ik zeg niets over klassen en loop rond.
2. Slide 4 (2 minuten). Klik: de uitvoer. Twee spelers gaan goed, dan een `KeyError` op regel 2. "Op welke regel stopt Python?" Regel 2. "Op welke regel is de fout gemaakt?" Regel 9. "Wat is daar lastig aan?" De melding wijst naar een regel waar niets mis mee is. Dan lezen twee tweetallen hun `maak_speler` voor. Ik schrijf er één op het bord.
3. Nog op slide 4, vraag d van het werkblad (1 minuut): "Kijk naar `raak` en `leeft`. Wat hebben ze gemeen?" Ze krijgen allebei een speler als eerste parameter: het zijn functies van een speler. "En `maak_speler`?" Die hoort er ook bij.
4. Slide 5 (1 minuut). De ontdekking in één zin: één mal voor alle spelers, met hun functies erbij. Python heeft daar een vorm voor. Die heet een klasse.

**Wat de klas voorspelt bij de animaties (slide 7, 8 en 10).** Op slide 7 zegt de klas voor elke klik welke regels rechts bij elkaar horen. Op slide 8 voorspelt ze voor klik 7 wat er bij komt, en op slide 10 zegt ze bij elke aanroep wie `self` is. Ik zeg waarop ze moet letten: aan welke kaart hangt het kaartje `self`? Na slide 10 verklaart een leerling waarom de kaart van `daan` niet verandert bij `noor.raak()`.

**Verbinding:** op slide 7 zet ik het programma van de klas naast dezelfde klasse (van weergave naar weergave), en op slide 8 teken ik het object als dezelfde kaart als de dictionary uit D1.17.

Ik noem tot slide 5 de woorden klasse en object niet. Vragen die helpen: "Hoe weet je zeker dat de vierde speler ook goed wordt gemaakt?", "Wie controleert dat?".

## Voordoen (hardop denken)

Bij code loop ik elke regel na en noem ik de waarden hardop: de naam, het aantal levens en aan welke kaart `self` hangt. Zie ik leerlingen afhaken (ze kijken weg of kunnen niet zeggen aan welke kaart `self` hangt), dan stop ik, stel ik de vaste vraag aan een leerling die ik met een naamstokje kies en ga ik één klik terug.

**Slide 7, 3 minuten: twee keer hetzelfde programma.** Links het programma dat de klas net schreef, rechts de klasse. Eén klik per paar regels. Voor elke klik vraag ik: "Welke regels rechts horen hierbij?"

| Klik | Wat oplicht | Wat ik zeg |
| --- | --- | --- |
| 0 | | "Links staat jullie programma. Rechts hetzelfde programma zoals Python het graag heeft. Ik heb niets nieuws bedacht, ik heb het anders opgeschreven." |
| 1 | `def maak_speler` en `__init__` | "Jullie maker heet rechts `__init__`, met twee streepjes ervoor en erna. Er staat een extra parameter vooraan: self. Dat is de kaart die gevuld wordt." |
| 2 | de regel met de dictionary en de twee regels `self.` | "Links krijgt de kaart sleutels. Rechts krijgt hij attributen: self, een punt, de naam. De rechte haken en aanhalingstekens zijn weg." |
| 3 | `def raak(speler)` en `def raak(self)` | "De functie raak staat rechts in de klasse, ingesprongen. De parameter speler heet daar self. Meer verschil is er niet." |
| 4 | de drie regels onderaan | "Het gebruik. Een speler maken: de naam van de klasse met haakjes. Een functie van de speler aanroepen: eerst de speler, dan een punt. Die punt ken je van append en lower." |

**Slide 8, 4 minuten: een object maken.** Ik speel de computer. Bij elke regel stel ik dezelfde vraag: "Aan welke kaart hangt self?"

| Klik | Regel | Wat ik zeg |
| --- | --- | --- |
| 1 | 1 | "class: Python onthoudt de mal Speler, zoals bij def. Er is nog geen enkele speler." |
| 2 | 6 | "Speler met haakjes. Python maakt eerst een nieuwe, lege kaart van de klasse Speler." |
| 3 | 2 | "Daarna roept Python zelf __init__ aan. self is een naamkaartje aan de nieuwe kaart. naam krijgt de waarde tussen de haakjes: Noor. Ik heb één waarde meegegeven en er zijn twee parameters: self vult Python zelf in." |
| 4 | 3 | "self.naam: op de kaart van self komt een attribuut naam. Daar gaat de waarde van de parameter in. Links van de = het attribuut, rechts de parameter." |
| 5 | 4 | "Elke speler begint met 3 levens. Dat staat in de mal. Een speler zonder levens maken kan niet meer." |
| 6 | 6 | "__init__ is klaar. Het kaartje self en het vakje naam verdwijnen, zoals altijd bij een functie. De kaart blijft, en krijgt het naamkaartje noor." |
| 7 | 7 | Eerst vragen: "Wat komt er nu bij?" Dan klikken. "Dezelfde mal, een tweede kaart. Eigen naam, eigen levens." |
| 8 | 8 | "Een attribuut lezen: eerst het object, dan een punt, dan de naam van het attribuut. Daan, 3." |

Na klik 6 benoem ik het verschil met `return`: `__init__` geeft niets terug. Python maakt de kaart en geeft hem zelf af.

**Slide 10, 4 minuten: een methode aanroepen.** De vaste vraag bij elke aanroep: "Wie staat er voor de punt?"

| Klik | Regel | Wat ik zeg |
| --- | --- | --- |
| 1 | 1 | "De mal van net, met één functie erbij: raak. Een functie in een klasse heet een methode." |
| 2 | 9 | "Dit ken je: een nieuwe kaart, __init__ vult hem, naamkaartje noor." |
| 3 | 10 | "En een tweede: daan." |
| 4 | 6 | "noor.raak(). Wie staat er voor de punt? noor. Aan die kaart hangt Python het kaartje self. De haakjes zijn leeg, en toch heeft raak een parameter: het object voor de punt." |
| 5 | 7 | "self.levens: de levens op de kaart waar self aan hangt. Eerst rechts: 3 min 1 is 2. Dan bewaren. De kaart van daan blijft zoals hij was." |
| 6 | 11 | "De methode is klaar. Het kaartje self verdwijnt. De kaart houdt zijn nieuwe waarde." |
| 7 | 12 | "noor heeft 2 levens, daan 3. Eén mal, twee kaarten, elk met eigen waarden." |

Na klik 7 vraag ik: "Ik typ nu `daan.raak()`. Aan welke kaart hangt self dan?" Aan die van daan. En: "Wat gebeurt er als ik `raak(noor)` typ, zoals links op slide 7?" Een `NameError`: de naam `raak` bestaat alleen in de klasse.

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Stap 4 leg ik uit op slide 10 (klik 5 en 7: de kaart van daan verandert niet, elk object heeft eigen waarden); slide 12 controleert dat en daarna zeg ik de regel. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken. De voorspellingen bij het ontdekken en op slide 8 (klik 7) zijn geen controlemomenten.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Welke regel maakt een speler met de naam Sam? | A (`sam = Speler("Sam")`) | 1 | Terug naar slide 8, klik 2 tot en met 6; daarna schrijft iedereen de regel voor een speler Yara |
| 2 | 11 | Python voert `daan.raak()` uit. Wat is `self`? | C (het object van daan) | 2 | Terug naar slide 10, klik 4 en 5; ik laat een leerling met een geel plakbriefje "self" naar de goede kaart op het bord lopen |
| 3 | 12 | Twee spelers die allebei Sam heten; `a.raak()`; wat print `b.levens`? | D (3) | 3 | Twee kaarten op het bord tekenen, elk met een eigen naamkaartje, en regel voor regel nalopen |
| 4 | 13 | Werkblad 1c: de eerste regel van de uitvoer | `6 2` | 2 en 3 | 1c samen op het bord met twee kaarten, zelfstandig werken inkorten |

**Begeleide inoefening (slide 13, 6 minuten), werkblad opdracht 1.** De klasse `Speler` van slide 10 staat bovenaan het werkblad.

- 1a: de methode `leeft`, die `True` teruggeeft als de speler nog levens heeft. Ik schrijf hem op het bord en denk hardop (ik doe, jullie helpen): "Een methode is een functie in de klasse, dus ingesprongen onder class. De eerste parameter is altijd self. Wat moet eruit komen? True of False. `return self.levens > 0`. Een methode mag iets teruggeven, net als elke functie."
- 1b: de methode `genees(self, aantal)`, in tweetallen (wij doen). Eén tweetal leest voor. Ik wijs aan: `self` staat vooraan, de eigen parameter erachter, en bij de aanroep `noor.genees(5)` geef je alleen de 5 mee.
- 1c: de uitvoer van een programma met twee spelers voorspellen, alleen (jij doet). Daarna op het wisbordje de eerste regel van de uitvoer.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord B (`Speler(self, "Sam")`): de leerling telt de parameters van `__init__` en geeft er twee mee. `self` vult Python zelf in.
- Moment 1, antwoord C (`__init__("Sam")`): de leerling denkt dat je de maker zelf aanroept, zoals `maak_speler`. Je roept de klasse aan; Python roept `__init__` aan.
- Moment 1, antwoord D (de dictionary): de leerling ziet een object nog als een dictionary. De kaart lijkt erop, de schrijfwijze is anders.
- Moment 2, antwoord A (de klasse): de leerling haalt mal en kaart door elkaar. `self` is altijd één object.
- Moment 2, antwoord B (het object van noor): de leerling heeft onthouden wat er op slide 10 gebeurde en leest de aanroep niet. De vraag "Wie staat er voor de punt?" opnieuw stellen.
- Moment 2, antwoord D (niets): de leerling ziet lege haakjes en denkt dat er dan niets wordt meegegeven.
- Moment 3, antwoord A (2): de leerling denkt dat twee objecten met dezelfde naam erin hetzelfde object zijn. De waarde van een attribuut zegt niets over welke kaart het is.
- Moment 3, antwoord B (een foutmelding): de leerling denkt dat een naam maar één keer gebruikt mag worden.
- Moment 3, antwoord C (None): de leerling haalt het lezen van een attribuut en het aanroepen van een methode zonder `return` door elkaar.
- Moment 4, `4 2`: `genees(5)` is gelezen als "zet op 5 en trek af" of de 5 is vergeten. `6 3`: de leerling vergeet dat `daan.raak()` een andere kaart raakt. `5 2`: `genees` is gelezen als een toekenning in plaats van een optelling.

## Zelfstandig werken

**Slide 14, 10 minuten.** Begin pas als moment 2 en 4 goed gingen. Anders doe ik 1c samen op het bord met twee kaarten en kort ik het zelfstandig werken in; wat dan niet lukt, wordt huiswerk.

De instructie telt mee in de tien minuten en staat ook op de slide:

- Wat: basisroute opdracht 2, dan 3a; verdiepingsroute 3a, 3b, dan 5a.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: tien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 7.

| Opdracht | Soort | Inhoud | Basisroute | Verdiepingsroute |
| --- | --- | --- | --- | --- |
| 2 | vastzetting | Een klasse `Huisdier` lezen op papier: objecten tellen, uitvoer voorspellen, `self` aanwijzen, een `TypeError` uitleggen | in de les | overslaan |
| 3a | synthese | Een klasse `Rekening` schrijven op de computer, met `stort` | in de les | in de les |
| 3b | verdieping | `neem_op`: opnemen met een regel | huiswerk | in de les |
| 3c | vastzetting | Een methode `overzicht` | huiswerk | huiswerk |
| 4 | synthese | Van dictionary naar klasse: een klasse `Nummer` en een lijst met objecten | huiswerk | huiswerk |
| 5a | verdieping | Waarom een methode en geen losse toekenning | overslaan | in de les |
| 5b | verdieping | Wat een tikfout in een attribuut doet | overslaan | huiswerk |
| 5c | verdieping | `__str__`: een object printen | overslaan | huiswerk |
| 6 | synthese | Een klasse `Dobbelsteen` met `random` | overslaan | huiswerk |
| 7 | synthese | Een speler met een rugzak (een lijst als attribuut) | extra | extra |

Wat de leerling in tien minuten doet. Basisroute: opdracht 2 op papier (5 minuten), daarna 3a (5 minuten). Verdiepingsroute: 3a en 3b (7 minuten), daarna 5a (3 minuten). Het is voor iedereen de eerste klasse die ze zelf typen, dus meer past er niet in. Wie 3a niet afkrijgt, maakt hem thuis af.

Wie bij moment 2 of 4 nog onder de balk zat, werkt de eerste minuten met mij aan opdracht 2, de makkelijkste, en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 en 3a vraag ik "Wat is je volgende stap?", bij 3b en 5a "Hoe controleer je dat?".

Wie welke route neemt: ik wijs de basisroute aan voor wie bij moment 2 of 4 twijfelde, de rest kiest zelf.

Huiswerk basisroute: 3b, 3c en 4, ongeveer 30 minuten, op de computer. Huiswerk verdiepingsroute: 3c, 4, 5b, 5c en 6, ongeveer 40 minuten, op de computer. Wat van de eigen route in de les niet af is, komt erbij. Opdracht 4 heeft iedereen nodig: D1.27 begint bij een lijst met objecten.

Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wat ik veel zie: `self` vergeten als eerste parameter (de melding `Rekening.stort() takes 1 positional argument but 2 were given`), `saldo` zonder `self.` ervoor in een methode (een `NameError`, of een `UnboundLocalError` als de naam ook links van de `=` staat), `__init__` met één streepje aan elke kant (bij het maken volgt dan `TypeError: Rekening() takes no arguments`), en een methode die niet is ingesprongen onder `class`. Bij de eerste twee vraag ik: "Van welke rekening is dit saldo?"

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur. Op de slide staat de klasse `Hond` met `__init__` (attributen `naam` en `trucs`, die begint op 0) en een lege methode `leer`.

1. Schrijf de regel die een hond met de naam Bo maakt. (doel 1, antwoord: `bo = Hond("Bo")`)
2. Schrijf de regel in `leer` die het aantal trucs 1 hoger maakt. Wat is `self` bij `bo.leer()`? (doel 2, antwoord: `self.trucs = self.trucs + 1`; het object van `bo`)
3. Er is ook `mik = Hond("Mik")`. Na twee keer `bo.leer()`: wat print `print(mik.trucs)`? (doel 3, antwoord: 0)
4. Wat snap je nog niet?

Na de les sorteer ik de briefjes op vraag 2. Wie `trucs = trucs + 1` schrijft zonder `self.`, of bij `self` "de klasse" of "alle honden" antwoordt, ziet `self` nog niet als één object. Die leerlingen krijgen bij de ophaalvraag van D1.27 als eerste de beurt bij de vervolgvraag; dat staat ook in het lesplan van D1.27.

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … %. Vraag 2: goed … %, `trucs = trucs + 1` zonder `self.` … %, "self is de klasse" of "alle honden" … %. Vraag 3: 0 … %, 2 … %, anders … %. Is bij vraag 2 minder dan 80% goed, dan stel ik aan het begin van D1.27 de vervolgvraag over `self` eerst aan de leerlingen die hier vastliepen.

Slide 16 is de vooruitblik: één speler kan nu voor zichzelf zorgen. Maar een spel heeft teams. Kan een object andere objecten vasthouden?

## Differentiatie havo/vwo

Deze les is alleen voor vwo. Havo slaat D1.26, D1.27 en D1.28 over en gaat na het practicum verder met D2.1. Klassen en objecten horen voor havo niet bij de stof; een havoleerling die het wil, kan de les volgen met de basisroute.

Binnen vwo zijn er twee routes in het zelfstandig werken:

- **Basisroute:** een klasse lezen (opdracht 2, vastzetting), een kleine klasse schrijven met een `__init__` en twee methoden (opdracht 3, synthese; in de les 3a, thuis 3b en 3c), en thuis een dictionary uit D1.17 ombouwen tot een klasse (opdracht 4, synthese). Dat is wat doel 1 tot en met 3 vragen.
- **Verdiepingsroute:** slaat de leesopdracht over en onderzoekt waar een klasse wel en niet tegen beschermt (opdracht 5, verdieping). Een methode kan een regel bewaken (levens nooit onder 0), maar Python verbiedt niemand om het attribuut rechtstreeks te veranderen, en een tikfout in een attribuut maakt stil een nieuw attribuut, net als bij een dictionary. Thuis `__str__` (5c) en een klasse die een bibliotheek gebruikt (opdracht 6, synthese, met `random` uit D1.21).
- **Sneller klaar (beide):** opdracht 7 (synthese), een speler met een lijst als attribuut. Dat is de aanloop naar D1.27.
- **Meer steun nodig:** bij elke aanroep een geel plakbriefje "self" op de goede kaart leggen. De kaarten van de objecten tekent de leerling zelf, zoals bovenaan het werkblad.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Klasse | klasse | De mal waarmee je objecten maakt | `class Speler:` | `noor`, dat is een object |
| Object | object | Eén ding dat met de mal is gemaakt, als kaart met een naamkaartje | `noor = Speler("Noor")` | De klasse `Speler` zelf |
| `self` | `self` | Het object voor de punt, bij een aanroep van een methode | Bij `daan.raak()` is `self` het object van `daan` | De klasse, of alle objecten tegelijk |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De klasse is zelf een speler | `Speler.raak()`, of antwoord A bij moment 2 | Ik zeg "klasse" voor de mal en "object" voor een kaart, en wissel die woorden niet af | Slide 8, klik 1: na `class` is er nog geen enkele kaart. De mal is geen koekje | Hypothese |
| `self` moet je zelf meegeven | Antwoord B bij moment 1; `noor.raak(noor)` | Op slide 8 (klik 3) zeg ik dat Python `self` zelf invult | Slide 10, klik 4: het object voor de punt wordt `self` | Hypothese |
| `self` is een vast object, of alle objecten tegelijk | Antwoord B bij moment 2; "alle honden" in het exit-ticket | De vaste vraag "Wie staat er voor de punt?" bij elke aanroep op slide 10 | Het gele plakbriefje dat per aanroep verhuist | Hypothese |
| In een methode kun je een attribuut zonder `self.` gebruiken | `levens = levens - 1` in `raak`; een `UnboundLocalError` of `NameError` (opdracht 3, tijdens het rondlopen) | Op slide 10 (klik 5) zeg ik hardop "self.levens: de levens op de kaart van self" | "Van welke speler?" Zonder `self.` is het een tijdelijk vakje in het kader van de methode (D1.12), dat verdwijnt | Hypothese |
| Twee objecten met dezelfde waarden zijn hetzelfde object | Antwoord A bij moment 3 | Op slide 10 (klik 5) benoem ik dat de kaart van daan blijft zoals hij was | Slide 12: twee kaarten, elk een eigen naamkaartje | Hypothese |
| `__init__` roep je zelf aan | Antwoord C bij moment 1; `noor.__init__("Noor")` | Op slide 8 zeg ik dat Python `__init__` aanroept, niet de leerling | Slide 8, klik 2 en 3: je roept de klasse aan, Python roept `__init__` aan | Hypothese |
| Een klasse beschermt tegen elke fout | Zegt dat een tikfout in een attribuut nu een foutmelding geeft (opdracht 5b; geen controlemoment) | Op slide 8 (klik 5) zeg ik alleen dat een speler zonder levens niet meer ontstaat | Opdracht 5b (verdieping): `noor.leven = 2` maakt stil een nieuw attribuut. Wat de klasse wel regelt: elk object begint compleet | Hypothese |
| Een object is een dictionary met een andere naam | `noor["levens"]`; antwoord D bij moment 1 | Op slide 7 zeg ik dat het dezelfde kaart is in een andere schrijfwijze, mét eigen methoden | Slide 7: zelfde idee, andere schrijfwijze. Een object heeft daarbij eigen methoden | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- D1.26` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften (de controlemomenten, doel 1 tot en met 3), briefjes voor het exit-ticket, een paar gele plakbriefjes met "self" erop (herstel bij moment 2, doel 2).
- Computers met Python (bijvoorbeeld Thonny) voor opdracht 3, 4, 5, 6 en 7 (zelf een klasse schrijven en testen, doel 2). De opdracht Ontdekken en opdracht 1 en 2 zijn op papier.
- De foutmelding op slide 4 (`KeyError: 'levens'`) is in elke versie van Python 3 gelijk. De meldingen in het werkblad en de antwoorden zijn die van Python 3.11 en nieuwer (nagelopen met Python 3.13). Wat op oudere versies anders is: tot en met Python 3.9 staat er `__init__() missing 1 required positional argument: 'soort'` en `stort() takes 1 positional argument but 2 were given`, zonder de naam van de klasse ervoor; vanaf 3.10 staat die er wel (`Huisdier.__init__()`, `Rekening.stort()`). Vanaf 3.11 staat er in het venster boven de melding ook een regel met `~` en `^` onder het stuk code waar het misging.
- Slide 7 gebruikt het eigen onderdeel `Vertaal` (twee programma's naast elkaar, per klik lichten de regels op die bij elkaar horen). Slide 8 en 10 gebruiken het gedeelde onderdeel `ObjectSpoor` (in `addon/components/`): de code met de regel die nu draait, en elk object als kaart met naamkaartjes. Hetzelfde onderdeel staat in D1.27. Het beeld hangt alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld.
