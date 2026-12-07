# Lesplan R2.4: Proeven doen met een simulatie

| | |
| --- | --- |
| **Code** | R2.4 |
| **Domein** | R Computational science, subdomein R2 Simuleren |
| **Eindtermen** | R2 (modellen en simulaties gebruiken om een verschijnsel te onderzoeken: een proef met een simulatie opzetten, uitvoeren en beoordelen), R1 (modelleren: instellingen en toeval in een model) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | R2.3 Klopt het model? Vergelijken met metingen |
| **Volgende les** | R2.5 Practicum: een eigen model |
| **Voorkennis** | het epidemiemodel met de toestanden V, B en H, een run en "op gang komen" (R2.1); een model met toeval vaak herhalen, het gemiddelde en `random.seed` (R1.4); het woord instelling (R1.1); lijsten, `sum`, `min`, `len` en een lus die resultaten verzamelt (D1.8, D1.13, D1.14); functies met parameters en `return` (D1.10, D1.11) |

**Overdracht.** Van R2.1 komen het epidemiemodel (V, B en H; 100 mensen; 4 contacten per dag; kans 0,15; herstel 0,2), de woorden *run* en *op gang komen* (10 of meer mensen ziek geweest) en de functie `dag` met het kopie-patroon. Van R1.4 komen *seed*, het gemiddelde van veel runs en het idee dat één run weinig zegt. Van R1.1 komt het woord *instelling*; het woord *parameter* vermijd ik voor de constanten, omdat het in D1.11 iets anders betekent (een naam in een functie). Van R2.3 komt de les dat je een model niet vertrouwt op de metingen waarmee je het afstelde: hier draait het om dezelfde eerlijkheid, nu bij toeval. R2.3 had geen toeval en eindigde met de vooruitblik die hier slide 2 opent. R2.2 is niet nodig.

**Verschil met het bestand van R2.1.** `epidemie.py` hier is het bestand van R2.1 (zelfde constanten, zelfde volgorde van de `random`-aanroepen, dus bij dezelfde seed dezelfde uitkomsten; nagerekend voor seed 1 tot en met 10) met drie wijzigingen: `dag` en `een_run` krijgen de instellingen als argumenten (functies met parameters kennen ze uit D1.11) zodat een proef ze kan veranderen; `een_run` zet zelf geen seed meer (dat doet `proef`); en er is een instelling `gevaccineerd` bij, mensen die als H beginnen en niet meetellen als "ziek geweest". Nieuw is de functie `proef`. Wie R2.1 niet heeft gedaan, kan de proeven toch doen: het model is gegeven.

**Wat deze les doet en niet doet.** R1.4 en R2.1 hebben al laten zien dat één run weinig zegt en dat je vaak herhaalt. Nieuw is wat je met de herhalingen doet: hoeveel runs genoeg zijn, wat je naast het gemiddelde meldt, hoe je een eerlijke proef opzet (één instelling tegelijk) en wat je daaruit mag concluderen. Dat is precies wat de leerlingen in R2.6 nodig hebben.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een proef met toeval genoeg keer herhalen en samenvatten met het gemiddelde, de kleinste en de grootste uitkomst en het aantal runs waarin de epidemie op gang kwam;
2. een eerlijke proef opzetten: één instelling veranderen en de rest gelijk houden;
3. een conclusie uit een proef schrijven die in het model blijft: met getallen en met de voorwaarden van de proef.

Waarom dit ertoe doet: bij een model met toeval kun je met te weinig runs bijna alles beweren. Een onderzoeker die een simulatie eerlijk gebruikt, draait vaak, verandert één ding tegelijk en zegt alleen wat het model liet zien. Dat is wat de leerlingen in R2.6 moeten kunnen.

De doelen komen op slide 5, na de ontdekking dat twee proeven van vijf runs met dezelfde instellingen 27,6 en 1,2 geven.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over één run van 3 zieken, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4 | Twee proeven van 5 runs, daarna 5, 100 en 500 runs | Kiest wie een fout maakte, voorspelt de spreiding |
| 0:10 | Leerdoelen | 5 | Benoemt de doelen en het waarom | Luistert |
| 0:11 | Uitleg stap 1 | 6, 7 | De verdeling van 100 runs, daarna de functie `proef` | Voorspelt waar het gemiddelde ligt |
| 0:14 | Controle van begrip 1 | 8 | Wisbordvraag: wat schrijf je op | Schrijft, steekt op |
| 0:15 | Uitleg stap 2 | 9 | Twee dingen tegelijk veranderd | Zegt dat je niet weet waardoor het komt |
| 0:17 | Controle van begrip 2 | 10 | Wisbordvraag: welke twee proeven vergelijk je | Schrijft, steekt op |
| 0:19 | Voordoen | 11 | Maakt hardop het plan van een proef | Zegt mee: wat verander ik, wat blijft gelijk |
| 0:24 | Resultaten | 12 | Laat de uitkomst per rij zien | Voorspelt elk getal |
| 0:27 | Uitleg stap 3 | 13 | De drie delen van een conclusie | Maakt samen de zin |
| 0:29 | Controle van begrip 3 | 14 | Wisbordvraag: welke conclusie mag | Schrijft, steekt op |
| 0:30 | Begeleide inoefening, controle 4 | 15 | Ik doe, wij doen, jij doet: een conclusie bij een tabel | Werkblad opdracht 1, schrijft een zin op het wisbordje |
| 0:36 | Zelfstandig werken | 16 | Loopt rond, begint bij de twijfelaars | Werkblad opdracht 2 op de computer |
| 0:46 | Afsluiting | 17 | Exit-ticket, vooruitblik | Vult briefje in |

Optelling: 3 + 7 + 1 + 3 + 1 + 2 + 2 + 5 + 3 + 2 + 1 + 6 + 10 + 3 + 1 = 50 minuten. Het exit-ticket duurt 3 minuten, de vooruitblik 1 minuut.

Loopt de les uit: sla slide 7 (de functie `proef`) over en laat de uitkomst in het voordoen zien; dat scheelt één minuut. Sla slide 12 over en laat de uitkomsten zien in de conclusie van slide 13; dat scheelt twee minuten. Sla controle 3, controle 4 en het exit-ticket nooit over; opdracht 2 wordt dan voor een deel huiswerk.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit R1.4 en R2.1: een run van de epidemie geeft 3 zieken. Wat zegt dat? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: C (misschien kwam de epidemie niet op gang). In R2.1 kwamen sommige runs niet op gang, bijvoorbeeld als de eerste zieke herstelde voor hij iemand besmette.
- Wie A (de ziekte is ongevaarlijk) kiest, trekt een conclusie uit één run.
- Wie B (het model is stuk) kiest, ziet toeval als een fout. Vraag: "Hoe vaak gooi je een zes met een dobbelsteen?"
- Wie D (dat kan niet gebeuren) kiest, denkt dat het model altijd hetzelfde geeft. Verwijs naar de tien seeds van R2.1.
- Vervolgvraag, mondeling: "Dus wat doe je?" Vaker draaien.

Mijn brugzin: "Dus je draait vaker. Maar hoe vaak? En wat doe je met al die runs? Dat gaat deze les over."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | Vijf runs zijn te weinig: het gemiddelde van vijf runs schommelt van 1 tot 28 (zelf ontdekt) | Geen formule voor het aantal runs |
| 1 | 6, 7 | Meld meer dan het gemiddelde: de verdeling, de kleinste en de grootste uitkomst en hoe vaak het op gang kwam | Geen standaarddeviatie |
| 2 | 9, 10 | Verander één instelling tegelijk | Geen woorden als "onafhankelijke variabele" |
| 3 | 13 | Een conclusie heeft drie delen: in dit model, met getallen, met voorwaarden | Geen significantie, geen betrouwbaarheidsinterval |

Bewust niet in deze les: hoe `proef` en `een_run` precies werken (`een_run` kennen ze uit R2.1, `proef` staat op het werkblad), en het basisgetal (alleen vwo, opdracht 5).

**Ontdekken (slide 3 en 4, 7 minuten).**

1. Slide 3. "Sam en Noor doen dezelfde proef: 100 mensen, 40 gevaccineerd, vier contacten per dag. Elk draait 5 runs en neemt het gemiddelde. Sam krijgt 27,6, Noor 1,2." Iedereen schrijft op het wisbordje wie een fout heeft gemaakt (A Sam, B Noor, C allebei, D niemand), tegelijk omhoog. Goed is D. Ik vraag: "Wat zegt Sam? Wat zegt Noor?" Eerlijk zeggen: Sam en Noor zijn twee van de zes proeven van slide 4 (seed 1 en seed 6).
2. Slide 4. Elke stip is een proef met 40 gevaccineerden, elke rij zes keer dezelfde proef met een andere seed. Voor elke klik voorspelt de klas hoe ver de stippen uit elkaar liggen. Klik 1: 5 runs per proef, gemiddelden van 1,2 tot 28,0. Klik 2: 100 runs, van 15,0 tot 21,7. Klik 3: 500 runs, van 20,0 tot 20,6.
3. Een leerling zegt in eigen woorden wat we ontdekten.

Vragen die helpen: "Hoe kan het dat dezelfde proef zo ver uiteen ligt?", "Hoeveel runs zou jij kiezen en waarom?"

## Voordoen (hardop denken)

**Slide 11, 5 minuten.** Het plan van een proef: vijf regels op één blad, één klik per regel. Dezelfde indeling gebruiken de leerlingen in R2.6.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Eerst de vraag, precies. Niet 'werkt vaccineren?' maar: hoeveel gevaccineerden voorkomen dat een epidemie op gang komt? Op gang is 10 of meer ziek geweest, dat kennen jullie uit R2.1." |
| 2 | "Wat verander ik? Alleen het aantal gevaccineerden: 0, 20, 40, 60, 80. Vijf waarden, dan zie ik de trend." |
| 3 | "Wat blijft gelijk? Al het andere: 100 mensen, 4 contacten per dag, kans 0,15, herstel 0,2. Verander ik daar ook iets aan, dan weet ik straks niet waardoor het komt." |
| 4 | "Wat meet ik? Twee dingen: het gemiddelde aantal ziek geweest en in hoeveel runs de epidemie op gang kwam. Alleen het gemiddelde verbergt de twee groepen." |
| 5 | "Hoe vaak? Honderd runs per instelling. Met vijf was het gemiddelde te onrustig." |

Slotzin: "Dit blad is mijn plan. Pas als het klopt, draai ik het programma." Daarna slide 12: elke rij onthult één uitkomst, na een voorspelling van de klas (gemiddelde 69,7, 45,2, 19,3, 5,6, 2,2). Ik vraag bij rij 3 of 19,3 de helft van 69,7 is (nee, het daalt sneller) en bij rij 4 wat "21 van 100" zegt.

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje en ik ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Je hebt 100 runs. Wat schrijf je op? | B: gemiddelde, kleinste, grootste en hoe vaak op gang | 1 | Slide 6 nog eens: welk getal laat zien dat er twee groepen zijn? |
| 2 | 10 | Je wilt het effect van vaccineren weten. Welke twee proeven vergelijk je? | A: P en Q | 2 | De tabel op het bord, met een kleur per instelling die verschilt |
| 3 | 14 | Welke conclusie mag je trekken? | C: in dit model, 21 van 100 runs | 3 | Slide 13 nog eens, elke optie langs de drie delen |
| 4 | 15 | Eén zin als conclusie bij de kans-tabel (write-and-show) | Zin met "in dit model", getallen en voorwaarden | 3 | Opdracht 1c samen: Sam en Noor naast elkaar |

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A (alleen het gemiddelde): de leerling verbergt de twee groepen. Antwoord C: de leerling laat zien wat maximaal kan gebeuren, niet wat meestal gebeurt. Antwoord D: de leerling doet wat Sam deed.
- Moment 2, antwoord B (P en R): P en R verschillen in twee instellingen (vaccin en contacten). Antwoord C (Q en S) en D (R en S) vergelijken proeven die in twee of drie instellingen verschillen.
- Moment 3, antwoord A: "elke epidemie" is te sterk; in 21 runs kwam het wel op gang. Antwoord B: de leerling springt van model naar de echte wereld. Antwoord D: een regel uit vijf punten.
- Moment 4: ontbreekt "in dit model", dan vraag ik: "Over welke wereld praat je?" Ontbreken de voorwaarden: "Hoe vaak hebben we de proef gedraaid, en wat bleef gelijk?"

**Begeleide inoefening (slide 15, 6 minuten), werkblad opdracht 1.** De tabel met kans 0,05 tot 0,30. Ik doe: is dit een eerlijke proef (1a): alleen de kans verandert, de rest blijft gelijk, 100 runs. Wij doen: de conclusie met de drie delen op het bord. Jij doet: schrijf zelf de zin op het wisbordje voor de kleinste en de grootste kans (moment 4). Na het controleren klik ik: de zin die ik zelf zou schrijven.

## Zelfstandig werken

**Slide 16, 10 minuten.** Alleen starten als moment 3 en 4 goed gingen. Zo niet, eerst opdracht 1c samen en daarna pas de computer.

| Opdracht | Inhoud | Richttijd | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 2a tot 2c | Een proef met het aantal contacten, computer | 3 minuten opstarten, 2 minuten draaien, 2 minuten tabel, 3 minuten conclusie | in de les | in de les |
| 2d | De kleinste uitkomst 1: waarom? | 3 minuten | extra | in de les |
| 3 | Hoeveel runs: zes seeds, drie keer | 12 minuten met opstarten | huiswerk | huiswerk |
| 4 | Een onderzoeksvraag met 400 runs | 15 minuten | huiswerk | huiswerk |
| 5 | Een regel zoeken (het basisgetal) | 15 minuten | vervalt | huiswerk |

Opdracht 2 past in 10 minuten als de leerlingen binnen 3 minuten draaien. Wie niet kan draaien (geen computer, bestand kwijt), werkt opdracht 2a tot 2c met de uitkomsten uit de antwoorden en draait thuis.

**Huiswerk:** havo ongeveer 25 minuten (opdracht 3 en 4, inclusief opstarten van de computer). Vwo ongeveer 35 minuten (opdracht 3, 4 en 5). Wie geen computer heeft: opdracht 3b en 4a op papier, de rest in een volgende les.

## Afsluiting (exit-ticket)

**Slide 17, 3 minuten (0:46 tot 0:49).** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Eén proef van 5 runs geeft 2,0. "Dus het werkt." Wat antwoord je? (doel 1; goed is: vijf runs is te weinig, draai ongeveer honderd en kijk naar het gemiddelde, de kleinste en de grootste uitkomst)
2. Je test contacten. Wat laat je gelijk? (doel 2; goed is: alle andere instellingen en het aantal runs)
3. Conclusie bij: 20 gevaccineerd geeft gemiddeld 45,2 ziek geweest, 60 geeft 5,6 (100 runs). (doel 3; goed is een zin met "in dit model", de twee getallen en de voorwaarden)

Na de les sorteer ik de briefjes op vraag 3. Staat "in dit model" er niet in, dan begin ik R2.5 met dat voorbeeld.

**Vooruitblik (1 minuut):** "Volgende les bouw je een eigen model van een verschijnsel uit een ander vak. In de les daarna beantwoord je er een vraag mee, met proeven zoals vandaag." Dat zijn R2.5 (practicum) en R2.6 (eindopdracht), allebei in deze map.

## Differentiatie havo/vwo

- **Havo:** de proef met contacten (opdracht 2) in de les, daarna opdracht 3 en 4 thuis. Het basisgetal komt niet voor. De drie delen van een conclusie zijn de norm.
- **Vwo:** opdracht 2d in de les (waarom de kleinste uitkomst 1 is) en opdracht 5 als huiswerk: een vuistregel uit de epidemiologie (de grens is 1 min 1 gedeeld door het basisgetal) vergelijken met de eigen uitkomst. De vwo-leerling schrijft in de conclusie ook welke aanname van het model de grens kan vertekenen.
- **Sneller klaar (beide):** opdracht 2d, of dezelfde proef voor de kans in plaats van de contacten.
- **Meer steun nodig:** opdracht 1 nog eens samen, met de kans-tabel op het bord; bij opdracht 2 alleen drie waarden (1, 3 en 5 contacten).

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| Vijf runs is genoeg | Sam bij de ontdekking, exit-ticket 1 | Slide 4: van 1,2 tot 28,0 |
| Het gemiddelde vat de proef samen | Antwoord A bij moment 1 | Slide 6: het gemiddelde (76,3) valt op een plek waar geen enkele run zit en zegt niets over de 19 runs die niet op gang kwamen |
| Twee instellingen tegelijk veranderen is efficiënt | Antwoord B, C of D bij moment 2 | Slide 9: P tegen Q, "komt dat door het vaccin of de contacten?" |
| Een simulatie bewijst dat het in het echt zo is | Antwoord B bij moment 3, "dus vaccineren werkt" | Slide 13: de zin begint met "in dit model" |
| Een seed kiezen is eerlijk | `seed=1` in alle proeven | Werkblad: een seed is om te controleren, niet om te meten |
| Meer runs maakt de uitkomst "juister" | "500 is altijd beter" | Slide 4: het gemiddelde wordt rustiger, niet realistischer; het model blijft het model |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- R2.4` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Het bestand `epidemie.py` in deze map: `dag` en `een_run` zoals in R2.1 (met `gevaccineerd` en de instellingen als argumenten) en de functie `proef`. Zet het in de leeromgeving van de school; Thonny is een voorbeeld van een editor. Een proef van 100 runs duurt een fractie van een seconde, een proef van 500 runs minder dan een seconde. Gebruikt alleen de standaardbibliotheek (`random`).
- Wisbordjes en stiften, briefjes voor het exit-ticket. Computers voor de leerlingen vanaf 0:36 (opdracht 2); wie geen computer heeft, werkt op papier met de uitkomsten uit de antwoorden.
- **De getallen op de slides komen van dit programma, met `random.seed`:** slide 3 en 4 uit `proef(40, n, seed=z)`; slide 6 uit `random.seed(3)` en honderd keer `een_run(0)`; slide 7, 9, 12 en 15 uit `proef(...)` met `seed=1`. Wie `epidemie.py` verandert (bijvoorbeeld de volgorde van de `random`-aanroepen), krijgt andere getallen en moet de slides en antwoorden opnieuw nakijken.
- Een epidemie in een groep van 100 mensen is een sterke vereenvoudiging. Het model heeft geen leeftijden, geen groepen of afstanden, en iedereen ontmoet iedereen even vaak. Dat komt in de les terug als "in dit model". De getallen zeggen niets over echte ziektes; het is geen medisch advies.
- Slide 4 gebruikt het eigen onderdeel `Herhaal`, slide 6 `Proefreeks` en slide 11 `Proefplan` (in `components/`), slide 12 het gedeelde `Voorspel`, de controlevragen `Keuze`. Het beeld hangt alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld.
- Deze les toont geen foutmeldingen.
