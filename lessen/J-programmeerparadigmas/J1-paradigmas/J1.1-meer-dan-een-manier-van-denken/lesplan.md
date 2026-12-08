# Lesplan J1.1: Meer dan één manier van denken

| | |
| --- | --- |
| **Code** | J1.1 |
| **Domein** | J Programmeerparadigma's, subdomein J1 Alternatief paradigma |
| **Eindtermen** | J1 (van minstens één extra paradigma de kenmerken beschrijven: wat is een paradigma, imperatief tegenover declaratief) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | geen (eerste les van thema J); kern: D1.14 Door een lijst lopen |
| **Volgende les** | J1.2 Functioneel: functies zonder bijwerkingen |
| **Voorkennis** | `for` over een lijst, een totaal dat groeit, het grootste of kleinste zoeken met een onthouden waarde (D1.14); variabelen als vakjes (D1.2); functies met `return` (D1.11); het woord toestand uit B3.1 (wordt hier opnieuw uitgelegd, dus niet nodig) |

**Aanname.** Ik bouw alleen J1.1 tot en met J1.3. Over J1.4 (recursie), J1.5 en J1.6 (objecten), J1.7 (een probleem in drie paradigma's) en J2 neem ik aan dat ze de vier namen van slide 13 (imperatief, functioneel, objectgeoriënteerd, logisch) en de woorden "toestand", "hoe" en "wat" van deze les als bekend gebruiken. De les belooft alleen J1.2 als volgende les.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. in eigen woorden **uitleggen** wat een programmeerparadigma is (begrijpen). Je laat het zien door dat in één zin op te schrijven;
2. van een regel Python **bepalen** of hij zegt hoe (imperatief: jij bedenkt de stappen, de toestand verandert stap voor stap) of wat (declaratief: jij zegt wat je wilt) (toepassen). Je laat het zien door H of W te zetten en één reden te geven;
3. dezelfde opdracht in Python op twee manieren **oplossen** (toepassen). Je laat het zien door een versie met een lus en een versie met een ingebouwde functie te schrijven.

Waarom dit ertoe doet: wie maar één manier van denken kent, lost elk probleem met dezelfde gereedschappen op. Met meer paradigma's kies je bewust, en lees je andermans programma's ook als ze er anders uitzien.

De doelen komen op slide 8, na de ontdekking. De leerlingen ervaren eerst zelf dat je een opdracht op twee manieren kunt geven. Daarna krijgt dat namen. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2, 3 | Wisbordvraag over een totaal in een lus, een ophaalvraag uit B1.2 en het overzicht van het thema | Schrijft een letter, houdt het bordje omhoog, antwoordt |
| 0:04 | Ontdekken | 4, 5, 6, 7 | Robotopdracht, daarna de slimme assistent, dan de animatie | Schrijft stappen, voert een buurman uit, schrijft één zin |
| 0:13 | Leerdoelen | 8 | Benoemt de drie doelen en het waarom | Luistert |
| 0:14 | Uitleg stap 1 en voordoen | 9 | Denkt hardop bij de lus, noemt toestand en imperatief | Zegt mee wat er in het vakje staat |
| 0:19 | Controle 1 | 10 | Wisbordvraag | Schrijft, steekt op |
| 0:20 | Uitleg stap 2 | 11 | Laat `min()` zien, onthult de verborgen lus | Voorspelt, kijkt |
| 0:23 | Controle 2 | 12 | Wisbordvraag | Schrijft, steekt op |
| 0:24 | Uitleg stap 3 | 13 | Noemt paradigma en de vier namen | Luistert, zegt de vier namen na |
| 0:27 | Begeleide inoefening, controle 3 | 14 | Eén regel voordoen, de rest samen | Schrijft H of W per regel, houdt het rijtje omhoog |
| 0:31 | Begeleide inoefening, controle 4 | 15 | Opgave op twee manieren, laat loslaten | Schrijft lus en `max` op papier |
| 0:35 | Zelfstandig werken | 16 | Loopt rond | Werkblad, eigen route |
| 0:45 | Afsluiting | 17, 18 | Exit-ticket, vooruitblik | Vult briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 9: 5 minuten, waarin de klas hardop zegt wat er in het vakje staat.

Optelling: 4 + 9 + 1 + 5 + 1 + 3 + 1 + 3 + 4 + 4 + 10 + 5 = 50 minuten.

Loopt de les uit: sla de tweede helft van slide 14 over (snippet 4 en 5) en kort het zelfstandig werken in tot opdracht 1 en 2a; de rest wordt huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2 en 3, 4 minuten.** Eén ophaalvraag uit D1.14: een lus die een totaal opbouwt over `[7, 5, 8]`. Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: C (20).
- Wie A (8) kiest, ziet alleen het laatste element: het totaal wordt niet opgeteld maar overschreven.
- Wie D (0) kiest, denkt dat het vakje `totaal` na de lus weer leeg is.
- Wie B (15) rekent fout; vraag dan om de spoortabel van D1.7.

Vervolgvraag mondeling: "Hoe vaak krijgt `totaal` een nieuwe waarde?" Drie keer. Zet het woord "vakje verandert" op het bord: dat heb ik straks nodig voor "toestand".

Tweede ophaalvraag, mondeling, uit B1.2: "Je zoekt een getal dat er niet in zit, in een lijst van 500 getallen. Hoeveel vergelijkingen doet lineair zoeken?" Vijfhonderd, want je moet alles bekijken. Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Wie iets anders zegt, denkt nog aan het beste geval. Dat is geen probleem voor deze les, maar ik haal het dan even op.

Daarna het overzicht (slide 3, ongeveer één minuut): wat de negen lessen van dit thema opleveren en hoe ze samenhangen. Elke les neemt hetzelfde soort probleem en kijkt er met een andere manier van denken naar. Ik leg nog niets uit; de namen komen in de les zelf.

## Uitleg in kleine stappen

Nieuw en zonder eerdere uitleg: de ingebouwde functies `min` (slide 11), `sorted` (slide 12 en 14), `max` (slide 15), `sum` en `len` (werkblad; `len` is bekend uit D1.13). D1.14 liet `min`, `max` en `sum` bewust weg. Zeg bij elk één zin wat het doet voor je de vraag stelt; het is geen nieuwe stof maar een voorbeeld van "wat".

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 4, 5, 6, 7 | Je kunt een opdracht geven als stappen (hoe) of als wens (wat) | Nog geen namen |
| 1 | 9 | Imperatief: stappen die de toestand veranderen | Geen declaratief, geen andere paradigma's |
| 2 | 11 | Declaratief: jij zegt wat, de taal bedenkt hoe | Geen eigen declaratieve talen, geen SQL |
| 3 | 13 | Een paradigma is een manier van denken over programma's; er zijn er meer dan twee | Geen uitleg van functioneel, objectgeoriënteerd en logisch: elk krijgt een eigen les |

**Verbinding:** op slide 11 laat ik zien dat `min(prijzen)` dezelfde lus verbergt als op slide 9 (van weergave naar weergave), en op slide 6 zet ik de stappen van de robot naast de ene zin voor de assistent.

**Ontdekken (slide 4 tot en met 7, 9 minuten).**

1. Slide 4 (3 minuten). Tweetallen schrijven op papier de stappen voor een domme robot die de laagste van zes prijzen moet vinden (14, 9, 21, 6, 17, 11). De robot ziet één prijs tegelijk en kan één getal onthouden. Daarna wisselen tweetallen van papier. Het andere tweetal voert de stappen uit op een nieuwe rij (8, 3, 12, 5, 9, 4; antwoord 3). Dit is de vondst: precies zeggen hoe is moeilijk, en een onduidelijke stap loopt vast.
2. Slide 5 (2 minuten). "Nu heb je een slimme assistent. Je mag één zin zeggen." Iedereen schrijft de zin op het wisbordje. Verwachte zin: "Geef de laagste prijs." Ik laat twee zinnen zien.
3. Slide 6 (2 minuten). De animatie zet beide manieren naast elkaar. Voor de laatste klik vraag ik: "Wat denk je dat de slimme assistent antwoordt?" (6). De klas let op het vakje links: wanneer verandert het, en wie bedenkt de stappen? Een leerling verklaart waarom de assistent hetzelfde antwoord geeft zonder stappen.
4. Slide 7 (2 minuten). Eén leerling zegt het verschil in eigen woorden. Dan pas: hoe of wat.

Ik zeg tot slide 7 de woorden imperatief, declaratief en paradigma niet.

## Voordoen (hardop denken)

**Slide 9, 5 minuten.** Eén klik per denkstap, lijst `[14, 9, 21, 6, 17, 11]`. De rechterkant van de slide toont de vakjes `prijzen`, `laagste` en `prijs`.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Eerst maakt Python het vakje `prijzen` met de hele lijst." |
| 2 | "Ik neem de eerste prijs als voorlopig laagste. Het vakje `laagste` krijgt 14. Let op: ik kijk nu naar wat er in de vakjes staat." |
| 3 | "`prijs` is 14. Is 14 lager dan 14? Nee. Er verandert niets." |
| 4 | "`prijs` is 9. Lager dan 14? Ja. Het vakje `laagste` wordt 9. Dat is een verandering." |
| 5 | "21: niet lager. Het vakje blijft 9." |
| 6 | "6: lager dan 9. `laagste` wordt 6." |
| 7 | "17: niet lager. Blijft 6." |
| 8 | "11: niet lager. Blijft 6." |
| 9 | "De lus is klaar. `print` laat zien wat er nu in het vakje staat: 6." |

Na klik 9: "Alle vakjes samen, op een bepaald moment, noemen we de toestand van het programma. Elke regel die je hier schrijft, is een opdracht die de toestand verandert of bekijkt. Een programma als reeks opdrachten die de toestand veranderen, heet imperatief." Dat is de naam; het idee hadden ze al bij de robotopdracht.

Ik loop de code regel voor regel na en noem bij elke regel de waarden van `prijzen`, `laagste` en `prijs` hardop. Haken leerlingen af (ze kijken weg of kunnen het vakje niet meer noemen), dan stop ik, zet ik de klik terug en laat ik iemand zeggen wat er nu in het vakje staat.

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment antwoordt iedereen tegelijk en ga ik pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje; een tweede leerling herhaalt een goed antwoord in eigen woorden. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 10 | Hoe vaak krijgt `laagste` in de lus een nieuwe waarde? | B (2) | 1 | Slide 9 nog een keer, let alleen op het vakje `laagste` |
| 2 | 12 | Welke regel zegt alleen wat je wilt? | D (`sorted`) | 2 | Terug naar slide 11: "Zie je een stap die jij moet bedenken?" |
| 3 | 14 | Hoe of wat, vijf regels | H W W H W | 2 | Per regel hardop de vraag: "Bepaal ik de stappen?" |
| 4 | 15 | Het grootste cijfer van `[7, 5, 8]` op twee manieren | Lus en `max(cijfers)` | 3 | De lus samen op het bord, zin voor zin uit slide 9 |

Wat de foute antwoorden betekenen:

- Moment 1, antwoord D (6): de leerling telt elke ronde van de lus, ook als `laagste` gelijk blijft. Antwoord C (4): telt de rondes waarin er een vergelijking nieuw was, niet de verandering. Antwoord A (1): mist 9 of 6.
- Moment 2, antwoord A of C: de leerling kiest een regel die een teller verandert; dat zijn stappen, dus hoe. Antwoord B: `for` is een stap in een lus.
- Moment 3: wie `grootste = max(cijfers)` als H aanmerkt, ziet de toekenning (`=`) als de opdracht. Dat klopt voor de regel als geheel; vraag wie de lus bedenkt. De vraag is: wie beslist over de stappen om het grootste te vinden?
- Moment 4: wie `max()` niet kent, krijgt hem op de slide; er is geen vergelijking met sorteren nodig. Wie bij de lus `grootste = 0` begint, klopt voor positieve cijfers, maar de vaste aanpak uit D1.14 is `cijfers[0]`.

**Begeleide inoefening.** Slide 14: ik doe regel 1 voor (hardop: "Ik bepaal de stappen zelf: lus, teller. Dus hoe."), regel 2 en 3 doen we samen, 4 en 5 doet de leerling. Slide 15: ik doe niets voor. Iedereen schrijft eerst zelf, ik loop rond en kijk wie de lus goed opbouwt.

## Zelfstandig werken

**Slide 16, 10 minuten.** Begin pas als moment 3 en 4 goed gingen. Gingen ze niet goed, bespreek dan eerst de regels van slide 14 klassikaal verder en kort het zelfstandig werken in.

De instructie telt mee in de tien minuten en staat ook op de slide:

- Wat: havo opdracht 1, 2a en 2b; vwo opdracht 1 en 2.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: tien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat huiswerk heet, doe je thuis.
- Klaar: opdracht 5.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 1 | vastzetting | Hoe of wat? Zes regels beoordelen, op papier | in de les | in de les | 3 |
| 2a, 2b | vastzetting | Totaal en kleinste op twee manieren, in Python (computer opstarten telt 2 min) | in de les | in de les | 6 havo, 5 vwo |
| 2c | verdieping | Gemiddelde met `sum` en `len` | huiswerk | in de les | 2 |
| 3 | verdieping | Een voorbeeld uit het dagelijks leven (recept en menukaart) | huiswerk | huiswerk | 5 |
| 4 | verdieping | Voor- en nadelen van het verbergen van het hoe | skip | huiswerk | 7 |
| 5 | synthese | Een lus in een functie stoppen (extra) | extra | extra | 8 |

Huiswerk: havo ongeveer 10 minuten (3 en 2c), vwo ongeveer 15 minuten (3 en 4). Opdracht 2 heeft een computer nodig (bijvoorbeeld Thonny); wie geen computer heeft, schrijft de code op papier. Wie bij moment 3 of 4 fout had, werkt de eerste minuten met mij aan opdracht 1 en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 1 vraag ik "Waar zie je dat?" en bij opdracht 2 "Hoe weet je dat je lus klopt?".

## Afsluiting (exit-ticket)

**Slide 17, 5 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Wat is een paradigma? Één zin. (doel 1)
2. `kleinste = min(getallen)`: zegt dit hoe of wat? Leg uit. (doel 2)
3. Schrijf op twee manieren op hoeveel getallen in `getallen` zitten: één met een lus, één zonder lus. (doel 3; antwoord: teller in een `for` en `len(getallen)`)
4. Wat snap je nog niet helemaal?

Na de les sorteer ik de briefjes en noteer ik per antwoord het percentage. Vraag 1: goed … %, "een programmeertaal" … %, anders … %. Vraag 2: wat … %, hoe … %. Vraag 3: beide goed … %, alleen de lus … %, alleen `len` … %. Is minder dan 80% goed bij vraag 1, dan begin ik J1.2 met de zin "Een paradigma is een manier van denken, geen taal". Is minder dan 80% goed bij vraag 2 of 3, dan begin ik met één extra regel hoe of wat op het bord.

Slide 18 is de vooruitblik: in de volgende les kijken we naar een paradigma waarin een functie nooit iets verandert.

## Differentiatie havo/vwo

- **Havo:** nadruk op herkennen (opdracht 1, vastzetting) en zelf schrijven in twee vormen (2a en 2b, vastzetting). Opdracht 3 (verdieping) als huiswerk.
- **Vwo:** opdracht 2c (gemiddelde, verdieping) en opdracht 4 (verdieping): het declaratieve voordeel dat de taal een slimmer hoe mag kiezen (denk aan sorteren uit B1.4 tot B1.6), en het nadeel dat je geen controle hebt.
- **Sneller klaar (beide):** opdracht 5 (synthese): stop je lus in een functie en zie dat de aanroep daardoor "wat" zegt.
- **Meer steun nodig:** opdracht 1 samen met een buur, en bij 2 de lus uit slide 9 overnemen.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Paradigma | paradigma | Een manier van denken over programma's | Imperatief, functioneel | Python of Thonny |
| Imperatief | imperatief | Jij bedenkt de stappen en de toestand verandert | Een `for`-lus met `totaal = totaal + cijfer` | `min(prijzen)` |
| Declaratief | declaratief | Jij zegt wat je wilt, de taal bedenkt hoe | `sorted(namen)` | `teller = teller + 1` |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Declaratief betekent dat er geen stappen zijn | Een leerling zegt "min() doet het gewoon" | Slide 11: eerst voorspellen, dan laten zien dat de lus er nog is | Slide 11: de lus zit er nog steeds, jij schrijft hem alleen niet | Hypothese |
| Een paradigma is een programmeertaal | Exit-ticket vraag 1 | Slide 13: "Python kan meerdere paradigma's" | Begin J1.2 met "Een paradigma is een manier van denken, geen taal" | Hypothese |
| `x = min(l)` is imperatief want er staat `=` | Moment 3, regel 3 | Steeds vragen: "Wie bedenkt de stappen?" | De toekenning bewaart alleen het antwoord. De grens is een glijdende schaal, geen scherpe lijn | Hypothese |
| Declaratief is altijd beter (korter) | Opdracht 4 | Slide 13: de grens is een glijdende schaal | Opdracht 4b: je kunt niet ingrijpen in de stappen; soms wil je dat wel | Hypothese |

Over de indeling: leerboeken verdelen de paradigma's niet allemaal hetzelfde. Ik volg de gangbare tweedeling: imperatief (met objectgeoriënteerd daarbovenop) tegenover declaratief (functioneel en logisch) (bron: Examenprogramma informatica havo/vwo (examenblad.nl), subdomein J; H.C. Cunningham, Exploring Languages with Interpreters and Functional Programming, h. 2, https://examenblad.nl/2021/vwo/documenten/examenprogramma-informatica-havo-vwo, geraadpleegd 2026-12-08).

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- J1.1` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md) en [antwoorden](antwoorden.md).
- Wisbordjes en stiften, papier voor de robotopdracht (dient het ontdekken van hoe en wat, doel 2), briefjes voor het exit-ticket.
- Computers met Python 3.11 of nieuwer (bijvoorbeeld Thonny) voor opdracht 2. Er worden in deze les geen foutmeldingen getoond.
- Slide 6 en 9 zijn click-driven: bedien ze in het venster dat de klas ziet.
