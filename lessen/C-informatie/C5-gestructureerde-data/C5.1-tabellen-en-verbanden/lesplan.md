# Lesplan C5.1: Databases: tabellen en hun verbanden

Sam verhuist naar Bunnik en de docent van wiskunde wisselt. In één grote cijferlijst moet je daarvoor veertien regels aanpassen, en als je er één vergeet klopt de lijst niet meer. Met drie tabellen zijn het er twee. De leerlingen ontdekken hoe een nummer in de ene tabel naar een rij in de andere wijst, en zoeken zo uit wie welk cijfer haalde, en voor welk vak.

| | |
| --- | --- |
| **Code** | C5.1 |
| **Domein** | C Informatie, subdomein C5 Gestructureerde data (met C3 Representeren) |
| **Eindtermen** | C5 (een informatiebehoefte vertalen in een zoekopdracht: eerst begrijpen hoe de gegevens in tabellen staan), C3 (gegevens representeren in een geschikte datastructuur: een tabel als lijst van dictionaries, en gegevens over verschillende dingen in verschillende tabellen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | C4.6 Compressie: bestanden kleiner maken (andere lessenreeks); in dit domein bouwt de les voort op C3.2 De beste vorm voor je gegevens kiezen |
| **Volgende les** | C5.2 SQL: gegevens opzoeken met SELECT en WHERE |
| **Voorkennis** | lijst van dictionaries, index en sleutel, `for` over een lijst (D1.13, D1.14, D1.16, D1.17: lijsten en dictionaries); gegevens in meer vormen, en een sleutel die voor elk ding anders is (C3.1, C3.2: representaties) |

Vandaag lezen de leerlingen alleen; een zoekopdracht (SQL) komt pas in C5.2. Gebruik de woorden **tabel**, **rij**, **kolom**, **cel**, **primaire sleutel** en **verwijzing**. Zeg "regel" bij de grote lijst van opdracht 1, en "rij" alleen bij een tabel. De officiële term "refererende sleutel" noem je één keer, maar toets je niet.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. in een tabel de rijen, de kolommen en de primaire sleutel **aanwijzen** (begrijpen). Je laat het zien door ze aan te wijzen en te zeggen waarom de primaire sleutel elke rij anders maakt.
2. **uitleggen** waarom gegevens over leerlingen, vakken en cijfers in aparte tabellen staan en niet in één grote lijst (begrijpen). Je laat het zien door op te schrijven welke tabel je aanpast als Sam verhuist, en waarom dat in één lijst meer werk is.
3. met een verwijzing de bijbehorende rij in een andere tabel **opzoeken** (toepassen). Je laat het zien door bij een cijfer op te schrijven wie het haalde en voor welk vak.

De doelen komen pas op slide 8: de klas telt eerst zelf hoeveel regels ze moet aanpassen en ontdekt dat een nummer de oplossing is.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 en 3 | Wisbordvraag over een lijst van dictionaries, overzicht van de unit | Schrijft een letter op |
| 0:04 | Ontdekken | 4 tot 7 | Verhuizing en nieuwe docent in één lijst, dan drie tabellen | Telt regels in tweetallen |
| 0:13 | Leerdoelen | 8 | Noemt de drie doelen | Luistert |
| 0:14 | Uitleg: tabel | 9 en 10 | Een tabel is een lijst van dictionaries | Schrijft een letter op |
| 0:19 | Uitleg: primaire sleutel | 11 en 12 | De kolom die elke rij anders maakt | Schrijft een letter op |
| 0:23 | Voordoen: verwijzing | 13 en 14 | Zoekt een cijfer op in drie stappen | Zegt mee, schrijft op |
| 0:29 | Begeleide inoefening | 15 | Cijfer 11 samen, cijfer 24 alleen | Werkblad opdracht 2 |
| 0:34 | Zelfstandig werken | 16 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:46 | Afsluiting | 17 en 18 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 13: 4 minuten. De ontdekking duurt langer, maar de tweetallen werken steeds tussendoor.

> **Loopt de les uit?** Laat klik 2 en 3 op slide 11 vallen en kort het zelfstandig werken in tot 8 minuten (opdracht 3 en 4a). De rest wordt huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Wat print `print(leerlingen[1]["woonplaats"])` bij een lijst van drie dictionaries? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (Utrecht).
- A (Zeist): de leerling telt de index vanaf 1.
- C (Noor): de leerling leest de sleutel niet.
- D (KeyError): de leerling ziet niet dat elke dictionary de sleutel `"woonplaats"` heeft.

Haken meer dan een paar leerlingen af, loop de code dan regel voor regel na, met de waarden hardop.

Vraag daarna, mondeling: "Je zet in een dictionary twee keer dezelfde sleutel. Wat gebeurt er?" Het tweede paar overschrijft het eerste. Dat heb je nodig bij de primaire sleutel.

**Slide 3, 1 minuut.** Het overzicht van de unit. Zeg: "Aan het eind van deze unit stel je een vraag aan een database. Vandaag de eerste stap: lezen hoe de gegevens erin staan." Noem de vier punten, zonder te klikken.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 4 tot 7 | Een feit hoort op één plek, en een nummer verbindt | Namen |
| 1 | 9 | Een tabel is een lijst van dictionaries: rij, kolom, cel | SQL |
| 2 | 11 | De primaire sleutel maakt elke rij anders | Samengestelde sleutels |
| 3 | 13 | Een verwijzing wijst naar een rij in een andere tabel | Opzoeken met één opdracht (JOIN) |

**Slides 4 tot 7, 9 minuten.** Zeg tot slide 9 niets over "primaire sleutel" of "verwijzing". Het woord tabel mag.

1. Slide 4: deel alleen het blad met opdracht 1 uit. Werkblad opdracht 1a in tweetallen: "Sam verhuist naar Bunnik. Bij welke regels pas je de woonplaats aan?"
2. Slide 5: klik 1 toont de vier regels van Sam, klik 2 de tien regels van docent Smit. Samen 14. Vraag: "Wat gebeurt er als je er één vergeet?" Laat een leerling zeggen dat de lijst zichzelf dan tegenspreekt.
3. Slide 6: dezelfde school in drie lijsten. Sam en Wiskunde staan er nog maar één keer in. Vraag in tweetallen: "Hoe weet je dan welk cijfer bij wie hoort?"
4. Slide 7: een leerling zegt de ontdekking in eigen woorden: een nummer wijst naar de juiste rij.

Helpende vragen: "Wat staat hier steeds opnieuw?" en "Wat zou je in plaats daarvan in de cijferlijst zetten?"

Op slide 9 deel je de rest van het werkblad uit. Daar zet je de tabel naast de lijst van dictionaries uit D1.17: een rij is een dictionary, een kolom is een sleutel. Op slide 11 noem je de sleutel uit C3.2 die voor elk ding anders moet zijn.

## Voordoen (hardop denken)

**Slide 13, 4 minuten.** Je zoekt cijfer 1 op, één klik per denkstap.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Ik pak cijfer 1, een 6,5. Ik zie geen naam, wel twee nummers: leerling_id is 1 en vak_id is 1." |
| 2 | "Ik zoek leerling_id 1 op in de tabel leerlingen, in de kolom met de primaire sleutel. Daar staat het één keer: Sam." |
| 3 | "Hetzelfde voor vak_id 1 in vakken: Wiskunde. Het cijfer is van Sam, voor Wiskunde." |

Zeg daarna de regel, en laat de klas hem één keer meezeggen: "Nummer pakken, het nummer zoeken in de primaire sleutel van de andere tabel, de rij lezen." Pas hier noem je het woord verwijzing. Sluit af met moment 3 op het wisbordje: "Is `cijfer_id` in de tabel `cijfers` een verwijzing naar een andere tabel, ja of nee?" (Nee: `cijfer_id` is de primaire sleutel van `cijfers`; `leerling_id` en `vak_id` zijn de verwijzingen.) Haakt iemand af, doe dan cijfer 17 voor met de klas als koor.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 10 | leerlingen heeft 8 rijen en 4 kolommen: hoeveel waarden? | D (32) | 1 | Teken een rooster van 2 bij 3 op het bord |
| 2 | 12 | Waarom is leerling_id in cijfers geen primaire sleutel? | A (Sam heeft meer cijfers) | 1 | Slide 11, klik 2 en 3: welke waarden zijn dubbel? |
| 3 | 13 | Is `cijfer_id` in `cijfers` een verwijzing, ja of nee? | Nee | 3 | Wijs de drie kolommen van `cijfers` aan: één primaire sleutel, twee verwijzingen |
| 4 | 14 | Cijfer 17: leerling_id 7, vak_id 2. Wie en welk vak? | C (Ravi, Engels) | 3 | Slide 13 opnieuw met cijfer 17 |
| 5 | 15 | Cijfer 24: wie en welk vak? | Ravi, Informatica | 3 | Zoek samen cijfer 6 op |

Wat een fout antwoord betekent:

- Moment 1, A of B: het aantal rijen of kolommen genoemd. C (12): opgeteld in plaats van vermenigvuldigd.
- Moment 2, B: denkt dat een getal geen primaire sleutel kan zijn. Wijs op leerling_id in leerlingen: ook een getal, en daar wel de primaire sleutel. C: zoekt een naam. D: vraag wat "sleutel" betekent.
- Moment 3, ja: de leerling ziet elk id-nummer als een verwijzing. Vraag: "Naar welke andere tabel zou `cijfer_id` wijzen?"
- Moment 4, A of D: de verkeerde rij in vakken. B (Noor): het vak_id opgezocht in leerlingen.
- Moment 5, Ravi en Engels: bij cijfer 17 gekeken. Een andere naam: de verkeerde rij in cijfers.

Doel 2 controleer je in werkblad opdracht 1c en in het exit-ticket, want de redenering heeft een zin nodig.

**Slide 15, 5 minuten: werkblad opdracht 2.** Cijfer 1 staat al ingevuld. Cijfer 11 doe je samen: de klas zegt de drie stappen, jij klikt. Vraag wie twijfelt: "Welk nummer pak je eerst, en in welke tabel zoek je dat op?" Cijfer 24 doet iedereen alleen, daarna moment 5 op het wisbordje.

## Zelfstandig werken

**Slide 16, 12 minuten, op papier.** Begin pas als moment 4 en 5 goed gingen. Anders doe je eerst cijfer 6 en 13 klassikaal.

De slide noemt per route wat in de les gebeurt. De eerste twee minuten werkt iedereen alleen; daarna eerst een hint, dan de buur, dan jij. Wie klaar is, maakt opdracht 6 (computer nodig, behalve 6d).

Huiswerk, ongeveer 10 minuten, zonder computer: havo 4d, vwo 5c. Ook wat in de les niet af kwam, hoort erbij.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 1 | Eén grote lijst aanpassen | samen (slide 4 en 5) | samen (slide 4 en 5) |
| 2 | Een cijfer opzoeken | samen | samen |
| 3 | Zelf opzoeken | in de les | b en c in de les, a vervalt |
| 4 | Een bibliotheek ontwerpen | a tot en met c in de les, d huiswerk | a tot en met c in de les |
| 5 | Wat gaat er mis? | overslaan | a en b in de les, c huiswerk, d extra |
| 6 | Opzoeken met Python | extra | extra |

Wie bij moment 4 of 5 fout zat, begint met jou aan 3a. Loop daarna eerst langs wie twijfelde. Vraag "Hoe controleer je dat de nummers kloppen?" of "Wat is je volgende stap?".

## Afsluiting (exit-ticket)

**Slide 17, 3 minuten.** Vier vragen op een briefje met naam, inleveren bij de deur:

1. Wat is de primaire sleutel van vakken? (doel 1, vak_id)
2. Sam verhuist. Welke tabel pas je aan, en hoeveel rijen? (doel 2, leerlingen, één rij)
3. Een cijfer heeft leerling_id 4 en vak_id 3. Wie en welk vak? (doel 3, Yara en Informatica)
4. Wat snap je nog niet helemaal?

Na de les: per vraag goed … %. Heeft minder dan 80% vraag 3 goed, laat de klas aan het begin van C5.2 eerst nog een cijfer opzoeken. Heeft minder dan 80% vraag 2 goed, laat dan slide 6 nog eens zien.

**Slide 18.** Vooruitblik: hoe vraag je dit aan de computer? Dat is C5.2.

## Differentiatie havo/vwo

- **Havo:** opdracht 3 en 4: een bibliotheek ontwerpen met drie tabellen, primaire sleutels en verwijzingen.
- **Vwo:** daarnaast opdracht 5: hoeveel rijen je aanpast, wat er mis is met een verwijzing naar een verwijderde rij, en waarom een sleutel uniek is en een verwijzing niet. Dat bereidt H1.6 (sleutels en regels in een database) voor.
- **Sneller klaar:** opdracht 6, opzoeken met Python.
- **Meer steun nodig:** opdracht 2 en 3a nog een keer met het kader ernaast; bij opdracht 4 alleen a en b.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Tabel | tabel | Gegevens over één soort ding, in rijen en kolommen | `leerlingen`: 8 rijen, 4 kolommen | De grote lijst van opdracht 1 |
| Primaire sleutel | primaire sleutel | De kolom waarvan elke waarde maar één keer voorkomt | `leerling_id` in `leerlingen` | `leerling_id` in `cijfers`, of `klas` |
| Verwijzing | verwijzing | Een kolom met nummers die wijzen naar de primaire sleutel van een andere tabel | `vak_id` in `cijfers` | `cijfer_id` in `cijfers` |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een naam of nummer dat in het voorbeeld uniek lijkt, is een goede primaire sleutel | Kiest voornaam of titel | Laat bij slide 11 voorspellen: wat als er een tweede Sam komt? | Slide 11, klik 3 | [Abdelaziz e.a. (2025)](https://doi.org/10.3389/feduc.2025.1554089), misconceptie 7 (§3.1) |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling. Print opdracht 1 op een eigen blad, dan verklappen de drie tabellen niets.
- Per leerling een wisbordje met stift en een briefje voor het exit-ticket. In de les is geen computer nodig.
- Voor opdracht 6: `schooldb.sql` (de schooldatabase in SQLite: `leerlingen` 8 rijen, `vakken` 4 rijen, `cijfers` 24 rijen) en `schooldata.py` (leest een tabel als lijst van dictionaries), allebei bij de bestanden van deze les. Er staan geen echte leerlingen in.
- Op de slides staat een deel van de cijfertabel (8 van de 24 rijen); de hele tabel staat op het werkblad.
- Wie later met een programma in de browser wil werken: sqliteonline.com of de gratis app DB Browser for SQLite (bron: DB Browser for SQLite (sqlitebrowser.org); SQLite Online (sqliteonline.com), https://sqlitebrowser.org/, geraadpleegd 2026-12-08). Controleer vooraf of ze op de schoolcomputers werken; niets in deze les hangt ervan af.
