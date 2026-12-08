# Lesplan B1.3: Binair zoeken

| | |
| --- | --- |
| **Code** | B1.3 |
| **Domein** | B Grondslagen, subdomein B1 Algoritmen |
| **Eindtermen** | B1 (standaardalgoritme herkennen en gebruiken, efficiëntie onderzoeken), D2 (programmacode lezen en aanpassen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | B1.2 Lineair zoeken |
| **Volgende les** | B1.4 Sorteren: waarom en hoe |
| **Voorkennis** | lijsten en indexen (D1.13), `while` (D1.7), functies met return (D1.10, D1.11), lineair zoeken dat de hele lijst afloopt en het begrip "ergste geval" (B1.2) |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. binair zoeken met de hand **uitvoeren** op een gesorteerde lijst van hoogstens 15 elementen (toepassen). Je laat het zien door per ronde `laag`, `hoog` en `midden` te noteren;
2. in eigen woorden **uitleggen** waarom binair zoeken alleen werkt op een gesorteerde lijst (begrijpen). Je laat het zien door dat in twee zinnen op te schrijven;
3. voor een lijst van n elementen het grootste aantal vergelijkingen **voorspellen** door te halveren (vwo: met ⌊log₂ n⌋ + 1), en dat vergelijken met lineair zoeken (toepassen). Je laat het zien door dat getal op te schrijven voor 8, 32, 500 en 1 miljoen elementen.

Waarom dit ertoe doet: bijna elke zoekfunctie in een app, database of zoekmachine leunt op dit idee. Het is ook het eerste algoritme waarbij leerlingen zien dat een slimmer idee meer oplevert dan een snellere computer.

De doelen komen op slide 6, na het raadspel. Dat is een bewuste keuze: de leerlingen ontdekken het halveren eerst zelf. Daarna geef ik het een naam en zeg ik wat ze ermee gaan kunnen. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Vraag over lineair zoeken, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:04 | Ontdekken | 3, 4, 5 | Raadspel, daarna de vakjesdemo | Raadt in tweetallen, telt vragen, stuurt de demo |
| 0:12 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:13 | Uitleg stap 1 | 7 | De voorwaarde: gesorteerd, met wisbordvraag | Schrijft ja of nee, geeft voorbeelden |
| 0:16 | Voordoen | 8 | Denkt hardop bij de drie wijzers | Kijkt, zegt mee vanaf ronde 2 |
| 0:22 | Controle van begrip | 9, 10 | Twee wisbordvragen | Schrijft, steekt op |
| 0:25 | Uitleg stap 2 | 11 | Koppelt elke regel code aan een zin, doet "niet gevonden" voor op het bord | Wijst de regel aan bij een zin |
| 0:29 | Begeleide inoefening | 12 | Ronde 1 op het bord, daarna loslaten | Werkblad opdracht 1a |
| 0:34 | Uitleg stap 3 | 13, 14 | Halveren tellen, wisbordvraag | Voorspelt eerst, kijkt dan |
| 0:37 | Zelfstandig werken | 15 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 16, 17 | Exit-ticket, vooruitblik | Vult briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 8: 6 minuten, waarin de klas vanaf ronde 2 meezegt.

Loopt de les uit: sla 8 miljard op slide 13 over en kort het zelfstandig werken in; opdracht 4 wordt dan helemaal huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Eén ophaalvraag uit B1.2: hoeveel vergelijkingen kost lineair zoeken bij 1000 elementen in het ergste geval? Iedereen schrijft een letter op het wisbordje en houdt het op mijn teken tegelijk omhoog.

- Goed antwoord: C (1000).
- Wie B (500) kiest, denkt aan het gemiddelde geval. Benoem het verschil tussen gemiddeld en ergste geval.
- Wie D (1 000 000) kiest, denkt dat je alles met alles vergelijkt.
- Vervolgvraag, mondeling: "En als de lijst tien keer zo lang wordt?" Tien keer zoveel. Dat lineaire verband heb ik straks nodig als contrast.
- Tweede vraag, mondeling, uit D1.13: "Welke index heeft het eerste element van een lijst?" Nul. Dat heb ik straks nodig bij `laag = 0`.

Daarna het raadspel (slide 3): dat haalt voorkennis van buiten school op. Iedereen heeft weleens "hoger of lager" gespeeld of een woord in een woordenboek gezocht.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Met elke vraag valt de helft af (zelf ontdekt) | Nog geen namen, geen code |
| 1 | 7 | Het werkt alleen op een gesorteerde lijst | Nog geen wijzers |
| 2 | 8 | Drie wijzers: `laag`, `hoog`, `midden` | Nog geen Python |
| 3 | 11 | Dezelfde stappen als code, en stoppen als `laag` groter is dan `hoog` | Geen teller, geen varianten |
| 4 | 13 | Het aantal vergelijkingen groeit heel langzaam | Havo: geen logaritme |

**Ontdekken (slide 3 tot en met 5, 8 minuten).**

1. Eén ronde klassikaal: ik heb een getal onder de 100, de klas vraagt "hoger of lager dan …?". Ik turf de vragen op het bord.
2. Eén ronde in tweetallen. Opdracht: tel je vragen, wie heeft de minste nodig?
3. Vakjesdemo (slide 4). Een gesorteerde rij van 31 dichte vakjes. De klas zegt welk vakje open moet. Ronde 1 vrij, ronde 2 met "Toon wat wegvalt" aan en de vraag "kan het met minder?". Daarna voorspelt de klas hoeveel vakjes elke manier opent, en speel ik lineair en binair af op dezelfde rij.
4. Nog op slide 4: een leerling zegt de strategie in eigen woorden. Daarna pas slide 5 met de zin "Met elke vraag valt de helft af".

**Halveren tellen (slide 13).** De klas voorspelt op een wisbordje hoeveel vergelijkingen 1000 getallen hoogstens kosten. Dan kijkt ze naar het aantal balken. Daarna verklaart een leerling waarom het er zo weinig zijn.

**Verbinding:** op slide 11 wijst een leerling bij elke regel code de zin aan die ik op slide 8 hardop zei (van weergave naar weergave), en op slide 8 en 13 zet ik binair tegenover het lineair zoeken van B1.2.

Ik zeg tot slide 5 niets over halveren. Vragen die helpen: "Waarom dat vakje?", "Wat weet je nu over alles links ervan?".

## Voordoen (hardop denken)

**Slide 8, 6 minuten.** De rij heeft 15 getallen, ik zoek 37. Eén klik per denkstap. Ik zeg elke ronde dezelfde drie zinnen, zodat de leerlingen het patroon horen:

1. "Waar is het midden?" (laag plus hoog, delen door twee, naar beneden afronden)
2. "Wat staat daar?"
3. "Welke helft valt af?"

Wat ik hardop zeg per klik:

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Het kan nog overal zitten. Ik zet een wijzer op het begin en een op het eind: laag is 0, hoog is 14." |
| 2 | "Waar is het midden? 0 plus 14 is 14, gedeeld door 2 is 7. Wat staat daar? 31." |
| 3 | "31 is kleiner dan 37. Alles links van 31 is nog kleiner en valt dus af. En 31 zelf heb ik al bekeken, die valt ook af. Laag wordt 8." |
| 4 | "Weer: waar is het midden? 8 plus 14 is 22, de helft is 11. Daar staat 52." |
| 5 | "52 is te groot. Alles rechts ervan is nog groter. Hoog wordt 10." |
| 6 | "Midden: 8 plus 10 is 18, de helft is 9. Daar staat 41." |
| 7 | "Te groot. Hoog wordt 8. Kijk: laag en hoog wijzen nu naar hetzelfde vakje." |
| 8 | "Midden is 8. Daar staat 37. Gevonden, in vier vergelijkingen. Met lineair zoeken waren het er negen geweest." |

Vanaf klik 4 laat ik de klas de drie zinnen meezeggen. Ik benoem expliciet dat midden zelf ook afvalt. Het delen en naar beneden afronden (`//`) komt direct daarna terug in de wisbordvraag op slide 9.

**Slide 11, 4 minuten.** Bij elke gemarkeerde regel vraag ik: "Welke zin van net is dit?" en zeg ik de waarden van `laag`, `hoog` en `midden` hardop. Wie hier afhaakt, kan de code ook niet schrijven: ik ga dan terug naar de wijzers op slide 8. Eén ding is nieuw, bij de laatste regel: wat als het getal er niet in zit? Dat doe ik voor op het bord met de rij van slide 7 (3 7 11 14 19 23 28), ik zoek 20:

- "Midden is 3, daar staat 14. Te klein, laag wordt 4."
- "Midden is 5, daar staat 23. Te groot, hoog wordt 4."
- "Midden is 4, daar staat 19. Te klein, laag wordt 5."
- "Nu is laag 5 en hoog 4. Laag is hoog voorbijgelopen: er is geen vakje meer over. 20 zit er niet in. De functie geeft -1 terug."

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Kan binair zoeken op een rij die door elkaar staat? Ja of nee, en één woord waarom | Nee, je weet niet wat wegvalt | 2 | De rechterkolom van slide 7 samen nalopen |
| 2 | 9 | laag = 0, hoog = 9. Wat is midden? | A (4) | 1 | Nog één voorbeeld op het bord: laag = 5, hoog = 8 |
| 3 | 10 | Op midden staat 20 en je zoekt 35. Wat verandert? | B (laag = midden + 1) | 1 | Terug naar slide 8, klik 2 en 3 opnieuw |
| 4 | 12 | laag, hoog en midden in ronde 3, daarna het aantal vergelijkingen | 4, 6, 5 en 3 | 1 | Opdracht 1b samen doen |
| 5 | 14 | Lijst twee keer zo lang: hoeveel erbij? | A (1) | 3 | Terug naar slide 13: vergelijk 1000 en 1 miljoen |

**Begeleide inoefening (slide 12, 5 minuten), werkblad opdracht 1a.** Zoek 23 in een rij van 15.

- Ronde 1: ik vul de tabel op het bord in, de klas zegt voor (ik doe, jullie helpen).
- Ronde 2: in tweetallen (wij doen).
- Ronde 3: alleen (jij doet).
- Na ronde 3 op het wisbordje: `laag`, `hoog` en `midden` van die ronde. Daarna het aantal vergelijkingen.

Wat de foute antwoorden betekenen:

- Moment 2, antwoord B (4,5): de leerling ziet niet dat een plek een heel getal is.
- Moment 2, antwoord C (5): de leerling rondt 4,5 gewoon af. `//` kapt altijd naar beneden af.
- Moment 3, antwoord A: richting goed, maar midden blijft meedoen. Laat zien dat de lus dan kan blijven hangen (werkblad opdracht 4b gaat hierover).
- Moment 3, antwoord C of D: richting omgedraaid. Terug naar de rij met wijzers.
- Moment 4, antwoord 4 vergelijkingen: de leerling zoekt door na de vondst. Antwoord 2: de ronde waarin je het getal vindt, is niet meegeteld.
- Moment 5, antwoord B (2): de leerling ziet dat het weinig is, maar koppelt verdubbelen nog niet aan één extra halvering.
- Moment 5, antwoord C: de leerling denkt nog lineair.

## Zelfstandig werken

**Slide 15, 9 minuten.** Begin pas als moment 4 en 5 goed gingen. Gingen ze niet goed, doe dan eerst opdracht 1b klassikaal en kort het zelfstandig werken in.

De instructie telt mee in de negen minuten en staat ook op de slide:

- Wat: havo opdracht 2, 3, 4a en 4b; vwo opdracht 3, 4b en 5. Vond je 1a lastig, begin dan met 1b.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: negen minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 6.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1b | vastzetting | Nog een keer zoeken, ronde 1 is ingevuld | wie 1a lastig vond | wie 1a lastig vond |
| 2 | vastzetting | Zoeken naar een getal dat er niet in zit | in de les | overslaan |
| 3 | vastzetting | Vergelijkingen voorspellen voor 8, 32, 500 en 1 miljoen getallen | in de les | in de les |
| 4a | vastzetting | Uitvoer voorspellen | in de les | huiswerk |
| 4b | verdieping | Een fout opsporen met de hand | in de les | in de les |
| 4c | synthese | Python: een teller toevoegen | huiswerk | huiswerk |
| 5 | verdieping | Redeneren: de formule, en waarom het algoritme klopt | extra | in de les |
| 6 | synthese | De computer raadt jouw getal | extra | extra |

Wie bij moment 4 of 5 fout had, werkt de eerste minuten met mij aan opdracht 1b en gaat daarna zelfstandig verder. Opdracht 4a en 4b kunnen op papier; 4c en 6 hebben een computer nodig. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 1 en 2 vraag ik "Wat is je volgende stap?", bij 3 en 4b "Hoe controleer je dat?".

## Afsluiting (exit-ticket)

**Slide 16, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Waarom moet de lijst gesorteerd zijn? (doel 2)
2. Een lijst heeft 100 elementen. Hoeveel vergelijkingen hoogstens? (doel 3, antwoord: 7)
3. Wat snap je nog niet helemaal?

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %. Vraag 2: 7 … %, 6 … %, 50 … %, 100 … %, anders … %. Is minder dan 80% goed bij vraag 2, dan begin ik B1.4 met één extra opgave over halveren.

Slide 17 is de vooruitblik: binair zoeken is snel, maar iemand moet de lijst eerst sorteren. Wat kost dat?

## Differentiatie havo/vwo

- **Havo:** het aantal vergelijkingen bepalen door te halveren en te tellen (vastzetting). Geen logaritme. Opdracht 2 (zoeken naar iets wat er niet is) hoort bij de basis.
- **Vwo:** de formule ⌊log₂ n⌋ + 1 (het werkblad legt de notatie uit, voor het geval de logaritme bij wiskunde nog niet is geweest), en in opdracht 5 (verdieping) een redenering waarom het algoritme altijd klopt: als het doel in de lijst zit, zit het tussen `laag` en `hoog`. Dat is de aanloop naar correctheid in B1.8.
- **Sneller klaar (beide):** opdracht 6 (synthese), het raadspel omgedraaid in Python.
- **Meer steun nodig:** opdracht 1b, waar ronde 1 al is ingevuld.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Binair zoeken | binair zoeken | Zoeken in een gesorteerde lijst, waarbij elke vergelijking de helft weggooit | Een woord opzoeken in een woordenboek | Elk element langslopen |
| Midden | midden | De plek halverwege het stuk dat nog over is | `laag` = 0 en `hoog` = 9 geeft plek 4 | Het gemiddelde van de getallen |
| Ergste geval | ergste geval | Het grootste aantal vergelijkingen dat je ooit nodig hebt | 7 bij 100 elementen | Het aantal als je het doel meteen in ronde 1 vindt |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Binair zoeken werkt op elke lijst | Moment 1 of een leerling die het op een ongesorteerde rij toepast | Eerst de vraag "wat valt weg?" (slide 4) | Slide 7, rechterkolom: "14 is te klein. En nu?" | Hypothese |
| Midden is het middelste getal qua waarde | Moment 2, antwoord B | Altijd "de plek in het midden" zeggen, nooit "het middelste getal" | Benadruk: midden is een plek, geen waarde | Hypothese |
| Midden blijft meedoen (`laag = midden`) | Antwoord A bij moment 3 | Op slide 8 zeggen dat midden zelf ook afvalt | Opdracht 4b: de lus blijft hangen | Hypothese |
| Twee keer zo lange lijst, twee keer zoveel werk | Antwoord C bij moment 5 | Slide 13 eerst laten voorspellen | Slide 13: van 1000 naar 1 miljoen is 10 erbij | Hypothese |
| Binair zoeken is altijd beter | Een leerling zegt dit bij de afsluiting | De vraag "wie sorteert?" op slide 17 | Vooruitblik: sorteren kost ook tijd (B1.4) | Hypothese |

## Materiaal

- Unplugged-alternatief: [Communiceren met knipperen](https://www.informaticaunplugged.nl/de-werkvormen/communiceren-met-knipperen/) van Informatica Unplugged (TU Delft en Radboud Universiteit, CC BY-NC-SA 4.0, ongeveer 15 minuten). Gebruik: halveren als strategie ("Wie is het?"), dient doel 3; goed als ophaalactiviteit of verdieping. Haal de PowerPoint en het werkblad van de site; ze staan bewust niet in deze map.
- Unplugged-alternatief: [Zeeslag](https://www.informaticaunplugged.nl/de-werkvormen/zeeslag/) van Informatica Unplugged (TU Delft en Radboud Universiteit, CC BY-NC-SA 4.0, ongeveer 20 minuten). Gebruik: ronde 1 en 2 (gokken, dan in het midden beginnen) als ontdekopening of als herhaling in de volgende les, dient doel 3. Haal de PowerPoint en het werkblad van de site; ze staan bewust niet in deze map.
- Deck: `slides.md` in deze map (`npm run les -- B1.3` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python voor opdracht 4c en 6 (mag ook als huiswerk).
- Slide 4 en 13 zijn interactief en hangen niet aan het kliknummer. Bedien ze in het venster dat de klas ziet, niet in de presentatorweergave.
