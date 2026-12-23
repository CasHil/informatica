# Lesplan D1.26: Klassen en objecten

Drie spelers in een spel, elk in een eigen dictionary, en bij Yara zit een tikfout. Python stopt pas veel later, op een regel waar niets mis mee is. Tweetallen bedenken een functie die elke speler op dezelfde manier maakt, en daarmee zijn ze al bijna bij een klasse. Ze maken objecten, schrijven methoden en leren zeggen welk object er met `self` bedoeld wordt.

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

Aan het eind van de les kan de leerling:

1. van een gegeven klasse objecten **maken** (`noor = Speler("Noor")`) en een attribuut lezen met een punt (`noor.levens`) (toepassen). Je laat het zien door de regel te schrijven die een speler met een gegeven naam maakt (controlemoment 1 en exit-ticket vraag 1).
2. een methode **schrijven** en bij een aanroep zeggen welk object `self` is (toepassen; bij `noor.raak()` is dat het object van `noor`). Je laat het zien door een methode te schrijven en bij een aanroep `self` aan te wijzen (controlemoment 2, opdracht 2a en 2b en exit-ticket vraag 2).
3. **voorspellen** wat een programma met twee of meer objecten van dezelfde klasse print: elk object heeft zijn eigen attributen (toepassen). Je laat het zien door de uitvoer op te schrijven (controlemoment 3 en 4 en exit-ticket vraag 3).

De doelen komen op slide 6, nadat de leerlingen zelf een maker hebben geschreven en hebben gezien dat alle functies dezelfde eerste parameter hebben.

Vaste woorden: een **klasse** is de mal ("mal" is het beeld, "klasse" de vakterm), een **object** is één ding dat met de mal is gemaakt, een **attribuut** is een eigenschap van een object, een **methode** is een functie in een klasse (meervoud methoden). Een object teken je als **kaart** met **naamkaartjes** eraan. Zeg "een object maken", niet "instantiëren".

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over een functie die een dictionary verandert | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Laat de fout bij Yara opsporen | Opdracht 1: voorspelt, schrijft `maak_speler` |
| 0:11 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:12 | Uitleg stap 1 | 7 | Zet het programma naast dezelfde klasse | Zegt welke regels bij elkaar horen |
| 0:15 | Uitleg stap 2 en voordoen | 8 | Speelt de computer: een object maken | Voorspelt de tweede kaart |
| 0:19 | Controle 1 en 2 | 9 | Twee wisbordvragen | Schrijft op |
| 0:21 | Uitleg stap 3 en voordoen | 10 | Speelt de computer: een methode aanroepen | Zegt bij elke aanroep wie `self` is |
| 0:25 | Controle 3 | 11 | Wisbordvraag | Schrijft een letter op |
| 0:27 | Uitleg stap 4 en controle 4 | 12 | Wisbordvraag over twee objecten | Schrijft een letter op |
| 0:30 | Begeleide inoefening | 13 | Schrijft 2a op het bord | Opdracht 2 |
| 0:36 | Zelfstandig werken | 14 | Loopt rond, begint bij de twijfelaars | Eigen route, deels op de computer |
| 0:46 | Afsluiting | 15 en 16 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is 7 minuten: slide 7 en 8 samen, met bij elke klik een vraag aan de klas.

> **Loopt de les uit?** Klik op slide 7 klik 3 en 4 door met "dit komt zo". Is dat niet genoeg, geef dan `genees` (2b) kant-en-klaar op het bord. Daarna kort je het zelfstandig werken in tot zeven minuten; 4b en 6a tot en met 6d worden dan huiswerk. Sla slide 10 en 11, controle 4 en het exit-ticket nooit over: D1.27 rekent erop dat de leerlingen weten wat `self` is.

## Voorkennis activeren

**Slide 2, 3 minuten.** Een ophaalvraag uit D1.17: wat zet dit programma op het scherm? Iedereen houdt het wisbordje tegelijk omhoog.

```python
def raak(speler):
    speler["levens"] = speler["levens"] - 1

noor = {"naam": "Noor", "levens": 3}
raak(noor)
print(noor["levens"])
```

- Goed: B (2). De parameter `speler` is een tweede naamkaartje aan de dictionary van `noor`.
- A (3): denkt dat de functie een kopie krijgt. Een toekenning aan een sleutel op de kaart verandert buiten wel iets (opdracht 5 van D1.13, opdracht 6 van D1.17).
- C (1): telt twee keer af.
- D (een foutmelding): denkt dat een functie de dictionary van het hoofdprogramma niet kan gebruiken.

Vraag daarna mondeling:

1. "Bij welk ding hoort de functie `raak`?" Bij een speler. "Waar zie je dat aan?" Aan de parameter. Dat antwoord heb je bij het ontdekken nodig.
2. Uit C5.1: "Een tabel met leerlingen is een lijst van dictionaries. Wat is dan een rij, en wat is een kolom?" Een rij is één ding, een kolom één eigenschap. Een object blijkt straks zo'n rij te zijn.

Minder dan 80% goed: teken de kaart van Noor op het bord met twee naamkaartjes, `noor` en `speler`, en loop regel 2 na. Zonder dit beeld is `self` straks niet te volgen.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Eén maker voorkomt een scheve speler; alle functies hebben dezelfde eerste parameter (zelf ontdekt) | `class`, nieuwe woorden |
| 1 | 7 | Een klasse is hetzelfde programma: de maker en de functies onder één naam | Hoe Python het uitvoert |
| 2 | 8 | Python maakt een lege kaart en `__init__` vult hem via `self` | Eigen methoden |
| 3 | 10 | Het object voor de punt wordt `self` | Een methode die een andere methode aanroept |
| 4 | 10 (klik 5 en 7), 12 | Elk object heeft zijn eigen attributen | Twee namen aan één object (D1.27) |

Niet in deze les: overerving, attributen van de klasse zelf, afschermen van attributen en objecten die andere objecten vasthouden (D1.27). `__str__` komt alleen in opdracht 6i van de verdiepingsroute.

**Slides 3 tot 5, 8 minuten: ontdekken.** Noem de woorden klasse en object nog niet.

1. Slide 3: opdracht 1a tot en met 1d, in tweetallen, 4 minuten. Bij Yara staat `"leven"` in plaats van `"levens"`. Loop rond en kijk wie de tikfout ziet.
2. Slide 4, klik: de uitvoer. "Op welke regel stopt Python?" Regel 2. "Op welke regel is de fout gemaakt?" Regel 9. "Wat is daar lastig aan?" De melding wijst naar een regel waar niets mis mee is.
3. Laat twee tweetallen hun `maak_speler` voorlezen en schrijf er één op het bord.
4. Vraag 1e: "Kijk naar `raak` en `leeft`. Wat hebben ze gemeen?" Allebei een speler als eerste parameter. "En `maak_speler`?" Die hoort er ook bij.
5. Slide 5: "Eén mal voor alle spelers, met hun functies erbij. Python heeft daar een vorm voor: een klasse."

Helpende vragen: "Hoe weet je zeker dat de vierde speler ook goed wordt gemaakt?" en "Wie controleert dat?"

**Verbinding:** op slide 7 staat het programma van de klas naast dezelfde klasse; op slide 8 is het object dezelfde kaart als de dictionary uit D1.17.

## Voordoen (hardop denken)

Noem bij elke regel de waarden hardop: de naam, het aantal levens en aan welke kaart `self` hangt. Haken leerlingen af, stel dan de vaste vraag aan een leerling met een naamstokje en ga één klik terug.

**Slide 7, 3 minuten: twee keer hetzelfde programma.** Vraag voor elke klik: "Welke regels rechts horen hierbij?"

| Klik | Wat oplicht | Wat je zegt |
| --- | --- | --- |
| 0 | | "Links jullie programma, rechts hetzelfde programma als klasse. Niets nieuws, alleen anders opgeschreven." |
| 1 | `def maak_speler` en `__init__` | "Jullie maker heet hier `__init__`. Vooraan staat een extra parameter: self, de kaart die gevuld wordt." |
| 2 | de dictionary en de twee regels `self.` | "Links krijgt de kaart sleutels, rechts attributen: self, een punt, de naam." |
| 3 | `def raak(speler)` en `def raak(self)` | "raak staat nu ingesprongen in de klasse. De parameter speler heet daar self." |
| 4 | de drie regels onderaan | "Maken: de naam van de klasse met haakjes. Aanroepen: eerst de speler, dan een punt, zoals bij append." |

**Slide 8, 4 minuten: een object maken.** Vraag bij elke regel: "Aan welke kaart hangt self?"

| Klik | Regel | Wat je zegt |
| --- | --- | --- |
| 1 | 1 | "class: Python onthoudt de mal Speler. Er is nog geen enkele speler." |
| 2 | 6 | "Speler met haakjes. Python maakt eerst een nieuwe, lege kaart." |
| 3 | 2 | "Python roept zelf __init__ aan. self hangt aan de nieuwe kaart, naam krijgt Noor. Eén waarde, twee parameters: self vult Python in." |
| 4 | 3 | "self.naam: op de kaart van self komt een attribuut naam." |
| 5 | 4 | "Elke speler begint met 3 levens. Een speler zonder levens maken kan niet meer." |
| 6 | 6 | "__init__ is klaar. self en naam verdwijnen. De kaart blijft en krijgt het naamkaartje noor." |
| 7 | 7 | Vraag eerst: "Wat komt er nu bij?" Dan: "Dezelfde mal, een tweede kaart met eigen waarden." |
| 8 | 8 | "Een attribuut lezen: het object, een punt, de naam. Daan, 3." |

Zeg na klik 6: "`__init__` geeft niets terug. Python maakt de kaart en geeft hem zelf af."

**Slide 10, 4 minuten: een methode aanroepen.** Vraag bij elke aanroep: "Wie staat er voor de punt?"

| Klik | Regel | Wat je zegt |
| --- | --- | --- |
| 1 | 1 | "De mal van net, met raak erbij. Een functie in een klasse heet een methode." |
| 2 en 3 | 9 en 10 | "Dit ken je: twee kaarten, noor en daan." |
| 4 | 6 | "noor.raak(). Voor de punt staat noor. Aan die kaart hangt self. De haakjes zijn leeg, en toch krijgt raak iets mee." |
| 5 | 7 | "De levens op de kaart van self: 3 min 1 is 2. De kaart van daan blijft zoals hij was." |
| 6 | 11 | "De methode is klaar. self verdwijnt, de kaart houdt zijn nieuwe waarde." |
| 7 | 12 | "Eén mal, twee kaarten, elk met eigen waarden." |

Vraag daarna: "Ik typ `daan.raak()`. Aan welke kaart hangt self dan?" En: "Wat gebeurt er bij `raak(noor)`?" Een `NameError`: de naam `raak` bestaat alleen in de klasse.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Is `Speler` een klasse of een object? En `noor`? | `Speler` is een klasse, `noor` een object | 1 | Wijs op slide 8 de mal (`class Speler`) naast de kaart (`noor`) aan |
| 2 | 9 | Welke regel maakt een speler Sam? | A (`sam = Speler("Sam")`) | 1 | Slide 8, klik 2 tot en met 6; iedereen schrijft de regel voor Yara |
| 3 | 11 | Bij `daan.raak()`: wat is `self`? | C (het object van daan) | 2 | Slide 10, klik 4 en 5; een leerling plakt het briefje "self" op de goede kaart |
| 4 | 12 | Twee spelers Sam; `a.raak()`; wat print `b.levens`? | D (3) | 3 | Twee kaarten op het bord, regel voor regel |
| 5 | 13 | Opdracht 2c: de eerste regel van de uitvoer | `6 2` | 2 en 3 | 2c samen op het bord, zelfstandig werken korter |

Na moment 4 zeg je de regel: "Elke keer dat je de klasse aanroept, komt er een nieuwe kaart met eigen attributen."

**Slide 13, 6 minuten: opdracht 2.**

1. 2a samen: schrijf `leeft` op het bord en denk hardop. "Ingesprongen onder class. De eerste parameter is altijd self. Eruit komt True of False: `return self.levens > 0`."
2. 2b in tweetallen: `genees(self, aantal)`. Help met een vraag ("Welke parameter staat altijd vooraan? Van welke speler zijn de levens?"), niet met het antwoord. Eén tweetal leest voor. Wijs aan: self vooraan, de eigen parameter erachter, en bij `noor.genees(5)` geef je alleen de 5 mee.
3. 2c alleen, daarna de eerste regel van de uitvoer op het wisbordje (moment 5).

Wat een fout antwoord betekent:

- Moment 1: haalt mal (`class Speler`) en kaart (`noor`) door elkaar.
- Moment 2: B telt de parameters van `__init__` (self vult Python zelf in); C roept de maker zelf aan (je roept de klasse aan); D ziet een object nog als dictionary.
- Moment 3: A haalt mal en kaart door elkaar; B leest de aanroep niet ("Wie staat er voor de punt?"); D denkt dat lege haakjes betekenen dat er niets meegaat.
- Moment 4: A denkt dat dezelfde waarde hetzelfde object betekent; B denkt dat een naam maar één keer mag; C haalt een attribuut lezen en een methode zonder `return` door elkaar.
- Moment 5: `6 3` vergeet dat `daan.raak()` een andere kaart raakt; `5 2` leest `genees` als toekenning; `4 2` is de 5 kwijt.

## Zelfstandig werken

**Slide 14, 10 minuten.** Begin pas als moment 3 en 5 goed gingen. De eerste twee minuten werkt iedereen alleen en zonder hulp; daarna eerst de buur, dan jij. Wijs de basisroute aan wie bij moment 3 of 5 twijfelde; de rest kiest zelf.

| Opdracht | Soort | Inhoud | Basisroute | Verdiepingsroute |
| --- | --- | --- | --- | --- |
| 3 | vastzetting | De klasse `Huisdier` lezen, op papier | in de les (5 min) | overslaan |
| 4a | vastzetting | `Rekening` uitvoeren en de fout in `stort` herstellen | in de les (5 min) | in de les |
| 4b | verdieping | `neem_op`: opnemen met een regel | huiswerk | in de les (samen met 4a 7 min) |
| 4c en 4d | verdieping | Een tweede rekening en `overzicht` | huiswerk | huiswerk |
| 5 | synthese | Een klasse `Nummer` en een lijst met objecten | huiswerk | huiswerk |
| 6a tot en met 6d | verdieping | Een methode bewaakt een regel | overslaan | in de les (3 min) |
| 6e tot en met 6i | verdieping | Een tikfout in een attribuut, en `__str__` | overslaan | huiswerk |
| 7 | synthese | Een speler met een rugzak | extra | extra |

Huiswerk: basisroute ongeveer 30 minuten, verdiepingsroute ongeveer 35 minuten, op de computer. Wat van de eigen route in de les niet af is, komt erbij. Opdracht 5 heeft iedereen nodig: D1.27 begint bij een lijst met objecten.

Wie bij moment 3 of 5 twijfelde, werkt de eerste minuten met jou aan opdracht 3. Vraag bij opdracht 3 en 4a "Wat is je volgende stap?", bij 4b en 6 "Hoe controleer je dat?".

Wat je vaak ziet:

- `self` vergeten als eerste parameter: `Rekening.stort() takes 1 positional argument but 2 were given`.
- `saldo` zonder `self.` in een methode: een `NameError`, of een `UnboundLocalError` als de naam ook links van de `=` staat. Vraag: "Van welke rekening is dit saldo?"
- `__init__` met één streepje aan elke kant: bij het maken volgt `TypeError: Rekening() takes no arguments`.
- Een methode die niet is ingesprongen onder `class`.

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur. Op de slide staat de klasse `Hond` met de attributen `naam` en `trucs` (begint op 0) en een lege methode `leer`.

1. Schrijf de regel die een hond Bo maakt. (doel 1: `bo = Hond("Bo")`)
2. Schrijf de regel in `leer` die het aantal trucs 1 hoger maakt. Wat is `self` bij `bo.leer()`? (doel 2: `self.trucs = self.trucs + 1`; het object van `bo`)
3. Er is ook `mik = Hond("Mik")`. Wat is `mik.trucs` na twee keer `bo.leer()`? (doel 3: 0)
4. Wat snap je nog niet?

Sorteer de briefjes na de les op vraag 2. Wie `trucs = trucs + 1` schrijft, of "de klasse" of "alle honden" antwoordt, ziet `self` nog niet als één object. Is bij vraag 2 minder dan 80% goed, stel dan aan het begin van D1.27 de vervolgvraag over `self` eerst aan die leerlingen.

**Slide 16.** De vooruitblik: "Eén speler kan nu voor zichzelf zorgen. Maar een spel heeft teams. Kan een object andere objecten vasthouden?"

## Differentiatie havo/vwo

Deze les is alleen voor vwo. Havo slaat D1.26, D1.27 en D1.28 over en gaat na het practicum verder met D2.1. Een havoleerling die het wil, volgt de basisroute.

- **Basisroute:** een klasse lezen (opdracht 3), een kleine klasse schrijven (opdracht 4) en thuis een dictionary uit D1.17 ombouwen tot een klasse (opdracht 5). Dat is wat doel 1 tot en met 3 vragen.
- **Verdiepingsroute:** slaat opdracht 3 over en onderzoekt waar een klasse wel en niet tegen beschermt (opdracht 6). Een methode kan een regel bewaken, maar een tikfout in een attribuut maakt stil een nieuw attribuut, net als bij een dictionary.
- **Sneller klaar:** opdracht 7, een speler met een lijst als attribuut. Dat is de aanloop naar D1.27.
- **Meer steun nodig:** de leerling legt bij elke aanroep een geel plakbriefje "self" op de goede kaart, en tekent de kaarten zelf zoals op het werkblad.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Klasse | klasse | De mal waarmee je objecten maakt | `class Speler:` | `noor`, dat is een object |
| Object | object | Eén ding dat met de mal is gemaakt | `noor = Speler("Noor")` | De klasse `Speler` zelf |
| `self` | `self` | Het object voor de punt, bij een aanroep van een methode | Bij `daan.raak()` het object van `daan` | De klasse, of alle objecten |
| Eigenschap van een object | attribuut | Een vakje dat bij één object hoort, met een punt erachter | `noor.levens` | `levens` zonder object ervoor |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De klasse is zelf een speler | `Speler.raak()`; moment 1 en moment 3, A | Zeg "klasse" voor de mal en "object" voor een kaart | Slide 8, klik 1: na `class` is er nog geen kaart | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 79 |
| `self` is een vast object, of alle objecten | Moment 3, B; "alle honden" | "Wie staat er voor de punt?" bij elke aanroep | Het gele briefje dat per aanroep verhuist | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 124 en 133 |
| Een attribuut is in een methode gewoon een variabele, zonder `self.` | `levens = levens - 1`; `UnboundLocalError` | Slide 10, klik 5: "de levens op de kaart van self" | "Van welke speler?" Zonder `self.` is het een tijdelijk vakje (D1.12) | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 99 tot en met 101 |
| Dezelfde waarden betekent hetzelfde object | Moment 4, A | Slide 10, klik 5: de kaart van daan blijft | Slide 12: twee kaarten, twee naamkaartjes | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 76 |
| Een object is een dictionary met een andere naam | `noor["levens"]`; moment 2, D | Slide 7: dezelfde kaart, mét eigen methoden | Slide 7: andere schrijfwijze, eigen methoden | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 143 |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, naamstokjes, briefjes voor het exit-ticket, een paar gele plakbriefjes met "self" erop.
- Computers met Python (bijvoorbeeld Thonny) voor opdracht 4 tot en met 7. Opdracht 1 tot en met 3 zijn op papier.
- De `KeyError: 'levens'` op slide 4 is in elke versie van Python 3 gelijk. De andere meldingen zijn die van Python 3.11 en nieuwer. Tot en met 3.9 ontbreekt de naam van de klasse (`__init__() missing …` in plaats van `Huisdier.__init__() missing …`).
