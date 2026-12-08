# Lesplan D1.18: Bestanden lezen en schrijven

| | |
| --- | --- |
| **Code** | D1.18 |
| **Domein** | D Programmeren, subdomein D1 Ontwikkelen |
| **Eindtermen** | D1 (programmacomponenten ontwikkelen in een imperatieve taal: gegevens bewaren in en teruglezen uit een tekstbestand) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D1.17 Structuren in elkaar: een lijst van dictionaries |
| **Volgende les** | D1.19 Een groot probleem opdelen |
| **Voorkennis** | een lijst maken, `append`, `len`, een element opvragen met zijn index (D1.13); met `for` door een lijst lopen (D1.14); een tekst is een rij tekens met een lengte, een tekst kun je niet veranderen, en een methode van tekst (`lower()`, `upper()`) geeft een nieuwe tekst terug (D1.15); `in` als vraag met True of False als antwoord (D1.16, alleen in opdracht 3c); teksten aan elkaar plakken met `+`, `int()` en `str()` (D1.3); een blok is ingesprongen en begint na een dubbele punt (D1.5); variabelen als vakjes in het geheugen (D1.2); het kader van een functie verdwijnt als de functie klaar is (D1.12); een lijst van dictionaries (D1.17, alleen in opdracht 6) |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. **uitleggen** waarom gegevens in variabelen verdwijnen als het programma stopt, en gegevens in een bestand niet (begrijpen). Je laat het zien door dat in twee zinnen op te schrijven;
2. een tekstbestand regel voor regel **lezen** met `with open(naam, encoding="utf-8") as bestand:` en een `for`-lus, en de regels zonder regeleinde in een lijst zetten met `strip()` (toepassen). Je laat het zien door op te schrijven wat er in de lijst zit;
3. tekst naar een bestand **schrijven** met de modus `"w"` of `"a"` en `write`, met `\n` aan het eind van elke regel (toepassen). Je laat het zien door op te schrijven wat er daarna in het bestand staat.

Waarom dit ertoe doet: elk programma dat iets moet onthouden, gebruikt bestanden. Een highscore, je instellingen, een boodschappenlijst, de cijferlijst van vorige les. Zonder bestand begint elk programma elke keer bij nul. Voor het practicum met een eigen programma (D1.22 tot D1.25) is dit vaak het verschil tussen een oefening en een programma dat je echt kunt gebruiken.

De doelen komen op slide 6, na de ontdekking. Dat is een bewuste keuze: de leerlingen zien eerst dat het gastenboek alles vergeet, en bedenken zelf dat een programma moet opschrijven en teruglezen.

Vaste woorden in deze les: het **geheugen** (de vakjes, tijdelijk) tegenover de **schijf** (waar bestanden staan, blijvend); een **tekstbestand** met **regels**; het **regeleinde** (`\n`); de **modus** (`"w"` of `"a"`, zonder modus is het lezen). Ik zeg "het bestand openen" en "het bestand sluiten".

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Vraag over `append` en een lus over een lijst, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4, 5 | Speelt een gastenboek twee keer af, vraagt hoe een spel een highscore onthoudt | Voorspelt, ziet het geheugen leeg worden, bedenkt wat het programma moet doen |
| 0:10 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:11 | Uitleg stap 1 en voordoen | 7 | Speelt de computer bij het lezen van een bestand | Voorspelt de uitvoer, zegt de regels voor |
| 0:15 | Uitleg stap 2 en voordoen | 8 | Laat het regeleinde zien, haalt het weg met `strip()` | Zegt wat er in het vakje komt |
| 0:19 | Controle 1 | 9 | Wisbordvraag | Schrijft, steekt op |
| 0:21 | Uitleg stap 3 en voordoen | 10 | Speelt de computer bij het schrijven van een lijst | Zegt wat er in het bestand komt |
| 0:25 | Uitleg stap 4 | 11 | Laat `"w"` en `"a"` zien op hetzelfde bestand | Voorspelt op het wisbordje, kijkt dan |
| 0:28 | Controle 2 | 12 | Wisbordvraag | Schrijft, steekt op |
| 0:30 | Begeleide inoefening en controle 3 | 13 | 1a op het bord, daarna loslaten | Werkblad opdracht 1 |
| 0:36 | Zelfstandig werken | 14 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route, op de computer |
| 0:46 | Afsluiting | 15, 16 | Exit-ticket, vooruitblik | Vult briefje in |

Optelling: 3 + 7 + 1 + 4 + 4 + 2 + 4 + 3 + 2 + 6 + 10 + 4 = 50 minuten.

Het langste stuk uitleg achter elkaar is 8 minuten (slide 7 en 8, met een wisbordvoorspelling erin). Daarna volgt controlemoment 1.

Dit is een volle les: vier stappen na de ontdekking. Het kan omdat stap 1 en 2 hetzelfde programma zijn met één regel erbij, en stap 3 en 4 hetzelfde beeld met één letter verschil. Loopt de les toch uit, dan vervalt in deze volgorde: eerst klik ik op slide 8 de derde regel van het bestand (klik 8 tot en met 10) zonder zinnen door; dan doe ik bij de begeleide inoefening 1b klassikaal; dan kort ik het zelfstandig werken in tot zes minuten (havo maakt alleen 2a en 2b, vwo alleen 3a; de rest wordt huiswerk). Stap 4 (slide 11) en het exit-ticket sla ik nooit over: wie het verschil tussen `"w"` en `"a"` niet kent, wist thuis zijn eigen bestand.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit D1.13 en D1.14. Wat zet dit programma op het scherm?

```python
namen = ["Sam", "Noor"]
namen.append("Daan")
for naam in namen:
    print(naam)
```

Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op. Dit is een traceervraag: wie hier fout zit, is nog niet klaar om een bestand in een lijst te lezen.

- Goed antwoord: A (Sam, Noor, Daan: drie regels).
- Wie B (Sam, Noor) kiest, denkt dat `append` de lijst niet verandert.
- Wie C (alleen Daan) kiest, denkt dat `append` de lijst vervangt.
- Wie D (een foutmelding) kiest, twijfelt aan de `for` over een lijst.
- Vervolgvraag, mondeling: "Waar staan Sam, Noor en Daan terwijl het programma loopt?" In het geheugen, in het vakje `namen`. Die vraag heb ik op slide 3 nodig.
- Tweede vraag, mondeling, uit S.2 (een eerdere unit): "Waarom moest het stappenplan voor de robot zo precies zijn?" Een computer doet wat er staat, niet wat je bedoelt. Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Dat heb ik straks nodig bij `\n`: `write` zet alleen wat ik opschrijf.

Ik haal precies deze twee dingen op omdat de les erop leunt: een bestand lees je met dezelfde `for`-lus, en met `append` zet je de regels in een lijst.

Waar deze les op bouwt, nagelopen in de lessen zelf:

- D1.13: een lijst maken (ook een lege: `[]`), `append`, `len`, een element opvragen met zijn index. De woorden daar zijn "index" en "element".
- D1.14: `for element in lijst:` geeft de lusvariabele elke ronde het volgende element.
- D1.15: een tekst is een rij tekens met een index en `len()`, een spatie is ook een teken, en een tekst kun je lezen en niet veranderen. Stap 5 van D1.15 behandelt methoden van tekst met `upper()` en `lower()`: je roept ze aan met een punt en ze geven een nieuwe tekst terug, die je moet bewaren. `strip()` en `split()` laat D1.15 bewust liggen voor deze les. `strip()` is in stap 2 dus een nieuwe methode van een bekend soort: ik zeg "net als lower" en laat de klas zeggen waarom er `naam =` voor staat. `split()` staat met uitleg in opdracht 6 (vwo).
- `\n` komt in geen eerdere les voor en is nieuw. Dat een teken dat je niet ziet (de spatie) ook meetelt, weten de leerlingen uit D1.15; daar verwijs ik bij klik 2 van slide 8 naar.
- D1.16: `in` als vraag met True of False als antwoord, bij een dictionary. In opdracht 3c staat erbij dat `in` ook bij een lijst werkt. (D1.15 heeft dat alleen in de extra opdracht 7.)

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Het geheugen wordt leeg als het programma stopt; wat moet blijven, schrijf je op een plek die blijft en lees je bij de start terug (zelf ontdekt) | Nog geen woord "bestand", geen code |
| 1 | 7 | `with open(naam, encoding="utf-8") as bestand:` opent een bestand; een `for`-lus geeft de regels één voor één | Geen `read()` of `readlines()`, geen `close()`, geen paden naar andere mappen |
| 2 | 8 | Elke regel eindigt met een regeleinde, `\n`; met `strip()` haal je het eraf | Geen andere bijzondere tekens (`\t`), geen `rstrip` |
| 3 | 10 | Met de modus `"w"` en `bestand.write(tekst)` schrijf je; het regeleinde zet je er zelf achter | Geen getallen schrijven (`str()`, opdracht 5), geen `print(..., file=...)` |
| 4 | 11 | `"w"` maakt het bestand eerst leeg, `"a"` schrijft achter wat er al staat | Geen andere modi (`"r+"`, `"x"`), geen binaire bestanden |

Over `encoding="utf-8"` zeg ik één zin bij stap 1: "Dit zet je er altijd bij, dan gaan letters als é en ë op elke computer goed." Hoe tekens als bytes worden bewaard, hoort bij domein C.

Bewust niet in deze les: wat er gebeurt als het bestand niet bestaat (`FileNotFoundError`: vwo in opdracht 5, havo komt het tegen in opdracht 3c met een tip erbij), een regel in stukken knippen met `split()` (vwo, opdracht 6), de `csv`-module en JSON, en `try` en `except`.

**Verbinding:** op slide 4 verbind ik het bestand met de agenda van de leerling: wat je opschrijft, staat er morgen nog. Op slide 8 verbind ik `strip()` met `lower()` uit D1.15: een methode van tekst die een nieuwe tekst teruggeeft.

**Demo's (slide 3, 7 en 11).** De klas voorspelt eerst op het wisbordje. Op slide 3 let ze op wat er na de herstart in de lijst zit, op slide 7 op wat er tussen de regels op het scherm staat, op slide 11 op welke namen er na afloop in het bestand staan. Daarna verklaart een leerling het resultaat in eigen woorden: waarom Sam weg is, waar de lege regels vandaan komen (op slide 8), waarom Sam en Noor weg zijn.

**Ontdekken (slide 3 tot en met 5, 7 minuten).**

1. Slide 3, klik 1 tot en met 4 (2 minuten). Een gastenboek van vier regels: een lege lijst, `input`, `append`, `print`. Niets nieuws. Ik speel het af en typ Sam. Uitvoer: `Gasten: ['Sam']`.
2. Voor ik verder klik: iedereen schrijft op het wisbordje wat er op het scherm komt als ik het programma opnieuw start en Noor typ. Ik turf: wie heeft Sam en Noor, wie alleen Noor?
3. Klik 5: het programma stopt. Onder Geheugen worden alle vakjes leeg. Ik laat dat even staan. Klik 6 tot en met 9: de tweede keer. `Gasten: ['Noor']`.
4. "Waarom is Sam weg?" Het geheugen wordt leeg als het programma stopt, en regel 1 begint weer met een lege lijst. Ik leg de link met D1.12: het kader van een functie verdwijnt als de functie klaar is; de vakjes van het hoofdprogramma verdwijnen als het programma klaar is.
5. Slide 4 (2 minuten). "Een spel onthoudt je highscore, ook als je telefoon uit is geweest. Hoe?" Tweetallen, één minuut, op het wisbordje: wat moet het spel doen vóór het stopt, en wat als het weer start? Ik zeg het woord bestand nog niet. Wie "opslaan" schrijft, vraag ik: "Waar dan? Wat staat daar precies?" Twee tweetallen lezen voor, dan de twee klikken.
6. Slide 5. De ontdekking in één zin: het geheugen is tijdelijk, een bestand blijft. Nu pas de naam.

## Voordoen (hardop denken)

Ik loop de code regel voor regel na en noem de waarden hardop. Haakt een leerling af (kan niet zeggen wat er in `regel` zit), dan ga ik een klik terug en doe ik die ronde nog eens met het geheugen erbij.

Op slide 7, 8, 10 en 11 staat boven het programma en daaronder het bestand `gasten.txt` op de schijf. Eén klik per denkstap.

**Slide 7, 4 minuten: lezen.** Het bestand heeft drie regels: Sam, Noor, Daan. Voor klik 1 lees ik regel 1 voor als een zin: "Met het bestand gasten.txt open, onder de naam bestand." Voor klik 2 schrijft iedereen op het wisbordje wat er op het scherm komt.

| Klik | Regel | Wat ik zeg |
| --- | --- | --- |
| 1 | 1 | "open opent het bestand gasten.txt. Er staat geen modus bij, dus ik ga lezen. Binnen dit blok heet het geopende bestand: bestand. encoding="utf-8" zet ik er altijd bij." |
| 2 | 2 | "for loopt door het bestand zoals door een lijst. Elke ronde krijgt regel de volgende regel tekst. Nu de eerste." |
| 3 | 3 | "Ik print de regel: Sam. Kijk goed naar het scherm. Wat is er anders dan je voorspelde?" |
| 4 | 2 | "Terug naar boven. De volgende regel van het bestand." |
| 5 | 3 | "Noor. En weer een lege regel eronder." |
| 6, 7 | 2, 3 | De klas zegt de regel voor. "Daan, met een lege regel." |
| 8 | 2 | "De regels zijn op: de lus is klaar. Ik ga het blok van with uit, en with sluit het bestand vanzelf. Dat hoef ik niet zelf te doen." |

De lege regels leg ik hier nog niet uit: "Onthoud ze. Daar is de volgende slide voor."

**Slide 8, 4 minuten: het regeleinde.** Eerst de vraag: "Waar kwamen de lege regels vandaan?" Ik laat een paar leerlingen gokken.

| Klik | Regel | Wat ik zeg |
| --- | --- | --- |
| 1 | 1 | "Hetzelfde bestand. Nu zie je wat er echt in staat: achter elke regel staat \n. In een teksteditor zie je dat teken niet; je ziet alleen dat de tekst op een nieuwe regel verdergaat." |
| 2 | 2 | "Nu het geheugen erbij. In regel zit niet Sam, maar Sam met \n erachter. Vier tekens: S, a, m en het regeleinde. De schuine streep en de n zijn samen één teken: de Enter. Net als de spatie in D1.15: je ziet hem niet, maar hij telt mee." |
| | | "En print zet zelf ook een Enter achter wat hij print. Eén uit het bestand, één van print: samen een lege regel." |
| 3 | 3 | "strip is een methode van tekst, net als lower in D1.15. Hij haalt het regeleinde van het eind af en geeft de schone tekst terug. Een methode verandert de tekst niet: in regel zit nog steeds Sam met \n. Daarom staat er naam = voor." |
| 4 | 4 | "Ik print naam. Geen lege regel meer: alleen de Enter die print zelf zet." |
| 5 tot 10 | | De klas zegt bij elke klik wat er in het vakje komt. Dit gaat vlot. |

Na klik 10: "Dit schrijf je bijna altijd bij lezen: `regel.strip()`."

**Slide 10, 4 minuten: schrijven.** Het bestand bestaat nog niet. Dit is de eerste helft van het antwoord op de highscore-vraag: opschrijven voordat het stopt.

| Klik | Regel | Wat ik zeg |
| --- | --- | --- |
| 1 | 1 | "Twee gasten in een lijst, in het geheugen. Het bestand bestaat nog niet." |
| 2 | 2 | "Het tweede argument is de modus. "w" is van write: schrijven. Het bestand bestaat niet, dus Python maakt het. Het is nog leeg." |
| 3 | 3 | "De lus over de lijst: naam is Sam." |
| 4 | 4 | "Wat schrijf ik? Eerst rechts uitrekenen: Sam plus \n. write schrijft precies die tekens. Anders dan print zet write zelf geen Enter." |
| 5 | 3 | "De volgende ronde: naam is Noor." |
| 6 | 4 | "Noor komt op een nieuwe regel, omdat er achter Sam een \n staat." |
| 7 | 3 | "De lijst is op. Ik ga het blok uit en with sluit het bestand. Nu staat alles op de schijf, ook als het programma stopt." |

Na klik 4 vraag ik: "Wat gebeurt er als ik `+ "\n"` vergeet?" SamNoor op één regel. Na klik 7: "Er is niets op het scherm gekomen. write schrijft naar het bestand, print naar het scherm."

**Slide 11, 3 minuten: `"w"` of `"a"`.** Het bestand heeft twee regels. Het programma schrijft Daan erbij met `"w"`. Voor klik 1 schrijft iedereen op het wisbordje wat er na afloop in het bestand staat.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | ""w" betekent: begin met een leeg bestand. Wat erin stond, is weg. Meteen bij het openen, nog voor ik iets schrijf." |
| 2 | "Daan staat erin. Sam en Noor zijn we kwijt. Zonder waarschuwing en zonder prullenbak." |
| 3 | "Opnieuw, met het oude bestand. Eén letter is anders: "a" van append, erachteraan. Dat woord ken je van de lijst." |
| 4 | ""a" laat staan wat er staat en gaat achteraan verder." |
| 5 | "Daan komt onder Noor. Zo groeit een gastenboek." |

Mijn vuistregel: "`"w"` als je programma de hele lijst in het geheugen heeft en alles opnieuw opschrijft. `"a"` als je er alleen iets bij wilt zetten."

## Begeleide inoefening en controle van begrip

Drie controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Na een vraag wacht ik minstens drie seconden en bij een mondelinge vraag kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort, voordat het zelfstandig werken begint. De voorspellingen op slide 3, 4, 7 en 11 zijn geen controlemomenten: ze komen vóór de uitleg en het antwoord hoeft nog niet goed te zijn.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | `kleuren.txt` (rood, groen, blauw) in een lijst lezen met `append(regel.strip())`: wat print `len(kleuren), kleuren[1]`? | A (3 groen) | 2 | Het programma naspelen op het bord met een vakje `kleuren` dat elke ronde groeit |
| 2 | 12 | In `kleuren.txt` staat rood. Met `"a"`: `write("groen")` en `write("blauw\n")`. Wat staat er daarna in het bestand? | A (twee regels: rood, groenblauw) | 3 | Slide 10, klik 3 tot en met 6 opnieuw; daarna de vraag teken voor teken op het bord |
| 3 | 13 | Werkblad 1c: wat staat er in het bestand? | twee regels: brood, thee | 2, 3 | 1c samen op het bord met de lijst als rij vakjes, zelfstandig werken inkorten |

Doel 1 (uitleggen waarom een bestand blijft en een variabele niet) controleer ik na de uitleg in het exit-ticket, vraag 1.

**Begeleide inoefening (slide 13, 6 minuten), werkblad opdracht 1.** Een bestand `boodschappen.txt` met drie regels: brood, kaas, appels. Op papier.

- 1a: lezen en printen met een streepje ervoor. Ik speel de computer op het bord en de klas zegt wat ik moet opschrijven (ik doe, jullie helpen).
- 1b: twee keer `write` met `"a"`, in tweetallen (wij doen). Ik stel de tweetallen samen, met twee rollen: de een schrijft en zegt wat hij doet, de ander denkt mee en let op fouten. Ze wisselen bij 1c. Achter thee staat geen regeleinde.
- 1c: alleen (jij doet). Het programma leest het bestand van 1b in een lijst en schrijft met `"w"` twee elementen terug. Daarna op het wisbordje de inhoud van het bestand.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord B (3 rood): de leerling telt de index vanaf 1.
- Moment 1, antwoord C (1 groen): de leerling denkt dat het hele bestand één element wordt, en is daarna niet consequent. Vraag door.
- Moment 1, antwoord D (een foutmelding): de leerling denkt dat de lijst na het blok van `with` niet meer bestaat. Het bestand is dan dicht, de lijst staat gewoon in het geheugen.
- Moment 2, antwoord B (drie regels): de leerling denkt dat `write` net als `print` zelf een regeleinde zet.
- Moment 2, antwoord C (alleen groenblauw): `"a"` verward met `"w"`.
- Moment 2, antwoord D (roodgroenblauw op één regel): de leerling vergeet dat er achter rood al een regeleinde in het bestand stond.
- Moment 3, zeven regels: de leerling denkt dat `"w"` erachter schrijft. Brood en melk: de index geteld vanaf 1. "broodthee" op één regel: de `+ "\n"` niet gezien.

## Zelfstandig werken

**Slide 14, 10 minuten.** Alleen starten als moment 2 en 3 goed gingen. Anders doe ik 1c samen op het bord en kort ik het zelfstandig werken in; wat dan niet lukt, wordt huiswerk.

Voordat de leerlingen beginnen, zeg ik: "Bewaar je programma eerst in je eigen map. Het tekstbestand komt in dezelfde map."

De instructie telt mee in de tien minuten en staat ook op de slide:

- Wat: havo opdracht 2, dan 3a; vwo opdracht 3a, dan 5a en 5b.
- Hoe: alleen, op de computer. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: tien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 7.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 2 | vastzetting | Een bestand schrijven, het openen in een teksteditor, `"w"` en `"a"` uitproberen, het bestand teruglezen | in de les | overslaan |
| 3a | synthese | Het gastenboek dat onthoudt | in de les | in de les |
| 3b, 3c | synthese | Het gastenboek met nummers, en zonder dubbele namen | huiswerk | overslaan |
| 4 | vastzetting | Vier voorspellingen op papier | huiswerk | huiswerk |
| 5a, 5b | verdieping | Een highscore: `FileNotFoundError` lezen en oplossen, een getal lezen en schrijven | overslaan | in de les |
| 5c | verdieping | Waarom `str()` nodig is, en waarom hier `"w"` | overslaan | huiswerk |
| 6 | verdieping | Een tabel in een tekstbestand inlezen als lijst van dictionaries, met `split(";")` als gegeven regel | overslaan | huiswerk |
| 7 | synthese | Een boodschappenlijst met een menu | extra | extra |

Wie bij moment 2 of 3 fout had, werkt de eerste minuten met mij aan de makkelijkste opdracht (havo 2a, vwo 3a) en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 en 3a vraag ik "Wat is je volgende stap?", bij 4 en 5 "Hoe controleer je dat?".

Wat de leerling in tien minuten doet. Havo: opdracht 2a tot en met 2d: vier regels overtypen, het bestand bekijken, drie keer iets veranderen en opnieuw uitvoeren, drie regels schrijven om terug te lezen (7 minuten), daarna 3a beginnen: zeven regels (3 minuten; wat niet af is, is huiswerk). Vwo: 3a (4 minuten), daarna 5a en 5b (6 minuten).

Huiswerk havo: 3a afmaken, 3b, 3c en 4, ongeveer 25 minuten (3 op de computer, 4 op papier). Huiswerk vwo: 4, 5c en 6, ongeveer 30 minuten (6 op de computer). Wat van de eigen route in de les niet af is, komt erbij.

Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden, en langs de leerlingen die bij het exit-ticket van D1.17 de lus (vraag 2) fout hadden: zij krijgen bij het lezen van het bestand als eerste hulp. Wat ik veel zie: het programma niet bewaard (het tekstbestand staat dan op een onverwachte plek), de dubbele punt achter de regel met `with` vergeten, het blok niet ingesprongen, het regeleinde vergeten, en schrijven naar een bestand dat is geopend om te lezen.

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur. Op de slide staat een programma dat `dieren.txt` in de lijst `dieren` leest met `append(regel.strip())`.

1. Waarom is een lijst na het stoppen weg en een bestand niet? (doel 1, antwoord: het geheugen wordt leeg, de schijf niet)
2. In `dieren.txt` staan kat en hond. Wat zit er in `dieren`? (doel 2, antwoord: `["kat", "hond"]`)
3. Daarna schrijf je `"vis\n"` met modus `"w"`. Wat staat er in het bestand? (doel 3, antwoord: alleen vis)
4. Wat snap je nog niet?

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, anders … %. Vraag 2: `["kat", "hond"]` … %, met regeleinde … %, anders … %. Vraag 3: alleen vis … %, drie dieren … %, anders … %. Wie drie dieren opschrijft, haalt `"w"` en `"a"` door elkaar. Heeft minder dan 80% vraag 3 goed, dan zet ik aan het begin van de volgende les de twee modi nog eens op het bord (`"w"` maakt leeg, `"a"` voegt toe). Die leerlingen spreek ik ook aan voor ze thuis aan opdracht 3 beginnen, of ik schrijf het op hun briefje.

Slide 16 is de vooruitblik: je programma's worden groter. Hoe houd je overzicht?

## Differentiatie havo/vwo

- **Havo:** een tekstbestand met één gegeven per regel schrijven en teruglezen, en kiezen tussen `"w"` en `"a"`. Opdracht 2 laat het bestand ook buiten Python zien, in een teksteditor. Daarna het gastenboek van het ontdekken, nu met geheugen (opdracht 3).
- **Vwo:** slaat het uitproberen over en werkt met gegevens die geen losse tekst zijn. In opdracht 5 een getal: lezen met `int()`, schrijven met `str()`, en de `FileNotFoundError` bij de eerste keer. In opdracht 6 een tabel: elke regel met `split(";")` in stukken knippen en inlezen als lijst van dictionaries (D1.17).
- **Sneller klaar (beide):** opdracht 7, een boodschappenlijst met een menu, met functies voor lezen en schrijven.
- **Meer steun nodig:** het leespatroon en het schrijfpatroon staan in "Dit heb je nodig" op het werkblad. Wie vastloopt, typt eerst het patroon letterlijk over en verandert daarna alleen de bestandsnaam en de regel in het blok.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Bestand | bestand | Een plek op de schijf waar gegevens blijven staan als het programma stopt | `gasten.txt` | Een lijst in het geheugen |
| Regeleinde | regeleinde | Het onzichtbare teken `\n` aan het eind van elke regel | `"Sam\n"` | Een spatie |
| Modus | modus | De letter in `open` die zegt wat je met het bestand doet | `"w"` en `"a"` | De bestandsnaam |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een programma onthoudt zijn variabelen tot de volgende keer | Voorspelt Sam en Noor op slide 3 | Eerst laten voorspellen (slide 3, na klik 4) | Slide 3, klik 5: het geheugen wordt leeg | Hypothese |
| `write` zet net als `print` zelf een regeleinde | Antwoord B bij moment 2; alles op één regel bij opdracht 2c | Op slide 10 vragen wat er gebeurt zonder `+ "\n"` | Slide 10, klik 4: write schrijft precies wat je geeft | Hypothese |
| `"w"` schrijft erbij | Voorspelling op slide 11; drie dieren bij het exit-ticket | Op slide 11 eerst laten voorspellen | Slide 11, klik 1: leeg bij het openen | Hypothese |
| Een regel uit een bestand is alleen de tekst die je ziet | Lege regels in de uitvoer; `if regel == "Sam"` is nooit waar | Op slide 7 de lege regels onthouden en op slide 8 verklaren | Slide 8, klik 2: `"Sam\n"` in het vakje. Opdracht 4c | Hypothese |
| `strip()` verandert de variabele zelf | Schrijft `regel.strip()` op een eigen regel en print daarna `regel`. Dezelfde fout als bij `naam.upper()` in D1.15 (moment 3 daar) | Bij `lower` uit D1.15 aansluiten (slide 8) | Slide 8, klik 3: een methode geeft een nieuwe tekst terug, en die gaat in `naam` | Hypothese |
| Na het blok van `with` zijn de gelezen gegevens weg | Antwoord D bij moment 1 | Zeggen dat alleen het bestand dicht gaat (slide 7, klik 8) | Het bestand is dicht; de lijst staat in het geheugen | Hypothese |
| In een bestand kun je getallen bewaren | `TypeError` bij `write(score)` in opdracht 5 | Bij stap 3 zeggen dat `write` tekst wil | Alles in een tekstbestand is tekst: `str()` bij schrijven, `int()` bij lezen | Hypothese |
| Het tekstbestand staat "in het programma" | Leerling kan het bestand niet vinden | Vooraf zeggen: bewaar het programma in je eigen map | Opdracht 2a: het bestand openen in de map, met een teksteditor | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- D1.18` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Een computer met Python per leerling (bijvoorbeeld Thonny) voor opdracht 2, 3, 5, 6 en 7. Opdracht 1 en 4 zijn op papier.
- **Vooraf testen waar het bestand terechtkomt.** Een bestandsnaam zonder map, zoals `"gasten.txt"`, betekent: in de map van waaruit het programma draait. In Thonny is dat de map waarin het programma is bewaard. Test vooraf op een leerlingcomputer: bewaar een programma in een map, laat het een bestand schrijven en kijk of het tekstbestand in dezelfde map verschijnt. Een programma dat nog niet is bewaard, schrijft naar een map die leerlingen niet terugvinden. In een Python-omgeving in de browser bestaan bestanden soms alleen tijdens de sessie, of helemaal niet: dan is deze les daar niet te doen en werken de leerlingen met een geïnstalleerde Python.
- Leerlingen moeten een `.txt`-bestand kunnen openen en maken met een teksteditor (Kladblok, Teksteditor, of het tabblad voor bestanden in Thonny). Geen Word: dat bewaart geen kale tekst.
- Deze les toont geen foutmelding op een slide. De foutmeldingen op het werkblad en in de antwoorden (`FileNotFoundError: [Errno 2] No such file or directory: 'highscore.txt'`, `io.UnsupportedOperation: not writable`, `TypeError: write() argument must be str, not int`) zijn die van Python 3.11 en nieuwer (nagelopen met Python 3.13); de laatste regel is in oudere versies van Python 3 gelijk. Vanaf 3.11 staat er in de melding ook een regel met `~` en `^` onder het stuk code waar het misging.
- Over `encoding="utf-8"`: zonder dit argument kiest Python op Windows tot en met versie 3.14 een andere codering, en dan gaan é en ë mis zodra een bestand van de ene computer naar de andere gaat. Daarom staat het in elk voorbeeld.
- Slide 3, 7, 8, 10 en 11 gebruiken het eigen onderdeel `BestandSpoor`: de code, de uitvoer, het bestand op de schijf en het geheugen. Boven staat de code over de hele breedte (20 pixels, net als in `CodeSpoor`, zodat de lange regel met `with open` achter in het lokaal leesbaar is), daaronder de uitvoer, het bestand en het geheugen naast elkaar. Het lijkt op het gedeelde `CodeSpoor`, met het bestand erbij en met een geheugen dat leeg wordt als het programma stopt. Het beeld hangt alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld. Doel van `BestandSpoor`: het dient doel 1 (slide 3), doel 2 (slide 7 en 8) en doel 3 (slide 10 en 11).
