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

Aan het eind van deze les kan de leerling:

1. een toestand van een puzzel precies opschrijven (bijvoorbeeld `WK | BG`) en zeggen of die toestand volgens de regels is toegestaan;
2. van een kleine puzzel de kaart van alle toestanden tekenen en daarop de kortste oplossing aanwijzen;
3. in eigen woorden uitleggen waarom een computer zo'n puzzel kan oplossen zonder hem te begrijpen: hij probeert volgens vaste stappen alles.

Waarom dit ertoe doet: de meeste leerlingen denken bij informatica aan apparaten. Deze les laat ze ervaren waar het vak echt over gaat: een probleem zo precies beschrijven dat een machine die alleen stappen volgt het kan oplossen. Dat is de rode draad van twee jaar informatica.

De doelen komen op slide 6, na de puzzel. Dat is een bewuste keuze: het woord "toestand" zegt pas iets als de leerlingen zelf met de wolf, de geit en de kool hebben geschoven.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Vraagt één woord, turft op het bord | Schrijft één woord op het wisbordje, steekt op |
| 0:04 | Ontdekken | 3, 4, 5 | Geeft de puzzel, bedient daarna de rivierdemo, stelt de vraag "kan het korter?" | Schuift met papiertjes in tweetallen, dicteert een oplossing |
| 0:13 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:14 | Uitleg stap 1 | 7, 8 | Legt de notatie van een toestand uit, wisbordvraag | Schrijft een toestand, kiest de onveilige |
| 0:18 | Voordoen en controle | 9, 10 | Bouwt hardop denkend het begin van de kaart, wisbordvraag | Voorspelt, zegt mee, kiest een letter |
| 0:25 | Begeleide inoefening | 11 | Eén tak op het bord, daarna loslaten | Werkblad opdracht 1: maakt de kaart af |
| 0:31 | Uitleg stap 2 | 12 | Laat de hele kaart en de routes zien, wisbordvraag | Vergelijkt met de eigen kaart, antwoordt ja of nee |
| 0:34 | Uitleg stap 3 | 13 | Koppelt de werkwijze aan de computer, wisbordvraag | Antwoordt ja of nee, zegt wanneer de computer klaar is |
| 0:36 | Zelfstandig werken | 14 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:45 | Afsluiting | 15 | Exit-ticket | Vult het briefje in |
| 0:49 | Terugblik en vooruitblik | 16 | Vraagt opnieuw één woord | Schrijft één woord, steekt op |

De tijden per fase: 4 + 9 + 1 + 4 + 7 + 6 + 3 + 2 + 9 + 4 + 1 = 50 minuten.

## Voorkennis activeren

**Slide 2, 4 minuten.** Er is geen eerdere les om uit op te halen. Ik haal op wat de leerlingen al denken over het vak: "Waar denk jij aan bij informatica? Schrijf één woord op je wisbordje." Iedereen steekt op mijn teken tegelijk op.

- Ik lees een stuk of acht bordjes voor en turf op het bord in vier groepen: apparaten (computer, laptop), programmeren (code, Python), games en apps, iets anders.
- Ik geef geen oordeel. Ik zeg alleen: "Aan het eind van de les vraag ik het nog een keer."
- Verwacht: de meeste woorden gaan over apparaten en programmeren. Bijna niemand schrijft "probleem" of "puzzel". Dat contrast gebruik ik op slide 16.

Daarna één vraag met handen omhoog: "Wie kent het raadsel van de wolf, de geit en de kool?" Dat haalt de tweede soort voorkennis op: raadsels van thuis of van de basisschool. Kenners verklappen niets en krijgen een moeilijkere vraag (een tweede oplossing vinden).

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Een oplossing vinden is iets anders dan zeker weten dat het niet beter kan (zelf ervaren) | Nog geen notatie, geen vaktermen |
| 1 | 7, 8 | Een toestand: precies opschrijven wie links en wie rechts staat | Nog geen overtochten, geen kaart |
| 2 | 9 tot en met 12 | De kaart van alle toestanden: een lijn is een overtocht, een route is een oplossing | De woorden graaf, knoop en toestandsruimte; die komen bij B1 en B3 |
| 3 | 13 | Een computer volgt precieze stappen en probeert alles; hij hoeft de puzzel niet te snappen | Geen code, geen woord "algoritme" (komt in B1.1), geen zoekstrategie |

**Ontdekken (slide 3 tot en met 5, 9 minuten).**

1. Slide 3 (4 minuten). Ik vertel het raadsel en wijs de vier regels aan. In tweetallen: een blaadje in vier stukjes scheuren, B, W, G en K erop, een pen als rivier. "Schuif en tel je overtochten."
2. Ik loop rond en verklap niets. Wie vastzit, krijgt één vraag: "Mag de boer ook iets mee terug nemen?" Wie het raadsel kent: "Vind een oplossing die echt anders is."
3. Slide 4 (4 minuten). Eén tweetal dicteert, ik klik in de rivierdemo. Ik laat eerst bewust een fout toe ("eerst de wolf"), zodat de klas de melding ziet. Daarna de oplossing van 7 overtochten. Als er tijd is: de tweede oplossing, met wolf en kool omgewisseld.
4. Slide 5 (1 minuut). "Jullie vonden 7. Niemand vond 5. Bewijst dat dat 5 niet kan?" Twee leerlingen noemen een idee. Ik reageer nog niet inhoudelijk; het antwoord komt op slide 12.

**Stap 1 (slide 7 en 8, 4 minuten).** B, W, G en K zijn de boer, de wolf, de geit en de kool. De streep is de rivier. De boot teken ik niet: die ligt waar de boer is. Ik benoem wat ik weglaat: "De kleur van de boot telt niet, het weer telt niet. Alleen wie waar staat." Staat er aan een kant niemand, dan schrijf ik een streepje: `- | BWGK`. Op de klik schrijft iedereen de toestand na "de boer vaart alleen terug" op het wisbordje (`BWK | G`). De volgorde van de letters maakt niet uit, ik houd B, W, G, K aan.

**Stap 3 (slide 13, 2 minuten).** "Kijk wat ik net deed. Ik was niet slim. Ik heb bij elke toestand alles geprobeerd en opgeschreven wat mocht. Dat kan een machine ook. Daarom moest alles zo precies: de toestand, de regels, de stappen." Dan de wisbordjes: "Moet de computer de puzzel snappen om deze stappen te volgen? Ja of nee." (nee). Daarna één gerichte vraag: "Wanneer is de computer klaar?" (als er geen nieuwe toestand meer bij komt).

## Voordoen (hardop denken)

**Slide 9, 5 minuten.** Ik bouw het begin van de kaart. Eén klik per denkstap. Bij elke toestand zeg ik dezelfde drie zinnen, zodat de leerlingen het patroon horen:

1. "Waar is de boer?"
2. "Wat kan hij meenemen?"
3. "Is wat er dan ontstaat veilig?"

Wat ik hardop zeg per klik:

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Ik begin met opschrijven wat ik weet. Iedereen staat links: BWGK, streep, niemand." |
| 1 | "Waar is de boer? Links. Wat kan hij meenemen? Niets, de wolf, de geit of de kool. Dat zijn vier overtochten. Ik schrijf ze alle vier op, ook als ik al denk dat ze fout zijn." Dan de voorspelvraag: "Welke van deze vier zijn veilig?" |
| 2 | "Is het veilig? Boer alleen weg: wolf, geit en kool blijven achter, dat gaat mis. Wolf mee: geit en kool blijven samen, mis. Kool mee: wolf en geit samen, mis. Alleen de geit meenemen kan: WK, streep, BG." |
| 3 | "Opnieuw. Waar is de boer? Rechts, met de geit. Wat kan hij meenemen? De geit, of niets. Met de geit terug ben ik weer bij het begin: dat is dezelfde lijn, de andere kant op. Alleen terug geeft iets nieuws: BWK, streep, G. Veilig? Ja, de geit staat alleen." |
| 4 | "Waar is de boer? Links, met de wolf en de kool. Wat kan hij meenemen? De wolf of de kool. Alleen varen kan ook, maar dan ga ik terug over de lijn die er al staat. Wolf mee: K, streep, BWG. Kool mee: W, streep, BGK. Allebei veilig, want de boer staat erbij. De kaart splitst." |
| 5 | "Nu jullie. Waar is de boer in K, streep, BWG? Wat kan hij meenemen? En wat is dan veilig?" |

Vanaf klik 3 laat ik de klas de drie zinnen meezeggen. Twee dingen benoem ik expliciet: een lijn is een overtocht die je heen en terug kunt varen, en een toestand die er al staat teken ik niet nog een keer.

**Op het bord bij slide 11 (ik doe).** Vanaf `K | BWG`: "De boer staat rechts met de wolf en de geit. Alleen terug: links komt BK, rechts blijven wolf en geit samen. Niet veilig, die teken ik niet. Wolf mee terug: dat is de lijn waar ik vandaan kom. Geit mee terug: BGK, streep, W. Veilig en nieuw. Die teken ik."

## Begeleide inoefening en controle van begrip

Zeven momenten waarop iedereen antwoordt. De regel is steeds dezelfde: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Schrijf de toestand op nadat de boer alleen is teruggevaren | `BWK \| G` | 1 | Nog één samen: "de boer brengt de wolf weg" (`K \| BWG`) |
| 2 | 8 | Welke toestand is niet veilig? | C (`WG \| BK`) | 1 | Twee toestanden op het bord (`GK \| BW`, `BGK \| W`), mondeling per rij |
| 3 | 10 | `K \| BWG`: welke overtocht terug is niet veilig? | A (boer alleen) | 2 | De drie overtochten op het bord uitschrijven |
| 4 | 11 | Hoeveel toestanden heeft jouw kaart? | 10 | 2 | De kaart op slide 12 samen nalopen, zelfstandig werken inkorten |
| 5 | 12 | Kan het in minder dan 7 overtochten? Ja of nee | Nee | 2 | Een leerling die "ja" zegt wijst een kortere route aan op de kaart |
| 6 | 13 | Moet de computer de puzzel snappen om de vier stappen te volgen? Ja of nee | Nee | 3 | "Bij welke van de vier stappen moet je nadenken?" Samen de stappen nalopen |
| 7 | 15 | Exit-ticket | zie Afsluiting | 1, 2, 3 | Start van S.2 aanpassen |

**Begeleide inoefening (slide 11, 6 minuten), werkblad opdracht 1.** Het begin van de kaart staat op het werkblad.

- Ik doe: de tak vanaf `K | BWG` op het bord, met de drie zinnen (zie Voordoen).
- Wij doen: de tak vanaf `W | BGK`. De klas zegt de drie zinnen voor, ik schrijf.
- Jij doet: de rest, tot iedereen rechts staat.
- Daarna op het wisbordje: het aantal toestanden op de kaart.

Wat de foute antwoorden betekenen:

- Moment 1, `WK | BG`: de leerling schrijft de oude toestand op en voert de overtocht niet uit.
- Moment 2, antwoord D (`BWG | K`): de leerling ziet wolf en geit samen en vergeet dat de boer erbij staat.
- Moment 2, antwoord A (`WK | BG`): de leerling denkt dat de wolf de kool eet. Terug naar de regels op slide 3.
- Moment 3, antwoord D: de leerling kijkt alleen naar de kant waar de boer aankomt. Zeg: "Kijk naar de kant waar de boer wegging."
- Moment 3, antwoord B of C: de leerling verwart "brengt je terug" met "niet veilig". Terug mogen is geen fout.
- Moment 4, 8 of 9 toestanden: een tak vergeten, meestal de onderste. Meer dan 10: een toestand twee keer getekend, of een onveilige toestand laten staan.
- Moment 5, ja: de leerling denkt dat slimmer zoeken nog iets oplevert. De kaart laat alle mogelijkheden zien; wat er niet op staat, bestaat niet.
- Moment 6, ja: de leerling denkt dat een computer inzicht nodig heeft. Elke stap is alleen proberen en de regels nalopen; nadenken komt er niet in voor.

## Zelfstandig werken

**Slide 14, 9 minuten.** Alleen starten als moment 4 en 5 goed gingen. Anders loop ik de kaart op slide 12 lijn voor lijn na en doen we opdracht 2a en 2b klassikaal; opdracht 3 wordt dan huiswerk.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 2a, 2b, 2c | De kaart lezen: kortste oplossing, aantal oplossingen, waarom "eerst de wolf" niet kan | in de les | in de les |
| 2d | Kan het in 8 overtochten? En in 9? | extra | in de les |
| 3 | Nieuwe puzzel (kikkers): toestanden opschrijven en de kaart tekenen | in de les, met een voorgedrukte kaart | in de les, zonder hulp |
| 4a, 4b | Redeneren: hoeveel toestanden zijn er, waarom is het aantal overtochten oneven | extra | huiswerk |
| 4c, 4d | Redeneren: waarom de kaart bewijst dat 7 het kortst is, en waarom de werkwijze altijd stopt | niet | huiswerk |
| 5 | Kikkers met twee tegen twee | extra | extra |

Haalbaarheid: opdracht 2a tot en met 2c kost ongeveer 3 minuten, opdracht 3 ongeveer 6. Vwo doet in dezelfde tijd ook 2d en tekent de kaart van opdracht 3 zonder hulp; opdracht 4 past daar niet meer bij en is huiswerk. Wat niet af is, is huiswerk. Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden.

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Boer en kool staan rechts. Schrijf de toestand op. (doel 1, antwoord: `WG | BK`; extra goed als de leerling erbij zet dat dit niet veilig is)
2. Hoe zie je op de kaart de kortste oplossing? (doel 2: de route van begin naar eind met de minste lijnen)
3. Waarom kan een computer deze puzzel oplossen? (doel 3: hij probeert volgens vaste stappen elke overtocht en heeft daar geen inzicht voor nodig)

Na de les sorteer ik de briefjes op vraag 3. Als veel leerlingen schrijven "omdat een computer slim is", begin ik S.2 met dat misverstand.

**Slide 16, 1 minuut.** Iedereen schrijft opnieuw één woord op het wisbordje: "Waar denk je nu aan bij informatica?" Ik vergelijk met de turflijst van het begin en kijk vooruit: de computer volgt stappen, volgende les schrijf jij ze.

## Differentiatie havo/vwo

- **Havo:** een toestand opschrijven, de kaart tekenen met een voorgedrukt begin en de kortste route aflezen. Bij de kikkerpuzzel staat de vorm van de kaart al op het werkblad en vult de leerling de toestanden in.
- **Vwo:** tekent de kaart van de kikkerpuzzel zonder hulp en redeneert thuis over het geheel (opdracht 4): hoeveel toestanden er hoogstens zijn (2⁴ = 16), waarom het aantal overtochten altijd oneven is, waarom de kaart bewijst dat 7 het kortst is en waarom de werkwijze altijd stopt. Dat is de aanloop naar correctheid en efficiëntie in B1.
- **Sneller klaar (beide):** opdracht 5, de kikkerpuzzel met twee tegen twee.
- **Meer steun nodig:** de papiertjes B, W, G en K blijven op tafel liggen. Wie een overtocht niet in het hoofd kan doen, schuift hem.

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| Informatica gaat over apparaten of over handig zijn met programma's | De woorden op slide 2 | Slide 16: dezelfde vraag opnieuw; we hebben 50 minuten geen computer gebruikt |
| Als niemand een kortere oplossing vindt, bestaat die niet | Antwoord op slide 5: "we hebben het toch geprobeerd?" | Slide 12: pas de kaart met alle toestanden bewijst het |
| Teruggaan is fout of zonde | Leerling weigert de geit mee terug te nemen | De kaart: de lijn K \| BWG naar BGK \| W is een overtocht terug, en zonder die lijn is er geen route |
| Een toestand is veilig als het goed gaat op de kant waar de boer aankomt | Antwoord D bij moment 3 | "Kijk naar de kant waar de boer wegging" |
| Een computer lost de puzzel op doordat hij slim is | Antwoord "ja" bij moment 6, exit-ticket vraag 3 | Slide 13: vier domme stappen, heel vaak herhaald |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- S.1` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, kladpapier om in vier stukjes te scheuren, briefjes voor het exit-ticket.
- Geen computers voor de leerlingen.
- Slide 4 is interactief en hangt niet aan het kliknummer. Bedien hem in het venster dat de klas ziet, niet in de presentatorweergave.
- Bron van de puzzel: het klassieke raadsel van de boer, de wolf, de geit en de kool. De kaart van toestanden is nagerekend met een eigen script (10 veilige toestanden, 2 kortste oplossingen van 7 overtochten).
