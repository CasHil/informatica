# Lesplan J1.3: Functies als waarde, map, filter en reduce

| | |
| --- | --- |
| **Code** | J1.3 |
| **Domein** | J Programmeerparadigma's, subdomein J1 Alternatief paradigma |
| **Eindtermen** | J1 (van het functionele paradigma de kenmerken beschrijven en er programma's in ontwikkelen: functies als waarde, map, filter en reduce) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | J1.2 Functioneel: functies zonder bijwerkingen |
| **Volgende les** | J1.4 Recursie in plaats van lussen |
| **Voorkennis** | functies met parameters en `return` (D1.11); een nieuwe lijst opbouwen met een lus en `append`, `for` over een lijst (D1.13, D1.14); zuivere functies en bijwerkingen (J1.2); hoe en wat, imperatief en declaratief (J1.1) |

**Aanname.** J1.2 introduceert "bijwerking" en "zuivere functie" zoals in het lesplan van J1.2 staat. Ik leg niet uit dat `map` en `filter` hun uitkomst pas laten zien als je er `list()` omheen zet (luie evaluatie): dat hoort bij J1.9 (vwo). In deze les is `list(...)` een vast patroon. J1.7 mag aannemen dat leerlingen `map`, `filter` en `reduce` met `def`-functies kunnen gebruiken. `lambda` komt alleen in opdracht 4 van het werkblad (vwo) voor; J1.4 en later mogen het niet als bekend veronderstellen.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een functie als argument doorgeven (`dubbel`, zonder haakjes) en uitleggen waarom dat kan: een functie is ook een waarde;
2. van `map`, `filter` en `reduce` zeggen wat ze doen en de uitkomst voorspellen voor een korte lijst;
3. een opdracht over een lijst oplossen met één regel `map`, `filter` of `reduce`.

Waarom dit ertoe doet: veel lussen die je schrijft, hebben hetzelfde skelet, en alleen de rekenstap verschilt. Als je die rekenstap kunt doorgeven, schrijf je het skelet maar één keer. Dat is het hart van functioneel programmeren, en je ziet het terug in spreadsheets, databases en bijna elke moderne taal.

De doelen komen op slide 7, na de ontdekking. De leerlingen vinden eerst zelf dat je de rekenstap kunt meegeven.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over `kwadrateer` | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4, 5, 6 | Twee bijna gelijke functies, de opdracht, het antwoord | Telt verschillende regels, schrijft een eigen versie |
| 0:12 | Leerdoelen | 7 | Benoemt de drie doelen en het waarom | Luistert |
| 0:13 | Uitleg stap 1 en controle 1 | 8, 9 | Functie in een vakje, met en zonder haakjes | Voorspelt, schrijft, steekt op |
| 0:17 | Uitleg stap 2 en voordoen | 10, 11 | Map en filter op de lopende band | Zegt mee wat de band doet |
| 0:24 | Controle 2 | 12 | Drie regels voorspellen | Schrijft de uitkomsten |
| 0:27 | Uitleg stap 3 en voordoen | 13 | Reduce met een stand | Zegt mee wat de stand wordt |
| 0:31 | Controle 3 | 14 | Wisbordvraag over reduce | Schrijft, steekt op |
| 0:32 | Begeleide inoefening, controle 4 | 15 | Eén regel samen, dan alleen | Schrijft één regel |
| 0:36 | Zelfstandig werken | 16 | Loopt rond | Werkblad, eigen route |
| 0:45 | Afsluiting | 17, 18 | Exit-ticket, vooruitblik | Vult briefje in |

Optelling: 3 + 9 + 1 + 4 + 7 + 3 + 4 + 1 + 4 + 9 + 4 + 1 = 50 minuten.

Loopt de les uit: sla de filter-slide (slide 11) over en geef filter als klassikaal rijtje op slide 12; het zelfstandig werken wordt korter en opdracht 2c wordt ook huiswerk voor vwo. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit J1.2: een zuivere functie die met een lus een nieuwe lijst maakt, zoals `verdubbel` met `resultaat` op slide 5 van J1.2. Hier heet hij `kwadrateer` (die staat in J1.2 op het werkblad, opdracht 3c en 5). Wat geeft `kwadrateer([1, 2, 3])`? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (`[1, 4, 9]`).
- Wie A (`[1, 2, 3]`) kiest, denkt dat de functie de lijst niet verandert en dus hetzelfde teruggeeft; vraag wat `getal * getal` doet.
- Wie C (14) kiest, telt de kwadraten op: een totaal, geen lijst.
- Wie D (`None`) mist de `return`.

Vervolgvraag mondeling: "Verandert deze functie de lijst van de aanroeper?" Nee, zuiver. Dat heb ik vandaag nodig.

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5, 6 | Het verschil tussen twee lussen is één rekenstap; die kun je meegeven (zelf ontdekt) | Nog geen namen, nog geen `map` |
| 1 | 8 | Een functie is een waarde: zonder haakjes geef je hem zelf door | Geen `lambda` |
| 2 | 10, 11 | `map` (elk element omzetten) en `filter` (alleen wat True geeft) | Geen luie evaluatie: `list()` is een vast patroon |
| 3 | 13 | `reduce`: een stand die bij elk element verandert | Geen `reduce` zonder beginwaarde, geen `lambda` |

**Ontdekken (slide 3 tot en met 6, 9 minuten).**

1. Slide 3 (3 minuten). Twee functies, `verdubbel` en `kwadrateer`, bijna gelijk. De klas schrijft op: hoeveel van de vier regels in de functie verschillen (de functienaam telt niet mee)? Antwoord: één, de regel met `append`. Dat is de verrassing: drie van de vier regels kopiëren we steeds.
2. Slide 4 (3 minuten). Een derde functie `plus_een` erbij. Opdracht in tweetallen op papier: schrijf één functie `pas_toe` die alle drie kan. Wat moet je als extra invoer meegeven? Ik loop rond en luister. Veel leerlingen noemen een getal ("keer 2"): vraag "En voor kwadrateren?" Wie zegt "de rekenstap" of "een functie", laat ik het uitleggen.
3. Slide 5 (2 minuten). Ik laat `pas_toe(lijst, bewerking)` zien. De klas ziet dat `bewerking(getal)` de variabele regel vervangt.
4. Slide 6 (1 minuut). Een leerling zegt in eigen woorden: "Een functie kun je net zo doorgeven als een getal."

Ik zeg tot slide 6 niet "map", "filter" of "hogere-ordefunctie".

## Voordoen (hardop denken)

**Slide 10, 4 minuten (map).** De band met `[3, 5, 2, 7]` en de functie `dubbel`. Eén klik per element.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Eerste element: 3. Het gaat door `dubbel`. `dubbel(3)` is 6. Die 6 komt onderaan." |
| 2 | "5 gaat door `dubbel`: 10." |
| 3 | "2 wordt 4." |
| 4 | "7 wordt 14. Elk element door dezelfde functie, de uitkomsten in dezelfde volgorde. Er komen evenveel uit als er in gingen." |

Na klik 4: "Dit is precies jullie `pas_toe`. Python heeft het al, onder de naam `map`." Dan op de slide `list(map(dubbel, punten))`. "`list` zet het resultaat om in een gewone lijst; dat schrijven we er elke keer omheen."

**Slide 11, 3 minuten (filter).** De band met `[4, 7, 10, 3, 6]` en de functie `even`.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "4: `even(4)` is True. Mag erdoor." |
| 2 | "7: `even(7)` is False. Valt af." |
| 3 | "10: True, door." |
| 4 | "3: False, af." |
| 5 | "6: True. Er komen drie getallen uit, 4, 10 en 6. Minder dan er in gingen, in dezelfde volgorde." |

Na klik 5: "De functie zegt ja of nee. Dat is filter."

**Slide 13, 4 minuten (reduce).** De band met `[3, 5, 2, 4]`, de functie `plus` en de beginwaarde 0.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Ik begin met de stand 0. `plus(0, 3)` is 3. De nieuwe stand is 3." |
| 2 | "`plus(3, 5)` is 8." |
| 3 | "`plus(8, 2)` is 10." |
| 4 | "`plus(10, 4)` is 14. Er is één waarde over: de stand." |

Na klik 4: "Reduce maakt van een rij één waarde. Het eerste getal van de functie is steeds de stand tot nu toe." Ik laat de leerlingen zeggen wat er gebeurt met `maal` en beginwaarde 1.

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment antwoordt iedereen tegelijk en ik ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Welke aanroep geeft de functie `dubbel` zelf door? | C (`pas_toe(l, dubbel)`) | 1 | Slide 8 nog een keer, benadruk: haakjes betekent uitvoeren |
| 2 | 12 | Drie regels voorspellen | `[2, 4]`, `[2, 4]`, `[False]` | 2 | Terug naar slide 10 en 11: wat komt eruit, wat gaat erin? |
| 3 | 14 | Wat geeft `reduce(maal, [1, 2, 3, 4], 1)`? | D (24) | 2 | Slide 13: stand voor stand uitschrijven op het bord |
| 4 | 15 | Eén regel: alle voldoendes uit `cijfers` | `list(filter(voldoende, cijfers))` | 3 | De drie bouwstenen op het bord: functie, lijst, `list` eromheen |

Wat de foute antwoorden betekenen:

- Moment 1, A of B: de leerling zet haakjes achter de functienaam en voert hem uit voor hij wordt doorgegeven. Voor A (`dubbel()`) komt er een `TypeError` omdat er een argument ontbreekt; voor B (`dubbel(2)`) wordt 4 doorgegeven, en 4 is geen functie. Laat dit uitvoeren, het foutbericht is de beste les. Antwoord D: tekst is geen functie.
- Moment 2: bij de derde regel `[2, 4]` of `[2, 4]`: de leerling denkt dat `map` met een ja-nee-functie ook filtert. Alleen `filter` laat elementen vallen.
- Moment 3, A (10): de leerling telt op in plaats van te vermenigvuldigen. B (4): alleen de laatste. C (1): alleen de beginwaarde.
- Moment 4: `filter(voldoende(cijfers))` of `filter(voldoende, cijfers)` zonder `list`: eerste is fout (haakjes), tweede werkt maar print `<filter object at ...>`; zeg alleen dat `list()` er nodig is om de elementen te zien. Leg niet uit waarom: dat is luie evaluatie en komt in J1.9 (vwo).

**Begeleide inoefening.** Ik doe: `list(map(len, namen))` met `namen = ["Sam", "Noor", "Yara"]`, uitkomst `[3, 4, 4]` (`len` is ook een functie die je kunt doorgeven). Wij doen: moment 4, de regel samen opbouwen. Jij doet: werkblad opdracht 1.

## Zelfstandig werken

**Slide 16, 9 minuten.** Alleen starten als moment 3 en 4 goed gingen. Anders eerst moment 4 klassikaal met een tweede voorbeeld (`verhoog` met `map`) en de zelfstandige tijd inkorten.

| Opdracht | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- |
| 1 | Uitvoer voorspellen, zes regels, op papier | in de les | in de les (snel) | 3 havo, 2 vwo |
| 2a, 2b | Voldoendes en cijfers ophogen in Python (computer opstarten telt 2 min) | in de les | in de les | 6 havo, 5 vwo |
| 2c | Totaal met `reduce` | huiswerk | in de les | 2 |
| 2d | Alles samen: filter, map en reduce | huiswerk | huiswerk | 3 |
| 3 | Keuken, zeef en weegschaal: een voorbeeld uit het dagelijks leven | huiswerk | skip | 5 |
| 4 | `lambda`: dezelfde regels zonder `def` | skip | huiswerk | 10 |
| 5 | Lus tegenover `map` en `filter`: wat past waarbij? | skip | huiswerk | 8 |
| 6 | Eigen `mijn_filter` schrijven (extra) | extra | extra | 10 |

Huiswerk: havo ongeveer 15 minuten (2c, 2d en 3), vwo ongeveer 20 minuten (2d, 4 en 5; laat 5 weg als het te veel is).

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Op een briefje, naam erop, inleveren bij de deur:

1. Wat is het verschil tussen `dubbel` en `dubbel(5)`? (doel 1: de functie zelf tegenover zijn uitkomst)
2. Wat geeft `list(map(dubbel, [1, 2, 3]))` en wat `list(filter(even, [1, 2, 3, 4]))`? (doel 2; antwoord: `[2, 4, 6]` en `[2, 4]`)
3. Schrijf één regel die van `cijfers` alleen de voldoendes geeft. (doel 3; antwoord: `list(filter(voldoende, cijfers))`)
4. Wat snap je nog niet helemaal?

Ik sorteer de briefjes op vraag 1. Slide 18 is de vooruitblik: soms roept een functie zichzelf aan in plaats van dat je een lus schrijft. Dat is J1.4.

## Differentiatie havo/vwo

- **Havo:** `map`, `filter` en `reduce` met functies die je zelf met `def` schrijft (opdracht 1 en 2). Geen `lambda`.
- **Vwo:** daarnaast `lambda` als korte schrijfwijze (opdracht 4), en de vergelijking van een lus met `map` en `filter` (opdracht 5): wanneer is het één en wanneer het ander?
- **Sneller klaar (beide):** opdracht 6, `mijn_filter` zelf schrijven.
- **Meer steun nodig:** bij opdracht 2 het voorbeeld van slide 5 overnemen.

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| Je zet haakjes achter de functie die je doorgeeft | `map(dubbel(), lijst)` of `map(dubbel(2), lijst)` | Slide 8: zonder haakjes is het de functie, met haakjes de uitkomst. Laat de `TypeError` zien |
| `map` laat elementen vallen als de functie False geeft | Moment 2, derde regel | Slide 10 en 11 naast elkaar: map zet om, filter houdt over |
| `reduce` geeft een lijst | Antwoord "een lijst" bij moment 3 | Slide 13: één stand, aan het eind een enkele waarde |
| De volgorde van de argumenten doet er niet toe | `map(lijst, dubbel)` | Eerst de functie, dan de lijst; de foutmelding helpt |
| Je moet altijd `map` gebruiken in plaats van een lus | Zegt "de lus is slechter" | Opdracht 5: ze zeggen hetzelfde met andere woorden; kies wat het beste leest. J2.1 gaat hier dieper op in |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- J1.3` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md) en [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket, computers met Python 3.11 of nieuwer (bijvoorbeeld Thonny) voor opdracht 2.
- `reduce` staat in `functools`: `from functools import reduce`. In een deck of op een werkblad staat die regel erbij.
- Foutmeldingen die bij misconcepties passen (alleen in het gesprek, niet op de slides): `TypeError: 'int' object is not callable` bij `dubbel(2)` als argument, en `TypeError: dubbel() missing 1 required positional argument: 'x'` bij `dubbel()`. Beide berichten zijn in Python 3.11 en nieuwer zo; in oudere versies is de tekst hetzelfde.
- Slide 10, 11 en 13 zijn click-driven (`BandSpoor`, in de map `components/`): bedien ze in het venster dat de klas ziet.
