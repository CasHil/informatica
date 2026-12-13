# Lesplan G2.1: Wat is rekenen? De Turingmachine

| | |
| --- | --- |
| **Code** | G2.1 |
| **Domein** | G Algoritmiek, berekenbaarheid en logica (keuzethema), subdomein G2 Berekenbaarheid |
| **Eindtermen** | G2 (berekeningen op verschillende abstractieniveaus karakteriseren; klassieke onberekenbare problemen herkennen: de eerste stap, de Turingmachine als model van rekenen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | G1.5 Goed genoeg: heuristieken (vwo: G1.6 P en NP) |
| **Volgende les** | G2.2 Een Turingmachine programmeren |
| **Voorkennis** | toestand, overgang en overgangstabel van een eindige automaat (B3.1 tot en met B3.4); de spoortabel (D1.7); een lijst en een dictionary (D1.13, D1.16) en een functie met `while` voor het huiswerk; een processor die opdrachten uitvoert (E1.2, E1.3) en dat Python naar machinecode wordt vertaald (E1.5); stappen tellen en lineair (B1.7, G1.1) voor vwo-opdracht 6 |

**De machine in deze les.** Een band met vakjes (`1`, `+`, `_` voor leeg), een kop die één vakje leest, schrijft en opschuift, een toestand en regels in de vorm `q0 1 1 → q0`. De regelkaart telt twee rijen enen op: `111+11` wordt `11111`, in a + b + 3 stappen. De machine eindigt op twee manieren: `stop`, of vastlopen (geen regel). G2.2 gebruikt dezelfde notatie.

**Nieuwe woorden.** **Turingmachine**, **band**, **kop**, **toestand**, **regel**, **stop**, **vastlopen** en **niveau** (hoe gedetailleerd je een berekening beschrijft: Python, machinetaal, Turingmachine). **Spoortabel** kennen ze uit D1.7; hier is een rij één stap van de machine.

Niet in deze les: zelf een machine ontwerpen (G2.2), de vraag of een machine altijd stopt (G2.3) en het bewijs van de stelling van Church en Turing (alleen genoemd, voor vwo).

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een gegeven Turingmachine op een strook **uitvoeren** (toepassen). Je laat het zien in een spoortabel.
2. **uitleggen** hoe de machine werkt: band, kop, toestand en regel, en wanneer hij stopt of vastloopt (begrijpen). Je laat het zien door een regel in woorden te lezen en bij een strook "stop" of "vast" te zeggen.
3. dezelfde berekening op drie niveaus **beschrijven**: Python, machinetaal en Turingmachine (begrijpen). Je laat het zien door een verschil te noemen en te zeggen wat de uitvoerder moet kennen.

De doelen komen op slide 8: de klas heeft de machine dan zelf al uitgevoerd.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 en 3 | Wisbordvraag over een overgangstabel, overzicht van de unit | Schrijft een letter op |
| 0:03 | Ontdekken | 4 tot 7 | Regelkaart en strook 111+11, daarna de uitkomst | Is de machine, voorspelt 11+1 |
| 0:12 | Leerdoelen | 8 | Noemt de drie doelen | Luistert |
| 0:13 | Uitleg: onderdelen en regels | 9 tot 11 | Vier onderdelen, een regel lezen, controle 1 tot en met 3 | Zegt wat het in het spel was, wisbordje |
| 0:19 | Voordoen | 12 en 13 | 11+1 met de spoortabel, controle 4 | Schrijft mee |
| 0:24 | Uitleg: vastlopen | 14 en 15 | Strook 111, controle 5 | Voorspelt |
| 0:27 | Uitleg: drie niveaus | 16 en 17 | Dezelfde som drie keer, controle 6 | Zegt wat de uitvoerder moet kennen |
| 0:31 | Begeleide inoefening | 18 | Strook 1+11: jij, samen, alleen | Werkblad opdracht 2 |
| 0:35 | Zelfstandig werken | 19 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:45 | Afsluiting | 20 en 21 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 12: 4 minuten, en de klas schrijft mee in de spoortabel.

> **Loopt de les uit?** Laat op slide 16 alleen klik 1 en 3 zien en doe controle 6 mondeling. Sla klik 3 op slide 14 over. Kort het zelfstandig werken in tot 7 minuten: havo opdracht 3 en 4, vwo opdracht 4 en 6a. Sla controle 1 tot en met 5, controle 7 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 2,5 minuut.** Begin in q0, lees a, b, a. Waar eindig je? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (q0). q0 leest a: q1. q1 leest b: q1. q1 leest a: q0.
- A: de leerling stopt na twee symbolen. C: verzint een toestand. D: ziet een pijl over het hoofd.

Vraag daarna mondeling: "Wat kan zo'n automaat niet?" Je verwacht: schrijven, teruglopen. Dat is de brug naar de les. Vraag ook: "Wat doet TEL 8 in de oefenmachine van E1.3?" (de inhoud van cel 8 erbij tellen). Dat heb je op slide 16 nodig.

**Slide 3, een halve minuut.** Klik niet. Zeg: "Aan het eind van deze unit kun je zeggen of een probleem haalbaar, te traag of onmogelijk is. Eerst zien we wat rekenen is."

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 4 tot 7 | Je kunt rekenen door regels te volgen, zonder te begrijpen wat je doet | Namen |
| 1 | 9 | De vier onderdelen: band, kop, toestand, regels | Waarom je meer toestanden nodig hebt (G2.2) |
| 2 | 10 | Een regel heeft vijf delen: `q1 1 1 → q1` | Zelf regels schrijven |
| 3 | 14 | Twee manieren van eindigen: stop of vastlopen | Of een machine altijd stopt (G2.3) |
| 4 | 16 | Hoe lager het niveau, hoe meer en kleinere stappen | Het bewijs van Church en Turing |

**Slides 4 tot 7, 9 minuten.** Zeg niet dat het om optellen gaat.

1. Slide 4, 4 minuten: werkblad opdracht 1, in tweetallen. Doe alleen de eerste stap voor: "q0, ik zie een 1. Rij 1: schrijf een 1, ga naar rechts, blijf in q0." Loop rond en kijk of ze de toestand bijhouden.
2. Slide 5, 3 minuten: iedereen schrijft eerst op wat er op de strook staat (11111). Klik dan de acht stappen door; de klas controleert de eigen strook. Vraag: "Wat heeft de machine uitgerekend?" (3 + 2 = 5) en "Wist de machine dat?" (nee). Een leerling legt uit waarom de laatste stap een 1 wist.
3. Slide 6, 1 minuut: voorspel 11+1 (goed: C, 111). Dit is een voorspelling, geen controle.
4. Slide 7, 1 minuut: "Hij begrijpt niets. Toch rekent hij." Laat het even stil.

**Slide 9, 3 minuten.** Vraag bij elke klik: "Hoe heette dit in het spel?" (de strook, je vinger, de naam die je onthield, de kaart). Zeg bij de band dat die aan twee kanten geen einde heeft. Koppel aan B3: "Een automaat had alleen toestanden. Nu komt er een band bij waarop je mag schrijven, en een kop die twee kanten op kan." Sluit slide 9 af met moment 1 en 2 op het wisbordje: "Een automaat zonder band die alleen leest: is dat een Turingmachine, ja of nee?" (nee) en "De kop staat op vakje 3. Is 'vakje 3' de toestand, ja of nee?" (nee, dat is de plek van de kop).

**Slide 10, 2 minuten.** Laat de klas bij elke klik voorspellen welk deel van de regel komt. Zeg erbij: "`_` is een leeg vakje; dat kun je ook lezen en schrijven. In `stop` is de machine klaar."

**Slide 14, 2 minuten.** Vraag eerst: "Dit is 111, zonder plus. Wat doet de machine?" Klik dan. Drie keer q0 en een 1, dan een leeg vakje: daar is geen regel voor, dus de machine zit vast. Een leerling legt uit waarom. Zeg: "Een machine kan ook nooit stoppen." Laat dat hangen.

**Slide 16, 3 minuten.** Vraag bij elk niveau eerst: "Wat moet de uitvoerder hier al kunnen?"

1. Python: `print(3 + 2)`, één opdracht. De uitvoerder kent getallen en optellen.
2. Machinetaal van E1.3: LAAD 7, TEL 8, BEWAAR 9, STOP. Vier opdrachten; de processor kent het geheugen en optellen.
3. Turingmachine: acht stappen. Hij kent alleen lezen, schrijven en één vakje opschuiven.
4. "Alle drie geven 5. Hoe lager het niveau, hoe meer stappen en hoe minder de uitvoerder hoeft te begrijpen."

Voor vwo één zin extra: "Alles wat je met een algoritme kunt beschrijven, kan zo'n machine ook uitrekenen. Dat heet de stelling van Church en Turing. Niemand heeft het bewezen, maar in ruim negentig jaar is er geen tegenvoorbeeld gevonden."

**Verbinding:** op slide 16 staat dezelfde som op drie niveaus naast elkaar, van Python via de machinetaal van E1.3 naar de Turingmachine. Op slide 9 koppel je de band en de kop aan de automaat van B3.

## Voordoen (hardop denken)

**Slide 12, 4 minuten.** Je voert 11+1 uit, één klik per stap. Stel bij elke stap dezelfde drie vragen: "In welke toestand ben ik? Wat leest de kop? Welke rij hoort daarbij?"

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Ik doe 11+1 en schrijf elke stap in een spoortabel." |
| 1 | "q0, ik zie een 1. Rij 1: schrijf een 1, ga naar rechts, blijf in q0." |
| 2 | "Weer q0 en een 1. Dezelfde regel." |
| 3 | "q0 en een plus. Rij 2: schrijf een 1, ga naar rechts, naar q1. De plus is weg: 1111." |
| 4 | "q1 en een 1: doorlopen. Rij 3." |
| 5 | "q1 en een leeg vakje: het getal is op. Ik schrijf niets, ga één vakje naar links, naar q2." |
| 6 | "q2 en een 1: ik wis die 1 en ga naar stop. Er staat 111. Zes stappen: 2 + 1 = 3." |

Zeg daarna: "Ik hoefde nergens te weten dat het optellen was." Haakt iemand af, ga dan terug naar de vorige rij en stel de drie vragen opnieuw.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Een automaat zonder band die alleen leest: is dat een Turingmachine, ja of nee? | Nee | 2 | Wijs band en kop op slide 9 aan: schrijven en twee kanten op schuiven horen erbij |
| 2 | 9 | De kop staat op vakje 3. Is "vakje 3" de toestand van de machine, ja of nee? | Nee | 2 | Wijs op slide 9 het verschil tussen de plek van de kop en de naam `q0` |
| 3 | 11 | In q1 leest de kop een 1. Wat nu? | D (schrijf 1, rechts, blijf in q1) | 2 | Terug naar slide 10, lees één regel kolom voor kolom |
| 4 | 13 | Strook 1+1: band en toestand na twee stappen | B (111, q1) | 1 | Deze strook samen op het bord, met de spoortabel |
| 5 | 15 | Strook 1111: wat doet de machine? | A (vast na 4 stappen) | 2 | Terug naar slide 14: stop is klaar, vast is geen regel |
| 6 | 17 | Welke uitspraak over de niveaus klopt? | B (meer en kleinere stappen) | 3 | Terug naar slide 16: hoeveel stappen, wat moet de uitvoerder kennen? |
| 7 | 18 | Strook 1+11: band en toestand na stap 6 | 111 en stop | 1 | Maak opdracht 2 samen af |

Wat een fout antwoord betekent:

- Moment 1, Ja: de leerling ziet geen verschil tussen een eindige automaat en een Turingmachine.
- Moment 2, Ja: de leerling verwart de toestand met de plek van de kop op de band.
- Moment 3, A: de leerling leest de regel voor q1 en een leeg vakje. B: de regel voor q2. C: vindt de rij niet. Vraag: "Welke rij begint met q1 en 1?"
- Moment 4, A: vergeet dat de plus een 1 wordt. C: vergeet de nieuwe toestand. D: springt te ver.
- Moment 5, B: denkt dat stoppen en vastlopen hetzelfde zijn. C: telt de mislukte poging als stap.
- Moment 6, A: denkt dat een ander niveau een andere som is. D: draait het om.
- Moment 7, 11 of 1111: de laatste 1 niet gewist of de plus niet vervangen. q2: één stap te vroeg.

**Slide 18, 4 minuten: werkblad opdracht 2.**

1. Stap 1 en 2 doe jij, hardop.
2. Stap 3 en 4 doet de klas samen met jou op het wisbordje voordat je klikt; geef hulp als vraag ("In welke toestand zit je nu? Wat leest de kop?"), niet als antwoord.
3. Stap 5 en 6 doet iedereen alleen op het werkblad. Vóór klik 5 schrijft iedereen op het wisbordje wat er na stap 6 op de band staat en in welke toestand de machine is (moment 7).

## Zelfstandig werken

**Slide 19, 10 minuten.** Begin pas als moment 4 en 7 goed gingen. Ging dat slecht, doe opdracht 2 dan nog een keer klassikaal en laat iedereen alleen opdracht 3 maken.

De slide zegt het al: havo maakt opdracht 3, 4 en 5, vwo opdracht 4, 5 en 6. De eerste twee minuten werkt iedereen alleen. Wie klaar is, begint aan opdracht 7. Opdracht 7 is huiswerk (computer nodig, ongeveer 15 minuten); 7d is extra.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 1 | Jij bent de machine: 111+11 | samen | samen |
| 2 | Spoortabel van 1+11 | samen | samen |
| 3 | Spoortabel van 11+11 | in de les | huiswerk |
| 4 | Stoppen of vastlopen | a in de les, b huiswerk | a in de les, b huiswerk |
| 5 | Dezelfde som op drie niveaus | a en b in de les, c huiswerk | a en b in de les, c huiswerk |
| 6 | Hoeveel stappen: a + b + 3 | niet | a tot en met c in de les, d huiswerk |
| 7 | De machine in Python (`turing.py`) | huiswerk | huiswerk |

Wie bij moment 4 of 7 fout had, begint met jou aan opdracht 3 en gaat daarna zelf verder. Vraag tijdens het rondlopen "Hoe houd je de toestand bij?" (opdracht 3) of "Hoe controleer je dat?" (opdracht 4 en 5).

## Afsluiting (exit-ticket)

**Slide 20, 4 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Strook 1+1: wat staat er na afloop op de band, na hoeveel stappen? (doel 1: 11, 5 stappen)
2. Lees de regel `q1 1 1 → q1` in woorden. Wat gebeurt er als er geen regel past? (doel 2)
3. Noem één verschil tussen `print(3 + 2)` en dezelfde som op de machine. (doel 3)

Na de les: vraag 1 goed … %. Vraag 2 goed … %. Vraag 3: over wat de uitvoerder kent … %, alleen "trager" … %. Heeft minder dan 80% vraag 1 goed, begin G2.2 dan met één strook die de klas samen uitvoert. Wie bij vraag 3 alleen "trager" schrijft, maakt opdracht 5b opnieuw.

**Slide 21, 1 minuut.** Vooruitblik: "Vandaag rekende een machine een som uit zonder te weten wat een som is. Volgende les schrijven jullie zelf de regels. Is er iets wat zo'n machine nooit kan?" Beloof geen antwoord.

## Differentiatie havo/vwo

- **Havo:** een machine uitvoeren, een regel lezen en de niveaus herkennen (opdracht 3 tot en met 5). De formule a + b + 3 is niet verplicht.
- **Vwo:** daarnaast de formule a + b + 3 en lineaire groei (opdracht 6), en de stelling van Church en Turing als gedachte (opdracht 6d). Dat sluit aan bij B3.5: de band geeft de machine een geheugen zonder grens.
- **Sneller klaar:** opdracht 7d, een eigen machine in Python.
- **Meer steun nodig:** begin met opdracht 3, met een vinger op de strook en de toestand in een hokje ernaast.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Turingmachine | Turingmachine | Een band met een kop, een toestand en regels, die rekent door regels te volgen | De regelkaart die 111+11 omzet in 11111 | Een eindige automaat zonder band |
| Toestand | toestand | De naam die de machine onthoudt tussen twee stappen | q1 | De plek van de kop op de band |
| Niveau | niveau | Hoe gedetailleerd je een berekening beschrijft | Python, machinetaal of Turingmachine voor 3 + 2 | Een andere som |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De machine weet dat hij optelt | "Hij telt de enen op" | Zeg "optellen" pas na slide 5 | Slide 7: in de regels staan alleen symbolen | hypothese |
| De toestand is de plek van de kop | Moment 2, Ja ("q1 is vakje 3") | Vraag bij elke stap naar toestand én vinger (slide 12) | Slide 9: de kop heeft een plek, de machine een toestand | hypothese |
| Stoppen is hetzelfde als vastlopen | Moment 5, B | Zeg op slide 10 dat `stop` betekent: klaar | Slide 14: stop is klaar, vast is geen regel | hypothese |
| De band heeft een einde | Vraagt wat er naast de strook staat | Zeg op slide 9 dat de band geen einde heeft | Naast de strook staan lege vakjes | hypothese |
| Een leeg vakje is geen symbool | Vindt geen regel bij `_` (opdracht 4) | Zeg op slide 10 dat je `_` leest en schrijft | Er kan een regel voor `_` staan | hypothese |
| Python en de machine rekenen iets anders uit | Moment 6, A | Laat op slide 16 eerst de uitkomsten noemen | Alle drie geven 5; de stappen verschillen | hypothese |
| Een Turingmachine is een apparaat | Vraagt waar je er een koopt | Noem hem steeds een model | Je voert hem uit op papier of in een programma | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md) met de regelkaart (één per leerling).
- Wisbordjes en stiften, potloden en gummen, briefjes voor het exit-ticket.
- [`turing.py`](turing.py) in de digitale leeromgeving voor opdracht 7. Het gebruikt alleen dictionaries, lijsten, `while` en `if`.
- Feiten: de Turingmachine komt uit A.M. Turing, On computable numbers (Proc. London Math. Soc., series 2, 42, 1936-37, 230-265). De stelling van Church en Turing is een these, geen bewezen stelling; sinds 1936 is er geen tegenvoorbeeld gevonden (bron: B.J. Copeland, The Church-Turing Thesis, Stanford Encyclopedia of Philosophy, https://plato.stanford.edu/archives/spr2006/entries/church-turing/, geraadpleegd 2026-12-08).
