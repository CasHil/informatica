# Lesplan J1.1: Programmeerparadigma's: verschillende manieren van programmeren

Leg een domme robot uit hoe hij de laagste prijs vindt. Dat kost een hele lijst stappen, en een ander tweetal loopt er vast op. Vraag het nu aan een slimme assistent. Eén zin is genoeg. De leerlingen ontdekken zo dat je een computer kunt vertellen hóé hij iets moet doen, of alleen wát je wilt hebben. Daarna schrijven ze hetzelfde programma op die twee manieren.

| | |
| --- | --- |
| **Code** | J1.1 |
| **Domein** | J Programmeerparadigma's, subdomein J1 Alternatief paradigma |
| **Eindtermen** | J1 (van minstens één extra paradigma de kenmerken beschrijven: wat is een paradigma, imperatief tegenover declaratief) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | geen (eerste les van thema J); kern: D1.14 Door een lijst lopen |
| **Volgende les** | J1.2 Functioneel programmeren: functies zonder bijwerkingen |
| **Voorkennis** | `for` over een lijst, een totaal dat groeit, het grootste of kleinste zoeken met een onthouden waarde (D1.14); variabelen als vakjes (D1.2); functies met `return` (D1.11); het woord toestand uit B3.1 (wordt hier opnieuw uitgelegd, dus niet nodig) |

**Aansluiting op de buurlessen.** Dit is de eerste les van thema J. Latere lessen gebruiken de vier namen van slide 13 (imperatief, functioneel, objectgeoriënteerd, logisch) en de woorden toestand, hoe en wat uit deze les.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. in eigen woorden **uitleggen** wat een programmeerparadigma is (begrijpen). Je laat het zien in één zin.
2. van een regel Python **bepalen** of hij zegt hoe (imperatief: jij bedenkt de stappen en de toestand verandert) of wat (declaratief: jij zegt wat je wilt) (toepassen). Je laat het zien met H of W en één reden.
3. dezelfde opdracht in Python op twee manieren **oplossen** (toepassen). Je laat het zien met een versie met een lus en een versie met een ingebouwde functie.

De doelen komen op slide 8, nadat de klas zelf heeft ervaren dat je een opdracht op twee manieren kunt geven.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 en 3 | Wisbordvraag over een totaal in een lus, overzicht van het thema | Schrijft een letter op |
| 0:04 | Ontdekken | 4 tot 7 | Robotopdracht, slimme assistent, animatie | Schrijft stappen, voert die van een ander tweetal uit, schrijft één zin |
| 0:13 | Leerdoelen | 8 | Noemt de drie doelen | Luistert |
| 0:14 | Voordoen | 9 en 10 | Loopt de lus hardop na, noemt toestand en imperatief, wisbordvraag | Zegt mee wat er in het vakje staat |
| 0:20 | Uitleg: declaratief | 11 en 12 | Laat `min()` zien en de lus erachter, wisbordvraag | Voorspelt, schrijft een letter op |
| 0:24 | Uitleg: paradigma | 13 | Noemt de vier paradigma's | Zegt de namen na |
| 0:27 | Begeleide inoefening | 14 en 15 | Doet één regel voor, laat dan los | Schrijft H of W, schrijft een lus en `max` |
| 0:35 | Zelfstandig werken | 16 | Loopt rond | Werkblad, eigen route |
| 0:45 | Afsluiting | 17 en 18 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 9: 5 minuten, waarin de klas hardop meezegt.

> **Loopt de les uit?** Laat regel 4 en 5 van slide 14 weg en beperk het zelfstandig werken tot opdracht 1 en 2a; de rest wordt huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slides 2 tot 3, 4 minuten.** Ophaalvraag uit D1.14: wat print een lus die een totaal opbouwt over `[7, 5, 8]`? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: C (20).
- A (8): ziet alleen het laatste getal; het totaal wordt overschreven in plaats van opgeteld.
- B (15): rekent fout; laat de spoortabel uit D1.7 maken.
- D (0): denkt dat `totaal` na de lus weer leeg is.

Vraag daarna: "Hoe vaak krijgt `totaal` een nieuwe waarde?" Drie keer. Zet "vakje verandert" op het bord; dat heb je straks nodig voor het woord toestand.

Tweede vraag, mondeling (B1.2): "Je zoekt een getal dat niet in een lijst van 500 getallen staat. Hoeveel vergelijkingen doet lineair zoeken?" Goed: 500. Slide 3 toont in een minuut het thema: steeds hetzelfde soort probleem, met een andere manier van denken.

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 4 tot 7 | Een opdracht kan als stappen (hoe) of als wens (wat) | Nog geen namen |
| 1 | 9 | Imperatief: stappen die de toestand veranderen | Nog geen declaratief |
| 2 | 11 | Declaratief: jij zegt wat, de taal bedenkt hoe | Geen SQL of andere declaratieve talen |
| 3 | 13 | Een paradigma is een manier van denken; er zijn er meer dan twee | Geen uitleg van functioneel, objectgeoriënteerd en logisch: die krijgen elk een eigen les |

`min`, `max`, `sum` en `sorted` zijn nieuw; in D1.14 komen ze nog niet voor. Zeg bij elk in één zin wat het doet voordat je er een vraag over stelt.

**Slide 4, 3 minuten.** Tweetallen schrijven de stappen voor een domme robot die de laagste van zes prijzen zoekt (14, 9, 21, 6, 17, 11). De robot ziet één prijs tegelijk en kan één getal onthouden. Daarna wisselen tweetallen van papier en voeren de stappen van de ander uit op een nieuwe rij (8, 3, 12, 5, 9, 4; goed: 3).

Zo merken ze dat precies zeggen hoe moeilijk is: een onduidelijke stap loopt vast.

**Slide 5, 2 minuten.** "Nu heb je een slimme assistent en mag je één zin zeggen." Iedereen schrijft de zin op het wisbordje, bijvoorbeeld "Geef de laagste prijs." Laat er twee zien.

**Slide 6, 2 minuten.** De animatie zet beide manieren naast elkaar. Vraag voor de laatste klik: "Wat antwoordt de assistent?" (6). Laat de klas letten op het vakje links: wanneer verandert het, en wie bedenkt de stappen?

**Slide 7, 2 minuten.** Een leerling zegt het verschil in eigen woorden. Dan pas de namen hoe en wat. Zeg tot hier de woorden imperatief, declaratief en paradigma niet.

**Slide 11, 3 minuten.** Laat voorspellen wat `min(prijzen)` geeft en laat dan zien dat dezelfde lus als op slide 9 erachter zit. Jij schrijft hem alleen niet meer zelf.

**Slide 13, 3 minuten.** Een paradigma is een manier van denken over programma's, geen taal: Python kan er meer dan één. Noem de vier namen met één zin per paradigma. Zeg erbij dat de grens tussen hoe en wat geleidelijk is. Stel daarna moment 3 op het wisbordje: "Is Python een paradigma, ja of nee?" (Nee: Python is een taal, een paradigma is een manier van denken.)

## Voordoen (hardop denken)

**Slide 9, 5 minuten.** Eén klik per denkstap, met de lijst `[14, 9, 21, 6, 17, 11]`. Rechts staan de vakjes `prijzen`, `laagste` en `prijs`.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Eerst maakt Python het vakje `prijzen` met de hele lijst." |
| 2 | "De eerste prijs is voorlopig de laagste: `laagste` krijgt 14." |
| 3 | "`prijs` is 14. Lager dan 14? Nee. Er verandert niets." |
| 4 | "`prijs` is 9. Lager dan 14? Ja. `laagste` wordt 9." |
| 5 | "21: niet lager. Het vakje blijft 9." |
| 6 | "6: lager dan 9. `laagste` wordt 6." |
| 7 | "17: niet lager. Blijft 6." |
| 8 | "11: niet lager. Blijft 6." |
| 9 | "De lus is klaar. `print` laat zien wat er in het vakje staat: 6." |

Zeg na klik 9: "Alle vakjes samen op een bepaald moment heten de toestand van het programma. Een programma dat bestaat uit opdrachten die de toestand veranderen, heet imperatief." Kan de klas het vakje niet meer noemen, zet de klik dan terug en laat iemand zeggen wat erin staat.

## Begeleide inoefening en controle van begrip

**Slides 14 tot 15, 8 minuten.** Op slide 14 doe je regel 1 voor: "Ik bepaal de stappen zelf: lus en print. Dus hoe." Regel 2 en 3 doe je samen met de klas op wisbordjes; help met een vraag ("Wie bedenkt de stappen?"), niet met het antwoord. Regel 4 en 5 doet iedereen alleen. Op slide 15 schrijft iedereen beide manieren op papier.

Iedereen antwoordt tegelijk op het wisbordje. Wacht drie seconden en kies de beurt met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 10 | Hoe vaak krijgt `laagste` in de lus een nieuwe waarde? | B (2) | 1 | Slide 9 nog eens; let alleen op `laagste` |
| 2 | 12 | Welke regel zegt alleen wat je wilt? | D (`sorted`) | 2 | Terug naar slide 11: "Zie je een stap die jij moet bedenken?" |
| 3 | 13 | Is Python een paradigma, ja of nee? | Nee | 1 | Slide 13: Python is een taal; in Python kun je op meer manieren denken |
| 4 | 14 | Hoe of wat, vijf regels | H W W H W | 2 | Vraag per regel hardop: "Bepaal ik de stappen?" |
| 5 | 15 | Het grootste cijfer van `[7, 5, 8]` op twee manieren | Een lus en `max(cijfers)` | 3 | Schrijf de lus samen op het bord, zin voor zin zoals op slide 9 |

- Moment 1, D (6): telt elke ronde, ook als `laagste` gelijk blijft. C (4): telt rondes in plaats van veranderingen. A (1): mist 9 of 6.
- Moment 2, A of C: hier bedenk jij zelf een stap (een teller klaarzetten of ophogen), dus hoe. Let niet op het `=`-teken: `rij = sorted(prijzen)` heeft dat ook en is toch wat. B: `for` is een stap in een lus.
- Moment 3, Ja: de leerling verwart een programmeertaal met een manier van denken.
- Moment 4: wie `grootste = max(cijfers)` als H ziet, kijkt naar de `=`. Vraag: "Wie bedenkt hoe je het grootste vindt?"
- Moment 5: wie `grootste = 0` als begin neemt, klopt hier, maar de vaste aanpak uit D1.14 is `cijfers[0]`.

## Zelfstandig werken

**Slide 16, 10 minuten.** Begin pas als moment 4 en 5 goed gingen; bespreek anders eerst de regels van slide 14 verder. Zeg de zes punten:

1. Wat: havo opdracht 1, 2a en 2b; vwo opdracht 1 en 2.
2. Hoe: alleen; de eerste twee minuten zonder hulp.
3. Hoe lang: tien minuten, met de timer.
4. Hulp: eerst je buur, dan jij.
5. Het werk: jij kijkt mee. Wat niet af komt, is huiswerk.
6. Klaar: opdracht 5.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | vastzetting | Zes regels: hoe of wat, op papier | in de les | in de les |
| 2a, 2b | vastzetting | Totaal en kleinste op twee manieren, in Python | in de les | in de les |
| 2c, 2d | verdieping | Gemiddelde met `sum` en `len` | huiswerk | in de les |
| 3 | verdieping | Hoe en wat in het dagelijks leven (recept of restaurant) | huiswerk | huiswerk |
| 4 | verdieping | Voor- en nadelen van een verborgen hoe | niet | huiswerk |
| 5 | synthese | Een lus in een functie zetten | extra | extra |

Huiswerk: havo ongeveer 10 minuten, vwo ongeveer 15 minuten. Opdracht 2 heeft een computer nodig; zonder computer schrijft de leerling de code op papier. Begin bij wie fout zat bij moment 4 of 5 en vraag: "Waar zie je dat?" of "Hoe weet je dat je lus klopt?"

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Vier vragen op een briefje, met naam, inleveren bij de deur:

1. Wat is een paradigma? Eén zin. (doel 1; een manier van denken over programma's, geen programmeertaal)
2. `kleinste = min(getallen)`: zegt dit hoe of wat? Leg uit. (doel 2; wat, want de taal bedenkt hoe)
3. Schrijf op twee manieren hoeveel getallen er in `getallen` zitten: met een lus en zonder lus. (doel 3; een teller in een `for`-lus, en `len(getallen)`)
4. Wat snap je nog niet helemaal?

Na de les: vraag 1 goed … %, "een programmeertaal" … %. Vraag 2 goed … %, "hoe, want er staat `=`" … %. Vraag 3 goed … %, teller niet op 0 … %. Is minder dan 80% goed bij vraag 1, begin J1.2 dan met: "Een paradigma is een manier van denken, geen taal." Is minder dan 80% goed bij vraag 2 of 3, begin J1.2 met één extra regel hoe of wat op het bord.

**Slide 18, 1 minuut.** Vooruitblik: volgende les een paradigma waarin een functie nooit iets verandert.

## Differentiatie havo/vwo

- **Havo:** herkennen (opdracht 1) en zelf schrijven in twee vormen (2a en 2b). Opdracht 3 als huiswerk.
- **Vwo:** ook 2c en 2d, en opdracht 4: de taal mag een slimmer hoe kiezen, maar jij kunt niet ingrijpen.
- **Extra (beide):** opdracht 5: een lus in een functie, zodat de aanroep wat zegt.
- **Meer steun:** opdracht 1 samen met een buur; bij opdracht 2 de lus van slide 9 overnemen.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Paradigma | paradigma | Een manier van denken over programma's | Imperatief, functioneel | Python of Thonny |
| Imperatief | imperatief | Jij bedenkt de stappen en de toestand verandert | Een `for`-lus met `totaal = totaal + cijfer` | `min(prijzen)` |
| Declaratief | declaratief | Jij zegt wat je wilt, de taal bedenkt hoe | `sorted(namen)` | `teller = teller + 1` |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Wie zegt wat hij wil, hoeft geen stappen te bedenken: de computer snapt wel wat je bedoelt | "min() doet het gewoon" | Slide 11: eerst voorspellen, dan de lus erachter laten zien | De lus is er nog, jij schrijft hem alleen niet | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 2 (Pea, 1986) |

Leerboeken delen de paradigma's niet allemaal hetzelfde in. Deze les volgt de gangbare tweedeling: imperatief (met objectgeoriënteerd) tegenover declaratief (functioneel en logisch) (bron: Examenprogramma informatica havo/vwo (examenblad.nl), subdomein J; H.C. Cunningham, Exploring Languages with Interpreters and Functional Programming, h. 2, https://examenblad.nl/2021/vwo/documenten/examenprogramma-informatica-havo-vwo, geraadpleegd 2026-12-08).

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, papier voor de robotopdracht, briefjes voor het exit-ticket.
- Computers met Python 3.11 of nieuwer, bijvoorbeeld met Thonny, voor opdracht 2.
- Slide 6 en 9 hebben een animatie. Bedien ze in het venster dat de klas ziet, niet in de presentatorweergave.
