# Lesplan D1.8: Herhalen met for en range

| | |
| --- | --- |
| **Code** | D1.8 |
| **Domein** | D Programmeren, subdomein D1 Ontwikkelen |
| **Eindtermen** | D1 (programmacomponenten ontwikkelen in een imperatieve taal: herhaling met een vast aantal rondes) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D1.7 Herhalen met while |
| **Volgende les** | D1.9 Practicum: lussen en keuzes in één spel |
| **Voorkennis** | de tellus met `while`: start, voorwaarde en stap, een spoortabel invullen, een lus die stopt als er iets gebeurt (D1.7); `x = x + 1` met "eerst rechts uitrekenen" (D1.2); `input()` en `int()` (D1.3); `%` (D1.4); `if`, `elif`, `else` (D1.5, D1.6) |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. **voorspellen** welke getallen `range(n)`, `range(start, stop)` en `range(start, stop, stap)` opleveren (toepassen). Je laat het zien door die getallen op te schrijven;
2. **kiezen** tussen `for` en `while` (toepassen). Je laat het zien door bij een situatie het goede woord op te schrijven en bij `for` de lus met de juiste `range` te schrijven, ook als je een tellus met `while` herschrijft;
3. **uitvoeren** van een lus waarin een totaal wordt opgebouwd (toepassen). Je laat het zien door een spoortabel met `i` en `totaal` per ronde in te vullen en de uitvoer op te schrijven.

Waarom dit ertoe doet: de meeste lussen weten vooraf hoe vaak ze moeten lopen. Tien vragen, twaalf maanden, elke leerling van de klas. Daarvoor is `for` korter, en je kunt de stap niet meer vergeten. Met een totaal in een lus tel je scores op en reken je gemiddelden uit. Dat patroon komt terug in bijna elk programma dat met gegevens werkt.

De doelen komen op slide 6, na de ontdekking. De slide toont per doel het werkwoord en het criterium. Dat is een bewuste keuze: de leerlingen zien eerst zelf dat `range` drie regels van hun tellus overneemt. Daarna krijgt dat een naam.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Vraag over een tellus met `while`, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4, 5 | Laat een onbekend programma voorspellen, zet het naast de tellus | Gokt de uitvoer, zoekt welke regels verdwenen zijn |
| 0:09 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:10 | Uitleg stap 1 | 7 | Getallenlijn `range(5)`, één klik per getal | Zegt het volgende getal voor de klik |
| 0:13 | Controle van begrip | 8 | Wisbordvraag | Schrijft, steekt op |
| 0:15 | Uitleg stap 2 | 9 | Getallenlijn `range(2, 7)` | Voorspelt op het wisbordje, kijkt dan |
| 0:18 | Uitleg stap 3 | 10 | Getallenlijn `range(1, 10, 3)` | Voorspelt op het wisbordje, kijkt dan |
| 0:21 | Controle van begrip | 11, 12 | Wisbordvraag, daarna de antwoorden instellen op de getallenlijn | Schrijft, steekt op, zegt wat ik moet instellen |
| 0:24 | Uitleg stap 4 en voordoen | 13 | Speelt de computer bij een totaal, denkt hardop | Zegt mee vanaf de derde ronde |
| 0:29 | Controle van begrip | 14 | Wisbordvraag | Schrijft, steekt op |
| 0:31 | Uitleg stap 5 en controle | 15 | De regel voor `for` of `while`, wisbordvraag | Schrijft, steekt op, kiest daarna drie keer met de hand |
| 0:33 | Begeleide inoefening | 16 | 1a op het bord, daarna loslaten | Werkblad opdracht 1 |
| 0:37 | Zelfstandig werken | 17 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route, deels op de computer |
| 0:46 | Afsluiting | 18, 19 | Exit-ticket, vooruitblik | Vult briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 13: 5 minuten, waarin de klas vanaf klik 7 de twee zinnen meezegt.

Optelling: 3 + 6 + 1 + 3 + 2 + 3 + 3 + 3 + 5 + 2 + 2 + 4 + 9 + 4 = 50 minuten.

Dit is een volle les. Loopt hij uit, dan vervalt in deze volgorde: eerst het zelf instellen op slide 12 (de wisbordvraag van slide 11 blijft), dan stap 5 (slide 15). Die schuift naar de start van D1.9, waar de ophaalvraag precies deze keuze is; opdracht 5 van het werkblad blijft huiswerk, want de regel staat bovenaan het werkblad. Sla het totaal (slide 13 en 14) en het exit-ticket nooit over: laat bij tijdnood vraag 4 van het exit-ticket weg.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit D1.7. Wat zet deze lus op het scherm?

```python
i = 0
while i < 3:
    print(i)
    i = i + 1
```

Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: A (0 1 2).
- Wie B (1 2 3) kiest, kijkt niet naar de startwaarde.
- Wie C (0 1 2 3) kiest, leest `<` als "tot en met".
- Wie D (het stopt nooit) kiest, ziet de stap op regel 4 niet.
- Vervolgvraag, mondeling: "Wijs aan: de start, de voorwaarde, de stap." Regel 1, 2 en 4.
- Ophaalvraag uit een eerdere unit (S.2), mondeling: "In S.2 stond bij het vierkant `herhaal 4 keer:` in plaats van een rij losse regels. Hoe vaak werd het blok uitgevoerd?" Vier keer. Ik geef de beurt willekeurig. Dat is straks `range(4)`.
- De opener is een traceervraag. Wie hem fout heeft, kan de lus van vandaag nog niet nalopen: dan loop ik de vier regels eerst samen na en noem ik de waarde van `i` hardop.

Deze lus is met opzet dezelfde als de lus die ik op slide 4 naast de `for`-lus zet. Wie hier 0 1 2 antwoordt, heeft straks ook de verklaring voor `range(3)`.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Eén regel met `range` doet het werk van start, voorwaarde en stap (zelf ontdekt) | Nog geen namen, geen start of stap tussen de haakjes |
| 1 | 7 | `range(n)` levert n getallen: van 0 tot en met n - 1. De stop doet niet mee | Geen uitleg waarom computers bij 0 beginnen (D1.13) |
| 2 | 9 | Met twee getallen kies je de start: `range(start, stop)` | Nog geen stap |
| 3 | 10 | Het derde getal is de stap | Geen negatieve stap (vwo, opdracht 6) |
| 4 | 13 | Een totaal: een vakje dat vóór de lus op 0 staat en elke ronde groeit | Geen `+=`, geen gemiddelde, geen grootste of kleinste |
| 5 | 15 | Weet je vooraf hoe vaak, dan `for`. Tot er iets gebeurt, dan `while` | Geen `break`, geen `for` over tekst of lijsten (D1.14, D1.15) |

Dat zijn vijf stappen, meer dan in een gemiddelde les. Het kan omdat stap 1, 2 en 3 hetzelfde plaatje zijn met telkens één getal erbij, en omdat stap 5 één zin is. Wat vervalt als de les uitloopt, staat onder het lesverloop.

Bewust niet in deze les: `for` over de tekens van een tekst of over een lijst. In deze les loopt `for` alleen over `range`. Lijsten komen in D1.13.

**Ontdekken (slide 3 tot en met 5, 6 minuten).**

1. Slide 3. Een programma van twee regels dat niemand kent: `for i in range(5):` met `print(i)`. "Je kent for niet en je kent range niet. Gok toch. Schrijf op je wisbordje wat er op het scherm komt." Ik turf de antwoorden op het bord. Ik verwacht vooral "1 2 3 4 5".
2. Klik: 0, 1, 2, 3, 4. De klas let op het eerste en het laatste getal. Ik laat de klas zelf zeggen wat er vreemd aan is: het begint bij 0, de 5 komt er niet in voor, en toch zijn het vijf getallen. Ik leg nog niets uit.
3. Slide 4. Links de tellus van vorige les (`i = 0`, `while i < 5:`, `print(i)`, `i = i + 1`), rechts het nieuwe programma. Tweetallen, één minuut: "Links staan vier regels, rechts twee. Welke regels van links hoef je rechts niet meer te typen? Waar zijn ze gebleven?"
4. Een leerling wijst aan: de start, de voorwaarde en de stap. Ik vraag door: "Waar staat de 5 van links in het rechter programma?" (tussen de haakjes) "En de 0 en de + 1?" (nergens, dat doet `range` uit zichzelf). "Waarom wordt de 5 niet geprint?" Een leerling verklaart het: links staat `i < 5`.
5. Slide 5. De ontdekking in één zin: één regel doet het werk van drie. Nu pas de namen: een `for`-lus, en `range` levert de getallen.

**Verbinding:** op slide 4 koppel ik de tellus van D1.7 aan de `for`-lus van vandaag (de vorige les en deze): de start, de voorwaarde en de stap van links zijn rechts verdwenen in `range`.

Vragen die helpen: "Wat doet regel 1 links?", "Wie zorgt er rechts voor dat i verandert?"

## Voordoen (hardop denken)

**Slide 7, 9 en 10 (de getallenlijn).** Ik zeg bij elke range dezelfde drie zinnen:

1. "Waar begin ik?" (de dichte stip)
2. "Hoe groot is mijn stap?" (het boogje)
3. "Waar houd ik op, zonder dat getal mee te nemen?" (het open rondje)

Bij slide 7 zegt de klas elk getal hardop voordat ik klik. Bij slide 9 en 10 schrijft iedereen eerst de getallen op het wisbordje. De klas let op de dichte stip en het open rondje. Op slide 9 verklaart een leerling waarom 7 niet meedoet, op slide 10 waarom 10 ontbreekt.

| Slide | Wat ik zeg bij de laatste klik |
| --- | --- |
| 7 | "Het volgende getal zou 5 zijn. Dat is de stop, het open rondje. Die doet niet mee. Ik tel de gele stippen: vijf. Het getal tussen de haakjes is dus het aantal rondes." |
| 9 | "Het volgende getal zou 7 zijn. Weer de stop. Wil ik de 7 erbij, dan moet de stop één verder: 8. Dus 1 tot en met 10 schrijf ik als range(1, 11)." |
| 10 | "1, 4, 7. Het volgende zou 10 zijn, en dat is de stop. Start, stop en stap: dat zijn dezelfde drie onderdelen als bij de tellus van vorige les. Ze staan nu op één regel." |

**Slide 13, 5 minuten.** Ik wil 1 + 2 + 3 + 4 uitrekenen. Ik speel de computer, één klik per stap. Bij elke ronde zeg ik dezelfde twee zinnen:

1. "Wat zat er in totaal?"
2. "Wat komt erbij?"

Voor ik begin, zeg ik het plan: "Ik maak een vakje totaal. Daar zit nog niets in, dus 0. Dan laat ik i langs 1, 2, 3 en 4 lopen, en elke keer tel ik i bij het totaal op."

| Klik | Regel | Wat ik zeg |
| --- | --- | --- |
| 1 | 1 | "Ik begin met een leeg totaal: 0. Deze regel staat boven de lus, dus hij wordt één keer uitgevoerd." |
| 2 | 2 | "range(1, 5). Waar begin ik? Bij 1. i wordt 1." |
| 3 | 3 | "Eerst rechts uitrekenen, zoals altijd. Wat zat er in totaal? 0. Wat komt erbij? i, dat is 1. Samen 1. Dat gaat in totaal." |
| 4 | 2 | "Het blok is uit, ik ga terug naar boven. for geeft i het volgende getal: 2." |
| 5 | 3 | "Wat zat er in totaal? 1. Wat komt erbij? 2. Samen 3." |
| 6 | 2 | "Het volgende getal: 3." |
| 7 | 3 | "Wat zat er in totaal? 3. Wat komt erbij? 3. Samen 6." |
| 8 | 2 | "Het volgende getal: 4." |
| 9 | 3 | "Wat zat er in totaal? 6. Wat komt erbij? 4. Samen 10." |
| 10 | 2 | "Het volgende getal zou 5 zijn. Dat is de stop. De getallen zijn op, dus de lus is klaar. Ik hoef geen vraag te stellen zoals bij while." |
| 11 | 4 | "Verder onder het blok. In totaal zit 10. Klopt dat? 1 plus 2 plus 3 plus 4 is 10. Ja." |

Ik loop de code regel voor regel na en noem bij elke regel de waarden van `i` en `totaal` hardop. Haken leerlingen af (ze noemen bij klik 4 het verkeerde getal voor `i`, of kijken niet meer mee), dan ga ik terug naar klik 1 en laat ik een leerling het totaal van de vorige ronde noemen. Vanaf klik 7 zegt de klas de twee zinnen mee. Na klik 11 vraag ik: "Waarom staat `totaal = 0` boven de lus en niet erin?" Een leerling zegt: dan begint het totaal elke ronde opnieuw. Ik benoem dat de regel `totaal = totaal + i` dezelfde is als `x = x + 1` uit D1.2, met `i` op de plek van de 1.

**Slide 16, begeleide inoefening, 1a.** "Ik lees de tellus. Wat is de start? i = 0, dus 0. Wat is de voorwaarde? i kleiner dan 4. De 4 doet niet mee, dus de stop is 4. Wat is de stap? 1. Start 0 en stap 1 hoef ik niet op te schrijven: range(4)."

## Begeleide inoefening en controle van begrip

Zes controlemomenten waarbij iedereen antwoordt, naast de ophaalvraag op slide 2 en de twee voorspellingen op slide 9 en 10. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij moment 1 hoort geen norm: een fout antwoord is daar het begin van de ontdekking. Bij een mondelinge vraag wacht ik minstens drie seconden en geef ik de beurt willekeurig met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 3 | Wat print `for i in range(5): print(i)`? Gok | 0 1 2 3 4 | 1 | Niets: de verrassing is de bedoeling |
| 2 | 8 | Hoe vaak komt Hoi op het scherm bij `range(4)`? | B (4 keer) | 1 | Terug naar slide 7: tel de dichte stippen |
| 3 | 11, 12 | Welke range levert 2, 4, 6, 8? | B (`range(2, 10, 2)`) | 1 | Op slide 12 twee extra voorbeelden instellen |
| 4 | 14 | Wat print het totaalprogramma met `range(3)` en `+ 10`? | C (30) | 3 | Spoortabel op het bord met de kolommen `i` en `totaal` |
| 5 | 15 | Wachtwoord vragen tot het klopt: welke lus? | B (`while`) | 2 | Geen herhaling nu: de vraag komt terug bij de start van D1.9 |
| 6 | 16 | Schrijf de tellus van 1c als regel met `for` | `for i in range(5, 50, 5):` | 2 | 1c samen op het bord, zelfstandig werken inkorten |

Slide 12 is de getallenlijn die ik zelf bedien. Hij staat klaar op antwoord A van moment 3. Ik klik op "Alles" (2, 4, 6) en zet daarna de stop op 10. Als er tijd is, vraag ik: "Welke range levert 4, 8, 12, 16?" Een leerling zegt het, ik stel het in (bijvoorbeeld `range(4, 17, 4)`; met stop 16 valt de 16 af). De lijn loopt tot 20, dus ik kies geen voorbeeld met een stop boven de 20.

Na moment 5 volgen drie situaties, mondeling, met de hand: duim omhoog voor `for`, vuist voor `while`. "De tafel van 7 printen" (`for`), "sparen tot je 100 euro hebt" (`while`), "tien sommen vragen" (`for`).

**Begeleide inoefening (slide 16, 4 minuten), werkblad opdracht 1.** Drie tellussen met `while` herschrijven als `for`.

- 1a (0 tot en met 3): ik schrijf op het bord, de klas zegt voor (ik doe, jullie helpen).
- 1b (1 tot en met 10, met `<=`): in tweetallen (wij doen).
- 1c (5 tot en met 45, stap 5): alleen (jij doet).
- Daarna op het wisbordje: de regel met `for` van 1c.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord "1 2 3 4 5": tellen zoals mensen tellen. Dat is de verrassing.
- Moment 2, antwoord A (3 keer): de leerling telt 1, 2, 3 en laat de stop weg. Antwoord C (5 keer): telt 0 tot en met 4. Antwoord D: denkt dat er niets gebeurt als `i` niet gebruikt wordt.
- Moment 3, antwoord A: de stop doet niet mee, dus dit levert 2, 4, 6. Antwoord C: de stap vergeten. Antwoord D: het tweede getal als stap gelezen.
- Moment 4, antwoord A (10): de leerling denkt dat `totaal` elke ronde opnieuw begint. Antwoord B (20): twee rondes geteld. Antwoord D (3): de rondes geteld in plaats van de tientjes.
- Moment 5, antwoord A (`for`): de leerling denkt "je telt pogingen, dus for". Tellen kan ook in een `while` (D1.7, opdracht 5c). Het gaat erom of je vooraf weet hoe vaak.
- Moment 6, `range(5, 45, 5)`: de laatste stap van de stop afgetrokken. `range(5, 50)`: de stap vergeten. `range(50, 5, 5)`: de volgorde omgedraaid. Zonder dubbele punt: de regel is niet af.

## Zelfstandig werken

**Slide 17, 9 minuten.** Begin pas als moment 4 en 6 goed gingen. Gingen ze niet goed, doe dan 1c op het bord en laat iedereen alleen opdracht 2a (havo) of opdracht 3a (vwo) maken.

De instructie telt mee in de negen minuten en staat ook op de slide:

- Wat: havo opdracht 2, 3 en 4a; vwo opdracht 3, 4 en 6a.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: negen minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 7 of 8.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 2 | vastzetting | Welke getallen levert een range, en andersom (papier) | in de les | overslaan |
| 3 | vastzetting (3a), verdieping (3b, 3c) | De tafel van 7, daarna een tafel naar keuze (computer) | in de les | in de les |
| 4 | vastzetting (4a), verdieping (4b tot en met 4d) | Een totaal: spoortabel, de som van 1 tot en met 100, de even getallen | 4a in de les, 4b tot en met 4d huiswerk | in de les |
| 5 | verdieping | Zes situaties: `for` of `while`? (papier) | huiswerk | huiswerk |
| 6 | verdieping | Aftellen met een negatieve stap | extra | 6a in de les, 6b en 6c huiswerk |
| 7 | verdieping | Een lus in een lus: een tabel van tafels | extra | huiswerk |
| 8 | synthese | Het gemiddelde uitrekenen; Fizz Buzz | extra | extra |

Wie bij moment 4 of 6 fout had, werkt de eerste minuten met mij aan opdracht 3a, de makkelijkste opdracht, en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 en 3 vraag ik "Wat is je volgende stap?", bij opdracht 4 "Hoe controleer je dat?".

Haalbaarheid: opdracht 2 kost drie minuten, opdracht 3 vier minuten (één range invullen, twee regels typen, daarna één regel met `input` erbij), opdracht 4a twee minuten. Vwo doet opdracht 3 in drie minuten, opdracht 4 in vier minuten (4a op papier, daarna twee keer één regel aanpassen) en heeft dan twee minuten voor 6a.

Huiswerk:

- **Havo**, ongeveer 15 minuten: 4b en 4c (computer), 4d en opdracht 5 (papier).
- **Vwo**, ongeveer 20 minuten: opdracht 5 (papier), 6b en 6c, en opdracht 7 (computer).

Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wat ik veel zie: `range(1, 10)` voor 1 tot en met 10, de dubbele punt vergeten, `range(10)` voor de tafel (dan begint hij bij 0 keer 7), en `totaal = 0` in het blok.

Opdracht 7 (een lus in een lus) is een voorproefje voor vwo. Ik leg het niet klassikaal uit. Het komt terug als het nodig is, bij lijsten in lijsten (D1.17).

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Wat leveren `range(4)` en `range(3, 9, 2)`? (doel 1, voorspellen; antwoord: 0, 1, 2, 3 en 3, 5, 7)
2. Schrijf als `for`: 1 tot en met 5. (doel 2, kiezen en schrijven; antwoord: `for i in range(1, 6):` met `print(i)`)
3. Wat print het programma op de slide? `totaal = 0`, `for i in range(1, 4):`, in het blok `totaal = totaal + i`, daarna `print(totaal)`. (doel 3, uitvoeren; antwoord: 6)
4. Tien sommen vragen: `for` of `while`? (doel 2, kiezen; antwoord: `for`, je weet vooraf hoe vaak)

Na de les noteer ik per antwoord het percentage. Vraag 1: beide goed … %, `1, 2, 3` of `1, 2, 3, 4` bij `range(4)` … %, anders … %. Vraag 2: `range(1, 6)` … %, `range(1, 5)` of `range(5)` … %, anders … %. Vraag 3: 6 … %, 10 of 4 … %, anders … %. Vraag 4: `for` … %, `while` … %. Is minder dan 80% goed bij vraag 4, dan neem ik aan het begin van D1.9 bij de ophaalvraag een minuut extra en zeg ik de regel erbij: weet je vooraf hoe vaak, dan `for`; moet het doorgaan tot er iets gebeurt, dan `while`. Is minder dan 80% goed bij vraag 1, dan geef ik opdracht 2 van het werkblad als extra huiswerk aan wie hem nog niet maakte (vwo).

Slide 19 is de vooruitblik: kiezen, herhalen tot er iets gebeurt en een vast aantal keer herhalen komen volgende les samen in één spel.

## Differentiatie havo/vwo

- **Havo:** ranges lezen en schrijven op papier (opdracht 2) hoort bij de basis. Het totaal blijft bij een spoortabel en één programma. Een negatieve stap en een lus in een lus zijn extra.
- **Vwo:** slaat opdracht 2 over en maakt opdracht 4 helemaal, met de vraag waarom `totaal = 0` niet in het blok mag staan. Vwo werkt met een negatieve stap (opdracht 6) en legt uit waarom `range(1, 10, -1)` niets oplevert. Opdracht 7 is een voorproefje van een lus in een lus: een tabel met tafels, en de vraag hoe vaak de binnenste regel wordt uitgevoerd.
- **Sneller klaar (beide):** opdracht 8, het gemiddelde van ingevoerde cijfers of Fizz Buzz.
- **Meer steun nodig:** een getallenlijn tekenen bij elke range, met een dichte stip voor de start en een open rondje voor de stop. Bij opdracht 3 staat het programma klaar op de range na.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| For-lus | `for`-lus | Een lus die langs de getallen van een `range` loopt | `for i in range(5):` | `while i < 5:` |
| Range | `range` | Levert de getallen van de start tot vóór de stop, met een stap | `range(1, 10, 3)` levert 1, 4, 7 | `range(5)` met de 5 erbij gerekend |
| Totaal | totaal | Een vakje dat vóór de lus op 0 staat en elke ronde groeit | `totaal = totaal + i` | `totaal = 0` in het blok |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| `range(5)` levert 1 tot en met 5 | Het meest gegeven antwoord op slide 3 | De klas eerst laten gokken (slide 3) en dan slide 4 ernaast zetten | Slide 4: links staat `i = 0` en `i < 5` | Hypothese |
| De stop doet mee | Antwoord A bij moment 3; `range(1, 10)` voor 1 tot en met 10 | Elke range met het open rondje voor de stop laten voorspellen (slide 7, 9, 10) | Getallenlijn: het open rondje. "Tot en met 10 is stop 11" | Hypothese |
| Het tweede getal is het aantal | Zegt dat `range(2, 7)` zeven getallen levert | Bij slide 9 laten voorspellen voor de klik | Slide 9: tel de stippen, het zijn er 7 - 2 = 5 | Hypothese |
| `i` moet in het blok gebruikt worden | Antwoord D bij moment 2 | Bij slide 8 een lus laten zien zonder `i` in het blok | `range(4)` is "doe dit vier keer" | Hypothese |
| `for` stelt een vraag zoals `while` | Zoekt de voorwaarde in de regel met `for` | Bij slide 13, klik 10, hardop zeggen dat de getallen op zijn | Slide 13, klik 10: de getallen zijn op | Hypothese |
| Het totaal begint elke ronde opnieuw | Antwoord A bij moment 4; zet `totaal = 0` in het blok | Bij slide 13 vragen waarom `totaal = 0` boven de lus staat | Werkblad 4d: wat in het blok staat, gebeurt elke ronde | Hypothese |
| Wie telt, gebruikt `for` | Antwoord A bij moment 5 | De vraag "weet je vooraf hoe vaak?" vooraf stellen | De vraag is: weet je vooraf hoe vaak? | Hypothese |
| Je kunt `i` in het blok veranderen om rondes over te slaan | Schrijft `i = i + 1` in een `for`-lus | Zeggen dat `for` bij elke ronde zelf het volgende getal pakt | Bij de volgende ronde krijgt `i` gewoon het volgende getal van `range` | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- D1.8` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python (bijvoorbeeld Thonny) voor opdracht 3, 4b, 4c, 6, 7 en 8.
- Slide 7, 9, 10 en 13 hangen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld. De getallenlijn is het onderdeel `components/Getallenlijn.vue`, het totaal gebruikt het gedeelde `<CodeSpoor>`.
- De getallenlijn (slide 7, 9, 10 en 12) dient doel 1: de klas ziet welke getallen een range oplevert.
- Slide 12 is interactief en hangt niet aan het kliknummer. Bedien hem in het venster dat de klas ziet, niet in de presentatorweergave.
