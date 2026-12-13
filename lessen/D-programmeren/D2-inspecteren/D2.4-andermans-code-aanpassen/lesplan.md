# Lesplan D2.4: Andermans code aanpassen

| | |
| --- | --- |
| **Code** | D2.4 |
| **Domein** | D Programmeren, subdomein D2 Inspecteren en aanpassen |
| **Eindtermen** | D2 (structuur en werking van gegeven programmacomponenten uitleggen, en ze aanpassen na evaluatie) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Opus 5.5; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D2.3 Testen: testgevallen en randen |
| **Volgende les** | D2.5 Herschrijven: zelfde gedrag, betere code |
| **Voorkennis** | eerst kijken, dan sporen, dan benoemen (D2.1); de functiekaart (D1.19); `print` tegenover `return` (D1.11); een uitbreiding in vier stappen: kopie, eis en test, bouwen, alle tests (D1.24); testgevallen en `assert` (D2.3); verwacht en gekregen (D2.2); `if` zonder `else` (D1.5); een lijst van dictionaries doorlopen (D1.17) |

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een onbekend programma van 30 tot 50 regels **verkennen** (analyseren): uitvoeren en per functie de functiekaart invullen (erin, eruit, roept aan), zonder elke regel te sporen. Je laat het zien met de functiekaarten (controle 1, exit-ticket vraag 1).
2. bij een wens **aanwijzen** in welke functie en na welke regel de verandering komt, en uitleggen wat de regels ervoor en erna doen (toepassen). Je laat het zien bij controle 2 en 4 en exit-ticket vraag 2.
3. een kleine verandering **doorvoeren** met de tests als vangnet: eerst de bestaande tests, dan de nieuwe test uit de wens, één verandering en alle tests opnieuw (toepassen). Je laat het zien bij controle 3, opdracht 2 en exit-ticket vraag 3.

De doelen komen op slide 6, na de puzzel met de drie plekken: de klas merkt eerst zelf dat dezelfde regels op drie plekken drie uitkomsten geven.

Vaste woorden: de **wens** is wat het programma erbij moet kunnen; een wens is pas een eis als je hem kunt testen. **Verkennen** is uitvoeren en kijken tot je van elke functie de functiekaart hebt. De **plek** is de functie en de regel waar de verandering komt. Het **vangnet** zijn de tests die er al zijn. De vier stappen uit D1.24 (**kopie, eis en test, bouwen, alle tests**) blijven; nieuw zijn **verkennen** en **de plek zoeken** ervoor.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag: welke tests na een uitbreiding? | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Een wens en drie plekken; voert per plek de tests uit | Kiest een plek, voorspelt welke tests misgaan |
| 0:10 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:11 | Voordoen: verkennen | 7 | Voert het programma uit, vult de functiekaarten in | Vult de kaarten van `totaal` en `prijs` in |
| 0:15 | Controle 1 | 8 | Wisbordvraag over de kaart van `bon` | Schrijft een letter op |
| 0:17 | Voordoen: de plek zoeken | 9 | Zoekt hardop de plek voor de groepskorting | Zegt welke functie het is |
| 0:21 | Controle 2 | 10 | Wisbordvraag: welke functie verander je? | Schrijft een letter op |
| 0:23 | Voordoen: met vangnet | 11 | Tests, één verandering, alle tests | Voorspelt welke test nog niet klopt |
| 0:27 | Controle 3 | 12 | Wisbordvraag: een oude test klopt niet meer | Schrijft een letter op |
| 0:29 | Begeleide inoefening, controle 4 | 13 | Doet de eerste test voor, laat dan los | Opdracht 1 |
| 0:35 | Zelfstandig werken | 14 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:45 | Afsluiting | 15 en 16 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is 4 minuten (slide 7, 9 en 11); elk stuk eindigt met een wisbordvraag.

> **Loopt de les uit?** Klik op slide 4 plek A en B door zonder voorspelronde en vraag alleen bij plek C door. Is dat niet genoeg, kort het zelfstandig werken in tot 7 minuten; opdracht 3 (havo) en 4 (vwo) worden dan huiswerk. Sla controle 4 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Je hebt een uitbreiding gebouwd en hij werkt. Welke tests doe je nu? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (alle tests, ook de oude).
- A: vergeten dat een uitbreiding een oude test fout kan maken (D1.24).
- C: gelooft een programma dat bij één voorbeeld werkt.
- D: randgevallen zijn belangrijk, maar na een verandering doe je alles.

Vraag daarna: "Wie voerde die tests in het practicum uit? En sinds vorige les?" Jijzelf; nu de computer, met `assert`.

Schrijf op het bord een lijst `groep` met Sam (30) en Lot (8), en de lus `som = som + persoon["leeftijd"]`. Vraag: "Wat is `som` na de lus?" Goed is 38. Wie 30 of 8 zegt, ziet maar één persoon; loop de lus dan eerst samen na, want straks moet de klas `totaal` lezen.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Dezelfde regels doen op een andere plek iets anders | Een aanpak |
| 1 | 7 | Verkennen: uitvoeren, dan de functiekaarten; niet elke regel sporen | Programma's met meer bestanden |
| 2 | 9 | De plek zoeken: volg de aanroep naar de functie die het maakt, en spoor alleen die | Zoeken in de editor als trucje |
| 3 | 11 | Veranderen met een vangnet: tests eerst, één verandering, alle tests | Opknappen (D2.5); versiebeheer |

**Slides 3 tot 5, 7 minuten.** Zeg tot slide 5 niets over een aanpak.

1. Slide 3: `prijs` van zwembad De Plons. De wens: kinderen onder de 4 zijn gratis. Dertig seconden, één letter op het wisbordje: A, B of C. Turf. Veel leerlingen kiezen A.
2. Slide 4: vijf tests. Vraag vóór elke klik: "Welke tests gaan mis op deze plek?" De klas vult Ontdekken b in.
3. Klik 1, plek A: een kind van 3 betaalt 4 euro. Een leerling spoort hardop: `bedrag` wordt 0, de regel erna maakt er weer 4 van.
4. Klik 2, plek B: een kind van 3 met een pas betaalt −1 euro. Laat dat even hangen.
5. Klik 3, plek C: alle vijf goed. Een leerling legt uit waarom. Dan slide 5.

Wie C koos "omdat het onderaan hoort", vraag je: "Is onderaan altijd goed?" Bij opdracht 1 is onderaan fout.

**Verbinding:** de vier stappen uit D1.24 komen op slide 11 terug, met verkennen en de plek zoeken ervoor. Op slide 9 hoort bij elke functiekaart van slide 7 een plek in de code.

## Voordoen (hardop denken)

Het hele programma staat met regelnummers op het werkblad; op de slides staat steeds het stuk waar je over praat. Haakt een leerling af, ga dan terug naar de functiekaart en loop samen de eerste ronde van de lus na.

**Slide 7, 4 minuten: verkennen.**

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Dit programma heb ik niet geschreven. Ik verander niets voor ik weet wat elk deel doet." |
| 1 | "Eerst uitvoeren. Een bon met drie namen en een totaal. Bovenaan: Alle tests geslaagd." |
| 2 | "Waar begint het? Regel 29: de lijst familie. Dan de tests van Sam. Regel 46 roept bon aan." |
| vóór 3 | "Vul op je werkblad de kaart van totaal en prijs in. Eén minuut." |
| 3 | "bon: een lijst erin, niets eruit, hij print. Hij roept prijs en totaal aan." |
| 4 | "totaal: dezelfde lijst erin, één getal eruit. Hij roept prijs aan, voor elke persoon." |
| 5 | "prijs: een leeftijd en een pas erin, een bedrag eruit. Hij roept niemand aan." |
| na 5 | "Ik heb nog geen regel gespoord. Ik weet wát elk deel doet, nog niet hóé. Dat is genoeg." |

**Slide 9, 4 minuten: de plek zoeken.** De wens: een groep van 5 of meer krijgt 3 euro korting op het totaal. Vóór klik 1 en 2 zegt de klas welke functie het is.

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Ik begin niet bij regel 1, maar bij wat ik op het scherm zie veranderen." |
| 1 | "Op de bon staat Totaal: regel 27, in bon. Maar bon rekent niet, hij print wat totaal teruggeeft." |
| 2 | "Dus ik volg de aanroep. De functie totaal maakt het getal." |
| 3 | "Nu pas spoor ik, alleen deze vijf regels. som wordt 5, dan 9, dan 9. Klopt met de bon." |
| 4 | "De korting gaat over de hele groep, dus niet in de lus. Na de lus, vóór de return." |

Noem bij klik 1 de zoekfunctie van de editor (Ctrl+F): handig om `Totaal` te vinden, maar hij zegt niet of je op de goede plek bent.

**Slide 11, 4 minuten: veranderen met een vangnet.**

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Eerst de tests die er al zijn: allebei goed. Het werkte dus. En ik bewaar een kopie." |
| vóór 1 | "De wens zegt: vanaf 5 personen. Welke twee groepen test ik?" (4 en 5) |
| 1 | "Vier volwassenen: 24. Vijf: 30 min 3 is 27. De laatste klopt nog niet; de korting is er nog niet." |
| 2 | "Twee regels na de lus. Verder raak ik niets aan, ook de naam som niet." |
| 3 | "Alle tests opnieuw, ook de oude. Vier keer goed." |

Sluit af met: "Zes stappen: verkennen, de plek zoeken, en dan de vier uit het practicum."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Wat komt er uit `bon(groep)`? | C (niets, hij print) | 1 | Slide 7, klik 3: zoek samen een `return` in `bon` |
| 2 | 10 | Een pas geeft 2 euro korting. Welke functie verander je? | A (`prijs`) | 2 | Slide 9: volg samen de aanroep vanaf de bon |
| 2b | 10 | "Maak de bon mooier." Is dat een wens die je kunt bouwen, ja of nee? | Nee | 2 | Zeg: een wens is pas een eis als je hem kunt testen |
| 3 | 12 | De nieuwe test klopt, een oude niet meer. Wat doe je? | B (nalopen wat je verandering nog meer raakt) | 3 | Slide 4, klik 2: de nieuwe test klopte, en toch was het fout |
| 4 | 13 | Na welke regel komen de seniorenregels? En de test voor een senior met pas? | na regel 6 (of 4); `prijs(70, True) == 4` | 2, 3 | Samen `prijs(70, True)` sporen met de regels onderaan |

Wat een fout antwoord betekent:

- Moment 1, A of D: ziet tekst op het scherm als iets wat eruit komt (`print` tegenover `return`). B: heeft de kaart niet ingevuld.
- Moment 2, C: zoekt waar het resultaat te zien is, niet waar het gemaakt wordt. B: denkt dat alles met geld in `totaal` zit. D: verwart wie een pas heeft met wat een pas waard is.
- Moment 2b, ja: de leerling denkt dat elke wens meteen bouwbaar is, ook als je er geen test voor kunt schrijven.
- Moment 3, A of D: ziet de oude test als het probleem. C: vindt de nieuwe test genoeg.
- Moment 4, "na regel 8" of "na regel 10": doet de vorige verandering na. Verwacht 5 bij de senior met pas: de tweede zin van de wens niet gebruikt.

**Slide 13, 6 minuten: werkblad opdracht 1.** De wens: wie 65 of ouder is, betaalt 5 euro; een pas geeft ook dan 1 euro korting.

1. 1a roept de klas (`prijs`). Rij 1 van 1b vul je op het bord in: `prijs(70, False)`, verwacht 5.
2. De andere drie tests in tweetallen: het paar 64 en 65, en de senior met pas.
3. 1c en 1d alleen.
4. Moment 4 op het wisbordje.
5. De demo. Klik 1: de regels onderaan; de senior met pas betaalt 5. Klik 2: na regel 6, alles goed. Vraag: "Vorige keer was onderaan goed. Nu niet. Waarom?"

## Zelfstandig werken

**Slide 14, 10 minuten.** Begin pas als moment 4 goed ging; bouw anders opdracht 2 klassikaal op je scherm. De eerste twee minuten werkt iedereen alleen. Wie bij moment 4 fout zat, maakt opdracht 2 met jou, eerst zonder computer.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 2 | De seniorenprijs bouwen: kopie, tests, twee regels, alle tests | in de les | in de les |
| 3 | `senior` op de bon | 3a en 3b in de les, de rest huiswerk | huiswerk |
| 4 | Een nieuwe functie `tel_kinderen` met tests | extra | 4a en 4b in de les, de rest huiswerk |
| 5 | De kindergrens naar 13: alle plekken, en een test die terecht verandert | extra | huiswerk |
| 6 | Maandagkorting: een parameter erbij | extra | extra |

Huiswerk: havo ongeveer 10 minuten, vwo ongeveer 30 minuten, met een computer. Wie thuis geen Python heeft, schrijft de regels op papier en spoort de tests.

Loop eerst langs wie bij moment 4 "na regel 10" schreef. Vraag: "Heb je de tests uitgevoerd voordat je iets veranderde?", "Welke functie maakt dit getal?" en "Wat doen de regels vóór en na jouw plek met `bedrag`?"

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** De functie `bezorgkosten(afstand, spoed)`, zeven regels. De wens: binnen 1 kilometer is bezorgen gratis; spoed kost ook dan 2 euro. Drie vragen op een briefje met naam, inleveren bij de deur.

1. Wat gaat erin, wat komt eruit? (doel 1: een afstand en of het spoed is; de kosten)
2. Na welke regel zet je de nieuwe regels, en waarom? (doel 2: na regel 4 of 2, vóór de spoed)
3. Schrijf één test als assert. Welke tests voer je daarna uit? (doel 3: bijvoorbeeld `assert bezorgkosten(0.5, True) == 2`; alle tests)

Wie "na regel 6" schrijft, doet de zwembadles na. Heeft minder dan 80% vraag 2 goed, begin D2.5 dan met één korte functie waarbij iedereen op het wisbordje zet na welke regel de nieuwe regels komen.

**Slide 16, 1 minuut.** "Het programma van Sam werkt, maar mooier is het niet geworden: de 12 en de 65 staan er twee keer in. In D2.5 knap je het op zonder dat het iets anders gaat doen."

## Differentiatie havo/vwo

- **Havo:** een wens bouwen in één functie, op een plek die samen gezocht is (opdracht 2), en daarna een wens in een functie die print: de test is de bon die je vooraf opschrijft (opdracht 3).
- **Vwo:** bouwt daarna een nieuwe functie met eigen tests (opdracht 4), en zoekt thuis alle plekken waar één getal terugkomt (opdracht 5).
- **Sneller klaar:** opdracht 6, een parameter die door het hele programma doorwerkt.
- **Meer steun nodig:** opdracht 2 zonder computer (de functie overschrijven en `prijs(70, True)` sporen), daarna alleen 3a en 3b.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Wat een functie doet | functiekaart | Wat erin gaat, wat eruit komt en wat hij aanroept | `totaal`: een lijst erin, een getal eruit, roept `prijs` aan | Een functie regel voor regel nagelopen |
| Waar de verandering komt | plek | De functie en de regel voor de nieuwe regels | `totaal`, na de lus en vóór de `return` | Waar je het resultaat ziet |
| Wat het programma erbij moet kunnen | wens | Iets nieuws dat pas een eis is als je het kunt testen | Kinderen onder de 4 zijn gratis | "Maak het mooier" |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Eerst elke regel begrijpen | Spoort vanaf regel 1 en komt niet aan de wens toe | "Ik heb nog geen regel gespoord" (slide 7) | De functiekaarten zijn genoeg | hypothese |
| De plek is waar ik het resultaat zie | Moment 2, C | De klas laten zeggen welke functie (slide 9) | Slide 9, klik 1 en 2: volg de aanroep | hypothese |
| Nieuwe regels horen onderaan | A op slide 3; "na regel 10" bij moment 4 | De puzzel laten stemmen (slide 3) | "Wat doen de regels erna met `bedrag`?" | hypothese |
| Mijn nieuwe test klopt, dus het is af | Moment 3, C | Eerst de bestaande tests (slide 11) | Slide 4, plek B: de peuter met pas krijgt geld toe | hypothese |
| Een oude test die niet klopt, is verouderd | Moment 3, A of D | Een test verandert alleen met de eis | Opdracht 5: daar verandert de eis wel | hypothese |
| Nu ik er toch ben, verbeter ik de rest | Hernoemt variabelen van Sam | Laat op slide 11 de naam `som` staan | Eén ding tegelijk; opknappen is D2.5 | hypothese |
| Anders dan ik het zou doen, is fout | "Ik begin opnieuw" | De tests zeggen of het werkt (slide 7) | Smaak is geen fout | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- [`zwembad.py`](zwembad.py): zet het klaar waar de leerlingen bestanden ophalen. Laat de leerlingen bij binnenkomst de computer starten en `zwembad.py` openen; daarna gaat het scherm omlaag tot het zelfstandig werken.
- Wisbordjes en stiften, naamstokjes, briefjes voor het exit-ticket.
- Computers met Python 3. Zonder computers kan opdracht 2 op papier, en opdracht 3 tot en met 5 ook.
- Slide 4, 7, 9, 11 en 13 zijn animaties. Je kunt erin terugklikken of naar een slide springen: het beeld blijft hetzelfde.
- De enige foutmelding is een `AssertionError` (opdracht 2e), van Python 3.11 en nieuwer (nagelopen met 3.13 op 6 december 2026). Op 3.10 en ouder ontbreekt de regel met dakjes.
