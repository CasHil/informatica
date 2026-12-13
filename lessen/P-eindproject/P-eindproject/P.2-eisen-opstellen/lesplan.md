# Lesplan P.2: Eisen opstellen

| | |
| --- | --- |
| **Code** | P.2 |
| **Domein** | P Eindproject kern, les 2 van 12 |
| **Eindtermen** | A1 (ontwerpen en ontwikkelen: eisen opstellen die te testen zijn en een volgorde van belang bepalen) |
| **Niveau** | havo en vwo, met eigen basiseisen voor het product |
| **Duur** | 50 minuten; les 2 van het eindproject (P.1 tot en met P.12) |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | P.1 Een kans zien: voor wie maak je wat? |
| **Volgende les** | P.3 Ontwerpen voor je bouwt |
| **Voorkennis** | het kansblad uit P.1: een gebruiker, een interviewblad met verhalen met feiten, een contextkaart, een probleemstelling; een eis begint met "Het programma" en je kunt hem testen (D1.9); een test heeft een invoer en een verwachte uitkomst, een gewoon geval en een randgeval (D1.9, D2); kern en uitbreidingen (D1.22) |

**Aanname over de buren.** De groepen hebben het interview uit P.1 gedaan en brengen het interviewblad mee. Een groep zonder interview werkt vandaag met het reserveblad over Noor en doet het interview thuis. P.3 begint bij de eisenlijst.

**Het project.** Deze les levert mijlpaal 2 op, de eisenlijst (onderdeel 2 van het eindproject, 10 procent, samen). Lees de lijst buiten de les.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. wensen en problemen van een gebruiker **sorteren** in moet, zou moeten, kan en nu niet met de vraag "wat gebeurt er als dit ontbreekt?" (toepassen). Je laat het zien door een wens van een nieuwe situatie in de goede soort te zetten en in je eigen lijst bij elke wens te zeggen waarom;
2. bij een moet-eis een acceptatiecriterium **schrijven** (toepassen): een invoer, een verwachte uitkomst en een test op de grens. Je laat het zien door twee bedragen of aantallen op de grens te kiezen en bij je eigen moet-eisen de Als-dan-regels te schrijven;
3. **controleren** (evalueren) of de moet-eisen samen de probleemstelling oplossen en de lijst klein houden (vier tot zes moet-eisen). Je laat het zien door te zeggen welke eis welk deel van de probleemstelling oplost, of wat er ontbreekt.

De doelen komen op slide 6, na de schrapproef. Dan hebben de leerlingen zelf gemerkt dat "moet" niet betekent wat leuk is of wat de gebruiker wil, maar wat het probleem oplost.

Dit is een projectles: er komt geen Python bij. Nieuw zijn de vier soorten eisen en het acceptatiecriterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Vraagt een zin uit het interview | Schrijft één zin met een feit op |
| 0:03 | Ontdekken | 3 tot 5 | Schrapt wensen van Noor, één voor één | Voorspelt met vuist of hand |
| 0:11 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:12 | Uitleg en controle 1 | 7 en 8 | De vier soorten, wisbordvraag | Schrijft een letter op |
| 0:16 | Voordoen, controle 2 en 3 | 9 tot 11 | Maakt een eis testbaar, twee wisbordvragen | Denkt mee, schrijft een letter op |
| 0:24 | Begeleide inoefening, controle 4 | 12 | Yara's korting; tekent mijlpaal 1 af | Schrijft in de groep twee bedragen op |
| 0:30 | Zelfstandig werken | 13 | Loopt langs, let op lengte en getallen | Blad 4, de eisenlijst |
| 0:45 | Afsluiting | 14 en 15 | Exit-ticket, huiswerk | Vult het briefje alleen in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 9: 4 minuten, en de klas denkt bij elke klik mee.

> **Loopt de les uit?** Bespreek klik 5, 6 en 9 van slide 4 in één zin. Is dat niet genoeg, sla dan controle 3 (slide 11) over en maak stap 4 van het werkblad huiswerk. Sla controle 1, 2 en 4, het aftekenen en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** "Schrijf één zin uit jullie interview: wat gebeurde er de laatste keer dat het misging?" Bordjes tegelijk omhoog.

- Goed: een zin met een feit ("om zes uur hadden 9 van de 14 ouders gereageerd").
- "Het is druk": een mening. Vraag: "Wanneer was dat de laatste keer? Hoeveel?"
- "Ze wil een app": een oplossing. Vraag: "Wat ging er mis?"
- Groepen zonder interview schrijven de zin van Noor op en werken straks met het reserveblad.

Vraag daarna mondeling, met een naamstokje: "Wat is het verschil tussen een gewoon geval en een randgeval bij een test?" Goed: een randgeval zit op of net naast de grens. Laat een tweede leerling het in eigen woorden herhalen.

Brug: "Uit zo'n verhaal komen wensen. Vandaag leren we welke wensen echt nodig zijn."

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Schrap je een wens, dan zie je of hij moet | Namen voor de andere soorten |
| 1 | 7 | Vier namen voor vier antwoorden op één vraag | Bouwtijd schatten (P.4) |
| 2 | 9 | Een acceptatiecriterium is een Als-dan met echte getallen, getest op de grens | Testcode (bouwlessen) |

De volgorde van bouwen komt in P.3 en P.4. Een eis zegt wat de gebruiker merkt, niet hoe de code eruitziet; "het programma gebruikt een lijst" krijgt de groep terug.

**Slides 3 tot 5, 8 minuten.**

1. Slide 3: herhaal Noors probleem: ze weet te laat wie er komt. "Ik schrap één wens tegelijk. Vuist: haar probleem is dan niet meer opgelost. Platte hand: nog wel."
2. Slide 4: laat voor elke klik voorspellen en tel de vuisten hardop. Bij klik 2 (bewaren) steken veel leerlingen een platte hand op. Klik en leg uit: de reacties komen de hele middag binnen, dus zonder bewaren is alles weg. Vraag: "In D1.22 was bewaren een uitbreiding. Waarom hier niet?"
3. Klik 10: de vier namen. Een leerling legt het verschil uit, een tweede zegt het na in eigen woorden.
4. Slide 5: "Zonder een moet-eis is het probleem niet opgelost." Noem de term MoSCoW één keer.

Helpende vragen: "Wat gebeurt er met Noors probleem?" en "Merkt Noor het?"

**Slide 7, 2 minuten.** "Moet is niet: belangrijk. Moet is niet: wat de gebruiker wil. Moet is: zonder dit blijft het probleem staan." Houd de moet-lijst op vier tot zes eisen; meer past niet in vier bouwronden. "Nu niet" is niet weggooien: de reden staat erbij.

**Verbinding:** bewaren was in D1.22 een uitbreiding en hier een moet (slide 4), en het criterium is de Als-dan-vorm van de tests uit D1.9 (slide 9).

## Voordoen (hardop denken)

**Slide 9, 4 minuten.** De eis: het programma meldt of er genoeg spelers zijn. Eén klik per denkstap.

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Sam en Daan testen deze eis. Sam typt 10 spelers, Daan typt 3. Wat is genoeg? Dat weten ze niet: deze eis heeft geen getal." |
| 1 | "Noor zei: minimaal 8, dat zegt de club. Als 8 spelers komen, dan staat er: Genoeg, de training gaat door." |
| 2 | "Maar zegt 7 dan niet ook genoeg? Ik schrijf: als 7 spelers komen, staat er: Te weinig, nog 1 speler nodig." |
| 3 | "Fouten zitten op de grens: groter dan 8 in plaats van 8 of meer. Daarom test ik op de grens en net eronder." |

Slotzin: "Een eis is klaar als twee mensen met dezelfde invoer dezelfde uitkomst zien. Dan kan de gebruiker hem accepteren: daarom heet het een acceptatiecriterium."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje. Doel 3 controleer je in het exit-ticket en bij het rondlopen.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Boeken raken kwijt. Wens: opschrijven wie wat leent | A (moet) | 1 | "Een stickertje per boek": moet of kan? (kan) |
| 2 | 10 | Welk criterium is goed? | C (bij 6, 8 en 7 staat er 7,0) | 2 | Herschrijf B samen met een invoer en een uitkomst |
| 3 | 11 | 310 fietsen of meer is vol. Welke twee test je? | B (309 en 310) | 2 | "Vanaf 20 euro korting": welke twee bedragen? |
| 4 | 12 | Yara: 10% korting vanaf 20 euro. Welke twee bedragen? | A (19,99 en 20,00) | 2 | Vanaf 5 flesjes een mandje gratis: test 4 en 5 |

Wat een fout antwoord betekent:

- Moment 1, B of C: de leerling ziet opschrijven als extra. Vraag: "Is het probleem opgelost zonder dit?" D: de leerling ziet het probleem niet; terug naar de probleemstelling.
- Moment 2, A, B of D: een eigenschap, geen test. Vraag: "Welke invoer, welke uitkomst?"
- Moment 3, A: ver van de grens. C of D: dichtbij, maar niet op en net onder de grens.
- Moment 4, B of C: ver van de grens. D: niet net onder de grens getest.

**Slide 12, 6 minuten.**

1. De groepen schrijven in vier minuten het criterium bij Yara's korting (bovenaan het werkblad). Twijfelt een groep, geef dan geen bedragen voor maar vraag: "Waar verandert de uitkomst, en welk bedrag ligt daar één cent onder?"
2. Elke groep schrijft de twee bedragen op het wisbordje, voordat je de opties laat zien. Klik 1 toont de opties, klik 2 het antwoord: bij 19,99 betaalt de klant 19,99, bij 20,00 betaalt hij 18,00.
3. Teken intussen mijlpaal 1 (deel b) af: lees de probleemstelling en kijk of het interviewblad twee verhalen met feiten heeft. Staat er een oplossing in de probleemstelling of zit de gebruiker in de groep, zeg dan wat er moet veranderen en kom later terug.

## Zelfstandig werken

**Slide 13, 15 minuten, in de groep.** Begin pas als moment 2 tot en met 4 goed gingen; doe anders eerst Yara's korting klassikaal.

| Stap | Inhoud | Tijd | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | Wensen uit het interview op briefjes | 3 minuten | in de les | in de les |
| 2 | Sorteren in vier stapels, vier tot zes moet-eisen | 3 minuten | in de les | in de les |
| 3 | Bij elke moet-eis een criterium met grenstest | 7 minuten | in de les | in de les; ongeldige invoer thuis |
| 4 | Elkaars criteria lezen | 2 minuten | in de les | in de les |

De eerste twee minuten werkt iedereen zonder hulp. Wat niet af is, is huiswerk. Wie klaar is, schrijft ook bij de zou-moeten-eisen een criterium. Groepen zonder interview doen het reserveblad.

Wie bij moment 2, 3 of 4 fout zat, begint met jou aan stap 1. Vraag bij stap 2: "Is het probleem nog opgelost zonder dit briefje?" en bij stap 3: "Zien twee mensen hier hetzelfde?"

Tijdbewaking:

- 0:36: alle briefjes zijn gesorteerd. Zo niet, vraag: "Wat is het probleem van jullie gebruiker? Welk briefje lost dat op?"
- 0:42: de criteria zijn geschreven; wie klaar is, begint aan stap 4.
- 0:44: "Pen neer. Schrijf op wat nog af moet en wie dat thuis doet."

Wat je vaak ziet, en wat je dan vraagt:

| Wat je ziet | Wat je vraagt |
| --- | --- |
| Negen moet-eisen | "Welke kun je schrappen terwijl het probleem opgelost blijft?" |
| "Het programma gebruikt een lijst" | "Wat merkt de gebruiker daarvan?" |
| Een criterium zonder getal | "Welke invoer typ je, welke uitkomst zie ik?" |
| Eén leerling schrijft | Elk groepslid schrijft de criteria bij een eigen deel |
| "Dat wil Noor" als reden | "Blijft het probleem staan zonder dit, ja of nee?" |

**Huiswerk** (ongeveer 20 minuten, vwo 30): de eisenlijst afmaken; de moet-lijst aan de gebruiker laten zien en opschrijven wat hij zegt (dat telt voor niveau 3); vwo ook een ongeldige invoer bij elke moet-eis. Groepen zonder interview nemen dat eerst af.

## Afsluiting (exit-ticket)

**Slides 14 en 15, 5 minuten.** Drie vragen op een briefje, alleen, met naam en groep:

1. Noem één moet-eis van jullie project en leg uit waarom hij moet. (doel 1)
2. Schrijf het criterium bij die eis, met een test op de grens. (doel 2)
3. Lost je moet-lijst de probleemstelling op? Waarom wel of niet? (doel 3)

Na de les: vraag 1 goed … %, vraag 2 goed … %, vraag 3 goed … %. Heeft minder dan 80% vraag 2 goed, begin P.3 dan met één criterium op het bord. Leg de briefjes per groep naast elkaar: noemen groepsleden een andere moet-eis, loop daar in P.3 eerst langs.

Slide 15: "Volgende les ontwerpen we wat jullie hebben besloten te maken."

## Differentiatie havo/vwo

- **Havo:** vier tot zes moet-eisen, elk met een criterium en een grenstest of randgeval. Bij "nu niet" een reden.
- **Vwo:** daarnaast bij elke moet-eis een test met een ongeldige invoer, en de lijst voorleggen aan de gebruiker. De vwo-vraag van de contextkaart (A6) kan een eis opleveren: "de meting is herhaalbaar" wordt "dezelfde invoer geeft dezelfde uitkomst".
- **Sneller klaar:** criteria bij de zou-moeten-eisen, en een volgorde om te bouwen.
- **Meer steun nodig:** zet één uitgewerkte moet-eis van Noor op het bord (bijvoorbeeld "Het programma meldt of er genoeg spelers zijn: bij 8 spelers Genoeg, bij 7 spelers Te weinig") en begin met de eisen die beginnen met "Het programma toont …".

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Moet-eis | moet-eis | Zonder deze eis blijft het probleem van de gebruiker staan | "Het programma bewaart de lijst" bij Noor | Kleuren en een logo |
| Acceptatiecriterium | criterium | Een Als-dan met invoer en verwachte uitkomst waar twee testers het over eens zijn | Bij de cijfers 6, 8 en 7 staat er 7,0 | "Het toont het gemiddelde snel" |
| Test op de grens | test op de grens | Een test op de waarde waar de uitkomst verandert, en net eronder | 19,99 en 20,00 | 0 en 100 |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Moet is wat belangrijk of leuk is | Het logo op de moet-lijst | Slide 4: bij elke wens voorspellen | De schrapproef: gaat het probleem weg? | Hypothese |
| Moet is wat de gebruiker zegt | "Dat wil Noor" | De vraag op slide 7 | "Blijft het probleem staan, ja of nee?" | Hypothese |
| Bewaren is altijd later | Platte hand bij klik 2 van slide 4 | Eerst voorspellen, dan klikken | De context bepaalt het | Hypothese |
| "Snel" of "goed" is een eis | Moment 2, A, B of D | Slide 9: Sam en Daan zijn het oneens | "Wie typt wat, en wat ziet hij?" | Hypothese |
| Een grenstest is dubbel werk | Eén getal ver van de grens | Slide 9, klik 3 | Moment 3 en 4 | Myers, *The Art of Software Testing* (1979), grenswaardenanalyse |
| Een lange moet-lijst is serieuzer | Negen moet-eisen | Vier tot zes op slide 7 | Meer past niet in vier bouwronden | Hypothese |
| Een eis beschrijft de code | "Het programma gebruikt een dictionary" | "Een eis zegt wat de gebruiker merkt" | "Wat merkt de gebruiker?" (D1.9) | Hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md) (één per leerling).
- Het kansblad van P.1 van elke groep.
- Wisbordjes en stiften, acht losse briefjes per leerling, briefjes voor het exit-ticket, een pen om af te tekenen.
- Geen computers.
