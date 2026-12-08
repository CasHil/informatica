# Lesplan B3.1: Toestanden en overgangen

| | |
| --- | --- |
| **Code** | B3.1 |
| **Domein** | B Grondslagen, subdomein B3 Automaten |
| **Eindtermen** | B3 (eindige automaten gebruiken om algoritmen te karakteriseren: de eerste stap, toestanden en overgangen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | B2.5 De juiste datastructuur kiezen (vwo: B2.6 De hashtabel) |
| **Volgende les** | B3.2 Eindige automaten tekenen en lezen |
| **Voorkennis** | variabelen en `x = x + 1` (D1.2); invoer in een programma (D1.3) |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. bij een apparaat de toestanden en de invoer **noemen** (onthouden). Je laat het zien door ze voor een garagedeur op te schrijven;
2. met een overgangstabel de toestand **bepalen** na een rij invoer (toepassen). Je laat het zien door elke stap in de tabel te volgen;
3. in eigen woorden **uitleggen** wat een toestand onthoudt en wat niet (begrijpen). Je laat het zien door in twee zinnen te zeggen waarom een draaihek niet hoeft te tellen.

Waarom dit ertoe doet: wasmachines, pinautomaten, verkeerslichten en spelletjes werken allemaal zo. Een machine die zijn toestand kent, hoeft verder niets te onthouden. Dit is de eerste stap naar de eindige automaat, het model waarmee je later programma's en talen beschrijft (B3.2 tot en met B3.4, B4.4).

De doelen komen op slide 7, na de ontdekking. Dat is een bewuste keuze: de leerlingen vinden zelf dat één woord genoeg is, daarna krijgt dat woord een naam. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2, 3 | Ophaalvraag over `x = x + 3` met wisbordjes, een mondelinge vraag over de stapel, dan het overzicht van de unit | Schrijft een letter, houdt hem omhoog |
| 0:03 | Ontdekken | 4, 5 | Leest twee rijen invoer voor bij het draaihek | Houdt bij wat hij nodig heeft, schrijft open of dicht |
| 0:10 | Naam geven | 6 | Speelt ronde 2 af, noemt het woord toestand | Zegt de toestand voor de klik |
| 0:12 | Leerdoelen | 7 | Benoemt de drie doelen en het waarom | Luistert |
| 0:13 | Uitleg stap 1 | 8 | De overgang in een tabel | Leest een vakje voor |
| 0:16 | Controle 1 | 9 | Wisbordvraag invoer of toestand | Schrijft, houdt het bordje omhoog |
| 0:17 | Uitleg stap 2 | 10 | Tweede machine: de lamp | Leest de tabel |
| 0:18 | Voordoen | 11 | Volgt de lamp met drie zinnen | Zegt vanaf klik 4 de toestand mee |
| 0:22 | Controle 2 | 12 | Wisbordvraag lamp | Schrijft, houdt het bordje omhoog |
| 0:24 | Begeleide inoefening | 13 | Kluis: ik doe, wij doen | Werkblad opdracht 1a en 1b |
| 0:28 | Controle 3 | 14 | Wisbordvraag kluis (jij doet) | Rekent zelf uit, schrijft, houdt het bordje omhoog |
| 0:30 | Uitleg stap 3 | 15 | Bedient de kluis-demo met rijen van de klas | Bedenkt twee rijen met dezelfde toestand |
| 0:34 | Controle 4 | 16 | Wisbordvraag geheugen | Schrijft, houdt het bordje omhoog |
| 0:36 | Zelfstandig werken | 17 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 18, 19 | Exit-ticket, vooruitblik | Vult briefje in |

Samen: 3 (voorkennis en overzicht) + 9 (ontdekken en naam geven) + 1 (doelen) + 3 + 1 (controle 1) + 1 + 4 (voordoen) + 2 (controle 2) + 4 (begeleid) + 2 (controle 3) + 4 + 2 (controle 4) + 10 + 4 = 50 minuten.

Het langste stuk uitleg achter elkaar is het lampdeel op slide 10 en 11: 5 minuten, waarin de klas vanaf klik 4 meezegt.

Loopt de les uit: kort slide 15 in tot twee minuten (één paar rijen), maak opdracht 3 van het werkblad huiswerk en laat het voordoen van de lamp na klik 3 stoppen. Controle 1 tot en met 4 en het exit-ticket vervallen nooit.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit D1.2 (een traceervraag): `x = 2`, `x = x + 3`, `x = x * 2`. Wat is x? Iedereen schrijft een letter en houdt die op mijn teken tegelijk omhoog.

- Goed antwoord: B (10).
- Wie A (5) kiest, laat de laatste regel weg.
- Wie C (7) kiest, telt er 2 bij op in plaats van keer 2 te doen.
- Wie niet kan nalopen wat `x` na elke regel is, is nog niet klaar voor een tabel met toestanden: loop de drie regels dan samen na.
- Ik zeg erbij: "Na elke regel is x iets anders. Het programma onthoudt iets, en elke regel verandert dat." Het woord toestand zeg ik nog niet; dat komt uit de leerlingen.
- Tweede vraag, mondeling, uit B2.2: "Je zet 4, 7 en 2 op een stapel en haalt er één af. Welk getal komt eraf?" Twee: de laatste die erop ging. Ik kies de leerling met een naamstokje, wacht minstens drie seconden en laat een tweede leerling het antwoord in eigen woorden herhalen. Wie een ander getal zegt, verwart stapel en wachtrij: haal B2.2 kort terug met een stapel borden. Ik zeg erbij: ook een stapel onthoudt iets.

**Slide 3, een halve minuut.** Het overzicht van de unit, direct na de opener: vijf lessen over één idee. Ik zeg wat de unit oplevert (een model waarmee je machines en programma's beschrijft) en hoe de lessen aansluiten: vandaag de toestand, dan tekenen en lezen, dan invoer herkennen en programmeren, en als laatste wat een automaat niet kan.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 4, 5, 6 | Eén woord is genoeg: de toestand (zelf ontdekt) | Geen tabel, geen plaatje tekenen |
| 1 | 8 | Een overgang: toestand plus invoer geeft een nieuwe toestand, in een tabel | Nog geen pijlen tekenen, geen begin- of eindtoestand |
| 2 | 10, 11 | Dezelfde invoer geeft een andere uitkomst in een andere toestand | Nog geen "vast zitten" bij een ontbrekende overgang |
| 3 | 15 | De toestand is het hele geheugen: verschillende rijen, dezelfde toekomst | Wat een machine met een kleine toestand niet kan onthouden (vwo, B3.5) |

**Ontdekken (slide 4 en 5, 7 minuten).** De klas voorspelt, ik zeg waar ze op let, dan laat ik het zien; zie de demo's hieronder.

1. Slide 4, ronde 1. De vier regels van het draaihek staan op het bord. Het hek begint dicht. Ik lees negen invoeren voor, langzaam en zonder iets te herhalen: munt, duw, duw, munt, munt, duw, munt, munt, munt. De leerlingen mogen opschrijven wat ze willen. Antwoord: open. Ik loop rond en kijk wat ze opschrijven.
2. Slide 5, ronde 2. Het hek begint weer dicht. Nu mag er op het bordje maar één woord staan, dat je mag wegvegen en vervangen. Ik lees twaalf invoeren voor: munt, munt, duw, munt, duw, duw, munt, duw, munt, munt, munt, duw. Antwoord: dicht.
3. Vraag: "Wat had je echt nodig om te onthouden?" De klas zegt: alleen of het hek open of dicht is.

Slide 6 speelt ronde 2 af en geeft het woord een naam: de toestand. Demo: de klas zegt voor elke klik de toestand (voorspellen) en let op de gele cirkel en de strook met invoer (waarnemen). Na de laatste klik verklaart een leerling waarom de cirkel soms op dezelfde plek blijft.

**Verbinding:** op slide 6 en 11 zeg ik hardop dat het plaatje met de cirkels dezelfde tabel is als op slide 8 en 10, in een andere vorm (van weergave naar weergave). Op slide 2 koppel ik de toestand aan de variabele `x` uit D1.2: ook daar onthoudt het programma iets.

**Bij de lamp (slide 11).** De klas voorspelt de toestand voor klik 4 en 5, let op dezelfde invoer met een andere uitkomst, en een leerling verklaart waarom kort bij zacht iets anders geeft dan kort bij uit.

**Bij de kluis-demo (slide 15).** De klas voorspelt wat een B doet na elke rij, let op dat beide rijen in half eindigen, en een leerling verklaart waarom het niet uitmaakt hoe de kluis in half kwam.

## Voordoen (hardop denken)

**Slide 11, 4 minuten.** De lamp begint uit. Ik klik door de rij kort, kort, lang, kort, kort. Bij elke klik zeg ik dezelfde drie zinnen: "In welke toestand ben ik?" "Wat komt er binnen?" "Wat zegt de tabel?"

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Ik ben uit. Er komt kort. Tabel: rij uit, kolom kort: zacht." |
| 2 | "Ik ben zacht. Er komt weer kort. Rij zacht, kolom kort: fel. Dezelfde invoer als net, een andere uitkomst, want ik was ergens anders." |
| 3 | "Ik ben fel. Er komt lang. Rij fel, kolom lang: uit. Ik ben alles kwijt, en dat is prima: de lamp weet niet meer hoe ver hij was." |
| 4 | De klas zegt de toestand vóór ik klik: zacht. |
| 5 | De klas zegt: fel. |

Het plaatje met de cirkels is dezelfde tabel in een andere vorm. Tekenen en lezen doen we volgende les; nu kijken de leerlingen alleen welke cirkel brandt.

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Welk woord is een invoer en geen toestand? (dicht, open, duw) | C (duw) | 1 | Terug naar slide 8: kolommen zijn invoer, rijen zijn toestand. Geef nog een voorbeeld met een lift |
| 2 | 12 | Lamp uit, invoer kort, kort, kort, lang, kort | B (zacht) | 2 | Nog één rij samen, vinger op de tabel |
| 3 | 14 | Kluis leeg, invoer B, A, A, B, A | D (open) | 2 | Werkblad 1b klassikaal herhalen voordat je verder gaat |
| 4 | 16 | Twee rijen eindigen in half: wat doet een B daarna? | A (beide openen) | 3 | Terug naar de demo op slide 15 en dezelfde rijen met een B erachter |

**Begeleide inoefening (slide 13 en 14, 6 minuten), werkblad opdracht 1.** De kluis die opengaat met een A gevolgd door een B.

- Ik doe: A A B op het bord, vinger op de tabel, de drie zinnen van de lamp.
- Wij doen: B A A. De klas zegt de toestanden, ik schrijf. Vraag: "Wat gebeurt er met een B in leeg?" De kluis blijft leeg.
- Jij doet: B A A B A (slide 14, controle 3). Eerst zelf uitrekenen op het werkblad (1c), dan opschrijven op het bordje.

Wat de foute antwoorden betekenen:

- Moment 1, A of B: de leerling noemt iets wat het hek onthoudt; dat is een toestand.
- Moment 1, D: de woorden zijn nog niet aan de tabel gekoppeld.
- Moment 2, A: de leerling vergeet de laatste invoer of stopt bij de lange druk. Antwoord C: de leerling telt de drukken in plaats van de toestand te volgen.
- Moment 2, D (kapot): er is voor elke toestand en invoer een uitkomst.
- Moment 3, B (half): de leerling stopt na de derde invoer of laat de B in half niets doen. Antwoord A (leeg): hij zet bij elke B terug naar leeg. Antwoord C (kapot): er is voor elke toestand en invoer een uitkomst.
- Moment 4, B, C of D: de leerling denkt dat de geschiedenis nog meetelt. Dat is de misconceptie van deze les.

## Zelfstandig werken

**Slide 17, 10 minuten.** Pas beginnen als controle 3 en 4 goed gingen. Anders eerst opdracht 1b klassikaal doen en de tijd inkorten. Geen computer nodig.

De instructie telt mee in de tien minuten en staat ook op de slide:

- Wat: havo opdracht 2, 3 en 5; vwo opdracht 3 en 4. Vond je opdracht 1 lastig, begin dan met 1b.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: tien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 6.

| Opdracht | Soort | Inhoud | Minuten | Havo | Vwo |
| --- | --- | --- | --- | --- | --- |
| 1b | vastzetting | Nog een keer de kluis, ronde 1 is ingevuld | 2 | wie 1a lastig vond | wie 1a lastig vond |
| 2 | vastzetting | De lamp, vier rijen invoer | 3 | in de les | huiswerk |
| 3 | verdieping | Het rolluik: tabel invullen | 4 | in de les | in de les |
| 4 | verdieping | Kluis met code AAB: tabel invullen | 5 | extra | in de les |
| 5 | synthese | Uitleggen wat de toestand onthoudt | 2 | in de les | huiswerk |
| 6 | synthese | Een eigen apparaat bedenken | 10 | extra, huiswerk | extra, huiswerk |

Havo in de les: 2, 3, 5 (3 + 4 + 2 = 9 minuten, plus een minuut om te beginnen). Vwo in de les: 3 en 4 (4 + 5 = 9 minuten, plus een minuut).

Wie bij controle 3 of 4 onder de balk zat, werkt de eerste minuten met mij aan opdracht 1b, de makkelijkste opdracht, en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 1 en 2 vraag ik "Wat is je volgende stap?", bij 3 en 4 "Hoe controleer je dat?".

**Huiswerk:** havo ongeveer 10 minuten (opdracht 4 of 6), vwo ongeveer 5 minuten (opdracht 2 en 5, samen 3 + 2 minuten).

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Drie vragen op een briefje met je naam; inleveren bij de deur:

1. Een garagedeur heeft één knop; elke druk wisselt tussen open en dicht. Noem de toestanden en de invoer. (doel 1; goed: open en dicht, en drukken op de knop; fout: de knop als toestand)
2. Een rolluik begint in het midden: op, op, neer, neer, neer. Waar staat het nu? (doel 2; goed: onder; fout: midden of boven)
3. Moet het rolluik onthouden hoe vaak je op "op" hebt gedrukt? Leg uit. (doel 3; goed: nee, de stand is genoeg; fout: ja, anders weet het niet waar het staat)

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … %. Vraag 2: onder … %, midden … %, boven … %, anders … %. Vraag 3: goed … %, fout … %. Is minder dan 80% goed bij vraag 3, dan begin ik de volgende les met een goed antwoord van een leerling zelf en met de kluis-demo van slide 15. Is minder dan 80% goed bij vraag 2, dan reken ik de rij van het rolluik aan het begin samen uit met de tabel erbij.

Slide 19 is de vooruitblik: het plaatje met de gele cirkel leren de leerlingen volgende les tekenen en lezen.

## Differentiatie havo/vwo

- **Havo:** machines met twee of drie toestanden, tabellen aflezen en invullen (opdracht 1 en 2: vastzetting, opdracht 3: verdieping, opdracht 5: synthese).
- **Vwo:** een tabel invullen voor een code met drie tekens (opdracht 4, verdieping). De toestanden staan erbij; de vraag is wat elke toestand onthoudt en waarom AAA geen eigen toestand nodig heeft. Dat is de aanloop naar de vraag in B3.5: hoeveel toestanden heb je nodig?
- **Sneller klaar (beide):** opdracht 6 (synthese).
- **Meer steun nodig:** opdracht 1b, waar ronde 1 al is ingevuld.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Toestand | toestand | Wat de machine onthoudt van alles wat er gebeurd is | `dicht` of `open` bij het draaihek | De munt zelf |
| Invoer | invoer | Wat er van buiten bij de machine binnenkomt | munt, duw, kort, lang | `open` |
| Overgang | overgang | Toestand plus invoer geeft de volgende toestand: één vakje in de tabel | `dicht` en munt geeft `open` | Een toestand zelf |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De machine onthoudt de hele rij invoer | Bij ronde 1 staat de hele rij op het bordje; antwoord B, C of D bij controle 4 | Ronde 2 met één woord op het bordje | De kluis-demo op slide 15 met twee rijen die in dezelfde toestand eindigen | Hypothese |
| Toestand en invoer zijn hetzelfde | Antwoord A of B bij controle 1 | Bij elke tabel de rijen (toestand) en de kolommen (invoer) aanwijzen | Rijen en kolommen van de tabel aanwijzen, nog een voorbeeld met een lift | Hypothese |
| Dezelfde invoer geeft altijd dezelfde uitkomst | Zegt "kort is altijd zacht" | Op slide 10 vragen wat kort doet bij uit en bij zacht | Slide 11, klik 2: kort bij zacht geeft fel | Hypothese |
| Een machine met 2 toestanden kan weinig | Zegt dat het hek ook moet tellen (opdracht 5) | Ronde 2: één woord was genoeg | Exit-ticket 3 en de demo op slide 15 | Hypothese |
| Een toestand is een gebeurtenis (de munt) | Noemt "munt" een toestand | Elke keer zeggen: de rij is de toestand, de kolom is de invoer | De woorden in de tabel: rij is toestand, kolom is invoer | Hypothese |

## Materiaal

- Unplugged-alternatief: [Nooddienstregeling bij de spoorwegen](https://www.informaticaunplugged.nl/de-werkvormen/nooddienstregeling-bij-de-spoorwegen/) van Informatica Unplugged (TU Delft en Radboud Universiteit, CC BY-NC-SA 4.0, ongeveer 15 minuten). Gebruik: kaart met treinverbindingen A en B als toestandsdiagram, dient doel 1. Haal de PowerPoint en het werkblad van de site; ze staan bewust niet in deze map.
- Deck: `slides.md` in deze map (`npm run les -- B3.1` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Het onderdeel `Automaat` in `components/` dient doel 2 en 3 (de toestand volgen en zien dat die alles onthoudt) en werkt met klikken (slide 6 en 11) of wordt door de docent bediend (slide 15). Bedien slide 15 in het venster dat de klas ziet, niet in de presentatorweergave. Dezelfde `Automaat.vue` staat identiek in B3.2 en B3.3.
- De invoerreeksen van de ontdekking staan alleen in de notities van slide 4 en 5; print ze of schrijf ze op een kaartje.
- Aanname: B2 is gedaan, maar B3.1 leunt er niet op. Over B3.2 tot en met B3.5 ga ik alleen uit van de titels in het curriculum; B3.2 pakt het tekenen en lezen van de plaatjes op die op slide 6 en 11 al te zien zijn.
