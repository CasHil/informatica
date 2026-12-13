# Lesplan N2.6: Zo werkt RSA

| | |
| --- | --- |
| **Code** | N2.6 |
| **Domein** | N Security (keuzethema), subdomein N2 Maatregelen |
| **Eindtermen** | N2 (keuzes voor technische maatregelen verantwoorden: hier waarom een publieke sleutel veilig is en hoe het slot uit getallen is gemaakt) |
| **Niveau** | alleen vwo; havo slaat deze les over. In het zelfstandig werken is er een basisroute en een verdiepingsroute |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | N2.5 Eindopdracht: analyse en advies voor een echte toepassing (de laatste hv-les van het thema); inhoudelijk leunt deze les op N2.2 en N2.3 |
| **Volgende les** | geen in het thema (N1.6 is de andere vwo-les; die staat los van deze) |
| **Voorkennis** | het open slot en de private sleutel, het kistje dat alleen Sam kan openen (E2.2, N2.2); de rest bij deling `%` en machtsverheffen `**` (D1.4); `while` (D1.7); `for` over een tekst (D1.15); een functie met `return` (D1.11); een lijst met `append` (D1.13) en een dictionary (D1.16), alleen opdracht 2 en 5; de woorden activum, kwetsbaarheid, bedreiging en risico uit N1.1 en N1.5, alleen op slide 16 |

**Overdracht.** N2.2 gaf het sleutelpaar: heen makkelijk, terug moeilijk, behalve met de valdeur. Deze les laat de echte som zien: twee priemgetallen vermenigvuldigen is makkelijk, ontbinden is moeilijk, en p en q (en dus d) zijn de valdeur. De handtekening uit N2.3 komt terug in opdracht 6 (extra), met d en e omgedraaid. De grens van RSA zeg je op slide 16 in de woorden van N1.1 en N1.5. Wie in E2.2 de Diffie-Hellman met `% 23` deed, kent de klok al; de les werkt ook zonder.

**Niet in deze les:** het bewijs (de stelling van Euler), het uitgebreide algoritme van Euclides, grote priemgetallen vinden (Miller-Rabin), opvulling (OAEP), lange teksten versleutelen en elke aanval behalve ontbinden.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. **uitleggen** waarom n en e openbaar mogen zijn (begrijpen): wie d wil vinden, moet n ontbinden, en dat kost bij grote getallen te veel werk. Hij schrijft dat op in twee zinnen;
2. met `pow(m, e, n)` **versleutelen** en met `pow(c, d, n)` **ontsleutelen** (toepassen). Hij rekent de uitkomst van beide uit;
3. met p, q en e de private sleutel d **uitrekenen** (toepassen): `phi = (p - 1) * (q - 1)` en d waarvoor `e * d % phi == 1`. Hij schrijft n, phi en d op voor een nieuw paar priemgetallen.

Waarom dit ertoe doet: wie weet hoe het slot uit getallen is gemaakt, ziet waarom het veilig is en waar niet. Dat is de redenering waarmee je een maatregel verantwoordt.

De doelen komen op slide 6, na de ontdekking, omdat doel 1 de ontdekking verklapt.

Vaste woorden: **n** (de klok, p maal q), **e** (hoort bij het slot), **d** (de private sleutel), **p en q** (de priemgetallen), **phi** (uitspraak "fie": (p - 1) maal (q - 1)), **m** (de letter als getal, A is 1), **c** (het versleutelde getal), **open slot** (n en e samen), **ontbinden** (een getal schrijven als product van priemgetallen).

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2, 3 | Twee wisbordvragen: het slot (controle 1) en `%` (controle 2) | Schrijft een letter, steekt op |
| 0:04 | Ontdekken | 4 | Twee opdrachten voor twee helften van de klas, timer van 2 minuten | Kant A vermenigvuldigt, kant B ontbindt |
| 0:07 | Ontdekken | 5 | Laat voorspellen en klikt dan door | Voorspelt het aantal pogingen per rij |
| 0:12 | Leerdoelen | 6 | Noemt de doelen en het waarom | Luistert |
| 0:13 | Uitleg stap 1 | 7 | Voorspelrij: `m ** e % n` | Rekent mee, schrijft een gok |
| 0:17 | Controle van begrip | 8 | Wisbordvraag (controle 3) | Rekent, schrijft, steekt op |
| 0:19 | Voordoen, uitleg stap 2 | 9 | Speelt de computer bij versleutelen en ontsleutelen | Kijkt, voorspelt klik 6 |
| 0:24 | Controle van begrip | 10 | Wisbordvraag (controle 4) | Schrijft, steekt op |
| 0:26 | Voordoen, uitleg stap 3 | 11 | Speelt de computer bij het uitrekenen van d | Kijkt, zegt de lus mee |
| 0:31 | Controle van begrip | 12 | Wisbordvraag (controle 5) | Schrijft, steekt op |
| 0:33 | Begeleide inoefening | 13 | Werkblad 1a (ik), 1b (wij), dan controle 6 (jij) | Rekent n, phi en d uit |
| 0:38 | Zelfstandig werken | 14 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route, met Python |
| 0:46 | Afsluiting | 15 | Exit-ticket | Vult briefje in |
| 0:49 | Afsluiting | 16 | Zegt dat dit speelgoed is en wat echt RSA doet | Luistert |

Het langste stuk uitleg is stap 2 op slide 9: 5 minuten, met een voorspelling bij klik 6 en direct daarna controle 4.

Tijdsom: 2 + 2 + 3 + 5 + 1 + 4 + 2 + 5 + 2 + 5 + 2 + 5 + 8 + 3 + 1 = 50 minuten (de minuten staan in de sprekersnotities).

> **Loopt de les uit?** Laat de tweede en derde rij van slide 7 vallen (reken alleen de H) en ook de laatste klik van slide 5. Kort het zelfstandig werken in tot 6 minuten; alles na opdracht 2b is dan huiswerk. Het exit-ticket en slide 16 blijven altijd.

## Voorkennis activeren

**Slide 2, 2 minuten (controle 1).** Vraag wie Noors kistje met Sams open slot kan openmaken. Iedereen schrijft een letter op het wisbordje en steekt op jouw teken tegelijk op. Goed is C (alleen Sam).

- A of B: de leerling denkt dat wie het slot heeft ook de sleutel heeft.
- D: de leerling ziet niet dat de meeluisteraar wel het slot heeft, maar niet de sleutel.
- Vraag daarna mondeling: "Wat is er open, en wat is geheim?" Open is het slot, geheim de sleutel. Op die zin draait de les.
- Traceervraag uit D1.15: "`for letter in "AB": print(letter)`. Wat staat er op het scherm?" A en B onder elkaar. Wacht drie seconden en kies met een naamstokje; wie dit fout heeft, loop je later regel voor regel na.

**Slide 3, 2 minuten (controle 2).** Wat is `37 % 12`? Goed is A (1). B (3) is `37 // 12`, C noemt de deler en D trekt 12 één keer af. Onder 80% goed: teken een klok van 12, loop 37 uur door en zeg "De rest is waar de klok staat."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen doet de leerling iets.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 4, 5 | Vermenigvuldigen is weinig werk, ontbinden veel (zelf ontdekt) | Geen RSA, geen sleutels |
| 1 | 7, 8 | Versleutelen is `m ** e % n` (de klok is n) | Hoe je terugkomt |
| 2 | 9, 10 | Een tweede getal d draait het slot terug: `pow(c, d, n)` | Waarom d werkt |
| 3 | 11, 12 | d volgt uit p, q en e via phi; zonder p en q kom je er niet | Het bewijs, Euclides, het kiezen van e anders dan "geen gemeenschappelijke deler met phi" |

Koppel n, e en d op slide 9 aan het kistje van Sam uit N2.2, en slide 11 aan de valdeur die N2.2 beloofde.

**Slide 4, 3 minuten.** Deel de klas in twee helften. Kant A rekent 53 × 47 uit, kant B zoekt twee priemgetallen met product 2491; timer 2 minuten. Zeg niet dat het hetzelfde getal is, en laat daarna per kant de handen tellen.

**Slide 5, 5 minuten.** Laat voor elke klik op het wisbordje voorspellen hoeveel pogingen het ontbinden kost: 1008, 100 002 en 10 000 018 bij 4, 6 en 8 cijfers. Het vermenigvuldigen blijft 16, 36 en 64 stappen; klik 4 toont 10 tot de macht 300 bij 300 cijfers. Na elke klik verklaart een leerling (naamstokje) waarom het getal zo groeit.

Zeg het woord RSA pas na klik 4: "Dit is de som die N2.2 beloofde." Zeg er eerlijk bij dat dit delen tot het lukt is; slimmere methoden zijn sneller, maar halen 2048 bits niet. Zo onthoudt niemand "onkraakbaar".

Stel na klik 4 een mondelinge vraag (moment 2b): "Is 47 × 53 = 2491 uitrekenen ook ontbinden?" Wisbordje ja of nee; goed is nee, want dat is vermenigvuldigen. Sluit af met een nieuw geval: "Wat kost meer werk: 31 × 37 uitrekenen, of 1147 ontbinden in twee priemgetallen?" (ontbinden)

**Slide 7 en 8, 6 minuten.** Laat bij elke rij van slide 7 voorspellen wat eruit komt en klik dan: H is 8, en 8 tot de 3 is 512, rest bij 55 is 17. Na controle 3 sluit je af met een nieuw geval: "Wat is `7 ** 3 % 55`, de G?" (343 min 6 × 55 is 13).

## Voordoen (hardop denken)

**Slide 9, 5 minuten.** Jij bent de computer en zegt wat er in de vakjes komt, één klik per stap.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Eerst n. 55. Dat is de klok. Iedereen mag n weten." |
| 2 | "Dan e. 3. Samen met n is dat het open slot. Ook openbaar." |
| 3 | "En d. 27. Dit is de sleutel. Alleen Sam kent die. Waar hij vandaan komt, zien we zo." |
| 4 | "Noor wil de H sturen. H is de achtste letter, dus m is 8." |
| 5 | "Noor doet het slot dicht: 8 tot de derde is 512, rest bij 55 is 17. In Python: `pow(8, 3, 55)`. De 17 gaat over het internet." |
| 6 | "Sam doet het open: 17 tot de 27, rest bij 55. Wat komt er uit? Ik vraag het eerst aan jullie." (Voorspellen; daarna klikken: 8.) |
| 7 | "De 17 was onderweg te zien, de 8 niet. Wie alleen het slot heeft, kan van 17 niet terug naar 8." |

Laat bij klik 6 een leerling verklaren waarom `terug` gelijk is aan `m`. Haken leerlingen af, ga dan terug naar de klok van slide 3 en reken één voorbeeld met de hand. Vraag na klik 6: "Waarom niet `17 ** 27 % 55`?" 17 tot de 27 heeft 34 cijfers, en `pow` neemt de rest onderweg. Sluit af met een nieuw geval: "Noor stuurde de G en kreeg 13 (slide 8). Sam ontsleutelt de 13 met d = 27 en n = 55. Wat komt eruit?" (`pow(13, 27, 55)` is 7, de G).

**Slide 11, 5 minuten.** Doe Sams kant voor.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Sam kiest een priemgetal. 5." |
| 2 | "En een tweede. 11. Die twee houdt hij voor zich." |
| 3 | "De klok is het product: 5 maal 11 is 55." |
| 4 | "Nu phi. 4 maal 10 is 40. Hier heb je p en q voor nodig: dit getal komt nergens anders vandaan." |
| 5 | "Dan e. 3. Ik kies hem zelf, maar hij mag geen deler gemeen hebben met 40." |
| 6 | "Nu zoek ik d. Ik begin bij 1." |
| 7 | "De lus probeert 1, 2, 3, tot e maal d, rest bij 40, gelijk is aan 1. Bij 27: 3 maal 27 is 81, en 81 min 2 maal 40 is 1. Stop." |
| 8 | "Dat is de d van de vorige slide. Wie phi niet kent, kan hem niet zo vinden." |

Noem de waarden van `d` hardop terwijl de lus loopt. Zeg dat het bewijs wiskunde is (de stelling van Euler) en dat de leerlingen het met Python testen in opdracht 2d: voor elke m van 0 tot 54 komt m terug. Sluit af met een nieuw geval: "p = 3 en q = 19, e = 5. Wat zijn n en phi?" (57 en 36; d is 29, want 5 × 29 is 145 en 145 min 4 × 36 is 1).

## Begeleide inoefening en controle van begrip

Zes controlemomenten met een meerkeuzevraag, plus twee mondelinge ja/nee-vragen (2b en 5b), steeds met wisbordjes en tegelijk opsteken. Ga pas verder bij ongeveer 80% goed; anders volgt de actie uit de laatste kolom en een extra opgave van dezelfde soort. Wacht drie seconden en kies bij mondelinge vragen met een naamstokje. De goede letters zijn C, A, B, D, A, C.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | Wie kan Noors kistje openmaken? | C (alleen Sam) | voorkennis | Het hangslot-beeld van E2.2 nog een keer afspelen |
| 2 | 3 | Wat is `37 % 12`? | A (1) | voorkennis | Klok van 12 tekenen |
| 2b | 5 | Is 47 × 53 = 2491 uitrekenen ook ontbinden? (wisbord ja/nee) | Nee: dat is vermenigvuldigen; ontbinden gaat de andere kant op | 1 | Rij 1 van slide 5 nog eens: wat is gegeven, wat gezocht? |
| 3 | 8 | Wat is `9 ** 3 % 55`? | B (14) | 2 | Nog één voorbeeld: `6 ** 3 % 55` (51) |
| 4 | 10 | Welke twee getallen hangen aan het slot? | D (n en e) | 1 en 2 | Terug naar slide 9, n, e en d aanwijzen |
| 5 | 12 | Wat heeft de aanvaller nog nodig om d te vinden? | A (p en q) | 1 | Slide 5 klik 3: "Wat gebeurt er hier bij het ontbinden?" |
| 5b | 12 | p = 5 en q = 11. Is phi hetzelfde getal als n? (wisbord ja/nee) | Nee: n = 55, phi = 40 | 3 | Laat n en phi apart opschrijven (slide 11, klik 3 en 4) |
| 6 | 13 | p = 3, q = 17, e = 3: wat is d? | C (11) | 3 | Opdracht 1b nog eens klassikaal |

Wat de foute antwoorden betekenen:

- Moment 2b: wie ja zegt, ziet niet dat ontbinden het omgekeerde van vermenigvuldigen is.
- Moment 3: C (27) is 9 maal 3, D (729) vergeet de rest, A (3) is 9 gedeeld door 3.
- Moment 4: A of C legt d bij het slot; B legt p en q bij het slot, en die verklappen d.
- Moment 5: B, C of D noemt iets wat de aanvaller al heeft. Vraag: "Staat dat in het open slot?"
- Moment 5b: wie ja zegt, rekent phi als p maal q; dat is n.
- Moment 6: B (7) is de d van het voorbeeld, A (3) is e, D (32) is phi. Wie phi = 51 rekent, neemt n; laat n en phi apart opschrijven.

**Slide 13, 5 minuten, werkblad opdracht 1.**

- Ik: doe 1a voor. "n is 3 maal 11 is 33. Phi is 2 maal 10 is 20." (1 minuut)
- Wij: de klas zegt 1b voor. 3 maal 1 is 3 … 3 maal 7 is 21, rest bij 20 is 1, dus d = 7. (1,5 minuut)
- Jij: controle 6 op het wisbordje. (2,5 minuut)

## Zelfstandig werken

**Slide 14, 8 minuten.** Begin alleen als moment 5 en 6 goed gingen. Anders doe je eerst opdracht 1b klassikaal en kort je in tot 6 minuten.

De instructie staat ook op de slide:

- Wat: basis 1c, 2a en 2b; verdieping 2a en 4a tot en met 4c.
- Hoe: 1c op papier; opdracht 2 en 4 in tweetallen met een bestuurder (typt en zegt wat hij doet) en een navigator (let op fouten). Stel de tweetallen samen op route en laat ze na vier minuten wisselen. De eerste twee minuten werkt iedereen zonder hulp.
- Hulp: eerst je buur, dan de docent.
- Klaar: opdracht 3, 5 of 6.

Zet het beginprogramma van opdracht 2 kopieerbaar in de elektronische leeromgeving. Laat iedereen Python in de eerste minuut starten; wie dat niet lukt, begint met 1c op papier.

| Opdracht | Soort | Inhoud | Basis | Verdieping | Tijd |
| --- | --- | --- | --- | --- | --- |
| 1c | vastzetting | d uitrekenen voor p = 3, q = 23 | in de les | overslaan | 2 min |
| 1d en 1e | vastzetting | Versleutelen en ontsleutelen met n = 33 | huiswerk | huiswerk | 3 min |
| 2a | vastzetting | Het programma starten, `versleutel("HI")` voorspellen en testen | in de les | in de les | 3 min (met opstarten) |
| 2b | vastzetting | De lus volgen: wat gebeurt er per ronde bij `versleutel("HI")` | in de les | huiswerk | 2 min |
| 2c | vastzetting | Een bericht ontsleutelen | huiswerk | overslaan | 2 min |
| 2d tot en met 2f | verdieping | d aanpassen en controleren dat het voor alle m werkt | huiswerk | huiswerk | 3 min |
| 2g en 2h | verdieping | Wat valt op bij `[23, 23]`? | huiswerk | huiswerk | 2 min |
| 3 | synthese | Een eigen sleutel met p = 7 en q = 11 | huiswerk | extra | 8 min |
| 4a tot en met 4c | verdieping | n = 143 ontbinden, phi en d uitrekenen | huiswerk | in de les | 5 min |
| 4d | vastzetting | Het bericht ontsleutelen | huiswerk | huiswerk | 2 min |
| 4e en 4f | verdieping | De rekentijd meten en schatten | niet | huiswerk | 6 min |
| 5 | verdieping | Zonder d lezen: de tabel van alle 26 letters | extra | huiswerk | 8 min |
| 6 | verdieping | Een handtekening: omgekeerd gebruiken | extra | extra | 10 min |

In de les: basis 2 + 3 + 2 = 7 minuten plus 1 minuut ruimte; verdieping 3 + 5 = 8 minuten.

**Huiswerk:** basis ongeveer 25 minuten (1d/1e, 2c–2h, 3, 4a–4d: 3 + 2 + 3 + 2 + 8 + 5 + 2). Verdieping ongeveer 26 minuten (1d/1e, 2b, 2d–2h, 4d, 4e/4f en 5: 3 + 2 + 3 + 2 + 2 + 6 + 8). Opdracht 6 is extra (10 minuten).

**Uitkomsten.** 1c: n = 69, phi = 44, d = 15. 1d en 1e: 26 en weer 5. 2a: `[17, 14]`. 2b: ronde 2 is m = 9, `pow` geeft 14. 2c: ZOEK. 2d: 0 fouten; 2e (d = 26): 51 fouten. 3: n = 77, phi = 60, d = 43, de T wordt 48. 4: 11 en 13, phi = 120, d = 103, het bericht is ZOEK; de meting is ongeveer 0,4 seconde. 5: HALLO. 6a: 2 en daarna weer 8.

Loop eerst langs wie bij moment 5 of 6 twijfelde; die leerlingen doen de eerste minuten 1c met jou. Vraag bij opdracht 1 en 2 "Hoe controleer je dat?" en bij opdracht 4 "Wat is je volgende stap?". Let op wie phi en n verwart en wie `ord(letter) - 64` niet snapt; `ord()` en `chr()` staan uitgelegd op het werkblad.

## Afsluiting (exit-ticket)

**Slide 15, 3 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Waarom mag iedereen n en e kennen? (doel 1, uitleggen)
2. n = 33, e = 3. Versleutel m = 4. (doel 2; antwoord: 31, want 4 tot de 3 is 64 en 64 min 33 is 31)
3. p = 5, q = 13, e = 5. Is d = 29 goed? (doel 3; antwoord: ja, phi is 48 en 5 maal 29 is 145, rest 1)

Noteer na de les per vraag het percentage: vraag 2 ook 64 (rest vergeten), vraag 3 ook phi als 65. Is vraag 3 onder 80%, doe dan opdracht 1c opnieuw in de eerstvolgende vwo-les. Is vraag 1 onder 80%, zet dan slide 12 nog eens op het scherm.

**Slide 16, 1 minuut.** Zeg dat dit speelgoed is, en noem het restrisico in de taal van N1.5. Een te kleine n is de kwetsbaarheid, een aanvaller die ontbindt de bedreiging, het gevolg is groot, en elke twee cijfers erbij maken het honderd keer zoveel werk. Een echte n van 2048 bit heeft 617 cijfers, en echte RSA versleutelt een korte sessiesleutel in plaats van letters (opdracht 5, E2.2).

## Differentiatie havo/vwo

Alleen vwo heeft deze les; havo slaat hem over. De routes zijn het verschil binnen de klas.

- **Basis:** n, phi en d uitrekenen (opdracht 1), het programma draaien (opdracht 2) en een eigen sleutel maken (opdracht 3). Opdracht 4 is huiswerk.
- **Verdieping:** zelf aanvaller zijn. Opdracht 4: n = 143 ontbinden, d uitrekenen, het bericht lezen en de rekentijd meten. Opdracht 5: letter voor letter kraken zonder d; opdracht 6: tekenen met d en controleren met e.
- **Sneller klaar (beide):** opdracht 3 of 6.
- **Meer steun nodig:** opdracht 1b, met de uitkomst per stap in het voorbeeld en de getallen in een tabel.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Open slot | open slot | n en e samen: wat iedereen mag kennen | n = 55 en e = 3 | d, of p en q |
| Ontbinden | ontbinden | Een getal schrijven als product van priemgetallen | 2491 is 47 maal 53 | 47 maal 53 uitrekenen |
| Phi | phi | (p - 1) maal (q - 1), nodig om d te vinden | p = 5, q = 11 geeft phi = 40 | n = p maal q |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een open slot is open voor iedereen, dus onveilig | Zegt bij ontdekken dat het geheim in het slot zit | Bij de voorspelling op slide 2 eerst vragen wie het slot heeft en wie de sleutel | Controle 1 en slide 9: openmaken kan alleen met d | Hypothese |
| De 17 is "H in code": wie de tabel kent, leest het | Denkt dat de verwisseling een vaste tabel is | Bij slide 9 benoemen dat elke letter een eigen getal geeft | Het kan wel, bij 26 letters (opdracht 5); echte RSA doet het niet per letter | Hypothese |
| `**` en dan `%` is hetzelfde als `pow`, dus het maakt niet uit | Gebruikt `m ** d % n` voor grote getallen | Op slide 9 eerst vragen hoeveel cijfers 17 tot de 27 heeft | Na klik 6: 17 tot de 27 heeft 34 cijfers; echt RSA duizenden | Hypothese |
| phi en n zijn hetzelfde getal | Rekent phi = p maal q | Bij slide 11 n en phi in twee kleuren op het bord zetten | Controle 6: n en phi apart opschrijven | Hypothese |
| d is zomaar een getal | Typt een willekeurige d | Bij slide 11 zeggen dat d een eis heeft | Slide 11: `e * d % phi` moet 1 zijn | Hypothese |
| RSA is onkraakbaar | Zegt het bij de afsluiting | De kanttekening bij slide 5 hardop zeggen | Delen tot het lukt kan sneller, maar niet snel genoeg voor 617 cijfers | Hypothese |
| Hoe groter n, hoe sneller de computer ontbindt | Raadt bij slide 5 een kleiner aantal | Eerst laten voorspellen (slide 5) | Elke klik: pogingen worden honderd keer zoveel | Hypothese |

## Materiaal

- De [dia's](slides.md). Slide 5 dient doel 1, slide 7 doel 2, slide 9 en 11 doel 2 en 3. Het beeld hangt alleen aan het kliknummer.
- Het [werkblad](werkblad.md), één per leerling. Het beginprogramma van opdracht 2 kopieerbaar klaar.
- Wisbordjes en stiften, briefjes voor het exit-ticket, een timer (staat in de slides).
- Computers met Python 3.11 of nieuwer. `pow(e, -1, phi)` werkt vanaf Python 3.8, maar in de les staat alleen de lus.
- Feiten: een RSA-sleutel van 2048 bit heeft 617 cijfers (2048 maal log10(2) is 616,5). Het heelal is ongeveer 4 maal 10 tot de macht 17 seconden oud (13,8 miljard jaar; bron: Planck Collaboration (2020), Planck 2018 results. VI. Cosmological parameters, Astronomy & Astrophysics 641, A6, https://doi.org/10.1051/0004-6361/201833910, geraadpleegd 2026-12-08). De pogingen op slide 5 komen uit priemparen (47, 53), (1009, 1013), (100003, 100019), (10000019, 10000079), pogingen = kleinste priemgetal min 1.
