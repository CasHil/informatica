# Lesplan E1.4: Het besturingssysteem

| | |
| --- | --- |
| **Code** | E1.4 |
| **Domein** | E Architectuur, subdomein E1 Decompositie |
| **Eindtermen** | E1 (structuur en werking van digitale artefacten uitleggen met de lagen fysiek, logisch en toepassing, hun componenten en de interactie daartussen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | E1.3 Ophalen en uitvoeren: de processor stap voor stap |
| **Volgende les** | E1.5 Van broncode naar machinecode |
| **Voorkennis** | de drie lagen fysieke laag, logische laag en toepassingslaag (E1.1), processor en geheugen (E1.2), ophalen, decoderen en uitvoeren van één instructie tegelijk (E1.3) |

E1.3 eindigde met de vraag wie het delen van processor en geheugen regelt; daar begint deze les. Het pad door de lagen kent de klas al van Opslaan in E1.1; nieuw is waarom een app niet zelf bij de opslag mag. De woorden proces en scheduler gebruik je in de les niet; "proces" staat alleen in opdracht 4 en 6, met uitleg.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. in eigen woorden **uitleggen** hoe één processor toch veel programma's tegelijk lijkt te draaien (begrijpen). Je laat het zien door op te schrijven dat de processor razendsnel van beurt wisselt.
2. de vier taken van het besturingssysteem **noemen**: processor verdelen, geheugen verdelen, bestanden beheren, apparaten aansturen (onthouden). Je laat het zien door er drie op te schrijven.
3. **aanwijzen** in welke laag het besturingssysteem werkt en welke lagen erboven en eronder zitten (begrijpen). Je laat het zien door de drie lagen te noemen.

De doelen komen pas op slide 7, na het rollenspel: de klas ontdekt beurten en eigen vakjes eerst zelf.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag: hoeveel instructies tegelijk? | Schrijft een letter op |
| 0:04 | Ontdekken | 3 tot 6 | Leidt het rollenspel in twee rondes | Speelt mee of kijkt en noteert wat misgaat |
| 0:13 | Leerdoelen | 7 | Noemt de drie doelen | Luistert |
| 0:14 | Uitleg: beurten | 8 en 9 | Laat de beurten voorspellen, wisbordvraag | Voorspelt, schrijft een letter op |
| 0:18 | Uitleg: eigen geheugen | 10 en 11 | Laat zien wat er gebeurt bij een overtreding | Voorspelt, schrijft een letter op |
| 0:21 | Voordoen | 12 | Denkt hardop bij Opslaan in de foto-app | Noemt per klik de laag |
| 0:26 | Controle van begrip | 13 tot 15 | Zet de vier taken op een rij, twee wisbordvragen | Schrijft een letter op |
| 0:29 | Uitleg: het DBMS | 16 | Volgt een vraag van een app naar de bestanden | Noemt de laag van het DBMS |
| 0:31 | Begeleide inoefening | 17 | Doet situatie 1 voor, laat dan los | Werkblad opdracht 1 |
| 0:37 | Zelfstandig werken | 18 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:46 | Afsluiting | 19 en 20 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 12: 5 minuten, en de klas noemt per klik de laag.

> **Loopt de les uit?** Stop ronde 1 van het rollenspel na twee minuten: het gaat om de chaos, niet om het einde. Maak opdracht 3 huiswerk. Sla slide 13 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Hoeveel instructies voert één processor tegelijk uit? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: A (één).
- B (zoveel als er programma's open staan): precies de misvatting die deze les rechtzet. Zeg dat nu nog niet.
- C of D: laat iemand de cyclus ophalen, decoderen, uitvoeren navertellen.

Vraag daarna: "Ik heb muziek, chat en een spel open. Hoe kan dat dan allemaal tegelijk?" Laat de vraag hangen; het rollenspel geeft het antwoord.

Had minder dan 80% vraag 2 van het exit-ticket van E1.3 goed, doe dan eerst op het bord: cel 0 LAAD 5, cel 1 BEWAAR 6, cel 2 STOP; in cel 5 staat 4. Wat komt er in cel 6? (4)

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 6 | Er is een beheerder nodig die beurten en vakjes verdeelt | Proces, scheduler |
| 1 | 8 | De programma's krijgen om de beurt een korte beurt | Prioriteiten, kernen |
| 2 | 10 | Elk programma krijgt eigen geheugen en mag niet bij dat van een ander | Virtueel geheugen |
| 3 | 12 | Een app vraagt het besturingssysteem om bij bestanden en apparaten te komen | Stuurprogramma's |
| 4 | 16 | Ook het DBMS zit in de logische laag, tussen app en gegevens | SQL leren (domein C) |

**Slides 3 tot 6, 9 minuten: het rollenspel.** Zet op het bord een raster van 12 genummerde vakjes: dat is het geheugen.

1. Zes leerlingen naar voren: de **processor** (de enige met een stift), vier **programma's** (Muziek, Chat, Spel, Tekst) met een kaartje, en een **waarnemer** die turft hoeveel stappen lukken. De rest noteert wat er misgaat.
2. **Ronde 1, 3 minuten.** Elk programma wil zijn letter in drie vakjes zetten; de kaartjes overlappen met opzet. Alle programma's roepen tegelijk. De processor doet één stap tegelijk, naar eigen keuze. Grijp niet in. Vraag daarna: "Wat staat er nu in vakje 3? Van wie was dat?"
3. **Ronde 2, 4 minuten.** Bord schoon. Een zevende leerling is de **beheerder** en krijgt de beheerderskaart. Spel schrijft in stap 2 stiekem in vakje 5, dat van Chat is.
4. **Slide 5, 2 minuten.** "Wat deed de beheerder?" Schrijf op het bord: beurten verdelen, eigen vakjes geven, een programma stoppen dat fout schrijft. Slide 6: zo'n beheerder heet het besturingssysteem.

Zeg tot slide 6 niets over beurten of geheugenbeheer. Help met: "Waarom mocht Muziek niet drie stappen achter elkaar?"

**Slides 8 en 10.** Laat bij slide 8 eerst voorspellen wie na Muziek aan de beurt is, en bij slide 10 wat het besturingssysteem doet als Spel in de vakjes van Chat schrijft. Zeg bij slide 8: "Een beurt duurt een paar milliseconden. Daarom lijkt het tegelijk."

**Slide 16, 2 minuten.** Volg de vraag van de app: in SQL naar het DBMS, het DBMS zoekt in de bestanden en geeft het antwoord terug. Een tweede app gebruikt hetzelfde DBMS. Vraag: "In welke laag zit het DBMS?" (de logische laag). Zeg erbij dat de logische laag ook de vertalers (E1.5) en het netwerk (E1.6) bevat. Pas het daarna toe op een nieuw geval: "Een chat-app bewaart alle berichten in een database. In welke laag zit het DBMS dat ze opzoekt?" (de logische laag).

## Voordoen (hardop denken)

**Slide 12, 5 minuten.** Wat gebeurt er als je in een foto-app op Opslaan drukt? Laat voor klik 1 voorspellen: mag de app zelf bij de opslag? (duim omhoog of omlaag). Vraag bij elke klik: "Welke laag is aan de beurt?"

| Klik | Wat je zegt |
| --- | --- |
| 1 | "De foto-app wil foto.jpg bewaren. Dat is de toepassingslaag. Maar de app mag niet zelf bij de opslag, dus hij vraagt het besturingssysteem." |
| 2 | "Het besturingssysteem zit in de logische laag. Het controleert eerst: mag dit programma schrijven, is er plek, in welke map moet het?" |
| 3 | "Pas als alles klopt, geeft het de opslag de opdracht: schrijf dit op blok 120. De opslag is de fysieke laag." |
| 4 | "De opslag meldt: klaar. Het besturingssysteem onthoudt waar de foto staat." |
| 5 | "Het besturingssysteem meldt aan de app: gelukt. Jij ziet Opgeslagen." |

Vraag na klik 5: "Waarom mag de app dat niet zelf?" Twee redenen: dan moet elke app elke soort opslag kennen, en apps zouden elkaars bestanden kunnen overschrijven, zoals Spel in ronde 2.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Spel en muziek lopen tegelijk. Wat gebeurt er echt? | B (de processor wisselt razendsnel) | 1 | Slide 8, klik 1 tot 3; de klas zegt wie de processor heeft |
| 1b | 9 | Muziek heeft één beurt gehad. Is Muziek nu helemaal uitgevoerd? (ja of nee) | Nee | 1 | Herhaal: een beurt is een stukje; het programma gaat bij de volgende beurt verder |
| 2 | 11 | Spel schrijft in vakjes van Chat. Wat doet het besturingssysteem? | C (weigert en stopt Spel) | 2 | Laat ronde 2 in drie zinnen navertellen |
| 3 | 14 | Je sluit een beamer aan. Welke taak? | D (apparaten aansturen) | 2 | Laat bij elke taak van slide 13 een eigen voorbeeld bedenken |
| 3b | 14 | Is "een app starten" zelf een van de vier taken? (ja of nee) | Nee | 2 | Herhaal: bij het starten gebruikt het besturingssysteem de taken geheugen en bestanden |
| 4 | 15 | In welke laag werkt het besturingssysteem? | B (logische laag) | 3 | Slide 12 nog eens, alleen de lagen noemen |
| 4b | 15 | Is Word een besturingssysteem? (ja of nee) | Nee | 3 | Vraag: "Beheert Word de beurten en het geheugen?" Noem Windows, Android en Linux |
| 5 | 17 | Situatie 4 (usb-stick): welke taak? | Apparaten | 2 | Doe situatie 4 hardop en bedenk samen een extra situatie |

Wat een fout antwoord betekent:

- Moment 1, A: de leerling denkt dat één processor echt twee dingen tegelijk doet. C: verwart processor en geheugen. D: ziet het wisselen, maar niet hoe snel het gaat.
- Moment 1b, ja: de leerling ziet een beurt als het hele programma.
- Moment 2, A of B: ziet het besturingssysteem niet als bewaker. D: denkt dat één fout alles stillegt.
- Moment 3, B of C: kijkt naar het beeld in plaats van naar wat er wordt aangesloten.
- Moment 3b, ja: de leerling verwart wat de gebruiker doet met wat het besturingssysteem beheert.
- Moment 4, A: denkt dat het besturingssysteem hardware is. C: verwart het met de apps.
- Moment 4b, ja: de leerling verwart een app met het besturingssysteem.

**Slide 17, 6 minuten: werkblad opdracht 1.**

1. Doe situatie 1 voor: "Twee programma's, één processor: dat gaat over beurten. Dus Processor."
2. Situatie 2 en 3 samen: de klas zegt het, jij schrijft. Help met een vraag, niet met het antwoord: "Wat weet je nu al?"
3. Situatie 4 op het wisbordje; klik daarna het antwoord. Wie klaar is, doet situatie 5 en 6.

## Zelfstandig werken

**Slide 18, 9 minuten.** Begin pas als moment 4 en 5 goed gingen.

De slide zegt het al: havo maakt opdracht 1 af en daarna opdracht 2 en 3, vwo opdracht 2, 3 en 5. De eerste twee minuten werkt iedereen alleen. Wie klaar is, maakt opdracht 5 (havo) of 7.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 1 | Welke taak is dit? | samen, 5 en 6 in de les | samen |
| 2 | Wie heeft de processor? | in de les | in de les |
| 3 | Een liedje door de lagen | in de les | in de les |
| 4 | Kijk in Taakbeheer | huiswerk | huiswerk |
| 5 | Hoe lang duurt een beurt? | extra | in de les |
| 6 | Jouw programma is een proces (Python) | extra | huiswerk |
| 7 | Het DBMS | extra | extra |

Wie bij moment 4 of 5 fout had, maakt eerst met jou situatie 5 en 6. Vraag tijdens het rondlopen "Wat is je volgende stap?" (opdracht 2) of "Hoe controleer je dat?" (opdracht 3).

## Afsluiting (exit-ticket)

**Slide 19, 3 minuten.** Vier vragen op een briefje met naam, inleveren bij de deur:

1. Je typt terwijl er muziek speelt, op één processor. Hoe kan dat? (doel 1)
2. Noem drie taken van het besturingssysteem. (doel 2)
3. In welke laag werkt het besturingssysteem, en welke lagen zitten erboven en eronder? (doel 3)
4. Wat snap je nog niet helemaal?

Na de les: vraag 1 goed (de processor wisselt van beurt) … %, "twee dingen tegelijk" … %, anders … %. Heeft minder dan 80% vraag 1 goed, begin E1.5 dan met één minuut over de beurten.

**Slide 20.** Vooruitblik: de processor begrijpt alleen machinecode, en jouw Python-programma is dat niet. Wie vertaalt? Dat is E1.5.

## Differentiatie havo/vwo

- **Havo:** de vier taken herkennen en het pad door de lagen volgen (opdracht 1 tot en met 3).
- **Vwo:** in opdracht 5 rekenen aan de kosten van wisselen: te lang is traag voor de gebruiker, te kort verspilt tijd. Ook: meer kernen maken wisselen niet overbodig.
- **Sneller klaar:** opdracht 6 of 7.
- **Meer steun nodig:** laat bij opdracht 2 slide 8 openstaan.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Besturingssysteem | besturingssysteem | Software die beurten, geheugen, bestanden en apparaten beheert | Windows, Android, Linux | Word |
| Beurt | beurt | De tijd dat één programma de processor heeft | Muziek heeft beurt 1 | Het hele programma |
| Taak | taak | Een van de vier dingen die het besturingssysteem regelt | Geheugen verdelen | Een app starten |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Meer programma's open is meer processors aan het werk | Slide 2, B; moment 1, A | Laat voorspellen wie na Muziek aan de beurt is | Slide 8: één blok per beurt | hypothese |
| Het besturingssysteem is hardware | Moment 4, A | Laat bij slide 12 per klik de laag noemen | Slide 12: het besturingssysteem beslist, de opslag doet | hypothese |
| Een app werkt rechtstreeks met opslag en printer | Voorspelling bij slide 12 is "ja" | Ronde 1 zonder beheerder | "Wat als twee apps tegelijk naar dezelfde plek schrijven?" | hypothese |
| Een crash van één app stopt de hele computer | Moment 2, D | Laat voorspellen wat er met Spel gebeurt | Slide 10, klik 4: Chat merkt niets | hypothese |
| Windows is het besturingssysteem | Noemt alleen Windows | Noem steeds meer systemen | Ook Linux, macOS, Android en iOS | hypothese |
| Meer kernen betekent dat alles tegelijk kan | Opdracht 5e | Zeg dat elke kern één ding tegelijk doet | Er zijn altijd meer programma's dan kernen | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Een bord met een raster van 12 genummerde vakjes (3 rijen van 4) en een stift voor de processor.
- Spelkaartjes, afgedrukt of met de hand geschreven:

| Kaartje | Ronde 1 | Ronde 2 |
| --- | --- | --- |
| Muziek (M) | Zet M in vakje 1, daarna 2, daarna 3 | Zet M in mijn 1e, 2e en 3e vakje |
| Chat (C) | Zet C in vakje 2, daarna 3, daarna 4 | Zet C in mijn 1e, 2e en 3e vakje |
| Spel (S) | Zet S in vakje 3, daarna 4, daarna 5 | Stap 1: mijn 1e vakje. Stap 2: **vakje 5** (van Chat). Stap 3: mijn 3e vakje |
| Tekst (T) | Zet T in vakje 4, daarna 5, daarna 6 | Zet T in mijn 1e, 2e en 3e vakje |
| Beheerder | niet aanwezig | (1) Geef om de beurt één stap vrij: Muziek, Chat, Spel, Tekst. (2) Geef elk programma eigen vakjes: Muziek 1 tot 3, Chat 4 tot 6, Spel 7 tot 9, Tekst 10 tot 12. (3) Schrijft iemand in een vakje dat niet van hem is? Stop dat programma. |

- Op slide 8, 10 en 12 klik je per stap; terugklikken werkt ook.
- Taakbeheer (opdracht 4) kan op schoolcomputers geblokkeerd zijn; dan doen leerlingen het thuis. Opdracht 6 vraagt Python, bijvoorbeeld Thonny.
- Bron voor de duur van een beurt (enkele milliseconden, verschilt per systeem): Linux Kernel Documentation, EEVDF Scheduler, https://docs.kernel.org/scheduler/sched-eevdf.html, en Microsoft Learn, Scheduling (geraadpleegd 8 december 2026).
