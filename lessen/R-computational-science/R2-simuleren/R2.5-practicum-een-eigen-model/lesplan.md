# Lesplan R2.5: Practicum: je eigen model bouwen

Drie programma's berekenen hoe hard een parachutist valt voordat zijn scherm opengaat. De uitkomsten: 294, 55 en 3 meter per seconde. Welke kan kloppen? De klas gebruikt gezond verstand, en precies dat moeten de leerlingen nu ook bij hun eigen werk doen. Ze kiezen een verschijnsel, schrijven hun model eerst op een kaart en bouwen het in kleine stappen, met een berekening op papier ernaast.

| | |
| --- | --- |
| **Code** | R2.5 |
| **Domein** | R Computational science, subdomein R2 Simuleren |
| **Eindtermen** | R1 (modelleren: toestand, modelregel, instellingen), R2 (een model bouwen, controleren en gebruiken om een verschijnsel te onderzoeken) |
| **Niveau** | havo en vwo, met een eigen route bij de eisen |
| **Duur** | 50 minuten (practicum, eerste van twee lessen van de eindopdracht) |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | R2.4 Experimenteren met een simulatie |
| **Volgende les** | R2.6 Eindopdracht: een vraag beantwoorden met je model |
| **Voorkennis** | model, aanname en instelling (R1.1); toestand en modelregel (R1.2); de tijdstap en een model in een lus (R1.3); een model met toeval en een seed (R1.4); een run en een model naast metingen leggen (R2.1, R2.3); een eerlijke proef en een conclusie in drie delen (R2.4); `for` met `range` (D1.8) |

**Wat deze les is.** Een practicum in twee delen: eerst de modelkaart en de handrekening op papier (opdracht 1 tot en met 3), dan het programma op de computer (opdracht 4). De klas ontdekt eerst dat je zonder controlefeit niet weet of een programma klopt. Het model afmaken (mijlpaal 2) is huiswerk; R2.6 begint met het aftekenen daarvan.

**Nieuwe woorden.** Alleen *controlefeit* en *modelkaart*. Vermijd het woord *parameter*: in D1.11 betekent dat iets anders. Alle modellen in het menu hebben één toestand; wie een eigen model met twee toestanden kiest, rekent zoals in R1.3 met de waarden van het begin van de stap.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een modelkaart **maken** met toestand, modelregel, instellingen, begin en duur, en een controlefeit (toepassen). Je ziet het aan de ingevulde kaart van opdracht 2.
2. een model in stappen **bouwen** en elke stap met een handrekening vergelijken (toepassen). Je ziet het aan de handrekening naast de uitvoer bij opdracht 4.
3. **noemen** wat er bij mijlpaal 2 af moet zijn (onthouden). Je ziet het in het exit-ticket.

De doelen komen op slide 5, nadat de klas heeft gemerkt dat je 55 m/s herkent zonder het programma te kennen.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag: welk woord is de toestand? | Schrijft een letter op |
| 0:03 | Ontdekken | 3 | Drie uitkomsten van een val van 30 seconden | Kiest welke kan kloppen en zegt hoe die dat wist |
| 0:06 | Ontdekken | 4 | De modelkaart, vijf klikken, controle 1 | Schrijft per regel op wat erop komt, schrijft op |
| 0:09 | Leerdoelen | 5 | Noemt de doelen | Luistert |
| 0:10 | Voordoen | 6 | Twee stappen met de hand, dan het programma | Rekent mee en vergelijkt |
| 0:15 | Controle van begrip | 7 | Konijnen na één jaar (controle 2) | Rekent, schrijft een letter op |
| 0:17 | Uitleg | 8 | De vier bouwstappen | Luistert, zegt wat er getest wordt |
| 0:19 | Planning | 9 | De route met vijf mijlpalen | Leest mee |
| 0:20 | Beoordeling | 10 | Zeven onderdelen en de punten | Stelt vragen |
| 0:21 | Menu | 11 | Zes modellen, A tot F | Kiest met de partner |
| 0:23 | Controle van begrip | 12 | Controlefeit bij de konijnen (controle 3) | Schrijft een letter op |
| 0:24 | Practicum deel 1 | 13 | Loopt rond, tekent mijlpaal 1 af | Opdracht 1 tot en met 3 op papier |
| 0:34 | Controle van begrip | 14 | Handrekening en programma verschillen (controle 4) | Schrijft een letter op |
| 0:35 | Practicum deel 2 | 15 | Loopt rond, begint bij wie twijfelde | Opdracht 4a en 4b op de computer |
| 0:46 | Afsluiting | 16 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 6: 5 minuten, en de klas rekent mee.

> **Loopt de les uit?** Sla slide 8 over en noem de vier bouwstappen bij het voordoen (2 minuten). Noem bij slide 10 alleen de punten (1 minuut). Sla de controles, het aftekenen van mijlpaal 1 en het exit-ticket nooit over; deel 2 wordt dan deels huiswerk.

## Voorkennis activeren

**Slide 2, 3 minuten.** "In `temp = temp - factor * (temp - kamer)`: welk woord is de toestand?" Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: C (`temp`), het getal dat elke ronde verandert.
- A (`factor`) of B (`kamer`): verwart toestand en instelling. Vraag: "Welk getal staat links van het is-teken en verandert elke ronde?"
- D (`stap`): noemt iets wat niet in de regel staat.

Daarna mondeling: "Wat print `for s in range(3): print(s)`?" Goed: 0, 1, 2. Wie 1, 2, 3 zegt, telt vanaf één; laat `range(3)` op het bord zien.

Bleek in het exit-ticket van R2.4 dat "in dit model" vaak ontbrak? Geef dan nu één voorbeeldzin: "In dit model is na 10 dagen ...". Zeg tot slot: "Vandaag bouw je zo'n model zelf, voor een verschijnsel dat je kiest."

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 en 4 | Een controlefeit: iets wat je weet zonder het model | Foutenanalyse |
| 1 | 4 | Een modelkaart: toestand, modelregel, instellingen, begin en duur, controlefeit | Differentiaalvergelijkingen |
| 2 | 6 | Eerst met de hand rekenen, dan het programma | Foutmeldingen |
| 3 | 8 | Bouwen in vier stappen, met een controle na elke stap | Grafieken met een bibliotheek |

**Slide 3, 3 minuten.** Drie programma's geven na 30 seconden vallen 294, 55 en 3 m/s. Goed: B, 55 m/s (ongeveer 200 km/u). Vraag: "Hoe wist je dat? Het programma wist het niet." Dat is een controlefeit, zoals de metingen van R2.3, maar dan van voordat je bouwt. Vertel daarna dat 294 uit een programma zonder luchtweerstand komt (9,8 maal 30): een aanname die te veel weglaat. 3 komt uit een programma met een veel te grote luchtweerstand.

**Slide 4, 3 minuten.** De modelkaart van het programma dat 55 gaf. Voor elke klik schrijven de tweetallen op wat er volgens hen op die regel komt. Na klik 5 legt een leerling uit waarom het controlefeit erbij hoort; dat is de regel die de meesten vergeten. Vraag daarna op het wisbordje: "Een leerling draait haar eigen programma, ziet 42 en schrijft dat op als controlefeit op de modelkaart. Is dat een geldig controlefeit, ja of nee?" (controle 1).

**Slide 8, 2 minuten.** De vier bouwstappen zijn opdracht 4a tot en met 4d: één stap naast de handrekening, een lus van eerst drie stappen, alleen de uitvoer die je nodig hebt, en de uitvoer naast het controlefeit. Zeg bij elke klik wat je dan test. Vraag daarna op het wisbordje: "Een tweetal laat de lus meteen honderd stappen draaien en krijgt 3000 als uitkomst. Bij welke bouwstap had het de fout eerder gezien?" Goed: stap 1 of 2, bij één stap of bij drie stappen naast de handrekening.

## Voordoen (hardop denken)

**Slide 6, 5 minuten.** Het valschermmodel, drie stappen. Reken elke stap eerst hardop met de hand en vergelijk dan met het getal in het vakje. Bij klik 4 en 6 rekent de klas mee op het wisbordje. Help wie twijfelt met een vraag: "Wat weet je nu al?"

De zinnen per klik staan in de notities.

Sluit af met: "Twee stappen op papier, dan het programma. Verschillen ze, dan zoek ik eerst waarom." Haakt iemand af, doe dan één stap nog eens op het bord in drie delen: oude snelheid, luchtweerstand, nieuwe snelheid. De getallen: 9,8, 19,3 en 27,9.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft; doe anders eerst de actie uit de laatste kolom.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 4 | Een leerling schrijft de uitkomst 42 van haar eigen programma op als controlefeit. Geldig, ja of nee? | Nee | 1 | Zeg: een controlefeit weet je zonder het programma, zodat je de uitkomst kunt toetsen |
| 1b | 4 | De Python-code van de springer: is dat de modelkaart, ja of nee? | Nee | 1 | Zeg: de kaart schrijf je vóór het programma; op slide 4 staat geen code |
| 2 | 7 | Konijnen: aantal 20, groei 0,5, plaats 1000. Aantal na één jaar? | D: 29,8 | 2 | De regel in drie stukken op het bord: rem, toename, nieuw aantal |
| 3 | 12 | Welk controlefeit past bij het konijnenmodel? | A: het aantal stopt bij de plaats | 1 | Nog een voorbeeld: sparen, met de formule als controlefeit |
| 3b | 12 | Bij de konijnen: is "groei 0,5" de toestand, ja of nee? | Nee | 1 | Herhaal: de toestand is het getal dat elke stap verandert; groei is een instelling |
| 4 | 14 | Handrekening 29,8, programma 30,0. Wat doe je? | C: beide nalopen | 2 | Handrekening en programma van de konijnen naast elkaar op het bord |

Wat een fout antwoord betekent:

- Moment 1, ja: de leerling denkt dat een uitkomst van het eigen programma als controlefeit telt.
- Moment 1b, ja: de leerling ziet de kaart als het programma.
- Moment 2, A (30): laat de rem weg. B (10): geeft alleen de toename. C (20,2): rekent met 0,02 in plaats van 0,98.
- Moment 3, B of D: vergeet de rem. C: denkt dat de konijnen uitsterven.
- Moment 3b, ja: de leerling verwart toestand en instelling.
- Moment 4, A: laat een fout zitten die later groter wordt. B: gooit de controle weg. D: past het programma aan tot het klopt.

**Mijlpaal 1.** Teken mijlpaal 1 af tijdens deel 1 en deel 2. Niemand wacht op jou: wie klaar is, gaat door met 4a. Dertig leerlingen zijn vijftien tweetallen. Reken op een minuut per tweetal; samen heb je 21 minuten. Teken af als de toestand één getal is dat per stap verandert, de instellingen namen en getallen hebben, het controlefeit iets is wat je zonder het model weet, en de handrekening van twee stappen klopt. Ontbreekt er iets, geef dan één opmerking en kom terug.

## Zelfstandig werken

**Slide 13, 10 minuten: opdracht 1 tot en met 3, op papier.** Model kiezen 2 minuten, kaart 5 minuten, handrekening 3 minuten. De typer schrijft de kaart, de meelezer rekent mee; bij de handrekening wisselen ze. Vast? Eerst een hint achter op het werkblad, dan de partner, dan jij. Wie klaar is, steekt de hand op en gaat door met 4a.

**Slide 15, 11 minuten: opdracht 4a en 4b, op de computer.** Opstarten kost ongeveer 3 minuten. Typer en meelezer wisselen na 4b. Zie je een lus van honderd stappen zonder eerst één stap, zeg dan: "Laat de lus eerst drie keer draaien. Klopt dat met je handrekening?" Voor het einde stuurt de typer het bestand naar de partner. Zeg om 0:44: "Schrijf in je logboek wat af is en wat je thuis doet."

De volgorde is eerst voorspellen met de hand (opdracht 3), dan de code draaien en vergelijken (4a), dan het skelet aanvullen en de lus laten draaien (4b), dan de uitvoer aanpassen (4c) en naast het controlefeit leggen (4d). De eerste twee minuten van elk deel werkt het tweetal zonder hulp. Begin bij wie bij controle 2 of 3 fout zat; geef die het makkelijkste model, D (sparen). Vraag bij de handrekening "Hoe controleer je dat?" en bij het programma "Wat is je volgende stap?".

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 1 | Model kiezen | B, C of D aanbevolen | alle modellen |
| 2 | Modelkaart | één controlefeit | ook een aanname; twee controlefeiten of één met een getal |
| 3 | Twee stappen met de hand | in de les | in de les |
| 4 | Het programma | a en b in de les, c en d thuis | a en b in de les, c en d thuis |
| 5 | Staafjes en een tweede controlefeit | extra | extra |

Kiest een tweetal B of C, dan rekent het met de getallen van het werkblad, niet met die van de slides. Anders is de kaart overgeschreven.

**Huiswerk:** opdracht 4c en 4d, zodat mijlpaal 2 af is. Havo ongeveer 30 minuten, vwo ongeveer 35. Wie thuis geen computer heeft, schrijft de code op papier en rekent vijf stappen met de hand.

**Mijlpaal 2, aan het begin van R2.6.** Een buurtweetal tekent af, jij doet steekproeven. Eisen: het programma draait zonder fouten, de eerste twee stappen zijn gelijk aan de handrekening (bij model A, met toeval: in de buurt van 900 en 810), en in het logboek staat of de uitvoer klopt met het controlefeit.

## Afsluiting (exit-ticket)

**Slide 16, 4 minuten (0:46 tot 0:50).** Op een briefje met naam, ieder voor zich, inleveren bij de deur:

1. Wat is de toestand en wat is het controlefeit van jouw model? (doel 1; goed: één getal dat verandert, en een feit dat je zonder het model weet)
2. Wat is af bij mijlpaal 2? (doel 3; goed: het draait, de uitvoer is naast het controlefeit gelegd, het logboek is bijgewerkt)
3. Handrekening en programma verschillen. Wat doe je eerst? (doel 2; goed: beide nalopen, stap voor stap)

Na de les: leg de briefjes per tweetal naast elkaar. Vraag 1 goed … %, vraag 2 goed … %, vraag 3 goed … %. Noemen partners een andere toestand of een ander controlefeit, begin in R2.6 bij dat tweetal. Heeft minder dan 80% vraag 3 goed, laat dan aan het begin van R2.6 een handrekening en een programma naast elkaar zien.

Vooruitblik (laatste minuut): "Aan het begin van de volgende les laat je zien dat je model draait. Daarna beantwoord je er een vraag mee, met proeven zoals vorige week."

## Differentiatie havo/vwo

- **Havo:** model B, C of D, met één controlefeit en het skelet van het werkblad.
- **Vwo:** model A of E, of een eigen idee (F). Twee controlefeiten en een aanname op de kaart. Bij model C ook testen of een tijdstap van 0,1 seconde dezelfde eindsnelheid geeft (55,3 m/s).
- **Sneller klaar:** opdracht 5.
- **Meer steun nodig:** model D (sparen): de handrekening is eenvoudig en het controlefeit is een bekende formule.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Controlefeit | controlefeit | Iets wat je weet zonder het model, om de uitvoer mee te vergelijken | Een springer haalt ongeveer 55 m/s | "Het programma geeft 55" |
| Modelkaart | modelkaart | Wat je invult voordat je het programma schrijft | De kaart van de springer (slide 4) | Het programma zelf |
| Toestand | toestand | Het getal dat elke stap verandert | `temp` in de thee-regel | `factor` of `kamer`: dat zijn instellingen |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Het programma is goed als het draait en de uitkomst er redelijk uitziet (geen handrekening nodig) | Geen handrekening op papier | Slide 3: eerst zeggen wat kan kloppen | 294 draait ook zonder fout | [Bijlsma e.a. (2021)](https://doi.org/10.1109/ICSE-SEET52601.2021.00029), par. IV-B, stelling 5, met cijfers van Kolikant (2005) |
| Wat de uitkomst moet zijn, haal je uit het programma zelf, niet uit een controlefeit | Moment 1, ja; "Het programma geeft 55" in het exit-ticket | Slide 3: het feit kwam niet uit het programma | Een controlefeit weet je zonder het programma | [Bijlsma e.a. (2021)](https://doi.org/10.1109/ICSE-SEET52601.2021.00029), par. VII-A en VIII-A, punt 1 |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling (bewaren tot en met R2.6). Deel het pas uit bij slide 13: het verklapt wat een controlefeit is.
- Per leerling een wisbordje, een stift en een briefje; voor jou een pen om af te tekenen. Een computer per tweetal vanaf 0:35, met een Python-editor zoals Thonny. Alleen de standaardbibliotheek is nodig.
- Bepaal vóór de les de inleverdatum van het verslag, bijvoorbeeld vijf schooldagen na R2.6. Je noemt hem bij slide 9; bij slide 13 schrijven de leerlingen hem op het werkblad.
- Een springer zonder open scherm haalt ongeveer 55 m/s, zo'n 200 km/u (The Physics Factbook, "Speed of a Skydiver (Terminal Velocity)", https://hypertextbook.com/facts/1998/JianHuang.shtml, geraadpleegd 2026-12-08). De modelwaarden g = 9,8 en c = 0,0032 zijn gekozen, niet gemeten. Model E is een vereenvoudiging en geen medisch advies.
