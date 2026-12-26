# Lesplan O2.2: Een gebruikerstest afnemen: waarnemen en meten

De hele klas kijkt naar dezelfde test van Yara, met een klok erbij. Hoe lang deed ze erover, en hoeveel fouten maakte ze? Iedereen komt op iets anders uit. Wanneer start je eigenlijk, en wat telt als fout? De leerlingen spreken regels af tot twee kijkers hetzelfde opschrijven. Daarna kiezen ze wat je meet bij welke vraag, en berekenen ze hoe tevreden gebruikers zijn.

| | |
| --- | --- |
| **Code** | O2.2 |
| **Domein** | O Usability (keuzethema), subdomein O2 Gebruikersonderzoek |
| **Eindtermen** | O2 (interfaces evalueren via gebruikersonderzoek: tijdens een test waarnemen en meten, en uit de waarnemingen getallen halen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | O2.1 Een gebruikerstest opzetten |
| **Volgende les** | O2.3 Van testresultaten naar verbeterpunten |
| **Voorkennis** | een testvraag met succescriterium ("gelukt bij 4 van de 5 testers binnen 2 minuten"), een taak als scenario, tester, draaiboek, proefronde (O2.1); een waarneming tegenover een oordeel, notulist, tester, taak (P.10); alleen voor opdracht 5: een functie met een lus over `range(len(...))` en `%` (D1.4, D1.8, D1.11, D1.14) |

De klas gebruikt de app Leesplein uit O2.1. Yara (slide 3) doet taak B van O2.1. De leerlingen doen vandaag geen eigen test: ze oefenen met de sessies van Yara, Daan en Mees. O2.3 gaat verder met "x van 5 testers" en de opmerkingen op het telblad; O2.4 (vwo) met "een meting is een getal dat iedere waarnemer vindt".

## Leerdoelen

Aan het eind van de les kan de leerling:

1. voor een taak meetregels **opstellen** (start, stop, fout) die twee waarnemers op dezelfde manier toepassen, en daarmee een telblad invullen (toepassen). Je laat het zien met drie meetregels voor "pas aanvragen" en het telblad van Mees.
2. bij een testvraag **kiezen** welke meting past (taak gelukt, tijd, fouten of tevredenheid), en zeggen of die meting gedrag of een mening vastlegt (toepassen). Je laat het zien bij "gelukt binnen 2 minuten".
3. uit tien antwoorden een SUS-score van 0 tot 100 **uitrekenen** (toepassen). Je laat het zien met de scores van Noor en Daan. Vwo doet het ook in Python en zet het gemiddelde tegenover de mediaan.

De doelen komen pas op slide 5: de klas merkt eerst zelf dat twee waarnemers bij één sessie een andere uitslag vinden.

Vaste woorden: **waarneming**, **meetregel**, **meting** (een getal dat iedere waarnemer vindt), **mening**, **telblad**, **taak gelukt**, **tijd**, **fouten** en **tevredenheid**.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over een succescriterium | Schrijft een letter op |
| 0:03 | Ontdekken | 3 en 4 | Speelt de sessie van Yara af | Noteert start, stop en fouten |
| 0:10 | Leerdoelen | 5 | Noemt de drie doelen | Luistert |
| 0:11 | Uitleg: meetregels | 6 en 7 | Start, stop, fout; wisbordvraag | Zegt wat hij zou afspreken |
| 0:15 | Uitleg: vier metingen | 8 en 9 | Gedrag tegenover mening; wisbordvraag | Voorspelt de volgende rij |
| 0:19 | Uitleg: SUS-score | 10 en 11 | Rekent een score uit; wisbordvraag | Voorspelt, rekent mee |
| 0:24 | Voordoen | 12 | Vult het telblad van Daan in, hardop | Zegt de regel mee |
| 0:28 | Begeleide inoefening | 13 en 14 | Wisbordvraag, dan werkblad opdracht 1 | Telt fouten, schrijft drie regels |
| 0:33 | Zelfstandig werken | 15 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:45 | Afsluiting | 16 en 17 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is de SUS-score (slide 10) of het voordoen (slide 12): elk 4 minuten.

> **Loopt de les uit?** Laat bij slide 3 alleen begin en einde noteren, doe slide 14 met één regel klassikaal en kort het zelfstandig werken in tot 9 minuten. Opdracht 3 wordt dan half huiswerk. Moment 1, 2 en 3 en het exit-ticket sla je nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Het criterium is "4 van de 5 binnen 2 minuten", de tijden zijn 1:30, 1:50, 3:30, 1:40 en 1:55. Gehaald? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: A. Vier tijden zijn onder de 2 minuten.
- B: de leerling leest "4 van de 5" niet als het criterium.
- C: de leerling rekent met het gemiddelde (2:05). Eén trage tester trekt dat omhoog.
- D: de leerling vergeet dat het criterium vooraf vastligt.

Vraag daarna mondeling (uit F1.3): "Met welke drie vragen bepaal je hoe ernstig een probleem is?" (hoe vaak, hoe erg, te omzeilen). Sluit af met een vraag die je laat hangen: "Hoe weet je dat die 1:50 echt 1:50 was? Wanneer begon de klok?"

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 en 4 | Zonder afspraken geeft één sessie twee uitslagen | De woorden meetregel en meting |
| 1 | 6 | Een meetregel zegt wanneer de klok start en stopt, en wat een fout is | Filmen, twee waarnemers vergelijken |
| 2 | 8 | Vier metingen: drie zijn gedrag, tevredenheid is een mening als getal | Gemiddelde en spreiding (werkblad) |
| 3 | 10 | De SUS-score: punten per stelling, totaal maal 2,5 | Waarom 2,5 |

**Slides 3 en 4, 7 minuten.** Zeg tot slide 4 niets over meetregels.

1. Zeg: "Yara doet taak B uit O2.1, gelukt binnen 2 minuten. Jullie zijn waarnemer. Schrijf op wanneer jij de klok start en stopt, en hoeveel fouten Yara maakt."
2. Klik 1 tot en met 12: één gebeurtenis per klik. Sta even stil bij klik 2 (kaart neergelegd) en klik 12.
3. Vóór klik 13: "Slaagde Yara binnen 2 minuten? En hoeveel fouten?" Bordjes omhoog; de antwoorden verschillen.
4. Klik 13: waarnemer A start bij het uitreiken van de kaart en telt Terug mee (125 seconden, niet gelukt, 4 fouten). Waarnemer B start bij het neerleggen (115 seconden, gelukt, 2 fouten). Vraag: "Wie heeft gelijk?" Allebei, volgens hun eigen regel.
5. Slide 4: een leerling zegt het idee in eigen woorden. Laat dan de zin zien.

Helpende vragen: "Begon de taak bij het uitreiken van de kaart of bij het neerleggen?" en "Is Terug een fout of een herstel?"

**Slide 6, 3 minuten.** Vraag vóór elke rij: "Wat zou jij afspreken?" Zeg erbij dat een regel anders mag, als je hem maar vooraf kiest en bij elke tester gelijk toepast. Klik 4: nu vindt iedere waarnemer 115 seconden en 2 fouten.

**Slide 8, 3 minuten.** De klas voorspelt de volgende rij. Vraag bij elke rij: "Doet de tester het, of zegt hij het?" Zeg één keer dat de vier metingen uit de norm ISO 9241-11 komen. Bij vijf testers schrijf je "4 van de 5", geen percentage: één tester is al 20%.

**Slide 10, 4 minuten.** Laat eerst schatten: "Wat vindt deze tester van de app?"

1. Klik 1: oneven stellingen zijn positief, punten = antwoord min 1.
2. Klik 2: even stellingen (cursief) zijn negatief, punten = 5 min antwoord. Een leerling legt uit waarom je die omdraait.
3. Klik 3 en 4: totaal 29, maal 2,5 is 72,5. Rond 68 geldt als gemiddeld.

## Voordoen (hardop denken)

**Slide 12, 4 minuten.** Daan vraagt een nieuwe pas aan, gelukt binnen 90 seconden. De meetregels van slide 6 gelden. Laat de klas bij elke klik zeggen welke regel je gebruikt.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Daan krijgt de kaart en leest. De regel zegt: start bij neerleggen. Dus ik wacht." |
| 2 | "Daan legt de kaart neer. Nu start ik: 0:08." |
| 3 | "Menu. Leidt dat naar het doel? Ja, dus geen fout." |
| 4 | "Instellingen. Dat leidt niet naar het doel. Fout één." |
| 5 | "Terug. Dat is herstel, geen fout. Ik schrijf wel als opmerking op: hij ging terug." |
| 6 en 7 | "Mijn pas, Nieuwe pas aanvragen. Allebei naar het doel." |
| 8 | "Bevestigen. Het scherm is er nog niet, dus de klok loopt door." |
| 9 | "Pas aangevraagd. Nu stop ik: 1:03. 63 min 8 is 55 seconden. Binnen 90, dus gelukt, met één fout." |

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Welke regel voor "hulp nodig" tellen twee waarnemers gelijk? | B (de tester stelt de waarnemer een vraag) | 1 | Vraag bij elk antwoord: "Wat zie of hoor je?" |
| 2 | 9 | Gelukt binnen 2 minuten: welke twee metingen? | C (taak gelukt en tijd) | 2 | Slide 8: "Past deze rij bij de vraag?" |
| 3 | 11 | Stelling 2 (negatief), antwoord 5: hoeveel punten? | D (0) | 3 | Slide 10, klik 2 opnieuw |
| 4 | 13 | Noor: 3 keer Terug, 2 foute knoppen. Hoeveel fouten? | C (2) | 1 | Slide 6, derde rij, met het telblad van Daan |
| 5 | 14 | Schrijf drie meetregels voor "pas aanvragen" | Start en stop op iets wat je ziet, fout als tik | 1 | Verbeter samen twee regels op het bord |

Wat een fout antwoord betekent:

- Moment 1, A, C of D: de regel hangt af van wat de waarnemer denkt, niet van wat hij ziet. Vraag: "Zou een tweede waarnemer dit ook tellen?"
- Moment 2, A of B: een meting die niet in de vraag staat. D: de leerling vergeet dat "gelukt" een eigen meting is.
- Moment 3, A: neemt het antwoord over. B: de regel voor oneven stellingen. C: een rekenfout.
- Moment 4, A: telt Terug mee, zoals waarnemer A. B: telt alleen Terug. D: telt niets, omdat Noor het zelf herstelde.
- Moment 5, "start als de tester begint": dat ziet een tweede waarnemer niet. Beter: kaart neergelegd.

**Slide 14, 3 minuten.** Dit is werkblad opdracht 1, nog zonder het blad. De klas schrijft 2 minuten alleen op het wisbordje. Loopt iemand vast, help dan met een vraag ("Wat precies ziet een tweede waarnemer op het moment dat de klok start?"). Klik daarna het voorbeeld.

## Zelfstandig werken

**Slide 15, 12 minuten.** Begin pas als moment 4 en 5 goed gingen. De eerste twee minuten werkt iedereen alleen.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 1 | Drie meetregels voor "pas aanvragen" | moment 5 | moment 5 |
| 2 | Het telblad van Mees | in de les | in de les |
| 3 | De SUS-score van Noor en Daan | in de les | in de les |
| 4 | Gemiddelde en mediaan bij een uitschieter | huiswerk | in de les |
| 5 | De SUS-score in Python | extra | huiswerk |
| 6 | Overal hetzelfde cijfer (extra, denkvraag) | klaar? | klaar? |

Huiswerk is ongeveer 10 minuten. Zonder computer schrijft vwo de functie van opdracht 5 op papier. Achteraan op het werkblad staan hints.

Wie bij moment 4 of 5 fout had, begint opdracht 2 met jou. Kijk bij opdracht 2 of de start op het neerleggen staat, de stop op het scherm en of Terug niet meetelt. Vraag: "Hoe weet je dat je start en stop uit de regel haalt?"

## Afsluiting (exit-ticket)

**Slide 16, 4 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Waarom spreek je vooraf af wanneer de klok start? (doel 1)
2. Je wilt weten of de nieuwe versie sneller is. Wat meet je? Doet de tester het, of zegt hij het? (doel 2)
3. Stelling 1 (positief) en stelling 2 (negatief) krijgen allebei antwoord 1. Hoeveel punten samen? (doel 3, antwoord 4)

Na de les: noteer per vraag hoeveel procent goed is. Heeft minder dan 80% vraag 1 goed, begin O2.3 dan met de twee waarnemers van slide 3.

**Slide 17.** Vooruitblik: "Je hebt nu vijf telbladen en vijf scores. Welke problemen zitten erachter, en welke verbeter je eerst?"

## Differentiatie havo/vwo

- **Havo:** meetregels, een telblad en de SUS-score van twee testers. Opdracht 4 is huiswerk.
- **Vwo:** ook opdracht 4 in de les (één trage tester trekt het gemiddelde omhoog) en opdracht 5 in Python als huiswerk.
- **Sneller klaar:** opdracht 6.
- **Meer steun nodig:** de meetregels en de rekenregel staan in een kader op het werkblad. Doe bij opdracht 2 de eerste vier regels samen.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Afspraak vooraf over start, stop en fout | meetregel | Wat je telt en wanneer de klok loopt | "Start: kaart neergelegd" | "Start als de tester begint" |
| Getal dat iedere waarnemer vindt | meting | Het getal dat uit de meetregels volgt | 77 seconden bij Mees | "Het ging wel snel" |
| Tevredenheid als getal | SUS-score | Een score van 0 tot 100 uit tien vaste stellingen | 72,5 | "72,5%" |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een SUS-score is een percentage | "72,5%" bij opdracht 3 | Slide 10: "score van 0 tot 100" | Het is een score, geen percentage | [Lewis (2018)](https://doi.org/10.1080/10447318.2018.1455307), §1.3, Scoring the SUS |
| Een percentage bij vijf testers is netter | "80% slaagt" | Slide 8: "x van 5 testers" | Eén tester is al 20% | [Castro Sotos e.a. (2007)](https://doi.org/10.1016/j.edurev.2007.04.001), §3.1.1, pp. 101–102 (wet van de kleine aantallen) |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Deel het werkblad pas uit bij slide 15: het kader bij opdracht 2 geeft de meetregels. Opdracht 1 heeft de klas dan al op het wisbordje gedaan (slide 14).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Vwo: een computer met Python voor opdracht 5 (thuis).
- Bronnen (geraadpleegd 8 december 2026):
  - ISO 9241-11:2018, *Ergonomics of human-system interaction, Part 11: Usability: Definitions and concepts*, https://www.iso.org/standard/63500.html: effectiviteit (taak gelukt, fouten), efficiëntie (tijd) en tevredenheid.
  - John Brooke (1996), "SUS: A 'Quick and Dirty' Usability Scale", in *Usability Evaluation in Industry*, Taylor & Francis, 189–194. De stellingen op slide 10 en het werkblad zijn een eigen verkorte Nederlandse versie, geen erkende vertaling.
  - Een score rond 68 is gemiddeld en geen percentage: Jeff Sauro (2013), MeasuringU, https://measuringu.com/?p=170 (geraadpleegd 26 december 2026).
