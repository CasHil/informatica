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

1. bij een apparaat de toestanden en de invoer noemen;
2. met een overgangstabel de toestand bepalen na een rij invoer;
3. in eigen woorden uitleggen wat een toestand onthoudt en wat niet.

Waarom dit ertoe doet: wasmachines, pinautomaten, verkeerslichten en spelletjes werken allemaal zo. Een machine die zijn toestand kent, hoeft verder niets te onthouden. Dit is de eerste stap naar de eindige automaat, het model waarmee je later programma's en talen beschrijft (B3.2 tot en met B3.4, B4.4).

De doelen komen op slide 6, na de ontdekking. Dat is een bewuste keuze: de leerlingen vinden zelf dat één woord genoeg is, daarna krijgt dat woord een naam.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over `x = x + 3`, wisbordjes | Schrijft een letter, houdt hem omhoog |
| 0:03 | Ontdekken | 3, 4 | Leest twee rijen invoer voor bij het draaihek | Houdt bij wat hij nodig heeft, schrijft open of dicht |
| 0:10 | Naam geven | 5 | Speelt ronde 2 af, noemt het woord toestand | Zegt de toestand voor de klik |
| 0:12 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:13 | Uitleg stap 1 | 7 | De overgang in een tabel | Leest een vakje voor |
| 0:16 | Controle 1 | 8 | Wisbordvraag invoer of toestand | Schrijft, houdt het bordje omhoog |
| 0:17 | Uitleg stap 2 | 9 | Tweede machine: de lamp | Leest de tabel |
| 0:18 | Voordoen | 10 | Volgt de lamp met drie zinnen | Zegt vanaf klik 4 de toestand mee |
| 0:22 | Controle 2 | 11 | Wisbordvraag lamp | Schrijft, houdt het bordje omhoog |
| 0:24 | Begeleide inoefening | 12 | Kluis: ik doe, wij doen | Werkblad opdracht 1a en 1b |
| 0:28 | Controle 3 | 13 | Wisbordvraag kluis (jij doet) | Rekent zelf uit, schrijft, houdt het bordje omhoog |
| 0:30 | Uitleg stap 3 | 14 | Bedient de kluis-demo met rijen van de klas | Bedenkt twee rijen met dezelfde toestand |
| 0:34 | Controle 4 | 15 | Wisbordvraag geheugen | Schrijft, houdt het bordje omhoog |
| 0:36 | Zelfstandig werken | 16 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 17, 18 | Exit-ticket, vooruitblik | Vult briefje in |

Tijdsom: 3 (voorkennis) + 9 (ontdekken en naam geven) + 1 (doelen) + 3 + 1 (controle 1) + 1 + 4 (voordoen) + 2 (controle 2) + 4 (begeleid) + 2 (controle 3) + 4 + 2 (controle 4) + 10 + 4 = 50 minuten.

Loopt de les uit: kort slide 14 in tot twee minuten (één paar rijen), maak opdracht 3 van het werkblad huiswerk en laat het voordoen van de lamp na klik 3 stoppen. Controle 1 tot en met 4 en het exit-ticket vervallen nooit.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit D1.2: `x = 2`, `x = x + 3`, `x = x * 2`. Wat is x? Iedereen schrijft een letter en houdt die op mijn teken tegelijk omhoog.

- Goed antwoord: B (10).
- Wie A (5) kiest, laat de laatste regel weg.
- Wie C (7) kiest, telt er 2 bij op in plaats van keer 2 te doen.
- Ik zeg erbij: "Na elke regel is x iets anders. Het programma onthoudt iets, en elke regel verandert dat." Het woord toestand zeg ik nog niet; dat komt uit de leerlingen.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | Eén woord is genoeg: de toestand (zelf ontdekt) | Geen tabel, geen plaatje tekenen |
| 1 | 7 | Een overgang: toestand plus invoer geeft een nieuwe toestand, in een tabel | Nog geen pijlen tekenen, geen begin- of eindtoestand |
| 2 | 9, 10 | Dezelfde invoer geeft een andere uitkomst in een andere toestand | Nog geen "vast zitten" bij een ontbrekende overgang |
| 3 | 14 | De toestand is het hele geheugen: verschillende rijen, dezelfde toekomst | Wat een machine met een kleine toestand niet kan onthouden (vwo, B3.5) |

**Ontdekken (slide 3 en 4, 7 minuten).**

1. Slide 3, ronde 1. De vier regels van het draaihek staan op het bord. Het hek begint dicht. Ik lees negen invoeren voor, langzaam en zonder iets te herhalen: munt, duw, duw, munt, munt, duw, munt, munt, munt. De leerlingen mogen opschrijven wat ze willen. Antwoord: open. Ik loop rond en kijk wat ze opschrijven.
2. Slide 4, ronde 2. Het hek begint weer dicht. Nu mag er op het bordje maar één woord staan, dat je mag wegvegen en vervangen. Ik lees twaalf invoeren voor: munt, munt, duw, munt, duw, duw, munt, duw, munt, munt, munt, duw. Antwoord: dicht.
3. Vraag: "Wat had je echt nodig om te onthouden?" De klas zegt: alleen of het hek open of dicht is.

Slide 5 speelt ronde 2 af en geeft het woord een naam: de toestand.

## Voordoen (hardop denken)

**Slide 10, 4 minuten.** De lamp begint uit. Ik klik door de rij kort, kort, lang, kort, kort. Bij elke klik zeg ik dezelfde drie zinnen: "In welke toestand ben ik?" "Wat komt er binnen?" "Wat zegt de tabel?"

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Ik ben uit. Er komt kort. Tabel: rij uit, kolom kort: zacht." |
| 2 | "Ik ben zacht. Er komt weer kort. Rij zacht, kolom kort: fel. Dezelfde invoer als net, een andere uitkomst, want ik was ergens anders." |
| 3 | "Ik ben fel. Er komt lang. Rij fel, kolom lang: uit. Ik ben alles kwijt, en dat is prima: de lamp weet niet meer hoe ver hij was." |
| 4 | De klas zegt de toestand vóór ik klik: zacht. |
| 5 | De klas zegt: fel. |

Het plaatje met de cirkels is dezelfde tabel in een andere vorm. Tekenen en lezen doen we volgende les; nu kijken de leerlingen alleen welke cirkel brandt.

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Welk woord is een invoer en geen toestand? (dicht, open, duw) | C (duw) | 1 | Terug naar slide 7: kolommen zijn invoer, rijen zijn toestand. Geef nog een voorbeeld met een lift |
| 2 | 11 | Lamp uit, invoer kort, kort, kort, lang, kort | B (zacht) | 2 | Nog één rij samen, vinger op de tabel |
| 3 | 13 | Kluis leeg, invoer B, A, A, B, A | D (open) | 2 | Werkblad 1b klassikaal herhalen voordat je verder gaat |
| 4 | 15 | Twee rijen eindigen in half: wat doet een B daarna? | A (beide openen) | 3 | Terug naar de demo op slide 14 en dezelfde rijen met een B erachter |

**Begeleide inoefening (slide 12 en 13, 6 minuten), werkblad opdracht 1.** De kluis die opengaat met een A gevolgd door een B.

- Ik doe: A A B op het bord, vinger op de tabel, de drie zinnen van de lamp.
- Wij doen: B A A. De klas zegt de toestanden, ik schrijf. Vraag: "Wat gebeurt er met een B in leeg?" De kluis blijft leeg.
- Jij doet: B A A B A (slide 13, controle 3). Eerst zelf uitrekenen op het werkblad (1c), dan opschrijven op het bordje.

Wat de foute antwoorden betekenen:

- Moment 1, A of B: de leerling noemt iets wat het hek onthoudt; dat is een toestand.
- Moment 1, D: de woorden zijn nog niet aan de tabel gekoppeld.
- Moment 2, A: de leerling vergeet de laatste invoer of stopt bij de lange druk. Antwoord C: de leerling telt de drukken in plaats van de toestand te volgen.
- Moment 2, D (kapot): er is voor elke toestand en invoer een uitkomst.
- Moment 3, B (half): de leerling stopt na de derde invoer of laat de B in half niets doen. Antwoord A (leeg): hij zet bij elke B terug naar leeg. Antwoord C (kapot): er is voor elke toestand en invoer een uitkomst.
- Moment 4, B, C of D: de leerling denkt dat de geschiedenis nog meetelt. Dat is de misconceptie van deze les.

## Zelfstandig werken

**Slide 16, 10 minuten.** Pas beginnen als controle 3 en 4 goed gingen. Anders eerst opdracht 1b klassikaal doen en de tijd inkorten. Geen computer nodig.

| Opdracht | Inhoud | Minuten | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1b | Nog een keer de kluis, ronde 1 is ingevuld | 2 | wie 1a lastig vond | wie 1a lastig vond |
| 2 | De lamp, vier rijen invoer | 3 | in de les | huiswerk |
| 3 | Het rolluik: tabel invullen | 4 | in de les | in de les |
| 4 | Kluis met code AAB: tabel invullen | 5 | extra | in de les |
| 5 | Uitleggen wat de toestand onthoudt | 2 | in de les | huiswerk |
| 6 | Een eigen apparaat bedenken | 10 | extra, huiswerk | extra, huiswerk |

Havo in de les: 2, 3, 5 (3 + 4 + 2 = 9 minuten, plus een minuut om te beginnen). Vwo in de les: 3 en 4 (4 + 5 = 9 minuten, plus een minuut).

**Huiswerk:** havo ongeveer 10 minuten (opdracht 4 of 6), vwo ongeveer 5 minuten (opdracht 2 en 5, samen 3 + 2 minuten).

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Drie vragen op een briefje met je naam; inleveren bij de deur:

1. Een garagedeur heeft één knop; elke druk wisselt tussen open en dicht. Noem de toestanden en de invoer. (doel 1; goed: open en dicht, en drukken op de knop)
2. Een rolluik begint in het midden: op, op, neer, neer, neer. Waar staat het nu? (doel 2; goed: onder)
3. Moet het rolluik onthouden hoe vaak je op "op" hebt gedrukt? Leg uit. (doel 3; goed: nee, de stand is genoeg)

Na de les sorteer ik de briefjes op vraag 3. Bij veel foute antwoorden begin ik B3.2 met een voorbeeld van een goed antwoord en de kluis-demo.

Slide 18 is de vooruitblik: het plaatje met de gele cirkel leren de leerlingen volgende les tekenen en lezen.

## Differentiatie havo/vwo

- **Havo:** machines met twee of drie toestanden, tabellen aflezen en invullen (opdracht 1, 2, 3, 5).
- **Vwo:** een tabel invullen voor een code met drie tekens (opdracht 4). De toestanden staan erbij; de vraag is wat elke toestand onthoudt en waarom AAA geen eigen toestand nodig heeft. Dat is de aanloop naar de vraag in B3.5: hoeveel toestanden heb je nodig?
- **Sneller klaar (beide):** opdracht 6.
- **Meer steun nodig:** opdracht 1b, waar ronde 1 al is ingevuld.

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| De machine onthoudt de hele rij invoer | Bij ronde 1 staat de hele rij op het bordje; antwoord B, C of D bij controle 4 | Ronde 2 met één woord; de kluis-demo op slide 14 |
| Toestand en invoer zijn hetzelfde | Antwoord A of B bij controle 1 | Rijen en kolommen van de tabel aanwijzen |
| Dezelfde invoer geeft altijd dezelfde uitkomst | Zegt "kort is altijd zacht" | Slide 10, klik 2: kort bij zacht geeft fel |
| Een machine met 2 toestanden kan weinig | Zegt dat het hek ook moet tellen | Exit-ticket 3 en de demo op slide 14 |
| Een toestand is een gebeurtenis (de munt) | Noemt "munt" een toestand | De woorden in de tabel: rij is toestand, kolom is invoer |

## Materiaal

- Unplugged-alternatief: [Nooddienstregeling bij de spoorwegen](https://www.informaticaunplugged.nl/de-werkvormen/nooddienstregeling-bij-de-spoorwegen/) van Informatica Unplugged (TU Delft en Radboud Universiteit, CC BY-NC-SA 4.0, ongeveer 15 minuten). Gebruik: kaart met treinverbindingen A en B als toestandsdiagram. Haal de PowerPoint en het werkblad van de site; ze staan bewust niet in deze map.
- Deck: `slides.md` in deze map (`npm run les -- B3.1` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Het onderdeel `Automaat` in `components/` werkt met klikken (slide 5 en 10) of wordt door de docent bediend (slide 14). Bedien slide 14 in het venster dat de klas ziet, niet in de presentatorweergave. Dezelfde `Automaat.vue` staat identiek in B3.2 en B3.3.
- De invoerreeksen van de ontdekking staan alleen in de notities van slide 3 en 4; print ze of schrijf ze op een kaartje.
- Aanname: B2 is gedaan, maar B3.1 leunt er niet op. Over B3.2 tot en met B3.5 ga ik alleen uit van de titels in het curriculum; B3.2 pakt het tekenen en lezen van de plaatjes op die op slide 5 en 10 al te zien zijn.
