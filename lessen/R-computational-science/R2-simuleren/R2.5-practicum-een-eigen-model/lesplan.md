# Lesplan R2.5: Practicum: een eigen model

| | |
| --- | --- |
| **Code** | R2.5 |
| **Domein** | R Computational science, subdomein R2 Simuleren |
| **Eindtermen** | R1 (modelleren: toestand, modelregel, instellingen), R2 (een model bouwen, controleren en gebruiken om een verschijnsel te onderzoeken) |
| **Niveau** | havo en vwo, met een eigen route bij de eisen |
| **Duur** | 50 minuten (practicum, eerste van twee lessen van de eindopdracht) |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | R2.4 Proeven doen met een simulatie |
| **Volgende les** | R2.6 Eindopdracht: een vraag uit een ander vak |
| **Voorkennis** | model, aanname en instelling (R1.1); toestand en modelregel (R1.2); de tijdstap en een model in een lus (R1.3); een model met toeval en een seed (R1.4); een run en een model naast metingen leggen (R2.1, R2.3); een eerlijke proef en een conclusie in drie delen (R2.4); `for` met `range` (D1.8) |

**Wat de leerlingen uit de buurlessen meenemen.** *Model*, *aanname*, *instelling* (R1.1): een model laat iets weg, en dat is een aanname. *Toestand* en *modelregel* (R1.2): het getal dat verandert en de regel die er een nieuw getal van maakt, zoals bij de thee. *Tijdstap* (R1.3): de lengte van één stap, en bij meer toestanden rekenen met de waarden van het begin van de stap. *Seed* en vaak herhalen (R1.4). *Run* en *op gang komen* (R2.1). *Afwijking* en een model naast metingen leggen (R2.3). Een *eerlijke proef* met het plan van vijf regels en een conclusie in drie delen (R2.4). Nieuw in deze les zijn alleen *controlefeit* en *modelkaart*; de vijf mijlpalen zijn nieuw als planning. Het woord *parameter* vermijd ik (in D1.11 betekent het iets anders). R2.2 (het rooster) wordt niet gebruikt: alle modellen in het menu hebben één toestand. Wie een eigen model (F) met twee toestanden kiest, gebruikt de volgorde van R1.3.

**Wat deze les is.** Een practicum met twee delen: de modelkaart en de handrekening (deel 1, op papier) en het programma (deel 2, op de computer). Eerst ontdekken de leerlingen dat je zonder controlefeit niet weet of een programma klopt. Daarna kiezen ze een model uit het menu (A tot F), werken in tweetallen en laten mijlpaal 1 aftekenen. Het model afmaken (mijlpaal 2) is huiswerk; de les erna (R2.6) begint met het aftekenen en gaat over de onderzoeksvraag.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een modelkaart **maken** met toestand, modelregel, instellingen, begin en duur, en een controlefeit (toepassen). Je laat het zien door de vijf onderdelen in te vullen voor een model uit het menu;
2. een model in stappen **bouwen** en elke stap tegen een handrekening controleren (toepassen). Je laat het zien door na elke stap de uitvoer naast je handrekening te leggen;
3. **noemen** wat er bij mijlpaal 2 af moet zijn (onthouden). Je laat het zien door dat in het exit-ticket op te schrijven.

Waarom dit ertoe doet: wie een model bouwt zonder kaart en zonder controle, weet na een uur niet of het klopt. Met een kaart en een controlefeit kan de leerling in R2.6 een vraag beantwoorden en uitleggen waarom het antwoord te vertrouwen is.

De doelen staan op slide 5, na de ontdekking dat je 55 m/s herkent zonder het programma te kennen. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag: welk woord is de toestand | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3 | Drie uitkomsten van een val van 30 seconden | Kiest welke kan kloppen en zegt hoe hij dat wist |
| 0:06 | Ontdekken | 4 | Modelkaart, vijf klikken | Zegt per regel wat erop komt |
| 0:09 | Leerdoelen | 5 | Benoemt de doelen en het waarom | Luistert |
| 0:10 | Voordoen | 6 | Twee stappen met de hand, dan het programma | Rekent mee en vergelijkt |
| 0:15 | Controle van begrip 1 | 7 | Wisbordvraag: konijnen na één jaar | Rekent, schrijft, steekt op |
| 0:17 | Uitleg in stappen | 8 | De vier bouwstappen | Luistert, zegt wat er getest wordt |
| 0:19 | Planning | 9 | De route met vijf mijlpalen | Leest mee |
| 0:20 | Beoordeling | 10 | Zeven onderdelen en wegingen | Stelt vragen |
| 0:21 | Menu | 11 | Zes modellen A tot F | Kiest met de partner |
| 0:23 | Controle van begrip 2 | 12 | Wisbordvraag: controlefeit konijnen | Schrijft, steekt op |
| 0:24 | Practicum deel 1 | 13 | Loopt rond, tekent mijlpaal 1 af | Kaart en handrekening op papier |
| 0:34 | Controle van begrip 3 | 14 | Wisbordvraag: handrekening en programma verschillen | Schrijft, steekt op |
| 0:35 | Practicum deel 2 | 15 | Loopt rond, begint bij de twijfelaars | Typt stap 1, maakt de lus |
| 0:46 | Afsluiting | 16 | Exit-ticket, vooruitblik | Vult briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 6: 5 minuten, waarin de klas meerekent. Slide 8 tot en met 10 zijn samen 4 minuten.

Optelling: 3 + 3 + 3 + 1 + 5 + 2 + 2 + 1 + 1 + 2 + 1 + 10 + 1 + 11 + 4 = 50 minuten. Het exit-ticket duurt 3 minuten en de vooruitblik 1 minuut.

Loopt de les uit: sla slide 8 over en laat de vier stappen in het voordoen zien (scheelt 2 minuten); kort de uitleg van beoordeling (slide 10) in tot de wegingen (scheelt 1 minuut). Sla de drie controles, het aftekenen van mijlpaal 1 en het exit-ticket nooit over; deel 2 wordt dan voor een deel huiswerk.

## Voorkennis activeren

**Slide 2, 3 minuten.** In `temp = temp - factor * (temp - kamer)`: welk woord is de toestand? Iedereen schrijft een letter en steekt op mijn teken tegelijk op.

- Goed is C (`temp`): het getal dat in elke ronde verandert.
- Wie A (`factor`) of B (`kamer`) kiest, verwart toestand en instelling. Vraag: "Welk getal staat links van het is-teken en verandert elke ronde?"
- Wie D (`stap`) kiest, noemt iets wat niet in de regel staat.

Tweede vraag, mondeling, uit D1.8: "Wat print `for s in range(3): print(s)`?" Goed is 0, 1, 2. Dat heb ik straks nodig bij het voordoen op slide 6. Wie 1, 2, 3 zegt, telt vanaf één: laat het zien met `range(3)` op het bord.

Brugzin: "Vandaag bouw je zo'n model zelf, voor een verschijnsel dat je kiest." R2.4 beloofde dat ik hier begin met een voorbeeldzin, als op de briefjes van R2.4 "in dit model" ontbrak. Is dat zo, zeg dan nu één voorbeeld (30 seconden): "In dit model is na 10 dagen ...".

## Uitleg in kleine stappen

**Verbinding:** op slide 6 zet ik de handrekening naast het programma (van weergave naar weergave), en op slide 3 koppel ik het controlefeit aan de metingen van R2.3.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | Een controlefeit: iets wat je weet zonder het model (zelf ontdekt) | Geen foutenanalyse |
| 1 | 4 | Een modelkaart heeft vijf dingen: toestand, modelregel, instellingen, begin en duur, controle | Geen differentiaalvergelijkingen |
| 2 | 6 | Rekenen met de hand voor je het programma schrijft | Geen foutmeldingen |
| 3 | 8 | Bouwen in vier stappen met controle na elke stap | Geen grafieken met een bibliotheek |

**Ontdekken (slide 3 en 4, 6 minuten).**

1. Slide 3. Drie programma's geven na 30 seconden vallen 294, 55 en 3 meter per seconde. Zonder open scherm kan alleen 55 m/s (ongeveer 200 km/u). Eerlijk zeggen: 294 komt van een programma zonder luchtweerstand (9,8 maal 30): dat is een aanname (R1.1), het model laat iets weg. 3 komt van een programma met een veel te grote luchtweerstand. Vraag: "Hoe wist je dat? Het programma wist het niet." Dat is een controlefeit: een meting of bekend feit, zoals de metingen van R2.3, maar dan vóór je bouwt.
2. Slide 4. De modelkaart van het programma dat 55 gaf. Voor elke klik zeggen tweetallen op het wisbordje wat ze verwachten. Ik zeg waarop ze letten: past mijn antwoord bij wat er verschijnt? Na de vijfde klik verklaart een leerling waarom de laatste regel erbij hoort. Zwakke plek: de vijfde regel (controle) wordt vergeten.

## Voordoen (hardop denken)

**Slide 6, 5 minuten.** Het valschermmodel, drie stappen. Ik reken eerst hardop met de hand en vergelijk dan met de uitvoer. Zinnen: "Eerst de toestand en de twee instellingen, dat is de kaart." "Luchtweerstand is nul, want ik val nog niet: dus 9,8." "Nu 0,0032 keer 9,8 keer 9,8: 0,31. Dus 9,8 min 0,31 is 9,49. Erbij: 19,29." "Als mijn handrekening en het programma verschillen, zoek ik eerst waarom."

Ik loop de code regel voor regel na en noem de waarden hardop. Bij klik 4 en 6 rekent de klas mee op het wisbordje voordat ik het getal in het vakje laat zien; ze letten op of hun handrekening gelijk is aan dat getal, en een leerling verklaart waarom de winst per seconde kleiner wordt. Haakt een leerling af (andere getallen, niet meer mee), dan doe ik één stap nog eens op het bord met de drie delen: oude snelheid, luchtweerstand, nieuwe snelheid.

De getallen: 9,8 na 1 s, 19,3 na 2 s, 27,9 na 3 s (zie antwoorden, model C).

## Begeleide inoefening en controle van begrip

Drie controlemomenten, plus de aftekening van mijlpaal 1 en 2. Iedereen antwoordt tegelijk op een wisbordje; ik ga verder bij ongeveer 80% goed. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort, voordat het practicum begint.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Konijnen: aantal 20, groei 0,5, plaats 1000. Aantal na één jaar? | D: 29,8 | 2 | De regel in drie stukken op het bord: rem, toename, nieuw aantal |
| 2 | 12 | Welk controlefeit past bij het konijnenmodel? | A: het aantal stopt bij de plaats | 1 | Nog een voorbeeld: sparen, controlefeit is de formule |
| 3 | 14 | Handrekening 29,8, programma 30,0. Wat doe je? | C: beide nalopen | 2 | Het konijnenvoorbeeld naast elkaar |

Wat de foute antwoorden betekenen:

- Moment 1: A (30) laat de rem weg (1 min aantal gedeeld door plaats). B (10) geeft alleen de toename. C (20,2) rekent de rem verkeerd om (0,02 in plaats van 0,98).
- Moment 2: B en D vergeten de rem. C denkt dat het uitsterft.
- Moment 3: A laat een fout zitten die later groter wordt. B gooit het controlemiddel weg. D past het programma aan tot het klopt, en leert niets.

**Mijlpaal 1 (modelkaart goedgekeurd), door mij tijdens deel 1.** Aftekenen als: de toestand is één getal dat per stap verandert; de instellingen hebben namen en getallen; er is een controlefeit dat je zonder het model weet; de handrekening van twee stappen staat op papier. Zo niet: één opmerking en terug.

## Zelfstandig werken

**Slide 13 en 15, samen 21 minuten.** Dit is een practicum: er zijn geen losse opdrachtletters, dus de labels traceren, uitleggen en schrijven staan niet op het werkblad. De volgorde is wel zo: de kaart (uitleggen), de handrekening (traceren), het programma (schrijven).

De instructie telt mee in de minuten en staat ook op de slides:

- Wat: deel 1 de kaart en de handrekening; deel 2 stap 1 en 2 van de bouwstappen.
- Hoe: in een tweetal, de eerste twee minuten van elk deel zonder hulp.
- Hoe lang: tien minuten (deel 1) en elf minuten (deel 2), met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je partner, dan ik.
- Het werk: ik teken mijlpaal 1 af; stap 3 en 4 zijn huiswerk en mijlpaal 2 wordt in R2.6 afgetekend.
- Klaar: de uitvoer als staafjes, of een tweede controlefeit.
 Deel 1 (10 minuten, op papier): model kiezen 2 minuten, kaart 5 minuten, handrekening 3 minuten. Deel 2 (11 minuten, computer; opstarten ongeveer 3 minuten): stap 1 en 2 uit de vier bouwstappen. Typer en meelezer wisselen na stap 2.

| Onderdeel | Soort | Havo | Vwo |
| --- | --- | --- | --- |
| Menu | synthese | model A tot F, zonder toeval (B, C, D) aanbevolen | alle modellen; A en E hebben toeval of een terugkerend moment |
| Bouwstappen | synthese | stap 1 en 2 in de les, stap 3 en 4 thuis | stap 1 en 2 in de les, stap 3 en 4 thuis |
| Controlefeit | vastzetting | één | twee, of één met een getal (bijvoorbeeld de eindwaarde) |
| Aanname | verdieping | niet nodig | één aanname op de kaart (wat laat het model weg of houdt het gelijk?) |

Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: "Hoe controleer je dat?" bij de handrekening en "Wat is je volgende stap?" bij het programma. Wie bij controle 1 of 2 onder de balk zat, werkt eerst met mij aan de makkelijkste opdracht: model D (sparen), met de kaart en de handrekening.

**Mijlpaal 2 (het model draait en klopt met het controlefeit)**: wordt aan het begin van R2.6 afgetekend door een buurtweetal en bij steekproef door mij. Eisen: het programma draait zonder fouten, de handrekening komt overeen met de eerste twee stappen, de uitvoer is naast het controlefeit gelegd en dat staat in het logboek.

**Huiswerk (mijlpaal 2):** havo ongeveer 30 minuten, vwo ongeveer 35 minuten (inclusief het logboek en een tweede controlefeit). Wie geen computer heeft, schrijft de code uit op papier en rekent vijf stappen met de hand.

## Afsluiting (exit-ticket)

**Slide 16, 3 minuten (0:46 tot 0:49).** Drie vragen op een briefje, naam erop, ieder voor zich:

1. Wat is de toestand en wat is het controlefeit van jouw model? (doel 1)
2. Wat is af bij mijlpaal 2? (doel 3; goed: het draait, het is naast het controlefeit gelegd, het logboek is bijgewerkt)
3. Handrekening en programma verschillen. Wat is de eerste stap? (doel 2; goed: beide nalopen, stap voor stap)

Na de les leg ik de briefjes per tweetal naast elkaar en noteer ik het percentage per antwoord. Vraag 1: toestand en controlefeit goed … %, fout … %. Vraag 2: goed … %, fout … %. Vraag 3: goed … %, fout … %. Schrijven partners een andere toestand of een ander controlefeit op, dan tik ik dat tweetal in R2.6 als eerste aan bij het aftekenen van mijlpaal 2. Is minder dan 80% goed bij vraag 3, dan laat ik aan het begin van R2.6 bij het aftekenen eerst één handrekening en één programma naast elkaar zien.

**Vooruitblik (1 minuut):** "Aan het begin van de volgende les laat je zien dat je model draait. Dan beantwoord je er een vraag mee, met proeven zoals vorige week."

## Differentiatie havo/vwo

- **Havo:** model B, C of D aanbevolen. Eén controlefeit. De vier bouwstappen met de skeletcode van het werkblad.
- **Vwo:** model A of E, of een eigen idee (F). Twee controlefeiten, één aanname op de kaart (R1.1), en bij het stappen van de tijd (model C) een test of een kleinere tijdstap hetzelfde geeft (zie antwoorden).
- **Sneller klaar (beide):** de uitvoer als staafjes, of een tweede controlefeit.
- **Meer steun nodig:** model D (sparen), het simpelste: de handrekening en het controlefeit zijn een bekende formule.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Controlefeit | controlefeit | Iets wat je weet zonder het model, om de uitvoer tegen te houden | De eindsnelheid van ongeveer 55 m/s | "Het programma geeft 55" |
| Modelkaart | modelkaart | De vijf dingen die je invult voor je het programma schrijft | De kaart van het valschermmodel (slide 4) | Het programma zelf |
| Toestand | toestand | Het getal dat in elke stap verandert | `temp` in de thee-regel | `factor` of `kamer`: dat zijn instellingen |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Toestand en instelling zijn hetzelfde | Antwoord A of B bij de ophaalvraag (slide 2) | Altijd vragen welk getal verandert | "Welk getal verandert elke ronde?" | Hypothese |
| Het programma is goed als het draait | Geen handrekening op papier | Slide 3: eerst voorspellen wat kan kloppen | Slide 3: 294 draait ook zonder fout | Hypothese |
| Verschil tussen hand en programma is "dichtbij genoeg" | Antwoord A bij controle 3 | Slide 6: de handrekening naast het programma | Het verschil heeft een oorzaak: zoek die eerst | Hypothese |
| Een controlefeit is een uitkomst van het programma | Controlefeit: "het programma geeft 55" (exit-ticket vraag 1) | Slide 3: het controlefeit kwam van buiten het programma | Een controlefeit weet je zonder het programma | Hypothese |
| Eén grote stap tegelijk bouwen is sneller | Een lus van honderd stappen zonder eerst één stap | Slide 8: controleer na elke stap | Eerst één stap, dan de lus | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- R2.5` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, bewaren tot en met R2.6; [antwoorden](antwoorden.md) met per model een ingevulde kaart, werkende code en gecontroleerde getallen.
- Wisbordjes en stiften (de controlemomenten, doel 1 tot en met 3), briefjes voor het exit-ticket, pen om af te tekenen. Het werkblad met de hulpkaart (doel 2) wordt per leerling uitgedeeld. Computers vanaf 0:35. Alleen de standaardbibliotheek (`random`, `math`). Thonny is een voorbeeld van een editor.
- Invullen vóór de les: de inleverdatum van het verslag (slide 9).
- De eindsnelheid van een springer zonder open scherm is ongeveer 55 m/s, zo'n 200 km/u (bron: The Physics Factbook, "Speed of a Skydiver (Terminal Velocity)" (met o.a. Tipler, College Physics, 1987), https://hypertextbook.com/facts/1998/JianHuang.shtml, geraadpleegd 2026-12-08). De modelwaarden (g = 9,8, c = 0,0032) zijn gekozen, niet gemeten. Het model is een vereenvoudiging: geen echte springer en geen medisch advies bij model E.
- De getallen op de slides zijn met Python 3.13 uitgerekend en staan ook in de antwoorden; het beeld in `Modelkaart` en `Eindroute` hangt alleen aan het kliknummer.
