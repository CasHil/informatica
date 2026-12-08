# Lesplan L1.1: Afspraken om te kunnen praten: protocollen

| | |
| --- | --- |
| **Code** | L1.1 |
| **Domein** | L Netwerken (keuzethema), subdomein L1 Netwerkcommunicatie |
| **Eindtermen** | L1 (beschrijven en analyseren hoe netwerkcomponenten communiceren) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | geen (eerste les van keuzethema L; de kern eindigt met E2.3) |
| **Volgende les** | L1.2 Lagen: van kabel tot app |
| **Voorkennis** | HTTP als afspraak tussen browser en server, verzoek, antwoord en statuscode (E1.8); een pakketje met Aan, Van en stuknummer, en een router (E1.6, E1.7); een bericht splitsen met `split` (D1.15, alleen opdracht 5) |

**Aansluiting op de kern.** E1.6 tot en met E1.8 gebruikten het woord "afspraak" steeds, en E1.6 liet het woord protocol bewust weg. Dit is de eerste les van keuzethema L en voert de kernwoorden van het thema in: **formaat**, **volgorde**, **protocol** en **standaard**. Latere lessen van het thema bouwen daarop. Ik ga dieper dan E1.8: daar las je een HTTP-bericht, hier zie je waarom zo'n bericht een vaste vorm en volgorde heeft en leer je een protocol zelf lezen, controleren en ontwerpen.

**Aanname over de buren.** L1.2 (Lagen: van kabel tot app) laat zien dat een web-bericht meer dan één protocol gebruikt; ik zeg alleen op de laatste slide dat één protocol niet genoeg is. L1.3 (Betrouwbaar over een onbetrouwbaar net) doet verlies, bevestigingen en opnieuw sturen; die komen vandaag niet voor, behalve de tekst dat de server altijd antwoordt. Ik beloof geen onderdelen in die lessen. Voor L2 en L4 komt "protocol" later terug (DNS, TLS); dat noem ik niet.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. **uitleggen** wat een protocol is: een afspraak over het formaat (hoe een bericht eruitziet) en de volgorde (wie wanneer wat zegt) (begrijpen). Je laat het zien door formaat en volgorde te noemen en elk met een voorbeeld te geven;
2. een bericht en een gesprek **controleren** tegen de regels van een protocol (toepassen). Je laat het zien door de geschonden regel aan te wijzen;
3. **uitleggen** waarom een openbare standaard nodig is om apparaten van verschillende makers met elkaar te laten praten (begrijpen). Je laat het zien door in één zin te zeggen waarom elke browser met elke webserver kan praten.

Waarom dit ertoe doet: elke app die iets over internet doet, praat volgens zo'n afspraak. Wie de afspraak kan lezen, ziet waarom iets misgaat en weet wat een nieuw apparaat nodig heeft om mee te doen.

De doelen komen op slide 8, na het briefjesspel. Dat is een bewuste keuze: de leerlingen ontdekken eerst zelf dat een bericht zonder afspraak niet te lezen is, daarna geef ik het een naam en zeg ik wat ze ermee gaan kunnen. De slide toont per doel het werkwoord en het criterium. Elk doel is op hetzelfde niveau gecontroleerd: doel 1 bij controle 1 en in vraag 1 van het exit-ticket, doel 2 bij controle 2 en 3 en in vraag 2, doel 3 bij controle 4 en in vraag 3.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2, 3 | Ophaalvraag over HTTP als afspraak, mondelinge vraag over tekst, overzicht van de unit | Schrijft een letter, steekt het bordje op, antwoordt mondeling |
| 0:04 | Ontdekken, ronde 1 | 4, 5 | Laat een reservering op een briefje zetten, buurman leest | Schrijft kort op, leest het briefje van de buurman |
| 0:09 | Ontdekken, ronde 2 | 6 | Leidt de afspraak van de klas, nieuw briefje | Kiest mee, schrijft volgens de afspraak, leest |
| 0:13 | De naam: formaat | 7 | Noemt het woord | Schrijft het woord op |
| 0:14 | Leerdoelen | 8 | Benoemt de drie doelen en het waarom | Luistert |
| 0:15 | Uitleg stap 2: volgorde en protocol | 9, 10, 11 | Laat het gesprek lopen, controle 1 | Voorspelt wie praat, beantwoordt controle 1 |
| 0:20 | Uitleg stap 3 en voordoen | 12, 13 | De regels, denkt hardop bij een bericht | Kijkt, zegt mee |
| 0:25 | Begeleide inoefening | 14, 15 | Wij doen (controle 2), jij doet (controle 3) | Schrijft geldig of fout, zoekt de verkeerde plek |
| 0:30 | Uitleg stap 4: echte protocollen en standaard | 16, 17, 18 | Het mailgesprek, het woord standaard, controle 4 | Kijkt, beantwoordt controle 4 |
| 0:34 | Zelfstandig werken | 19 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 20, 21 | Exit-ticket, vooruitblik | Vult briefje in |

Totale tijd: 4 (voorkennis) + 5 (ronde 1) + 4 (ronde 2) + 1 (naam) + 1 (doelen) + 5 (stap 2 en controle 1) + 5 (stap 3 en voordoen) + 5 (begeleid) + 4 (stap 4 en controle 4) + 12 (zelfstandig) + 4 (afsluiting) = 50 minuten.

Het langste stuk uitleg achter elkaar is stap 3 met het voordoen op slide 12 en 13: 5 minuten. Daarna doet de klas controle 2.

**Loopt de les uit?** Eerst vervalt slide 16, het mailgesprek: ik noem in één zin dat echte protocollen er zo uitzien en zet opdracht 6 (vwo) als huiswerk. Daarna kort ik het zelfstandig werken in tot 9 minuten: havo doet dan alleen opdracht 1 en 2, vwo alleen 1c, 3 en een deel van 4; de rest is huiswerk. Ronde 2 verkort ik door de afspraak van de klas zelf voor te stellen. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Eén ophaalvraag uit E1.8: waarom begrijpt de server `GET /over.html HTTP/1.1`? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: C (allebei volgen ze dezelfde afspraak over zo'n bericht).
- Wie A kiest (de server raadt), denkt dat een computer kan raden. Vandaag blijkt dat dat niet kan.
- Wie B kiest (zelfde merk), denkt dat het merk ertoe doet. Dat ontkrachten we bij controle 4.
- Wie D kiest (de router vertaalt), geeft de router een taak die hij niet heeft. Herhaal in één zin uit E1.7: een router geeft pakketjes door aan de volgende.
- Bij minder dan 80% goed neem ik één minuut: HTTP is een afspraak, de browser stuurt zo'n regel, de server antwoordt met een statuscode (E1.8).
- Tweede vraag, mondeling, uit C4.4: "Een telefoon stuurt de letter A als het getal 65. Waarom leest een andere computer dat weer als A?" Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Goed: allebei gebruiken ze dezelfde tabel (ASCII of Unicode). Een leerling die zegt "dat raadt hij", zie ik straks terug bij controle 4.
- Slide 3, een halve minuut binnen de vier minuten. De eerste les van de unit krijgt een overzicht: nu wat een protocol is (L1.1), daarna lagen (L1.2), dan verlies en drukte (L1.3 en L1.4), tot slot een eigen protocol bouwen (L1.5). Ik ga er niet op in; het eerste punt is vandaag.
- Na de klik: "Een afspraak. Maar wat spreek je dan precies af? Dat gaan jullie zelf uitzoeken, met een briefje."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 1 | 4 tot 7 | Zonder afspraak over de vorm is een bericht niet te lezen: het formaat (zelf ontdekt, daarna de naam) | Nog geen volgorde, geen woord protocol |
| 2 | 9 tot 11 | Ook wie wanneer praat is afgesproken: de volgorde. Formaat plus volgorde heet een protocol | Verlies, dubbele berichten, bevestigingen (L1.3) |
| 3 | 12, 13 | Je kunt een protocol lezen als regels en een bericht ertegen controleren | Een programma dat dit doet (opdracht 5) |
| 4 | 16, 17 | Echte protocollen zijn hetzelfde soort afspraak; een openbare standaard laat apparaten van verschillende makers praten | De onderdelen van SMTP of HTTP, versleuteling (L4) |

**Ontdekken (slide 4 tot en met 7, 13 minuten).** Het briefjesspel met alleen het werkblad. Bovenaan het werkblad staat "Ontdekken": een vak "Briefje" en een leeg formulier (naam, datum, tijd, aantal personen), twee keer, voor ronde 1 en ronde 2.

1. **Ronde 1 (slide 4, 3 minuten).** De kaart op het scherm: Noor, 3 april, 19:30 uur, 4 personen. Opdracht: schrijf dit zo kort mogelijk op één regel, alleen met cijfers en de naam (dus geen "april" of "uur"). Eén minuut. Het werkblad schuift naar de buurman, die het formulier invult uit het briefje, zonder te vragen wat er bedoeld is. Eén minuut. Ik zeg niets over formaat.
2. **Nabespreking ronde 1 (slide 5, 2 minuten).** "Hoeveel buren vulden het goed in?" Handen omhoog. Op het bord twee of drie echte briefjes uit de klas met wat de buurman las. Dan de slide met `3-4  4  Noor  19.30` en de drie vragen, één per klik. Verwachte uitkomst: bijna niemand heeft alles goed, omdat het briefje afhangt van wat in het hoofd van de schrijver zat.
3. **Ronde 2 (slide 6, 4 minuten).** De klas spreekt in 2 minuten één vorm af. Ik schrijf het op het bord met een voorbeeld, bijvoorbeeld `naam;dag-maand;tijd;personen`, dus `Noor;3-4;19:30;4`. Ik laat de klas elke keuze zelf maken (teken tussen de velden, dag of maand eerst) en zeg niet welke vorm de beste is: elke vorm werkt, als iedereen dezelfde kiest. Dan het nieuwe briefje (Yara, 5 juni, 12:15 uur, 2 personen), geschreven volgens de afspraak, een minuut schrijven, een minuut lezen.
4. **De naam (slide 7, 1 minuut).** "Wat is er veranderd? De buurman is niet slimmer geworden. Jullie hebben de vorm van het bericht afgesproken. Die afspraak heet het formaat."

**Verbinding:** op slide 18 koppel ik de standaard terug aan ronde 2: toen de klas één vorm afsprak, kon de buur het briefje lezen. Een standaard is dezelfde afspraak, maar dan voor alle browsers en servers ter wereld (van de klas naar de leefwereld).

Ik zeg tot slide 7 niets over protocollen of volgorde. Vragen die helpen: "Wat wist jij dat je buurman niet wist?", "Welke keuze moest iedereen hetzelfde doen?"

## Voordoen (hardop denken)

**Slide 13, 3 minuten.** Het protocol van slide 12 staat nog in beeld (of op het bord). De vraag: wat doet een server met `BESTEL drie spek`? Eén klik per denkstap. Voor klik 1 vraag ik de klas: "Waar begin je met controleren?"

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Ik lees het bericht woord voor woord. Eerste woord: BESTEL. Hoofdletters, en het staat in de lijst: HOI, BESTEL, DAG. Dat klopt." |
| 2 | "BESTEL hoort bij twee dingen erna: een aantal en een soort. Ik tel: BESTEL, drie, spek. Drie delen. Dat klopt ook." |
| 3 | "Nu het aantal. Het protocol zegt: een cijfer van 1 tot en met 9. 'drie' is een woord, geen cijfer. Hier gaat het mis." |
| 4 | "Ik hoef niet verder te zoeken. Een regel uit de afspraak schenden is genoeg: de server antwoordt FOUT aantal." |

Ik zeg erbij: "Ik controleer van links naar rechts en stop bij de eerste fout." Dat is de werkwijze die de leerlingen bij controle 2 en 3 en in de opdrachten gebruiken.

**Slide 9, hardop bij het gesprek (3 minuten).** Voor elke klik: "Wie is aan de beurt? Wat zegt hij?" De klas voorspelt, ik klik. Na klik 2: "Wat zou de server doen als de klant meteen BESTEL stuurt, zonder HOI?" Dat is de opmaat naar controle 1. De klas voorspelt, ik zeg waarop ze let (de gele naam en wat afwijkt van haar voorspelling) en een leerling verklaart waarom de klant niet meteen BESTEL kan sturen.

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 11 | Eerste bericht is BESTEL 2 jam: welk deel is geschonden? | B (de volgorde) | 1 | Nog één voorbeeld: HOI met een cijfer in plaats van een naam. Formaat of volgorde? |
| 2 | 14 | Vier berichten: geldig of fout? | geldig, fout, fout, geldig | 2 | Voordoen nog eens met `bestel 2 kaas`, hardop |
| 3 | 15 | Welk bericht in het gesprek komt op het verkeerde moment? | D (bericht 5) | 2 | Terug naar slide 12, rechterkolom, vinger bij vinger |
| 4 | 18 | Waarom kan elke browser met elke webserver praten? | A (zelfde openbare afspraak) | 3 | "Wat gebeurde er in ronde 2 toen iedereen dezelfde vorm had?" en de brug naar de standaard leggen |

**Begeleide inoefening (slide 14 en 15, 5 minuten).** Ik doe: slide 13. Wij doen: slide 14, vier berichten, bij elk schrijft iedereen "geldig" of "fout" en steekt tegelijk op; daarna klik ik en noem ik de reden. Jij doet: slide 15, een heel gesprek en één fout, op het wisbordje.

Wat de foute antwoorden betekenen:

- Moment 1, A: de leerling kijkt alleen naar de vorm van het bericht, niet naar het moment. Herhaal: het bericht zelf is in orde, het komt alleen te vroeg.
- Moment 1, C: de leerling haalt formaat en volgorde door elkaar. Laat hem de twee woorden in eigen woorden zeggen.
- Moment 1, D: de leerling ziet de fout niet. Terug naar slide 9, klik 3.
- Moment 2, rij 2 "geldig": de leerling telt de delen niet. `BESTEL 3` heeft twee delen, het protocol vraagt er drie.
- Moment 2, rij 3 "geldig": de leerling let niet op hoofdletters. Laat de regel "opdracht in hoofdletters" aanwijzen.
- Moment 2, rij 4 "fout": de leerling denkt dat 9 te veel is. Lees "1 tot en met 9" samen.
- Moment 3, B: de leerling denkt dat DAG te vroeg is. De klant mag weggaan wanneer hij wil. Wat na DAG komt, is het probleem.
- Moment 3, A of C: de leerling kijkt naar de server, die niets fout doet: de server antwoordt alleen.
- Moment 4, B: de leerling denkt dat het merk ertoe doet. Laat zien dat Chrome, Firefox en Safari met dezelfde servers praten.
- Moment 4, C: de router heeft hier geen taak (E1.7). Moment 4, D: raden werkte niet in ronde 1.

## Zelfstandig werken

**Slide 19, 12 minuten.** Begin pas als controle 2 tot en met 4 goed gingen. Gingen ze niet goed, doe dan eerst opdracht 1a samen doen en het zelfstandig werken inkorten tot 9 minuten. De instructie telt mee in de minuten en staat ook op de slide:

- Wat: havo opdracht 1, 2 en 3; vwo opdracht 1c, 3 en 4. Vond je controle 2 of 3 lastig, begin dan met 1a.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: twaalf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat huiswerk heet, doe je thuis.
- Klaar: opdracht 5 (computer).

Het BESTEL-protocol staat bovenaan het werkblad, zodat niemand terug hoeft te bladeren. Het werkblad kan op papier; alleen opdracht 5 vraagt een computer met Python.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 1 | demo (a), vastzetting (b, c) | Een gesprek schrijven: Sam (voorbeeld), Yara en Daan | in de les (a en b) | in de les (alleen c) | 3 |
| 2 | vastzetting | Berichten controleren: geldig of fout, met de regel | in de les | overslaan | 4 |
| 3 | vastzetting | Volgorde in twee gesprekken | in de les | in de les | 4 havo, 3 vwo |
| 4 | synthese | Een eigen protocol ontwerpen: een deurbel | huiswerk | in de les | 8 huiswerk, 5 in de les |
| 5 | verdieping | Python: een server die antwoordt | huiswerk (a en b) | huiswerk (a, b en c) | 15 |
| 6 | verdieping | Een mailgesprek lezen | extra | huiswerk | 5 |

Bij elkaar in de les: havo 3 + 4 + 4 = 11 minuten, vwo 2 + 3 + 5 = 10 minuten; er blijft één of twee minuten om te beginnen en te wisselen. Het opstarten van een computer is in dit schema niet nodig, want alles in de les kan op papier. Huiswerk: havo ongeveer 20 minuten (opdracht 4 en 5a, b), vwo ongeveer 20 minuten (opdracht 5 en 6).

Ik loop eerst langs de leerlingen die bij controle 2 of 3 twijfelden en lees mee bij opdracht 1. Wie bij controle 2 of 3 onder de balk bleef, werkt de eerste minuten met mij aan opdracht 1a en gaat daarna zelfstandig verder. Ik geef opmerkingen over de aanpak, geen cijfer: bij opdracht 1 en 2 vraag ik "Wat is je volgende stap?", bij 3 en 4 "Hoe controleer je dat?".

## Afsluiting (exit-ticket)

**Slide 20, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Wat spreekt een protocol af? (doel 1; antwoord: het formaat, hoe een bericht eruitziet, en de volgorde, wie wanneer wat zegt)
2. Is `BESTEL 12 appel` geldig? Waarom? (doel 2; antwoord: fout, het aantal moet een cijfer van 1 tot en met 9 zijn)
3. Waarom kan jouw telefoon met elke webserver praten? (doel 3; antwoord: allebei volgen ze dezelfde openbare standaard)
4. Wat snap je nog niet?

Na de les noteer ik per vraag het percentage. Vraag 1: goed … %, alleen "een afspraak" zonder formaat en volgorde … %. Vraag 2: goed (fout, aantal) … %, geldig … %. Vraag 3: goed … %, "hetzelfde merk" of "de router" … %. Heeft minder dan 80% vraag 1 goed, dan begin ik L1.2 met een korte opfrisser over formaat en volgorde.

Slide 21 is de vooruitblik: één protocol is niet genoeg, een web-bericht gebruikt er meer dan één.

## Differentiatie havo/vwo

- **Havo:** het protocol lezen en toepassen: een bericht en een gesprek controleren (opdracht 1 tot en met 3). Opdracht 4 (eigen protocol) en 5a, 5b (Python) zijn huiswerk.
- **Vwo:** hetzelfde, maar met meer ontwerp en abstractie: een eigen protocol ontwerpen met formaat én volgorde (opdracht 4), in Python een toestand bijhouden om de volgorde te controleren (opdracht 5c), en een echt protocol lezen (opdracht 6).
- **Sneller klaar (beide):** opdracht 5 of 6.
- **Meer steun nodig:** opdracht 1a is ingevuld; samen de regels van slide 12 met de vinger volgen.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Formaat | formaat | Afspraak over hoe een bericht eruitziet | `BESTEL 2 jam`: opdracht, aantal, soort | Wie wanneer praat |
| Protocol | protocol | Afspraak over formaat en volgorde | BESTEL, HTTP, SMTP | Een programma of een apparaat |
| Standaard | standaard | Een protocol dat iedereen mag lezen en volgen | HTTP (RFC 9110) | Een protocol dat één bedrijf geheimhoudt |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een slimme computer begrijpt een bericht zonder afspraak | Antwoord A bij de ophaalvraag, of "dat raadt hij wel" | Ronde 1 laten spelen voordat ik iets zeg | Ronde 1: de slimme buur kon het briefje niet lezen | Hypothese |
| Een protocol is hetzelfde als een programma of een apparaat | Zegt "HTTP is een programma" | Altijd "afspraak" zeggen bij protocol | Een protocol is een afspraak. Het programma volgt de afspraak | Hypothese |
| Een protocol gaat alleen over de vorm van het bericht | Antwoord A bij controle 1 | Slide 9 voor de naam protocol | Slide 9: ook wie wanneer praat is afgesproken | Hypothese |
| Het gesprek loopt vanzelf in de goede volgorde | Antwoord B of A bij controle 3 | Bij slide 9 eerst laten voorspellen wie praat | Wat gebeurt er met bericht 5? FOUT volgorde | Hypothese |
| Een standaard is van één bedrijf | Antwoord B bij controle 4 | Het woord RFC noemen als openbaar document | Een openbaar document dat iedereen mag lezen en volgen (RFC) | Hypothese |
| Elk protocol begint met de klant | Verbaasd bij slide 16 | Slide 16 bewust na BESTEL tonen | Slide 16: bij SMTP begint de server | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- L1.1` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling (dubbelzijdig: het bovenste deel is "Ontdekken"), en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket. Het briefjesspel (slide 4 tot en met 7) dient doel 1.
- Computers met Python voor opdracht 5 (mag ook als huiswerk). De code gebruikt alleen `split`, `isdigit` en `str`; geen foutmeldingen op de slides, dus geen verschil tussen Python-versies.
- Bronnen: SMTP is beschreven in RFC 5321 (IETF, 2008) en HTTP in RFC 9110 (IETF, 2022) (bron: J. Klensin (2008), Simple Mail Transfer Protocol, RFC 5321; R. Fielding, M. Nottingham & J. Reschke (2022), HTTP Semantics, RFC 9110 (STD 97), https://www.rfc-editor.org/rfc/rfc5321, geraadpleegd 2026-12-08). Het mailgesprek op slide 16 is ingekort en gebruikt verzonnen adressen onder example.nl en example.org. Statuscodes 220 (service klaar), 250 (gelukt) en 503 (verkeerde volgorde van opdrachten) komen uit RFC 5321. Het gebruik van dag-maand tegenover maand-dag in Nederland en de Verenigde Staten is algemeen bekend. Tip: kies zelf een voorbeeld als je klas een andere gewoonte kent.
- Slide 4 tot en met 6 draaien om het werkblad; er is geen beamer-interactie.
