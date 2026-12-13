# Lesplan G2.2: Een Turingmachine programmeren

| | |
| --- | --- |
| **Code** | G2.2 |
| **Domein** | G Algoritmiek, berekenbaarheid en logica (keuzethema), subdomein G2 Berekenbaarheid |
| **Eindtermen** | G2 (berekeningen op verschillende abstractieniveaus karakteriseren; klassieke onberekenbare problemen herkennen: de tweede stap, zelf regels voor de Turingmachine ontwerpen en testen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | G2.1 Wat is rekenen? De Turingmachine |
| **Volgende les** | G2.3 Het stopprobleem: wat geen computer kan |
| **Voorkennis** | de Turingmachine, de notatie `q0 1 1 → q0`, `_`, `stop`, stoppen en vastlopen, de spoortabel van een machine (G2.1); een binair getal omzetten naar decimaal en terug (C4.1); toestand en overgang van een automaat (B3.1 tot en met B3.4); gewoon geval en randgeval bij testen (D1.23, D2.3) |

**De machine in deze les.** Dezelfde simulator als in G2.1, nu ook met een modus waarin je regels typt en de machine meteen laat draaien. Symbolen: `0`, `1`, `_` en bij de begeleide inoefening `E` en `N`. De hoofdmachine is plus één op een binair getal: `1011` wordt `1100`, in n + k + 2 stappen (n cijfers, k enen aan het eind).

**Nieuwe woorden.** **Fase**: een stuk van je plan, zoals "naar rechts lopen". Een fase wordt in de machine een **toestand**. **Compleet**: elke toestand heeft een regel voor elk symbool dat daar kan voorkomen. **Gewoon geval** en **randgeval** kennen ze uit D2.3.

Niet in deze les: machines met meer banden, de vraag of een machine altijd stopt (G2.3) en een bewijs dat elk programma een Turingmachine kan zijn.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een plan in fasen **omzetten** in een regeltabel: per fase een toestand, per symbool een regel (toepassen). Je laat het zien in opdracht 2a en in het exit-ticket.
2. een gegeven machine **uitvoeren** met een spoortabel (toepassen). Je laat het zien in opdracht 3 en bij controle 3, 4 en 6.
3. een machine **testen** met een gewoon geval en een randgeval, en een ontbrekende regel herkennen (analyseren). Je laat het zien door te zeggen welke invoer de ontbrekende regel vindt.

De doelen komen op slide 6, na het spel: de klas heeft het idee van fasen dan zelf gevonden.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag: 1011 plus 1 | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Spel: kop en band; wat moest de kop onthouden? Controle 1 | Speelt in tweetallen, schrijft één zin, wisbordje |
| 0:11 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:12 | Uitleg: de tabel | 7 en 8 | Bouwt de tabel regel voor regel op, controle 2 en 3 | Zegt welke fase en welk symbool, wisbordje |
| 0:16 | Voordoen | 9 tot 12 | Voert 1011 en 111 uit, controle 4 en 5 | Wijst de regel aan |
| 0:24 | Begeleide inoefening | 13 en 14 | Typt regels in: even of oneven, controle 6 | Dicteert regels, werkblad opdracht 2 |
| 0:31 | Zelfstandig werken | 15 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:44 | Afsluiting | 16 en 17 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is de tabel op slide 7: 3 minuten, en de klas zegt per klik welke fase en welk symbool.

> **Loopt de les uit?** Voer 111 op slide 11 niet uit: klik meteen naar stap 8 en stel de randvraag. Kort het zelfstandig werken in tot 10 minuten: havo opdracht 3 en 4a tot en met 4b, vwo opdracht 4a tot en met 4b en 6a. Sla controle 1 tot en met 6 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Wat is 1011 plus 1 in binair? Wie het niet ziet, rekent via elf. Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: C (1100). Elf plus één is twaalf.
- B (1111): de leerling plakt een 1 erachter als tekst. A (1010): trekt af. D (10110): zet er een 0 achter, dat is keer twee.

Vraag daarna: "Welke cijfers veranderden, en waarom?" De rechtse 1 werd 0 en gaf een 1 door naar links: de overdracht, net als 199 + 1. Vraag ook: "Wat onthoudt een eindige automaat tussen twee symbolen?" (alleen zijn toestand). Dat heb je op slide 5 nodig.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Een plan bestaat uit fasen; de machine onthoudt alleen in welke fase hij zit | Regels |
| 1 | 7 | Elke fase wordt een toestand, met een regel per symbool; een tabel is compleet | Meer dan twee toestanden |
| 2 | 9 en 11 | Een machine uitvoeren, ook als de kop voorbij het getal loopt | Een bewijs dat de machine klopt |
| 3 | 12 | Een ontbrekende regel vind je met een randgeval | Machines die nooit stoppen (alleen opdracht 4c tot en met 4e) |

**Slides 3 tot 5, 8 minuten.** Zeg niet hoe de kop het moet aanpakken.

1. Slide 3, 6 minuten: werkblad opdracht 1, in tweetallen. De kop ziet de strook niet en mag niet vragen "Wat staat er rechts?". Ronde 1: 1011 wordt 1100 (4 minuten). Wissel. Ronde 2: 111 wordt 1000 (2 minuten).
2. Slide 4, 2 minuten: "Wat moest jij als kop onthouden?" Eén zin op het wisbordje. Lees er drie voor. "Waar ik was" is een plek, en die onthoudt de band al.
3. Slide 5: geef de naam. "Een fase heet een toestand. In G2.1 was een toestand een naam; nu weet je waarvoor hij dient." Stel meteen moment 1 op het wisbordje: "Is 'de kop staat op vakje 3' een toestand van de machine, ja of nee?" (Nee: vakje 3 is een plek op de band; een toestand is een fase van je plan.)

**Verbinding:** op slide 7 wordt elke fase uit het plan een toestand met regels: van woorden naar een tabel. Op slide 5 koppel je de toestand aan G2.1 en aan de automaat uit B3.

## Voordoen (hardop denken)

**Slide 7, 3 minuten.** Per klik komt er één regel bij. Vraag eerst: "Welke fase is dit? Welk symbool kan hier staan?" Klik dan.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Fase 1: naar rechts lopen. Ik ben in q0. Bij een 0 laat ik alles staan en loop ik door." |
| 2 | "Een 1 laat ik ook staan. Ik blijf in q0, want ik loop nog." |
| 3 | "Een leeg vakje: het getal is op. Ik ga één vakje naar links en wissel naar q1." |
| 4 | "Fase 2: optellen. 1 plus 1 is 0, en er gaat één naar links. Ik schrijf 0 en blijf in q1: zo onthoud ik die ene." |
| 5 | "Een 0 plus de overdracht is 1. Er gaat niets meer door. Ik schrijf 1 en stop." |
| 6 | "Waren alle cijfers 1, dan leest q1 een leeg vakje. Ik schrijf daar een 1 en stop. Nu heeft elke toestand een regel voor 0, 1 en leeg: de tabel is compleet." |

Stel op slide 7 meteen moment 2 op het wisbordje: "Een tabel met symbolen 0, 1 en leeg heeft in q0 alleen regels voor 0 en 1. Is die tabel compleet, ja of nee?" (Nee: de regel voor leeg ontbreekt.)

**Slide 9, 3 minuten.** Voer 1011 uit. Zeg voor elke klik: "Toestand …, de kop leest …, welke regel?" Een leerling wijst de rij aan, daarna klik je.

| Klik | Wat je zegt |
| --- | --- |
| 1 tot 4 | "q0 leest 1, 0, 1 en 1. Ik laat alles staan en loop door." |
| 5 | "Een leeg vakje. Ik draai om en ga naar q1." |
| 6 en 7 | "q1 leest een 1: ik schrijf 0 en ga naar links. Ik blijf in q1." |
| 8 | "q1 leest een 0: ik schrijf 1 en stop. Er staat 1100, na acht stappen." |

Zet 8 stappen op het bord; vwo gebruikt het in opdracht 6. Haakt iemand af, ga dan één stap terug en laat de rij aanwijzen.

**Slide 11, 2 minuten.** Dezelfde machine op 111. De klas wijst de regel aan.

| Klik | Wat je zegt |
| --- | --- |
| 1 tot 4 | "Drie keer q0 en een 1, dan een leeg vakje: ik draai om." |
| 5 tot 7 | "Elke 1 wordt 0, en de overdracht blijft." |
| 8 | "Nu leest q1 een leeg vakje links van het getal. Regel zes: schrijf 1. Er staat 1000. Bij 1011 gebruikte de machine regel zes nooit. Daarom test je ook de rand." |

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 5 | Is "de kop staat op vakje 3" een toestand van de machine, ja of nee? | Nee | 1 | Zeg opnieuw: de band onthoudt de plek; de toestand is de fase van je plan |
| 2 | 7 | Een tabel voor 0, 1 en leeg heeft in q0 alleen regels voor 0 en 1. Is hij compleet, ja of nee? | Nee | 1 | Wijs alle zes regels op slide 7 aan: per toestand moet elk symbool erin |
| 3 | 8 | In q1 leest de kop een 0. Wat gebeurt er? | B (schrijf 1, links, stop) | 2 | Dezelfde vraag voor "q0 leest 1"; een leerling wijst de rij aan |
| 4 | 10 | 111 plus 1: wat staat er na afloop? | A (1000) | 2 | Voer 111 samen uit op het bord |
| 5 | 12 | Welke invoer vindt de ontbrekende regel? | D (111) | 3 | Voer deze tabel met de hand uit op 111 tot hij vastloopt |
| 6 | 14 | Band 1001 in de even-oneven-machine: wat schrijft hij? | A (E) | 1 en 2 | Nog een keer met 111 (drie enen: N) |

Wat een fout antwoord betekent:

- Moment 1, Ja: de leerling verwart de toestand (fase) met de plek van de kop op de band.
- Moment 2, Ja: de leerling vergeet het lege vakje als volwaardig symbool.
- Moment 3, A: leest de rij van q1 met een 1. C: haalt q0 en q1 door elkaar. D: vindt de rij niet.
- Moment 4, B: vergeet regel zes. C: denkt dat er geen regel is voor dit geval.
- Moment 5, A, B of C: test een gewoon geval. Drie goede tests zeggen niets over de rand.
- Moment 6, B: kijkt naar het laatste cijfer in plaats van het aantal enen. C of D: ziet de regel voor het lege vakje niet.

**Slide 13, 6 minuten: werkblad opdracht 2.** De machine telt de enen en schrijft E (even) of N (niet even) achter de rij.

1. Jij doet (2 minuten): typ `even 0 0 → even` en `even 1 1 → oneven` in de simulator. Zeg: "Net als bij een automaat uit B3 onthoudt de toestand het enige wat nodig is: even of oneven." Laat de machine op 1101 één stap doen. Hij loopt vast: "Welke regel mist er?"
2. Samen (2 minuten): de klas dicteert de andere vier regels, jij typt. Laat alleen 1101 draaien (drie enen: N). 1001 bewaar je voor controle 6.
3. Alleen (2 minuten): iedereen vult opdracht 2a in en schrijft voor 1001 op het wisbordje wat de machine schrijft (moment 6).

## Zelfstandig werken

**Slide 15, 13 minuten.** Begin pas als moment 6 goed ging. Gingen moment 5 en 6 slecht, doe opdracht 3 dan klassikaal en laat iedereen alleen opdracht 4a en 4b maken.

De slide zegt het al: havo maakt opdracht 3, 4 en 5, vwo opdracht 4, 6 en 7. De eerste twee minuten werkt iedereen alleen. Wie klaar is, verzint zelf een machine en laat de buur hem testen met een gewoon geval en een randgeval.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 1 | Jij bent de kop | samen | samen |
| 2 | Even of oneven: de tabel aanvullen | samen | samen |
| 3 | Spoortabel van plus één op 1101 | in de les | huiswerk |
| 4 | Testen; een machine die nooit stopt | a tot en met e in de les, f huiswerk | a tot en met e in de les, f huiswerk |
| 5 | Zelf een machine ontwerpen | a in de les, b tot en met d huiswerk | niet |
| 6 | Hoeveel stappen: n + k + 2 | niet | a tot en met c in de les, d en e huiswerk |
| 7 | Min één ontwerpen | niet | a in de les, b en c huiswerk |

Wie bij moment 5 of 6 fout had, begint met jou aan opdracht 3 en gaat daarna zelf verder. Vraag tijdens het rondlopen "Hoe controleer je dat?" (opdracht 4) of "In welke fase zit je nu?" (opdracht 5 en 7).

## Afsluiting (exit-ticket)

**Slide 16, 5 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Een machine haalt de laatste 1 weg van een rij enen (1111 wordt 111). Noem twee fasen en schrijf de regels van de eerste fase op. (doel 1)
2. Een tabel heeft alleen regels voor 1 en voor leeg. Welke invoer laat hem vastlopen, en wat is er mis met de tabel? (doel 3)
3. Wat snap je nog niet helemaal?

Na de les: vraag 1 goed … %. Vraag 2 goed … %, een invoer zonder 0 … %. Heeft minder dan 80% vraag 1 goed, begin de volgende les dan met de fasen van plus één, die de klas zelf noemt.

**Slide 17, 1 minuut.** Vooruitblik: opdracht 4 liet een machine zien die nooit stopt. "Kun je altijd van tevoren zien of een machine stopt?" Dat is de vraag van G2.3.

## Differentiatie havo/vwo

- **Havo:** een machine uitvoeren (opdracht 3), testen (opdracht 4) en zelf een kleine machine ontwerpen (opdracht 5).
- **Vwo:** daarnaast het aantal stappen als formule n + k + 2 en lineaire groei (opdracht 6), en min één ontwerpen, met een randgeval waarin de machine vastloopt (opdracht 7).
- **Sneller klaar:** zelf een machine verzinnen en door de buur laten testen. Of thuis: zet plus één in `turing.py` uit G2.1 en draai hem op een paar getallen.
- **Meer steun nodig:** begin met opdracht 3, met een vinger op de band en de toestand in een hokje ernaast. Laat bij opdracht 5 eerst de fasen in woorden opschrijven.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Fase | fase | Een stuk van je plan | Naar rechts lopen tot het lege vakje | De plek van de kop |
| Toestand | toestand | De fase waarin de machine zit, als naam | q1: optellen met overdracht | Een vakje op de band |
| Compleet | compleet | Elke toestand heeft een regel voor elk symbool dat kan voorkomen | De zes regels van plus één | Een tabel zonder regel voor leeg |
| Randgeval | randgeval | Een invoer aan de rand van wat kan | 111, 0, een lege band | 1011 |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De toestand is de plek van de kop | Moment 1, Ja ("q1 is vakje 3") | Slide 4: wat moest de kop onthouden? | De band weet waar je bent; de toestand is de fase | hypothese |
| De machine weet dat hij optelt | "Hij telt eerst en rekent dan" | Noem elke stap als regel, nooit als "optellen" | In de regels staat geen getal | hypothese |
| Eén regel per toestand is genoeg | Moment 2, Ja; opdracht 2a met alleen de regel voor 1 | Vraag op slide 7: welk symbool kan hier staan? | "Wat als er een 0 staat?" | hypothese |
| De rand is net als de rest | Test alleen 1011 (moment 5) | Voer op slide 11 de rand uit | 111 gebruikt een regel die 1011 nooit gebruikt | hypothese |
| Vastlopen en stoppen zijn hetzelfde | "Hij is klaar" bij een ontbrekende regel | Zeg bij elke uitvoering: stop is een regel, vast is geen regel | Terug naar G2.1, slide 14 | hypothese |
| Een machine die nooit stopt, zie je niet op papier | Ziet de fout niet bij opdracht 4c | Laat eerst voorspellen | Voer 4c uit: de kop loopt eindeloos naar rechts | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md) met de bandstroken van opdracht 1 (één per leerling).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Slide 13 is interactief: bedien de simulator daar in het venster dat de klas ziet, niet in de presentatorweergave.
- Voor wie thuis verder wil: `turing.py` uit [G2.1](../G2.1-wat-is-rekenen-turingmachine/turing.py).
- De Turingmachine komt uit het artikel van Alan Turing (1936, in 1937 verbeterd). Nakijken: jaartal en bron zijn niet opnieuw geraadpleegd.
