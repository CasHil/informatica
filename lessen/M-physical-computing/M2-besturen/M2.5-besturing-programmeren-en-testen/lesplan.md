# Lesplan M2.5: Practicum, de besturing programmeren en testen

| | |
| --- | --- |
| **Code** | M2.5 |
| **Domein** | M Physical computing, subdomein M2 Besturen |
| **Eindtermen** | M2 (een systeem bouwen dat een proces bewaakt en bestuurt, met het oog op realtime besturing), D1 (programmacomponenten ontwikkelen in een imperatieve taal), A1 (testen en ontwikkelen), A3 (samenwerken) |
| **Niveau** | havo en vwo, met een eigen extra opdracht voor vwo |
| **Duur** | 50 minuten; les 2 van een practicum van drie lessen (M2.4 tot en met M2.6) |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | M2.4 Practicum: het proces modelleren en de opstelling bouwen |
| **Volgende les** | M2.6 Eindopdracht: een systeem dat een proces bestuurt |
| **Voorkennis** | het model van M2.4 (eisen, toestandsdiagram, regelkring, ronde, ijkfactor); de ronde en `running_time()` (M2.3); `if`, `elif`, `while` en variabelen (D1.5 tot en met D1.7); testen met een gewoon geval, een randgeval en een ongeldig geval (D2.3); een fout inperken (D2.2) |

Vandaag wordt het diagram uit M2.4 een programma, en test elk tweetal het tegen de eisen in de nagebootste wereld. Na elke run meldt de simulatie per eis goed of fout. De klas draait scenario 0 (de oefenronde) en scenario 2 (de storing); scenario 1 (een andere dag) komt in M2.6. De tweetallen, de rollen en de regels over eigen werk blijven zoals in M2.4.

| Les | Mijlpaal | Wie tekent af |
| --- | --- | --- |
| M2.4 | 1: het model is goedgekeurd. 2: de opstelling meet goed | jij |
| M2.5 | 3: de besturing haalt de eisen van de oefenronde | buurtweetal |
| | 4: de proefronde is getest | jij, met een regelvraag aan elke leerling |
| M2.6 | 5: de toets gedaan en verbeterd. 6: ingeleverd en gedemonstreerd | jij |

Wat in M2.4 niet af kwam (mijlpaal 2), teken je af terwijl het tweetal het sjabloon invult. Schreven twee partners bij het exit-ticket van M2.4 iets anders op, begin dan bij dat tweetal. Wie bij M2.3 de regel met `running_time()` miste, laat je op slide 7 bij klik 5 en 8 de regel uitleggen.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een toestandsdiagram **omzetten** naar een programma: een variabele `toestand`, per pijl een `if` of `elif`, per toestand een actie op een pin (toepassen). Je laat het zien met de tabel van stap 1b en mijlpaal 3.
2. de besturing **testen** met een gewoon geval, een randgeval en een ongeldig geval, met de verwachting vóór het uitvoeren (toepassen). Je laat het zien met de testtabel van stap 2.
3. een fout **inperken** door één ding tegelijk te veranderen en de uitkomst van de toets te vergelijken (toepassen). Je laat het zien bij stap 3 en exit-ticket vraag 3.

De doelen komen pas op slide 5: de klas ontdekt eerst zelf dat een besturing iets moet onthouden.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over de ijkfactor, een mondelinge vraag over `elif` | Schrijft een letter op |
| 0:03 | Ontdekken | 3 en 4 | Zeven metingen, laat voorspellen, geeft de naam | Voorspelt aan of uit |
| 0:09 | Leerdoelen en route | 5 en 6 | Noemt de doelen en de route | Luistert |
| 0:11 | Voordoen | 7 | Zet het diagram van de koelkastdeur om in code | Zegt de volgende stap |
| 0:17 | Controle van begrip | 8 | Moment 1 en 2 | Schrijft op |
| 0:19 | Uitleg: testen | 9 en 10 | Testsoorten, moment 3 | Voorspelt per rij |
| 0:23 | Uitleg: inperken | 11 en 12 | Eén ding tegelijk, moment 4 | Voorspelt |
| 0:27 | Practicum | 13 | Loopt langs, tekent mijlpaal 4 af | Stap 1, 2 en 3 in het tweetal |
| 0:46 | Afsluiting | 14 en 15 | Exit-ticket, vooruitblik | Vult alleen een briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 7: 6 minuten, en de klas zegt de volgende stap mee.

> **Loopt de les uit?** Doe op slide 7 klik 7 tot en met 9 in één keer en klik 10 tot en met 13 in twee zinnen. Laat op slide 9 alleen de eerste en de derde rij zien. Stap 3 wordt dan huiswerk. Sla moment 1 en 3, mijlpaal 3 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** De sensor geeft 430 en de regel is `graden = pin0.read_analog() / 20`. Hoeveel graden? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: A (21,5).
- B (8600): vermenigvuldigd in plaats van gedeeld.
- C (430): de omrekening vergeten.
- D (20): de ijkfactor als antwoord.

Vraag daarna: "Drie losse `if`'s onder elkaar, en meer dan één voorwaarde is waar. Hoeveel blokken draaien er? En bij `if`, `elif`, `else`?" Bij losse `if`'s meer dan één, bij een keten hoogstens één. Wie dat niet weet, zet straks `if` waar `elif` hoort.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 en 4 | Dezelfde meting kan twee antwoorden geven: de besturing heeft een geheugen nodig, de toestand | Code |
| 1 | 7 | Bol is een waarde van `toestand`, pijl is een `if` of `elif`, de actie staat onderaan | Functies |
| 2 | 9 en 10 | Elke eis krijgt een gewoon geval, een randgeval en een ongeldig geval, met de verwachting vooraf | `assert` |
| 3 | 11 en 12 | Bij een fout verander je één ding tegelijk | Een debugger |

**Slides 3 en 4, 6 minuten.** Zeven metingen van een kamer die opwarmt en weer afkoelt. Links gaat de verwarming aan onder 20 graden. Rechts staat de besturing met toestanden: aan onder 19,5, uit boven 20,5. De klas voorspelt per meting aan of uit.

1. Vraag vóór klik 3: "Meting 3 is 20,2. Aan of uit?" Links uit, rechts nog aan.
2. Vraag vóór klik 6: "19,8. Aan of uit?" Bij meting 2 was dat aan, nu rechts uit.
3. Klik 8: de gele rijen. "Dezelfde meting, twee antwoorden. Wat weet de besturing rechts wat links niet weet?"
4. Slide 4: een toestand is het geheugen van de besturing.

Helpende vraag: "Wat gebeurt er als je het geheugen weghaalt?" De verwarming schakelt dan 115 keer in plaats van 21 keer.

**Slide 9, 2 minuten.** Laat per rij voorspellen bij welke soort de test hoort. Een leerling legt uit waarom.

**Slide 11, 2 minuten.** Laat bij elke stand voorspellen of het getal van de toets beter of slechter wordt. Een leerling legt uit waarom je zo maar één ding tegelijk verandert.

**Verbinding:** op slide 7 koppel je elke bol en pijl uit het diagram van M2.4 aan een waarde van `toestand` en een `if` of `elif`.

## Voordoen (hardop denken)

**Slide 7, 6 minuten.** Het diagram van de koelkastdeur uit M2.4 (dicht, open, alarm) wordt code. Zeg eerst de regel: "Elke bol is een waarde van `toestand`. Elke pijl is een `if` of `elif`. De actie staat onderaan, vóór de sleep." De klas zegt vóór elke klik de volgende stap.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Het geheugen begint in dicht." |
| 2 | "Eerste ronde: de sensor zegt dat de deur open is." |
| 3 | "Is de deur dicht? Nee. Dan: toestand dicht én deur open. Dat is de pijl van dicht naar open." |
| 4 | "De toestand wordt open." |
| 5 | "Ik onthoud wanneer de deur openging, met `running_time()` uit M2.3." |
| 6 | "Actie van open: het alarm blijft uit." |
| 7 | "Een paar rondes later, op 3500 ms. De deur is nog open." |
| 8 | "3500 min 500 is 3000. Dat is genoeg: de pijl van open naar alarm." |
| 9 | "De toestand wordt alarm." |
| 10 | "Actie van alarm: de zoemer aan." |
| 11 | "Later gaat de deur dicht." |
| 12 | "De eerste voorwaarde: de deur is dicht, dus naar dicht, uit welke toestand ook." |
| 13 | "Actie van dicht: de zoemer uit." |

Zeg erbij: "Ik test met 3000 ms. In een echt programma zet je dat getal bovenaan als constante." Haakt een leerling af, ga dan terug naar het diagram en laat zeggen welke pijl bij deze regel hoort.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Toestand open, start 500, tijd 2500, deur open. Toestand na deze ronde? | C (open) | 1 | Slide 7, klik 7 en 8, de ronde op het bord |
| 2 | 8 | Mondeling: de thermometer meet 19,8 graden. Is 19,8 de toestand van de besturing, ja of nee? | Nee | 1 | "19,8 is de meting van de sensor; de toestand is wat de besturing onthoudt, zoals aan of uit" |
| 3 | 10 | Welke test is een randgeval bij een alarm na 3000 ms? | B (precies 3000 ms) | 2 | Per optie: waar zit dit ten opzichte van de grens? |
| 4 | 12 | De toets zegt fout en je verandert twee dingen tegelijk. Wat is het probleem? | D (je weet niet wat hielp) | 3 | Slide 11 nog eens |

Wat een fout antwoord betekent:

- Moment 1, B: 2500 vergeleken met 3000 zonder `start` eraf te halen. A: `if not deur` verkeerd gelezen. D: verward met de kamer.
- Moment 2, Ja: de leerling verwart de sensorwaarde met de variabele `toestand`.
- Moment 3, A of D: een gewoon geval. C: een ongeldig geval.
- Moment 4, A: snelheid gezien als winst. B of C: de fout buiten de eigen aanpassing gezocht.

Het practicum is de inoefening: jij deed de omzetting voor op slide 7, het testen en inperken deed de klas samen op slide 9 en 11, en nu doet elk tweetal het voor het eigen proces. Vraag bij aarzeling tijdens stap 1b: "Van welke toestand vertrekt deze pijl, en wat moet de sensor dan zien?"

## Zelfstandig werken

**Slide 13, 19 minuten.** Begin pas als moment 3 en 4 goed gingen. Anders doe je eerst een voorbeeld samen en duurt het practicum 15 minuten.

De tweetallen doen stap 1, 2 en 3 met het sjabloon van hun proces. De eerste twee minuten werkt iedereen zonder hulp; daarna eerst het buurtweetal, dan jij. Typer en meelezer wisselen na stap 1b. Wie moment 3 of 4 fout had, begint met jou aan stap 1b, pijl voor pijl.

| Stap | Soort | Inhoud | Minuten |
| --- | --- | --- | --- |
| Voorbereiden | | Map met drie bestanden, sjabloon openen | 2 |
| 1a tot en met 1c | vastzetting | Instellingen, pijlen naar regels, acties | 6 |
| Mijlpaal 3 | vastzetting | `SCENARIO = 0`, uitkomst noteren; buurtweetal tekent af | 2 |
| 2 | synthese | Testtabel met zes tests | 5 |
| 3 | verdieping | Eén fout inperken | 3 |
| 4 (vwo) | verdieping | De ronde onderzoeken | huiswerk |

Mijlpaal 3 tekent het buurtweetal af; controleer dat af en toe. Mijlpaal 4 teken jij af, een halve minuut per tweetal: minstens zes tests (alle soorten, verwachting vooraf), `SCENARIO = 2` gedraaid, en een regelvraag aan elke leerling over een regel die de ander typte:

- **Rondleiding:** "Wijs de regel aan die hoort bij de pijl van aan naar uit."
- **Een regel:** "Wat doet deze `elif`, en wat zit er dan in `toestand`?"
- **Wat als:** "Wat gebeurt er met de toets als `BOVEN` gelijk is aan `ONDER`? Voorspel, dan starten."
- **Kleine verandering:** "Laat de verwarming boven 25 graden altijd uitgaan. Waar zet je die regel?"

Wat je vandaag niet haalt, doe je aan het begin van M2.6.

Bewaak de tijd:

- 0:34: elk tweetal draait `SCENARIO = 0`. Help wie dat niet haalt bij stap 1b: welke pijl ontbreekt nog?
- 0:40: elk tweetal begint aan de testtabel.
- 0:44: "Leg je pen neer. Schrijf in je logboek wat af is en wat je thuis doet."

Wat je vaak ziet, en wat je dan vraagt:

- Alleen `if`, geen `elif`: "Kan de toestand twee keer veranderen in één ronde?"
- `toestand = "uit"` binnen de lus: "Waar onthoudt het programma de vorige ronde?"
- De sensorfout als laatste voorwaarde: "Welke tak krijgt een sensor die 0 geeft?" Dat kost 150 s verwarming.
- Tests zonder verwachting vooraf: "Wat verwachtte je, en waarom?"
- Eén leerling typt alles: geef de ander de pen.

Huiswerk: wat niet af is. Havo ongeveer 15 minuten (de testtabel afmaken). Vwo ongeveer 20 minuten, met stap 4. Wie mijlpaal 4 heeft, vult alleen het logboek in.

## Afsluiting (exit-ticket)

**Slide 14, 4 minuten.** Iedereen schrijft een eigen briefje met naam, ook in een tweetal:

1. Schrijf één regel code op die een pijl uit jullie diagram is. (doel 1)
2. Beschrijf één test: soort, wat je kiest, verwachting en uitkomst. (doel 2)
3. Wat veranderde je, en wat deed dat met een getal van de toets? (doel 3)
4. Wat is nog onduidelijk?

Na de les: vraag 1 goed … %, vraag 2 goed … %, vraag 3 goed … %. Leg de briefjes per tweetal naast elkaar; kan een tweetal geen pijl aanwijzen, begin dan in M2.6 bij hen. Is een vraag onder de 80%, begin M2.6 dan met één voorbeeld bij dat doel.

**Slide 15.** Vooruitblik: in M2.6 draait de toets ook met een andere dag en een storing, verbetert elk tweetal wat fout gaat, en laten ze hun systeem zien.

## Differentiatie havo/vwo

- **Havo:** het sjabloon met drie of vier pijlen en de testtabel met zes tests.
- **Vwo:** stap 4, de ronde onderzoeken, en bij elke eis een randgeval op de grens van die eis.
- **Sneller klaar:** laat het display de toestand tonen met één letter (`display.show("A")`). Bij de kamer en de plantenbak zet `scenarios.wereld` de uitvoer stil; zet dan `sim.stil = False` onder de `try`-regels. Of laat je partner een regel uitleggen.
- **Meer steun nodig:** kies de slagboom (twee toestanden, geen ijking) en zet de pijlen één voor één om; jij geeft de eerste regel.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Geheugen van de besturing | toestand | Een variabele die onthoudt in welke bol van het diagram de besturing zit | `toestand = "open"` | De meting van de sensor |
| Test op de grens | randgeval | Een test precies op of net over de grens van een eis | De deur precies 3000 ms open | De deur 10 s open |
| Een fout zoeken | inperken | Eén ding veranderen en het getal van de toets vergelijken | Alleen `BOVEN` veranderen | `BOVEN` en `ONDER` tegelijk |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De besturing hoeft niets te onthouden | Alleen `if graden < 20:` aan, anders uit | Slide 3 eerst laten voorspellen | 115 tegenover 21 keer schakelen | hypothese |
| Elke pijl is een `if` | De toestand verspringt twee keer per ronde | De mondelinge vraag over losse `if`'s | `elif`: één pijl per ronde | hypothese |
| De toestand hoort binnen de lus | `toestand = "uit"` als eerste regel van de lus | Zeg op slide 7 dat de toestand vóór de lus begint | Eén keer vóór de lus | hypothese |
| Een test is een poging die lukt | De verwachting wordt achteraf ingevuld | De kolom verwachting staat vóór uitkomst | Een verschil is een gevonden fout | hypothese |
| Eén goede run bewijst dat het klopt | "Het werkt, dus de eis is goed" | `SCENARIO = 2` verplicht in de testtabel | Slagboom met ronde 2000: scenario 0 goed, scenario 1 fout | hypothese |
| Alles tegelijk veranderen gaat sneller | Twee wijzigingen na één fout; moment 4, A tot en met C | Slide 11 eerst laten voorspellen | Slide 11 en 12 | hypothese |
| De sensorfout doet er niet toe | De toestand `fout` ontbreekt | Het ongeldige geval in de testtabel | 150 s verwarming aan zonder sensor | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md) naast dat van M2.4.
- Wisbordjes en stiften, briefjes voor het exit-ticket, je lijst voor de regelvragen.
- Bestanden bij deze les: `sjabloon_kamer.py`, `sjabloon_plantenbak.py` en `sjabloon_slagboom.py` voor de leerlingen; `oplossing_kamer.py`, `oplossing_plantenbak.py` en `oplossing_slagboom.py` voor jou. De leerlingen hebben ook `sim_microbit.py` en `scenarios.py` uit M2.4 nodig, in dezelfde map.
- Eén computer per tweetal met Python 3.11 of nieuwer en een editor zoals Thonny.
- Het programma werkt zonder aanpassing op een echte micro:bit; de toets van de simulatie ontbreekt dan, dus het tweetal test met eigen metingen (bron: BBC micro:bit MicroPython docs, https://microbit-micropython.readthedocs.io/en/v2-docs/pin.html, geraadpleegd 2026-12-07).
- Slide 3 en 7 zijn klikgestuurd. Bedien ze in het venster dat de klas ziet.
