# Lesplan D1.27: Objecten laten samenwerken

Vier leerlingen staan voor de klas: drie spelers en een team. Wie weet hoeveel spelers er nog leven? Het team niet, dat moet het aan elke speler vragen. Zo werken objecten in een programma ook samen. Na het rollenspel schrijven de leerlingen het team in Python. Ze voorspellen ook wat er gebeurt als twee teams dezelfde Noor in hun lijst hebben.

| | |
| --- | --- |
| **Code** | D1.27 |
| **Domein** | D Programmeren, subdomein D1 Ontwikkelen |
| **Eindtermen** | D1 (programmacomponenten ontwikkelen in een imperatieve taal, met abstractie: een programma opbouwen uit klassen waarvan de objecten elkaar gebruiken) |
| **Niveau** | alleen vwo; havo slaat deze les over. In het zelfstandig werken is er een basisroute en een verdiepingsroute |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D1.26 Klassen en objecten |
| **Volgende les** | D1.28 Recursie: een functie die zichzelf aanroept |
| **Voorkennis** | een klasse met `__init__`, attributen en methoden schrijven, een object maken, en zeggen welk object `self` is: het object voor de punt (D1.26); de klasse `Speler` met `raak` en `leeft` (D1.26, slide 10 en opdracht 2a); een object tekenen als kaart met naamkaartjes (D1.26); het naamkaartje: twee namen aan hetzelfde ding (vwo-opdracht 5 van D1.13, opdracht 6 van D1.17); een lijst met `append`, een index en een `for`-lus (D1.13, D1.14); twee paar haken van links naar rechts lezen, "eerst de kaart, dan de sleutel" (D1.17); het kader van een functie en de bladwijzer bij de aanroep (D1.12) |

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een uitdrukking met meer punten van links naar rechts **lezen** (`rood.spelers[1].naam`), in een klasse waarvan een attribuut een lijst met objecten vasthoudt (toepassen). Je laat het zien door te zeggen wat zo'n uitdrukking oplevert (controlemoment 1 en exit-ticket vraag 1).
2. een methode **schrijven** die de objecten langsloopt die het object vasthoudt en van elk een methode aanroept of een attribuut leest (toepassen). Je laat het zien door de regel te schrijven die een speler vraagt of hij leeft (controlemoment 2, opdracht 2a en 2b en exit-ticket vraag 2).
3. **voorspellen** wat een programma doet als twee plekken hetzelfde object vasthouden: het object is gedeeld, niet gekopieerd (toepassen). Je laat het zien door de uitvoer op te schrijven (controlemoment 3 en exit-ticket vraag 3).

De doelen komen op slide 5, na het rollenspel: de leerlingen bedenken eerst zelf dat het team het aan de spelers moet vragen en dat het de spelers zelf vasthoudt.

Vaste woorden: een object **houdt** een ander object **vast** (niet "bevat" of "verwijst naar"). Een object **vraagt** iets aan een ander object: het roept een methode van dat object aan. Een object dat op twee plekken wordt vastgehouden, is **gedeeld**. Klasse, object, attribuut, methode, kaart en naamkaartje gebruik je zoals in D1.26; het vakwoord compositie noem je één keer, bij de afsluiting.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over `raak` en `leeft` | Schrijft een letter op |
| 0:03 | Ontdekken | 3 en 4 | Leidt het rollenspel met vier leerlingen | Speelt mee, maakt opdracht 1 |
| 0:11 | Leerdoelen | 5 | Noemt de drie doelen | Luistert |
| 0:12 | Uitleg stap 1 en voordoen | 6 | Speelt de computer: een team houdt spelers vast | Voorspelt, zegt mee |
| 0:18 | Controle 1 | 7 | Wisbordvraag | Schrijft een letter op |
| 0:20 | Uitleg stap 2 en voordoen | 8 | Speelt de computer: het team vraagt elke speler | Zegt bij elke aanroep wie `self` is |
| 0:26 | Controle 2 | 9 | Wisbordvraag | Schrijft een letter op |
| 0:28 | Uitleg stap 3 en controle 3 | 10 en 11 | Eén speler in twee teams, dan de wisbordvraag | Voorspelt, schrijft een letter op |
| 0:32 | Begeleide inoefening | 12 | Schrijft 2a op het bord | Opdracht 2 |
| 0:37 | Zelfstandig werken | 13 | Loopt rond, begint bij de twijfelaars | Eigen route, deels op de computer |
| 0:46 | Afsluiting | 14 en 15 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is 6 minuten: slide 6 of slide 8, met bij elke klik een vraag aan de klas.

> **Loopt de les uit?** Klik op slide 8 de tweede speler (klik 8 en 9) vlot door, met alleen de vraag "Aan welke kaart hangt self nu?". Is dat niet genoeg, geef dan `raak_iedereen` (2b) kant-en-klaar op het bord. Daarna kort je het zelfstandig werken in tot zes minuten: de basisroute maakt alleen opdracht 3 en doet 4a thuis. Sla slide 10 en 11 en het exit-ticket nooit over: het gedeelde object wordt het vaakst verkeerd voorspeld.

## Voorkennis activeren

**Slide 2, 3 minuten.** Een ophaalvraag uit D1.26: wat zet dit programma op het scherm? De klasse `Speler` staat op het werkblad. Iedereen houdt het wisbordje tegelijk omhoog.

```python
noor = Speler("Noor")
noor.raak()
noor.raak()
print(noor.leeft())
```

- Goed: D (True). 3 levens, twee keer `raak` maakt 1, en `1 > 0` is `True`.
- A (False): telt drie keer af of leest `>` als `>=`.
- B (1): geeft het attribuut `levens` in plaats van wat `leeft` teruggeeft.
- C (None): denkt dat `leeft` niets teruggeeft.

Vraag daarna mondeling:

1. Eerst aan wie bij het exit-ticket van D1.26 op vraag 2 vastliep: "Wat is self op het moment dat Python in raak is?" Het object van `noor`, het object voor de punt.
2. Uit B1.2: "Een lijst heeft 500 namen. Hoeveel vergelijkingen kost lineair zoeken hoogstens?" 500. Het team loopt straks zijn spelers op dezelfde manier langs.

Deze les bouwt op D1.26 (`Speler`, "Wie staat er voor de punt?", het gele kaartje `self`), op het huiswerk van D1.26 (de klasse `Nummer`, opdracht 5 daar), op het naamkaartje uit D1.13 en D1.17, en op `leerlingen[1]["cijfer"]` uit D1.17.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 en 4 | Een object vraagt het aan het object dat het weet, en houdt dat object zelf vast (zelf ontdekt) | Code |
| 1 | 6 | Een attribuut kan een lijst met objecten zijn; je leest de punten van links naar rechts | Een methode die de lijst gebruikt |
| 2 | 8 | Een methode roept een methode van een ander object aan; elke methode heeft zijn eigen `self` | Objecten die elkaar over en weer aanroepen (opdracht 6) |
| 3 | 10 | Twee plekken kunnen hetzelfde object vasthouden: gedeeld, niet gekopieerd | Een kopie maken (opdracht 5e) |

Niet in deze les: overerving (J1.6), een object uit een lijst weghalen en objecten opslaan in een bestand.

**Slides 3 en 4, 8 minuten: het rollenspel.** Vier leerlingen komen voor de klas: drie spelers (Noor, Daan, Yara) en het team. De spelers staan naast elkaar, het team staat ervoor met de rug naar hun kaarten. De regels staan op slide 3.

| Rolkaart | Wat erop staat |
| --- | --- |
| Speler (drie keer: Noor, Daan, Yara) | naam: ... . levens: ❘ ❘ ❘ . `raak()`: zet een streep door één leven. `leeft()`: zeg "ja" als je nog een leven over hebt, anders "nee". |
| Team | naam: Rood. spelers: de drie die achter je staan. `aantal_levend()`: (leeg) |

1. De klas roept methoden aan: drie keer `daan.raak()`, één keer `yara.raak()`. Het team ziet dat niet. (1 minuut)
2. Roep `rood.aantal_levend()` aan. Opdracht 1a in tweetallen: "Schrijf in stappen op wat het team moet doen." Eén tweetal leest voor, het team voert het precies zo uit. Antwoord: 2. Wie voorstelt dat het team de kaarten leest, wijs je op regel 2. (3 minuten)
3. De klas roept drie keer `noor.raak()` aan, jij opnieuw `rood.aantal_levend()`. Opdracht 1b, ja of nee op het wisbordje: "Mag het team het antwoord van net geven?" Nee. Antwoord: 1. (2 minuten)
4. Opdracht 1c: "Wat houdt het team vast?" De spelers zelf; met een lijstje had het team 2 gezegd. (1 minuut)
5. Slide 4: "Een object vraagt het aan een ander object." (1 minuut)

Zeg tot slide 4 niets over attributen of lijsten. Helpende vragen: "Wie weet het antwoord?" en "Hoe kom je erachter zonder te kijken?"

**Verbinding:** op slide 8 komt het rollenspel terug als code; op slide 6 lees je `rood.spelers[1].naam` zoals `leerlingen[1]["cijfer"]` uit D1.17.

## Voordoen (hardop denken)

Noem bij elke regel de waarden hardop: welke kaart de lijst vasthoudt, hoeveel levens een speler heeft en aan welke kaart `self` hangt. Haken leerlingen af, stel dan de vaste vraag aan een leerling met een naamstokje en ga één klik terug. Op slide 6, 8 en 10 heeft elke kaart een nummer; een lijst toont de nummers van de kaarten die hij vasthoudt.

**Slide 6, 6 minuten: een team houdt spelers vast.** De vaste vraag: "Welke kaart houdt wie vast?"

| Klik | Regel | Wat je zegt |
| --- | --- | --- |
| 1 | 1 | "Een tweede mal: Team. De klasse Speler van vorige les staat erboven." |
| 2 | 9 en 10 | "Twee spelers. Elke kaart heeft nu een nummer: kaart 1 en kaart 2." |
| 3 | 11 | "Team met haakjes: een nieuwe kaart, met een naam en een lege lijst spelers." |
| 4 | 6 | "rood.voeg_toe(noor). rood staat voor de punt: dat is self. De parameter speler hangt aan kaart 1." |
| 5 | 7 | "append zet er iets achteraan. Geen kopie van Noor: de lijst houdt kaart 1 zelf vast." |
| 6 | 12 en 13 | "Hetzelfde voor daan. Er zijn nog steeds drie kaarten." |
| 7 | 14 | Vraag eerst: "Wat komt er op het scherm?" Dan: "rood, punt spelers, index 1 is kaart 2, punt naam: Daan." |

Vraag daarna: "Hoe vraag je de levens van de eerste speler van het team op?" `rood.spelers[0].levens`.

**Slide 8, 6 minuten: het team vraagt het aan elke speler.** Dit is het rollenspel in Python. Vraag bij elke aanroep: "Wie staat er voor de punt?"

| Klik | Regel | Wat je zegt |
| --- | --- | --- |
| 1 | | "Het team van net. Daan is intussen drie keer geraakt: 0 levens." |
| 2 | 6 | "rood.aantal_levend(). Voor de punt staat rood: self is het team." |
| 3 | 7 | "Een gewoon vakje om te tellen, zonder self: het hoort bij deze aanroep." |
| 4 | 8 | "De lus pakt de eerste kaart uit de lijst: kaart 1." |
| 5 | 2 | "speler.leeft(). Het team vraagt het aan de speler. Nu hangen er twee kaartjes self: het team in aantal_levend, kaart 1 in leeft." |
| 6 | 3 | "3 is groter dan 0: True." |
| 7 | 10 | "Het team telt er 1 bij. Het kaartje self van leeft is weg." |
| 8 | 8 | "De volgende kaart: kaart 2." |
| 9 | 3 | Vraag eerst: "Aan welke kaart hangt self in leeft nu?" Dan: "0 is niet groter dan 0: False." |
| 10 | 11 | "De lijst is op. Het team geeft 1 terug." |
| 11 | 13 | "Eén aanroep van buiten; het team heeft twee keer een speler iets gevraagd." |

Vraag daarna: "En met dertig spelers?" Dertig keer `leeft`. En: "Waarom kijkt het team niet zelf of `speler.levens > 0`?" Omdat de speler weet wat leven betekent; verandert die regel, dan pas je alleen `Speler` aan.

**Slide 10, 2 minuten: één speler in twee teams.** Laat de klas bij klik 0 hardop voorspellen wat regel 7 en 8 printen. Je hoort vaak 2 en 3.

| Klik | Regel | Wat je zegt |
| --- | --- | --- |
| 1 tot 3 | 1 tot 4 | "Eén speler, twee lege teams. Rood houdt kaart 1 vast." |
| 4 | 5 | "Blauw houdt dezelfde kaart vast. Nergens staat nog een keer Speler met haakjes." |
| 5 | 6 | "noor.raak(). Er verandert één kaart. Hoeveel plekken zien dat?" |
| 6 en 7 | 7 en 8 | "Rood ziet 2, Blauw ook. Een gedeeld object verandert voor iedereen die het vasthoudt." |

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Wat print `rood.spelers[2].naam`? | B (Yara) | 1 | Slide 6, klik 7; samen `rood.spelers[0].levens` lezen |
| 1b | 7 | Na `rood.voeg_toe(noor)`: houdt Rood een kopie van Noor vast, ja of nee? | Nee | 1 | Slide 6, klik 5: de lijst houdt kaart 1 zelf vast |
| 2 | 9 | Welke regel vraagt een speler of hij leeft? | C (`if speler.leeft():`) | 2 | Slide 8, klik 4 en 5: "Wie weet het antwoord?" |
| 3 | 11 | Noor in Rood, drie keer geraakt: wat print `rood.aantal_levend()`? | A (0) | 3 | Slide 10, klik 4 en 5; één kaart en een lijst op het bord |
| 3b | 11 | Twee spelers heten allebei Sam. Zijn dat één gedeeld object, ja of nee? | Nee | 3 | Slide 10, klik 4: gedeeld is één kaart op twee plekken |
| 4 | 12 | Opdracht 2c: de drie getallen | `4 2 2` | 2 en 3 | 2c samen op het bord, zelfstandig werken korter |

**Slide 12, 5 minuten: opdracht 2.**

1. 2a samen: pas `aantal_levend` op het bord aan tot `totaal_levens` en denk hardop. "Wie weet hoeveel levens een speler heeft? De speler. Ik loop `self.spelers` langs en tel `speler.levens` op."
2. 2b in tweetallen: pas `aantal_levend` aan tot `raak_iedereen`. Die roept van elke speler `raak` aan. Eén tweetal leest voor. Wijs aan: het team verandert de levens niet zelf.
3. 2c alleen, daarna de drie getallen op het wisbordje.

Wat een fout antwoord betekent:

- Moment 1: A (Daan) telt de indexen vanaf 1; C (Rood) stopt bij het team; D denkt dat twee punten niet mogen.
- Moment 1b, ja: de leerling denkt dat `voeg_toe` een kopie maakt. Moment 3b, ja: de leerling denkt dat gelijke waarden één object maken.
- Moment 2: A (`leeft(speler)`) is de losse functie van vóór D1.26 (`NameError`); B (`self.leeft()`) vraagt het aan het team zelf (`AttributeError`), de fout die deze vraag moet vangen; D (`Speler.leeft()`) vraagt het aan de mal.
- Moment 3: B (1) denkt dat het team een kopie kreeg, de belangrijkste misconceptie van de les; C (3) haalt `aantal_levend` en `levens` door elkaar; D denkt dat `noor` niet meer mag.
- Moment 4: `4 2 3` ziet `blauw.spelers[2]` als kopie; `5 2 3` slaat die regel over; `4 3 2` telt Yara met 0 levens mee.

## Zelfstandig werken

**Slide 13, 9 minuten.** Begin pas als moment 3 en 4 goed gingen. De eerste twee minuten werkt iedereen alleen en zonder hulp; daarna eerst de buur, dan jij. Wijs de basisroute aan wie bij moment 2 of 3 twijfelde; de rest kiest zelf.

| Opdracht | Inhoud | Basisroute | Verdiepingsroute |
| --- | --- | --- | --- |
| 3 | Een afspeellijst lezen, op papier | in de les (6 min) | overslaan |
| 4a | `totale_duur`, op de computer | begin in de les (3 min), thuis af | in de les (4 min) |
| 4b tot en met 4d | `langste` en `toon` | huiswerk | huiswerk |
| 5a tot en met 5d | Eén nummer in twee lijsten | huiswerk | huiswerk |
| 5e en 5f | Delen of een los exemplaar | overslaan | huiswerk |
| 6a en 6b | Een strijder met een wapen, op papier | overslaan | in de les (5 min) |
| 6c tot en met 6g | Wie is `self`; een gedeeld wapen | overslaan | huiswerk |
| 7 | Zelf een winkelwagen ontwerpen | extra | huiswerk |

Huiswerk: basisroute ongeveer 30 minuten, verdiepingsroute ongeveer 45 minuten, op de computer. Zet de klassen `Nummer` en `Afspeellijst` klaar als `afspeellijst.py`; anders kost overtypen drie minuten en wordt de rest van 4a huiswerk.

Wie bij moment 3 of 4 twijfelde, werkt de eerste minuten met jou aan opdracht 3. Vraag bij opdracht 3 en 4a "Wat is je volgende stap?", bij 4b en 6 "Hoe controleer je dat?".

Wat je vaak ziet:

- `nummers` zonder `self.` in een methode.
- `self.nummers.seconden`: de lijst heeft geen seconden, één nummer wel (`AttributeError`). Vraag: "Welke van de twee is één nummer?"
- De lijst gemaakt buiten `__init__`.
- `voeg_toe("Zomerregen")` met een tekst in plaats van een object.

## Afsluiting (exit-ticket)

**Slide 14, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur. Op de slide staat de klasse `Kast` met een lijst `boeken`. Een `Boek` heeft `titel` en `paginas`; in de kast zitten eerst `a` (Duinpad, 200) en dan `b` (Zeewind, 150).

1. Wat geeft `kast.boeken[1].titel`? (doel 1: Zeewind)
2. Wat hoort op de puntjes in `totaal = totaal + ...`? (doel 2: `boek.paginas`)
3. Daarna: `b.paginas = 250`. Wat geeft `kast.totaal_paginas()`? (doel 3: 450)
4. Wat snap je nog niet?

Sorteer de briefjes na de les op vraag 3. Wie 350 antwoordt, denkt dat de kast een kopie heeft; spreek die leerlingen aan het begin van D1.28 kort aan met de tekening van slide 10, terwijl de klas de ophaalvraag maakt.

Noem bij het inleveren het vakwoord: "Een object opbouwen uit andere objecten heet compositie."

**Slide 15.** De vooruitblik: "Vandaag riep een methode een methode van een ander object aan. Mag een functie ook zichzelf aanroepen?"

## Differentiatie havo/vwo

Deze les is alleen voor vwo. Havo slaat D1.26, D1.27 en D1.28 over en gaat na het practicum verder met D2.1. Een havoleerling die D1.26 vrijwillig volgde, kan meedoen met de basisroute.

- **Basisroute:** twee samenwerkende klassen lezen (opdracht 3), een klasse schrijven die een lijst objecten langsloopt (opdracht 4) en thuis onderzoeken wat er met een gedeeld object gebeurt (5a tot en met 5d). Dat is wat doel 1 tot en met 3 vragen.
- **Verdiepingsroute:** slaat opdracht 3 over. Een attribuut dat één ander object vasthoudt en objecten die elkaar over en weer aanroepen (opdracht 6), kiezen tussen delen en kopiëren (5e en 5f), en zelf twee klassen ontwerpen (opdracht 7).
- **Sneller klaar:** opdracht 7, de winkelwagen.
- **Meer steun nodig:** de leerling tekent de kaarten met een nummer in de hoek en legt bij elke punt in een uitdrukking de vinger op de kaart waar hij dan is.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Vasthouden | vasthouden | Een attribuut is een ander object (of een lijst ervan), geen kopie | `self.spelers` met kaart 1 en 2 | Een lijstje met de levens |
| Vragen | vragen | Een methode roept een methode van een ander object aan | `speler.leeft()` in `aantal_levend` | `speler.levens > 0` in het team |
| Gedeeld | gedeeld | Eén object dat op meer plekken wordt vastgehouden | Noor in Rood en Blauw | Twee spelers die allebei Sam heten |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een toegevoegd object wordt gekopieerd | Moment 3, B; 350 bij het exit-ticket; `4 2 3` | Slide 6, klik 5: geen kopie, de lijst houdt kaart 1 vast | Slide 10, klik 4: "Waar staat nog een keer Speler met haakjes?" | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 66 |
| De lijst heeft de attributen van zijn elementen | `rood.spelers.naam`, `self.nummers.seconden` | Slide 6, klik 7: in stappen lezen | "Welke van de twee is één speler?" Eerst een index of lus | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 111 |
| Twee punten achter elkaar kan niet | Moment 1, D | Slide 6, klik 7, zoals in D1.17 | Bij elke punt sta je op een kaart | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 107 |
| Een speler kan maar in één team | Moment 3, D | Slide 10, klik 4: één kaart, drie plekken | Een kaart kan op zoveel plekken als je wilt | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 75 |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, naamstokjes, briefjes voor het exit-ticket.
- Vier rolkaarten op A4 (drie keer Speler, één keer Team, tekst hierboven bij Uitleg in kleine stappen) en een stift per speler.
- Computers met Python (bijvoorbeeld Thonny) voor opdracht 4, 5, 6c tot en met 6g en 7. Opdracht 1, 2, 3, 6a en 6b zijn op papier.
- Een bestand `afspeellijst.py` met de klassen `Nummer` en `Afspeellijst` van opdracht 3, klaargezet voor opdracht 4.
- Slide 6, 8 en 10 zijn animaties zoals in D1.26. Je kunt erin terugklikken of naar een slide springen: het beeld blijft hetzelfde.
- De meldingen in het werkblad zijn die van Python 3.11 en nieuwer; de laatste regel is in oudere versies van Python 3 gelijk.
