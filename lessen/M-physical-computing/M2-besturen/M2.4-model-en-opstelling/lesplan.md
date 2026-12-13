# Lesplan M2.4: Practicum, het proces modelleren en de opstelling bouwen

| | |
| --- | --- |
| **Code** | M2.4 |
| **Domein** | M Physical computing, subdomein M2 Besturen |
| **Eindtermen** | M2 (fysieke systemen en processen modelleren met het oog op realtime besturing en een systeem bouwen dat ze bewaakt en bestuurt), M1 (sensoren en actuatoren functioneel beschrijven), A1 (ontwerpen en ontwikkelen: eisen opstellen), A3 (samenwerken: taken verdelen en afspraken maken) |
| **Niveau** | havo en vwo, met eigen eisen bij het proces |
| **Duur** | 50 minuten; les 1 van een practicum van drie lessen (M2.4 tot en met M2.6) |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | M2.3 Op tijd reageren |
| **Volgende les** | M2.5 Practicum: de besturing programmeren en testen |
| **Voorkennis** | de regelkring: sensor, regelaar, actuator, proces (M2.2); een toestandsdiagram met overgangen en voorwaarden (M2.1); ijken met twee metingen en het gemiddelde tegen ruis (M1.4); deadline, reactietijd en de grootste sleep (M2.3); een sensor als getal en een actuator via een pin (M1.2, M1.3) |

In drie lessen bouwen tweetallen een systeem dat een proces bestuurt: een kamer met een verwarming, een plantenbak met een pomp of een slagboom. Elk proces draait in een nagebootste wereld; een echte micro:bit mag ook. Vandaag maken ze de eisen, het model en de opstelling.

| Les | Inhoud | Mijlpaal | Wie tekent af |
| --- | --- | --- | --- |
| M2.4 | Eisen, model en opstelling | 1: het model is goedgekeurd. 2: de opstelling meet goed | jij |
| M2.5 | De besturing programmeren en testen | 3: de oefenronde gehaald. 4: de proefronde getest | buurtweetal (3), jij (4) |
| M2.6 | Afronden en laten zien | 5: de toets gedaan en verbeterd. 6: ingeleverd en gedemonstreerd | jij |

Deel de tweetallen vooraf in en hang de lijst bij de deur. Alleen werken mag na overleg. De sensor van dit practicum heeft geen nulpunt zoals de 140 in M1.4 (kamer 20 per graad, plantenbak 10 per procent), dus delen is genoeg; stap 3c laat dat nagaan. De kamer rekent hier in echte seconden, niet zoals in M2.2 in minuten. Wie bij het exit-ticket van M2.3 de slechtste reactietijd miste, help je eerst bij stap 2c.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. voor een proces meetbare eisen **opstellen**: elke eis heeft een getal, een grens en een moment, en één eis is een reactie-eis met een deadline (toepassen). Je laat het zien bij stap 1 en exit-ticket vraag 1.
2. het proces **modelleren** met een toestandsdiagram met voorwaarden op de pijlen en een regelkring, en de grootste ronde uitrekenen (toepassen). Je laat het zien bij stap 2, moment 2 en 3 en exit-ticket vraag 2.
3. een sensor **ijken** met twee metingen, of de tijd van de actuator opmeten (toepassen). Je laat het zien bij stap 3, moment 4 en exit-ticket vraag 3.

De doelen komen pas op slide 5: de klas ontdekt eerst zelf dat je een wens niet kunt testen en een eis wel.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over de regelkring, een mondelinge vraag over ijken | Schrijft een letter op |
| 0:03 | Ontdekken | 3 en 4 | Twee thermostaten, twee eisen, de naam | Kiest A of B, vergelijkt |
| 0:09 | Leerdoelen en route | 5 en 6 | Noemt de doelen, de mijlpalen, de rollen en de regels | Leest het werkblad mee |
| 0:11 | Uitleg: meetbare eisen | 7 | Moment 1 | Schrijft op |
| 0:13 | Voordoen: het model | 8 | Modelleert de koelkastdeur hardop | Zegt de volgende stap |
| 0:18 | Controle van begrip | 9 | Moment 2 en 3, één pijl samen | Schrijft op |
| 0:20 | Uitleg: ijken | 10 en 11 | Rekent voor, moment 4 | Rekent mee |
| 0:22 | Practicum | 12 | Loopt langs, tekent mijlpaal 1 en 2 af | Stap 1, 2 en 3 in het tweetal |
| 0:46 | Afsluiting | 13 en 14 | Exit-ticket, vooruitblik | Vult alleen een briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 8: 5 minuten. Vandaag programmeert niemand: de les past M2.1 tot en met M2.3 toe op een eigen proces.

> **Loopt de les uit?** Doe op slide 8 klik 3 en 4 in één keer. Laat slide 10 en 11 samen met slide 12 zien, en maak stap 3c huiswerk. Sla moment 1, het aftekenen van mijlpaal 1 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Welk onderdeel van de regelkring is je programma? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (de regelaar).
- A of C: de leerling noemt wat het programma aanraakt. Vraag: "Wie beslist wat de actuator doet?"
- D: de leerling verwart de regelaar met wat bestuurd wordt.

Vraag daarna: "De sensor geeft ruw 220. Waarom is dat nog geen temperatuur?" Je moet eerst ijken met twee metingen. Wie "de sensor is stuk" zegt, ziet nog niet dat een sensor een getal geeft.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 en 4 | Een wens zegt niet welke oplossing beter is; een meetbare eis wel | Soorten eisen |
| 1 | 7 | Elke eis heeft een getal, een grens en een moment | Kansen, gemiddelden |
| 2 | 8 en 9 | Het model: toestanden met voorwaarden, de regelkring met een verstoring | Code |
| 3 | 10 en 11 | IJken met twee metingen, of de tijd van de actuator meten | Kromme lijnen |

**Slides 3 en 4, 6 minuten.** Twee thermostaten, dezelfde kamer, 300 seconden.

1. Klik 0: "De wens is: de kamer moet lekker warm zijn. Welke thermostaat is beter? Schrijf A of B, met één woord waarom." De klas is het meestal niet eens.
2. Klik 1: de eis "na 60 s hoogstens 2 s buiten 19 tot 21 graden". Beide halen hem. Vraag: "Waarom zag de wens geen verschil?" Je kunt "lekker warm" niet meten.
3. Klik 2: de eis "hoogstens 40 keer schakelen in 300 s". A schakelt 21 keer, B 115 keer. Vraag: "Waarom doet dat ertoe?" Een relais slijt.
4. Een leerling zegt wat een eis meetbaar maakt. Dan slide 4: getal, grens en moment.

Helpende vragen: "Hoe zou je dit testen?" en "Wat zou je tellen?"

**Slide 6, 1 minuut.** Zeg vier dingen en wijs ze aan op het werkblad:

1. Drie lessen, zes mijlpalen; vandaag 1 en 2.
2. Tweetallen: de typer typt, de meelezer leest voor en rekent na. Wissel na elke stap.
3. Het systeem telt voor jullie samen; uitleggen, logboek en demo tellen voor jou alleen.
4. Elke regel moet je kunnen uitleggen. Zeg wat jij besloot over AI-hulp.

**Slide 10, 1 minuut.** Reken op het bord: "Bij 20 graden geeft de sensor 200, bij 30 graden 400. Het verschil is 200 bij 10 graden, dus 20 per graad. Met één meting ken je de lijn niet, met twee wel. En meet een paar keer en neem het gemiddelde, want er zit ruis op." Zeg erbij dat de slagboom-tweetallen niet ijken maar de tijd van de boom meten.

**Verbinding:** op slide 8 zet je het toestandsdiagram uit M2.1 en de regelkring uit M2.2 naast elkaar. Slide 10 haalt het ijken uit M1.4 terug.

## Voordoen (hardop denken)

**Slide 8, 5 minuten.** Een koelkastdeur die alarm geeft als hij te lang openstaat. Dat proces staat niet op het werkblad, dus niemand kan het overnemen. Haakt een leerling af, wijs dan de pijl aan en vraag wat de sensor op dat moment ziet.

| Klik | Wat je zegt |
| --- | --- |
| 0 | "De sensor ziet of de deur open is. De eis: het alarm klinkt binnen 60 s na het openen. Getal 60, grens binnen, moment na het openen." |
| 1 | "Eerst de toestanden. De deur is dicht, de deur is open, of het alarm klinkt. Drie toestanden." |
| 2 | "Nu de pijlen. Dicht naar open: de deur gaat open, dat ziet de sensor. Open naar alarm: de deur staat 60 s open, dat meet ik met de klok. Op elke pijl een voorwaarde die ik kan zien. Bij een kamer komt er ook een toestand `fout` bij." |
| 3 | "De regelkring. De sensor meldt aan mijn programma, de regelaar. Dat stuurt de zoemer aan, de actuator. De zoemer werkt op de deur, het proces." |
| 4 | "Een verstoring komt van buiten: iemand laat de deur open. De deadline zet ik bij de pijl waar hij hoort: 60 s." |

Sluit af met: "Dit is mijn bouwtekening. Programmeren doe ik pas volgende les."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Welke eis is meetbaar? | C (na 60 s hoogstens 2 s buiten 19 tot 21) | 1 | Een wens en een eis op het bord: wat is het getal? |
| 2 | 9 | Wat hoort op de pijl van open naar alarm? | A (de deur staat 60 s open) | 2 | Samen de pijl van alarm naar dicht |
| 3 | 9 | Mondeling: een slagboom opent in 2000 ms, de deadline is 3500 ms. Mag de ronde 2000 ms zijn, ja of nee? | Nee | 2 | "2000 + 2000 = 4000 ms, te laat; de ronde is hoogstens deadline min actuator (1500 ms)" |
| 4 | 11 | 15 graden geeft 300, 25 graden 700. Per graad? | C (40) | 3 | Twee kolommen op het bord, met het verschil |

Wat een fout antwoord betekent:

- Moment 1, A, B of D: de leerling noemt een wens. Vraag: "Welke test ga je doen?"
- Moment 2, B of C: een actie; die hoort bij de toestand, niet bij de pijl. D: een ding, geen voorwaarde.
- Moment 3, Ja: de leerling neemt de tijd van de actuator als ronde.
- Moment 4, A: 400 gedeeld door 100. B: gedeeld door 5. D: één meting als factor.

**Wij doen (slide 9, 1 minuut).** Na moment 2 bepaal je samen met de klas de pijl van `alarm` terug naar `dicht` op het bord. Vraag bij aarzeling: "Wat ziet de sensor op het moment dat de deur weer dichtgaat?"

Mijlpaal 1 en 2 teken je af tijdens het practicum, een halve minuut per tafel. Wat je vandaag niet haalt, teken je af in M2.5.

- **Mijlpaal 1 (model goedgekeurd):** minstens drie eisen met getal, grens en moment (waarvan één reactie-eis); een toestandsdiagram met voorwaarden op elke pijl (minstens drie toestanden en `fout` bij kamer en plantenbak, twee toestanden bij de slagboom); een volledige regelkring; de grootste ronde uitgerekend met deadline min actuator.
- **Mijlpaal 2 (opstelling meet goed):** aansluiting ingevuld; tabel van `opstelling_test.py` overgenomen; ijkfactor 18 tot 22 per graad (kamer) of 9 tot 11 per procent (plantenbak), of 2000 ms (slagboom); antwoord bij stap 3d over ruis.

## Zelfstandig werken

**Slide 12, 24 minuten.** Begin pas als moment 2 tot en met 4 goed gingen. Anders doe je eerst een voorbeeld samen en duurt het practicum 20 minuten.

De tweetallen doen stap 1, 2 en 3 voor hun eigen proces. De eerste twee minuten werkt iedereen zonder hulp; daarna eerst een ander tweetal, dan jij. Wie moment 2, 3 of 4 fout had, begint met jou aan stap 1, met de koelkastdeur van slide 8 als voorbeeld.

| Stap | Soort | Inhoud | Minuten |
| --- | --- | --- | --- |
| Proces kiezen | | Aanvinken, de wens lezen | 1 |
| 1 | synthese | Drie eisen; daarna vergelijken met de laatste bladzijde | 5 |
| 2a, 2b | synthese | Toestandsdiagram en regelkring (mijlpaal 1) | 7 |
| 2c | vastzetting | De grootste ronde (slagboom na stap 3c) | 1 |
| 3a | vastzetting | Wat er op elke pin zit | 2 |
| 3b tot en met 3d | vastzetting | `opstelling_test.py`, ijken, het gemiddelde (mijlpaal 2) | 8 |

Bewaak de tijd:

- 0:28: elk tweetal heeft een proces en eisen. Wie twijfelt, krijgt van jou een proces.
- 0:36: elk tweetal werkt aan het model of aan stap 3.
- 0:44: "Leg je pen neer. Schrijf in je logboek wat af is en wat je thuis doet."

Wat je vaak ziet, en wat je dan vraagt:

- Een eis als wens ("snel", "veilig"): "Welke test doe je, en wat is het getal?"
- Een pijl zonder voorwaarde: "Wat ziet de sensor op het moment dat je hierheen gaat?"
- "Temperatuur" als sensor of "verwarming" als proces: "De sensor is het onderdeel dat meet, het proces is wat verandert."
- Eén leerling doet alles: geef de ander de pen.

Huiswerk: wat niet af is van stap 1 tot en met 3, ongeveer 15 minuten. Vwo schrijft bij elke eis ook welke test het tweetal in M2.5 doet en wat het verwacht (ongeveer 20 minuten). Met een echte micro:bit kost bouwen 10 minuten extra; die tweetallen doen stap 3b in M2.5.

## Afsluiting (exit-ticket)

**Slide 13, 4 minuten.** Iedereen schrijft een eigen briefje met naam, ook in een tweetal:

1. Schrijf één eis van jullie proces op, met getal, grens en moment. (doel 1)
2. Noem de toestanden van jullie model. (doel 2)
3. Welk getal gaf het ijken, of hoe lang heeft de boom nodig? Wat zegt dat getal? (doel 3)
4. Wat is nog onduidelijk?

Na de les: vraag 1 goed … %, vraag 2 goed … %, vraag 3 goed … %. Leg de briefjes per tweetal naast elkaar; schrijven partners iets anders op, begin in M2.5 bij dat tweetal. Is vraag 3 onder de 80%, laat dan aan het begin van M2.5 een tweetal de ijking op het bord voordoen.

**Slide 14.** Vooruitblik: in M2.5 wordt het model een programma. Neem het werkblad mee.

## Differentiatie havo/vwo

- **Havo:** drie eisen, waarvan één reactie-eis; een diagram met drie toestanden; ijken met twee regels. De koelkastdeur van slide 8 mag ernaast liggen.
- **Vwo:** vier eisen, waarvan één bij een verstoring; bij elke eis de test voor M2.5 met de verwachte uitkomst; bij de ronde ook een grens uit een tweede eis (zoals de pompbeurt bij de plantenbak).
- **Sneller klaar:** het logboek en de testverwachting voor M2.5; of kijk wat de ruis met de ijking doet (zet `ruis=0` in `opstelling_test.py`).
- **Meer steun nodig:** kies de slagboom (twee toestanden, geen ijking) en leg de koelkastdeur ernaast.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Eis | eis | Iets wat het systeem moet halen, met een getal, een grens en een moment | "Na 60 s hoogstens 2 s buiten 19 tot 21 graden" | "De kamer is lekker warm" |
| IJken | ijken | Met twee metingen uitrekenen hoeveel sensorwaarde bij één graad hoort | (700 − 300) / (25 − 15) = 40 per graad | Eén meting als factor |
| Ronde | ronde | Eén keer door de lus: de sleep plus de rekentijd | De grootste ronde is deadline min actuator | De tijd van de actuator |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een eis is een wens | Moment 1, A, B of D | Eerst laten kiezen tussen de thermostaten | "Welke test doe je, en wat is het getal?" | hypothese |
| Een eis is een stukje code | "Het programma gebruikt een lus" | Eisen vóór de code | Een eis zegt wat het systeem in de wereld doet | hypothese |
| Op een pijl staat een actie | Moment 2, B of C | Zeg op slide 8: de pijl is wanneer, de toestand is wat | Een pijl zegt wanneer, een toestand zegt wat | hypothese |
| Eén meting is genoeg om te ijken | Eén punt in de tabel | Slide 10: twee metingen op het bord | Twee punten leggen de lijn vast | hypothese |
| De sensor geeft graden | 400 vergeleken met 20 graden | De mondelinge vraag over ruw 220 | De sensor geeft een getal; ijken maakt er graden van | hypothese |
| Modelleren is tijdverlies | "Mogen we al beginnen?" | Noem mijlpaal 1 op slide 6 | Zonder mijlpaal 1 begint M2.5 niet | hypothese |
| Eén leerling doet het werk | Eén partner typt alles | Wijs typer en meelezer vooraf aan | Wissel per stap; de regelvraag in M2.5 gaat over wat de ander typte | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md) (één per leerling, ze bewaren het drie lessen).
- De lijst met tweetallen bij de deur, wisbordjes en stiften, briefjes voor het exit-ticket, een pen om af te tekenen.
- Bestanden bij deze les: `sim_microbit.py` (gelijk aan dat van M1.1), `scenarios.py` (de werelden en de toets) en `opstelling_test.py` (de ijktest). Zet ze op een gedeelde plek. Python 3.11 of nieuwer en een editor zoals Thonny, één computer per tweetal.
- Met hardware (hoeft niet): één micro:bit per tweetal, een potentiometer of temperatuursensor op pin0 en een LED met voorschakelweerstand op pin1. Schakel een verwarming, pomp of motor nooit rechtstreeks met een pin, maar met een transistor of relaismodule met eigen voeding. Een pin levert hoogstens 5 mA (bron: micro:bit developer documentation, Edge connector and pinout, https://tech.microbit.org/hardware/edgeconnector/, geraadpleegd 2026-12-07).
- Gebruikte micro:bit-functies: `pin0.read_analog()` (0 tot 1023), `pin1.write_digital()`, `sleep(ms)` en `running_time()` (bron: BBC micro:bit MicroPython docs, https://microbit-micropython.readthedocs.io/en/v2-docs/microbit.html, geraadpleegd 2026-12-07).
- Slide 3 en 8 zijn klikgestuurd. Bedien ze in het venster dat de klas ziet. De getallen op slide 3 (21 en 115 keer schakelen) komen uit de nagebootste kamer van `scenarios.py`.
