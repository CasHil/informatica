# Lesplan L1.1: Protocollen: afspraken tussen computers

Noor reserveert een tafel, en jij schrijft dat zo kort mogelijk op: alleen haar naam en cijfers. De buur moet eruit halen wat je bedoelt. Is 3-4 nu 3 april of 4 maart? In ronde twee spreekt de klas eerst één vorm af, en dan lukt het. De leerlingen ontdekken zo wat een protocol is, controleren berichten met de regels en snappen waarom zulke afspraken openbaar moeten zijn.

| | |
| --- | --- |
| **Code** | L1.1 |
| **Domein** | L Netwerken (keuzethema), subdomein L1 Netwerkcommunicatie |
| **Eindtermen** | L1 (beschrijven en analyseren hoe netwerkcomponenten communiceren) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | geen (eerste les van keuzethema L; de kern eindigt met E2.3) |
| **Volgende les** | L1.2 Netwerklagen: van kabel tot app |
| **Voorkennis** | HTTP als afspraak tussen browser en server, verzoek, antwoord en statuscode (E1.8); een pakketje met Aan, Van en stuknummer, en een router (E1.6, E1.7); een bericht splitsen met `split` (D1.15, alleen opdracht 5) |

**Aansluiting.** E1.6 tot en met E1.8 spraken steeds van een "afspraak"; het woord protocol viel daar nog niet. Deze eerste les van keuzethema L voert de kernwoorden van het thema in: **formaat**, **volgorde**, **protocol** en **standaard**. E1.8 liet een HTTP-bericht lezen; deze les laat zien waarom zo'n bericht een vaste vorm en volgorde heeft. L1.2 laat zien dat een web-bericht meer dan één protocol gebruikt; noem dat alleen op de laatste slide. Verlies en opnieuw sturen komen pas in L1.3.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. **uitleggen** wat een protocol is: een afspraak over het formaat (hoe een bericht eruitziet) en de volgorde (wie wanneer wat zegt) (begrijpen). Je laat het zien door formaat en volgorde elk met een voorbeeld te noemen.
2. een bericht en een gesprek **controleren** tegen de regels van een protocol (toepassen). Je laat het zien door de geschonden regel aan te wijzen.
3. **uitleggen** waarom een openbare standaard nodig is om apparaten van verschillende makers met elkaar te laten praten (begrijpen). Je laat het zien door in één zin te zeggen waarom elke browser met elke webserver kan praten.

Waarom dit ertoe doet: elke app die iets over internet doet, praat volgens zo'n afspraak. Wie de afspraak kan lezen, ziet waarom iets misgaat. De doelen komen pas op slide 8: de klas ontdekt eerst met briefjes dat een bericht zonder afspraak niet te lezen is.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 en 3 | Wisbordvraag over HTTP, overzicht van de unit | Schrijft een letter op |
| 0:04 | Ontdekken, ronde 1 | 4 en 5 | Laat een reservering op een briefje zetten | Schrijft kort op, leest het briefje van de buur |
| 0:09 | Ontdekken, ronde 2 | 6 | Leidt de afspraak van de klas | Kiest mee, schrijft volgens de afspraak |
| 0:13 | De naam: formaat | 7 | Noemt het woord, stelt een wisbordvraag | Schrijft het woord op, antwoordt ja of nee |
| 0:14 | Leerdoelen | 8 | Noemt de drie doelen | Luistert |
| 0:15 | Uitleg: volgorde en protocol | 9 tot 11 | Laat het gesprek lopen, wisbordvraag | Voorspelt wie praat |
| 0:20 | Uitleg en voordoen: controleren | 12 en 13 | Zet de regels neer, denkt hardop bij een bericht | Zegt mee |
| 0:25 | Begeleide inoefening | 14 en 15 | Twee wisbordvragen | Schrijft geldig of fout, zoekt de verkeerde plek |
| 0:30 | Uitleg: standaard | 16 tot 18 | Het mailgesprek, het woord standaard, wisbordvraag | Kijkt, schrijft een letter op |
| 0:34 | Zelfstandig werken | 19 | Loopt rond, begint bij wie twijfelde | Werkblad, eigen route |
| 0:46 | Afsluiting | 20 en 21 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 12 en 13: 5 minuten. Daarna doet de klas controle 2.

> **Loopt de les uit?** Noem slide 16 (het mailgesprek) in één zin en geef opdracht 6 mee als huiswerk. Stel in ronde 2 zelf de vorm voor. Kort het zelfstandig werken in tot 9 minuten: havo doet opdracht 1 en 2, vwo opdracht 1c tot en met 1e, 3 en een deel van 4. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slides 2 en 3, 4 minuten.** Waarom begrijpt de server `GET /over.html HTTP/1.1` (E1.8)? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: C. Allebei volgen ze dezelfde afspraak over zo'n bericht.
- A (de server raadt): denkt dat een computer kan raden. Vandaag blijkt dat dat niet kan.
- B (zelfde merk): denkt dat het merk ertoe doet. Dat komt terug bij controle 4.
- D (de router vertaalt): geeft de router een taak die hij niet heeft. Een router geeft pakketjes door (E1.7).

Heeft minder dan 80% het goed, herhaal dan in één minuut: de browser stuurt zo'n regel, de server antwoordt met een statuscode. Vraag daarna mondeling: "Wat staat er in de eerste regel van een HTTP-antwoord?" (De statuscode, zoals 200 OK.)

Toon slide 3 een halve minuut: de unit gaat van protocollen (L1.1) via lagen (L1.2), verlies en drukte (L1.3 en L1.4) naar een eigen protocol (L1.5). Zeg na de klik: "Een afspraak. Maar wat spreek je dan precies af? Dat zoeken jullie zelf uit, met een briefje."

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 1 | 4 tot 7 | Zonder afspraak over de vorm is een bericht niet te lezen: het formaat | Volgorde, het woord protocol |
| 2 | 9 tot 11 | Ook wie wanneer praat is afgesproken: de volgorde. Formaat plus volgorde heet een protocol | Verlies en bevestigingen (L1.3) |
| 3 | 12 en 13 | Je kunt een bericht controleren tegen de regels van een protocol | Een programma dat dat doet (opdracht 5) |
| 4 | 16 en 17 | Echte protocollen zijn hetzelfde soort afspraak; een openbare standaard laat apparaten van verschillende makers praten | De onderdelen van SMTP, versleuteling (L4) |

**Slides 4 tot 7, 13 minuten.** Zeg tot slide 7 niets over formaat, volgorde of protocol.

1. Slide 4, 3 minuten: de kaart toont Noor, 3 april, 19:30 uur, 4 personen. Iedereen schrijft dit in één minuut zo kort mogelijk op, alleen met cijfers en de naam. Dan schuift het werkblad naar de buur, die in één minuut het formulier invult zonder iets te vragen.
2. Slide 5, 2 minuten: "Hoeveel buren vulden het goed in?" Schrijf twee of drie echte briefjes op het bord, met wat de buur las. Klik dan de drie vragen bij `3-4  4  Noor  19.30`. Bijna niemand heeft alles goed: de betekenis zat in het hoofd van de schrijver.
3. Slide 6, 4 minuten: de klas spreekt in twee minuten één vorm af. Schrijf die op het bord met een voorbeeld, zoals `naam;dag-maand;tijd;personen`, dus `Noor;3-4;19:30;4`. Laat de klas elke keuze maken; elke vorm werkt als iedereen dezelfde kiest. Daarna het briefje voor Yara: een minuut schrijven, een minuut lezen.
4. Slide 7, 1 minuut: "De buur is niet slimmer geworden. Jullie hebben de vorm van het bericht afgesproken. Die afspraak heet het formaat." Vraag dan op het wisbordje: "Is 'eerst de naam, dan de datum' een afspraak over het formaat, ja of nee?" Goed: ja (controle 1a).

Helpt het, vraag dan: "Wat wist jij dat je buur niet wist?" of "Welke keuze moest iedereen hetzelfde maken?"

**Slide 9, 3 minuten.** Het BESTEL-gesprek, één bericht per klik. Vraag vóór elke klik: "Wie is aan de beurt? Wat zegt hij?" Vraag na klik 2: "Wat doet de server als de klant meteen `BESTEL` stuurt, zonder `HOI`?" Een leerling legt uit waarom dat niet kan. Slide 10 geeft de naam: formaat plus volgorde heet een protocol.

**Slides 16 en 17, 3 minuten.** Slide 16: het begin van een mailgesprek met SMTP, ingekort. Vraag: "Wie begint hier?" (De server.) Slide 17: "Een protocol dat iedereen mag lezen, heet een standaard. SMTP staat in RFC 5321, een openbaar document."

**Verbinding:** koppel op slide 18 de standaard aan ronde 2. Toen de klas één vorm afsprak, kon de buur het briefje lezen; een standaard is dezelfde afspraak voor alle browsers en servers ter wereld.

## Voordoen (hardop denken)

**Slides 12 en 13, 5 minuten.** Slide 12 zet de regels van BESTEL neer: links het formaat, rechts de volgorde. Slide 13: wat doet de server met `BESTEL drie spek`? Vraag vóór klik 1: "Waar begin je met controleren?"

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Ik lees het bericht woord voor woord. Eerste woord: `BESTEL`. Hoofdletters, en het staat in de lijst. Dat klopt." |
| 2 | "Na `BESTEL` komen een aantal en een soort. Ik tel: `BESTEL`, drie, spek. Drie delen, dat klopt ook." |
| 3 | "Nu het aantal. De afspraak zegt: een cijfer van 1 tot en met 9. 'drie' is een woord, geen cijfer. Hier gaat het mis." |
| 4 | "Ik hoef niet verder te zoeken. Eén geschonden regel is genoeg: de server antwoordt `FOUT aantal`." |

Zeg erbij: "Ik controleer van links naar rechts en stop bij de eerste fout." Zo werkt de klas bij controle 2 en 3 en in de opdrachten.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1a | 7 | Is "eerst de naam, dan de datum" een afspraak over het formaat? (ja of nee) | Ja | 1 | Terug naar ronde 2: de klas koos de vorm van het bericht, niet de gegevens zelf |
| 1 | 11 | Het eerste bericht is `BESTEL 2 jam`: welk deel is geschonden? | B (de volgorde) | 1 | Nog een voorbeeld: `HOI` met een cijfer in plaats van een naam. Formaat of volgorde? |
| 1b | 11 | Is het protocol BESTEL een programma? (ja of nee) | Nee | 1 | Zeg: een protocol is de afspraak; een programma volgt die afspraak |
| 2 | 14 | Vier berichten: geldig of fout? | geldig, fout, fout, geldig | 2 | Doe slide 13 opnieuw voor met `bestel 2 kaas` |
| 3 | 15 | Welk bericht komt op het verkeerde moment? | D (bericht 5) | 2 | Slide 12, rechterkolom: volg de regels met je vinger |
| 4 | 18 | Waarom kan elke browser met elke webserver praten? | A (dezelfde openbare afspraak) | 3 | Vraag: "Wat gebeurde er in ronde 2 toen iedereen dezelfde vorm had?" |
| 4b | 18 | Een bedrijf houdt zijn protocol geheim. Is dat een standaard? (ja of nee) | Nee | 3 | Zeg: een standaard mag iedereen lezen en volgen, zoals een RFC |

Wat een fout antwoord betekent:

- Moment 1a, nee: denkt dat formaat over de gegevens zelf gaat, niet over de vorm.
- Moment 1b, ja: ziet een protocol als een programma of apparaat.
- Moment 1, A: kijkt alleen naar de vorm, niet naar het moment. Het bericht is in orde, het komt alleen te vroeg. C: haalt formaat en volgorde door elkaar. D: ziet de fout niet; ga terug naar slide 9, klik 3.
- Moment 2, rij 2 "geldig": telt de delen niet; `BESTEL 3` heeft er twee. Rij 3 "geldig": let niet op hoofdletters. Rij 4 "fout": denkt dat 9 te veel is; lees "1 tot en met 9" samen.
- Moment 3, B: denkt dat `DAG` te vroeg is, maar de klant mag weggaan wanneer hij wil. A of C: wijst de server aan, die alleen antwoordt.
- Moment 4b, ja: denkt dat elk protocol een standaard is, ook als niemand het mag lezen.
- Moment 4, B: denkt dat het merk ertoe doet; Chrome, Firefox en Safari praten met dezelfde servers. C: de router vertaalt niets (E1.7). D: raden werkte niet in ronde 1.

**Slides 14 en 15, 5 minuten.** Slide 13 was het voordoen. Op slide 14 schrijft iedereen bij elk bericht "geldig" of "fout"; klik daarna en noem de reden. Op slide 15 zoekt iedereen alleen de fout in een heel gesprek.

## Zelfstandig werken

**Slide 19, 12 minuten.** Begin pas als controle 2 tot en met 4 goed gingen. Anders maak je eerst opdracht 1b samen en kort je in tot 9 minuten. Alles in de les kan op papier; alleen opdracht 5 vraagt een computer met Python.

De route staat op de slide: havo maakt opdracht 1, 2 en 3, vwo opdracht 1c tot en met 1e, 3 en 4. De eerste twee minuten werkt iedereen alleen. Wie klaar is, begint aan opdracht 5. Het protocol BESTEL staat op het werkblad.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | vastzetting | Een gesprek schrijven: Sam (voorbeeld), Yara, Daan | in de les (3 min) | alleen c tot en met e (2 min) |
| 2 | vastzetting | Berichten controleren | in de les (4 min) | overslaan |
| 3 | vastzetting | Fouten in de volgorde | in de les (4 min) | in de les (3 min) |
| 4 | synthese | Een protocol ontwerpen voor een deurbel | huiswerk (8 min) | in de les (5 min) |
| 5 | verdieping | Python: een server die antwoordt | huiswerk, a tot en met d | huiswerk, a tot en met e |
| 6 | verdieping | Een mailgesprek lezen | extra | huiswerk (5 min) |

Huiswerk: havo ongeveer 20 minuten (opdracht 4 en 5a tot en met 5d), vwo ongeveer 20 minuten (opdracht 5 en 6). Opdracht 5 gebruikt alleen `split`, `isdigit` en `str`.

Wie bij controle 2 of 3 onder de 80% zat, maakt de eerste minuten met jou opdracht 1b. Vraag tijdens het rondlopen: "Wat is je volgende stap?" (opdracht 1 en 2) of "Hoe controleer je dat?" (opdracht 3 en 4).

## Afsluiting (exit-ticket)

**Slide 20, 4 minuten.** Vier vragen op een briefje met naam, inleveren bij de deur:

1. Wat spreekt een protocol af? (doel 1: het formaat en de volgorde)
2. Is `BESTEL 12 appel` geldig? Waarom? (doel 2: fout, het aantal moet een cijfer van 1 tot en met 9 zijn)
3. Waarom kan jouw telefoon met elke webserver praten? (doel 3: allebei volgen ze dezelfde openbare standaard)
4. Wat snap je nog niet helemaal?

Na de les: vraag 1 goed … %, alleen "een afspraak" … %. Vraag 2 goed … %, "geldig" … %. Vraag 3 goed … %, "hetzelfde merk" of "de router" … %. Heeft minder dan 80% vraag 1 goed, begin L1.2 dan met een korte herhaling van formaat en volgorde.

**Slide 21, 1 minuut.** Vooruitblik: één protocol is niet genoeg, een web-bericht gebruikt er meer dan één.

## Differentiatie havo/vwo

- **Havo:** een bericht en een gesprek controleren tegen een protocol (opdracht 1 tot en met 3). Een eigen protocol ontwerpen (4) en Python (5a tot en met 5d) zijn huiswerk.
- **Vwo:** meer ontwerp en abstractie: een eigen protocol met formaat én volgorde (opdracht 4), in Python bijhouden wat al gebeurd is om de volgorde te controleren (5e) en een echt protocol lezen (6).
- **Sneller klaar:** opdracht 5 of 6.
- **Meer steun nodig:** opdracht 1a is een uitgewerkt voorbeeld. Volg samen de regels van slide 12 met de vinger.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Formaat | formaat | Afspraak over hoe een bericht eruitziet | `BESTEL 2 jam`: opdracht, aantal, soort | Wie wanneer praat |
| Protocol | protocol | Afspraak over formaat en volgorde | BESTEL, HTTP, SMTP | Een programma of een apparaat |
| Standaard | standaard | Een protocol dat iedereen mag lezen en volgen | HTTP (RFC 9110) | Een protocol dat één bedrijf geheimhoudt |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een protocol is een programma of een apparaat (HTTP of FTP is het programma zelf) | "HTTP is een programma" | Zeg bij protocol altijd "afspraak" | Een protocol is een afspraak; het programma volgt de afspraak | [San Martín e.a. (2025)](https://arxiv.org/abs/2508.16770), tabel 4, rij Application Layer |
| De computer raadt wat je bedoelt, ook zonder afspraak (een slimme computer begrijpt een bericht) | Antwoord A op slide 2, of "dat raadt hij wel" | Laat ronde 1 spelen voordat je iets zegt | Ronde 1: de slimme buur kon het briefje niet lezen | [Sorva (2012)](https://aaltodoc.aalto.fi/server/api/core/bitstreams/6f1c730e-019e-42ed-9833-aae9b7c541ac/content), bijlage A, nr. 2 (Pea, 1986) en nr. 7 (du Boulay, 1986) |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md) (één per leerling; bovenaan het briefjesspel).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Een computer met Python voor opdracht 5 (thuis).
- Bronnen: SMTP staat in RFC 5321 en HTTP in RFC 9110 (J. Klensin (2008), Simple Mail Transfer Protocol, RFC 5321; R. Fielding, M. Nottingham & J. Reschke (2022), HTTP Semantics, RFC 9110, https://www.rfc-editor.org/rfc/rfc5321, geraadpleegd 2026-12-08). De codes 220 (klaar), 250 (gelukt) en 503 (verkeerde volgorde) komen uit RFC 5321. Het mailgesprek op slide 16 is ingekort en gebruikt voorbeeldadressen onder example.nl en example.org.
- Kent je klas een andere gewoonte voor datums dan dag-maand, kies dan zelf een voorbeeld voor het briefje.
