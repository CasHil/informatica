# Lesplan I2.4: Trainen, testen en waarom het misgaat

Noor trekt een lijn door de punten, Daan leert ze uit zijn hoofd. Daan maakt geen enkele fout, dus Daan wint. Of toch niet? Bij vier nieuwe leerlingen draait het om. De klas ontdekt zo waarom je een model test met voorbeelden die het nog niet kent. Aan het eind herkennen de leerlingen een model dat uit het hoofd heeft geleerd, en weten ze wat daartegen helpt.

| | |
| --- | --- |
| **Code** | I2.4 |
| **Domein** | I Cognitive computing, subdomein I2 Kenmerken |
| **Eindtermen** | I2 (de kenmerken van cognitive-computingsystemen uitleggen: leren uit voorbeelden, de rol van trainings- en testdata, en de beperkingen van een getraind model), D1 (een lus met een voorwaarde lezen en uitleggen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | I2.3 Een neuraal netwerk van binnen |
| **Volgende les** | I2.5 Taalmodellen: het volgende woord voorspellen |
| **Voorkennis** | het model met knoppen en de fout uit I2.2 (lijn, kwadraten optellen, de functie `fout(a, b)`); het netwerk met negen knoppen en de zin "alles proberen kan niet meer" uit I2.3; `for` met `range`, `if`, lijsten (D1.8, D1.13); `random.randint` als voorbeeld van een functie uit een bibliotheek (D1.21) |

Woorden in deze les: **trainingsdata** en **testdata** (de voorbeelden waarvan het model leert, en die het nooit ziet tijdens het leren), **overfitten** (te precies op de trainingsdata gepast, dus slecht op nieuwe voorbeelden), **trainingsronde** (een nieuwe stand proberen en die alleen houden als de fout kleiner is) en **ruis** (toeval in de voorbeelden dat niemand kan voorspellen). "Te simpel" (slecht op training én test) zeg je alleen in gewone woorden. "Validatiedata" komt alleen voor in vwo-opdracht 5; gradiënt en learning rate komen niet voor.

I2.1 beloofde dat "een grens kiezen na het zien van de antwoorden" hier terugkomt: dat is opdracht 5. I2.5 gebruikt trainingsdata, testdata en overfitten zoals hier.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. **uitleggen** waarom je een model op nieuwe voorbeelden test en de voorbeelden daarom splitst in trainingsdata en testdata (begrijpen). Je laat het zien in één zin.
2. overfitten **herkennen** aan de trainingsfout en de testfout, een model kiezen en noemen wat helpt (toepassen). Je laat het zien door in een tabel het overfittende model aan te wijzen en één oplossing te noemen.
3. een trainingslus in Python lezen en **beschrijven** wat één ronde doet (begrijpen). Je laat het zien door op te schrijven wat er met a en b gebeurt bij een proef met een grotere fout.

De doelen komen pas op slide 6: de klas ziet eerst zelf dat Daan op nieuwe leerlingen verliest.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over I2.3, mondelinge vraag over `range` | Schrijft een letter op |
| 0:04 | Ontdekken | 3 tot 5 | Noor en Daan: eerst voorspellen, dan het experiment | Voorspelt op het wisbordje, kijkt |
| 0:13 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:14 | Uitleg: splitsen | 7 en 8 | Trainen en testen, wisbordvraag | Schrijft een letter op |
| 0:17 | Uitleg: overfitten | 9 en 10 | Overfitten herkennen, wisbordvraag | Schrijft een letter op |
| 0:21 | Uitleg: meer voorbeelden | 11 en 12 | De grafiek, wisbordvraag | Voorspelt, schrijft op |
| 0:26 | Begeleide inoefening | 13 | Doet model B voor, laat dan los | Werkblad opdracht 2 |
| 0:31 | Uitleg: de trainingslus | 14 tot 17 | De rondes en de code, twee wisbordvragen | Voorspelt, zegt mee |
| 0:38 | Zelfstandig werken | 18 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:46 | Afsluiting | 19 en 20 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is 4 minuten: slide 11 en het voordoen op slide 14, telkens met een wisbordvraag erna.

> **Loopt de les uit?** Sla slide 16 en 17 over en vat de lus samen: "Proef, kleiner? Houden. Anders weggooien." Havo maakt dan alleen opdracht 1, vwo alleen opdracht 4. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Waarom proberen we niet alle knopstanden van het netwerk met negen knoppen? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: A (er zijn er veel te veel: 7 tot de macht 9, ruim 40 miljoen).
- B of C: de leerling zoekt het probleem in het netwerk of de fout, niet in het aantal.
- D: de leerling vergeet dat elke knop zeven waarden had.

Vraag daarna mondeling:

- "Een echt netwerk heeft miljoenen knoppen. Wat dan?" Dat komt straks. Eerst: hoe weet je of een getraind model werkt?
- "Welke getallen geeft `range(3)`?" 0, 1 en 2. Dat heb je straks nodig bij `for ronde in range(200)`.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Goed op wat je kent is niet genoeg | Namen |
| 1 | 7 en 8 | Trainingsdata en testdata: het model ziet de test nooit tijdens het leren | Validatiedata (alleen vwo, opdracht 5) |
| 2 | 9 en 10 | Overfitten: veel kleinere trainingsfout dan testfout | "Te simpel" als term |
| 3 | 11 en 12 | Meer voorbeelden maken de kloof kleiner | Dat meer voorbeelden elk model helpt (Daan blijft slecht) |
| 4 | 14 tot 17 | Trainen in rondes: een proef houden alleen als de fout kleiner is | Gradiënten, stapgrootte |

**Slides 3 tot 5, 9 minuten.** Zeg tot slide 5 niets over overfitten, trainingsdata of testdata.

1. Slide 3, 1 minuut: Noor en Daan leren van de acht leerlingen uit I2.2. Noor trekt de beste lijn (a = 0,7, b = 2,7). Daan onthoudt alles en geeft een nieuwe leerling het cijfer van de dichtstbijzijnde bekende leerling.
2. Slide 4, 6 minuten: klik 1 is Noors lijn (fout 0,3), klik 2 Daans trapjes (fout 0,0). Vraag: "Wie wint?" Vraag vóór klik 3 op het wisbordje: "Wie voorspelt vier nieuwe leerlingen het best, N of D?" Turf. Klik 3 tot 5: nieuwe leerlingen, de fouten als streepjes, Noor 0,6 en Daan 1,6. Laat twee leerlingen uitleggen waarom.
3. Slide 5, 2 minuten: een leerling zegt de ontdekking in eigen woorden, dan pas de namen. Zeg erbij: "De zes nieuwe berichten in I2.1 waren al testdata."

**Slide 7, 2 minuten.** "Net waren de nieuwe leerlingen de test. Ze zaten niet bij de acht." Je splitst vooraf, op toeval, bijvoorbeeld 80 procent trainen en 20 procent testen. Ziet het model de testdata tijdens het leren, dan is de test een toets met open boek.

**Slide 9, 2 minuten.** "Daan heeft ook het toeval in elk cijfer onthouden. Bij nieuwe leerlingen is dat toeval anders." Overfitten herken je aan een veel kleinere trainingsfout dan testfout. Dat Noor iets slechter wordt (0,3 naar 0,6) is normaal: het verschil moet klein zijn.

**Slide 11, 4 minuten.** Laat eerst voorspellen: "Wat doen de twee fouten als de lijn van meer voorbeelden leert?" Klik dan door:

1. Klik 1, 2 voorbeelden: "Door twee punten gaat precies één lijn: 0,03 op bekende, 1,41 op nieuwe voorbeelden."
2. Klik 2 en 3, 4 en 8 voorbeelden: de kloof krimpt.
3. Klik 4 tot 6, 16 tot 64 voorbeelden: de lijnen komen samen bij 0,33. "Dat is de ruis: toeval van ongeveer plus of min 1 in elk cijfer. Lager kan geen model."

De getallen zijn gemiddelden over 30 keer trainen; vwo rekent ze na in opdracht 7.

**Verbinding:** op slide 14 zet je de 200 rondes naast de 1281 lijnen van I2.2. Op slide 16 wijs je bij elke regel code de ronde van slide 14 aan.

## Voordoen (hardop denken)

**Slide 14, 4 minuten.** Vraag eerst: "Alles proberen kan niet. Wat zou jij doen?" Geef één klik per ronde en zeg elke keer dezelfde vier zinnen:

1. "Ik draai een beetje aan a en b."
2. "Wat is de fout van deze proef?"
3. "Is die kleiner dan mijn beste?"
4. "Ja: houden. Nee: weggooien."

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Begin: a is 0 en b is 0. De fout is 299." |
| 1 | "Ronde 1: de gestippelde lijn. Fout 314,99. Kleiner dan 299? Nee. Weggooien." |
| 2 | "Ronde 2: 287,57. Kleiner. Houden: de lijn schuift." |
| 3 | "Ronde 3: 290,81. Niet kleiner dan 287,57. Weggooien." |
| 4 | "Ronde 4: 258,06. Kleiner. Houden." |
| 5 | "Ronde 5: 322,74. Weggooien. Niet elke ronde helpt, en dat hoeft ook niet." |
| 6 | "Ronde 12: de beste fout is nu 187,36." |
| 7 tot 10 | "Na 200 rondes is de fout 2,16. Dat is de lijn uit I2.2, met 200 proeven in plaats van 1281." |

Zeg daarna: "Dit werkt ook met miljoenen knoppen: je draait een beetje aan alle knoppen. Echte netwerken kiezen de stap slimmer dan toeval, maar het idee is hetzelfde."

**Slide 16, 1 minuut.** Loop de code regel voor regel na en zeg de waarden hardop: "In ronde 1 is nieuw_a 0 plus min 0,073, en nieuw_b is 0 plus 0,208. De fout is 314,99. Kleiner dan 299? Nee. Dus a en b blijven 0." Haakt iemand af, ga dan terug naar slide 14.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | 100 voorbeelden: wat doe je? | B (trainen op 80, testen op de rest) | 1 | Slide 4, klik 5: de testleerlingen waren nieuw |
| 2 | 10 | Welk model leerde uit het hoofd? | A (P: 0,0 en 1,8) | 2 | Kijk samen alleen naar het verschil per rij |
| 3 | 12 | Training 0,0, test 1,4, twee voorbeelden: wat doe je? | C (meer voorbeelden) | 2 | Slide 11 opnieuw, klik 1 en 6 |
| 4 | 13 | Welk model kies je? | D (0,6 en 0,7) | 2 | Reken de verschillen samen uit, kies op de laagste testfout |
| 5 | 15 | De proef geeft een grotere fout: wat nu? | B (de oude stand blijft) | 3 | Slide 14, vergelijk klik 1 en 2 |
| 6 | 17 | Wat doet `random.uniform(-0.1, 0.1)`? | D (een toevallig getal tussen −0,1 en 0,1) | 3 | Zeg de regel hardop: "a plus een klein toevallig getal" |

Wat een fout antwoord betekent:

- Moment 1, A of C: de leerling test op voorbeelden die het model al kent, zoals Daan. D: zonder trainen is er niets om te testen.
- Moment 2, B: Q heeft de laagste testfout, maar dat was de vraag niet. C: R is slecht op beide, dus te simpel.
- Moment 3, A: kijkt alleen naar de trainingsfout. B: met de testdata meetrainen maakt de test waardeloos.
- Moment 4, B: kijkt alleen naar de trainingsfout. A: kijkt naar het kleine verschil, niet naar hoe groot de fout is.
- Moment 5, A: houdt elke proef. C: de lus loopt altijd alle rondes.
- Moment 6, B: verwart het met `fout`. C: ziet niet dat de regel `a + …` het optellen doet.

**Slide 13, 5 minuten: werkblad opdracht 2.**

1. Model B doe jij voor: "Op de training perfect, op de test 2,1. Verschil 2,1. Dat is overfitten." Schrijf het op het bord.
2. Model A doe je samen met de klas op wisbordjes. Help met een vraag ("Hoe groot is het verschil, en hoe groot zijn beide fouten?"), niet met het antwoord. (Slecht op training én test, klein verschil: te simpel.)
3. Model C en D in tweetallen, 2 minuten. Daarna moment 4.

## Zelfstandig werken

**Slide 18, 8 minuten.** Begin pas als moment 4 en 5 goed gingen; kijk anders eerst opdracht 2 klassikaal na.

De slide zegt het al: havo maakt opdracht 1 en dan 3, vwo opdracht 4 en dan 5. De eerste twee minuten werkt iedereen alleen. Wie klaar is, begint aan opdracht 6. Wat niet af is, is huiswerk.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | vastzetting | Daan voorspelt vier nieuwe leerlingen | in de les | huiswerk |
| 2 | vastzetting | Welk model kies je? | samen | samen |
| 3 | verdieping | De voorbeelden verdelen | in de les | extra |
| 4 | vastzetting | De trainingslus met de hand | huiswerk | in de les |
| 5 | verdieping | Eerlijk testen, validatiedata | extra | in de les |
| 6 | synthese | De kloof in Python (computer) | huiswerk | huiswerk |
| 7 | synthese | Gemiddeld over 30 keer trainen (computer) | extra | huiswerk |

Wie bij een moment fout had, maakt eerst met jou opdracht 2 af. Vraag tijdens het rondlopen "Hoe controleer je dat?" (opdracht 1) of "Wat is je volgende stap?" (opdracht 3 en 4).

## Afsluiting (exit-ticket)

**Slide 19, 4 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Waarom test je een model op nieuwe voorbeelden? (doel 1: anders weet je alleen hoe goed het is op wat het al kent)
2. Training 0,0 en test 2,0. Wat is dat, en wat doe je eraan? (doel 2: overfitten; meer voorbeelden of een eenvoudiger model)
3. Een proef geeft een grotere fout. Wat gebeurt er? (doel 3: de proef gaat weg, de oude stand blijft)

Na de les: vraag 1 goed … %. Vraag 2: beide oplossingen … %, één … %, "langer trainen" … %. Vraag 3 goed … %. Heeft minder dan 80% vraag 2 goed, begin I2.5 dan met één rekenvoorbeeld van overfitten.

**Slide 20.** Vooruitblik: ook een taalmodel heeft knoppen die getraind en getest worden, met heel veel tekst.

## Differentiatie havo/vwo

- **Havo:** Daans fout op nieuwe leerlingen uitrekenen (opdracht 1), modellen vergelijken (opdracht 2) en de voorbeelden verdelen (opdracht 3). De trainingslus (opdracht 4) is huiswerk.
- **Vwo:** de trainingslus met de hand (opdracht 4), eerlijk testen met een derde groep (opdracht 5) en thuis de gemiddelde grafiek zelf maken (opdracht 7).
- **Sneller klaar:** opdracht 6, of opdracht 5 voor havo.
- **Meer steun nodig:** doe de eerste twee rijen van opdracht 1 samen, met drie stappen: dichtstbijzijnde, verschil, kwadraat.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Testdata | testdata | Voorbeelden die het model nooit zag tijdens het leren | De vier nieuwe leerlingen | De acht leerlingen waarop het model trainde |
| Overfitten | overfitten | Te precies op de trainingsdata gepast, dus slecht op nieuwe voorbeelden | Daan: 0,0 op training, 1,6 op test | Noor: 0,3 tegen 0,6 |
| Trainingsronde | trainingsronde | Een proef die je houdt als de fout kleiner is | Ronde 2: 287,57 tegen 299,0 | Alle knopstanden proberen |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Je beoordeelt een model aan de fout op de trainingsdata | Moment 4, B | Vraag bij elke tabel eerst naar de testfout | Slide 4, klik 2 en 5: Daan scoort 0 en verliest | [Valdenegro-Toro en Sabatelli (2023)](https://proceedings.mlr.press/v207/valdenegro-toro23a.html), §3, tabel 1 |
| Een model dat beter scoort, begrijpt het beter | Zegt "Noor snapt het" | Zeg zelf "het model scoort", niet "het begrijpt" | Noor is een lijn met twee knoppen | [Mertala en Fagerlund (2024)](https://doi.org/10.1016/j.ijcci.2023.100630), §4.2 |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python voor opdracht 6 en 7 (mag thuis), zonder extra bibliotheken. Door `random.seed` krijgt iedereen dezelfde getallen.
- De getallen op slide 11 en 14 zijn met Python berekend; opdracht 6 en 7 laten ze narekenen.
