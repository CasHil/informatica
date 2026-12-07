# Lesplan N2.4: Organisatie: beleid, back-ups en oefenen

| | |
| --- | --- |
| **Code** | N2.4 |
| **Domein** | N Security (keuzethema), subdomein N2 Maatregelen |
| **Eindtermen** | N2 (keuzes voor technische en organisatorische maatregelen verantwoorden: hier de organisatorische kant: back-upopzet, beleid met minste rechten en een geoefend draaiboek) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | N2.3 Bewijzen wie je bent |
| **Volgende les** | N2.5 Eindopdracht: analyse en advies voor een echte toepassing |
| **Voorkennis** | een back-up als maatregel die herstelt, niet voorkomt, en als antwoord op water of een virus (E2.3); risico als kans maal gevolg met schalen van 1 tot 3 en de vier manieren om met een risico om te gaan (N1.5); activum, bedreiging en kwetsbaarheid (N1.1); mensen als kwetsbaarheid (N1.4); rest bij deling `%` (D1.4), `for` (D1.8) en een functie met `return` (D1.11), alleen opdracht 5 |

**Overdracht uit N1 en N2.3.** Deze les gebruikt de woorden van N1.1 tot en met N1.5 als bekend. Uit N1.1: het activum (hier de foto's, de bestellingen, de mappen), de bedreiging (elke ramp op slide 4 en het gehackte account) en de kwetsbaarheid. Uit N1.4: een mens is een kwetsbaarheid, en bij een grote groep komt een misser zeker voor; dat is de reden voor minste rechten. Uit N1.5: een risico is kans maal gevolg, met cijfers van 1 tot 3, en je hebt vier keuzes bij een risico (verkleinen, vermijden, overdragen, accepteren). Ik laat daar niets van opnieuw uitleggen, maar leg het wel aan elke maatregel: een back-up, minste rechten en een draaiboek maken het gevolg kleiner (keuze "verkleinen"), de kans blijft gelijk. Slide 11 klik 3 zegt dat letterlijk, en bij controle 4 vraag ik: "Welke van de vier keuzes uit N1.5 is dit?" Opdracht 3c (vwo) gebruikt de verwachte schade (kans maal schade) uit N1.5 opdracht 5, opdracht 6 de risicoscores van N1.5. N2.1 tot en met N2.3 (versleuteling, sleutelpaar, handtekening) zijn de technische maatregelen die deze les aanvult met organisatorische. N2.3 eindigde met de vraag "Wie draait de maatregelen?" (slide 18 van N2.3): deze les is het antwoord.

**Wat E2.3 al deed, en wat hier nieuw is.** E2.3 noemde de back-up bij naam als maatregel in de fysieke laag. Hier komt bij: welke opzet een ramp echt overleeft (3-2-1 en een kopie die niet meeverandert), dat synchroniseren geen back-up is, hoeveel werk en tijd je kwijt bent (dataverlies en hersteltijd), en wat een organisatie vooraf regelt: beleid met minste rechten en een geoefend draaiboek. Een tweede stap en hash met zout komen niet terug.

**Wat bewust weg is.** Back-upsoftware en prijzen, het AVG-meldplicht in detail (alleen als opmerking), certificeringen en normen (ISO 27001, NEN), verzekeringen, forensisch onderzoek. De vakwoorden RPO en RTO worden alleen genoemd.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een back-upopzet beoordelen op welke rampen hij overleeft, hem verbeteren met de 3-2-1-regel en een kopie die niet meeverandert, en uitleggen waarom synchroniseren geen back-up is;
2. het dataverlies bij een back-upschema uitrekenen en met de hersteltijd de schade van een storing berekenen (vwo: daarmee een schema kiezen met een reden: wat mag je kwijt, hoe lang mag het stil, wat kost het);
3. bij een risico een organisatorische maatregel kiezen (beleid met wie, wat en wanneer, minste rechten, een geoefend draaiboek) en zeggen wat hij doet wat techniek niet doet.

Waarom dit ertoe doet: de meeste schade ontstaat niet doordat een versleuteling is gekraakt, maar doordat een back-up niet werkt, een account te veel mocht of niemand wist wat te doen. In de eindopdracht (N2.5) adviseer je beide soorten maatregelen.

De doelen komen op slide 6, na de ontdekking. Dat is bewust: de klas vindt eerst zelf wat een goede opzet heeft.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over de back-up (controle 1) | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4, 5 | Vier opzetten, vijf rampen, de zin | Voorspelt per ramp, zegt het patroon |
| 0:11 | Leerdoelen | 6 | Noemt de doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1 | 7, 8 | De 3-2-1-regel, controle 2 | Koppelt regel aan ramp, steekt op |
| 0:15 | Uitleg stap 2 | 9, 10 | Dataverlies en hersteltijd, controle 3 | Voorspelt, rekent, steekt op |
| 0:21 | Uitleg stap 3 | 11, 12 | Minste rechten en beleid, controle 4 | Voorspelt, steekt op |
| 0:27 | Voordoen | 13 | Kiest een schema hardop met vier vragen | Zegt de vragen mee |
| 0:30 | Begeleide inoefening | 14, 15 | Draaiboek ordenen, controle 5 | Werkblad opdracht 1 |
| 0:35 | Zelfstandig werken | 16 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:45 | Afsluiting | 17, 18 | Exit-ticket, vooruitblik | Vult briefje in |

Tijdsom: 3 (voorkennis) + 8 (ontdekken) + 1 (doelen) + 3 (stap 1) + 6 (stap 2) + 6 (stap 3) + 3 (voordoen) + 5 (begeleid) + 10 (zelfstandig) + 4 (afsluiting) + 1 (vooruitblik en inleveren) = 50 minuten (de minuten staan in de sprekersnotities per slide).

**Loopt de les uit:** eerst vervalt slide 12 (controle 4 over minste rechten): de vraag staat in het exit-ticket en op het werkblad. Daarna vervalt "wij doen" van slide 14 (ik zeg het draaiboek voor) en kort ik het zelfstandig werken in tot opdracht 2 en 3a. Het ontdekken, controle 3 en het exit-ticket gaan nooit weg.

## Voorkennis activeren

**Slide 2, 3 minuten (controle 1).** Eén ophaalvraag uit E2.3: een back-up, wat doet hij? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (hij herstelt na de schade).
- Wie A kiest, denkt dat een back-up de fout wegneemt. Wie C kiest, verwart hem met een firewall. Wie D kiest, verwart hem met versleuteling (N2.2).
- Bij minder dan 80% goed zet ik de drie woorden voorkomen, buiten houden en herstellen op het bord, elk met een voorbeeld uit E2.3.
- Overgang: "Een back-up herstelt. Maar herstelt hij ook echt?"

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen doet de leerling iets.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Een opzet overleeft meer rampen met meer kopieën, een andere plek en een kopie die niet meeverandert (zelf ontdekt) | Nog geen namen |
| 1 | 7 | De 3-2-1-regel, plus één die niet meeverandert; synchroniseren is geen back-up | Back-upsoftware, prijzen |
| 2 | 9 | Dataverlies (sinds de laatste back-up) en hersteltijd (hoe lang stil); een herstelproef | RPO en RTO als vakwoorden (alleen genoemd) |
| 3 | 11 | Minste rechten verkleint het gevolg; beleid legt het vast met wie, wat en wanneer | Normen en certificering |

**Ontdekken (slide 3 tot en met 5, 8 minuten).**

1. Slide 3, 2 minuten: Studio Lente is een verzonnen fotostudio van één fotograaf. Ik leg uit dat er straks vier opzetten en vijf rampen komen en dat de klas bij elke ramp de nummers van de opzetten opschrijft die de foto's behouden. Geen aanval wordt uitgevoerd: het zijn verzonnen rampen op papier. Ik zeg erbij: "De foto's zijn het activum. Elke ramp is een bedreiging (N1.1)."
2. Slide 4, 5 minuten: `BackupRamp`. Klik 0: de vier opzetten lezen (alleen laptop; vrijdagkopie in de tas, schijf aangesloten; cloudmap die alles bijwerkt; schijf thuis plus schijf bij familie). Klik 1 tot en met 5: per ramp eerst bordjes, dan het antwoord. Eindstand: 0, 2, 3 en 5 van 5.
3. Slide 5, 1 minuut: "Kopieën, andere plek, en één die niet meeverandert." Een leerling zegt het in eigen woorden.

Vragen die helpen: "Wat heeft opzet 4 wat opzet 3 niet heeft?" "Wat gebeurt er met de cloudmap als je een bestand wist?"

## Voordoen (hardop denken)

**Slide 13, 3 minuten (Webwinkel Bloem).** Overdag open van 08:00 tot 22:00, 12 bestellingen per uur, ongeveer 30 euro per bestelling, nu een back-up per nacht. Eén klik per denkstap, steeds dezelfde vier vragen:

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Eerst: wat mag ik kwijt? In het slechtste geval valt het uit vlak voor sluiting. Dan ben ik 14 uur open geweest sinds de back-up: 14 keer 12 is 168 bestellingen. Keer 30 euro: 5040 euro." |
| 2 | "Hoe lang mag het stil? Elk uur stil is 12 bestellingen, 360 euro. Twee uur is 720 euro. Dat is mijn grens voor de hersteltijd." |
| 3 | "Wat kost het? Elk uur een back-up kost 50 euro per maand extra, dat is 600 euro per jaar." |
| 4 | "Keuze: elk uur een back-up van de bestellingen. Dan is het slechtste geval 1 uur, 12 bestellingen, 360 euro. Dat scheelt 4680 euro per storing. Ook een kopie op een andere plek, en offline (3-2-1). En de grens: ik heb nog nooit teruggezet. Zonder herstelproef weet ik niet of het twee uur kost." |

Afsluitende zin: "Wat mag ik kwijt, hoe lang mag het stil, wat kost het, wat is de grens. Die vier vragen gebruiken jullie zo zelf." (De 50 euro per maand is een verzonnen bedrag.)

**Slide 9, 4 minuten (dataverlies).** Per klik: back-up om 02:00; storing om 16:00; het dataverlies is 14 uur; het herstel duurt 4 uur; een back-up elk uur geeft hoogstens 1 uur verlies. Ik zeg daarna: "Een back-up die je nooit hebt teruggezet, is een hoop. Dat noemen we een herstelproef."

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | Een back-up: wat doet hij? | B (herstelt na de schade) | voorkennis | Voorkomen, buiten houden, herstellen op het bord |
| 2 | 8 | De cloudmap synchroniseert alles. Is dat een back-up? | D (nee, een gewiste of versleutelde map wordt ook bijgewerkt) | 1 | Slide 4, klik 3 en 4: wat gebeurde er met opzet 3? |
| 3 | 10 | Back-up om 02:00, storing om 16:00: hoeveel uur kwijt? | B (14 uur) | 2 | Nog een voorbeeld: back-up 22:00, storing 03:00 (5 uur) |
| 4 | 12 | Account van een stagiair gehackt: welke maatregel helpt? | C (alleen de rechten die hij nodig heeft) | 3 | Slide 11, klik 1 en 3 naast elkaar |
| 5 | 15 | Een draaiboek dat nooit is geoefend: wat gaat er mis? (schrijf en toon) | een ding dat pas bij het oefenen blijkt | 3 | Een brandoefening op school: wat leer je daarvan? |

Wat de foute antwoorden betekenen:

- Moment 2, A: de leerling ziet alleen de plek. B: de leerling verwart een veilige plek met terugdraaien kunnen. C: weet niet wat synchroniseren is.
- Moment 3, A: de leerling rekent van 14:00. C: rekent vanaf 00:00. D: neemt de hele dag.
- Moment 4, A: beschermt een ander account. B: verandert niets aan de rechten. D: maakt het erger.
- Moment 4, na het goede antwoord: ik vraag "Welke van de vier keuzes uit N1.5 is dit?" (verkleinen: het gevolg wordt kleiner, de kans niet) en laat een buur de keuze zeggen. Dat is geen extra controle.
- Moment 5: wie "niets" schrijft, ziet niet dat een plan op papier nog niets bewijst; wie iets vaags schrijft ("het gaat fout"): vraag "wat precies?".

**Begeleide inoefening (slide 14 en 15, 5 minuten), werkblad opdracht 1.**

- Ik doe: "Zaterdag 08:00, alle bestanden onleesbaar. Wat verspreidt zich? De versleuteling gaat over het netwerk. Dus eerst loskoppelen, A. Dat stopt de schade."
- Wij doen (slide 14, 3 minuten): de klas zet in tweetallen de rest in volgorde (B hoort er niet in); klik 1 toont de handelingen, klik 2 het draaiboek A, C, D, E, F. Ik vraag: "Waarom C na A? Waarom D voor E? Waarom nooit B?"
- Jij doet (slide 15, 2 minuten, controle 5): één ding dat misgaat bij een niet geoefend draaiboek, op het wisbordje.

## Zelfstandig werken

**Slide 16, 10 minuten.** Alleen starten als controle 4 en 5 goed gingen. Anders eerst een voorbeeld samen en het zelfstandig werken inkorten tot opdracht 2 en 3a. Geen computer in de les.

| Opdracht | Inhoud | Havo | Vwo | Minuten (havo / vwo) |
| --- | --- | --- | --- | --- |
| 2a en 2b | Drie opzetten beoordelen op vier rampen | in de les | in de les | 3 / 3 |
| 2c | Opzet X verbeteren | huiswerk | huiswerk | 1 |
| 2d | De vier regels op opzet Z, welke mist | niet | in de les | 2 |
| 3a en 3b | Dataverlies en omzet uitrekenen | in de les | in de les | 3 / 2 |
| 3c | Twee schema's vergelijken met verwachte schade (N1.5) | niet | begin in de les, rest thuis | 2 in de les, 3 thuis |
| 4a en 4b | Een rechtentabel maken, wat ziet de aanvaller | in de les | huiswerk | 3 |
| 4c | Een beleidsregel schrijven | huiswerk | huiswerk | 2 |
| 5 | Python: dataverlies met `%` | huiswerk | huiswerk | 15 |
| 6 | Kiezen binnen een budget (extra) | extra | extra | 8 |

De eerste minuut gaat op aan opstarten (werkblad pakken, rekenmachine erbij). Havo: 1 + 3 (2a en 2b) + 3 (3a en 3b) + 3 (4a en 4b) = 10. Vwo: 1 + 3 (2a en 2b) + 2 (2d) + 2 (3a en 3b) + 2 (begin van 3c) = 10. Ik schrijf op het bord welke opdrachten bij welke route horen.

**Huiswerk:** havo: opdracht 5 (computer, ongeveer 15 minuten, inclusief opstarten), 2c (1 minuut) en 4c (2 minuten): ongeveer 18 minuten. Vwo: opdracht 5 met 5c (ongeveer 20 minuten), 2c, 4a en 4b, 4c en de rest van 3c (samen ongeveer 9 minuten): ongeveer 29 minuten. Opdracht 6 is extra. Wie weinig tijd heeft, laat 5c en 4c vallen.

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten, plus 1 minuut voor de vooruitblik en het inleveren (slide 18).** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Waarom is synchroniseren geen back-up? (doel 1)
2. Back-up om 22:00, storing om 03:00: wat is het dataverlies? Het herstel duurt 3 uur en elk uur stil kost 100 euro: wat kost het stilliggen? (doel 2; 5 uur en 300 euro)
3. Noem een organisatorische maatregel en wat hij doet wat techniek niet doet. (doel 3)
4. Wat snap je nog niet helemaal?

Na de les sorteer ik de briefjes op vraag 2. Bij veel foute antwoorden begin ik N2.5 met één voorbeeld op het bord.

Slide 18 is de vooruitblik: N2.5 is de eindopdracht, die ik zelf heb gebouwd. Daarin kiest de leerling technische en organisatorische maatregelen voor een toepassing. De vier vragen van slide 13 komen daar terug in de kolom "afweging".

## Differentiatie havo/vwo

- **Havo:** opzetten beoordelen (opdracht 2a en 2b, 2c thuis), dataverlies en omzet uitrekenen (3a, 3b), een rechtentabel maken (4a, 4b), met de hulpkaart van vier vragen.
- **Vwo:** daarnaast de vier regels op een opzet toepassen en zien wat mist (2d), twee schema's vergelijken met de verwachte schade per jaar uit N1.5 (3c), een beleidsregel schrijven (4c, thuis), en het model met `%` en een interval in Python (5c, thuis). Rechten (4a, 4b) doet het vwo thuis; doel 3 is voor beide routes al gecontroleerd bij controle 4 en 5.
- **Sneller klaar (beide):** opdracht 6, kiezen binnen een budget, met restrisico.
- **Meer steun nodig:** opdracht 1 samen met mij; de hulpkaart; opdracht 3a met de klok op een tekening.

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| Een cloudmap is een back-up | Moment 2, antwoord A of B | Slide 4, opzet 3: wissen en ransomware gaan mee |
| Een back-up op dezelfde plek is genoeg | Opzet 2 wordt gekozen | Slide 4, klik 1 en 5: dezelfde tas, hetzelfde kantoor |
| Een back-up werkt, want hij is gemaakt | "We hebben een back-up" | De herstelproef: pas terugzetten laat zien of het werkt |
| Een back-up voorkomt de bedreiging | Moment 1, antwoord A | Hij herstelt; voorkomen doen updates en minste rechten |
| Beleid is een document in een la | "We hebben een beleid" | Een regel zegt wie, wat en wanneer; en je controleert en oefent hem |
| Minste rechten is wantrouwen | "Dan vertrouw je ze niet" | Het verkleint het gevolg als een account wordt gehackt; het gaat om het account, niet om de persoon |
| Losgeld betalen lost het op | Opdracht 1a, keuze B | Geen garantie, het geld gaat naar de aanvaller, de aanvaller komt vaak terug |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- N2.4` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket, rekenmachine.
- Opdracht 5 vraagt een computer met Python (mag thuis); in de les is geen computer nodig. Thonny is een voorbeeld; elke Python-omgeving werkt.
- Slide 4, 9 en 11 zijn kliksgestuurd (`BackupRamp`, `Tijdlijn`, `Rechten`) en dus terug te klikken; het beeld hangt alleen aan het kliknummer.
- Alle organisaties, namen en bedragen zijn verzonnen; de uitkomsten zijn nagerekend met Python 3. Er zijn geen echte gegevens gebruikt. De rampen op slide 4 en 14 zijn denkoefeningen op papier; niets wordt aangevallen of uitgeprobeerd.
- De 3-2-1-regel is een bekende vuistregel (nakijken: herkomst en actuele varianten, zoals een extra kopie die offline of onveranderbaar is). Dat sommige clouddiensten een prullenbak of versies bewaren, verschilt per dienst (nakijken per dienst).
- Over het melden van een datalek: bij persoonsgegevens geldt in de AVG een meldplicht bij de toezichthouder binnen 72 uur na ontdekking (artikel 33; bron: Autoriteit Persoonsgegevens, nakijken: ap.nl). Dit staat alleen in de sprekersnotities.
- Over losgeld: de raad van politie en NCSC is om niet te betalen (nakijken: ncsc.nl, actuele advies). Hier gebruikt als redenering, niet als regel.
- Deze les toont geen foutmelding.
