# Lesplan B1.4: Sorteren, waarom en hoe

| | |
| --- | --- |
| **Code** | B1.4 |
| **Domein** | B Grondslagen, subdomein B1 Algoritmen |
| **Eindtermen** | B1 (een standaardalgoritme herkennen en gebruiken: sorteren door selectie; beoordelen wanneer een algoritme loont) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Opus 5.5; nagekeken: Claude Fable 5.2 |
| **Vorige les** | B1.3 Binair zoeken |
| **Volgende les** | B1.5 Twee sorteeralgoritmen vergelijken |
| **Voorkennis** | binair zoeken werkt alleen op een gesorteerde lijst, en het grootste aantal vergelijkingen vind je door te halveren (B1.3); lineair zoeken kost in het ergste geval n vergelijkingen (B1.2); de drie eisen van een algoritme (B1.1); het kleinste of grootste tot nu toe onthouden (D1.14, het kaartspel); de wisselpuzzel met een hulpvakje (D1.2); `range(start, stop)` (D1.8); `for i in range(len(lijst))` om de index te weten (D1.14); een functie die de lijst zelf verandert en niets teruggeeft, zoals `shuffle` (D1.21) |

## Leerdoelen

Aan het eind van de les kan de leerling:

1. **beoordelen** wanneer eerst sorteren loont (evalueren): als je vaak in dezelfde lijst zoekt, niet als je één keer zoekt. Je laat het zien door bij een situatie ja of nee te zeggen, met één reden.
2. sorteren door selectie **uitvoeren** op een rij van hoogstens acht getallen (toepassen). Je laat het zien door na elke ronde de rij op te schrijven.
3. in de code van `sorteer` **aanwijzen** welke regels twee kaarten wisselen (begrijpen). Je laat het zien door die regels te noemen en te zeggen waarom je een hulpvakje nodig hebt.

De doelen komen pas op slide 5, na het kaartjesspel. Woorden in deze les: plek, ronde, wissel, gesorteerd en ongesorteerd deel, sorteren door selectie. Schrijf ook de Engelse naam **selection sort** op het bord: B1.5 en B1.6 gebruiken die.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over binair zoeken, traceervraag over de kleinste | Schrijft een letter op |
| 0:03 | Ontdekken | 3 en 4 | Kaartjesspel: sorteren met zo weinig mogelijk wissels | Wisselt kaartjes, turft |
| 0:12 | Leerdoelen | 5 | Noemt de drie doelen | Luistert |
| 0:13 | Voordoen | 6 | Sorteert zes kaarten hardop | Zegt de kleinste vanaf ronde 2 |
| 0:19 | Controle van begrip | 7 en 8 | Twee wisbordvragen | Kiest een letter |
| 0:23 | Begeleide inoefening | 9 | Doet ronde 1 voor, laat dan los | Werkblad opdracht 1 |
| 0:28 | Uitleg: de code | 10 en 11 | De twee functies, regel voor regel | Zegt wat elke regel doet |
| 0:32 | Controle van begrip | 12 | Wisbordvraag: welke regels wisselen? | Kiest een letter |
| 0:34 | Uitleg: loont het? | 13 | Vier voorspellingen | Voorspelt per regel |
| 0:37 | Controle van begrip | 14 | Wisbordvraag: welke situatie? | Kiest een letter |
| 0:39 | Zelfstandig werken | 15 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:46 | Afsluiting | 16 en 17 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 6: 6 minuten, en de klas zegt vanaf klik 8 de kleinste voor.

> **Loopt de les uit?** Laat bij het kaartjesspel één tweetal vertellen in plaats van twee, en klik op slide 6 ronde 2 tot en met 5 sneller door. Kort daarna het zelfstandig werken in tot 5 minuten: havo maakt opdracht 5 thuis, vwo opdracht 6. Sla controle 3 en 5 en het exit-ticket nooit over.

Ging vraag 2 van het exit-ticket van B1.3 slecht, doe dan vóór slide 2 één halveeropgave op het bord: "60 gesorteerde getallen, hoeveel vergelijkingen hoogstens?" (60, 30, 15, 7, 3, 1: zes). Die 2 minuten gaan af van het zelfstandig werken.

## Voorkennis activeren

**Slide 2, 3 minuten.** Hoeveel vergelijkingen kost binair zoeken hoogstens bij 1000 gesorteerde getallen? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: A (10). 1000, 500, 250, 125, 62, 31, 15, 7, 3, 1.
- B (500): het gemiddelde van lineair zoeken. C (1000): lineair zoeken in het ergste geval. D (20): verwisseld met een miljoen.

Daarna twee vragen, mondeling:

- `kleinste = 7`, dan voor elk getal in `[9, 4, 6]`: is het kleiner dan `kleinste`, dan wordt `kleinste` dat getal. "Wat is `kleinste` aan het eind?" Vier. Wie 6 zegt, onthoudt de laatste in plaats van de kleinste.
- "En als die 1000 getallen door elkaar staan?" Dan kan binair zoeken niet. "Van 1000 naar 10, maar alleen als iemand de lijst eerst sorteert. Wie doet dat, en hoe?"

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee, en tussen de stappen doet de klas iets.

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 en 4 | Zoek de kleinste en wissel hem naar voren | De naam, code |
| 1 | 6 | Het gesorteerde deel groeit elke ronde met één; na n − 1 rondes klaar | Andere sorteeralgoritmen (B1.5) |
| 2 | 10 en 11 | De plek van de kleinste vinden, en wisselen met een hulpvakje | `a, b = b, a`, `sort()` |
| 3 | 13 | Sorteren loont pas als je vaak zoekt | Een formule voor het aantal vergelijkingen |

**Slides 3 en 4, 9 minuten.** Zeg tot slide 4 niets over een aanpak.

1. Elk tweetal legt de acht kaartjes in de volgorde van de slide op plek 0 tot en met 7. Regels: alleen twee kaartjes wisselen, de buur turft. Doel: van klein naar groot, met zo weinig mogelijk wissels.
2. Vier minuten spelen. Wie klaar is, begint opnieuw en probeert het met minder. Helpende vragen: "Welk kaartje hoort op plek 0? Hoe weet je dat zeker?"
3. Nabespreken: "Wie had er minder dan 10? Minder dan 8?" Het minimum is 7: elke wissel zet hier één kaartje goed, en het laatste ligt vanzelf goed.
4. Twee tweetallen vertellen hun aanpak. Vraag door: "Hoe vond je de kleinste?" "Ik zag het." "Een computer ziet het niet in één keer. Hoe moet hij het doen?" Het kaartspel van D1.14: de kleinste tot nu toe.
5. Slide 4: de zin van de klas. Geef dan de naam: sorteren door selectie, of selection sort.

Heeft een tweetal een andere aanpak (opschuiven, buren ruilen), zeg dan: "Mooi, die bewaren we. Volgende les vergelijken we twee manieren."

**Slides 10 en 11, 4 minuten.** Loop de code regel voor regel na met de rij van slide 6 en `start` 0, en noem de waarden hardop: "`plek_kleinste` is 0. `lijst[1]` is 29, kleiner dan 35, dus `plek_kleinste` wordt 1." Het antwoord komt uit op 4, net als op slide 6.

| Slide | Regels | Wat je zegt |
| --- | --- | --- |
| 10 | 2 | "De kleinste tot nu toe is de eerste van het deel. We onthouden de plek, want we moeten weten waar hij ligt." |
| 10 | 3 | "De rest van het deel, met `range` uit D1.8." |
| 10 | 4 en 5 | "Kleiner dan wat ik heb? Dan onthoud ik deze plek. Het kaartspel van D1.14." |
| 11 | 2 | "Eén ronde per plek, behalve de laatste." |
| 11 | 3 | "Zoek de kleinste in het ongesorteerde deel." |
| 11 | 4 tot en met 6 | "De wisselpuzzel uit D1.2, met een hulpvakje." |

Zeg erbij: "`sorteer` geeft niets terug. Hij verandert de lijst zelf, net als `shuffle`." Vraagt iemand wat er gebeurt als de kleinste al vooraan ligt: dan wisselt de code de kaart met zichzelf, en er verandert niets.

**Slide 13, 3 minuten.** Een lijst van 1000 getallen. Laat per regel eerst voorspellen.

| Klik | Regel | Uitkomst | Wat je zegt |
| --- | --- | --- | --- |
| 1 | 1 keer lineair zoeken | 1000 | "Met pech: alle 1000." |
| 2 | sorteren, alleen ronde 1 | 999 | "Dat is al evenveel als één keer zoeken, en er komen nog 998 rondes. Zoek je één keer, dan sorteer je niet." |
| 3 | 1000 keer lineair zoeken | 1 000 000 | "Duizend keer 1000." |
| 4 | 1000 keer binair zoeken | 10 000 | "Plus één keer sorteren, ongeveer een half miljoen. Samen ruim een half miljoen tegen een miljoen." |

Een leerling legt na klik 2 uit waarom ronde 1 al evenveel kost als één keer lineair zoeken. Hoe je alle vergelijkingen van sorteren telt, komt in B1.5.

**Verbinding:** op slide 10 en 11 hoort elke regel bij een stap van slide 6. Op slide 13 staat sorteren tegenover het binair zoeken uit B1.3.

## Voordoen (hardop denken)

**Slide 6, 6 minuten.** Zes kaarten: 35, 29, 42, 18, 7, 13. Rechts staat een wisbordje "kleinste tot nu toe". Ronde 1 gaat per vergelijking, de andere rondes in twee klikken. Stel bij elke ronde dezelfde drie vragen:

1. "Waar begint het ongesorteerde deel?"
2. "Wat is daar de kleinste?"
3. "Met welke plek wissel ik?"

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Ronde 1. Het ongesorteerde deel is alles. De kleinste zie ik niet in één keer, dus ik doe wat de computer doet. De kleinste tot nu toe is 35, op plek 0." |
| 2 tot 6 | "29 is kleiner: 29, plek 1. 42 niet. 18 wel: plek 3. 7 wel: plek 4. 13 niet. De kleinste is 7, op plek 4." |
| 7 | "Ik wissel met plek 0. 7 gaat naar voren, 35 naar plek 4. Plek 0 is klaar en verandert nooit meer." |
| 8 en 9 | "Ronde 2 begint op plek 1. De kleinste is 13, op plek 5. Wissel met plek 1." |
| 10 tot 13 | "Ronde 3: 18 naar plek 2. Ronde 4: 29 naar plek 3." |
| 14 en 15 | "Ronde 5: de kleinste van 35 en 42 is 35. Die ligt al goed, dus geen wissel." |
| 16 | "De laatste kaart is vanzelf de grootste. Zes kaarten, vijf rondes." |

Vanaf klik 8 zegt de klas de kleinste voordat je klikt. Na klik 16 legt een leerling uit waarom de laatste kaart vanzelf goed ligt: daarom zijn het n − 1 rondes.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | `5 2 8 1 9 3`: de rij na ronde 1? | C (1 2 8 5 9 3) | 2 | Terug naar slide 6, klik 1 tot en met 7 |
| 1b | 7 | Hoort plek 1 (de 2) na ronde 1 al bij het gesorteerde deel? (ja of nee) | Nee | 2 | Wijs op de grenslijn van slide 6: na ronde 1 ligt alleen plek 0 vast |
| 2 | 8 | Hoeveel rondes voor acht kaarten? | B (7) | 2 | Slide 6, klik 14 tot en met 16 |
| 3 | 9 | Opdracht 1: de rij na ronde 3 | 8 12 16 41 27 33 | 2 | Maak opdracht 1 samen af op het bord |
| 4 | 12 | Welke regels wisselen twee kaarten? | D (regel 4 tot en met 6) | 3 | De wisselpuzzel van D1.2 op het bord |
| 5 | 14 | Wanneer loont eerst sorteren? | B (de webwinkel) | 1 | Slide 13: regel 1 en 2 tegenover 3 en 4 |

Wat een fout antwoord betekent:

- Moment 1, A: de leerling schuift op in plaats van te wisselen. B: de eerste twee buren geruild. D: alles in één keer gesorteerd.
- Moment 1b, ja: de leerling denkt dat een kaart die toevallig goed lijkt al bij het gesorteerde deel hoort.
- Moment 2, A (8): de laatste kaart met zichzelf vergeleken. C (4): gedacht aan halveren. D (28): vergelijkingen geteld in plaats van rondes.
- Moment 3, `8 12 33 41 27 16`: een ronde te weinig. `8 12 16 27 33 41`: in het hoofd doorgesorteerd. Een kaart weg of dubbel: overschreven in plaats van gewisseld.
- Moment 4, A: de lus over de rondes. B: het zoeken van de kleinste. C: maar één van de drie regels; zonder regel 4 en 6 ben je een kaart kwijt.
- Moment 5, A of C: de leerling denkt dat sorteren altijd loont. Vraag: "Hoeveel werk is ronde 1 alleen al?" D: dan moet je steeds opnieuw sorteren.

**Slide 9, 5 minuten: werkblad opdracht 1.** Sorteer `41 16 33 8 27 12`.

- Ronde 1 doe jij op het bord; de klas zegt voor. 8 op plek 3, wissel met plek 0.
- Ronde 2 in tweetallen. Help wie twijfelt met een vraag: "Waar begint het ongesorteerde deel nu?"
- Ronde 3 tot en met 5 alleen. Daarna de rij na ronde 3 op het wisbordje (moment 3).

## Zelfstandig werken

**Slide 15, 7 minuten.** Begin pas als moment 3 en 5 goed gingen. Alles gaat op papier.

De slide noemt de route: havo maakt opdracht 2a en 5, vwo opdracht 3 en 6. De eerste twee minuten werkt iedereen alleen. Wie klaar is, maakt opdracht 7.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | vastzetting | Zes getallen sorteren | samen | samen |
| 2 | vastzetting | Nog een rij; een rij die al gesorteerd is | 2a in de les; 2b en 2c huiswerk | 2b en 2c huiswerk |
| 3 | verdieping | De code sporen en aanpassen | huiswerk | in de les |
| 4 | synthese | De functies typen en testen | extra | huiswerk (computer) |
| 5 | verdieping | Loont sorteren? Vier situaties | in de les | huiswerk |
| 6 | verdieping | Wat na elke ronde waar blijft; hoogstens n − 1 wissels | niet | in de les |
| 7 | synthese | Namen sorteren, van groot naar klein | extra | extra |

Huiswerk: havo opdracht 2b, 2c en 3 (ongeveer 12 minuten), vwo opdracht 2b, 2c, 4 en 5 (ongeveer 20 minuten). Wie bij moment 3 of 5 fout had, maakt eerst met jou opdracht 1 af. Let op twee fouten: wisselen met plek 0 in plaats van met het begin van het ongesorteerde deel, en kaarten die verdwijnen. Vraag dan: "Tel je kaarten: zijn het er nog zes?"

## Afsluiting (exit-ticket)

**Slide 16, 3 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Sorteer `6 4 1 7 3` door selectie. Wat is de rij na ronde 1 en na ronde 2? (doel 2, antwoord: `1 4 6 7 3` en `1 3 6 7 4`)
2. Een app zoekt elke seconde in dezelfde lijst van een miljoen namen. Waarom loont het om die lijst één keer te sorteren? (doel 1, antwoord: daarna kan de app binair zoeken, zo'n 20 vergelijkingen in plaats van een miljoen)
3. Wat snap je nog niet helemaal?

Doel 3 zag je bij moment 4. Na de les: vraag 1 goed … %, `1 6 4 7 3` … %, `1 3 4 6 7` … %. Vraag 2 noemt binair zoeken … %. Heeft minder dan 80% vraag 1 goed, neem dan aan het begin van B1.5 extra tijd voor de vraag over ronde 1.

**Slide 17, 1 minuut.** "Bij het kaartjesspel hadden sommigen een andere aanpak. Is die beter of slechter? Volgende les vergelijken we twee manieren van sorteren."

## Differentiatie havo/vwo

- **Havo:** sorteren door selectie met de hand, per ronde de rij opschrijven, en zeggen of sorteren loont. De code komt in de les aan bod (moment 4); thuis spoort havo hem (opdracht 3).
- **Vwo:** spoort de code al in de les en redeneert waarom er hoogstens n − 1 wissels zijn en wat na elke ronde waar blijft (opdracht 6). Dat bereidt correctheid in B1.8 voor. Thuis typt en test vwo de functies (opdracht 4).
- **Sneller klaar:** opdracht 7.
- **Meer steun nodig:** laat de leerling bij opdracht 2a de kaartjes echt wisselen en na elke ronde de rij opschrijven.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Sorteren door selectie | sorteren door selectie (selection sort) | Elke ronde de kleinste van het ongesorteerde deel naar voren wisselen | De rondes van slide 6 | Kaarten opschuiven |
| Ronde | ronde | Eén keer de kleinste zoeken en wisselen | Ronde 1: 7 naar plek 0 | Eén vergelijking |
| Wissel | wissel | Twee kaarten van plek ruilen, met een hulpvakje | Regel 4 tot en met 6 van `sorteer` | Een kaart overschrijven |
| Gesorteerd deel | gesorteerd deel | De plekken links van de grenslijn, die niet meer veranderen | Plek 0 na ronde 1 | De hele rij na ronde 1 |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Je ziet in één keer welke de kleinste is | "Gewoon de kleinste pakken" | Vraag bij het nabespreken hoe een computer het doet | Slide 6, ronde 1: één kaart tegelijk | hypothese |
| De kleinste moet steeds naar plek 0 | Plek 0 verandert steeds | "Waar begint het ongesorteerde deel?" | Wijs de grenslijn op slide 6 aan | hypothese |
| Bij een wissel schuift de rest op | Moment 1, A | Zeg bij klik 7 dat de rest blijft liggen | Slide 6, klik 7 | hypothese |
| Wisselen is overschrijven | Een kaart dubbel of weg | Haal de wisselpuzzel van D1.2 op | Zonder hulpvakje ben je er een kwijt | hypothese |
| Je hebt n rondes nodig | Moment 2, A | Zeg bij klik 16 dat de laatste vanzelf goed ligt | Slide 6, klik 16 | hypothese |
| Sorteren loont altijd | Moment 5, A of C | Laat slide 13 eerst voorspellen | Ronde 1 kost al evenveel als één keer zoeken | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Per tweetal acht kaartjes: 61, 18, 4, 37, 12, 29, 85 en 50. Ze staan onderaan het werkblad; knip ze vooraf uit, want knippen in de les kost te veel tijd.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Geen computers in de les. Opdracht 4 (vwo) is huiswerk op de computer, met Python (bijvoorbeeld Thonny).
- Unplugged, als alternatief voor het kaartjesspel: [Sorteren met kaarten](https://www.informaticaunplugged.nl/de-werkvormen/sorteren-met-kaarten/) van Informatica Unplugged (TU Delft en Radboud Universiteit, CC BY-SA 4.0, ongeveer 25 minuten). Haal de bestanden van hun site.
