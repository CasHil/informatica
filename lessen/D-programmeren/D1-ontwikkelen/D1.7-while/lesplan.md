# Lesplan D1.7: Herhalen met while

De raket moet aftellen vanaf 100. Wie wil daar 101 regels voor typen? Niemand, dus de klas zoekt in het programma wat er steeds terugkomt en vat dat samen in één zin die begint met "Herhaal". Zo ontstaat de `while`-lus. De leerlingen voeren hem met de hand uit, schrijven er zelf een die optelt of aftelt en ontdekken wat er misgaat als de lus nooit stopt.

| | |
| --- | --- |
| **Code** | D1.7 |
| **Domein** | D Programmeren, subdomein D1 Ontwikkelen |
| **Eindtermen** | D1 (programmacomponenten ontwikkelen in een imperatieve taal: herhaling met een voorwaarde) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | D1.6 Meer keuzes met elif, and, or en not |
| **Volgende les** | D1.8 Herhalen met for en range |
| **Voorkennis** | een stappenplan met `herhaal ... keer:` en een ingesprongen blok (S.2); variabelen als vakjes en `x = x + 1` met "eerst rechts uitrekenen" (D1.2); `input()` en `int()` (D1.3); rekenen (D1.4); vergelijkingen, `if` met een ingesprongen blok (D1.5); `elif`, `and`, `or` (D1.6; `not` staat daar alleen op het werkblad en is in deze les niet nodig) |

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een `while`-lus met de hand **uitvoeren** (toepassen). Je laat het zien door in een spoortabel bij elke vraag de voorwaarde, de waarden van de variabelen en de uitvoer te noteren.
2. een tellus met `while` **schrijven** die optelt of aftelt (toepassen). Je laat het zien door een lus op te schrijven met een startwaarde, een voorwaarde en een stap.
3. **verklaren** waarom een lus oneindig doorloopt (begrijpen). Je laat het zien door op te schrijven welke regel het antwoord op de vraag niet verandert, hoe je de lus herstelt en hoe je een lopend programma stopt.

De doelen komen pas op slide 6: de klas zegt eerst zelf "herhaal dit zolang …", daarna krijgt dat het woord `while`.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over `if` en `teller = teller - 1` | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Aftellen vanaf 100: laat het patroon zoeken | Schrijft een zin met "Herhaal …" |
| 0:10 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:11 | Voordoen | 7 | Speelt de computer, één klik per stap | Voorspelt naar welke regel de computer gaat |
| 0:17 | Controle van begrip | 8 | Wisbordvraag | Schrijft op |
| 0:19 | Uitleg: tellus | 9 | Start, voorwaarde en stap | Wijst de drie onderdelen aan |
| 0:22 | Controle van begrip | 10 | Wisbordvraag | Schrijft op |
| 0:24 | Uitleg: oneindige lus | 11 | Een lus zonder stap; laat zien hoe je stopt | Voorspelt de uitvoer |
| 0:28 | Controle van begrip | 12 | Wisbordvraag | Schrijft op |
| 0:30 | Begeleide inoefening | 13 | Doet ronde 1 voor, laat dan los | Werkblad opdracht 1 |
| 0:36 | Zelfstandig werken | 14 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:46 | Afsluiting | 15 en 16 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 7: 6 minuten, met een voorspelling bij klik 5 en vanaf klik 8 zegt de klas mee.

> **Loopt de les uit?** Sla op slide 11 de editor over; de animatie is genoeg. Havo doet dan alleen opdracht 2 en 3a, vwo alleen opdracht 3; de rest wordt huiswerk. Sla slide 12 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Wat komt er op het scherm bij een `if` met `teller = teller - 1` in het blok? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: A (3 en 2). Het blok draait één keer, daarna gaat de computer verder onder het blok.
- B (3 en 3): vergeet dat `teller = teller - 1` het vakje verandert. Laat de regel hardop lezen met "wordt".
- C (3, 2, 1 en 0): denkt dat `if` herhaalt. Zeg: "Onthoud dit antwoord. Vandaag leer je het woord dat dit wel doet."
- D (alleen 2): slaat de `print` in het blok over.

Vraag daarna mondeling:

- "Welke regels horen bij de `if`?" Regel 3 en 4, want die springen in.
- Uit S.2 (de les met de robot): "Je schreef `herhaal 4 keer:` voor het vierkant. Wat wist je daar vooraf?" Hoe vaak het blok moest draaien. Vandaag weet je dat niet vooraf, alleen wanneer het ophoudt.

Ging vraag 3 van het exit-ticket van D1.6 (een voorwaarde met `or`) slecht, laat de klas dan na slide 5 de voorwaarde `teller > 0` zelf op het wisbordje schrijven. Leg de uitwerking van opdracht 5 van D1.6 (`not`) klaar bij binnenkomst.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Je wilt een blok herhalen zolang iets waar is | `while`, code voor de lus |
| 1 | 7 | `while` stelt de vraag, voert het blok uit en springt terug naar de vraag | `break`, `continue`, `while True` |
| 2 | 9 | Een tellus heeft drie onderdelen: start, voorwaarde, stap | `for` (D1.8), `+=` |
| 3 | 11 | Verandert er niets aan de voorwaarde, dan stopt de lus nooit | Lussen in lussen |

Zeg vanaf slide 5 "lus", en "ronde" voor één keer het blok doorlopen. Het woord "spoortabel" is nieuw; je legt het uit op slide 13.

**Slides 3 tot 5, 7 minuten.** Zeg tot slide 5 het woord `while` niet.

1. Slide 3: een aftelprogramma van zes regels. "De raket moet aftellen vanaf 100. Hoeveel regels wordt het programma dan?" Op het wisbordje: 101. "En vanaf 1000?"
2. Slide 4: hetzelfde programma met `print(teller)` en `teller = teller - 1`, steeds opnieuw. "Wat staat hier steeds opnieuw?" Tweetallen, dertig seconden.
3. "Schrijf op je wisbordje één zin voor de computer. Begin met: Herhaal …" Lees drie bordjes voor. Vraag: "Wanneer moet hij ophouden?" en "Hoe weet de computer dat?"
4. Slide 5: herhaal dit blok zolang de voorwaarde klopt. Nu pas de naam: zolang is in het Engels `while`.

Schrijft iemand "Herhaal dit 5 keer", zeg dan dat dat ook goed gedacht is: zo werkt de lus van volgende les (`for`). Vraag door naar een zin die ook werkt als je het aantal niet weet.

**Verbinding:** op slide 7 wordt de zin van de klas ("herhaal zolang de voorwaarde klopt") de regel `while teller > 0:`.

**Slide 9, 3 minuten.** Dezelfde code, drie klikken. Vraag bij elke regel die oplicht: "Wat gebeurt er als ik deze regel weghaal?"

- Klik 1, de start (`teller = 3`): "Dan bestaat het vakje niet. Python geeft een NameError."
- Klik 2, de voorwaarde (`while teller > 0:`): "Zolang het antwoord ja is, ga ik door."
- Klik 3, de stap (`teller = teller - 1`): "Deze regel zorgt dat het antwoord ooit nee wordt. Wat als ik hem vergeet? Dat zien we zo."

Sluit af met moment 4 op het wisbordje: "Is een lus die om een wachtwoord blijft vragen tot het klopt een tellus, ja of nee?" (nee).

## Voordoen (hardop denken)

**Slide 7, 6 minuten.** Je speelt de computer; het programma telt af vanaf 3. Zeg bij elke terugkeer naar regel 2 dezelfde drie zinnen:

1. "Ik ben terug bij de vraag."
2. "Wat zit er nu in het vakje?"
3. "Is het nog waar?"

| Klik | Regel | Wat je zegt |
| --- | --- | --- |
| 1 | 1 | "Vakje teller, daar gaat 3 in." |
| 2 | 2 | "Is teller groter dan 0? Er zit 3 in, dus waar. Dan mag ik het blok in, net als bij if." |
| 3 | 3 | "Ik laat zien wat er in teller zit: 3." |
| 4 | 4 | "Eerst rechts: 3 min 1 is 2. Die 2 gaat in het vakje. Het blok is uit." |
| 5 | 2 | "Bij if ging ik nu naar beneden. Bij while spring ik terug naar de vraag. Er zit 2 in. Nog waar? Ja." |
| 6 | 3 | "Dezelfde regel als net, andere uitvoer: 2." |
| 7 | 4 | "2 min 1 is 1." |
| 8 | 2 | "Ik ben terug bij de vraag. Er zit 1 in. Nog waar? Ja." |
| 9 | 3 | "Ik laat 1 zien." |
| 10 | 4 | "1 min 1 is 0. De lus stopt nu nog niet: ik moet eerst terug naar de vraag." |
| 11 | 2 | "Ik ben terug bij de vraag. Er zit 0 in. 0 is niet groter dan 0. Ik sla het blok over." |
| 12 | 5 | "Ik ga verder onder het blok: Start! De vraag is vier keer gesteld, het blok drie keer uitgevoerd." |

Vraag voor klik 5: "Naar welke regel ga ik nu?" Iedereen steekt het regelnummer met de vingers op; veel leerlingen zeggen 5. Vanaf klik 8 zegt de klas de drie zinnen mee. Haakt iemand af, ga dan terug naar klik 1 en laat een leerling de regel aanwijzen. Sluit af met moment 2 op het wisbordje: "Telt de laatste keer dat `teller > 0` niet waar is mee als ronde, ja of nee?" (nee).

**Slide 11, 4 minuten.** Hetzelfde programma zonder de stap. Laat eerst op het wisbordje voorspellen wat er op het scherm komt.

| Klik | Regel | Wat je zegt |
| --- | --- | --- |
| 1 | 1 | "Vakje teller, 3 erin." |
| 2 | 2 | "3 groter dan 0? Waar." |
| 3 | 3 | "Ik laat 3 zien. Het blok is nu al klaar." |
| 4 | 2 | "Terug bij de vraag. Er zit nog steeds 3 in, niemand heeft het veranderd. Nog waar? Ja." |
| 5 | 3 | "Weer 3." |
| 6 | 2 | "Terug bij de vraag. Nog steeds 3, nog steeds waar." |
| 7 | 3 | "Weer 3. Dit houdt nooit op. De computer gaat door tot jij hem stopt." |

Laat het daarna echt zien in de editor: het scherm loopt vol met drieën. Stop het programma met de stopknop (in Thonny de rode knop Stop) of met Ctrl + C. Zeg: "Je computer gaat hier niet kapot van. Je stopt hem, en je zoekt welke regel de voorwaarde had moeten veranderen."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 4 | Schrijf een zin die begint met "Herhaal …" | Een zin met "zolang" of "tot" | 2 | Geen norm: dit is de ontdekking |
| 2 | 7 | Telt de laatste vraag (`0 > 0`, niet waar) mee als ronde, ja of nee? | Nee | 1 | Klik 11 opnieuw: bij niet waar draait het blok niet |
| 3 | 8 | Wat print de lus met `n = 1` en `while n < 4`? | A (1 2 3) | 1 | Slide 7, klik 10 en 11 opnieuw |
| 4 | 9 | Is een lus die om een wachtwoord blijft vragen een tellus, ja of nee? | Nee | 2 | Wijs op de drie onderdelen: een tellus telt met start, voorwaarde en vaste stap |
| 5 | 10 | Welke voorwaarde print 2, 4, 6, 8, 10? | B (`getal <= 10`) | 2 | Loop samen de laatste ronde na met `getal < 10` |
| 6 | 12 | `x = 10`, `while x > 0`, `x = x + 1` | C (stopt nooit) | 3 | Drie rondes op het bord: "Komt x ooit bij 0?" |
| 7 | 13 | Staat in een spoortabel alleen wat er op het scherm komt, ja of nee? | Nee | 1 | Wijs op de kolommen van opdracht 1: vraag en vakjes staan er ook in |
| 8 | 13 | Wat print het spaarprogramma? | 4 | 1 | Opdracht 1 klassikaal afmaken |

Wat een fout antwoord betekent:

- Moment 2, ja: de leerling telt het stellen van de vraag als ronde, ook als het blok niet draait.
- Moment 3, B (1 2 3 4): `<` gelezen als "tot en met". C (0 1 2 3): de startwaarde niet gelezen. D: de stap niet als deel van het blok gezien.
- Moment 4, ja: de leerling noemt elke `while`-lus een tellus. Bij een wachtwoord hangt het stoppen af van de gebruiker, niet van een teller.
- Moment 5, A (`getal < 10`): de laatste ronde ontbreekt. C (`getal == 10`): de leerling schrijft wanneer de lus moet stoppen in plaats van doorgaan. D: teken omgedraaid.
- Moment 6, A (telt af): gelezen wat de schrijver bedoelde. B (één keer 10): denkt aan `if`.
- Moment 7, ja: de leerling verwart de spoortabel met de uitvoer van het programma.
- Moment 8, 3: gestopt bij 95. 5: de vraag die nee oplevert meegeteld als ronde. 110: het saldo in plaats van de weken.

**Slide 13, 6 minuten: werkblad opdracht 1.** Noor spaart: de vraag, het saldo en de weken. Zeg: "Een spoortabel is een tabel waarin je bijhoudt wat de computer doet: één regel voor elke keer dat hij de vraag stelt." Stel eerst moment 7 op het wisbordje.

1. Ronde 1 vul jij op het bord in; de klas zegt voor. Gebruik de drie zinnen: "Ik ben bij de vraag. Wat zit er in saldo? 50. Is 50 kleiner dan 100? Ja."
2. Ronde 2 in tweetallen. Vraag bij wie twijfelt: "Wat zit er na ronde 1 in `saldo`?"
3. Ronde 3 en verder alleen. Daarna moment 8 op het wisbordje.

Zeg na afloop: "Hier weet je vooraf niet hoeveel rondes het worden. De lus stopt als er iets gebeurt."

## Zelfstandig werken

**Slide 14, 10 minuten.** Begin pas als moment 6 en 8 goed gingen. Anders maak je opdracht 1 klassikaal af en doet iedereen alleen 3a tot en met 3c.

De slide geeft de route: havo maakt opdracht 2 en 3a tot en met 3c, vwo opdracht 3 en 5. De eerste twee minuten werkt iedereen alleen. Wie vastloopt, leest eerst een hint onderaan het werkblad. Wie klaar is, maakt opdracht 7. Opdracht 3, 5, 6 en 7 zijn op de computer.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | vastzetting | Spoortabel: na hoeveel weken 100 euro? | samen | samen |
| 2 | vastzetting | Spoortabel alleen invullen | in de les | overslaan |
| 3 | vastzetting en synthese | Aftellen vanaf 100, optellen, de tafel van 7 | a tot c in de les, d thuis | in de les |
| 4 | verdieping | Vijf lussen met een fout | a tot d thuis | alles thuis |
| 5 | synthese | Blijf vragen tot het wachtwoord klopt | huiswerk | in de les, c thuis |
| 6 | synthese | Wanneer is je spaargeld verdubbeld? | extra | huiswerk |
| 7 | synthese | De rij van 3n + 1 | extra | extra |

Huiswerk, ongeveer 20 minuten: havo 3d, 4a tot en met 4d en 5; vwo 4, 5c en 6. Opdracht 5 is voor iedereen nodig in het practicum van D1.9 (het raadspel). Wie thuis geen Python heeft, schrijft de programma's op papier.

Wie moment 6 of 8 fout had, begint met jou aan opdracht 2 (ronde 1 staat er al). Vraag "Wat is je volgende stap?" (opdracht 2) of "Hoe controleer je dat?" (opdracht 3 en 4). Veel gezien:

- de stap springt niet in en hoort dus niet bij het blok (oneindige lus);
- de dubbele punt achter de voorwaarde ontbreekt.

Zit iemand in een oneindige lus, laat de leerling het programma dan eerst zelf stoppen. Vraag daarna: "Welke regel moet het antwoord op de vraag veranderen? Wordt die regel uitgevoerd?"

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Vier vragen op een briefje met naam, inleveren bij de deur. Op de slide staat: `n = 1`, `while n < 10:`, in het blok `n = n * 2`, daarna `print(n)` buiten het blok.

1. Wat print het programma? (doel 1, 16)
2. Schrijf een lus die 10, 20, 30, 40 en 50 onder elkaar print. (doel 2)
3. Daan vergeet `teller = teller - 1` in zijn aftelprogramma. Wat gebeurt er, en wat doet hij dan? (doel 3: de lus stopt nooit; stoppen met de stopknop of Ctrl + C en de stap in het blok zetten)
4. Wat snap je nog niet helemaal?

Na de les: vraag 1 16 … %, 8 … %. Vraag 2 goed … %, stap vergeten … %. Vraag 3 helemaal goed … %, alleen "stopt nooit" … %. Heeft minder dan 80% vraag 2 goed, schrijf dan aan het begin van D1.8 start, voorwaarde en stap op het bord en laat de klas ze aanwijzen.

**Slide 16, 1 minuut.** Vooruitblik: start, voorwaarde en stap staan nu op drie regels. Volgende les past dat op één regel.

## Differentiatie havo/vwo

- **Havo:** een spoortabel alleen invullen (opdracht 2) en tellussen schrijven (3a tot en met 3c) horen bij de basis. De lus met invoer (opdracht 5) is huiswerk.
- **Vwo:** slaat opdracht 2 over en maakt opdracht 5 in de les. In 4e stapt een lus net over de stopwaarde heen (`i != 10`), en opdracht 6 gaat over een lus waarvan je het aantal rondes niet vooraf weet.
- **Sneller klaar:** opdracht 7, de rij van 3n + 1, met een `if` in de lus.
- **Meer steun nodig:** bij opdracht 2 staat ronde 1 er al. Wie vastloopt bij 3c, zegt eerst in woorden: waar begin ik, tot wanneer ga ik door, wat verandert er?

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Lus | lus | Een blok dat de computer herhaalt zolang de voorwaarde waar is | `while teller > 0:` met het blok eronder | Een `if`, die het blok één keer uitvoert |
| Ronde | ronde | Eén keer het blok doorlopen | Het blok dat `3` laat zien | De vraag die "niet waar" oplevert |
| Tellus | tellus | Een lus met een start, een voorwaarde en een stap | Aftellen van 3 naar 1 | De lus die om een wachtwoord blijft vragen |
| Spoortabel | spoortabel | Een tabel met één regel voor elke keer dat de vraag gesteld wordt | Werkblad opdracht 1 | De uitvoer van het programma |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De lus stopt midden in het blok zodra de voorwaarde niet meer klopt | "Nu stopt hij" bij klik 10; 8 bij exit-ticket vraag 1 | Vraag bij klik 10: "Wordt de vraag nu gesteld?" | Slide 7, klik 10 en 11 | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 33; [Eckert en Kautz (2026)](https://arxiv.org/abs/2605.26966), §6.2 (3)(b)(iv) |
| `while` is een `if` met een ander woord | B bij moment 6 | Laat voor klik 5 de regel voorspellen | Slide 7, klik 5: terug naar de vraag | [Eckert en Kautz (2026)](https://arxiv.org/abs/2605.26966), §6.2 (1)(b); [Alzahrani en Vahid (2021)](https://peer.asee.org/36814.pdf), tabel 11, 'Mixed up of constructs (if and while)' |
| De voorwaarde zegt wanneer de lus stopt | C bij moment 5 | Lees hardop: "zolang … ga ik door" | Reken de eerste ronde na | [Eckert en Kautz (2026)](https://arxiv.org/abs/2605.26966), §6.2 (5)(a)(ii) |
| De computer snapt wat ik bedoel en stopt vanzelf | A bij moment 6 | Laat slide 11 eerst voorspellen | Slide 11: niemand verandert het vakje | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 1 en 2; [Eckert en Kautz (2026)](https://arxiv.org/abs/2605.26966), §6.2 (5)(a)(i) |
| `<` en `<=` maken niets uit | A bij moment 5 | Reken altijd de laatste ronde na | Reken de laatste ronde met de hand na | [Eckert en Kautz (2026)](https://arxiv.org/abs/2605.26966), §6.2 (5)(b)(i)(A) |
| De teller verandert vanzelf | Vergeet de stap | Slide 9, klik 3: wat als deze regel ontbreekt? | Slide 9, klik 3 | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 3 |
| Inspringen is alleen voor de netheid | De stap tegen de kantlijn (opdracht 4d) | Zeg op slide 7: alleen wat inspringt, wordt herhaald | Opdracht 4d | [Eckert en Kautz (2026)](https://arxiv.org/abs/2605.26966), §6.2 (2)(a)(ii); [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 30 |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Per leerling een wisbordje, een stift en een briefje voor het exit-ticket.
- Een computer met Python (bijvoorbeeld Thonny) per leerling, voor opdracht 3, 5, 6 en 7. Zoek vooraf op hoe je in de editor van school een lopend programma stopt.
- Een editor op het grote scherm, met de code van slide 11 al getypt.
