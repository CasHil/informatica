# Lesplan D1.4: Rekenen en expressies

| | |
| --- | --- |
| **Code** | D1.4 |
| **Domein** | D Programmeren, subdomein D1 Ontwikkelen |
| **Eindtermen** | D1 (programmacomponenten ontwikkelen in een imperatieve taal: rekenen met expressies) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D1.3 Invoer en datatypes |
| **Volgende les** | D1.5 Keuzes maken met if en else |
| **Voorkennis** | variabelen als vakjes, `x = x + 1` met "eerst rechts uitrekenen" (D1.2); `input()` geeft tekst, de types `str`, `int` en `float`, omzetten met `int()` en `float()`, `+` telt getallen op (D1.3); de rekenvolgorde uit de wiskundeles (onderbouw) |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. de uitkomst voorspellen van een som met `+`, `-`, `*`, `/`, `//`, `%` en `**`, en daarbij zeggen of het een heel getal of een kommagetal is;
2. een expressie met meerdere tekens stap voor stap uitrekenen in de volgorde van Python, en haakjes zetten om die volgorde te veranderen;
3. `//` en `%` gebruiken om een aantal te verdelen in hele keren en een rest, zoals minuten in uren en minuten.

Waarom dit ertoe doet: elk programma rekent. Een prijs met korting, een score, de tijd die nog over is. Python rekent precies volgens vaste regels en doet wat er staat, niet wat je bedoelt. Wie de regels kent, schrijft sommen die kloppen, en ziet waarom een gemiddelde van 7, 8 en 6 ineens 17 is.

De doelen komen op slide 6, na de puzzel met de filmmarathon. Dat is een bewuste keuze: de leerlingen hebben "hoe vaak past het" en "wat blijft over" dan zelf nodig gehad, daarna krijgen die twee hun teken.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Vraag over `input()` en `int()`, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4, 5 | Puzzel, laat zien wat `/` doet, daarna de balk | Rekent uit het hoofd, legt uit hoe, voorspelt |
| 0:11 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:12 | Controle van begrip | 7 | Wisbordvraag over `//` en `%` | Schrijft, steekt op |
| 0:14 | Uitleg stap 2 | 8 | Vier sommen, eerst voorspellen | Schrijft per som een voorspelling |
| 0:17 | Uitleg stap 3 | 9, 10, 11 | Keer en macht, daarna de volgorde | Zegt de uitkomsten, kiest 20 of 14, zegt welk stuk eerst komt |
| 0:23 | Voordoen | 12, 13 | Rekent het gemiddelde uit, denkt hardop | Kijkt, zegt mee vanaf de tweede som |
| 0:27 | Controle van begrip | 14 | Wisbordvraag | Schrijft, steekt op |
| 0:28 | Uitleg stap 4 | 15 | Een expressie wordt eerst één waarde | Voorspelt wat er in het vakje komt |
| 0:31 | Begeleide inoefening | 16 | 1a op het bord, daarna loslaten | Werkblad opdracht 1 |
| 0:36 | Zelfstandig werken | 17 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route, deels op de computer |
| 0:46 | Afsluiting | 18, 19 | Exit-ticket, vooruitblik | Vult briefje in |

De tijden tellen op tot 50 minuten: 3 + 8 + 1 + 2 + 3 + 6 + 4 + 1 + 3 + 5 + 10 + 4. De les is vol: zeven tekens, de volgorde en het woord expressie. Loopt hij uit, dan kort ik slide 15 in tot de eerste twee klikken en de zin "eerst uitrekenen, dan bewaren", en komt 1b van de begeleide inoefening te vervallen. Het zelfstandig werken en het exit-ticket kort ik niet in.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit D1.3. Je typt 7. Wat komt er op het scherm?

```python
tekst = input("Getal? ")
getal = int(tekst)
dubbel = getal + getal
print(dubbel)
```

Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (`14`).
- Wie A (`77`) kiest, slaat regel 2 over: zonder `int()` was het 77 geweest. Vraag: "Welk type zit er in het vakje getal?"
- Wie D (een foutmelding) kiest, haalt het door elkaar met tekst plus getal.
- Vervolgvraag, mondeling: "Welke som kan dit programma nog meer, behalve optellen?" Geen: tot nu toe kennen we alleen de plus.

Daarna de filmmarathon (slide 3): die haalt voorkennis van buiten de informaticales op. Iedereen kan 200 minuten omrekenen naar uren en minuten, en iedereen heeft op de basisschool gedeeld met rest.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Verdelen geeft twee antwoorden: hele keren en een rest (zelf ontdekt) | De tekens `//` en `%` komen pas bij de laatste twee klikken van slide 5 |
| 1 | 5 | `//` is "hoe vaak past het", `%` is "wat blijft over" | Geen negatieve getallen, geen delen door nul |
| 2 | 8 | `/` geeft altijd een kommagetal | Geen afrondverschillen, geen `round()` |
| 3 | 9, 10, 11 | Python rekent in een vaste volgorde: haakjes, machten, keer en delen, plus en min | Geen min voor een getal (`-3 ** 2`), geen machten achter elkaar |
| 4 | 15 | Een expressie wordt eerst één waarde, daarna pas wordt die bewaard of getoond | Geen `+=` in de uitleg (extra, werkblad opdracht 7) |

Slide 9 brengt geen idee maar twee tekens: keer is `*` en een macht is `**`. Het woord "expressie" valt pas op slide 15. Tot dan zeg ik "som".

**Ontdekken (slide 3 tot en met 5, 8 minuten).**

1. Slide 3. "Een filmmarathon duurt 200 minuten. Hoeveel uur en hoeveel minuten is dat?" Alleen, uit het hoofd, op het wisbordje. Daarna vraag ik twee leerlingen hoe ze het deden. Ik schrijf hun woorden op het bord: "hoe vaak past het" en "wat blijft over".
2. Slide 4. "Wat doet Python als ik 200 door 60 deel?" Eerst voorspellen, dan de klik: `3.3333333333333335`. Het klopt, maar het is niet het antwoord dat de klas gaf. Niemand zegt "de film duurt 3,33 uur".
3. Slide 5. De balk van 200 minuten. Klik 1 tot en met 3: steeds een heel uur eraf, ik vraag telkens "past er nog een in?". Klik 4: 20 over.
4. Nu pas de namen: klik 5 (`200 // 60` is 3) en klik 6 (`200 % 60` is 20).

Ik zeg tot klik 5 van slide 5 niets over `//` of `%`. Vragen die helpen: "Hoe wist je dat het geen 4 uur was?", "Wat doe je met die laatste 20?"

Over de 5 aan het eind van `3.3333333333333335`: dat is een afrondverschil van de computer. Wie ernaar vraagt, krijgt als antwoord dat de computer een kommagetal met een beperkt aantal cijfers bewaart. Meer niet.

## Voordoen (hardop denken)

**Slide 10, 3 minuten.** `2 + 3 * 4`. De klas kiest eerst op het wisbordje: 20 of 14. Elke stap is twee klikken: eerst licht het stuk op dat aan de beurt is, dan komt de kortere som eronder.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Ik lees niet van links naar rechts. Ik zoek het sterkste teken. Er staat een plus en een keer. Keer is sterker, dus 3 keer 4 is eerst aan de beurt." |
| 2 | "3 keer 4 is 12. Ik schrijf de som opnieuw op, met 12 op de plek van 3 keer 4. De rest blijft staan." |
| 3 | "Nog één teken over, de plus." |
| 4 | "2 plus 12 is 14. Wie 20 had, rekende van links naar rechts. Python doet dat niet, en bij wiskunde doe je het ook niet." |

**Slide 12, 2 minuten.** Ik wil het gemiddelde van mijn cijfers 7, 8 en 6 en typ `7 + 8 + 6 / 3`. Ik zeg bij elke stap dezelfde twee zinnen, zodat de leerlingen het patroon horen:

1. "Welk teken is het sterkst?"
2. "Wat komt ervoor in de plaats?"

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Welk teken is het sterkst? Ik zie twee plussen en een deelstreep. Delen gaat voor. Dus 6 gedeeld door 3 is eerst." |
| 2 | "Wat komt ervoor in de plaats? 2.0. Met een punt, want delen met één streep geeft altijd een kommagetal." |
| 3 | "Welk teken is het sterkst? Twee plussen, even sterk. Dan van links naar rechts: 7 plus 8." |
| 4 | "Wat komt ervoor in de plaats? 15." |
| 5 | "Nog één som over: 15 plus 2.0." |
| 6 | "17.0. Wacht. Kan het gemiddelde van een 7, een 8 en een 6 een 17 zijn? Nee. Python heeft precies gedaan wat er stond: alleen de 6 is door 3 gedeeld. Dat bedoelde ik niet." |

Dan vraag ik: "Wat moet er anders?" Een leerling zegt: eerst alles optellen, dan pas delen.

**Slide 13, 2 minuten.** Dezelfde som met haakjes: `(7 + 8 + 6) / 3`. Vanaf klik 3 zegt de klas de twee zinnen mee.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Welk teken is het sterkst? Er staan haakjes, en haakjes gaan voor alles. Binnen de haakjes staan twee plussen: van links naar rechts, dus 7 plus 8." |
| 2 | "Wat komt ervoor in de plaats? 15. De haakjes blijven staan, want er staat nog een som tussen." |
| 3 | "Nog steeds eerst de haakjes: 15 plus 6." |
| 4 | "21. Er staat nu één getal tussen de haakjes, dus de haakjes zijn niet meer nodig." |
| 5 | "Nog één som over: 21 gedeeld door 3." |
| 6 | "7.0. Dat is een gemiddelde waar ik in geloof. De getallen zijn hetzelfde als net, alleen de volgorde is anders. Met haakjes bepaal ik de volgorde." |

Ik benoem expliciet: bij twijfel zet je haakjes. Te veel haakjes is nooit fout.

## Begeleide inoefening en controle van begrip

Vijf momenten waarop iedereen antwoordt. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij moment 3 is een fout antwoord het begin van de uitleg en geldt die norm niet. Bij moment 2 geldt hij voor de rijen 1, 3 en 4; rij 2 is de verrassing.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Wat zijn `17 // 5` en `17 % 5`? | A (3 en 2) | 3 | Balk op het bord: `14 // 4` en `14 % 4` (3 en 2) |
| 2 | 8 | Voorspel `7 / 2`, `6 / 2`, `7 // 2` en `7 % 2` | 3.5, 3.0, 3 en 1 | 1 | Rij 2 fout is te verwachten: dat is de uitleg. Extra som op het wisbordje: wat print `print(10 / 5)`? (`2.0`) |
| 3 | 10 | Is `2 + 3 * 4` nu 20 of 14? | 14 | 2 | Niets: de animatie laat het zien |
| 4 | 14 | Wat is de uitkomst van `10 - 4 / 2`? | B (`8.0`) | 1, 2 | Samen op het bord uitschrijven, regel voor regel |
| 5 | 16 | De uitkomst van opdracht 1d: `1 + 2 ** 3 / 4` | `3.0` | 1, 2 | 1d samen op het bord |

**Begeleide inoefening (slide 16, 5 minuten), werkblad opdracht 1.** Vier sommen uitrekenen zoals Python: elke stap op een nieuwe regel, het stuk dat aan de beurt is onderstreept.

- 1a (`20 - 4 * 3`): ik schrijf de regels op het bord, de klas zegt voor (ik doe, jullie helpen).
- 1b (`(20 - 4) * 3`) en 1c (`17 // 5 + 17 % 5`): in tweetallen (wij doen).
- 1d (`1 + 2 ** 3 / 4`): alleen (jij doet).
- Na 1d op het wisbordje: de uitkomst.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord B (3.4 en 0): de leerling deelt gewoon, dat is `17 / 5`.
- Moment 1, antwoord C (2 en 3): de twee tekens zijn omgewisseld.
- Moment 1, antwoord D (3 en 5): `//` is begrepen, de rest nog niet. De rest is altijd kleiner dan het getal waardoor je deelt.
- Moment 2, rij 2, antwoord `3`: goed gerekend, het type vergeten. Dat is hier de uitleg: `/` geeft altijd een kommagetal.
- Moment 2, rij 3, antwoord `3.5` of `4`: `//` gelezen als gewoon delen, of afgerond. `//` telt hele keren.
- Moment 2, de extra som, antwoord `2`: het type weer vergeten. Antwoord `2,0`: begrepen, maar Python schrijft een punt.
- Moment 3, antwoord 20: van links naar rechts gerekend. De animatie laat zien waarom het 14 is.
- Moment 4, antwoord A (`3.0`): van links naar rechts gerekend.
- Moment 4, antwoord C (`8`): volgorde goed, vergeten dat `/` een kommagetal geeft.
- Moment 4, antwoord D (`3`): beide fouten.
- Moment 5, antwoord `3`: het kommagetal vergeten. Antwoord `6.75`: van links naar rechts gerekend. Antwoord `2.5`: `**` gelezen als keer.

## Zelfstandig werken

**Slide 17, 10 minuten.** Alleen starten als moment 4 en 5 goed gingen. Anders eerst opdracht 1d klassikaal en de tijd voor zelfstandig werken inkorten: iedereen doet dan alleen opdracht 3.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 2 | Negen sommen voorspellen, met het type (papier) | in de les | overslaan |
| 3 | Programma: minuten omrekenen naar uren en minuten | in de les | in de les |
| 4 | Haakjes zetten zodat de uitkomst klopt (papier) | in de les beginnen, thuis afmaken | in de les |
| 5 | Seconden omrekenen naar uren, minuten en seconden; even en oneven met `%` | extra | 5a in de les, 5b en 5c huiswerk |
| 6 | Programma's: pizzapunten verdelen, en een fout in een gemiddelde opsporen | huiswerk | huiswerk |
| 7 | De korte schrijfwijze `+=` | extra | extra |
| 8 | Wisselgeld in munten | extra | extra |

Haalbaarheid: opdracht 2 kost drie minuten, opdracht 3 vijf minuten (twee regels aanvullen, typen en vier keer testen). Havo begint daarna aan opdracht 4 en maakt die thuis af. Vwo doet opdracht 3 in vier minuten, opdracht 4 in drie minuten en rekent daarna 5a met de hand. Thuis is dat voor havo ongeveer een kwartier (opdracht 4 afmaken en opdracht 6) en voor vwo ongeveer twintig minuten (5b, 5c en opdracht 6).

Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wat ik veel zie: `/` gebruiken waar `//` moet, en `int()` vergeten bij de invoer, waardoor het programma stopt met een TypeError.

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Wat is de uitkomst van `3 + 4 * 2`? En van `(3 + 4) * 2`? (doel 2; antwoord: 11 en 14)
2. Wat print `print(9 / 3)`? En `print(9 // 2, 9 % 2)`? (doel 1; antwoord: `3.0` en `4 1`)
3. Een film duurt 135 minuten. Schrijf de expressie voor de hele uren en die voor de minuten die overblijven. (doel 3; antwoord: `135 // 60` en `135 % 60`, dat is 2 en 15)
4. Wat snap je nog niet helemaal?

Na de les sorteer ik de briefjes op vraag 3. Dat bepaalt de start van D1.5: daar is `getal % 2` nodig om even en oneven te onderscheiden. Bij veel foute antwoorden begin ik daar met één extra balk op het bord.

Slide 19 is de vooruitblik: je programma kan nu vragen en rekenen, maar doet altijd hetzelfde. Volgende les laat je het kiezen.

## Differentiatie havo/vwo

- **Havo:** uitkomsten voorspellen (opdracht 2) hoort bij de basis. Bij `//` en `%` blijft het bij één keer verdelen: minuten in uren en minuten.
- **Vwo:** slaat opdracht 2 over en verdeelt in opdracht 5 twee keer achter elkaar (seconden in uren, minuten en seconden), waarbij de rest van de eerste deling de invoer van de tweede is.
- **Sneller klaar (beide):** opdracht 7, de korte schrijfwijze `+=`, met de vraag waarom `x *= 2 + 3` eerst de rechterkant uitrekent, of opdracht 8, wisselgeld in munten. `+=` hoort niet bij de kern van deze les: wie opdracht 7 niet maakt, mist niets voor D1.5.
- **Meer steun nodig:** bij opdracht 3 staat het programma al klaar op twee regels na. Wie vastloopt, tekent eerst de balk van slide 5 voor 135 minuten.

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| Python rekent van links naar rechts | Kiest 20 op slide 10; antwoord A bij moment 4 | Slide 10 en 12: het sterkste teken eerst |
| `6 / 2` is 3 | Schrijft 3 bij rij 2 op slide 8; antwoord C bij moment 4 | Slide 8, rij 2: `/` geeft altijd een kommagetal |
| `%` heeft iets met procenten te maken | Rekent `200 % 60` uit als 60 procent van 200 | Slide 5: het gele stuk van de balk is de rest |
| `//` rondt af | Zegt dat `7 // 2` 4 is (3,5 afgerond) | `//` telt hele keren: 2 past 3 keer in 7 |
| De rest is wat er achter de komma staat | Zegt dat `200 % 60` 33 is | Balk tekenen: wat blijft over in minuten? |
| `2 ** 3` is 2 keer 3 | Zegt 6 op slide 9; antwoord 2.5 bij moment 5 | Slide 9: 2 keer 2 keer 2 |
| In het vakje zit de som | Denkt dat `uren` verandert als `minuten` later verandert | Slide 15, klik 5: alleen de 3 gaat het vakje in |
| Keer mag je weglaten of als x schrijven | Typt `2x` of `2(3 + 4)` en krijgt een foutmelding | Keer is altijd een sterretje: `2 * (3 + 4)` |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- D1.4` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python (bijvoorbeeld Thonny) voor opdracht 3 en voor 5b, 6, 7 en 8.
- Slide 5, 8, 9, 10, 12, 13 en 15 hangen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld.
