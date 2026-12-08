# Lesplan R1.4: Toeval in een model

| | |
| --- | --- |
| **Code** | R1.4 |
| **Domein** | R Computational science, subdomein R1 Modelleren |
| **Eindtermen** | R1 (aspecten van een andere wetenschap modelleren in computationele termen: een model met toeval), R2 (modellen en simulaties bouwen en gebruiken: een simulatie herhalen), D1 (programmacomponenten ontwikkelen: `random`, een functie met een lus) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | R1.3 Stap voor stap in de tijd |
| **Volgende les** | R2.1 Een epidemie simuleren |
| **Voorkennis** | `random.randint` en `import random` (D1.9, D1.21), `for` met `range` en een totaal opbouwen (D1.8), functies met `return` (D1.10, D1.11), constanten bovenaan het programma (D1.20); model, aanname, simulatie en instelling (R1.1); toestand en modelregel (R1.2); een lus die een toestand stap voor stap bijwerkt, zoals de vallende bal (R1.3) |

**Aanname over R1.1 tot en met R1.3.** R1.3 eindigt met de vraag "wat als het toeval meespeelt": de bal valt elke keer hetzelfde, maar Sam bij de stoplichten niet. Dat is het begin van deze les. Woorden uit R1.1 tot en met R1.3 die ik gebruik: **model**, **aanname**, **simulatie**, **instelling** (R1.1), **toestand** en **modelregel** (R1.2), een lus die elke ronde de toestand bijwerkt (R1.3). Het woord *parameter* vermijd ik, net als daar. Hier is `wachten` de toestand, `if random.random() < KANS_ROOD: wachten = wachten + 1` de modelregel, en zijn `KANS_ROOD`, `LICHTEN` en `RITTEN` de instellingen. "Elk licht is rood met kans 1/3 en de lichten beïnvloeden elkaar niet" is een aanname. Er is hier geen tijdstap: de lus loopt over lichten, niet over tijd, zodat toeval de enige nieuwe stof is. Wat hier "model" heet, is de functie `rit()`; één run daarvan is een simulatie met toeval.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een gebeurtenis met een gegeven kans in Python **schrijven** met `random.random() < kans` (toepassen). Je laat het zien door de regel voor een gegeven kans op te schrijven (controle 2 en exit-ticket vraag 1);
2. **uitleggen** waarom je een model met toeval vaak herhaalt en het gemiddelde neemt (begrijpen). Je laat het zien door in een zin te zeggen waarom één uitkomst weinig zegt (exit-ticket vraag 2) en het gemiddelde van 1000 ritten te voorspellen (controle 3);
3. in eigen woorden **uitleggen** wat `random.seed` doet en wanneer je het gebruikt (begrijpen). Je laat het zien door te zeggen wat twee keer draaien met dezelfde seed geeft (controle 4) en waarom je een seed gebruikt (exit-ticket vraag 3).

Waarom dit ertoe doet: bijna alles wat wetenschappers nabouwen (weer, verkeer, een ziekte, een markt) bevat toeval. Een model dat dat negeert, zegt iets onwaars. Een model dat het wel heeft maar één keer draait, zegt bijna niets.

De doelen komen op slide 8, na de ontdekking. Dat is een bewuste keuze: de klas vindt eerst zelf dat één rit niets zegt en veel ritten wel, daarna krijgt het een naam. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2, 3 | Twee ophaalvragen, wisbordjes | Schrijft een letter, steekt op |
| 0:04 | Ontdekken: eigen rit | 4 | Zet de regel neer, laat voorspellen | Voorspelt, gooit vijf keer, telt rood |
| 0:08 | Ontdekken: de klas | 5 | Turft de uitkomsten op het bord | Steekt de eigen uitkomst op |
| 0:11 | Ontdekken: 1000 ritten | 6, 7 | Laat voorspellen, klikt door de ritten | Tekent een voorspelling, vergelijkt |
| 0:14 | Leerdoelen | 8 | Benoemt de drie doelen en het waarom | Luistert |
| 0:15 | Uitleg stap 1 | 9 | `random.random() < kans` | Kijkt, zegt de kans bij een regel |
| 0:17 | Voordoen | 10 | Denkt hardop bij vijf stoplichten | Zegt vanaf licht 3 mee |
| 0:24 | Controle van begrip | 11, 12 | Wisbordvraag en zelf een regel schrijven | Antwoordt (controle 1 en 2) |
| 0:27 | Uitleg stap 2 | 13, 14 | Herhalen en gemiddelde, wisbordvraag | Voorspelt het gemiddelde (controle 3) |
| 0:31 | Uitleg stap 3 | 15, 16 | `random.seed`, wisbordvraag | Voorspelt, antwoordt (controle 4) |
| 0:35 | Zelfstandig werken | 17 | Loopt rond | Werkblad, eigen route |
| 0:46 | Afsluiting | 18, 19 | Exit-ticket, vooruitblik | Vult briefje in |

Totale tijd: 4 + 4 + 3 + 3 + 1 + 2 + 7 + 3 + 4 + 4 + 11 + 4 = 50 minuten (voorkennis 4, eigen rit 4, klas 3, 1000 ritten 3, doelen 1, stap 1 2, voordoen 7, controle 1 en 2 3, stap 2 en controle 3 4, stap 3 en controle 4 4, zelfstandig 11, afsluiting 4).

Het langste stuk uitleg achter elkaar is het voordoen op slide 10: 7 minuten, waarin de klas vanaf licht 3 meezegt.

Loopt de les uit: sla de klastelling op het bord over (slide 5, ga direct naar de 1000 ritten) en haal opdracht 2c uit het zelfstandig werken; opdracht 3 en 4 zijn dan huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2 en 3, 4 minuten.** Twee wisbordvragen, iedereen antwoordt tegelijk op mijn teken.

- Slide 2: wat kan `random.randint(1, 6)` geven? Goed: B (1 tot en met 6). Wie A kiest, denkt aan `range(1, 6)`, dat bij 5 stopt: `randint` neemt beide grenzen mee. Wie D kiest, ziet de naam niet als toeval.
- Slide 3 (uit R1.3): wat gebeurt er in elke ronde van de lus van de vallende bal? Goed: C (de toestand verandert volgens de modelregel). Wie A kiest, verwart toestand en instelling: de zwaartekracht is een instelling en blijft gelijk. Wie B kiest, haalt de tijdstap erbij: die blijft in een run vast. Wie D kiest, denkt dat de lus steeds opnieuw begint; de toestand wordt doorgegeven.

- Mondeling, uit D1.8: "Wat is `totaal` na `totaal = 0` en dan `for i in range(3): totaal = totaal + i`?" Drie (0 + 0 + 1 + 2). Ik kies de leerling met een naamstokje en laat een tweede leerling het antwoord herhalen. Ik heb dat straks nodig bij slide 13, waar `totaal` uitkomsten van ritten optelt.

Brug: "De bal viel elke keer hetzelfde: dezelfde invoer, dezelfde uitkomst. Maar een fietser bij een stoplicht? Vandaag zit er een dobbelsteen in de modelregel."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 4, 5, 6 | Eén uitkomst is toeval, veel uitkomsten samen niet (zelf ontdekt) | Nog geen namen, geen code |
| 1 | 9 | Een kans wordt `random.random() < kans` | Hoe de computer dat getal maakt, andere functies uit `random` |
| 2 | 13 | Het model herhalen en het gemiddelde nemen | Spreiding, betrouwbaarheid, kansverdelingen |
| 3 | 15 | `random.seed` maakt toeval herhaalbaar | Hoe de formule achter `random` werkt |

**Verbinding:** op slide 13 koppel ik de totaaltelling van D1.8 aan het herhalen van `rit()`: dezelfde lus met `totaal`, nu met een rit als uitkomst. Dat verbindt deze les met D1.8.

**Ontdekken (slide 4 tot en met 7, 10 minuten).**

1. Sam fietst langs 5 stoplichten. Elke leerling voorspelt eerst het aantal minuten wachten en schrijft één getal op het wisbordje, zonder te tonen.
2. Iedereen rijdt één rit: vijf keer gooien, een 1 of een 2 is rood, tel de rode lichten. Wie geen dobbelsteen heeft, gebruikt de rij cijfers op het werkblad.
3. Alle uitkomsten op het bord: hoeveel keer 0, 1, 2, 3, 4, 5? Vragen: "Kun je zeggen hoe lang de volgende rit duurt?" (nee) en "Wat valt je op aan de klas als geheel?" (1 en 2 vaak, 5 bijna nooit).
4. Eerst voorspellen: de klas tekent op een wisbordje hoe 1000 ritten eruit zouden zien. Dan de component `RitenHistogram`: 1, 5, 30, 200 en 1000 ritten. De klas ziet de balken rustig worden en de gele driehoek (het gemiddelde) stilstaan rond 1,7.
5. Een leerling zegt de ontdekking in eigen woorden. Pas daarna slide 7 en de namen: simulatie met toeval, bij veel herhalingen een Monte-Carlosimulatie.

Bij slide 4 en 6 voorspelt de klas eerst. Ik zeg waarop ze let: wat er bij elke klik hetzelfde blijft, en welke balk het minst beweegt. Een leerling verklaart waarom de gele driehoek stilstaat.

Ik zeg tot slide 7 niets over gemiddelden, kansen of "wet van de grote aantallen". Vragen die helpen: "Wat blijft er bij elke klik hetzelfde?", "Welke balk beweegt het minst?".

## Voordoen (hardop denken)

**Slide 10, 7 minuten.** Eén klik per licht. Ik zeg elk licht dezelfde drie zinnen: "Welk getal komt er?", "Is dat kleiner dan een derde?", "Dus rood of groen?" De getallen komen uit `random.seed(1)`: 0,134  0,847  0,764  0,255  0,495.

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Sam fietst weg. Hij heeft nog niet gewacht: wachten is nul. Links de functie, rechts een balk van nul tot één. Het donkere stuk is rood: alles kleiner dan een derde." |
| 1 | "Licht 1. De computer trekt 0,134. Is dat kleiner dan een derde, 0,333? Ja. Dus rood, en wachten wordt 1." |
| 2 | "Licht 2. 0,847. Veel groter dan een derde, dus in het lichte stuk. Groen, ik fiets door." |
| 3 | "Licht 3. 0,764. Groen." (de klas zegt de drie zinnen mee) |
| 4 | "Licht 4. 0,255. Kleiner dan een derde. Rood, wachten wordt 2." |
| 5 | "Licht 5. 0,495. Groen." |
| 6 | "Alle lichten gehad. De functie geeft 2 terug: Sam heeft 2 minuten gewacht. Dit was één rit. De volgende rit trekt vijf nieuwe getallen en wordt anders." |

Ik loop de code regel voor regel na en zeg de waarden hardop: het getal dat de computer trekt, en wat `wachten` daarna is. Wie afhaakt, ziet eerst de balk van slide 9 terug: ik laat zien welk stuk rood is, en ga dan een klik terug.

Ik benoem expliciet: het donkere stuk is een derde van de balk, dus een derde van de lichten is rood. De kans zit in de lengte van het stuk.

**Slide 13, 3 minuten.** "Hoe kom ik van één rit aan een gemiddelde? Net als de totaaltelling van D1.8: ik tel de uitkomsten op en deel door het aantal. Alleen is elke uitkomst nu een rit." Bij de uitvoer: "Vijf lichten, een derde kans op rood. Vijf keer een derde is 1,67. De computer vindt ongeveer hetzelfde, zonder dat ik dat heb ingetypt."

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk geldt: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken. Ik doe: het voordoen op slide 10. Wij doen: controle 2, waar de klas samen een regel schrijft. Jij doet: controle 3 en 4, en het zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 11 | Welke regel geeft 25% kans? | D: `random.random() < 0.25` | 1 | Balk van slide 9 erbij, B uitleggen: welk stuk is dat? |
| 2 | 12 | Schrijf de regel voor 7 van de 10 keer | `random.random() < 0.7` | 1 | Opdracht 1c samen doen, daarna de balk tekenen |
| 3 | 14 | Het gemiddelde van 1000 ritten wordt ongeveer ...? | A: 1,7 | 2 | Terug naar slide 10: een derde van vijf lichten |
| 4 | 16 | `random.seed(5)` staat bovenaan, je draait twee keer. Wat klopt? | C: twee keer dezelfde uitkomsten | 3 | Terug naar slide 15: zelfde seed, zelfde getallen |

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A (`< 25`): de leerling zet de kans in procenten. `random.random()` geeft nooit meer dan 1, dus dit is altijd waar.
- Moment 1, antwoord B (`> 0.25`): het teken is omgedraaid. Dat is 75% kans.
- Moment 1, antwoord C (`== 0.25`): de leerling denkt dat de computer kans "gelijk aan" bedoelt. Een getal is bijna nooit precies 0,25.
- Moment 2, `> 0.7`: omgekeerd, 30%. `70`: zelfde fout als A.
- Moment 3, antwoord B (3,3): de leerling rekent met 10 lichten. Antwoord C (5): elk licht is rood. Antwoord D (precies 2): de leerling verwacht dat toeval een rond getal geeft.
- Moment 4, antwoord A: de leerling denkt dat toeval altijd verandert. Antwoord D: herhaalbaar is niet hetzelfde als voorspelbaar; zonder te draaien weet je de getallen nog steeds niet.

## Zelfstandig werken

**Slide 17, 11 minuten, waarvan 2 voor het opstarten van de computer.** Begin pas als controle 3 en 4 goed gingen. Anders doe ik eerst opdracht 1 klassikaal en kort ik de tijd in.

De instructie telt mee in de elf minuten en staat ook op de slide:

- Wat: opdracht 1 en 2 voor alle routes; havo opdracht 3, vwo opdracht 4 voor wie klaar is.
- Hoe: opdracht 1 alleen, opdracht 2 in een tweetal dat ik heb samengesteld, met een bestuurder die typt en hardop zegt wat hij doet en een navigator die meedenkt en op fouten let (ze wisselen na drie minuten). De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: elf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: havo opdracht 3, vwo opdracht 4, daarna opdracht 5.

| Opdracht | Soort | Inhoud | Minuten | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | vastzetting | Een rit nalopen op papier (met een randgeval) | 4 | in de les | in de les |
| 2 | vastzetting | Het programma typen en draaien, seeds proberen, een kans voorspellen | 6 | in de les | in de les |
| 3 | verdieping | Hoeveel ritten zijn genoeg? 10 tegen 1000 | 6 | huiswerk, of in de les als je klaar bent | overslaan |
| 4 | verdieping | Nul-minutenritten tellen en narekenen | 8 | extra | huiswerk, of in de les als je klaar bent |
| 5 | synthese | Een eigen model: de bus | 15 | extra | extra |

Wie bij controle 3 of 4 onder de balk bleef, werkt de eerste minuten met mij aan opdracht 1 en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 1 vraag ik "Hoe controleer je dat?" en bij 2 "Wat is je volgende stap?".

Huiswerk: havo ongeveer 8 tot 10 minuten (opdracht 3), vwo ongeveer 10 tot 12 minuten (opdracht 4). Opdracht 1 is op papier en kan meteen, ook terwijl de computers opstarten. Opdracht 2 heeft Python nodig (bijvoorbeeld Thonny).

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Vier regels op een briefje, naam erop, inleveren bij de deur:

1. Schrijf de regel voor 20% kans (doel 1). Goed: `random.random() < 0.2`.
2. Een model gaf bij één rit 4 minuten wachten. Is dat het gemiddelde? (doel 2). Goed: nee, één rit is toeval; herhaal en neem het gemiddelde.
3. Waarom zet je `random.seed` boven je programma? (doel 3). Goed: dezelfde getallen, dus een resultaat of fout herhalen.
4. Wat snap je nog niet?

Na de les noteer ik per antwoord het percentage. Vraag 1: `< 0.2` … %, `> 0.2` … %, anders … %. Vraag 2: nee … %, ja … %. Vraag 3: goed … %, fout … %. Is minder dan 80% goed bij vraag 2, dan begin ik R2.1 anders: dan neem ik de ophaalvraag over "één keer draaien is niet genoeg" (R2.1, slide 3) klassikaal en uitgebreider.

Slide 19 is de vooruitblik: in R2.1 verspreidt een ziekte zich met toevallige ontmoetingen. Dezelfde ingrediënten, in een groter model.

## Differentiatie havo/vwo

- **Havo:** het gemiddelde schatten door te herhalen en met 5 maal een derde te vergelijken. Opdracht 3 (10 tegen 1000 ritten) maakt zichtbaar waarom herhalen helpt.
- **Vwo:** opdracht 4. De simulatie levert een schatting van een kans, en die rekent de leerling met (2/3)⁵ na. Daarmee zien ze waarom je simuleert als rekenen te ingewikkeld wordt. Geen formele kansrekening: alleen vermenigvuldigen van onafhankelijke kansen.
- **Sneller klaar (beide):** opdracht 5, een eigen model (de bus).
- **Meer steun nodig:** opdracht 1 klassikaal, en bij opdracht 2 het programma uit het deck in handen (niet zelf bedenken).

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Kans | kans | Een getal tussen 0 en 1 dat zegt hoe vaak iets gebeurt | `random.random() < 0.25` is waar bij een kwart van de keren | Een uitkomst van één rit |
| Gemiddelde | gemiddelde | Alle uitkomsten opgeteld, gedeeld door het aantal ritten | 1,689 bij 1000 ritten | De uitkomst van één rit |
| Seed | seed | Een getal waarmee `random` altijd dezelfde reeks getallen geeft | `random.seed(3)` | Een getal dat de kans verandert |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een simulatie met toeval geeft één antwoord | Zegt na één run "het model zegt 4 minuten" (exit-ticket, vraag 2) | De klas eerst één rit laten rijden en de klas als geheel laten zien (slide 5) | Slide 6: de eerste rit staat ver van het gemiddelde | Hypothese |
| Toeval betekent: alles kan, niets is te zeggen | Zegt "dat weet je niet" bij het gemiddelde van 1000 ritten (controle 3) | Eerst laten voorspellen, dan de balken rustig laten worden (slide 6) | De balken rustig zien worden, controle 3 | Hypothese |
| De kans in procenten in de code zetten | `random.random() < 25` (antwoord A bij controle 1) | Bij slide 9 laten zien dat de balk van 0 tot 1 loopt | Slide 9: de balk loopt van 0 tot 1 | Hypothese |
| `>` en `<` omdraaien | `> 0.25` voor 25% (antwoord B bij controle 1) | Bij slide 10 zeggen "kleiner dan een derde" bij elk licht | De balk: het donkere stuk begint bij 0 | Hypothese |
| Met seed is het geen toeval meer | Controle 4, antwoord D | Bij slide 15 eerst laten voorspellen wat twee keer draaien geeft | Zelfde seed, zelfde getallen, maar zonder te draaien weet je ze niet | Hypothese |
| Seed 3 is "beter" dan seed 4 | Zoekt een seed die het verwachte antwoord geeft (opdracht 2b) | Bij opdracht 2b vragen wat de uitkomsten bij elkaar zeggen | Opdracht 2b: elke seed geeft een iets andere uitkomst | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- R1.4` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Dobbelstenen (een per tweetal is genoeg) of de dobbelsteenapp op een telefoon; noodoplossing: de rij cijfers op het werkblad. Wisbordjes en stiften, briefjes voor het exit-ticket. De dobbelstenen dienen de ontdekking (een rit rijden, doel 2), de wisbordjes dienen de controlemomenten 1 tot en met 4 (alle drie de doelen).
- Computers met Python 3.11 of nieuwer (bijvoorbeeld Thonny) voor opdracht 2 tot en met 5.
- Bron voor `random.seed`: Python-documentatie, module `random`, kopje over herhaalbaarheid (docs.python.org, geraadpleegd december 2026; nakijken: dat de huidige tekst nog zegt dat de reeks van `random.random()` voor dezelfde seed gelijk blijft tussen Python-versies). `random.randint` en andere functies geven die garantie niet over versies heen: daarom gebruikt het werkblad alleen `random.random()` met een seed. Python gebruikt voor `random` de Mersenne Twister (zelfde bron).
- De 1000 ritten in de component `RitenHistogram` komen uit dit programma met `random.seed(3)`. De getallen zonder seed op slide 15 zijn voorbeelden (seed 11 en 12 uit een run van mij): op elke computer komen zonder seed andere uit.
- Slide 6 en 10 hangen aan het kliknummer; slide 5 en 12 zijn gewone slides met één klik.
- Er staan geen foutmeldingen in deze les, dus er is geen verschil met oudere Pythonversies te melden.
