# Lesplan S.1: Wat is informatica? Een probleem oplossen zonder computer

| | |
| --- | --- |
| **Code** | S.1 |
| **Domein** | Start (leerjaar 4), aanloop naar A Vaardigheden en B Grondslagen |
| **Eindtermen** | A2 (informatica als perspectief: een probleem bekijken met de bril van de informatica) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | geen, dit is de eerste les informatica |
| **Volgende les** | S.2 Van probleem naar stappenplan |
| **Voorkennis** | geen informatica. Wel: puzzels en raadsels uit het dagelijks leven, en een eigen beeld van wat informatica is |

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een toestand van een puzzel precies **opschrijven** (bijvoorbeeld `WK | BG`) en zeggen of die toestand volgens de regels is toegestaan (toepassen). Je laat het zien door na een overtocht de nieuwe toestand te noteren en een onveilige toestand aan te wijzen;
2. van een kleine puzzel de kaart van alle toestanden **tekenen** en daarop de kortste oplossing aanwijzen (toepassen). Je laat het zien door de kaart af te maken en te zeggen hoe je de kortste route ziet;
3. in eigen woorden **uitleggen** waarom een computer zo'n puzzel kan oplossen zonder hem te begrijpen: hij probeert volgens vaste stappen alles (begrijpen). Je laat het zien door dat in één of twee zinnen op te schrijven.

Waarom dit ertoe doet: de meeste leerlingen denken bij informatica aan apparaten. Deze les laat zien waar het vak over gaat: een probleem zo precies beschrijven dat een machine die alleen stappen volgt het kan oplossen.

De doelen komen pas op slide 7, na de puzzel: het woord "toestand" zegt pas iets als de leerlingen zelf met de wolf, de geit en de kool hebben geschoven.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren en overzicht | 2, 3 | Vraagt één woord, turft op het bord, toont het overzicht | Schrijft één woord op het wisbordje |
| 0:04 | Ontdekken | 4, 5, 6 | Geeft de puzzel, bedient de rivierdemo, vraagt "kan het korter?" | Schuift met papiertjes in tweetallen, dicteert een oplossing |
| 0:13 | Leerdoelen | 7 | Noemt de drie doelen | Luistert |
| 0:14 | Uitleg stap 1 | 8, 9 | De notatie van een toestand, wisbordvragen | Schrijft een toestand, kiest de onveilige |
| 0:18 | Voordoen en controle | 10, 11 | Bouwt hardop het begin van de kaart, wisbordvraag | Voorspelt, zegt mee |
| 0:25 | Begeleide inoefening | 12 | Doet één tak voor, dan loslaten | Werkblad opdracht 1 |
| 0:31 | Uitleg stap 2 | 13 | De hele kaart en de routes, wisbordvraag | Vergelijkt met de eigen kaart |
| 0:34 | Uitleg stap 3 | 14 | De werkwijze is wat een computer doet, wisbordvraag | Antwoordt ja of nee |
| 0:36 | Zelfstandig werken | 15 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:45 | Afsluiting | 16 | Exit-ticket | Vult het briefje in |
| 0:49 | Terugblik | 17 | Vraagt opnieuw één woord | Schrijft één woord op |

Het langste stuk uitleg achter elkaar is het voordoen op slide 10: 5 minuten, met een voorspelvraag en de klas die meezegt.

> **Loopt de les uit?** Laat de tweede oplossing op slide 5 weg en doe 2a en 2b klassikaal; opdracht 3 wordt dan huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Dit is de eerste les, dus er is niets op te halen. Vraag: "Waar denk jij aan bij informatica? Schrijf één woord op je wisbordje." Iedereen houdt het tegelijk omhoog.

1. Lees een stuk of acht bordjes voor en turf op het bord in vier groepen: apparaten, programmeren, games en apps, iets anders.
2. Geef geen oordeel. Zeg alleen: "Aan het eind van de les vraag ik het nog een keer."
3. Vraag met handen omhoog: "Wie kent het raadsel van de wolf, de geit en de kool?" Kenners verklappen niets en zoeken straks een tweede oplossing.

Verwacht: de meeste woorden gaan over apparaten en programmeren. Dat contrast gebruik je op slide 17.

**Slide 3, 1 minuut.** Het overzicht, één klik per punt. Zeg: "Vandaag los je een puzzel op zonder computer. Volgende les schrijf je zelf een stappenplan voor een robot. Daarna volgt Python: zulke stappen voor een echte computer."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee, en tussen de stappen doet de klas iets.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 4, 5, 6 | Een oplossing vinden is iets anders dan zeker weten dat het niet beter kan (zelf ervaren) | Nog geen notatie |
| 1 | 8, 9 | Een toestand: precies opschrijven wie links en wie rechts staat | Nog geen kaart |
| 2 | 10 tot en met 13 | De kaart van alle toestanden: een lijn is een overtocht, een route is een oplossing | De woorden graaf, knoop en toestandsruimte (B1, B3) |
| 3 | 14 | Een computer volgt precieze stappen en probeert alles; hij hoeft de puzzel niet te snappen | Code, het woord "algoritme" (B1.1) |

**Slides 4 tot 6, 9 minuten.**

1. Slide 4 (4 minuten): vertel het raadsel en wijs de vier regels aan. Tweetallen scheuren een blaadje in vier stukjes met B, W, G en K, met een pen als rivier. "Schuif en tel je overtochten."
2. Verklap niets. Wie vastzit, krijgt één vraag: "Mag de boer ook iets terug meenemen?"
3. Slide 5 (4 minuten): één tweetal dicteert, jij klikt in de rivierdemo. Laat eerst een fout toe ("eerst de wolf"), zodat de klas de melding ziet. Daarna de oplossing van 7 overtochten, en als er tijd is de tweede.
4. Slide 6 (1 minuut): "Jullie vonden 7. Niemand vond 5. Bewijst dat dat 5 niet kan?" Laat twee leerlingen een idee noemen, maar geef nog geen antwoord; dat komt op slide 13.

**Slides 8 en 9, 4 minuten.** B, W, G en K zijn de boer, de wolf, de geit en de kool, en de streep is de rivier. De boot teken je niet: die ligt waar de boer is. Zeg wat je weglaat: "De kleur van de boot telt niet, het weer telt niet. Alleen wie waar staat." Staat er aan een kant niemand, dan schrijf je een streepje.

**Slide 14, 2 minuten.** Zeg: "Ik was niet slim. Ik heb bij elke toestand alles geprobeerd en opgeschreven wat mocht. Dat kan een machine ook." Vraag dan op het wisbordje: "Moet de computer de puzzel snappen om deze stappen te volgen?" (nee). Vraag daarna: "Wanneer is de computer klaar?" (als er geen nieuwe toestand meer bij komt).

**Verbinding:** op slide 13 beantwoordt de volledige kaart de vraag van slide 6: rivier en kaart zijn twee weergaven van dezelfde puzzel. Op slide 14 wordt de werkwijze wat een computer doet.

## Voordoen (hardop denken)

**Slide 10, 5 minuten.** Je bouwt het begin van de kaart, één klik per denkstap. Zeg bij elke toestand dezelfde drie zinnen: "Waar is de boer? Wat kan hij meenemen? Is wat er dan ontstaat veilig?"

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Ik begin met wat ik weet. Iedereen staat links: BWGK, streep, niemand." |
| 1 | "Waar is de boer? Links. Wat kan hij meenemen? Niets, de wolf, de geit of de kool. Ik schrijf alle vier de overtochten op, ook als ik denk dat ze fout zijn." Vraag: "Welke van deze vier zijn veilig?" |
| 2 | "Boer alleen weg: wolf, geit en kool blijven achter, mis. Wolf mee: geit en kool samen, mis. Kool mee: wolf en geit samen, mis. Alleen met de geit kan het: WK, streep, BG." |
| 3 | "Waar is de boer? Rechts, met de geit. Met de geit terug ben ik weer bij het begin: dezelfde lijn, de andere kant op. Alleen terug geeft iets nieuws: BWK, streep, G. Veilig? Ja." |
| 4 | "Waar is de boer? Links. Wolf mee: K, streep, BWG. Kool mee: W, streep, BGK. Allebei veilig, want de boer staat erbij. De kaart splitst." |
| 5 | "Nu jullie. Waar is de boer in K, streep, BWG? Wat kan hij meenemen? Wat is dan veilig?" |

Na klik 2 legt een leerling uit waarom drie van de vier overtochten niet veilig zijn. Vanaf klik 3 zegt de klas de drie zinnen mee. Zeg twee dingen met nadruk: een lijn is een overtocht die je heen en terug kunt varen, en een toestand die er al staat, teken je niet nog een keer.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op het wisbordje. Ga pas verder als ongeveer 80% het goed heeft; anders doe je wat in de laatste kolom staat, plus één opgave van dezelfde soort. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Schrijf de toestand op nadat de boer alleen is teruggevaren | `BWK \| G` | 1 | Nog één samen: "de boer brengt de wolf weg" (`K \| BWG`) |
| 1b | 8 | Hoort de kleur van de boot bij de toestand? (ja of nee) | Nee | 1 | Zeg: alleen wat voor de regels telt, staat in de toestand |
| 2 | 9 | Welke toestand is niet veilig? | C (`WG \| BK`) | 1 | Twee toestanden op het bord (`GK \| BW`, `BGK \| W`), per rij bespreken |
| 3 | 11 | Bij `K \| BWG`: welke overtocht terug is niet veilig? | A (boer alleen) | 2 | De drie overtochten op het bord uitschrijven |
| 3b | 11 | De boer staat links. Is "alleen de wolf naar rechts" een overtocht? (ja of nee) | Nee | 1 | Terug naar de regel op slide 4: alleen de boer kan varen |
| 4 | 12 | Hoeveel toestanden heeft jouw kaart? | 10 | 2 | De kaart op slide 13 samen nalopen, zelfstandig werken inkorten |
| 5 | 13 | Kan het in minder dan 7 overtochten? | Nee | 2 | Laat wie "ja" zegt een kortere route aanwijzen op de kaart |
| 5b | 13 | Is een tekening van de rivier met de boot een kaart van de puzzel? (ja of nee) | Nee | 2 | Wijs het verschil aan: de kaart toont alle veilige toestanden en overtochten |
| 6 | 14 | Moet de computer de puzzel snappen om de vier stappen te volgen? | Nee | 3 | "Bij welke stap moet je nadenken?" Loop de stappen samen na |

Wat de foute antwoorden betekenen:

- Moment 1, `WK | BG`: schrijft de oude toestand op en voert de overtocht niet uit.
- Moment 1b, ja: neemt details mee die voor de regels niet uitmaken.
- Moment 2. D (`BWG | K`): ziet wolf en geit samen en vergeet dat de boer erbij staat. A (`WK | BG`): denkt dat de wolf de kool eet; terug naar de regels op slide 4.
- Moment 3. D: kijkt alleen naar de kant waar de boer aankomt. Zeg: "Kijk naar de kant waar de boer wegging." B of C: denkt dat teruggaan niet mag.
- Moment 3b, ja: vergeet dat de boer altijd moet meevaren.
- Moment 4. 8 of 9: een tak vergeten, meestal de onderste. Meer dan 10: een toestand dubbel getekend, of een onveilige laten staan.
- Moment 5, ja: denkt dat slimmer zoeken nog iets oplevert. De kaart laat alle mogelijkheden zien.
- Moment 5b, ja: verwart een plaatje van één moment met een kaart van alle toestanden en overtochten.
- Moment 6, ja: denkt dat een computer inzicht nodig heeft.

**Slide 12, 6 minuten: werkblad opdracht 1.** Het begin van de kaart staat op het werkblad.

1. Doe de tak vanaf `K | BWG` voor op het bord: "Alleen terug: links komt BK, rechts blijven wolf en geit samen. Niet veilig. Wolf mee terug: daar kom ik vandaan. Geit mee terug: BGK, streep, W. Veilig en nieuw."
2. De tak vanaf `W | BGK` doe je samen: de klas zegt de drie zinnen voor, jij schrijft.
3. De rest maakt iedereen alleen af, tot iedereen rechts staat.
4. Daarna op het wisbordje: het aantal toestanden (moment 4).

## Zelfstandig werken

**Slide 15, 9 minuten.** Begin pas als moment 4 en 5 goed gingen. Zo niet, loop de kaart van slide 13 lijn voor lijn na en doe 2a en 2b klassikaal; opdracht 3 wordt dan huiswerk.

De slide noemt de route: havo opdracht 2a tot en met 2e en opdracht 3, vwo opdracht 2 en 3. Iedereen werkt alleen, de eerste twee minuten zonder hulp. Wie klaar is, maakt opdracht 5. Wat niet af is, is huiswerk.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | vastzetting | De kaart afmaken | samen | samen |
| 2a tot en met 2e | vastzetting | De kaart lezen: kortste oplossing, aantal oplossingen, waarom "eerst de wolf" niet kan | in de les | in de les |
| 2f | verdieping | Kan het in 8 overtochten? En in 9? | extra | in de les |
| 3 | synthese | Nieuwe puzzel (kikkers): toestanden opschrijven en de kaart tekenen | in de les, met een voorgedrukte kaart | in de les, zonder hulp |
| 4a tot en met 4d | verdieping | Hoeveel toestanden er zijn, waarom het aantal overtochten oneven is | extra | huiswerk |
| 4e, 4f | verdieping | Waarom de kaart bewijst dat 7 het kortst is, en waarom de werkwijze altijd stopt | niet | huiswerk |
| 5 | verdieping | Kikkers met twee tegen twee | extra | extra |

Wie bij moment 4 of 5 fout zat, begint met jou aan 2a. Vraag bij het rondlopen "Hoe controleer je dat?" (opdracht 2 en 3) of "Wat is je volgende stap?" (opdracht 3 en 4). Reken op 3 minuten voor opdracht 2 en 6 voor opdracht 3.

## Afsluiting (exit-ticket)

**Slide 16, 4 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Boer en kool staan rechts. Schrijf de toestand op. (doel 1, antwoord: `WG | BK`; extra goed als de leerling erbij zet dat dit niet veilig is)
2. Hoe zie je op de kaart de kortste oplossing? (doel 2: de route van begin naar eind met de minste lijnen)
3. Waarom kan een computer deze puzzel oplossen? (doel 3: hij probeert volgens vaste stappen elke overtocht en heeft daar geen inzicht voor nodig)

Na de les: vraag 1 goed … %. Vraag 2 goed … %. Vraag 3 goed … %. Schrijven veel leerlingen "omdat een computer slim is" (onder de 80% bij vraag 3), stel dan aan het begin van S.2 de ophaalvraag over de computer en laat een leerling met het goede antwoord de vier stappen noemen.

**Slide 17, 1 minuut.** Iedereen schrijft opnieuw één woord op: "Waar denk je nu aan bij informatica?" Vergelijk met de turflijst van het begin. Kijk vooruit: de computer volgt stappen, volgende les schrijf jij ze.

## Differentiatie havo/vwo

- **Havo:** een toestand opschrijven, de kaart tekenen met een voorgedrukt begin en de kortste route aflezen. Bij de kikkerpuzzel staat de vorm van de kaart al op het werkblad.
- **Vwo:** tekent de kaart van de kikkerpuzzel zonder hulp en redeneert thuis over het geheel (opdracht 4): hoeveel toestanden er hoogstens zijn (2⁴ = 16), waarom het aantal overtochten oneven is, waarom de kaart bewijst dat 7 het kortst is en waarom de werkwijze altijd stopt. Dat bereidt correctheid en efficiëntie in B1 voor.
- **Sneller klaar:** opdracht 5, de kikkerpuzzel met twee tegen twee.
- **Meer steun nodig:** de papiertjes B, W, G en K blijven op tafel. Wie een overtocht niet in het hoofd kan doen, schuift hem.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Toestand | toestand | Wie links en wie rechts van de rivier staat | `WK \| BG` | De kleur van de boot |
| Overtocht | overtocht | Eén keer varen, met de boer en hoogstens één ding erbij | De geit naar rechts brengen | Alleen de wolf verplaatsen |
| Kaart | kaart | Alle veilige toestanden, met een lijn voor elke overtocht | De kaart met 10 toestanden (slide 13) | Een plaatje van de rivier |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Informatica gaat over apparaten of over handig zijn met programma's | De woorden op slide 2 | Begin met een puzzel, niet met een apparaat (slide 4) | Slide 17: dezelfde vraag opnieuw; we gebruikten 50 minuten geen computer | hypothese |
| Als niemand een kortere oplossing vindt, bestaat die niet | "We hebben het toch geprobeerd?" (slide 6) | Laat de vraag op slide 6 openstaan | Slide 13: pas de kaart met alle toestanden bewijst het | hypothese |
| Teruggaan is fout of zonde | Weigert de geit mee terug te nemen | Vraag op slide 4: "Mag de boer ook iets terug meenemen?" | Zonder de lijn van `K \| BWG` naar `BGK \| W` is er geen route | hypothese |
| Een toestand is veilig als het goed gaat aan de kant waar de boer aankomt | Moment 3, D | Zeg op slide 10 steeds de drie zinnen | "Kijk naar de kant waar de boer wegging" | hypothese |
| Een computer lost de puzzel op doordat hij slim is | Moment 6, ja; exit-ticket vraag 3 | Vraag op slide 14 eerst: "Moet de computer de puzzel snappen?" | Slide 14: vier domme stappen, heel vaak herhaald | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, kladpapier om in vier stukjes te scheuren, briefjes voor het exit-ticket. Geen computers voor de leerlingen.
- Slide 5 is interactief. Bedien hem in het venster dat de klas ziet, niet in de presentatorweergave.
- Bron van de puzzel: het klassieke raadsel van de boer, de wolf, de geit en de kool (10 veilige toestanden, 2 kortste oplossingen van 7 overtochten).
