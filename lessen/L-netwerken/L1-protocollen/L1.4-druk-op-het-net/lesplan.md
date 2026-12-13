# Lesplan L1.4: Wat gebeurt er als het druk wordt?

| | |
| --- | --- |
| **Code** | L1.4 |
| **Domein** | L Netwerken (keuzethema), subdomein L1 Netwerkcommunicatie |
| **Eindtermen** | L1 (beschrijven en analyseren hoe netwerkcomponenten communiceren, schalingseffecten herkennen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | L1.3 Betrouwbaar over een onbetrouwbaar net |
| **Volgende les** | L2.1 Adressen en routes |
| **Voorkennis** | bevestiging, time-out en opnieuw sturen (L1.3); een protocol als afspraak over formaat en volgorde (L1.1); het pakketje met Aan, Van en stuknummer (E1.6), de router die een pakketje doorgeeft (E1.7), de spoortabel (D1.8), `for` en `range` (D1.8, alleen voor de huiswerkopdracht) |

**Aansluiting.** In E1.6 en E1.7 had een router altijd tijd voor het volgende pakketje. Deze les haalt dat weg: een router geeft maar een beperkt aantal pakketjes per tik door. L1.3 eindigde met de vraag wat er gebeurt als er veel kwijtraakt omdat het druk is; daar begint deze les. Uit L1.3 komen bevestiging, time-out en opnieuw sturen; in dit model duurt de time-out precies één tik. Uit L1.1 komt het idee van een protocol als afspraak: de regel "één erbij, bij verlies de helft" is zo'n afspraak. Het woord venster gebruikt de les niet; zeg "hoeveel pakketjes de afzender per ronde stuurt". Een tik is een rekenstapje van het model; de spoortabel kennen de leerlingen uit D1.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. voor een router met een vaste snelheid en een rij met een vast aantal plekken in een spoortabel per tik **uitrekenen** hoeveel pakketjes binnenkomen, wegvallen, worden verstuurd en in de rij blijven, en hoe lang het laatste pakketje wacht (toepassen). Je laat het zien door een tabel in te vullen en de wachttijd te noemen.
2. **uitleggen** dat een volle rij vertraging en verlies geeft, en waarom opnieuw sturen een volle rij niet oplost (begrijpen). Je laat het zien in twee zinnen.
3. met de regel "past alles: één erbij, valt er iets weg: de helft" **voorspellen** wat twee afzenders de volgende ronde sturen (toepassen). Je laat het zien door de getallen van de volgende ronde op te schrijven.

Waarom dit ertoe doet: een videogesprek dat hapert of een spel dat "lagt" komt bijna altijd door een volle rij ergens onderweg. Meer gebruikers betekent niet vanzelf meer snelheid; daarom remmen afzenders zelf af. Dat is het schalingseffect uit de eindterm. De doelen komen pas op slide 6: de klas ziet eerst zelf een rij vollopen.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over de time-out (L1.3) | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Zet de situatie neer, klikt door de rij | Voorspelt in tweetallen, zegt wat er gebeurde |
| 0:10 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:11 | Uitleg: wachttijd | 7 | Pakketjes vóór je gedeeld door de snelheid, wisbordvraag | Schrijft een letter op |
| 0:14 | Voordoen: de spoortabel | 8 en 9 | Denkt hardop bij de spoortabel, wisbordvraag | Zegt de drie vragen mee |
| 0:21 | Uitleg: opnieuw sturen | 10 en 11 | Laat opnieuw sturen meetellen, wisbordvraag | Voorspelt, schrijft een letter op |
| 0:26 | Uitleg: afremmen | 12 tot 14 | De regel "één erbij, de helft", de zaagtand, wisbordvraag | Voorspelt, schrijft een getal op |
| 0:32 | Begeleide inoefening | 15 | Doet tik 1 voor, tik 2 en 3 samen | Werkblad opdracht 1a en 1b |
| 0:37 | Zelfstandig werken | 16 | Loopt rond, begint bij wie twijfelde | Werkblad, eigen route |
| 0:47 | Afsluiting | 17 en 18 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 8: 5 minuten, en vanaf klik 3 zegt de klas de drie vragen mee.

> **Loopt de les uit?** Klik op slide 13 alleen tot en met ronde 7. Kort het zelfstandig werken in tot 8 minuten: opdracht 4 (havo) en 5 (vwo) worden dan huiswerk. Sla de ontdekking en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** De zender wacht op de bevestiging van stuk 4 en de time-out is om. Wat doet hij (L1.3)? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (stuk 4 opnieuw sturen).
- A (alles opnieuw): denkt dat verlies het hele bericht ongeldig maakt.
- C (stoppen): vindt een gat niet erg, maar een foto met een gat is kapot.
- D (blijven wachten): ziet de time-out niet als het moment om iets te doen.

Heeft minder dan 80% het goed, toon dan één minuut L1.3 slide 8. Vraag daarna mondeling: "In een wachtrij staan A, B en C, in die volgorde. Welke gaat er als eerste uit?" (A: wie het eerst komt, gaat het eerst.) Zeg dan: "Herstel kost een stuk extra. Maar wat als er heel veel kwijtraakt, omdat het druk is?"

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Komt er meer binnen dan eruit gaat, dan groeit de rij en valt er na een tijd iets weg | De woorden buffer en congestie |
| 1 | 7 | Wachttijd is het aantal pakketjes vóór je, gedeeld door wat de router per tik doorgeeft | Verlies |
| 2 | 8 en 9 | Vaste volgorde per tik: eerst binnen, dan valt weg wat niet past, dan versturen | Echte tijden |
| 3 | 10 en 11 | Opnieuw sturen telt mee als extra aanbod en maakt een volle rij niet leger | Echte time-outs |
| 4 | 12 tot 14 | Afzenders remmen af met één regel: één erbij, bij verlies de helft | Slow start, echte TCP-getallen |

**Slides 3 tot 5, 7 minuten.** Zeg tot slide 5 niets over buffer, congestie of vertraging.

1. Teken op het bord drie pijlen naar een router, twee pijlen eruit en een rij van zes plekken. Zeg de regel: "Eerst komen de pakketjes binnen. Wat niet in de rij past, valt weg. Daarna stuurt de router er twee door." Een tik is een klein tijdstapje, denk aan 10 milliseconden.
2. Tweetallen voorspellen in 2 minuten op het wisbordje: hoe vol is de rij na zes tikken, en gaat er iets verloren?
3. Slide 4: klik tik voor tik. Vraag vóór elke klik: "Hoe lang is de rij na deze tik?" Na klik 4: "Past tik 5 nog?" Na klik 8: "Wat merkt een gebruiker hiervan?" (Trager, en soms raakt iets kwijt.)
4. Slide 5: de namen wachtrij, vertraging, verlies en capaciteit. Stel dan twee wisbordvragen (controle 1a en 1b): "Pakketje 5 moet nog wachten: vertraging of verlies?" (vertraging) en "De router stuurt 2 per tik door, de rij heeft 6 plekken. Is de capaciteit 6, ja of nee?" (nee).

Helpt het, vraag dan: "Hoeveel komt erbij, hoeveel gaat eruit? Waar blijft het verschil?" Vraagt iemand naar twee afzenders: dan blijft de rij leeg. Dat komt terug in opdracht 2.

**Slide 10, 3 minuten.** Laat de klas eerst voorspellen wat opnieuw sturen doet met de rij. Wijs op het aanbod en het verlies. Zeg: "Het opnieuw sturen uit L1.3 telt hier mee als extra aanbod. In dit model gebeurt het de volgende tik; echte time-outs zijn langer."

**Slides 12 en 13, 4 minuten.** Slide 12: "Elke afzender ziet alleen zijn eigen verlies. De regel is een afspraak, net als een protocol." Slide 13, de zaagtand: één ronde per klik. Laat de klas vóór elke klik zeggen of Sam en Noor halveren of er één bij doen. Wijs op twee dingen: het totaal gaat op en neer als een zaag, en het verschil tussen Sam en Noor wordt steeds kleiner.

**Verbinding:** het opnieuw sturen van L1.3 is hier extra aanbod (slide 10), en de regel van slide 12 is een afspraak zoals in L1.1.

## Voordoen (hardop denken)

**Slide 8, 5 minuten.** Router: 2 per tik, 6 plekken; binnen per tik 4, 4, 4, 1, 1, 1. Eén klik per tik. Zeg bij elke tik dezelfde drie vragen: "Wat komt erbij? Past het in de rij? Wat gaat eruit?"

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Er komen 4 binnen en de rij is leeg. Alles past. De router stuurt er 2 door, er blijven er 2. Het laatste pakketje heeft er 3 vóór zich: 1 tik wachten." |
| 2 | "Weer 4. De rij heeft er 2, er is plek voor 4: past precies. De router stuurt er 2, er blijven er 4. Het laatste pakketje wacht 2 tikken." |
| 3 | "Weer 4, maar de rij heeft al 4 van de 6. Plek voor 2, dus 2 vallen weg: het gele. De router stuurt er 2, er blijven er 4." |
| 4 | "Nu maar 1 binnen. Past. Er gaan er 2 uit en er komt er 1 bij: de rij wordt 3." |
| 5 | "Weer 1 binnen, 2 eruit. De rij is 2 en de wachttijd nog 1." |
| 6 | "De rij loopt leeg: 1 over. De twee weggevallen pakketjes komen niet terug." |

Vanaf klik 3 zegt de klas de drie vragen mee. Benadruk de volgorde: eerst binnen, dan wegvallen, dan versturen. Een andere volgorde geeft andere getallen.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1a | 5 | Pakketje 5 staat in de rij en moet nog wachten. Vertraging of verlies? | Vertraging | 1 | Zeg: wachten is vertraging; verlies is weggevallen |
| 1b | 5 | De router stuurt 2 per tik door en de rij heeft 6 plekken. Is de capaciteit 6? (ja of nee) | Nee | 1 | Zeg: capaciteit is per tik, plekken zijn de rij |
| 1 | 7 | Vier pakketjes in de rij, de router stuurt er 2 per tik: hoe lang wacht pakketje 5? | C (2 tikken) | 1 | Teken het: 1 en 2 gaan in tik 1, 3 en 4 in tik 2, nummer 5 in tik 3 |
| 2 | 9 | Rij 4 van 6, 5 binnen, 2 per tik: hoeveel vallen weg? | D (3) | 1 | Op het bord: rij 5 van 6 met 4 binnen (3 weg) |
| 2b | 9 | Een pakketje valt weg omdat de rij vol is. Staat het nog in de wachtrij? (ja of nee) | Nee | 1 | Zeg: weggevallen is verlies, het staat niet meer in de rij |
| 3 | 11 | Het net is vol en pakketjes vallen weg. Wat helpt? | C (minder sturen) | 2 | Slide 10, klik 6 tot 8: hoeveel komt er elke tik binnen? |
| 4 | 14 | Sam stuurt 6 en er valt iets weg. Hoeveel de volgende ronde? | A (3) | 3 | Op het bord: Noor stuurt 9 met verlies (4) en 3 zonder verlies (4) |
| 5 | 15 | Opdracht 1: hoeveel pakketjes vielen er in totaal weg? | 4 | 1 | Doe opdracht 1c klassikaal |

Wat een fout antwoord betekent:

- Moment 1a, verlies: haalt wachten en wegvallen door elkaar.
- Moment 1b, ja: haalt capaciteit en plekken in de rij door elkaar.
- Moment 1, A (0): denkt dat wie achter vier anderen staat niet wacht. B (1): telt een tik te weinig. D (4): telt pakketjes in plaats van tikken.
- Moment 2, A of B: trekt het versturen af voordat de plekken geteld zijn. C: trekt de 2 af van de rij in plaats van van de plekken.
- Moment 2b, ja: ziet een weggevallen pakketje als nog wachtend.
- Moment 3, A: denkt dat opnieuw sturen het oplost. B of D: ziet de rij niet als het knelpunt.
- Moment 4, B (6): blijft hetzelfde sturen. C (7): doet er één bij, zoals bij succes. D (12): haalt opnieuw sturen en halveren door elkaar.
- Moment 5, 2 of 3: stopt na tik 2 of mist tik 3. 6 of 7: telt wat nog in de rij staat als weg.

**Slide 15, 5 minuten: werkblad opdracht 1a en 1b.** Router: 3 per tik, 5 plekken, binnen 5, 5, 5, 2, 2, 2.

1. Jij doet tik 1 op het bord, hardop met de drie vragen (1 minuut).
2. Tweetallen doen tik 2 en 3 (2 minuten).
3. Iedereen doet tik 4 tot en met 6 alleen (2 minuten). Daarna moment 5: het totaal op het wisbordje.

## Zelfstandig werken

**Slide 16, 10 minuten.** Begin pas als moment 4 en 5 goed gingen. Anders doe je eerst opdracht 1c klassikaal en kort je in tot 8 minuten. Opdracht 2 tot en met 5 kunnen op papier.

De route staat op de slide: havo maakt opdracht 2, 3 en 4, vwo opdracht 2, 4 en 5. Wie opdracht 1 lastig vond, begint met 1c. De eerste twee minuten werkt iedereen alleen. Wie klaar is, gaat door met opdracht 5 of 6.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1c, 1d | vastzetting | Nog een spoortabel | wie 1a lastig vond | wie 1a lastig vond |
| 2 | verdieping | Hoeveel afzenders kan de router aan? | a tot en met d in de les (3 min), e tot en met g extra | a tot en met d in de les (3 min), e tot en met g huiswerk |
| 3 | verdieping | Uitleggen: opnieuw sturen en drukte thuis | in de les (3 min) | overslaan |
| 4 | vastzetting | De zaagtand voortzetten | in de les (4 min) | in de les (3 min) |
| 5 | verdieping | Waarom Sam en Noor naar elkaar toe groeien | extra | a tot en met c in de les (4 min), d huiswerk |
| 6 | synthese | Python: de router en de afzenders | huiswerk (20 min) | huiswerk (20 min) |

Huiswerk: havo opdracht 6 en wat niet af is (ongeveer 25 minuten), vwo opdracht 6, 2e tot en met 2g en 5d (ongeveer 25 tot 30 minuten). Opdracht 6 gebruikt een functie, `for` met `range` en `len`, `if`, `//`, `min` en `max`. `min` en `max` staan uitgelegd op het werkblad.

Wie bij de wisbordjes onder de 80% zat, maakt de eerste minuten met jou opdracht 1c. Vraag tijdens het rondlopen: "Wat is je volgende stap?" (opdracht 2 en 3) of "Hoe controleer je dat?" (opdracht 4 en 5).

## Afsluiting (exit-ticket)

**Slide 17, 3 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Een router stuurt 2 per tik door en er komen 4 binnen. De rij is leeg. Hoe lang is de rij na tik 1, en hoe lang wacht het laatste pakketje? (doel 1: rij 2, wachttijd 1 tik)
2. Waarom lost opnieuw sturen een volle rij niet op? (doel 2: het telt mee als extra aanbod; er komt meer binnen dan eruit kan, dus de rij blijft vol)
3. Noor stuurt 8 en alles past. Wat stuurt Noor de volgende ronde? En als er iets wegvalt? (doel 3: 9; 4)

Na de les: vraag 1 goed … %. Vraag 2 goed … %, "opnieuw sturen helpt wel" … %. Vraag 3 goed … %. Heeft minder dan 80% vraag 2 goed, begin L2.1 dan met één minuut over de volle rij en het opnieuw sturen.

**Slide 18, 1 minuut.** Vooruitblik: vandaag ging het om één router, maar een pakketje passeert er tientallen. Hoe weet elke router waar het heen moet? Dat is L2.1.

## Differentiatie havo/vwo

- **Havo:** spoortabellen uitrekenen (opdracht 1 en 2a tot en met 2d), uitleggen waarom opnieuw sturen niet helpt (3) en de zaagtand voortzetten (4). Geen formules.
- **Vwo:** een grotere rij die het verlies uitstelt maar de wachttijd vergroot (opdracht 2e tot en met 2g, huiswerk), en redeneren waarom halveren de afzenders gelijk maakt en "één eraf" niet (5).
- **Sneller klaar:** opdracht 6.
- **Meer steun nodig:** opdracht 1c, waar tik 1 al is ingevuld.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Wachtrij | wachtrij | De rij pakketjes die in de router op hun beurt wacht | Rij 4 van 6 bezet | De route van het pakketje |
| Vertraging | vertraging | De tijd die een pakketje in de rij wacht | 2 tikken wachten | Een kapotte verbinding |
| Verlies | verlies | Een pakketje dat wegvalt omdat de rij vol is | 3 pakketjes vallen weg | Een pakketje dat nog wacht |
| Capaciteit | capaciteit | Het aantal pakketjes dat de router per tik doorgeeft | 2 per tik | Het aantal plekken in de rij |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Meer sturen maakt het sneller | Moment 3, B | Laat op slide 4 eerst voorspellen wat meer aanbod doet | Slide 10: meer erin, nog steeds twee eruit | hypothese |
| Opnieuw sturen lost verlies op | Moment 3, A; exit-ticket vraag 2 | Vraag vóór klik 1 van slide 10 een voorspelling | Slide 10, klik 6 tot 8: het aanbod groeit mee | hypothese |
| Wachten en verlies zijn hetzelfde | "Te druk", zonder onderscheid | Geef vertraging en verlies apart een naam (slide 5) | De tabel: eerst groeit de rij (vertraging), pas bij een volle rij valt er iets weg (verlies) | hypothese |
| Een grotere rij lost het op | Opdracht 2g | Laat opdracht 2e eerst voorspellen | Het verlies komt later, maar de wachttijd wordt groter | hypothese |
| Afzenders spreken onderling af hoeveel ze sturen | "Sam vraagt het aan Noor" | Zeg op slide 12 dat elke afzender alleen zijn eigen verlies ziet | Elke afzender volgt dezelfde regel op wat hij zelf merkt | hypothese |
| Eén erbij en de helft is te langzaam | "Dan duurt het eeuwig" | Laat de zaagtand voorspellen (slide 13) | Slide 13: na een paar rondes zitten ze weer bijna op de capaciteit | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Een computer met Python voor opdracht 6 (thuis).
- Over het woord venster: echt TCP noemt het aantal onbevestigde pakketjes dat tegelijk onderweg mag zijn het venster. In de les heet dat "hoeveel pakketjes de afzender per ronde stuurt".
- Het model is een vereenvoudiging: echte routers verwerken miljoenen pakketjes per seconde, hebben grotere rijen en werken niet in vaste tikken. De regel "één erbij, bij verlies de helft" is de kern van de congestiebeheersing van TCP, maar echt TCP heeft meer fasen (V. Jacobson (1988), Congestion Avoidance and Control, ACM SIGCOMM '88, https://doi.org/10.1145/52324.52356; D.-M. Chiu & R. Jain (1989), Computer Networks and ISDN Systems 17(1), 1–14, https://doi.org/10.1016/0169-7552(89)90019-6; geraadpleegd 2026-12-08).
