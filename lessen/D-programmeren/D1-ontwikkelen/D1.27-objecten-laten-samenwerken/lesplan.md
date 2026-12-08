# Lesplan D1.27: Objecten laten samenwerken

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
| **Voorkennis** | een klasse met `__init__`, attributen en methoden schrijven, een object maken, en zeggen welk object `self` is: het object voor de punt (D1.26); de klasse `Speler` met `raak` en `leeft` (D1.26, slide 10 en opdracht 1a); een object tekenen als kaart met naamkaartjes (D1.26); het naamkaartje: twee namen aan hetzelfde ding (vwo-opdracht 5 van D1.13, opdracht 6 van D1.17); een lijst met `append`, een index en een `for`-lus (D1.13, D1.14); twee paar haken van links naar rechts lezen, "eerst de kaart, dan de sleutel" (D1.17); het kader van een functie en de bladwijzer bij de aanroep (D1.12) |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een uitdrukking met meer punten van links naar rechts **lezen** (`rood.spelers[1].naam`), in een klasse waarvan een attribuut een lijst met objecten vasthoudt (toepassen). Je laat het zien door te zeggen wat zo'n uitdrukking oplevert (controlemoment 1 en exit-ticket vraag 1);
2. een methode **schrijven** die de objecten langsloopt die het object vasthoudt en van elk een methode aanroept of een attribuut leest (toepassen). Je laat het zien door de regel te schrijven die een speler vraagt of hij leeft (controlemoment 2, opdracht 1a en 1b en exit-ticket vraag 2);
3. **voorspellen** wat een programma doet als twee plekken hetzelfde object vasthouden: het object is gedeeld, niet gekopieerd (toepassen). Je laat het zien door de uitvoer op te schrijven (controlemoment 3 en exit-ticket vraag 3).

Waarom dit ertoe doet: geen enkel programma van enige omvang bestaat uit één klasse. Een spel heeft teams met spelers, een winkel een wagen met producten, een muziekapp afspeellijsten met nummers. Wie objecten kan laten samenwerken, bouwt een groot programma op uit kleine stukken die elk hun eigen werk doen. Dat is het opdelen van D1.19, nu met gegevens erbij.

De doelen komen op slide 5, na het rollenspel. Dat is een bewuste keuze: de leerlingen bedenken eerst zelf dat het team het aan de spelers moet vragen, en merken zelf dat het team de spelers vasthoudt en geen kopie van hun gegevens. De slide toont per doel het werkwoord en het criterium.

Vaste woorden in deze les: een object **houdt** een ander object **vast** (ik zeg niet "bevat" en niet "verwijst naar"). Een object **vraagt** iets aan een ander object: het roept een methode van dat object aan. Een object dat op twee plekken wordt vastgehouden is **gedeeld**. De woorden klasse, object, attribuut, methode, kaart en naamkaartje gebruik ik zoals in D1.26. Het vakwoord compositie noem ik één keer, bij de afsluiting.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Vraag over `raak` en `leeft`, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4 | Leidt het rollenspel met vier leerlingen | Speelt een object of roept methoden aan, schrijft op wat het team moet doen |
| 0:11 | Leerdoelen | 5 | Benoemt de drie doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1 en voordoen | 6 | Speelt de computer: een team dat spelers vasthoudt | Voorspelt, zegt mee |
| 0:18 | Controle 1 | 7 | Wisbordvraag | Schrijft, steekt op |
| 0:20 | Uitleg stap 2 en voordoen | 8 | Speelt de computer: het team vraagt het aan elke speler | Zegt bij elke aanroep wie `self` is |
| 0:26 | Controle 2 | 9 | Wisbordvraag | Schrijft, steekt op |
| 0:28 | Uitleg stap 3 en controle 3 | 10, 11 | Eén speler in twee teams, daarna de wisbordvraag | Voorspelt, schrijft, steekt op |
| 0:32 | Begeleide inoefening en controle 4 | 12 | 1a op het bord, daarna loslaten | Werkblad opdracht 1 |
| 0:37 | Zelfstandig werken | 13 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route, deels op de computer |
| 0:46 | Afsluiting | 14, 15 | Exit-ticket, vooruitblik | Vult briefje in |

Optelling: 3 + 8 + 1 + 6 + 2 + 6 + 2 + 4 + 5 + 9 + 4 = 50 minuten.

Het langste stuk uitleg achter elkaar is het voordoen op slide 6 of slide 8: 6 minuten, met bij elke klik een vraag aan de klas.

Loopt de les uit: eerst klik ik op slide 8 de tweede speler (klik 8 en 9) vlot door met alleen de vraag "Aan welke kaart hangt self nu?" (scheelt een minuut). Daarna vervalt opdracht 1b uit de begeleide inoefening: ik geef `raak_iedereen` dan kant en klaar op het bord (scheelt anderhalve minuut). Is dat niet genoeg, dan kort ik het zelfstandig werken in tot zes minuten; de basisroute maakt dan alleen opdracht 2 en doet 3a helemaal thuis. Stap 3 (slide 10 en 11) en het exit-ticket sla ik nooit over: het gedeelde object is het idee dat leerlingen het vaakst verkeerd voorspellen.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit D1.26. De klasse `Speler` staat bovenaan het werkblad. Wat zet dit programma op het scherm?

```python
noor = Speler("Noor")
noor.raak()
noor.raak()
print(noor.leeft())
```

Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: D (True). Een nieuwe speler heeft 3 levens, twee keer `raak` maakt 1, en `1 > 0` is `True`.
- Wie A (False) kiest, telt drie keer af of leest `>` als `>=`.
- Wie B (1) kiest, geeft het attribuut `levens` in plaats van wat `leeft` teruggeeft.
- Wie C (None) kiest, denkt dat `leeft` niets teruggeeft.
- Vervolgvraag, mondeling: "Wat is self op het moment dat Python in raak is?" Het object van `noor`: het object voor de punt. Die vraag stel ik eerst aan de leerlingen die bij het exit-ticket van D1.26 op vraag 2 vastliepen. Dat heb ik daar beloofd, en ik heb `self` vandaag in elke stap nodig.
- Tweede vraag, mondeling, uit B1.2 (een eerdere unit): "Een lijst heeft 500 namen. Hoeveel vergelijkingen kost lineair zoeken hoogstens, in het ergste geval?" 500: elke naam wordt bekeken. Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Wie dit niet weet, loopt een lijst nog niet als rij af: ik laat het kort op het bord zien. Dat langslopen heb ik straks nodig, want het team loopt zijn spelers op dezelfde manier langs.

Waar deze les op bouwt, nagelopen in de lessen zelf:

- D1.26: de klasse `Speler` met `__init__`, `raak` (slide 10) en `leeft` (opdracht 1a, samen op het bord gemaakt). De vraag "Wie staat er voor de punt?" en het gele kaartje `self` komen daarvandaan. De animatie is dezelfde (`ObjectSpoor`), nu met een nummer op elke kaart.
- D1.26, opdracht 4 (huiswerk voor iedereen): een klasse `Nummer` en een lijst met objecten in een `for`-lus. Wie dat niet af heeft, vindt de klasse op het werkblad van vandaag.
- D1.13 en D1.17 (vwo): het naamkaartje. Twee namen kunnen aan hetzelfde ding hangen. Stap 3 is dat idee met objecten.
- D1.17: `leerlingen[1]["cijfer"]` lees je van links naar rechts. `rood.spelers[1].naam` lees ik op dezelfde manier.
- D1.12: elke aanroep heeft een eigen kader. Daarom kunnen er op slide 8 twee kaartjes `self` tegelijk hangen.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | Een object dat iets niet weet, vraagt het aan het object dat het wel weet; en het houdt dat object zelf vast (zelf ontdekt) | Nog geen code |
| 1 | 6 | Een attribuut kan een lijst met andere objecten zijn; je leest de punten van links naar rechts | Nog geen methode die de lijst gebruikt |
| 2 | 8 | Een methode roept een methode van een ander object aan; elke methode heeft zijn eigen `self` | Geen objecten die elkaar over en weer aanroepen (verdiepingsroute, opdracht 5) |
| 3 | 10 | Twee plekken kunnen hetzelfde object vasthouden: gedeeld, niet gekopieerd | Geen kopie maken (verdiepingsroute, opdracht 4d) |

Bewust niet in deze les: overerving. Die staat alleen in opdracht 7, duidelijk gemarkeerd als extra buiten de lesstof. Ook niet: een attribuut dat precies één ander object vasthoudt (verdiepingsroute, opdracht 5), een object uit een lijst weghalen, en objecten opslaan in een bestand.

**Ontdekken (slide 3 en 4, 8 minuten): het rollenspel.**

Vier leerlingen komen voor de klas. Drie krijgen een rolkaart Speler (Noor, Daan, Yara), één de rolkaart Team. De spelers staan naast elkaar, het team staat ervoor met de rug naar hun kaarten. De rolkaarten:

| Rolkaart | Wat erop staat |
| --- | --- |
| Speler (drie keer: Noor, Daan, Yara) | naam: ... . levens: ❘ ❘ ❘ . `raak()`: zet een streep door één leven. `leeft()`: zeg "ja" als je nog een leven over hebt, anders "nee". |
| Team | naam: Rood. spelers: de drie die achter je staan. `aantal_levend()`: (leeg) |

De regels staan op slide 3: een object doet alleen wat op zijn kaart staat, het team mag de kaarten van de spelers niet lezen, het team mag wel methoden van spelers aanroepen.

1. (1 minuut) De klas roept methoden aan, ik wijs de beurt: drie keer `daan.raak()`, één keer `yara.raak()`. De spelers strepen levens weg. Het team ziet dat niet.
2. (3 minuten) Ik roep `rood.aantal_levend()` aan. Op de kaart van het team staat daar niets. Werkblad, Ontdekken a, in tweetallen: "Schrijf in stappen op wat het team moet doen." Eén tweetal leest voor, het team voert het precies zo uit: het vraagt elke speler "leef je nog?" en telt de ja's. Antwoord: 2. Wie voorstelt dat het team de kaarten leest, wijs ik op regel 2.
3. (2 minuten) De klas roept drie keer `noor.raak()` aan. Ik roep opnieuw `rood.aantal_levend()` aan. Werkblad b, iedereen schrijft op het wisbordje ja of nee: "Mag het team het antwoord van net geven?" Nee: het team vraagt het opnieuw. Antwoord: 1.
4. (1 minuut) Werkblad c: "Wat houdt het team vast: de spelers zelf, of een lijstje met hun levens?" De spelers zelf. Met een lijstje had het team 2 gezegd.
5. (1 minuut) Slide 4. De ontdekking in één zin: een object vraagt het aan een ander object.

**Wat de klas voorspelt bij de animaties (slide 6, 8 en 10).** Op slide 6 voorspelt de klas voor klik 7 wat er op het scherm komt, op slide 8 zegt ze voor klik 9 aan welke kaart `self` hangt, en op slide 10 voorspelt ze bij klik 0 wat regel 7 en 8 printen. Ik zeg waarop ze moet letten: welke kaart houdt wie vast, en aan welke kaart hangt `self`? Na slide 10 verklaart een leerling waarom Rood en Blauw hetzelfde zien.

**Verbinding:** op slide 8 laat ik het rollenspel van slide 3 terugkomen als code (van weergave naar weergave: het team dat elke speler vraagt of hij leeft), en op slide 6 lees ik `rood.spelers[1].naam` zoals `leerlingen[1]["cijfer"]` uit D1.17.

Ik zeg tot slide 4 niets over attributen of lijsten. Vragen die helpen: "Wie weet het antwoord?", "Hoe kom je erachter zonder te kijken?".

## Voordoen (hardop denken)

Bij code loop ik elke regel na en noem ik de waarden hardop: welke kaart de lijst vasthoudt, hoeveel levens een speler heeft en aan welke kaart `self` hangt. Zie ik leerlingen afhaken (ze kijken weg of kunnen niet zeggen aan welke kaart `self` hangt), dan stop ik, stel ik de vaste vraag aan een leerling die ik met een naamstokje kies en ga ik één klik terug.

Op slide 6, 8 en 10 heeft elke kaart een nummer. Een lijst die kaarten vasthoudt, toont de nummers van die kaarten. Eén klik per denkstap.

**Slide 6, 6 minuten: een team houdt spelers vast.** De vaste vraag: "Welke kaart houdt wie vast?"

| Klik | Regel | Wat ik zeg |
| --- | --- | --- |
| 1 | 1 | "Een tweede mal: Team. De klasse Speler van vorige les staat erboven; die laat ik hier weg." |
| 2 | 9, 10 | "Twee spelers, zoals vorige les. Elke kaart heeft nu een nummer: kaart 1 en kaart 2." |
| 3 | 11 | "Team met haakjes: een nieuwe kaart, __init__ vult hem. Een naam, en een attribuut spelers. Dat is een lege lijst." |
| 4 | 6 | "rood.voeg_toe(noor). Wie staat er voor de punt? rood: dat is self. Tussen de haakjes staat noor. De parameter speler is een tweede naamkaartje aan kaart 1." |
| 5 | 7 | "self.spelers: de lijst op de kaart van het team. append zet er iets achteraan. Wat? Geen kopie van Noor. De lijst houdt kaart 1 zelf vast: daarom staat er een 1." |
| 6 | 12, 13 | "Hetzelfde voor daan. De lijst houdt nu kaart 1 en kaart 2 vast. Er zijn nog steeds drie kaarten." |
| 7 | 14 | Eerst vragen: "Wat komt er op het scherm?" Dan: "Ik lees van links naar rechts. rood: het team. Punt spelers: zijn lijst. [1]: de kaart op index 1, dat is kaart 2. Punt naam: de naam op die kaart. Daan." |

Na klik 7 vraag ik: "Hoe vraag je de levens van de eerste speler van het team op?" `rood.spelers[0].levens`.

**Slide 8, 6 minuten: het team vraagt het aan elke speler.** Dit is het rollenspel in Python. De vaste vraag bij elke aanroep: "Wie staat er voor de punt?"

| Klik | Regel | Wat ik zeg |
| --- | --- | --- |
| 1 | | "Het team van net. Daan is intussen drie keer geraakt: 0 levens." |
| 2 | 6 | "rood.aantal_levend(). Voor de punt staat rood: self is het team." |
| 3 | 7 | "Een gewoon vakje om te tellen. Geen self ervoor: het is van deze ene aanroep, niet van het team." |
| 4 | 8 | "self.spelers: de lijst van het team. De lus pakt de eerste kaart: kaart 1. speler is een naamkaartje aan die kaart." |
| 5 | 2 | "speler.leeft(). Het team leest de kaart niet zelf: het vraagt het aan de speler. Wie staat er voor de punt? speler, kaart 1. Kijk: er hangen nu twee kaartjes self. In aantal_levend is self het team. In leeft is self kaart 1." |
| 6 | 3 | "3 is groter dan 0. De speler geeft True terug aan het team." |
| 7 | 10 | "Het antwoord was True, dus het team telt er 1 bij. Het kaartje self van leeft is weg." |
| 8 | 8 | "De volgende kaart uit de lijst: kaart 2." |
| 9 | 3 | Eerst vragen: "Aan welke kaart hangt self in leeft nu?" Dan: "Dezelfde vraag aan een ander object. 0 is niet groter dan 0: False. Het team telt niets bij." |
| 10 | 11 | "De lijst is op. Het team geeft zijn telling terug: 1." |
| 11 | 13 | "Eén aanroep van buiten. Het team heeft daarvoor twee keer een speler iets gevraagd." |

Na klik 11 vraag ik: "En met dertig spelers?" Dertig keer `leeft`, en de regel met `print` verandert niet. En: "Waarom vraagt het team `speler.leeft()` en kijkt het niet zelf of `speler.levens > 0`?" Omdat de speler weet wat leven betekent. Als die regel verandert (een schild, een extra leven), hoeft alleen de klasse `Speler` aangepast.

**Slide 10, 2 minuten: één speler in twee teams.** Bij klik 0 voorspelt de klas hardop wat regel 7 en 8 printen. Veel gehoord: 2 en 3.

| Klik | Regel | Wat ik zeg |
| --- | --- | --- |
| 1 tot 3 | 1 tot 4 | "Eén speler, twee lege teams. Team Rood houdt kaart 1 vast." |
| 4 | 5 | "Team Blauw houdt dezelfde kaart vast. Er is geen tweede Noor gemaakt: nergens staat nog een keer Speler met haakjes. Eén kaart, drie plekken die hem vasthouden." |
| 5 | 6 | "noor.raak(). Er verandert één kaart. Hoeveel plekken zien dat?" |
| 6, 7 | 7, 8 | "Rood kijkt op kaart 1: 2. Blauw kijkt op dezelfde kaart: ook 2. Een gedeeld object verandert voor iedereen die het vasthoudt." |

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken. De voorspellingen in het rollenspel en op slide 6, 8 en 10 zijn geen controlemomenten.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Team Rood kreeg Noor, Daan en Yara. Wat print `rood.spelers[2].naam`? | B (Yara) | 1 | Terug naar slide 6, klik 7; samen `rood.spelers[0].levens` lezen in vier stappen |
| 2 | 9 | In de lus van het team: welke regel vraagt een speler of hij leeft? | C (`if speler.leeft():`) | 2 | Terug naar slide 8, klik 4 en 5, met de vraag "Wie weet het antwoord?" |
| 3 | 11 | Noor zit in team Rood en wordt daarna drie keer geraakt. Wat print `rood.aantal_levend()`? | A (0) | 3 | Terug naar slide 10, klik 4 en 5; daarna het programma op het bord tekenen: één kaart, een naamkaartje en een lijst |
| 4 | 12 | Werkblad 1c: de drie getallen van de uitvoer | `4 2 2` | 2 en 3 | 1c samen op het bord met vier kaarten, zelfstandig werken inkorten |

**Begeleide inoefening (slide 12, 5 minuten), werkblad opdracht 1.** De klassen `Speler` en `Team` staan bovenaan het werkblad.

- 1a: de methode `totaal_levens`, op het bord (ik doe, jullie helpen): "Wie weet hoeveel levens een speler heeft? De speler. Ik loop de lijst van het team langs: `for speler in self.spelers`. Van elke speler tel ik de levens op. Een attribuut van een ander object lezen mag met een punt: `speler.levens`. Aan het eind geef ik het totaal terug."
- 1b: de methode `raak_iedereen`, in tweetallen (wij doen). Hij roept van elke speler `raak` aan. Eén tweetal leest voor. Ik wijs aan: het team verandert de levens niet zelf, het vraagt het aan de speler.
- 1c: de uitvoer van een programma met een team van drie voorspellen, alleen (jij doet). Daarna op het wisbordje de drie getallen.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A (Daan): de leerling telt de indexen vanaf 1.
- Moment 1, antwoord C (Rood): de leerling stopt bij het team en leest daar het attribuut `naam`.
- Moment 1, antwoord D (een foutmelding): de leerling denkt dat twee punten achter elkaar niet kan.
- Moment 2, antwoord A (`leeft(speler)`): de losse functie van vóór D1.26. Die naam bestaat niet: een `NameError`.
- Moment 2, antwoord B (`self.leeft()`): de leerling vraagt het aan het team zelf. In deze methode is `self` het team, en een team heeft geen methode `leeft` (`AttributeError`). Dit is de fout die deze vraag moet vangen.
- Moment 2, antwoord D (`Speler.leeft()`): de leerling vraagt het aan de mal in plaats van aan één speler.
- Moment 3, antwoord B (1): de leerling denkt dat het team bij `voeg_toe` een kopie kreeg, met nog 3 levens. Dit is de belangrijkste misconceptie van de les.
- Moment 3, antwoord C (3): de leerling haalt `aantal_levend` en het attribuut `levens` door elkaar.
- Moment 3, antwoord D (een foutmelding): de leerling denkt dat je `noor` niet meer mag gebruiken nu hij in een team zit.
- Moment 4, `4 2 3`: de leerling denkt dat `blauw.spelers[2]` een kopie van daan is. `5 2 3`: die regel is overgeslagen. `4 3 2`: Yara met 0 levens telt nog mee als levend.

## Zelfstandig werken

**Slide 13, 9 minuten.** Begin pas als moment 3 en 4 goed gingen. Anders doe ik 1c samen op het bord met vier kaarten en kort ik het zelfstandig werken in; wat dan niet lukt, wordt huiswerk.

De instructie telt mee in de negen minuten en staat ook op de slide:

- Wat: basisroute opdracht 2, dan 3a; verdiepingsroute 3a, dan 5a.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: negen minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 7.

| Opdracht | Soort | Inhoud | Basisroute | Verdiepingsroute |
| --- | --- | --- | --- | --- |
| 2 | vastzetting | Een afspeellijst met nummers lezen op papier: kaarten tekenen, uitdrukkingen met punten, een `AttributeError` uitleggen | in de les | overslaan |
| 3a | synthese | De klasse `Afspeellijst` op de computer, met `totale_duur` | in de les; thuis afmaken | in de les |
| 3b | verdieping | `langste` (geeft een object terug) | huiswerk | huiswerk |
| 3c | vastzetting | `toon` (roept `minuten` aan) | huiswerk | huiswerk |
| 4 | verdieping | Eén nummer in twee afspeellijsten: gedeeld of gekopieerd? | huiswerk (a tot en met c) | huiswerk (a tot en met d) |
| 5a | verdieping | Een strijder met een wapen: een object als attribuut, en objecten die elkaar aanroepen | overslaan | in de les |
| 5b, 5c | verdieping | Wie is `self` in welke methode; een gedeeld wapen | overslaan | huiswerk |
| 6 | synthese | Zelf twee samenwerkende klassen ontwerpen: een winkelwagen | overslaan | huiswerk |
| 7 | verdieping | Overerving (buiten de lesstof) | extra | extra |

Wat de leerling in negen minuten doet. Basisroute: opdracht 2 op papier (6 minuten: vier kaarten tekenen en vier vragen), daarna een begin met 3a (3 minuten); 3a maken ze thuis af. Verdiepingsroute: 3a (4 minuten), daarna 5a op papier (5 minuten); 5b is huiswerk. De klassen `Nummer` en `Afspeellijst` hoeven ze niet over te typen als ik ze klaarzet als bestand `afspeellijst.py`; anders kost het overtypen drie minuten en wordt de rest van 3a huiswerk.

Wie bij moment 3 of 4 nog onder de balk zat, werkt de eerste minuten met mij aan opdracht 2, de makkelijkste, en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 en 3a vraag ik "Wat is je volgende stap?", bij 3b en 5a "Hoe controleer je dat?".

Wie welke route neemt: ik wijs de basisroute aan voor wie bij moment 2 of 3 twijfelde, de rest kiest zelf.

Huiswerk basisroute: 3a afmaken, 3b, 3c en 4a tot en met 4c, ongeveer 30 minuten, op de computer. Huiswerk verdiepingsroute: 3b, 3c, 4, 5b, 5c en 6, ongeveer 45 minuten, op de computer. Wat van de eigen route in de les niet af is, komt erbij.

Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wat ik veel zie: `nummers` zonder `self.` ervoor in een methode, `self.nummers.seconden` (de lijst heeft geen seconden, één nummer wel; een `AttributeError`), de lijst maken buiten `__init__`, en `voeg_toe("Zomerregen")` met een tekst in plaats van een object. Bij de tweede vraag ik: "Welke van de twee is één nummer?" Dat is de vraag van D1.17.

## Afsluiting (exit-ticket)

**Slide 14, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur. Op de slide staat de klasse `Kast` met een lijst `boeken`, de methode `zet_erin` en een methode `totaal_paginas` waarin één stuk ontbreekt. Een `Boek` heeft de attributen `titel` en `paginas`. In de kast zitten boek `a` (Duinpad, 200 pagina's) en daarna boek `b` (Zeewind, 150).

1. Wat geeft `kast.boeken[1].titel`? (doel 1, antwoord: Zeewind)
2. Wat hoort op de puntjes in `totaal = totaal + ...`? (doel 2, antwoord: `boek.paginas`)
3. Daarna: `b.paginas = 250`. Wat geeft `kast.totaal_paginas()`? (doel 3, antwoord: 450)
4. Wat snap je nog niet?

Na de les noteer ik per antwoord het percentage. Vraag 1: Zeewind … %, Duinpad … %, anders … %. Vraag 2: `boek.paginas` … %, `boek` of `paginas` … %, anders … %. Vraag 3: 450 … %, 350 … %, anders … %. Ik spreek de leerlingen met een fout antwoord bij vraag 3 aan het begin van D1.28 kort aan (zie hieronder).

Na de les sorteer ik de briefjes op vraag 3. Wie 350 antwoordt, denkt dat de kast een kopie van het boek heeft. Die leerlingen spreek ik aan het begin van D1.28 kort aan terwijl de klas de ophaalvraag maakt, met de tekening van slide 10; dat staat ook in het lesplan van D1.28. D1.28 zelf leunt niet op objecten.

Bij het inleveren noem ik het vakwoord: een object opbouwen uit andere objecten heet compositie.

Slide 15 is de vooruitblik: vandaag riep een methode een methode van een ander object aan. Mag een functie ook zichzelf aanroepen?

## Differentiatie havo/vwo

Deze les is alleen voor vwo. Havo slaat D1.26, D1.27 en D1.28 over en gaat na het practicum verder met D2.1. Een havoleerling die D1.26 vrijwillig heeft gevolgd, kan deze les meedoen met de basisroute.

Binnen vwo zijn er twee routes in het zelfstandig werken:

- **Basisroute:** een programma met twee samenwerkende klassen lezen (opdracht 2, vastzetting), een klasse schrijven die een lijst objecten vasthoudt en langsloopt (opdracht 3, synthese en verdieping), en thuis onderzoeken wat er gebeurt met een gedeeld object (opdracht 4a tot en met 4c, verdieping). Dat is wat doel 1 tot en met 3 vragen.
- **Verdiepingsroute:** slaat de leesopdracht over en gaat verder met twee dingen die de les niet behandelt. Een attribuut dat precies één ander object vasthoudt, en objecten die elkaar over en weer aanroepen (`noor.val_aan(daan)` roept `daan.krijg_schade(...)` aan; opdracht 5, verdieping; in de les 5a en thuis 5b en 5c). En de keuze tussen delen en kopiëren (opdracht 4d, verdieping). In opdracht 6 (synthese) ontwerpen ze zelf twee klassen en beslissen ze welke klasse wat weet en wat doet.
- **Sneller klaar (beide):** opdracht 7 (verdieping), overerving. Die is uitdrukkelijk buiten de lesstof: de leerling ziet één voorbeeld en onderzoekt het. Ik toets het niet.
- **Meer steun nodig:** de kaarten tekenen met een nummer in de hoek, zoals op de slides, en bij elke punt in een uitdrukking de vinger op de kaart leggen waar je dan bent.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Vasthouden | vasthouden | Een attribuut van een object is een ander object (of een lijst ervan), geen kopie | `self.spelers` met kaart 1 en 2 | Een lijstje met de levens van de spelers |
| Vragen | vragen | Een methode van het ene object roept een methode van een ander object aan | `speler.leeft()` in `aantal_levend` | `speler.levens > 0` in het team (de kaart zelf lezen) |
| Gedeeld | gedeeld | Eén object dat op twee of meer plekken wordt vastgehouden | Noor in team Rood en team Blauw | Twee spelers die allebei Sam heten |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een object dat je toevoegt wordt gekopieerd | Antwoord B bij moment 3; 350 bij vraag 3 van het exit-ticket; `4 2 3` bij moment 4 | Op slide 6 (klik 5) zeg ik dat er geen kopie van Noor in de lijst komt: de lijst houdt kaart 1 zelf vast | Slide 10, klik 4: twee lijsten met hetzelfde nummer. "Waar staat een tweede keer Speler met haakjes?" | Hypothese |
| In een methode van het team is `self` de speler | Antwoord B bij moment 2; `self.levens` in `totaal_levens` | De vaste vraag "Wie staat er voor de punt?" bij elke aanroep | Slide 8, klik 5: twee kaartjes `self`, elk in een eigen methode. "Wie staat er voor de punt bij deze aanroep?" | Hypothese |
| De lijst heeft de attributen van zijn elementen | `rood.spelers.naam`, `self.nummers.seconden` (opdracht 3, tijdens het rondlopen) | Op slide 6 (klik 7) lees ik de uitdrukking in stappen en zeg ik "[1]: de kaart op index 1" | "Welke van de twee is één speler?" (D1.17). Eerst een index of een lus, dan de punt | Hypothese |
| Het team moet de gegevens van de spelers zelf bijhouden | Geeft `Team` een attribuut `levens_van_spelers`, of een lijst met namen in plaats van objecten (opdracht 6) | Het rollenspel, stap 3, vóór er code is | Het rollenspel, stap 3: een lijstje raakt verouderd. Het team houdt de spelers vast en vraagt het als het nodig is | Hypothese |
| Twee punten achter elkaar kan niet | Antwoord D bij moment 1 | Op slide 6 (klik 7) lees ik van links naar rechts, zoals in D1.17 | Slide 6, klik 7: van links naar rechts lezen, bij elke punt sta je op een kaart | Hypothese |
| Een speler kan maar in één team zitten | Antwoord D bij moment 3 | Op slide 10 (klik 4) zeg ik dat het één kaart is met drie plekken die hem vasthouden | Slide 10: een kaart kan op zoveel plekken worden vastgehouden als je wilt | Hypothese |
| Je moet de klasse `Speler` in de klasse `Team` schrijven | Springt `class Speler` in onder `class Team` (opdracht 3 of 6; geen controlemoment) | Op slide 6 (klik 1) zeg ik dat het een tweede mal is en laat ik `Speler` weg | Twee mallen naast elkaar. Het team houdt objecten vast, niet de mal | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- D1.27` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften (de controlemomenten, doel 1 tot en met 3), briefjes voor het exit-ticket.
- Vier rolkaarten op A4 voor het rollenspel (drie keer Speler, één keer Team), met een stift per speler; het doel is dat de klas zelf ontdekt dat het team het aan de spelers vraagt (voorbereiding op doel 2). De tekst staat hierboven bij Ontdekken.
- Computers met Python (bijvoorbeeld Thonny) voor opdracht 3, 4, 5b, 5c, 6 en 7. De opdracht Ontdekken en opdracht 1, 2 en 5a zijn op papier.
- Scheelt tijd: zet de klassen `Nummer` en `Afspeellijst` van opdracht 2 en 3 vooraf klaar als bestand `afspeellijst.py`. Ze staan in de [antwoorden](antwoorden.md) bij opdracht 3.
- Deze les toont geen foutmelding op een slide. De meldingen in het werkblad en de antwoorden (`AttributeError: 'Afspeellijst' object has no attribute 'titel'`, `AttributeError: 'list' object has no attribute 'seconden'`, `AttributeError: 'Team' object has no attribute 'leeft'`) zijn die van Python 3.11 en nieuwer (nagelopen met Python 3.13); de laatste regel is in oudere versies van Python 3 gelijk. Vanaf 3.11 staat er in het venster boven de melding ook een regel met `~` en `^` onder het stuk code waar het misging.
- Slide 6, 8 en 10 gebruiken het gedeelde onderdeel `ObjectSpoor` (in `addon/components/`), hetzelfde als in D1.26: de code met de regel die nu draait, en elk object als kaart met naamkaartjes en een nummer. Een lijst die objecten vasthoudt, toont de nummers van die kaarten. Het beeld hangt alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld.
