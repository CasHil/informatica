# Lesplan O2.4: Twee ontwerpen vergelijken: is B echt beter?

Twee knoppen die precies gelijk zijn, en toch wint de ene met 8 tegen 6. Tweetallen spelen de test na met een dobbelsteen en zien hoe vaak toeval een winnaar maakt. Wanneer mag je dan wél zeggen dat een versie beter is? Je vwo-leerlingen laten Python duizend keer schudden, lezen af wat de kans op toeval is en kiezen een conclusie die niet te veel belooft.

| | |
| --- | --- |
| **Code** | O2.4 |
| **Domein** | O Usability, subdomein O2 Gebruikersonderzoek |
| **Eindtermen** | O2 (interfaces evalueren via gebruikersonderzoek: uit de metingen van een test een onderbouwde conclusie trekken) |
| **Niveau** | alleen vwo; havo slaat deze les over. In het zelfstandig werken is er een basisroute en een verdiepingsroute |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | O2.3 Van testresultaten naar verbeterpunten |
| **Volgende les** | O1.5 Mentale modellen: wat verwacht de gebruiker? (ander onderwerp; deze les wordt daar niet hervat) |
| **Voorkennis** | een meting (een getal dat een tweede waarnemer ook vindt) en "taak gelukt" als ja of nee per tester, geteld als "x van n" (O2.2); een controle bij de volgende test, de nieuwe versie tegenover de oude (O2.3); `for` met `range()` (D1.8); lijsten en `append` (D1.13); `import random` en `random.shuffle`, dat de lijst zelf verandert en niets teruggeeft (D1.21); de variabele `vaker = vaker + 1` als teller (D1.2, D1.14) |

De klas kent geen statistiek, wel percentages. "Taak gelukt" (ja of nee per tester) komt uit O2.2, de controle bij de volgende test uit O2.3. Drie dingen in de code geef je als regel, zonder uitleg: `[1] * 28` (een lijst met 28 enen), `sum(...)` (de getallen optellen) en `pot[:20]` en `pot[20:]` (de eerste 20 elementen en de rest). De leerlingen schrijven geen code; ze veranderen alleen de getallen bovenaan.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. **uitleggen** waarom een verschil tussen twee kleine testgroepen door toeval kan komen, ook als de versies gelijk zijn (begrijpen). Je laat het zien bij "A 4 van 10, B 7 van 10" met twee gelijke knoppen.
2. de toevalskans uit een schudtest in Python **aflezen** en zeggen wat die betekent (begrijpen). Je laat het zien door de uitvoer 0.032 in één zin uit te leggen.
3. een conclusie **kiezen** die past bij de toevalskans: "aangetoond" of "niet aangetoond", en niet "bewezen" of "gelijk" (toepassen). Je laat het zien met een conclusie en een volgende stap voor het team.

De doelen komen pas op slide 8: de klas ontdekt eerst met dobbelstenen dat gelijke knoppen toch een verschil geven.

Vaste woorden: **versie A en B**, **gelukt**, **B min A**, **toeval**, **schudtest**, **pot**, **toevalskans**, **aangetoond** en **niet aangetoond**. Zeg "p-waarde" één keer (slide 12); "significant" gebruik je niet.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 en 3 | Twee wisbordvragen (meting, `shuffle`) | Schrijft een letter op |
| 0:04 | Ontdekken | 4 tot 7 | Voorspellen, dobbelspel, duizend rondes | Voorspelt, gooit, noteert B min A |
| 0:14 | Leerdoelen | 8 | Noemt de drie doelen | Luistert |
| 0:15 | Uitleg: de schudtest | 9 en 10 | Bedient de pot; wisbordvraag | Voorspelt, kijkt |
| 0:20 | Voordoen | 11 en 12 | Code en uitvoer, hardop | Zegt wat de teller doet |
| 0:25 | Uitleg: aangetoond of niet | 13 en 14 | Twee zinnen; wisbordvraag | Herhaalt de zin |
| 0:28 | Uitleg: groepsgrootte | 15 en 16 | Vier groepsgroottes; wisbordvraag | Voorspelt de kans |
| 0:32 | Begeleide inoefening | 17 | Laat een conclusie schrijven | Schrijft één zin |
| 0:35 | Zelfstandig werken | 18 | Loopt rond, begint bij wie twijfelt | Werkblad op de computer |
| 0:45 | Afsluiting | 19 en 20 | Exit-ticket; het werkblad gaat mee naar huis | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 11 en 12: 5 minuten, en de klas zegt bij elke klik wat de teller doet.

> **Loopt de les uit?** Zeg het antwoord van slide 3 mondeling en kort het dobbelspel in tot 2 minuten. Het zelfstandig werken wordt dan 8 minuten en 2b is huiswerk. Moment 1, 2 en 3 en het exit-ticket sla je nooit over.

## Voorkennis activeren

**Slides 2 en 3, 4 minuten.** Twee wisbordvragen; iedereen houdt het bordje tegelijk omhoog.

- Slide 2 (O2.2): welke uitkomst is een meting? Goed: C (bestelde in 48 seconden). A, B en D zijn indrukken: "Kun je dit tellen of met een stopwatch meten?"
- Slide 3 (D1.21): wat doet `random.shuffle(pot)`? Goed: B. Wie A kiest, schrijft straks `pot = random.shuffle(pot)` en krijgt `None`. C verwart met `random.choice`, D met `len`.

Vraag daarna mondeling: "`vaker` is 0. Een lus doet drie keer `vaker = vaker + 1`. Wat is `vaker` nu?" (3). Twijfelt de klas, loop het dan samen na op het bord.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 4 tot 7 | Gelijke versies geven toch vaak een verschil | Het woord kans, formules |
| 1 | 9 | De schudtest: alles in één pot, schudden, in tweeën delen, tellen | Waarom dit mag, de p-waarde |
| 2 | 13 | 5% of minder is aangetoond; meer is niet aangetoond, en dat is niet gelijk | Waarom 5%, effectgrootte (opdracht 5) |
| 3 | 15 | Bij hetzelfde verschil maakt een grotere groep toeval minder waarschijnlijk | Hoeveel gebruikers je nodig hebt |

**Slides 4 tot 7, 10 minuten.**

1. Slide 4, 2 minuten: "A en B zijn precies hetzelfde, elk 10 gebruikers, bij 2 van de 3 lukt het. Hoe vaak verschilt het aantal geslaagden met 2 of meer?" Tel de handen per letter. Zeg niet welke letter goed is.
2. Slide 5, 4 minuten: werkblad opdracht 1. Per tweetal een dobbelsteen; 1 tot en met 4 is gelukt. Dezelfde dobbelsteen voor A en B, dus de knoppen zijn echt gelijk. Schrijf B min A per tweetal op het bord en turf: +2 of meer, −2 of minder, 0 of 1.
3. Slide 6, 3 minuten: klik 0 tot 2 laten drie rondes zien (+2, 0, −2): het verschil springt heen en weer. Klik 3 tot 5: tien, honderd, duizend rondes. In ongeveer 48% verschilt het met 2 of meer, de helft daarvan met B hoger. Vergelijk met het bord en met slide 4 (goed: C).
4. Slide 7, 1 minuut: "Een verschil kan toeval zijn."

Helpende vragen: "Wat had je geroepen als je alleen deze ronde had gezien?" en "Is 10 gebruikers veel?"

**Slide 9, 4 minuten.** Klik 0: "A 12 van 20, B 16 van 20. Is B beter? Wat wil je weten voordat je het gelooft?" Klik 1: alle 40 gebruikers in één pot, de wereld waarin A en B niet verschillen. Klik 2 tot 4: schudden en delen; de eerste ronde geeft al +4. "Drie rondes is te weinig. Dat laten we de computer duizend keer doen."

**Slide 13, 2 minuten.** Eén klik per zin. Zeg bij de tweede zin: "Een rechter die zegt 'niet bewezen' zegt niet 'onschuldig'."

**Slide 15, 3 minuten.** Overal 60% tegenover 80%. Laat vóór klik 2 en 3 opschrijven wat de kans bij 50 en bij 100 gebruikers wordt. Zeg tot slot: "Het verschil wordt niet groter. Je wordt alleen zekerder."

## Voordoen (hardop denken)

**Slide 11, 4 minuten.** Eén klik per regel. Noem de waarden hardop. Haakt iemand af, ga dan terug naar slide 9 en doe één schudronde met de klas.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "28 enen en 12 nullen. Een één is een gebruiker bij wie het lukte. `[1] * 28` is een lijst met 28 enen; dat neem je gewoon aan." |
| 2 | "`vaker` is mijn teller: hoe vaak geeft toeval minstens zo'n groot verschil als wij vonden?" |
| 3 | "Duizend keer: schud de pot. De lijst verandert zelf, dus geen `pot =` ervoor." |
| 4 | "De eerste 20 zijn versie A, de rest versie B. `sum` telt de enen." |
| 5 | "Is B min A minstens 4? Dat was ons echte verschil, 16 min 12. Dan telt deze ronde mee." |
| 6 | "Aan het eind deel ik door 1000. Dat is het deel van de rondes waarin toeval +4 of meer gaf." |

**Slide 12, 1 minuut.** Klik 0: tien rondes. "Is dit genoeg?" Klik 1: duizend rondes, 142 van de 1000. "Dit is de toevalskans: het deel van de schudrondes waarin toeval een even groot verschil geeft." Exact is het 15,0%; zelf draaien geeft ongeveer 0,12 tot 0,18.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 10 | Waarom doen we alle uitkomsten in één pot? | D (we doen alsof A en B niet verschillen) | 1 | Slide 9, klik 1 en 2 opnieuw |
| 2 | 14 | Toevalskans 15%. Welke conclusie klopt? | A (niet aangetoond) | 2 en 3 | Slide 13, klik 2 en de rechter |
| 3 | 16 | 50 per versie, kans 2,4%. Welke zin klopt? | C (toeval geeft dit in 2,4% van de rondes) | 2 en 3 | Slide 12: laat de zin herhalen |
| 4 | 17 | Schrijf de conclusie: 40 per versie, A 24, B 32, uitvoer 0.043 | Aangetoond, 4,3%, B hoger | 2 en 3 | Nog één op het bord: 20 per versie, 0.12 |

Wat een fout antwoord betekent:

- Moment 1, A: de groepen waren al even groot. B: ziet de pot als rekenhulp. C: er wordt niemand gekozen.
- Moment 2, B: "bewezen" kan niet bij 15%. C: niet aangetoond is niet gelijk. D: de test is gelukt, hij laat alleen niets zien.
- Moment 3, A: de bekendste fout. De toevalskans is niet de kans dat B beter is. B: "bewezen" is te sterk. D: aangetoond zegt niets over hoe belangrijk het is.
- Moment 4: kijk of er drie dingen in staan: aangetoond of niet, het getal, welke versie hoger scoort. Lees twee zinnen voor zonder naam.

**Slide 17, 3 minuten.** Iedereen schrijft zelf een zin op het wisbordje; daarna klik je het voorbeeld. Loopt iemand vast, help dan met een vraag ("Is 0.043 kleiner of groter dan 0,05, en welk woord hoort daarbij?").

## Zelfstandig werken

**Slide 18, 10 minuten.** Begin pas als moment 2 en 3 goed gingen. Ging moment 4 slecht, vul dan eerst 2a samen in. De leerlingen werken alleen, op een eigen computer; opstarten kost ongeveer 2 minuten. Wat niet af is, is huiswerk.

| Opdracht | Inhoud | Basis | Verdieping |
| --- | --- | --- | --- |
| 1 | Het dobbelspel | ontdekken | ontdekken |
| 2a, 2c | Schudtest bij 30 en 60 per versie | in de les | in de les |
| 2b, 2d | Schudtest bij 30 per versie, kleiner verschil; wat nu? | in de les | huiswerk |
| 3 | Een vals alarm | overslaan | 3a in de les, 3b en 3c thuis |
| 4 | Een advies in drie zinnen | huiswerk | overslaan |
| 5 | Aangetoond, maar de moeite waard? | overslaan | huiswerk |
| 6 | Hoe precies is de schudtest? (extra) | klaar? | klaar? |

Zonder computer thuis: maak 2b, 2d, 3 en 5 voor de les uit op school. Achteraan op het werkblad staan hints.

Een uitvoer binnen 0,03 van het antwoord is goed, als de conclusie hetzelfde is. Alle uitkomsten van opdracht 2 liggen ver van 5% (2%, 21% en 9%). Vraag tijdens het rondlopen: "Past je conclusie bij de toevalskans?"

## Afsluiting (exit-ticket)

**Slide 19, 5 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur. De leerlingen nemen het werkblad mee voor het huiswerk; haal het de volgende les op.

1. Twee gelijke knoppen: A 4 van 10, B 7 van 10. Kan dat? Leg uit. (doel 1; ja, toeval: een verschil van 3 of meer komt in ongeveer 1 op 4 rondes voor)
2. De schudtest drukt 0.032 af. Wat betekent dat? (doel 2; in 3,2% van de schudrondes gaf toeval minstens zo'n verschil, dus aangetoond)
3. 15 per versie, toevalskans 0,18. Wat concludeer je, en wat doe je dan? (doel 3; niet aangetoond, test met meer gebruikers)

Na de les: noteer per vraag hoeveel procent goed is. Schrijft een kwart of meer bij vraag 3 "gelijk", herhaal dan aan het begin van de volgende les in één minuut de rechter van slide 13.

**Slide 20.** Vooruitblik: "Wat als een verschil klein is, maar wel aangetoond?" Dat is opdracht 5.

## Differentiatie havo/vwo

Deze les is alleen voor vwo; havo gaat verder met O3.1. Een havoleerling die de les wil volgen, doet de basisroute.

- **Basisroute:** opdracht 2a tot en met 2d en thuis het advies van opdracht 4.
- **Verdiepingsroute:** 2a en 2c, dan het valse alarm (opdracht 3), thuis 2b en opdracht 5.
- **Sneller klaar:** opdracht 6.
- **Meer steun nodig:** vul 2a samen in. Het kader bij opdracht 2 zegt wat aangetoond is.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Hoe vaak toeval zo'n verschil geeft | toevalskans | Het deel van de schudrondes met een even groot verschil | 0,15 bij A 12 en B 16 van 20 | De kans dat B beter is |
| De test met pot en schudden | schudtest | Alles in één pot, schudden, delen, tellen | `schudtest.py` | Twee groepen vergelijken zonder schudden |
| Toeval is een slechte verklaring | aangetoond | De toevalskans is 5% of lager | 0,032 | 0,18 (niet aangetoond, en niet "gelijk") |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Wat je in de test ziet, is hoe de versies echt verschillen | Exit-ticket 1: "B is beter" | Eerst het dobbelspel | Slide 6: gelijke knoppen geven vaak een verschil | [Castro Sotos e.a. (2007)](https://doi.org/10.1016/j.edurev.2007.04.001), §3.1.1, pp. 101–102 (wet van de kleine aantallen) |
| Niet aangetoond betekent gelijk | Moment 2, C; exit-ticket 3 | Slide 13: de rechter | "Niet bewezen is niet onschuldig" | [Greenland e.a. (2016)](https://doi.org/10.1007/s10654-016-0149-3), "Common misinterpretations of single P values" |
| De toevalskans is de kans dat B beter is | Moment 3, A; "B is 3,2% beter" | Zeg steeds dezelfde zin: "het deel van de schudrondes …" | "Als A en B gelijk zijn, hoe vaak …?" | [Greenland e.a. (2016)](https://doi.org/10.1007/s10654-016-0149-3), "Common misinterpretations of single P values" |
| Aangetoond is bewezen | Moment 2, B; "B is bewezen beter" | Zeg "bij deze groep gebruikers" | Ook als er niets verschilt, zegt de test soms toch "aangetoond" (hooguit ongeveer 1 op de 20 keer) | [Castro Sotos e.a. (2007)](https://doi.org/10.1016/j.edurev.2007.04.001), §3.2.5, p. 106 |
| Aangetoond betekent belangrijk | Opdracht 5c: "aangetoond, dus bouwen" | Moment 3, D | Een klein verschil kan aangetoond en toch de moeite niet waard zijn | [Greenland e.a. (2016)](https://doi.org/10.1007/s10654-016-0149-3), "Common misinterpretations of single P values" |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Print opdracht 1 los en deel die uit bij slide 5. De rest, met het kader over toeval, deel je uit bij slide 18.
- Per tweetal een dobbelsteen, wisbordjes en stiften, briefjes voor het exit-ticket.
- Een computer met Python 3.11 of nieuwer per leerling. Zet `schudtest.py` en `valsalarm.py` klaar in de digitale leeromgeving; de code van allebei staat op het werkblad.
- Bedien slide 6, 9, 12 en 15 in het venster dat de klas ziet.
- Exacte waarden ter referentie: bij 10 gebruikers per versie en kans 2/3 verschilt het aantal geslaagden in 47,6% met 2 of meer, en is B in 23,8% minstens 2 hoger (binomiaal). Toevalskansen (hypergeometrisch): slide 15: 31,4%, 15,0%, 2,4% en 0,16%; werkblad: 2a 1,95%, 2b 20,6%, 2c 8,7%, opdracht 5 2,1%; vals alarm per test 2,7%.
- Bronnen (geraadpleegd 8 december 2026):
  - De schudtest is een permutatietoets; de toevalskans heet ook p-waarde. De grens van 0,05: R.A. Fisher (1925), *Statistical Methods for Research Workers*, en Cowles en Davis (1982), "On the Origins of the .05 Level of Statistical Significance", *American Psychologist* 37(5), 553–558, https://doi.org/10.1037/0003-066X.37.5.553.
  - Greenland e.a. (2016), "Statistical tests, P values, confidence intervals, and power: a guide to misinterpretations", *European Journal of Epidemiology* 31, 337–350, https://doi.org/10.1007/s10654-016-0149-3.
  - Tussentijds kijken bij A/B-testen vergroot de kans op een vals alarm: Johari e.a. (2017), "Peeking at A/B Tests", ACM KDD '17, https://doi.org/10.1145/3097983.3097992, en Kohavi, Tang en Xu (2020), *Trustworthy Online Controlled Experiments*, Cambridge University Press.
