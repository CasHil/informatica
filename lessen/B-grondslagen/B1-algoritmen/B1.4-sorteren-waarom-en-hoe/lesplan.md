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

Aan het eind van deze les kan de leerling:

1. **beoordelen** wanneer eerst sorteren loont (evalueren): als je vaak zoekt in dezelfde lijst, niet als je één keer zoekt. Je laat het zien door bij een situatie te zeggen of sorteren loont, met één reden (gesorteerde gegevens maken binair zoeken mogelijk);
2. sorteren door selectie op een rij van hoogstens acht getallen **uitvoeren** (toepassen). Je laat het zien door na elke ronde de rij op te schrijven;
3. in de Python-code van `sorteer` **aanwijzen** welke regels twee kaarten wisselen (begrijpen). Je laat het zien door die regels te noemen en te zeggen waarom je het hulpvakje nodig hebt.

Waarom dit ertoe doet: in de vorige les bleek binair zoeken enorm snel, maar alleen als iemand de lijst eerst op volgorde zet. Je contacten, de bestanden op je computer en de producten in een webwinkel worden voortdurend gesorteerd. Vandaag ontdek je zelf een manier om dat te doen, en wanneer het de moeite waard is.

De doelen komen op slide 5, na het kaartjesspel. De slide toont per doel het werkwoord en het criterium. De leerlingen vinden eerst zelf hoe je met zo weinig mogelijk wissels sorteert, daarna krijgt de aanpak een naam.

Woorden in deze les: **sorteren** (op volgorde zetten, hier van klein naar groot), **plek** (de index, zoals in B1.2 en B1.3), **ronde** (één keer de kleinste zoeken en wisselen), **wissel** (twee kaarten ruilen van plek), **gesorteerd deel** en **ongesorteerd deel**, **sorteren door selectie**, in het Engels **selection sort**. Ik schrijf beide namen op het bord en gebruik ze allebei: B1.5 en B1.6 zeggen selection sort, insertion sort en merge sort.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Vraag over binair zoeken, wisbordjes, en een traceervraag over de kleinste tot nu toe | Schrijft een letter, steekt op, zegt de uitkomst |
| 0:03 | Ontdekken | 3, 4 | Kaartjesspel: sorteren met zo weinig mogelijk wissels | Wisselt kaartjes in tweetallen, turft, zegt de aanpak |
| 0:12 | Leerdoelen | 5 | Benoemt de drie doelen en het waarom | Luistert |
| 0:13 | Uitleg stap 1 en voordoen | 6 | Sorteert zes kaarten hardop, ronde 1 per vergelijking | Kijkt, zegt mee vanaf ronde 2 |
| 0:19 | Controle 1 en 2 | 7, 8 | Twee wisbordvragen | Kiest een letter |
| 0:23 | Begeleide inoefening, controle 3 | 9 | Ronde 1 op het bord, dan loslaten | Werkblad opdracht 1 |
| 0:28 | Uitleg stap 2 | 10, 11 | De twee functies in Python | Zegt bij elke regel wat hij doet |
| 0:32 | Controle 4 | 12 | Wisbordvraag: welke regels wisselen? | Kiest een letter |
| 0:34 | Uitleg stap 3 | 13 | Wat kost sorteren en wat levert het op? Vier voorspellingen | Voorspelt per regel, rekent mee |
| 0:37 | Controle 5 | 14 | Wisbordvraag: welke situatie? | Kiest een letter |
| 0:39 | Zelfstandig werken | 15 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 16, 17 | Exit-ticket, vooruitblik | Vult briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 6: 6 minuten, waarin de klas vanaf klik 8 de kleinste voorzegt.

De tijden per fase: 3 + 9 + 1 + 6 + 4 + 5 + 4 + 2 + 3 + 2 + 7 + 4 = 50 minuten.

Loopt de les uit: eerst vervalt het nabespreken van de tweede aanpak bij het kaartjesspel (ik laat één tweetal vertellen in plaats van twee, scheelt 1 minuut). Dan klik ik ronde 2 tot en met 5 op slide 6 sneller door: de klas zegt alleen de kleinste (scheelt 2 minuten). Is dat niet genoeg, dan kort ik het zelfstandig werken in tot 5 minuten: havo maakt opdracht 5 thuis, vwo opdracht 6. Controle 3, 5 en het exit-ticket sla ik nooit over.

**Wat er uit B1.3 kan blijven liggen.** B1.3 belooft: bij veel foute antwoorden op vraag 2 van het exit-ticket (100 getallen, hoeveel vergelijkingen hoogstens? Antwoord 7) begin ik deze les met één extra halveeropgave. Dan doe ik vóór slide 2 op het bord: "Een gesorteerde lijst heeft 60 getallen. Hoeveel vergelijkingen hoogstens?" Ik halveer met de klas: 60, 30, 15, 7, 3, 1. Zes getallen, dus zes vergelijkingen. "Ook de laatste, als er nog één over is, moet je bekijken." Dat kost 2 minuten. Die tijd haal ik uit het zelfstandig werken (5 minuten in plaats van 7): havo maakt opdracht 5 thuis, vwo opdracht 6. In een gewone les gebeurt dit niet.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit B1.3: een gesorteerde lijst van 1000 getallen; hoeveel vergelijkingen kost binair zoeken hoogstens? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: A (10). Halveren: 1000, 500, 250, 125, 62, 31, 15, 7, 3, 1. Tien stappen.
- Wie B (500) kiest, denkt aan het gemiddelde van lineair zoeken. Wie C (1000) kiest, denkt aan lineair zoeken in het ergste geval. Wie D (20) kiest, verwart het met een miljoen getallen uit opdracht 3 van B1.3.
- Ophaalvraag uit een eerdere unit (D1.14), mondeling en als traceervraag: `kleinste = 7`, dan voor elk getal in `[9, 4, 6]`: "is het getal kleiner dan `kleinste`? Dan wordt `kleinste` dat getal." "Welke waarde heeft `kleinste` aan het eind?" Vier. Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Wie 6 zegt, onthoudt de laatste in plaats van de kleinste; dat is precies wat ik straks in `plek_van_kleinste` nodig heb.
- Vervolgvraag, mondeling: "En als diezelfde 1000 getallen door elkaar staan?" Dan kan binair zoeken niet; lineair kost tot 1000. "Van 1000 naar 10. Maar alleen als iemand de lijst eerst op volgorde zet. Wie doet dat, en hoe?" Dat is de vraag van het einde van B1.3.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | Zoek de kleinste en wissel hem naar voren; herhaal met de rest (zelf ontdekt) | Nog geen naam, geen code |
| 1 | 6 | Sorteren door selectie als algoritme: de kleinste zoeken met "de kleinste tot nu toe", wisselen, en het gesorteerde deel groeit elke ronde met één; na n − 1 rondes klaar | Geen andere sorteeralgoritmen (B1.5), geen tellen van alle vergelijkingen (dat doet B1.5; hoe het groeit komt in B1.7) |
| 2 | 10, 11 | De code: een functie die de plek van de kleinste vanaf een startplek geeft, en een functie die per ronde wisselt met een hulpvakje | Geen `a, b = b, a`, geen lus in een lus in één functie, geen `sort()` |
| 3 | 13 | Sorteren kost meer dan één keer lineair zoeken; het loont als je vaak zoekt | Geen formule voor het aantal vergelijkingen; alleen ronde 1 wordt geteld |

**Verbinding:** op slide 10 en 11 koppelt de klas elke regel code aan de stap van het kaartjesspel op slide 6 (van weergave naar weergave), en op slide 13 zet ik sorteren tegenover het binair zoeken van B1.3 (de vorige les).

Bewust niet in deze les: andere manieren om te sorteren. Leerlingen die bij het kaartjesspel een andere aanpak vinden (kaarten naar links laten schuiven tot ze goed liggen, of steeds twee buren ruilen), hoor ik dat graag; ik zeg dan: "Mooi, die bewaren we. Volgende les vergelijken we twee manieren." Wat ik niet beloof: dat hun aanpak in B1.5 terugkomt. Dat hangt ervan af welke manier B1.5 kiest. Ook niet aan bod: de ingebouwde `sorted()` en `.sort()` van Python. Wie ze kent, mag ze noemen; vandaag gaat het om wat erachter zit, zoals bij `max()` in D1.14.

**Ontdekken (slide 3 en 4, 9 minuten).**

1. Slide 3 (1 minuut uitleg). Elk tweetal krijgt een setje van acht kaartjes (61, 18, 4, 37, 12, 29, 85, 50) en legt ze in die volgorde op de plekken 0 tot en met 7 bovenaan het werkblad. De regels: je mag alleen twee kaartjes van plek laten wisselen. De rij blijft één rij. Je buur turft elke wissel. Het doel: van klein naar groot, met zo weinig mogelijk wissels.
2. Spelen (4 minuten). Ik loop rond en zeg niets over een aanpak. Wie klaar is, doet het nog een keer met minder wissels; de buur schudt dan terug naar de beginvolgorde op de slide. Help-vragen: "Welk kaartje hoort op plek 0? Hoe weet je dat zeker?" "Is er een wissel waarna een kaartje meteen goed ligt?"
3. Nabespreken (3 minuten). "Wie had er minder dan 10? Minder dan 8?" Het minimum is 7: elke wissel zet hier precies één kaartje goed, en het laatste kaartje ligt vanzelf goed. Twee tweetallen vertellen hun aanpak. Ik luister naar: "Ik zocht de kleinste en zette die op plek 0. Dan de kleinste van de rest op plek 1." Ik vraag door: "Hoe vond je de kleinste?" "Ik zag het." "Een computer ziet niet in één keer welke de kleinste is. Hoe moet hij het doen?" Iemand noemt het kaartspel van D1.14: één voor één, en de kleinste tot nu toe onthouden.
4. Slide 4 (1 minuut). De zin van de klas: zoek de kleinste, wissel hem naar voren, doe hetzelfde met de rest. Nu de naam: sorteren door selectie, in het Engels selection sort, omdat je elke ronde de kleinste selecteert. Beide namen gaan op het bord.

**Stap 2 (slide 10 en 11, 4 minuten).** Twee functies, net als bij het opdelen in D1.19: eerst de functiekaart, dan de code. Ik loop de code regel voor regel na met de rij van slide 6, `[35, 29, 42, 18, 7, 13]` en `start` 0, en noem de waarden hardop: "`plek_kleinste` is 0. `i` is 1: `lijst[1]` is 29, kleiner dan 35, dus `plek_kleinste` wordt 1." Zo komt het antwoord op 4 uit, net als op slide 6. Haken leerlingen af, dan ga ik terug naar de grenslijn op slide 6 en loop ik één regel opnieuw na met de waarden.

- Slide 10, `plek_van_kleinste(lijst, start)`: "Erin: de lijst en de plek waar het ongesorteerde deel begint. Eruit: de plek van de kleinste in dat deel." Bij elke klik: "Regel 2: de kleinste tot nu toe is de eerste van het deel. We onthouden de plek, niet de waarde, want we moeten straks weten waar hij ligt. Regel 3: de rest van het deel, met `range(start + 1, len(lijst))` uit D1.8. Regel 4 en 5: kleiner dan wat ik heb? Dan onthoud ik deze plek. Dit is het kaartspel van D1.14."
- Slide 11, `sorteer(lijst)`: "Regel 2: één ronde per plek, behalve de laatste. Regel 3: zoek de kleinste in het ongesorteerde deel. Regel 4 tot en met 6: de wisselpuzzel uit D1.2, met een hulpvakje." En: "`sorteer` geeft niets terug. Hij verandert de lijst zelf, net als `shuffle` uit D1.21." Ligt de kleinste al vooraan, dan is `k` gelijk aan `plek` en wisselt de code de kaart met zichzelf: er verandert niets. Met de hand slaan we zo'n wissel over en tellen we hem niet (zo telt B1.5 ook). Ik zeg dit alleen als iemand ernaar vraagt; vwo komt het tegen in opdracht 3c.

**Stap 3 (slide 13, 3 minuten).** Een lijst van 1000 getallen, vier regels. Per regel voorspelt de klas eerst, dan klik ik.

| Klik | Regel | Uitkomst | Wat ik zeg |
| --- | --- | --- | --- |
| 1 | 1 keer lineair zoeken | 1000 | "Door elkaar, met pech: alle 1000." |
| 2 | sorteren, alleen ronde 1 | 999 | "De eerste kaart is de kleinste tot nu toe, de andere 999 vergelijk ik ermee. Dat is al net zoveel werk als één keer lineair zoeken. En dan komen er nog 998 rondes. Zoek je één keer, dan sorteer je dus niet." |
| 3 | 1000 keer lineair zoeken | 1 000 000 | "Duizend keer 1000." |
| 4 | 1000 keer binair zoeken | 10 000 | "Duizend keer 10. Het sorteren komt erbij, maar dat doe je één keer. Met sorteren door selectie is dat hier ongeveer een half miljoen vergelijkingen (999 + 998 + ... + 1 = 499 500). Samen ruim een half miljoen tegen een miljoen, en bij elke zoekvraag erbij wordt het verschil groter." |

Waarop de klas let: hoe het aantal vergelijkingen per regel verandert. Na klik 2 verklaart een leerling waarom ronde 1 al evenveel werk kost als één keer lineair zoeken. Het half miljoen noem ik alleen als getal. Hoe je de vergelijkingen van sorteren telt, doet B1.5; hoe dat aantal groeit, komt in B1.7. Ik blijf eerlijk: bij honderd zoekvragen in deze lijst zou sorteren door selectie nog niet lonen. "Vaak" hangt af van hoe duur het sorteren is; daarom zoeken we in B1.5 en B1.6 naar snellere manieren.

## Voordoen (hardop denken)

**Slide 6, 6 minuten.** Zes kaarten: 35, 29, 42, 18, 7, 13. Rechts onder staat een wisbordje "kleinste tot nu toe", net als in het kaartspel van D1.14. De gesorteerde kaarten worden donker, de grenslijn schuift per ronde één plek op. Ronde 1 doe ik per vergelijking, de andere rondes in twee klikken (de kleinste aanwijzen, dan wisselen). Bij elke ronde stel ik dezelfde drie vragen hardop:

1. "Waar begint het ongesorteerde deel?"
2. "Wat is daar de kleinste?"
3. "Met welke plek wissel ik?"

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Ronde 1. Het ongesorteerde deel begint op plek 0: dat is nu alles. Wat is de kleinste? Dat zie ik niet in één keer, dus ik doe wat de computer doet. De kleinste tot nu toe is de eerste kaart: 35. Op mijn wisbordje: 35, plek 0." |
| 2 | "Plek 1: 29. Kleiner dan 35? Ja. Uitvegen: 29, plek 1." |
| 3 | "Plek 2: 42. Kleiner dan 29? Nee." |
| 4 | "Plek 3: 18. Kleiner dan 29? Ja. 18, plek 3." |
| 5 | "Plek 4: 7. Kleiner dan 18? Ja. 7, plek 4." |
| 6 | "Plek 5: 13. Kleiner dan 7? Nee. De kaarten zijn op: de kleinste is 7, op plek 4." |
| 7 | "Met welke plek wissel ik? Met plek 0, het begin van het ongesorteerde deel. 7 gaat naar voren, 35 gaat naar plek 4. Plek 0 is klaar: daar ligt de kleinste van allemaal, die hoeft nooit meer te verhuizen." |
| 8 | "Ronde 2. Het ongesorteerde deel begint op plek 1. Wat is daar de kleinste? 13, op plek 5." |
| 9 | "Wissel met plek 1. Twee kaarten klaar." |
| 10 | "Ronde 3. Begint op plek 2. De kleinste: 18, op plek 3." |
| 11 | "Wissel met plek 2." |
| 12 | "Ronde 4. Begint op plek 3. De kleinste: 29, op plek 5." |
| 13 | "Wissel met plek 3." |
| 14 | "Ronde 5. Begint op plek 4. De kleinste van 35 en 42: 35, op plek 4." |
| 15 | "Hij ligt al op plek 4. Wisselen met zichzelf hoeft niet. Plek 4 is klaar." |
| 16 | "Er is nog één kaart over, op plek 5. Die is vanzelf de grootste. Zes kaarten, vijf rondes." |

Vanaf klik 8 zegt de klas de kleinste voordat ik klik. Waarop de klas let: de grenslijn en het wisbordje met de kleinste tot nu toe. Na klik 16 verklaart een leerling waarom de laatste kaart vanzelf goed ligt. Twee dingen benoem ik expliciet. Na klik 7: een kaart in het donkere deel verandert nooit meer; elke ronde komt er precies één bij. Bij klik 16: daarom zijn het n − 1 rondes, niet n.

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | `5 2 8 1 9 3`: hoe ziet de rij eruit na ronde 1? | C (1 2 8 5 9 3) | 2 | Terug naar slide 6, klik 1 tot en met 7, met de drie vragen |
| 2 | 8 | Hoeveel rondes heb je nodig voor acht kaarten? | B (7) | 2 | Slide 6, klik 14 tot en met 16: de laatste kaart ligt vanzelf goed |
| 3 | 9 | Werkblad 1: de rij na ronde 3 | 8 12 16 41 27 33 | 2 | Opdracht 1 samen afmaken op het bord, zelfstandig werken inkorten |
| 4 | 12 | In `sorteer`: welke regels wisselen twee kaarten? | D (regel 4 tot en met 6) | 3 | Slide 11 nog een keer: de wisselpuzzel van D1.2 op het bord |
| 5 | 14 | Wanneer loont het om eerst te sorteren? | B (een webwinkel die de hele dag zoekt) | 1 | Slide 13 nog een keer: regel 1 en 2 (één keer zoeken) tegenover regel 3 en 4 (duizend keer) |

**Begeleide inoefening (slide 9, 5 minuten), werkblad opdracht 1.** Sorteer `41 16 33 8 27 12` door selectie. Per ronde: de kleinste en zijn plek, met welke plek je wisselt, en de rij na de ronde.

- Ronde 1: ik doe het op het bord, de klas zegt voor (ik doe, jullie helpen). De kleinste is 8 op plek 3, wissel met plek 0: `8 16 33 41 27 12`.
- Ronde 2: in tweetallen (wij doen). De kleinste van de rest is 12 op plek 5: `8 12 33 41 27 16`.
- Ronde 3 tot en met 5: alleen (jij doet).
- Na ronde 3 op het wisbordje: de rij. Dat is moment 3. Goed: `8 12 16 41 27 33`.

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A (1 5 2 8 9 3): de leerling schuift alles een plek op in plaats van te wisselen; dat is een andere manier van sorteren, niet deze. Antwoord B (2 5 8 1 9 3): de leerling wisselt de eerste twee, zoals bij buren ruilen. Antwoord D: de leerling sorteert alles in één keer en ziet de rondes niet.
- Moment 2, antwoord A (8): de laatste ronde zou een kaart met zichzelf vergelijken. Antwoord C (4): de leerling denkt aan halveren uit B1.3. Antwoord D (28): de leerling telt vergelijkingen in plaats van rondes; dat is een goed getal, maar voor een andere vraag.
- Moment 3, `8 12 33 41 27 16` (rij na ronde 2): een ronde te weinig gedaan. `8 12 16 27 33 41`: de leerling sorteert in zijn hoofd door. Een rij waarin een kaart is verdwenen of dubbel staat: de leerling overschrijft in plaats van te wisselen.
- Moment 4, antwoord A (regel 2): dat is de lus over de rondes. Antwoord B (regel 3): daar wordt de kleinste gezocht, niet gewisseld. Antwoord C (regel 5): één van de drie regels; zonder regel 4 en 6 ben je een kaart kwijt, zoals in de wisselpuzzel.
- Moment 5, antwoord A of C: de leerling denkt dat sorteren altijd loont. Vraag: "Hoeveel werk is ronde 1 alleen al?" Antwoord D: als de lijst steeds verandert, moet je steeds opnieuw sorteren; dan wint lineair zoeken.

## Zelfstandig werken

**Slide 15, 7 minuten.** Alleen starten als moment 3 en 5 goed gingen. Anders maak ik opdracht 1 samen af en kort ik het zelfstandig werken in; wat niet af komt, is huiswerk. Alles in de les is op papier.

De instructie telt mee in de zeven minuten en staat ook op de slide:

- Wat: havo opdracht 2a en 5; vwo opdracht 3 en 6.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: zeven minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet en wat niet af is, doe je thuis.
- Klaar: opdracht 7.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 2a | vastzetting | Nog een rij sorteren door selectie, met een tabel | in de les (4 min) | overslaan |
| 2b | vastzetting | Een rij die al gesorteerd is: hoeveel rondes, hoeveel wissels? | huiswerk (2 min) | huiswerk (2 min) |
| 3 a tot en met c | verdieping | De code lezen: `plek_van_kleinste` sporen, `<` wordt `>`, waarom tot `len - 1` | huiswerk (10 min) | in de les (4 min) |
| 4 | synthese | De functies typen en testen met gewone gevallen en randgevallen | extra | huiswerk (15 min, op de computer) |
| 5 | verdieping | Loont sorteren? Vier situaties | in de les (3 min) | huiswerk (3 min) |
| 6 | verdieping | Redeneren: hoogstens n − 1 wissels, wat altijd waar blijft | niet | in de les (3 min) |
| 7 | synthese | Extra: namen sorteren, en van groot naar klein | extra | extra |

Wat de leerling in zeven minuten doet. Havo: opdracht 2a (4 minuten) en 5 (3 minuten). Vwo: opdracht 3a tot en met 3c (4 minuten) en 6 (3 minuten).

Huiswerk havo: opdracht 2b en 3, ongeveer 12 minuten, plus wat niet af is. Huiswerk vwo: opdracht 2b, 4 en 5, ongeveer 20 minuten.

Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Wat ik vaak verwacht te zien: een wissel met de verkeerde plek (de kleinste naar plek 0 in plaats van naar het begin van het ongesorteerde deel), en kaarten die verdwijnen omdat de leerling overschrijft in plaats van te wisselen. Mijn vraag: "Tel je kaarten: zijn het er nog zes?" Wie bij moment 3 of 5 fout had, werkt de eerste minuten met mij aan opdracht 1 en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 en 5 vraag ik "Hoe controleer je dat?", bij opdracht 3 en 6 "Wat is je volgende stap?"

## Afsluiting (exit-ticket)

**Slide 16, 3 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Sorteer `6 4 1 7 3` door selectie. Schrijf de rij op na ronde 1 en na ronde 2. (doel 2, antwoord: `1 4 6 7 3` en `1 3 6 7 4`)
2. Een app zoekt elke seconde in dezelfde lijst van een miljoen namen. Waarom loont het om die lijst één keer te sorteren? (doel 1, antwoord: daarna kan de app binair zoeken, zo'n 20 vergelijkingen per zoekvraag in plaats van een miljoen; het sorteren gebeurt maar één keer)
3. Wat snap je nog niet helemaal?

Of iedereen doel 3 haalt, zie ik bij moment 4; het komt terug in werkblad opdracht 3 (havo als huiswerk).

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, `1 6 4 7 3` na ronde 1 … %, `1 3 4 6 7` na ronde 2 … %. Vraag 2: noemt binair zoeken … %, noemt het niet … %. Wie na ronde 1 `1 6 4 7 3` schrijft, schuift op in plaats van te wisselen. Wie na ronde 2 al `1 3 4 6 7` schrijft, sorteert in zijn hoofd door en ziet de rondes niet. B1.5 opent met een wisbordvraag over ronde 1 van selection sort. Is minder dan 80% goed bij vraag 1, dan neem ik aan het begin van B1.5 extra tijd voor die vraag.

**Slide 17, 1 minuut.** Vooruitblik: "Bij het kaartjesspel hadden sommigen een andere aanpak. Is die beter of slechter? Volgende les vergelijken we twee manieren van sorteren."

## Differentiatie havo/vwo

- **Havo:** (vastzetting en verdieping) sorteren door selectie met de hand, per ronde de rij opschrijven, en voor een paar situaties zeggen of sorteren loont. De code komt in de les aan bod (moment 4) en wordt thuis gelezen en gespoord (opdracht 3).
- **Vwo:** (verdieping en synthese) slaat het extra sorteren met de hand over, spoort de code al in de les en redeneert waarom er hoogstens n − 1 wissels nodig zijn en wat na elke ronde altijd waar blijft (het linkerdeel is gesorteerd en geen kaart links is groter dan een kaart rechts). Dat is de aanloop naar correctheid in B1.8. Thuis typt vwo de functies en test ze met randgevallen: een lege lijst, één element, dubbele getallen, een rij die al gesorteerd is.
- **Sneller klaar (beide):** opdracht 7, namen sorteren en van groot naar klein.
- **Meer steun nodig:** bij opdracht 2a de kaartjes van het spel gebruiken en echt wisselen; na elke ronde de rij overschrijven.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Sorteren door selectie | sorteren door selectie (selection sort) | Elke ronde de kleinste van het ongesorteerde deel zoeken en naar voren wisselen | De rondes van slide 6 | Kaarten opschuiven tot ze goed liggen |
| Ronde | ronde | Eén keer de kleinste zoeken en wisselen | Ronde 1: 7 naar plek 0 | Eén vergelijking |
| Wissel | wissel | Twee kaarten van plek ruilen, met een hulpvakje | Regel 4 tot en met 6 van `sorteer` | Een kaart overschrijven |
| Gesorteerd deel | gesorteerd deel | De plekken links van de grenslijn, die niet meer veranderen | Plek 0 na ronde 1 | De rij na het kaartjesspel zonder regels |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Je ziet in één keer welke de kleinste is | "Gewoon de kleinste pakken" zonder te zeggen hoe | De vraag "Hoe moet een computer het doen?" bij het nabespreken | Slide 6, ronde 1: de computer kijkt één kaart tegelijk, met een wisbordje | Hypothese |
| De kleinste moet steeds naar plek 0 | Rij waarin plek 0 steeds verandert | De drie vragen op slide 6, te beginnen met "Waar begint het ongesorteerde deel?" | Waar begint het ongesorteerde deel? De grenslijn op slide 6 | Hypothese |
| Bij een wissel schuift de rest op | Antwoord A bij moment 1 | Bij klik 7 hardop zeggen dat de rest blijft liggen | Slide 6, klik 7: twee kaarten ruilen, de rest blijft liggen | Hypothese |
| Wisselen is overschrijven | Een kaart staat dubbel of is weg | De wisselpuzzel van D1.2 ophalen vóór slide 11 | De wisselpuzzel van D1.2: zonder hulpvakje ben je er een kwijt | Hypothese |
| Je hebt n rondes nodig | Antwoord A bij moment 2 | Bij klik 16 zeggen dat de laatste kaart vanzelf goed ligt | Klik 16: de laatste kaart ligt vanzelf goed | Hypothese |
| Sorteren loont altijd | Antwoord A of C bij moment 5 | Slide 13 eerst laten voorspellen | Ronde 1 alleen al is net zoveel werk als één keer lineair zoeken | Hypothese |

## Materiaal

- Unplugged-alternatief: [Sorteren met kaarten](https://www.informaticaunplugged.nl/de-werkvormen/sorteren-met-kaarten/) van Informatica Unplugged (TU Delft en Radboud Universiteit, CC BY-SA 4.0, ongeveer 25 minuten). Gebruik: groepjes van drie sorteren negen speelkaarten en tellen vergelijkingen; past bij het ontdekken en dient doel 2. Haal de PowerPoint en het werkblad van de site; ze staan bewust niet in deze map.
- Deck: `slides.md` in deze map (`npm run les -- B1.4` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Per tweetal een setje van acht kaartjes (dient doel 2: ontdekken hoe je sorteert) met 61, 18, 4, 37, 12, 29, 85 en 50. De kaartjes staan onderaan het werkblad; knip ze vooraf uit (één werkblad per tweetal is genoeg) of schrijf ze op acht systeemkaartjes. Leerlingen knippen niet in de les: dat kost te veel tijd.
- Wisbordjes en stiften (controle van begrip bij doel 1, 2 en 3), briefjes voor het exit-ticket.
- Geen computers in de les. Opdracht 4 (vwo) is huiswerk op de computer, met Python (bijvoorbeeld Thonny).
- Slide 13 gebruikt de gedeelde `Voorspel`: één klik per regel.
- Slide 3 en 6 gebruiken `SelectieSpoor` uit `components/`. Op slide 6 hangt het beeld alleen aan het kliknummer: vooruit, terug en direct naar de slide springen geven hetzelfde beeld, ook de kaarten die van plek wisselen.
- Deze les toont geen foutmeldingen.
