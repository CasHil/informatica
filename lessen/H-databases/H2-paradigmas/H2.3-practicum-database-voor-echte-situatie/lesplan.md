# Lesplan H2.3: Practicum: een database voor een echte situatie

Repaircafé De Schroef wil weten wie wat heeft gerepareerd. Je leerlingen bouwen in tweetallen de database, in drie stappen die jij aftekent. Eerst testen ze hun model op papier: kun je met een vinger van elke vraag naar het antwoord lopen? Een gat vind je zo in een minuut. Daarna maken ze de tabellen, vullen ze die en beantwoorden ze de vragen met SQL.

| | |
| --- | --- |
| **Code** | H2.3 |
| **Domein** | H Databases, subdomein H2 Databaseparadigma's (keuzethema); sluit het relationele pad van H1 af |
| **Eindtermen** | H1 (een informatiemodel opstellen voor een eenvoudige praktische situatie en daarmee een database definiëren; deze les: het hele pad van vragen via model en regels naar een werkende, geteste database), met C5 als voorkennis; H2 (naast het relationele paradigma minstens één ander paradigma beschrijven en afwegen; deze les: het relationele paradigma in de praktijk, als basis voor de afweging in H2.4) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten; practicumles, in tweetallen, op de computer |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | H2.2 Welke soort database past bij welke toepassing? |
| **Volgende les** | H2.4 Eindopdracht: je eigen database ontwerpen en bouwen |
| **Voorkennis** | entiteit, attribuut, verband, veel-op-veel (H1.1); ER-diagram met 1 en N (H1.2); van model naar tabellen en de tussentabel (H1.3); een lijst normaliseren (H1.4); `CREATE TABLE`, `INSERT INTO`, foutmeldingen lezen (H1.5); `NOT NULL`, `REFERENCES`, de volgorde van vullen en de drie meldingen (H1.6); `SELECT`, `JOIN`, `COUNT` en `GROUP BY` (C5.2 tot en met C5.4 en C5.3) |

**De kern van de les.** Elk tweetal bouwt de database van een repaircafé, van verhaal tot bewezen werkende vragen. Alle stof komt uit H1 en C5; nieuw is de volgorde: eerst de vragen, dan het model, dan pas de database. Het practicum telt niet voor een cijfer en is de oefening voor de eindopdracht H2.4.

| Mijlpaal | Wat | Duur | Wie tekent af |
| --- | --- | --- | --- |
| 1 | Het model op papier, met de vragentest | 8 min | docent |
| 2 | De database draait: tabellen met regels, rijen geladen | 11 min | het buurtweetal |
| 3 | De regels bewezen met drie foute rijen, en vraag 1 beantwoord | 7 min | docent |

**Nieuwe woorden.** **Vragentest**: je volgt elke vraag als pad door het model, en waar het pad stopt, mist iets. **Pad**: de tabellen die een vraag nodig heeft, in volgorde, met een verwijzing tussen elke twee. Nieuw als gewoonte, niet als stof: een `SELECT` bouwen uit een pad, met eerst `FROM`, dan een `JOIN` per stap, en `SELECT` als laatste.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een model **testen** met de vragen die de database moet beantwoorden (toepassen). Je laat het zien door per vraag het pad op te schrijven en te zeggen welke verwijzing ontbreekt (mijlpaal 1 en exit-ticket 1);
2. een database met regels **bouwen**: tabellen met `NOT NULL` en `REFERENCES`, rijen in de goede volgorde, en met foute rijen laten zien dat de regels werken (creëren). Je laat het zien door `tabellen.sql` en `rijen.sql` zonder fout te laden en bij drie foute rijen de regel te noemen (mijlpaal 2 en 3, exit-ticket 2);
3. een pad **omzetten** in een `SELECT` met één `JOIN` per stap (toepassen). Je laat het zien door de `JOIN`-regels van een pad te schrijven (controle 2, mijlpaal 3 en exit-ticket 3).

Waarom dit ertoe doet: een gat in het model vind je op papier in een minuut, in een gevulde database kost het een uur. De doelen komen op slide 5, na de ontdekking.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over veel-op-veel (H1.3) | Schrijft een letter op |
| 0:03 | Ontdekken | 3 en 4 | Het kantinemodel en drie vragen | Voorspelt J of N, zegt wat ontbreekt |
| 0:08 | Leerdoelen | 5 | Noemt de drie doelen | Luistert |
| 0:09 | Casus en route | 6 en 7 | De vragen van het café, de drie mijlpalen | Kiest in koor de vorm |
| 0:11 | Voordoen | 8 | Bouwt hardop een `SELECT` uit een pad | Vult opdracht 2 in |
| 0:15 | Controle 2 en 3 | 9 en 10 | Aantal `JOIN`s, wij doen, de vragentest zonder plaatje | Schrijft een letter op |
| 0:18 | Mijlpaal 1 | 11 | Loopt rond, tekent af, deelt het namenblad uit | Model op papier, vragentest |
| 0:26 | Controle 4 | 12 | De volgorde van de rijen; computers aan | Schrijft een letter op |
| 0:28 | Mijlpaal 2 | 13 | Helpt bij foutmeldingen | Schrijft `tabellen.sql`, laadt de rijen |
| 0:39 | Mijlpaal 3 | 14 | Tekent af met een vraag aan beide leerlingen | Drie foute rijen, vraag 1 |
| 0:46 | Afsluiting | 15 en 16 | Exit-ticket, huiswerk, vooruitblik | Vult het briefje in |

Een practicumles wijkt af van de gewone lesopbouw: de instructie duurt 18 minuten, de rest werken de tweetallen. Het langste stuk uitleg achter elkaar is slide 6 tot en met 8: 6 minuten, waarin de klas meedoet.

> **Loopt de les uit?** Sla controle 3 (slide 10) over. Laat bij mijlpaal 3 alleen de drie foute rijen doen; vraag 1 wordt huiswerk. Sla mijlpaal 1, controle 4 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Een lid leent veel boeken, een boek wordt door veel leden geleend. Waar komt die koppeling?

- Goed: B (een tussentabel met twee verwijzingen), zoals `uitleningen` in H1.3.
- A of C: wil meer waarden in één cel of herhaalt rijen (H1.4).
- D: kent de tussentabel nog niet. Wijs op `uitleningen`.

Vraag daarna mondeling: "Wat doet `GROUP BY` in een vraag met `COUNT`?" (C5.3: één regel per waarde, met de telling erbij). Weet de klas het niet meer, schrijf dan `SELECT klas, COUNT(*) FROM leerlingen GROUP BY klas` op het bord en lees het voor. Je hebt het nodig bij mijlpaal 3.

## Uitleg in kleine stappen

Er komt geen nieuwe SQL bij, wel twee nieuwe ideeën.

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 en 4 | Test een model met de vragen: volg het pad, en waar het stopt, mist iets | De rijen zelf testen |
| 1 | 8 | Een pad met n tabellen wordt `FROM` plus n min 1 `JOIN`s; `SELECT` schrijf je als laatste | `LEFT JOIN`, subvragen |

Niet in deze les: andere paradigma's (die komen in de verantwoording van H2.4) en een eigen situatie kiezen (ook H2.4). Vraagt iemand "had dit niet in een document gekund?", zeg dan: "Schrijf het op. Volgende les is dat je verantwoording."

**Slide 3, 4 minuten, werkblad opdracht 1.** "Daan heeft een model voor de kantine gemaakt. Kan het de drie vragen aan?" Bij elke vraag schrijft iedereen eerst J of N op het wisbordje; pas daarna klik je.

1. Klik 1 en 2: vraag 1, het pad loopt van leerlingen naar bestellingen. Ja.
2. Klik 3 en 4: vraag 2, het pad stopt bij het vraagteken. Nee.
3. Klik 5 en 6: vraag 3, het pad komt tot bestellingen en stopt. Nee.
4. Vraag: "Wat ontbreekt, en in welke tabel?" Laat twee leerlingen antwoorden. Klik 7: `broodje_id` in `bestellingen`.

Zegt iemand bij vraag 2 "het broodje staat toch in het model"? Het broodje wel, maar niet bij welke bestelling het hoort.

**Slide 4, 1 minuut.** Vraag: "Wie had dit gezien voordat er iets gebouwd was?" Noem dan het idee: de vragentest. Pas het meteen toe met controle 1b: "Je kijkt of de rijen kloppen als de database al gevuld is. Is dat een vragentest, ja of nee?" Goed: nee, de vragentest is voor je bouwt.

**Slide 6, 1 minuut.** Laat de klas in koor de vorm kiezen met de drie vragen van H2.2: alle reparaties hebben dezelfde zes gegevens, het café telt vaak, en een tegenspraak maakt een telling fout. Dus: tabellen met regels. Lees het verhaal niet voor; de tweetallen lezen het bij mijlpaal 1.

**Slide 7, 1 minuut.** De drie mijlpalen. Typer en meelezer wisselen bij elke mijlpaal. Havo krijgt een sjabloon voor `tabellen.sql`, vwo schrijft het zelf.

## Voordoen (hardop denken)

**Slide 8, 4 minuten, werkblad opdracht 2.** De vraag is: welke leerling bestelde welk broodje? Het pad is leerlingen, bestellingen, broodjes. Eén klik per gedachte:

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Ik begin niet links. Ik zoek de tabel met de verwijzingen: bestellingen heeft `leerling_id` en `broodje_id`. Dat is het midden van het pad. `FROM bestellingen`." |
| 2 | "Eerste stap: naar leerlingen. Links van `=` de kolom die wijst, rechts de sleutel waar hij naartoe wijst. Allebei met de tabelnaam ervoor." |
| 3 | "Tweede stap: naar broodjes, met `broodje_id`. Twee stappen, twee `JOIN`s." |
| 4 | "Nu pas `SELECT`, bovenaan. Ik weet welke tabellen er zijn, dus ik kies wat ik wil zien: de naam en het broodje." |
| 5 | "Vijf bestellingen, vijf regels. Klopt: Noor bestelde twee keer hummus." |

Sluit af met: "Een pad met n tabellen heeft n min 1 `JOIN`s." De klas past daarna zelf de `SELECT` aan, zodat de datum van de bestelling ook verschijnt (opdracht 2c). Haakt iemand af, teken het pad dan met pijlen op het bord en laat die leerling de volgende regel zeggen.

**Slides 9 en 10, 3 minuten.** Controle 2 op slide 9 (1 minuut), dan wij doen (1 minuut) en controle 3 en 3b op slide 10 (1 minuut). Bij wij doen schrijft de klas samen op het wisbordje de eerste regel van het pad met vier tabellen. Vraag: "Welke tabel heeft de verwijzingen?" Goed: `FROM reparaties`, de tabel in het midden.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft; anders volgt de actie uit de laatste kolom.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 3 | Kan dit model vraag 1, 2 en 3 aan? | J, N, N | 1 | Niets: dit is de ontdekking |
| 1b | 4 | Mondeling: je kijkt of de rijen kloppen in een gevulde database. Is dat een vragentest, ja of nee? | Nee (de vragentest is voor je bouwt) | 1 | Slide 4: "Een gat op papier kost een minuut" |
| 2 | 9 | Pad met vier tabellen: hoeveel `JOIN`s? | C (3) | 3 | Slide 8, klik 3, en hardop tellen: een `JOIN` per stap |
| 3 | 10 | Welke vraag kan dit model niet aan? | D (de prijs) | 1 | Vraag C samen: welke kolommen heeft de vraag nodig? |
| 3b | 10 | Mondeling: `bestellingen` heeft maar één verwijzing, naar `klanten`. Is dat een tussentabel, ja of nee? | Nee (een tussentabel heeft twee verwijzingen) | 2 | Teken `reparaties` met twee pijlen, naar bezoekers en vrijwilligers |
| 4 | 12 | In welke volgorde vul je de rijen? | A (tafels, vrijwilligers, bezoekers, reparaties) | 2 | Pijlen op het bord: eerst waar naar gewezen wordt (H1.6) |

Wat een fout antwoord betekent:

- Moment 1b, ja: de leerling houdt elke controle voor een vragentest. Moment 3b, ja: de leerling ziet elke verwijzing als tussentabel.
- Moment 2, D: telt de tabellen in plaats van de stappen. B: telt de eerste stap niet mee. A: denkt dat alles in één `JOIN` kan.
- Moment 3, A, B of C: kijkt niet naar de kolommen. Alleen bij D ontbreekt een kolom: er staat nergens een prijs.
- Moment 4, B: de volgorde van weggooien. C: vult `reparaties` vóór `vrijwilligers`. D: vult `vrijwilligers` vóór hun tafel.

**Mijlpaal 1, slide 11, 8 minuten, werkblad opdracht 3.** Geen computers. Teken af als:

1. er vier entiteiten zijn (tafel, vrijwilliger, bezoeker, reparatie), elk met een sleutel;
2. elke lijn een 1 en een N op de goede plek heeft;
3. de drie paden doorlopen;
4. voorwerp, datum en uitkomst bij de reparatie staan.

Vraag bij het aftekenen: "Welk pad loopt vraag 3?" (reparaties, vrijwilligers, tafels) en "Waarom staat de tafel niet bij de reparatie?" (via de vrijwilliger ken je de tafel al, H1.4). Een model dat anders is maar klopt, laat je staan, zolang het tweetal bij mijlpaal 2 de namen van het namenblad gebruikt.

| Je ziet | Je vraagt |
| --- | --- |
| De 1 en de N omgekeerd (N bij de tafel) | "Hoeveel vrijwilligers heeft één tafel? En hoeveel tafels één vrijwilliger?" |
| De verwijzing naar de vrijwilliger in `tafels` | "Kan een tafel dan twee vrijwilligers hebben?" |
| `naam` als sleutel van bezoekers | "Wat als er twee Sams komen?" (H1.2) |
| De tafel ook bij `reparaties` | "Staat dit feit al ergens anders?" (H1.4) |
| De uitkomst als eigen entiteit | "Is dat een soort ding of een waarde?" Beide kan, als het tweetal de namen van het namenblad houdt |

Geef bij het aftekenen het **namenblad** (laatste bladzijde van het werkblad); eerder niet, want het verraadt het model. Je haalt niet alle tweetallen in 8 minuten: om 0:26 krijgt iedereen het namenblad, en wie je nog niet zag, loop je tijdens mijlpaal 2 langs.

**Mijlpaal 2, slide 13, 11 minuten, werkblad opdracht 4.** De computers gaan al aan tijdens controle 4. Havo vult `tabellen_sjabloon.sql` in, vwo schrijft `tabellen.sql` zelf. Het buurtweetal typt `nieuw`, `@tabellen.sql`, `@rijen.sql` en `tabellen`, leest de verwijzingen voor en tekent af. Geeft `rijen.sql` een fout als "no such column", dan passen ze `tabellen.sql` aan, niet `rijen.sql`.

| Je ziet | Je vraagt |
| --- | --- |
| `table vrijwilligers has no column named naam` bij `@rijen.sql` | "Wat staat in het namenblad, en wat heb jij getypt?" Pas `tabellen.sql` aan, typ `nieuw`, begin opnieuw |
| `table tafels already exists` | "Wat doet `nieuw`?" |
| `UNIQUE constraint failed` bij `@rijen.sql` | `rijen.sql` is al een keer geladen: `nieuw`, dan opnieuw |
| `FOREIGN KEY constraint failed` bij `@rijen.sql` | "Staat die tafel in `tafels`?" Let op hoofdletters |
| `tabellen` toont geen pijlen | "Welke kolommen wijzen naar een andere tabel?" (`REFERENCES` vergeten) |

**Mijlpaal 3, slide 14, 7 minuten, werkblad opdracht 5a en 5b.** Eerst voorspellen welke melding komt, dan typen. Daarna vraag 1. Teken af met een vraag aan elke leerling: "Welke regel hield deze rij tegen?" en "Waarom staat er `GROUP BY`?"

| Je ziet | Je vraagt |
| --- | --- |
| Een foute rij die wel lukt | "Staat `PRAGMA foreign_keys = ON` aan?" In `bouw.py` wel; in een ander programma controleren |
| Vraag 1 met `COUNT(*)` en een kolom, zonder `GROUP BY` | "Hoeveel rijen verwacht je?" Zes, één per bezoeker |
| Vraag 1 zonder `JOIN`, alleen met `bezoeker_id` | "Wie is bezoeker 1? Kan een lezer dat weten?" |
| Vraag 1 goed, de rest nog niet | Niets: vraag 2 en 3 zijn huiswerk |

## Zelfstandig werken

Het practicum is het zelfstandig werken: 26 minuten in drie mijlpalen. Begin pas als controle 3 goed ging, en mijlpaal 2 pas na controle 4. Vertel bij slide 11:

- Wat: mijlpaal 1, daarna 2 en 3. De slides tonen steeds de stappen.
- Hoe: in je tweetal, typer en meelezer. De eerste twee minuten zonder hulp. Hulp: eerst je partner, dan de docent.
- Klaar: bedenk een vierde vraag voor het café en volg zijn pad door het model.

| Opdracht | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- |
| 3 | Het model en de vragentest (mijlpaal 1) | in de les | in de les | 8 |
| 4a | De volgorde van de rijen | in de les | in de les | 1 |
| 4b | `tabellen.sql` | met het sjabloon | zelf | havo 6, vwo 8 |
| 4c | Bouwen en controleren (mijlpaal 2) | in de les | in de les | 3 |
| 5a | Drie foute rijen | in de les | in de les | 3 |
| 5b | Vraag 1 | met puntjes | zelf | 4 |
| 5c en 5d | Vraag 2 en 3 | thuis | thuis | |
| 6 | `CHECK` en de tabel `helpers` | niet | thuis | |

Voor vwo is mijlpaal 2 krap. Wat niet af is, wordt huiswerk; wie mijlpaal 2 niet haalt, doet mijlpaal 3 thuis.

**Huiswerk.** Havo: opdracht 5c en 5d, ongeveer 25 minuten, met computer. Vwo: opdracht 5c, 5d en 6, ongeveer 40 minuten. Zonder computer schrijft de leerling de SQL op papier. Wie een mijlpaal niet haalde, maakt die eerst af.

Loop eerst langs de tweetallen die bij controle 2, 3 of 4 een fout antwoord hadden. Haalt bijna niemand mijlpaal 2, doe dan `nieuw` en `@tabellen.sql` klassikaal met één tweetal aan het toetsenbord.

## Afsluiting (exit-ticket)

**Slide 15, 3 minuten.** Drie vragen op een briefje met naam; ze staan ook op het werkblad.

1. Model `klanten`, `bestellingen`, `producten`, en de vraag "Welke klanten kochten een fietsbel?" Wat ontbreekt? (doel 1; de verwijzing `product_id` in `bestellingen`)
2. In welke volgorde vul je de drie tabellen? (doel 2; `klanten` en `producten` eerst, `bestellingen` als laatste)
3. Schrijf de twee `JOIN`-regels voor het pad reparaties, vrijwilligers, tafels. (doel 3; `JOIN vrijwilligers ON reparaties.vrijwilliger_id = vrijwilligers.vrijwilliger_id` en `JOIN tafels ON vrijwilligers.tafel = tafels.tafel`)

Na de les: vraag 1 goed … %, verwijzing in `klanten` … %. Vraag 2 goed … %, `bestellingen` eerst … %. Vraag 3 goed … %, kanten omgedraaid … %. Heeft minder dan 80% vraag 1 of 3 goed, loop in H2.4 dan eerst langs die leerlingen.

**Slide 16, 1 minuut.** Volgende les is de eindopdracht: dezelfde stappen, nu alleen, met een eigen situatie en een verantwoording. Zeg wat het huiswerk is.

## Differentiatie havo/vwo

- **Havo:** `tabellen_sjabloon.sql` met puntjes op de plekken van de regels, en vraag 1 met puntjes. Bij het aftekenen vraag je: welke regel bewaakt dit?
- **Vwo:** `tabellen.sql` en de vragen zelf schrijven. Opdracht 6: een `CHECK` op de uitkomst, en een tussentabel als twee vrijwilligers aan één reparatie werken.
- **Sneller klaar:** een vierde vraag voor het café bedenken en zijn pad volgen. Past hij niet, wat moet er dan bij?
- **Meer steun nodig:** alleen mijlpaal 1 en 2 in de les, met het sjabloon en het model van het bord. Mijlpaal 3 wordt huiswerk.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Een vraag door het model volgen | vragentest | Voor je bouwt, volg je elke vraag door het model | Het pad leerlingen, bestellingen, broodjes | De rijen controleren als de database gevuld is |
| De tabellen die een vraag nodig heeft | pad | De tabellen in volgorde, met een verwijzing tussen elke twee | reparaties, vrijwilligers, tafels | Alle tabellen van het model |
| Een tabel die twee andere koppelt | tussentabel | Een tabel met twee verwijzingen en de gegevens van de combinatie | `reparaties` tussen bezoekers en vrijwilligers | Een tabel met één verwijzing |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Elk feit mag in elke tabel (je weet niet in welke tabel een gegeven hoort, vooral bij een gegeven van een koppeling) | De tafel ook in `reparaties` | Vraag bij het aftekenen: "Waarom staat de tafel niet bij de reparatie?" (mijlpaal 1) | "Staat dit feit al ergens anders?" (H1.4) | [Abdelaziz e.a. (2025)](https://doi.org/10.3389/feduc.2025.1554089), misconceptie 3 en 4 (16–33% van 200 studenten zet gegevens van een verband in de verkeerde tabel of kiest een verkeerd schema) |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling, met het namenblad op de laatste bladzijde (afknippen).
- Slide 3, 7, 8, 11, 13 en 14 hebben een eigen beeld. Bedien ze in het venster dat de klas ziet, niet in de presentatorweergave.
- Per tweetal een computer met Python 3.11 of nieuwer en een map met `bouw.py`, `rijen.sql` (3 tafels, 5 vrijwilligers, 6 bezoekers, 14 reparaties) en `tabellen_sjabloon.sql`. Test vooraf op één computer: `python3 bouw.py`, dan `nieuw`, `@tabellen.sql` (je eigen ingevulde `tabellen_sjabloon.sql`) en `@rijen.sql`.
- De meldingen komen uit SQLite 3.55; oudere versies kunnen andere woorden gebruiken, de oorzaak is dezelfde. Gebruik je DB Browser for SQLite of een online tool, controleer dan dat verwijzingen aanstaan; anders werkt controle 4 en mijlpaal 3 niet.
- Wisbordjes en stiften, A3 of kladpapier voor het model, briefjes voor het exit-ticket, een pen om af te tekenen, en de lijst met tweetallen bij de deur.
