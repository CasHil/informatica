# Lesplan B3.1: Toestanden en overgangen

| | |
| --- | --- |
| **Code** | B3.1 |
| **Domein** | B Grondslagen, subdomein B3 Automaten |
| **Eindtermen** | B3 (eindige automaten gebruiken om algoritmen te karakteriseren: de eerste stap, toestanden en overgangen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | B2.4 De juiste datastructuur kiezen |
| **Volgende les** | B3.2 Eindige automaten tekenen en lezen |
| **Voorkennis** | variabelen en `x = x + 1` (D1.2); invoer in een programma (D1.3) |

## Leerdoelen

Aan het eind van de les kan de leerling:

1. bij een apparaat de toestanden en de invoer **noemen** (onthouden). Je laat het zien door ze voor een garagedeur op te schrijven.
2. met een overgangstabel de toestand **bepalen** na een rij invoer (toepassen). Je laat het zien door elke stap in de tabel te volgen.
3. in eigen woorden **uitleggen** wat een toestand onthoudt en wat niet (begrijpen). Je laat het zien door in twee zinnen te zeggen waarom een draaihek niet hoeft te tellen.

Waarom het ertoe doet: wasmachines, pinautomaten en verkeerslichten werken zo. Dit is de eerste stap naar de eindige automaat (B3.2 tot en met B3.4, B4.4). De doelen komen op slide 7: de klas vindt eerst zelf dat één woord genoeg is, daarna krijgt dat woord een naam.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2, 3 | Wisbordvraag over `x`, mondelinge vraag over een index, overzicht van de unit | Schrijft een letter op |
| 0:03 | Ontdekken | 4, 5 | Leest twee rijen invoer voor bij het draaihek | Houdt bij wat nodig is, schrijft open of dicht |
| 0:10 | Naam geven | 6 | Speelt ronde 2 af, noemt het woord toestand | Zegt de toestand voor de klik |
| 0:12 | Leerdoelen | 7 | Noemt de drie doelen | Luistert |
| 0:13 | Uitleg en controle 1 | 8, 9 | De overgang in een tabel; wisbordvraag | Leest een vakje voor, schrijft een letter op |
| 0:17 | Voordoen en controle 2 | 10, 11, 12 | De lamp, met drie zinnen; wisbordvraag | Zegt vanaf klik 4 de toestand mee |
| 0:24 | Begeleide inoefening en controle 3 | 13, 14 | De kluis: ik, wij, jij | Werkblad opdracht 1 |
| 0:30 | Uitleg en controle 4 | 15, 16 | Kluis-demo met rijen van de klas; wisbordvraag | Bedenkt twee rijen die in dezelfde toestand eindigen |
| 0:36 | Zelfstandig werken | 17 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:46 | Afsluiting | 18, 19 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is de lamp op slide 10 en 11: 5 minuten, waarin de klas vanaf klik 4 meezegt.

> **Loopt de les uit?** Doe op slide 15 maar één paar rijen (2 minuten), stop het voordoen van de lamp na klik 3 en geef opdracht 3 mee als huiswerk. Sla controle 1 tot en met 4 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** `x = 2`, `x = x + 3`, `x = x * 2`: wat is x? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (10). A (5) laat de laatste regel weg. C (7) telt 2 op in plaats van keer 2.
- Kan de klas niet nalopen wat `x` na elke regel is, loop de drie regels dan samen na.
- Zeg erbij: "Na elke regel is x iets anders. Het programma onthoudt iets." Zeg het woord toestand nog niet.
- Mondeling, uit B2.1: "Een lijst heeft vier elementen. Welke index heeft het laatste?" Drie. Wacht drie seconden en kies een leerling met een naamstokje.

**Slide 3, een halve minuut.** Vijf lessen, één idee: vandaag de toestand, dan tekenen en lezen, invoer herkennen, programmeren, en wat een automaat niet kan.

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 4 tot 6 | Eén woord is genoeg: de toestand | Geen tabel, geen plaatje tekenen |
| 1 | 8 | Toestand plus invoer geeft de volgende toestand, in een tabel | Geen pijlen tekenen, geen begin- of eindtoestand |
| 2 | 10, 11 | Dezelfde invoer geeft in een andere toestand iets anders | Geen ontbrekende overgangen |
| 3 | 15 | De toestand is het hele geheugen: andere rijen, dezelfde toekomst | Wat een automaat niet kan (B3.5) |

**Slides 4 en 5, 7 minuten: ontdekken.** De vier regels van het draaihek staan op het bord; het hek begint dicht.

1. Ronde 1 (slide 4): lees langzaam en zonder herhalen voor: munt, duw, duw, munt, munt, duw, munt, munt, munt. De klas mag opschrijven wat ze wil. Antwoord: open. Kijk rond wat ze opschrijven.
2. Ronde 2 (slide 5): nu mag er maar één woord op het bordje, dat je mag wegvegen. Lees voor: munt, munt, duw, munt, duw, duw, munt, duw, munt, munt, munt, duw. Antwoord: dicht.
3. Vraag: "Wat had je echt nodig om te onthouden?" Alleen of het hek open of dicht is.

**Slide 6, 2 minuten.** Ronde 2 op het scherm. De klas zegt voor elke klik de toestand en let op de gele cirkel. Een leerling verklaart na de laatste klik waarom de cirkel soms blijft staan. Noem het nu een toestand. Zeg erbij dat het plaatje dezelfde tabel is als op slide 8, in een andere vorm.

**Slide 15, 4 minuten: dezelfde toestand, dezelfde toekomst.** Vraag: "Maak twee heel verschillende rijen die allebei in half eindigen", bijvoorbeeld B B A A en A. Voer ze in met **Opnieuw** ertussen. De klas voorspelt wat een B daarna doet: beide keren open. Een leerling verklaart waarom het niet uitmaakt hoe de kluis in half kwam.

## Voordoen (hardop denken)

**Slides 10 en 11, 5 minuten: de lamp.** De lamp begint uit; de invoer is kort, kort, lang, kort, kort. Zeg bij elke klik dezelfde drie zinnen: "In welke toestand ben ik? Wat komt er binnen? Wat zegt de tabel?"

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Ik ben uit. Er komt kort. Rij uit, kolom kort: zacht." |
| 2 | "Ik ben zacht. Weer kort. Rij zacht, kolom kort: fel. Dezelfde invoer, een andere uitkomst, want ik was ergens anders." |
| 3 | "Ik ben fel. Er komt lang. Rij fel, kolom lang: uit. De lamp weet niet meer hoe ver hij was, en dat hoeft ook niet." |
| 4 | De klas zegt de toestand voordat je klikt: zacht. |
| 5 | De klas zegt: fel. |

Een leerling verklaart daarna waarom kort bij zacht iets anders geeft dan kort bij uit. Tekenen en lezen van het plaatje komt volgende les.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft; anders doe je wat in de laatste kolom staat, met een extra opgave van hetzelfde soort.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Welk woord is een invoer en geen toestand? (dicht, open, duw) | C (duw) | 1 | Slide 8: kolommen zijn invoer, rijen zijn toestanden; geef een voorbeeld met een lift |
| 1b | 9 | Is "munt" een toestand van het draaihek? (ja of nee) | Nee | 1 | Herhaal: een toestand is wat het hek onthoudt, open of dicht; munt komt van buiten |
| 2 | 12 | Lamp uit, invoer kort, kort, kort, lang, kort | B (zacht) | 2 | Nog één rij samen, met de vinger op de tabel |
| 2b | 12 | Is "zacht" een overgang? (ja of nee) | Nee | 2 | Herhaal: een overgang is toestand plus invoer, en geeft de volgende toestand |
| 3 | 14 | Kluis leeg, invoer B, A, A, B, A | D (open) | 2 | Opdracht 1b klassikaal opnieuw |
| 4 | 16 | Twee rijen eindigen in half: wat doet een B daarna? | A (beide gaan open) | 3 | Slide 15 opnieuw, met dezelfde rijen en een B erachter |

Wat een fout antwoord betekent:

- Moment 1: A of B noemt iets wat het hek onthoudt, dus een toestand. D koppelt de woorden nog niet aan de tabel.
- Moment 1b, ja: de leerling ziet elke invoer als iets wat de machine onthoudt.
- Moment 2b, ja: de leerling noemt een toestand een overgang.
- Moment 2: A vergeet de laatste invoer. C telt de drukken in plaats van de toestand te volgen. D (kapot): er is voor elk vakje een uitkomst.
- Moment 3: B (half) stopt te vroeg of laat de B in half niets doen. A (leeg) zet bij elke B terug. C (kapot): er is voor elk vakje een uitkomst.
- Moment 4: B, C of D denkt dat de geschiedenis nog meetelt. Dat is de misconceptie van deze les.

**Slides 13 en 14, 6 minuten: werkblad opdracht 1, de kluis.**

- 1a, ik doe: A A B op het bord, met de vinger op de tabel en de drie zinnen van de lamp.
- 1b, wij doen: B A A. De klas zegt de toestanden, jij schrijft. Vraag: "Wat doet een B in leeg?" De kluis blijft leeg.
- 1c, jij doet: B A A B A. Eerst zelf op het werkblad, dan op het wisbordje (moment 3).

## Zelfstandig werken

**Slide 17, 10 minuten.** Begin pas als controle 3 en 4 goed gingen; doe anders eerst 1b klassikaal. Geen computer nodig.

Op de slide staat:

- Havo: opdracht 2, 3 en 5. Vwo: opdracht 3 en 4.
- De eerste twee minuten werk je alleen.
- Vast? Eerst je buur, dan ik.
- Lastig? Begin met 1b. Klaar? Opdracht 6.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 1d | De kortste code voor de kluis | in de les, 1 min. | in de les, 1 min. |
| 2 | De lamp: vier vragen | in de les, 3 min. | huiswerk |
| 3 | Het rolluik: tabel invullen en volgen | in de les, 4 min. | in de les, 4 min. |
| 4 | Kluis met code AAB: tabel invullen | extra | in de les, 5 min. |
| 5 | Uitleggen wat de toestand onthoudt | in de les, 2 min. | huiswerk |
| 6 | Een eigen apparaat bedenken | extra | extra |

Huiswerk: vwo ongeveer 5 minuten (opdracht 2 en 5). Wie bij controle 3 of 4 onder de 80% zat, begint met jou aan opdracht 1b. Vraag tijdens het rondlopen "Wat is je volgende stap?" (opdracht 2) of "Hoe controleer je dat?" (opdracht 3 en 4).

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur.

1. Een garagedeur heeft één knop; elke druk wisselt tussen open en dicht. Noem de toestanden en de invoer. (doel 1: open en dicht; drukken op de knop. Fout: de knop als toestand)
2. Een rolluik begint in het midden: op, op, neer, neer, neer. Waar staat het nu? (doel 2: onder)
3. Moet het rolluik onthouden hoe vaak je op "op" hebt gedrukt? Leg uit. (doel 3: nee, de stand is genoeg)

Noteer na de les per vraag het percentage goed. Is vraag 3 onder de 80%, begin de volgende les dan met een goed antwoord van een leerling en de kluis-demo van slide 15. Is vraag 2 onder de 80%, reken de rij van het rolluik dan samen uit.

**Slide 19, 1 minuut.** Vooruitblik: volgende les tekenen en lezen we het plaatje met de gele cirkel zelf.

## Differentiatie havo/vwo

- **Havo:** machines met twee of drie toestanden; tabellen aflezen en invullen (opdracht 1 tot en met 3) en uitleggen (opdracht 5).
- **Vwo:** de tabel voor een code van drie tekens (opdracht 4). De vraag is wat elke toestand onthoudt en waarom AAA geen eigen toestand nodig heeft: de aanloop naar B3.5.
- **Sneller klaar:** opdracht 6.
- **Meer steun nodig:** begin bij opdracht 1b en houd de vinger op de tabel.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Toestand | toestand | Wat de machine onthoudt van alles wat er gebeurd is | `dicht` of `open` bij het draaihek | De munt zelf |
| Invoer | invoer | Wat er van buiten binnenkomt | munt, duw, kort, lang | `open` |
| Overgang | overgang | Toestand plus invoer geeft de volgende toestand: één vakje in de tabel | `dicht` en munt geeft `open` | Een toestand zelf |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De machine onthoudt de hele rij invoer | Bij ronde 1 staat de hele rij op het bordje; B, C of D bij controle 4 | Ronde 2: één woord op het bordje | Slide 15: twee rijen die in dezelfde toestand eindigen | hypothese |
| Toestand en invoer zijn hetzelfde | A of B bij controle 1 | Wijs bij elke tabel rijen en kolommen aan | Nog een voorbeeld met een lift | hypothese |
| Dezelfde invoer geeft altijd dezelfde uitkomst | Zegt "kort is altijd zacht" | Vraag op slide 10 wat kort doet bij uit en bij zacht | Slide 11, klik 2: kort bij zacht geeft fel | hypothese |
| Een machine met twee toestanden kan weinig | Zegt bij opdracht 5 dat het hek moet tellen | Ronde 2: één woord was genoeg | Exit-ticket 3 en slide 15 | hypothese |
| Een toestand is een gebeurtenis | Noemt "munt" een toestand | Zeg steeds: de rij is de toestand, de kolom de invoer | Wijs rij en kolom in de tabel aan | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- De automaat op slide 6, 11 en 15 komt ook terug in B3.2 en B3.3. Slide 15 bedien je zelf, in het venster dat de klas ziet.
- Unplugged-alternatief: [Nooddienstregeling bij de spoorwegen](https://www.informaticaunplugged.nl/de-werkvormen/nooddienstregeling-bij-de-spoorwegen/) van Informatica Unplugged (TU Delft en Radboud Universiteit, CC BY-NC-SA 4.0, ongeveer 15 minuten): een kaart met treinverbindingen A en B als toestandsdiagram, voor doel 1. Haal de PowerPoint en het werkblad van de site.
