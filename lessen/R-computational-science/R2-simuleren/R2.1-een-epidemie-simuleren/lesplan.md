# Lesplan R2.1: Een epidemie simuleren

| | |
| --- | --- |
| **Code** | R2.1 |
| **Domein** | R Computational science, subdomein R2 Simuleren |
| **Eindtermen** | R2 (modellen en simulaties bouwen en gebruiken om verschijnselen in een andere wetenschap te onderzoeken), R1 (aspecten van een andere wetenschap modelleren in computationele termen: toestanden en regels), D1 (programmacomponenten ontwikkelen: functie, lus, lijst) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | R1.4 Toeval in een model |
| **Volgende les** | R2.2 Eenvoudige regels, ingewikkeld gedrag |
| **Voorkennis** | een kans in code, `random.random() < kans`, een model vaak herhalen en het gemiddelde nemen, `random.seed` (R1.4); lijsten, `.copy()`, `for` met `range`, functies met `return` (D1.8, D1.10, D1.11, D1.13, D1.14); model, aanname en instelling (R1.1), toestand en modelregel (R1.2), een lus die de toestand elke ronde bijwerkt (R1.3) |

**Hand-over.** Uit R1.1: model, aanname, simulatie en instelling (het woord *parameter* vermijd ik, zoals R1.1). Uit R1.2: toestand en modelregel; hier heeft elke persoon één toestand (V, B of H) en de modelregels zijn de overgangen. Uit R1.3: een lus die de toestand elke ronde bijwerkt; hier is de tijdstap één dag en staat hij vast, de toestand is een lijst met honderd mensen. Uit R1.4: `random.random() < kans`, vaak herhalen met het gemiddelde, `random.seed`; wat daar een *rit* heette (één keer het model draaien), heet hier een **run**. Een run "komt op gang" als minstens 10 mensen ziek zijn geweest; dat woord gebruikt R2.4. De instellingen `AANTAL`, `CONTACTEN`, `KANS`, `HERSTEL` en `DAGEN` staan bovenaan het programma. Dat mensen elkaar willekeurig ontmoeten en dat de getallen verzonnen zijn, zijn aannames van het model. Nieuw in deze les zijn: `random.randrange`, `lijst.count`, `["V"] * 100` en het kopiëren van de toestand om alles tegelijk te laten veranderen. Ze komen alleen als gegeven code voor en worden kort uitgelegd; leerlingen schrijven ze niet zelf. `epidemie.py` wordt in R2.4 hergebruikt en blijft daarom ongewijzigd.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. de drie toestanden van het model (vatbaar, besmet, hersteld) en de overgangen ertussen **beschrijven** (begrijpen). Je laat het zien door de toestanden te noemen en te zeggen wat er gebeurt als een hersteld persoon een besmette ontmoet;
2. één dag van het model met de hand **uitvoeren** met gegeven getallen van `random.random()` (toepassen). Je laat het zien door de rij "nieuw" in te vullen en te zeggen waarom het model in een kopie schrijft;
3. uit meerdere runs **concluderen** hoeveel runs de epidemie niet op gang krijgen (analyseren). Je laat het zien door op te schrijven waarom één run niet genoeg is.

Waarom dit ertoe doet: met een model kun je proeven doen die in het echt niet kunnen of mogen. Ziektes zijn het bekendste voorbeeld, maar hetzelfde patroon (toestanden, regels, toeval, veel runs) gebruiken onderzoekers voor geruchten, bosbranden en files.

De doelen komen op slide 9, na de ontdekking. Dat is een bewuste keuze: de klas ziet eerst zelf dat dezelfde regels soms een epidemie geven en soms niet. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2, 3 | Twee ophaalvragen uit R1.4 en een traceervraag uit D1.8, wisbordjes en een mondelinge vraag | Schrijft een letter, steekt op |
| 0:04 | Overzicht van de unit | 4 | Zegt wat R2 oplevert en hoe de lessen samenhangen | Luistert |
| 0:05 | Ontdekken: de regels | 5 | Leest de vier regels voor | Luistert |
| 0:06 | Ontdekken: voorspellen | 6 | Wisbordvraag over de vorm van de curve | Voorspelt |
| 0:08 | Ontdekken: de runs | 7, 8 | Klikt door run 1 tot en met 20 | Kijkt, zegt wat opvalt |
| 0:13 | Leerdoelen | 9 | Benoemt de drie doelen en het waarom | Luistert |
| 0:14 | Uitleg stap 1 | 10, 11 | De drie toestanden en de pijlen, wisbordvraag | Antwoordt (controle 1) |
| 0:18 | Voordoen | 12 | Denkt hardop bij één dag van acht mensen | Kijkt, zegt vanaf klik 4 mee |
| 0:26 | Uitleg stap 2 | 13, 14 | De dag als code, wisbordvraag | Wijst regels aan, antwoordt (controle 2) |
| 0:30 | Uitleg stap 3 | 15 | De lus over de dagen | Kijkt, vergelijkt met de grafiek |
| 0:33 | Controle van begrip | 16, 17 | Twee wisbordvragen | Antwoordt (controle 3 en 4) |
| 0:37 | Zelfstandig werken | 18 | Loopt rond | Werkblad, eigen route |
| 0:46 | Afsluiting | 19, 20 | Exit-ticket, vooruitblik | Vult briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 12: 8 minuten, waarin de klas vanaf klik 4 meezegt en bij elke klik de drie vragen herhaalt.

Tijden: 4 + 1 + 1 + 2 + 5 + 1 + 4 + 8 + 4 + 3 + 4 + 9 + 4 = 50 minuten (voorkennis 4, overzicht 1, regels 1, voorspellen 2, de runs 5 inclusief de slide met de ontdekking in één zin, doelen 1, stap 1 en controle 1 4, voordoen 8, stap 2 en controle 2 4, stap 3 3, controle 3 en 4 4, zelfstandig 9, afsluiting 4).

Loopt de les uit: laat klik 2 en 3 van de runs weg (ga van één run naar twintig) en schrap controle 4; opdracht 2c, 3 en 4 zijn dan huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2 en 3, 4 minuten.** Twee wisbordvragen uit R1.4 en een mondelinge traceervraag uit D1.8, iedereen antwoordt tegelijk op mijn teken.

- Slide 2: `random.random() < 0.15` is waar. Hoe vaak bij 1000 keer? Goed: B (ongeveer 150). Wie A kiest, leest 0.15 als 15 keer. Wie C kiest, draait het teken om (850).
- Slide 3: een toevalsmodel is één keer gedraaid, wat doe je? Goed: C (vaak herhalen en alle uitkomsten bekijken). Wie D kiest, haalt de seed erbij: een seed maakt een run herhaalbaar, maar niet representatief.

- Mondeling, uit D1.8 (een eerdere unit), een traceervraag: `totaal = 0`, dan `for i in range(4): totaal = totaal + i`. "Welke waarde heeft `totaal` aan het eind?" Zes. Ik wacht minstens drie seconden en kies een leerling met een naamstokje. Wie 4 of 10 zegt, vergeet dat `range(4)` bij 0 begint en bij 3 stopt. Dat heb ik straks nodig bij `for i in range(AANTAL)`: de mensen 0 tot en met 99.
- Wie bij de traceervraag fout zit, loopt de code op slide 13 nog niet goed na. Ik loop dan eerst `range(3)` op het bord met de klas door.

Brug: "Vorige les was het een stoplicht. Vandaag een model waar het ertoe doet: een ziekte."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 5 tot 8 | Dezelfde regels geven soms geen epidemie (zelf ontdekt) | Nog geen toestanden of code |
| 1 | 10 | Toestanden en pijlen: vatbaar, besmet, hersteld | Vaccineren, een vierde toestand, de dood |
| 2 | 13 | De dag in code: lees uit gisteren, schrijf in een kopie | Hoe `randrange` werkt, buiten "een nummer van 0 tot 99" |
| 3 | 15 | De dag herhalen en per dag opschrijven hoeveel er besmet zijn | Gemiddelde en grafiek tekenen (R2.3, R2.4) |

**Overzicht (slide 4, 1 minuut).** Voorstructurering voordat de ontdekking begint: wat R2 oplevert en hoe de lessen samenhangen. Vier punten. Ik zeg: "Vandaag een epidemie met toeval. Daarna regels die samen een patroon maken, dan de vraag of een model klopt en hoe je er proeven mee doet. Aan het eind bouw je zelf een model."

**Ontdekken (slide 5 tot en met 8, 8 minuten).**

1. Ik lees de vier regels voor. Het zijn verzonnen getallen, geen echte ziekte.
2. Voorspellen: iedereen schrijft een letter (slide 6). Ik laat het antwoord pas zien na de simulatie.
3. `EpidemieCurves`, vier klikken. Klik 1: één run met de drie toestanden. Klik 2 en 3: de besmette per dag van drie en acht runs. Klik 4: twintig runs, waarvan vier niet op gang kwamen (geel).
4. De vraag bij klik 3: "Wat is er bij de vijfde run gebeurd?" Een leerling zegt de ontdekking in eigen woorden. Pas daarna slide 8.
5. De klas let bij klik 1 op de vorm van de lijn (stijgen, pieken, dalen) en bij klik 3 en 4 op de lijnen die bijna vlak blijven. De leerling die verklaart waarom de lijn bij de vijfde run vlak blijft, zegt het in eigen woorden: de eerste besmette herstelde voordat hij iemand besmette.

**Verbinding:** op slide 13 wijst de klas bij elke gemarkeerde regel code de klik van slide 12 aan waar hetzelfde gebeurde (van weergave naar weergave: de rijen met mensen en de code), en op slide 8 zeg ik dat dit het idee uit R1.4 is: één run zegt weinig.

De getallen in de component komen uit het programma van deze les met `random.seed(5)` en twintig runs achter elkaar; de eerste run heeft een piek van 33 mensen op dag 17 en 95 mensen ziek geweest.

## Voordoen (hardop denken)

**Slide 12, 8 minuten.** Acht mensen, twee ontmoetingen per besmette, `KANS = 0.5` en `HERSTEL = 0.2`. Het zijn dezelfde regels als in het echte model, alleen de getallen zijn kleiner. Ik zeg elke stap dezelfde drie vragen: "Met wie praat hij?", "Is die persoon gezond? Dan gooi ik.", "Is de worp kleiner dan de kans?" De getallen komen uit `random.seed(59)`.

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Gisteren: 2 en 5 zijn besmet, 7 is hersteld. De onderste rij is een kopie. Ik lees steeds uit de bovenste rij en schrijf in de onderste." |
| 1 | "Besmette 2 ontmoet 3. Is 3 gezond? Ja. Dan gooi ik: 0,08. Kleiner dan 0,5? Ja. 3 wordt besmet, in de onderste rij." |
| 2 | "2 ontmoet 7. Is 7 gezond? Nee, 7 is hersteld. Dan gooi ik niet en er gebeurt niets." |
| 3 | "Nu mag 2 herstellen. Ik gooi: 0,02. Kleiner dan 0,2? Ja. 2 is hersteld." |
| 4 | "Nu 5. Die ontmoet 4. Gezond, dus ik gooi: 0,71. Niet kleiner dan 0,5, dus niets." (de klas zegt de drie vragen mee) |
| 5 | "5 ontmoet 0. Gezond, ik gooi 0,93. Niets." |
| 6 | "5 gooit voor herstel: 0,48. Niet kleiner dan 0,2. 5 blijft besmet." |
| 7 | "De onderste rij is morgen. 3 is nieuw besmet, 2 is hersteld. Let op: 3 was gisteren nog gezond. Hij besmet vandaag niemand: ik las uit de bovenste rij." |

**Slide 13, 3 minuten.** Ik loop de code regel voor regel na en zeg de waarden hardop: bij `ander = random.randrange(AANTAL)` zeg ik welk nummer eruit komt, bij `random.random() < KANS` zeg ik de worp en de kans. Haakt een leerling af, dan ga ik terug naar de rijen op slide 12 en wijs ik de klik aan die bij deze regel hoort. Elke klik markeert regels. Ik vraag steeds: "Welke klik van de vorige slide is dit?" Bij klik 3 zeg ik: "`random.randrange(AANTAL)` kiest een nummer van 0 tot en met 99, net als `randint(0, 99)`. Ontmoet iemand zichzelf, dan gebeurt er niets: hij is zelf besmet, en alleen een gezonde wordt besmet." En: "Het woord `and`: staat links iets onwaars, dan kijkt Python rechts niet meer. Daarom gooit hij bij een hersteld persoon geen worp, net als in het voorbeeld."

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk geldt: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Na een mondelinge vraag wacht ik minstens drie seconden en geef ik de beurt willekeurig met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort, voordat het zelfstandig werken begint. Ik doe: het voordoen op slide 12. Wij doen: controle 1 en 2 tijdens de uitleg. Jij doet: controle 3 en 4, en opdracht 1 van het werkblad.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 11 | Hersteld ontmoet besmette: wat gebeurt er? | D: niets, hij is immuun | 1 | Terug naar slide 10, elke pijl aanwijzen |
| 2 | 14 | Waarom werkt de code in een kopie? | C: een net besmette zou vandaag al besmetten | 2 | Slide 12, klik 7: de bovenste rij veranderde niet |
| 3 | 16 | `KANS` staat op 0. Wat zie je? | A: eerste herstelt, niemand erbij | 1 en 3 | De pijl van V naar B nog eens aanwijzen |
| 4 | 17 | 4 van 20 mislukt. Bij 100 runs ongeveer? | B: 20 tot 25 | 3 | Terug naar de 20 runs van slide 7 |

Wat de foute antwoorden betekenen:

- Moment 1, A: de leerling ziet geen pijl van H terug. Moment 1, C: hij denkt dat een hersteld persoon besmettelijk blijft; alleen B besmet anderen.
- Moment 2, A of D: de leerling zoekt het bij `random` of de seed. De kopie heeft er niets mee te maken: het gaat om alles tegelijk.
- Moment 3, B: de leerling leest `KANS` als 100%. Moment 3, D: de leerling vergeet de kans op herstel.
- Moment 4, A: de leerling denkt dat vier van twintig toeval is en bij 100 runs weer niets. Moment 4, C: vergelijkt met munt opgooien.

Doel 2 controleer ik verder met opdracht 1 en vraag 2 van het exit-ticket.

## Zelfstandig werken

**Slide 18, 9 minuten, waarvan 2 voor het opstarten van de computer.** Begin pas als controle 3 en 4 goed gingen. Gingen ze niet goed, doe dan eerst opdracht 1 klassikaal en kort het zelfstandig werken in. Het bestand `epidemie.py` (in deze map) staat klaar op de leeromgeving of ligt uitgeprint voor wie het wil overtypen; overtypen kost te veel tijd om in de les te doen.

De instructie telt mee in de negen minuten en staat ook op de slide:

- Wat: opdracht 1 en 2 voor iedereen. Klaar? Havo opdracht 3, vwo opdracht 4.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond. Opdracht 1 is op papier, dus je kunt beginnen terwijl de computer opstart.
- Hoe lang: negen minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat huiswerk is, doe je thuis.
- Klaar: opdracht 3 (havo), opdracht 4 (vwo) of opdracht 5.

| Opdracht | Soort | Inhoud | Minuten | Havo | Vwo |
| --- | --- | --- | --- | --- | --- |
| 1 | vastzetting | Eén dag met de hand (papier) | 4 | in de les | in de les |
| 2 | vastzetting | `epidemie.py` draaien, tien seeds, mislukte runs tellen | 5 | in de les | in de les |
| 3 | verdieping | Minder contacten: vergelijken (computer) | 10 | huiswerk, of in de les als je klaar bent | overslaan |
| 4 | synthese | R₀ uitrekenen en vergelijken met de runs | 12 | extra | huiswerk, of in de les als je klaar bent |
| 5 | verdieping | `HERSTEL` op 0.1: langer ziek | 15 | extra | extra |

Huiswerk: havo ongeveer 10 minuten (opdracht 3), vwo ongeveer 12 minuten (opdracht 4). Opdracht 1 is op papier en kan meteen, ook terwijl de computers opstarten.

Wie bij controle 3 of 4 onder de balk zat, werkt de eerste minuten met mij aan opdracht 1, de makkelijkste opdracht, en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 1 vraag ik "Hoe controleer je dat je de worp goed gebruikt hebt?", bij opdracht 2 en 3 "Wat is je volgende stap?".

## Afsluiting (exit-ticket)

**Slide 19, 4 minuten.** Vier regels op een briefje, naam erop, inleveren bij de deur:

1. Noem de drie toestanden. Goed: vatbaar, besmet, hersteld (doel 1).
2. Een besmette ontmoet een gezonde, de worp is 0,31 en `KANS` is 0,15. Wat gebeurt er? Goed: niets (doel 2).
3. Waarom is één run niet genoeg? Goed: toeval, soms komt de epidemie niet op gang; pas na veel runs zie je het patroon (doel 3).
4. Wat snap je nog niet?

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … %. Vraag 2: niets … %, besmet … %, anders … %. Vraag 3: toeval en veel runs … %, anders … %. Heeft minder dan 80% vraag 2 goed, dan laat ik aan het begin van de volgende les (R2.2, dat dezelfde kopie-gedachte gebruikt) één dag met de hand nog eens zien. Heeft minder dan 80% vraag 3 goed, dan begin ik met de twintig runs van slide 7 van deze les.

Slide 20 is de vooruitblik: in R2.2 gaat het over een model zonder toeval, waarin regels voor één cel samen een verrassend patroon maken.

## Differentiatie havo/vwo

- **Havo:** de dag lezen, met de hand uitvoeren en uit tien runs een conclusie trekken. Opdracht 3 laat zien wat minder contact doet.
- **Vwo:** opdracht 4. Het getal R₀ is een gemiddelde dat voorspelt wat er in veel runs gebeurt, maar niet wat er in één run gebeurt. Geen formele kansrekening.
- **Sneller klaar (beide):** opdracht 5.
- **Meer steun nodig:** opdracht 1 klassikaal, en in opdracht 2 alleen de kolom "ziek geweest" invullen.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Toestand | toestand | Wat een persoon op dit moment is: vatbaar, besmet of hersteld | Persoon 2 is besmet (B) | `KANS`, want dat is een instelling |
| Run | run | Eén keer het model draaien, van dag 0 tot de laatste dag | Seed 5 met honderd mensen en vijftig dagen | Eén dag in het model |
| Instelling | instelling | Een getal bovenaan het programma dat je kunt veranderen | `CONTACTEN = 4` | `toestand`, want die verandert tijdens de run |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Dezelfde regels geven altijd dezelfde uitkomst | Verbaast zich op slide 7 bij de vijfde run | Eerst laten voorspellen (slide 6), daarna pas de runs laten zien | Slide 7, klik 4: vier van twintig | Hypothese |
| Een hersteld persoon kan weer besmet worden | Controle 1, antwoord A | Bij het schema elke pijl aanwijzen en zeggen dat er geen pijl terug is | Het schema (slide 10): er is geen pijl terug | Hypothese |
| Mensen veranderen één voor één | Controle 2, antwoord A of D; opdracht 1c | Op slide 12 steeds zeggen dat ik uit de bovenste rij lees | Slide 12: de bovenste rij blijft staan | Hypothese |
| Het model voorspelt wat er in het echt gebeurt | Zegt "dus zoveel mensen worden ziek" | Bij de regels zeggen dat de getallen verzonnen zijn (slide 5) | Het zijn verzonnen getallen; R2.3 vergelijkt met metingen | Hypothese |
| Een gemiddelde zegt wat elke run doet | Opdracht 4c | Het woord "gemiddeld" bij R₀ steeds benoemen | Eén run is een rit, het gemiddelde is de klas (R1.4) | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- R2.1` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Het bestand [epidemie.py](epidemie.py): het model uit de les, met tien seeds; het dient doel 3 (uit veel runs concluderen). Deel het uit of zet het op de leeromgeving.
- Wisbordjes en stiften, briefjes voor het exit-ticket. Computers met Python 3.11 of nieuwer (bijvoorbeeld Thonny).
- Het SIR-model is het model van Kermack en McKendrick uit 1927 (bron: W. O. Kermack en A. G. McKendrick, "A Contribution to the Mathematical Theory of Epidemics", Proc. R. Soc. Lond. A 115 (772), 700-721, 1927, doi:10.1098/rspa.1927.0118, https://math.unm.edu/~sulsky/mathcamp/KermackMcKendrick1927.pdf, geraadpleegd 2026-12-08). De getallen in het model (4 ontmoetingen, 15% besmetting, 20% herstel) zijn verzonnen en horen bij geen echte ziekte. Geen echte ziekte, geen echte bevolking.
- R₀ in opdracht 4 volgt de RIVM-definitie van het basisreproductiegetal (bron: H. Heesterbeek, Infectieziekten-Bulletin 4(2), RIVM, 1993, https://rivm.nl/sites/default/files/2018-11/1993_02.pdf, geraadpleegd 2026-12-08). Ik heb er geen waarden van echte ziektes bij gezet; een leerling die ernaar vraagt, laat ik het zelf opzoeken.
- Herhaalbaarheid: `random.random()` geeft bij dezelfde seed dezelfde reeks in alle Python-versies (bron: Python-documentatie (3.15), module random, Notes on Reproducibility, https://docs.python.org/3/library/random.html, geraadpleegd 2026-12-08). `random.randrange` heeft die garantie niet. Op een andere Python-versie dan 3.11 kunnen de getallen in opdracht 2 en de component dus iets afwijken; de conclusie (ongeveer een kwart komt niet op gang) blijft gelden.
- De getallen in de component `EpidemieCurves` komen uit dit model met `random.seed(5)` en die in `DagSpoor` met `random.seed(59)`; de eerste is een rij van twintig runs op rij, niet twintig keer een nieuwe seed.
- Er staan geen foutmeldingen in deze les, dus er is geen verschil met oudere Python-versies te melden.
