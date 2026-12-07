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

**Aanname.** Ik bouw alleen J1.1 tot en met J1.3. Over J1.4 (recursie), J1.5 en J1.6 (objecten), J1.7 (een probleem in drie paradigma's) en J2 neem ik aan dat ze de vier namen van slide 12 (imperatief, functioneel, objectgeoriënteerd, logisch) en de woorden "toestand", "hoe" en "wat" van deze les als bekend gebruiken. De les belooft alleen J1.2 als volgende les.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. in eigen woorden uitleggen wat een programmeerparadigma is, en het verschil tussen imperatief (jij zegt hoe, de toestand verandert stap voor stap) en declaratief (jij zegt wat je wilt);
2. van een regel Python bepalen of hij zegt hoe of zegt wat, en dat motiveren;
3. dezelfde opdracht in Python op twee manieren oplossen: met een lus en met een ingebouwde functie.

Waarom dit ertoe doet: wie maar één manier van denken kent, lost elk probleem met dezelfde gereedschappen op. Met meer paradigma's kies je bewust, en lees je andermans programma's ook als ze er anders uitzien.

De doelen komen op slide 7, na de ontdekking. De leerlingen ervaren eerst zelf dat je een opdracht op twee manieren kunt geven. Daarna krijgt dat namen.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over een totaal in een lus | Schrijft een letter, steekt op |
| 0:04 | Ontdekken | 3, 4, 5, 6 | Robotopdracht, daarna de slimme assistent, dan de animatie | Schrijft stappen, voert een buurman uit, schrijft één zin |
| 0:13 | Leerdoelen | 7 | Benoemt de drie doelen en het waarom | Luistert |
| 0:14 | Uitleg stap 1 en voordoen | 8 | Denkt hardop bij de lus, noemt toestand en imperatief | Zegt mee wat er in het vakje staat |
| 0:19 | Controle 1 | 9 | Wisbordvraag | Schrijft, steekt op |
| 0:20 | Uitleg stap 2 | 10 | Laat `min()` zien, onthult de verborgen lus | Voorspelt, kijkt |
| 0:23 | Controle 2 | 11 | Wisbordvraag | Schrijft, steekt op |
| 0:24 | Uitleg stap 3 | 12 | Noemt paradigma en de vier namen | Luistert, stelt vragen |
| 0:27 | Begeleide inoefening, controle 3 | 13 | Eén regel voordoen, de rest samen | Schrijft H of W per regel, houdt het rijtje omhoog |
| 0:31 | Begeleide inoefening, controle 4 | 14 | Opgave op twee manieren, laat loslaten | Schrijft lus en `max` op papier |
| 0:35 | Zelfstandig werken | 15 | Loopt rond | Werkblad, eigen route |
| 0:45 | Afsluiting | 16, 17 | Exit-ticket, vooruitblik | Vult briefje in |

Optelling: 4 + 9 + 1 + 5 + 1 + 3 + 1 + 3 + 4 + 4 + 10 + 5 = 50 minuten.

Loopt de les uit: sla de tweede helft van slide 13 over (snippet 4 en 5) en kort het zelfstandig werken in tot opdracht 1 en 2a; de rest wordt huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Eén ophaalvraag uit D1.14: een lus die een totaal opbouwt over `[7, 5, 8]`. Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: C (20).
- Wie A (8) kiest, ziet alleen het laatste element: het totaal wordt niet opgeteld maar overschreven.
- Wie D (0) kiest, denkt dat het vakje `totaal` na de lus weer leeg is.
- Wie B (15) rekent fout; vraag dan om de spoortabel van D1.7.

Vervolgvraag mondeling: "Hoe vaak krijgt `totaal` een nieuwe waarde?" Drie keer. Zet het woord "vakje verandert" op het bord: dat heb ik straks nodig voor "toestand".

## Uitleg in kleine stappen

Nieuw en zonder eerdere uitleg: de ingebouwde functies `min` (slide 10), `sorted` (slide 11 en 13), `max` (slide 14), `sum` en `len` (werkblad; `len` is bekend uit D1.13). D1.14 liet `min`, `max` en `sum` bewust weg. Zeg bij elk één zin wat het doet voor je de vraag stelt; het is geen nieuwe stof maar een voorbeeld van "wat".

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5, 6 | Je kunt een opdracht geven als stappen (hoe) of als wens (wat) | Nog geen namen |
| 1 | 8 | Imperatief: stappen die de toestand veranderen | Geen declaratief, geen andere paradigma's |
| 2 | 10 | Declaratief: jij zegt wat, de taal bedenkt hoe | Geen eigen declaratieve talen, geen SQL |
| 3 | 12 | Een paradigma is een manier van denken over programma's; er zijn er meer dan twee | Geen uitleg van functioneel, objectgeoriënteerd en logisch: elk krijgt een eigen les |

**Ontdekken (slide 3 tot en met 6, 9 minuten).**

1. Slide 3 (3 minuten). Tweetallen schrijven op papier de stappen voor een domme robot die de laagste van zes prijzen moet vinden (14, 9, 21, 6, 17, 11). De robot ziet één prijs tegelijk en kan één getal onthouden. Daarna wisselen tweetallen van papier. Het andere tweetal voert de stappen uit op een nieuwe rij (8, 3, 12, 5, 9, 4; antwoord 3). Dit is de vondst: precies zeggen hoe is moeilijk, en een onduidelijke stap loopt vast.
2. Slide 4 (2 minuten). "Nu heb je een slimme assistent. Je mag één zin zeggen." Iedereen schrijft de zin op het wisbordje. Verwachte zin: "Geef de laagste prijs." Ik laat twee zinnen zien.
3. Slide 5 (2 minuten). De animatie zet beide manieren naast elkaar. Voor de laatste klik vraag ik: "Wat denk je dat de slimme assistent antwoordt?" (6).
4. Slide 6 (2 minuten). Eén leerling zegt het verschil in eigen woorden. Dan pas: hoe of wat.

Ik zeg tot slide 6 de woorden imperatief, declaratief en paradigma niet.

## Voordoen (hardop denken)

**Slide 8, 5 minuten.** Eén klik per denkstap, lijst `[14, 9, 21, 6, 17, 11]`. De rechterkant van de slide toont de vakjes `prijzen`, `laagste` en `prijs`.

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

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment antwoordt iedereen tegelijk en ga ik pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Hoe vaak krijgt `laagste` in de lus een nieuwe waarde? | B (2) | 1 | Slide 8 nog een keer, let alleen op het vakje `laagste` |
| 2 | 11 | Welke regel zegt alleen wat je wilt? | D (`sorted`) | 2 | Terug naar slide 10: "Zie je een stap die jij moet bedenken?" |
| 3 | 13 | Hoe of wat, vijf regels | H W W H W | 2 | Per regel hardop de vraag: "Bepaal ik de stappen?" |
| 4 | 14 | Het grootste cijfer van `[7, 5, 8]` op twee manieren | Lus en `max(cijfers)` | 3 | De lus samen op het bord, zin voor zin uit slide 8 |

Wat de foute antwoorden betekenen:

- Moment 1, antwoord D (6): de leerling telt elke ronde van de lus, ook als `laagste` gelijk blijft. Antwoord C (4): telt de rondes waarin er een vergelijking nieuw was, niet de verandering. Antwoord A (1): mist 9 of 6.
- Moment 2, antwoord A of C: de leerling kiest een regel die een teller verandert; dat zijn stappen, dus hoe. Antwoord B: `for` is een stap in een lus.
- Moment 3: wie `grootste = max(cijfers)` als H aanmerkt, ziet de toekenning (`=`) als de opdracht. Dat klopt voor de regel als geheel; vraag wie de lus bedenkt. De vraag is: wie beslist over de stappen om het grootste te vinden?
- Moment 4: wie `max()` niet kent, krijgt hem op de slide; er is geen vergelijking met sorteren nodig. Wie bij de lus `grootste = 0` begint, klopt voor positieve cijfers, maar de vaste aanpak uit D1.14 is `cijfers[0]`.

**Begeleide inoefening.** Slide 13: ik doe regel 1 voor (hardop: "Ik bepaal de stappen zelf: lus, teller. Dus hoe."), regel 2 en 3 doen we samen, 4 en 5 doet de leerling. Slide 14: ik doe niets voor. Iedereen schrijft eerst zelf, ik loop rond en kijk wie de lus goed opbouwt.

## Zelfstandig werken

**Slide 15, 10 minuten.** Alleen starten als moment 3 en 4 goed gingen. Anders eerst de regels van slide 13 klassikaal verder bespreken en de tijd voor zelfstandig werken inkorten.

| Opdracht | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- |
| 1 | Hoe of wat? Zes regels beoordelen, op papier | in de les | in de les | 3 |
| 2a, 2b | Totaal en kleinste op twee manieren, in Python (computer opstarten telt 2 min) | in de les | in de les | 6 havo, 5 vwo |
| 2c | Gemiddelde met `sum` en `len` | huiswerk | in de les | 2 |
| 3 | Een voorbeeld uit het dagelijks leven (recept en menukaart) | huiswerk | huiswerk | 5 |
| 4 | Voor- en nadelen van het verbergen van het hoe | skip | huiswerk | 7 |
| 5 | Een lus in een functie stoppen (extra) | extra | extra | 8 |

Huiswerk: havo ongeveer 10 minuten (3 en 2c), vwo ongeveer 15 minuten (3 en 4). Opdracht 2 heeft een computer nodig (bijvoorbeeld Thonny); wie geen computer heeft, schrijft de code op papier.

## Afsluiting (exit-ticket)

**Slide 16, 5 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Wat is een paradigma? Één zin. (doel 1)
2. `kleinste = min(getallen)`: zegt dit hoe of wat? Leg uit. (doel 2)
3. Schrijf op twee manieren op hoeveel getallen in `getallen` zitten: één met een lus, één zonder lus. (doel 3; antwoord: teller in een `for` en `len(getallen)`)
4. Wat snap je nog niet helemaal?

Na de les sorteer ik de briefjes op vraag 1. Als veel leerlingen alleen "een soort programmeertaal" schrijven, begin ik J1.2 met de zin "Een paradigma is een manier van denken, geen taal".

Slide 17 is de vooruitblik: in de volgende les kijken we naar een paradigma waarin een functie nooit iets verandert.

## Differentiatie havo/vwo

- **Havo:** nadruk op herkennen (opdracht 1) en zelf schrijven in twee vormen (2a en 2b). Opdracht 3 als huiswerk.
- **Vwo:** opdracht 2c (gemiddelde) en opdracht 4: het declaratieve voordeel dat de taal een slimmer hoe mag kiezen (denk aan sorteren uit B1.4 tot B1.6), en het nadeel dat je geen controle hebt.
- **Sneller klaar (beide):** opdracht 5: stop je lus in een functie en zie dat de aanroep daardoor "wat" zegt.
- **Meer steun nodig:** opdracht 1 samen met een buur, en bij 2 de lus uit slide 8 overnemen.

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| Declaratief betekent dat er geen stappen zijn | "min() doet het gewoon" | Slide 10: de lus zit er nog steeds, jij schrijft hem alleen niet |
| Een paradigma is een programmeertaal | Exit-ticket vraag 1 | Python kan meerdere paradigma's: slide 12 |
| `x = min(l)` is imperatief want er staat `=` | Moment 3 | De vraag is wie de stappen bedenkt; de toekenning zelf bewaart alleen het antwoord. De grens is een glijdende schaal, geen scherpe lijn |
| Declaratief is altijd beter (korter) | Opdracht 4 | Je kunt niet ingrijpen in de stappen; soms wil je dat wel |

Over de indeling: leerboeken verdelen de paradigma's niet allemaal hetzelfde. Ik volg de gangbare tweedeling: imperatief (met objectgeoriënteerd daarbovenop) tegenover declaratief (functioneel en logisch). nakijken: of het examenprogramma of de schoolmethode een andere indeling hanteert.

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- J1.1` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md) en [antwoorden](antwoorden.md).
- Wisbordjes en stiften, papier voor de robotopdracht, briefjes voor het exit-ticket.
- Computers met Python 3.11 of nieuwer (bijvoorbeeld Thonny) voor opdracht 2. Er worden in deze les geen foutmeldingen getoond.
- Slide 5 en 8 zijn click-driven: bedien ze in het venster dat de klas ziet.
