# Lesplan D1.17: Structuren in elkaar: een lijst van dictionaries

| | |
| --- | --- |
| **Code** | D1.17 |
| **Domein** | D Programmeren, subdomein D1 Ontwikkelen |
| **Eindtermen** | D1 (programmacomponenten ontwikkelen in een imperatieve taal: samengestelde gegevens bewaren en doorlopen), C3 (gegevens representeren in een geschikte datastructuur: een lijst van dictionaries als tabel) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D1.16 Dictionaries: opzoeken op naam |
| **Volgende les** | D1.18 Bestanden lezen en schrijven |
| **Voorkennis** | een dictionary schrijven, opzoeken met een sleutel, een waarde veranderen of een paar toevoegen met een toekenning, `KeyError` en `in` (D1.16); een lijst maken, een element opzoeken met zijn index (vanaf 0), `append`, `len` (D1.13); met `for` door een lijst lopen (D1.14); een totaal opbouwen in een lus (D1.8); `if` met `==` en `>=` (D1.5); functies met parameters en `return` (D1.11, alleen in opdracht 5 en 7) |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een waarde uit een lijst van dictionaries **opzoeken** met een index en een sleutel (`leerlingen[1]["cijfer"]`) (toepassen). Je laat het zien door de uitkomst van zo'n expressie op te schrijven;
2. met een `for`-lus door een lijst van dictionaries **lopen** en van elk element een waarde gebruiken: printen, selecteren met `if`, optellen (toepassen). Je laat het zien door op te schrijven wat zo'n lus op het scherm zet;
3. een waarde in één van de dictionaries **veranderen** en een nieuwe dictionary aan de lijst **toevoegen** met `append` (toepassen). Je laat het zien door de twee regels te schrijven.

Waarom dit ertoe doet: een lijst met dingen die elk een paar eigenschappen hebben, is de vorm van bijna alle gegevens in programma's. Berichten in een chat, producten in een winkel, nummers in een afspeellijst. Het is ook de vorm van een tabel: elke dictionary is een rij, elke sleutel een kolom. Wie dit kan lezen en doorlopen, kan met echte gegevens werken. Dat komt terug bij bestanden (D1.18) en later bij databases.

De doelen komen op slide 6, na de ontdekking. Dat is een bewuste keuze: de leerlingen beantwoorden eerst drie vragen met kaarten op papier, en bedenken zelf met welke structuren ze die kaarten in Python zouden bewaren.

Vaste woorden in deze les: een **kaart** is één dictionary in de lijst. Op een kaart staan paren van een sleutel en een waarde (D1.16). De kaart heeft een **index** in de lijst (het woord uit D1.13). De lijst heet in het meervoud (`leerlingen`), de lusvariabele in het enkelvoud (`leerling`).

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Vraag over een waarde veranderen in een dictionary, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4, 5 | Laat drie vragen beantwoorden met vier kaarten, vraagt naar de structuur | Zoekt met de hand, bedenkt hoe je kaarten in Python bewaart |
| 0:11 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1 en voordoen | 7 | Kaarten: eerst de kaart, dan de sleutel | Voorspelt op het wisbordje, zegt mee |
| 0:17 | Controle 1 | 8 | Wisbordvraag | Schrijft, steekt op |
| 0:19 | Uitleg stap 2 en voordoen | 9 | Speelt de computer bij een lus met een `if` | Zegt mee vanaf de derde kaart |
| 0:24 | Controle 2 | 10 | Wisbordvraag | Schrijft, steekt op |
| 0:26 | Uitleg stap 3 en voordoen | 11 | Kaarten: een waarde veranderen, een kaart toevoegen | Voorspelt wat er verandert |
| 0:29 | Controle 3 | 12 | Wisbordvraag | Schrijft, steekt op |
| 0:31 | Begeleide inoefening en controle 4 | 13 | 1a op het bord, daarna loslaten | Werkblad opdracht 1 |
| 0:37 | Zelfstandig werken | 14 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route, deels op de computer |
| 0:46 | Afsluiting | 15, 16 | Exit-ticket, vooruitblik | Vult briefje in |

Optelling: 3 + 8 + 1 + 5 + 2 + 5 + 2 + 3 + 2 + 6 + 9 + 4 = 50 minuten.

Het langste stuk uitleg achter elkaar is 5 minuten (slide 7 en slide 9 apart). Na elk stuk volgt een controlemoment.

Loopt de les uit: klik op slide 9 de derde en vierde kaart (klik 6 tot en met 10) vlot door zonder de zinnen uit te spreken, en doe op slide 11 alleen het veranderen (klik 0 tot en met 2); het toevoegen met `append` laat ik dan zien op de regel in "Dit heb je nodig" op het werkblad, en controle 3 blijft staan. Scheelt dat niet genoeg, dan kort ik het zelfstandig werken in tot zes minuten; opdracht 3 wordt dan voor iedereen huiswerk. Stap 2 (de lus, slide 9 en 10) en het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit D1.16. Wat zet dit programma op het scherm?

```python
speler = {"naam": "Noor", "levens": 3}
speler["levens"] = speler["levens"] - 1
print(speler["levens"])
```

Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op. Dit is een traceervraag: wie hier fout zit, is nog niet klaar om kaarten in een lijst te lezen.

- Goed antwoord: A (2). Eerst rechts uitrekenen: `speler["levens"]` is 3, min 1 is 2. Dan bewaren bij de sleutel `levens`.
- Wie B (3) kiest, denkt dat de dictionary niet verandert.
- Wie C (-1) kiest, rekent alleen de min 1 uit.
- Wie D (een foutmelding) kiest, denkt dat een sleutel niet links en rechts van de `=` mag staan.
- Vervolgvraag, mondeling: "Wat beschrijft deze dictionary?" Eén speler; de sleutels zijn zijn eigenschappen. Dezelfde speler stond in D1.16 bij controle 2. Dit gebruik van een dictionary heb ik vandaag nodig.
- Tweede vraag, mondeling, uit S.2 (een eerdere unit): "De robot voert `herhaal 3 keer: vooruit, draai links` uit. Hoeveel opdrachten zijn dat?" Zes: drie rondes van twee opdrachten. Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Een lus in Python herhaalt ook een blok; op slide 9 is dat één ronde per kaart.

Vielen bij het exit-ticket van D1.16 veel antwoorden op vraag 1 tegen (twee keer dezelfde sleutel), dan teken ik hier de laatjes van vorige les op het bord en loop ik regel 2 na met de vraag "Bestaat de sleutel al?".

Waar deze les op bouwt, nagelopen in de lessen zelf:

- D1.13: een lijst schrijven met rechte haken, `lijst[index]` lezen en veranderen, de index begint bij 0, `append` zet een element achteraan, `len` geeft de lengte, een index die niet bestaat geeft een `IndexError`. De woorden daar zijn "index" en "element"; die neem ik over.
- D1.14: `for element in lijst:` geeft de lusvariabele elke ronde het volgende element, met de recepten optellen, tellen en het grootste zoeken (begin met het eerste element, niet met 0). Opdracht 4b gebruikt dat laatste recept.
- D1.14 zegt ook: de lusvariabele is een los vakje, en veel leerlingen maken daar "een kopie van de waarde" van. Voor getallen klopt dat beeld. Voor een kaart niet: zie opdracht 6 (vwo) en de laatste rij bij Misconcepties.
- D1.13 (opdracht 5) en D1.14 (opdracht 5) laten alleen vwo zien dat twee namen bij dezelfde lijst kunnen horen, met het woord "naamkaartje". Opdracht 6 van deze les bouwt daarop voort. Havo heeft dat niet gehad en heeft het hier niet nodig.
- D1.15 heb ik in deze les niet nodig.

In D1.13 en D1.14 staan lijsten steeds op één regel. De lijst over meerdere regels op slide 4 is dus nieuw. Ik zeg er daarom bij: "Tussen de haken mag je op een nieuwe regel verdergaan."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Eén kaart is een dictionary, de stapel kaarten is een lijst: je zet structuren die je kent in elkaar (zelf ontdekt) | Nog geen code om iets op te zoeken |
| 1 | 7 | Twee paar haken lees je van links naar rechts: eerst de kaart met een index, dan op die kaart een sleutel | Nog geen lus |
| 2 | 9 | In een lus over de lijst is de lusvariabele elke ronde één hele kaart | Niets veranderen in de lus (vwo, opdracht 6) |
| 3 | 11 | Veranderen doe je op één kaart, toevoegen doe je aan de lijst | Geen kaart weghalen, niet sorteren |

Bewust niet in deze les: een dictionary met een lijst erin (vwo, opdracht 5), een waarde veranderen via de lusvariabele (vwo, opdracht 6: de lusvariabele is een naamkaartje aan de kaart zelf en geen kopie; het vervolg op opdracht 5 van D1.13), een lus in een lus, en sorteren (B1.4).

**Verbinding:** op slide 7 zet ik de index van D1.13 en de sleutel van D1.16 achter elkaar in één expressie (`leerlingen[1]["cijfer"]`), en op slide 9 verbind ik de lus met vraag b van het ontdekken: elke kaart langs, met de hand en in Python.

**Demo's (slide 7, 9 en 11).** De klas voorspelt eerst op het wisbordje. Op slide 7 let ze op welke kaart en welke sleutel er in de expressie staan, op slide 9 op wat de lus op het scherm zet, op slide 11 op welke kaart er verandert. Daarna verklaart een leerling het resultaat in eigen woorden: eerst de kaart, dan de sleutel; waarom de lus twee namen print; waarom alleen Daan verandert.

**Ontdekken (slide 3 tot en met 5, 8 minuten).**

1. Slide 3 en het werkblad, opdracht Ontdekken (5 minuten). Vier kaarten van leerlingen, elk met een naam, een klas en een cijfer. Tweetallen beantwoorden met de hand: a) welk cijfer staat op de derde kaart, b) wie zitten er in 4B, c) wat is het gemiddelde cijfer. Bij d schrijven ze op hoe ze één kaart en de hele stapel in Python zouden bewaren. Ik zeg niets over Python en luister hoe ze zoeken.
2. Na drie minuten bespreek ik het hoe, niet de antwoorden: "Wat deed je bij a, en in welke volgorde?" (eerst de derde kaart pakken, dan het cijfer lezen) "En bij b?" (elke kaart langs, naar de klas kijken, de naam opschrijven als het klopt). De antwoorden (5.5, Noor en Yara, 6.75) noem ik kort.
3. Slide 4. "Eén kaart heeft drie gegevens met elk een naam. Welke structuur ken je daarvoor?" Een dictionary. Klik 1. "Nu heb je er vier, of dertig. Hoe bewaar je veel waarden onder één naam?" Een lijst. Klik 2. Ik wijs aan: de rechte haken van de lijst, de accolades van elke kaart, de komma's tussen de kaarten.
4. Slide 5. De ontdekking in één zin: een lijst van kaarten, elke kaart een dictionary. Er is geen nieuwe structuur bij gekomen; nieuw is dat je ze in elkaar zet.

De drie vragen van het ontdekken komen terug als de drie voorbeelden van de les: vraag a bij stap 1, vraag b bij stap 2 en vraag c bij de begeleide inoefening (opdracht 1c).

## Voordoen (hardop denken)

Ik loop de code regel voor regel na en noem de waarden hardop. Haakt een leerling af (kan niet zeggen welke kaart of welke sleutel), dan ga ik een klik terug en doe ik één opzoeking of één ronde van de lus nog eens met dezelfde twee vragen.

Op slide 7, 9 en 11 staat de lijst `leerlingen` als rij kaarten. Boven elke kaart staat de index. Eén klik per denkstap. Bij elke opzoeking stel ik hardop dezelfde twee vragen: "Welke kaart?" en "Welke sleutel?"

**Slide 7, 5 minuten: eerst de kaart, dan de sleutel.**

| Klik | Code | Wat ik zeg |
| --- | --- | --- |
| 0 | `print(leerlingen[1]["cijfer"])` | "Twee paar haken achter elkaar. Voorspel op je wisbordje: wat komt er op het scherm?" |
| 1 | `leerlingen[1]` licht op | "Ik lees van links naar rechts. leerlingen is de hele lijst. [1] is de kaart op index 1. Dat is een hele dictionary: als ik die zou printen, kreeg ik de hele kaart van Noor." |
| 2 | `["cijfer"]` licht op | "Nu heb ik één kaart in mijn hand. ["cijfer"]: ik zoek op die kaart de sleutel cijfer, precies zoals vorige les." |
| 3 | | "Daar hoort 8.0 bij. Eerst de kaart, dan de sleutel." |
| 4 | `print(leerlingen[3]["naam"])` | "Welke kaart? Welke sleutel? Wat komt eruit?" De klas zegt het. |
| 5 | | "Index 3. De sleutel naam. Daar staat Yara." |

Na klik 5 vraag ik: "Hoe vraag je het cijfer op de derde kaart op?" `leerlingen[2]["cijfer"]`: de derde kaart staat op index 2.

**Slide 9, 5 minuten: de lus.** Het programma print de namen van iedereen in 4B. Ik speel de computer. Bij elke ronde twee zinnen: "Welke kaart heb ik nu?" en "Wat staat er op deze kaart bij klas?"

| Klik | Regel | Wat ik zeg |
| --- | --- | --- |
| 0 | | "Wie zitten er in 4B? Dat zocht je net met de hand. Voorspel wat de lus print." |
| 1 | 1 | "De lus pakt het eerste element van de lijst. Dat element is een hele kaart. leerling is nu de kaart van Sam. Ik heb geen index nodig: de lus geeft me de kaart zelf." |
| 2 | 2 | "Wat staat er op deze kaart bij klas? 4A. Is dat 4B? Nee. Ik sla het blok over." |
| 3 | 1 | "Terug naar boven. leerling is nu de volgende kaart: die van Noor." |
| 4 | 2 | "Wat staat er op deze kaart bij klas? 4B. Ja." |
| 5 | 3 | "Dan print ik van dezelfde kaart de naam: Noor." |
| 6 tot 10 | | De kaarten van Daan en Yara. De klas zegt de twee zinnen, ik klik. |
| 11 | 1 | "De kaarten zijn op. De lus is klaar. Twee namen, zoals jullie met de hand vonden." |

Na klik 11 wijs ik op de namen: "`leerlingen` met een n is de lijst. `leerling` zonder n is één kaart. Wie in de lus `leerlingen["klas"]` schrijft, vraagt de lijst om een sleutel, en een lijst heeft alleen indexen."

**Slide 11, 3 minuten: veranderen en toevoegen.**

| Klik | Code | Wat ik zeg |
| --- | --- | --- |
| 0 | `leerlingen[2]["cijfer"] = 6.0` | "Daan heeft een herkansing gemaakt. Voorspel: wat verandert er?" |
| 1 | | "Welke kaart? Index 2: die van Daan." |
| 2 | | "Welke sleutel? cijfer. Die bestaat al, dus de waarde verandert in 6.0. Alleen op deze kaart." |
| 3 | `nieuw = {...}` | "Tess komt erbij. Ik maak eerst een losse kaart: een dictionary met dezelfde drie sleutels, precies zo gespeld. Anders vindt de lus van net deze kaart niet." |
| 4 | `leerlingen.append(nieuw)` | "append zet de kaart achteraan in de lijst. Hij krijgt index 4. append is van de lijst, niet van de dictionary." |
| 5 | `print(len(leerlingen))` | "len telt de elementen van de lijst: vijf kaarten. Niet vijftien gegevens." |

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Na een vraag wacht ik minstens drie seconden en bij een mondelinge vraag kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort, voordat het zelfstandig werken begint. De voorspellingen op slide 7, 9 en 11 (klik 0) zijn geen controlemomenten.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Een lijst `films` met drie dictionaries: wat print `films[1]["titel"]`? | A (Nachttrein) | 1 | Terug naar slide 7; samen `films[2]["jaar"]` doen met de twee vragen |
| 2 | 10 | Een lus met `if leerling["klas"] == "4A":` die een teller ophoogt: wat wordt er geprint? | A (2) | 2 | Spoortabel op het bord met de kolommen naam, klas en totaal |
| 3 | 12 | Deel 1: welke regel geeft de tweede leerling het cijfer 9? Deel 2, opschrijven: de regel die de kaart `nieuw` achteraan in de lijst zet | A (`leerlingen[1]["cijfer"] = 9`), en `leerlingen.append(nieuw)` | 3 (en 1) | Slide 11 opnieuw: bij deel 1 klik 1 en 2 met de twee vragen, bij deel 2 klik 3 en 4 |
| 4 | 13 | Werkblad 1c: de uitvoer | `6.75` | 2 | 1c samen op het bord met een spoortabel, zelfstandig werken inkorten |

Moment 3 heeft twee delen, omdat doel 3 twee helften heeft: eerst de meerkeuzevraag over veranderen, daarna schrijft iedereen de regel met `append` op het wisbordje. Het toevoegen komt verder terug in opdracht 3c en bij vwo in opdracht 5c.

**Begeleide inoefening (slide 13, 6 minuten), werkblad opdracht 1.** De lijst `leerlingen` zoals die bovenaan het werkblad staat: vier kaarten, Daan heeft 5.5.

- 1a: drie expressies. Ik doe de eerste op het bord met de twee vragen, en de klas doet de andere twee hardop mee (ik doe, jullie helpen). Bij `leerlingen[2]` zonder tweede paar haken: dat is de hele kaart.
- 1b: een lus met `cijfer >= 7`, in tweetallen (wij doen). Ik stel de tweetallen samen, met twee rollen: de een schrijft en zegt wat hij doet, de ander denkt mee en let op fouten. Ze wisselen bij 1c.
- 1c: het gemiddelde, alleen (jij doet). Dit is vraag c van het ontdekken. Daarna op het wisbordje de uitvoer.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord B (Zeewind): de leerling telt de indexen vanaf 1.
- Moment 1, antwoord C (2022): de goede kaart, de verkeerde sleutel.
- Moment 1, antwoord D (een foutmelding): de leerling denkt dat twee paar haken achter elkaar niet kan.
- Moment 2, antwoord B (4): de leerling telt alle kaarten en ziet de `if` niet.
- Moment 2, antwoord C (12.0): de leerling telt de cijfers van 4A op. Er staat `+ 1`, niet `+ leerling["cijfer"]`.
- Moment 2, antwoord D (Sam Daan): de leerling denkt dat de lus namen print, zoals op slide 9. De enige `print` staat buiten de lus.
- Moment 3, antwoord B: de volgorde omgedraaid. De lijst heeft indexen, geen sleutels: Python geeft een `TypeError`.
- Moment 3, antwoord C: geteld vanaf 1; dit is de derde leerling.
- Moment 3, antwoord D: de hele kaart wordt vervangen door het getal 9. De naam en de klas zijn weg, en een lus over de lijst loopt daarna vast.
- Moment 3, deel 2, `nieuw.append(leerlingen)`: omgedraaid wie wat krijgt; `append` is van de lijst. `leerlingen[4] = nieuw`: een index gebruiken die nog niet bestaat geeft een `IndexError`.
- Moment 4, `27.0`: de laatste regel is vergeten. `9.0`: gedeeld door 3, het aantal sleutels in plaats van het aantal kaarten. Vier getallen onder elkaar: de leerling denkt dat de `print` in de lus staat.

## Zelfstandig werken

**Slide 14, 9 minuten.** Alleen starten als moment 2 en 4 goed gingen. Anders doe ik 1c samen op het bord met een spoortabel en kort ik het zelfstandig werken in; wat dan niet lukt, wordt huiswerk.

De instructie telt mee in de negen minuten en staat ook op de slide:

- Wat: havo opdracht 2, dan 3a en 3b; vwo opdracht 3, dan 5a en 5b.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: negen minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 7.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 2 | vastzetting | Een afspeellijst lezen op papier: expressies, een lus voorspellen, een `TypeError` uitleggen | in de les | overslaan |
| 3a, 3b | vastzetting | De afspeellijst op de computer: alles printen, selecteren met `if` | in de les | in de les |
| 3c | synthese | Een nummer toevoegen met `input` en `append` | huiswerk | in de les als er tijd is, anders huiswerk |
| 4 | verdieping | Totale speelduur, langste nummer (het recept van D1.14, met een kaart in het onthoudvakje), een waarde veranderen | huiswerk | huiswerk |
| 5a, 5b | verdieping | Een dictionary met een lijst erin; een functie die het gemiddelde teruggeeft | overslaan | in de les |
| 5c | verdieping | Het hoogste gemiddelde; een cijfer toevoegen | overslaan | huiswerk |
| 6 | verdieping | Veranderen via de lusvariabele: is het een kopie? | overslaan | huiswerk |
| 7 | synthese | Een zoekfunctie die een kaart teruggeeft | extra | extra |

Wie bij moment 2 of 4 fout had, werkt de eerste minuten met mij aan de makkelijkste opdracht (havo 2a, vwo 3a) en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 en 3a vraag ik "Wat is je volgende stap?", bij 3b, 4 en 5 "Hoe controleer je dat?".

Wat de leerling in negen minuten doet. Havo: opdracht 2 op papier (4 minuten), daarna 3a en 3b (5 minuten). De lijst `nummers` hoeven ze niet over te typen als ik hem klaarzet als bestand `nummers.py`; anders kost het overtypen drie minuten en maken ze alleen 3a. Vwo: 3a en 3b (4 minuten), 5a op papier en 5b op de computer (5 minuten).

Huiswerk havo: 3c en 4, ongeveer 20 minuten, op de computer. Huiswerk vwo: 4, 5c en 6, ongeveer 30 minuten, op de computer, plus 3c als die in de les niet af is. Wat van de eigen route in de les niet af is, komt erbij.

Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wat ik veel zie: een komma vergeten tussen twee kaarten (een `SyntaxError` op de regel erna), een sleutel anders gespeld dan in de lijst (`KeyError`), en `nummers["titel"]` in de lus in plaats van `nummer["titel"]` (`TypeError`). Bij die laatste vraag ik: "Welke van de twee is één kaart?"

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur. Op de slide staat de lijst `dieren` met twee dictionaries: Bo (hond, 4) en Mik (kat, 9).

1. Wat geeft `dieren[1]["soort"]`? (doel 1, antwoord: kat)
2. Schrijf een lus die van elk dier de naam print. (doel 2, antwoord: `for dier in dieren:` met `print(dier["naam"])`)
3. Geef het eerste dier de leeftijd 5. (doel 3, antwoord: `dieren[0]["leeftijd"] = 5`)
4. Wat snap je nog niet?

Na de les noteer ik per antwoord het percentage. Vraag 1: kat … %, anders … %. Vraag 2: goede lus … %, `dieren["naam"]` … %, anders … %. Vraag 3: `dieren[0]["leeftijd"] = 5` … %, anders … %. Wie in de lus `dieren["naam"]` schrijft, ziet de lusvariabele nog niet als één kaart. Heeft minder dan 80% vraag 2 goed, dan let ik bij de ophaalvraag van D1.18 (een lus over een lijst) extra op deze leerlingen en loop ik bij het zelfstandig werken als eerste langs hen; dat staat ook in het lesplan van D1.18. D1.18 leunt op de lus over een lijst, niet op de dictionaries van deze les.

Slide 16 is de vooruitblik: de kaart van Tess die je net toevoegde, is weg zodra het programma stopt. Waar blijven je gegevens?

## Differentiatie havo/vwo

- **Havo:** een lijst van dictionaries lezen met index en sleutel, en doorlopen met een lus en een `if`. Opdracht 2 (lezen op papier) hoort bij de basis, daarna dezelfde afspeellijst op de computer.
- **Vwo:** slaat de leesopdracht over en zet de structuren een laag dieper in elkaar: een dictionary met een lijst erin, en een functie die van zo'n lijst het gemiddelde teruggeeft (opdracht 5). In opdracht 6 onderzoeken ze dat de lusvariabele de kaart zelf is en geen kopie: een verandering via de lusvariabele verandert de lijst, terwijl een toekenning aan de lusvariabele dat niet doet. Dat is het naamkaartje uit opdracht 5 van D1.13 (twee namen, één lijst), nu bij een dictionary. Havo heeft die opdracht niet gemaakt en krijgt dit niet.
- **Sneller klaar (beide):** opdracht 7, een zoekfunctie die de kaart bij een naam teruggeeft, of `None` als die er niet is.
- **Meer steun nodig:** bij elke expressie de twee vragen opschrijven en beantwoorden ("Welke kaart? Welke sleutel?"), en bij een lus eerst de kaarten bovenaan het werkblad met de vinger langsgaan.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Kaart | kaart | Eén dictionary in de lijst, met een eigen index | `leerlingen[1]`, de kaart van Noor | De hele lijst, of één waarde op de kaart |
| Lijst van dictionaries | lijst van dictionaries | Een lijst waarvan elk element een dictionary is | `leerlingen` met vier kaarten | Een lijst met getallen |
| Lusvariabele | lusvariabele | Het vakje dat in elke ronde één element van de lijst bevat, hier een hele kaart | `leerling` in `for leerling in leerlingen:` | Een index (0, 1, 2) |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De volgorde van de haken maakt niet uit | Antwoord B bij moment 3; `nummers["titel"][0]` | Op slide 7 elke expressie van links naar rechts lezen, met de twee vragen | Slide 7, klik 1 en 2: van links naar rechts lezen. De lijst heeft indexen, de kaart heeft sleutels | Hypothese |
| De lijst zelf heeft sleutels | `leerlingen["naam"]`, ook in de lus; `TypeError` bij opdracht 2d | Lijst in het meervoud, kaart in het enkelvoud noemen | "Welke van de twee is één kaart?" De naam in het enkelvoud | Hypothese |
| De lusvariabele is een index (0, 1, 2) | Schrijft `leerlingen[leerling]` in de lus | Op slide 9 de wijzer boven een hele kaart laten staan | Slide 9, klik 1: de wijzer staat op een hele kaart | Hypothese |
| `leerlingen[1]` is al een waarde | Verwacht bij opdracht 1a een naam of een cijfer bij `leerlingen[2]` | Eerst zeggen "welke kaart?", dan pas "welke sleutel?" | Slide 7, klik 1: de hele kaart licht op | Hypothese |
| `len` telt alle gegevens | Antwoord 12 of 15 in plaats van 4 of 5 | Op slide 11 eerst laten voorspellen wat `len` geeft | Slide 11, klik 5: `len` telt kaarten | Hypothese |
| Een kaart toevoegen doe je met een toekenning aan een nieuwe index | Schrijft `leerlingen[4] = ...` (geeft een `IndexError`) | In de uitleg `append` van D1.13 terughalen | Slide 11, klik 4: `append`, zoals in D1.13 | Hypothese |
| De lusvariabele is een kopie van de kaart | Voorspelt bij opdracht 6a dat de lijst niet verandert. Het is een logisch gevolg van D1.14, waar de lusvariabele "een los vakje" heet | Havo verandert alleen via index en sleutel; dan botst het beeld van D1.14 nergens | Opdracht 6 (vwo), met het naamkaartje uit D1.13. Vraagt een havoleerling ernaar, dan zeg ik: "Bij een kaart krijgt de lus geen kopie, maar de kaart zelf. Probeer het uit." | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- D1.17` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python (bijvoorbeeld Thonny) voor opdracht 3, 4, 5b, 5c, 6 en 7. De opdracht Ontdekken en opdracht 1, 2 en 5a zijn op papier.
- Scheelt tijd: zet de lijst `nummers` van opdracht 2 en 3 vooraf klaar als bestand `nummers.py` op de plek waar leerlingen hun werk ophalen. De lijst staat in de [antwoorden](antwoorden.md) bij opdracht 3.
- Deze les toont geen foutmelding op een slide. De foutmeldingen in de antwoorden (`TypeError: list indices must be integers or slices, not str`, `KeyError`, `IndexError: list index out of range`) zijn die van Python 3.11 en nieuwer (nagelopen met Python 3.13); de laatste regel is in oudere versies van Python 3 gelijk. Vanaf 3.11 staat er in de melding ook een regel met `~` en `^` onder het stuk code waar het misging.
- Slide 3, 7, 9 en 11 gebruiken het eigen onderdeel `Kaartenbak`: de lijst als rij kaarten, met de code van de stap, de uitvoer en de hardop-denkzin. Het beeld hangt alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld. Doel van `Kaartenbak`: het dient de ontdekking (slide 3) en doel 1 (slide 7), doel 2 (slide 9) en doel 3 (slide 11).
