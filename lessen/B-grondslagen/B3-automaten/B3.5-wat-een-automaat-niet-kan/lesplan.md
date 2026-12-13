# Lesplan B3.5: Wat een eindige automaat niet kan

| | |
| --- | --- |
| **Code** | B3.5 |
| **Domein** | B Grondslagen, subdomein B3 Automaten |
| **Eindtermen** | B3 (eindige automaten gebruiken om algoritmen te karakteriseren: de grens van wat een eindige automaat kan) |
| **Niveau** | alleen vwo, met een basisroute en een verdiepingsroute bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | B3.4 Van automaat naar programma |
| **Volgende les** | B4.1 Een taal met regels: wat is een grammatica? (havo gaat van B3.4 direct naar B4.1) |
| **Voorkennis** | een eindige automaat lezen en tekenen: toestand, overgang, begintoestand, eindtoestand, accepteren en afwijzen (B3.1 tot en met B3.3); een ontbrekende pijl betekent afgewezen (B3.4); een variabele die groeit (D1.8, D1.14); `for teken in tekst` (D1.15) |

De les bouwt op het idee uit B3.1: dezelfde toestand, dezelfde toekomst. Toestanden heten q0, q1, … zoals in B3.4; de toestanden waarin de telmachine b's terugtelt heten r0, r1, …. Het lege woord hoort bij a<sup>n</sup>b<sup>n</sup> (n = 0).

Vraagt een leerling of het argument klopt nu een pijl mag ontbreken: ja. Op een voorvoegsel a<sup>i</sup> kan de automaat niet vastzitten, want a<sup>i</sup>b<sup>i</sup> moet hij accepteren (opdracht 4b).

## Leerdoelen

Aan het eind van de les kan de leerling:

1. **uitleggen** dat een eindige automaat alleen zijn toestand onthoudt, zodat twee woorden die in dezelfde toestand eindigen daarna hetzelfde worden behandeld (begrijpen). Je laat het zien in twee zinnen.
2. met het duivenhokargument **beredeneren** dat geen eindige automaat a<sup>n</sup>b<sup>n</sup> of "haakjes die kloppen" herkent (analyseren). Je laat het zien door bij twee voorvoegsels in dezelfde toestand de staart te kiezen die de tegenspraak geeft.
3. van een taal **beslissen** of een eindige automaat hem kan herkennen (beoordelen). Je laat het zien met ja of nee en één zin over de vraag: heeft het getal een grens?

Waarom het ertoe doet: haakjes in een som, tags in een webpagina en blokken in Python vragen tellen zonder grens. Daarvoor is een eindige automaat te zwak, en daarom bestaan grammatica's (B4). De doelen komen op slide 7, nadat de klas zelf een automaat zag breken.

Vaste woorden: **toestand** (alles wat de automaat weet), **voorvoegsel** (het begin van een woord, ook het lege woord), **staart** (wat erachter komt) en **duivenhokargument** (in de wiskunde ook ladenprincipe). Zeg "eindige automaat", niet "eindige toestandsmachine".

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over de even-a-automaat | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 6 | Laat een automaat tekenen en breekt hem | Tekent in tweetallen, maakt hem groter |
| 0:12 | Leerdoelen | 7 | Noemt de drie doelen | Luistert |
| 0:13 | Uitleg: alleen de toestand | 8 en 9 | Dezelfde toestand, dezelfde toekomst; wisbordvraag | Volgt, schrijft op |
| 0:17 | Voordoen | 10 en 11 | Denkt hardop bij het duivenhokargument; wisbordvraag | Voorspelt per klik |
| 0:25 | Uitleg: grens of geen grens | 12 tot 14 | Wat kan wel en niet; een programma kan het wel | Zegt per taal of er een grens is |
| 0:31 | Begeleide inoefening | 15 en 16 | Haakjes die kloppen | Werkblad opdracht 1 |
| 0:35 | Zelfstandig werken | 17 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:46 | Afsluiting | 18 en 19 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 10: 6 minuten, en de klas voorspelt per klik.

> **Loopt de les uit?** Sla slide 5 over en vertel het bij slide 4: een grotere machine heeft hetzelfde probleem. Kort het zelfstandig werken in tot opdracht 2 en 3; opdracht 5 blijft huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** De automaat voor een even aantal a's (q0 en q1) leest 1001 keer a. In welke toestand eindigt hij? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (q1). Elke a wisselt; een oneven aantal eindigt in q1.
- C of D: de leerling denkt dat de automaat echt telt en dat 1001 te veel is. Zeg: "Dit kan hij wel. Hij onthoudt alleen even of oneven."

Daarna, mondeling:

- "`n = 0` en dan drie keer `n = n + 1`. Wat is `n`?" Drie. Een variabele kan een getal vasthouden dat groeit; dat heb je op slide 14 nodig.
- "Weet de automaat na 1001 a's hoeveel het er waren?" Nee. Schrijf op het bord: *de toestand is alles wat hij weet*.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 6 | Hoe groot je een automaat ook maakt, er is een te lang woord | Een bewijs, een naam |
| 1 | 8 | Dezelfde toestand betekent dezelfde toekomst | Voorvoegsels |
| 2 | 10 | k toestanden, k + 1 voorvoegsels: twee delen een toestand | Een formeel bewijs |
| 3 | 12 en 14 | Met een grens kan het, zonder grens niet; een programma kan het wel | Grammatica's (B4) |

**Slides 3 tot 6, 9 minuten.**

1. Slide 3, 4 minuten: "Maak een automaat voor ab en aabb. a, b, aab, abb en ba moeten niet." Tweetallen, kladpapier. Vraag bij het rondlopen per toestand: "Wat onthoudt deze toestand?" Een extra toestand fout is ook goed.
2. Slide 4, 2 minuten: "Ik heb een woord dat jouw automaat niet kan: aaabbb." Laat voorspellen en klik het door de machine: bij de derde a ontbreekt de pijl.
3. Slide 5, 2 minuten: "Dan maak je hem groter." Met aaaabbbb zit ook die vast.
4. Slide 6, 1 minuut: een leerling zegt de ontdekking in eigen woorden: er past altijd een woord met één a meer.

**Slides 12 tot 14, 6 minuten.** Vraag bij elke taal op slide 12: "Heeft het getal dat hij moet onthouden een grens?" Slide 13 is moment 3. Op slide 14 kan een programma het wel: laat eerst voorspellen, en noem bij aabb de waarden hardop (`n` is 2, `"a" * 2` is `"aa"`).

**Verbinding:** zeg op slide 8 dat dit het idee van de kluis uit B3.1 is. Zet op slide 14 het programma met een teller naast de lus met een tabel uit B3.4: dezelfde taal, twee gereedschappen.

## Voordoen (hardop denken)

**Slide 10, 6 minuten.** Stel dat een automaat met drie toestanden alle woorden a<sup>n</sup>b<sup>n</sup> herkent. Laat de klas per klik voorspellen.

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Ik geef hem alleen a's: niets, a, aa, aaa. Vier voorvoegsels. Waar eindigt elk?" |
| 1 | "Het lege woord: hij staat nog in q0." |
| 2 | "Eén a: bijvoorbeeld q1." |
| 3 | "Twee a's: q2. Tot nu toe allemaal verschillend." |
| 4 | "Drie a's. Vier voorvoegsels, drie toestanden: één toestand is dubbel. Hier a en aaa, allebei q1." |
| 5 | "Ik zet er een b achter. ab hoort erbij, aaab niet. Maar dezelfde toestand met dezelfde b geeft hetzelfde antwoord. Tegenspraak." |

Zeg daarna de algemene vorm: met k toestanden neem je k + 1 voorvoegsels, dus twee delen er een, voor elke k. Bij een andere automaat is het misschien een ander paar, maar er is altijd een paar.

Zegt een leerling dat een computer ook eindig veel geheugen heeft? "Klopt. Maar een programma pakt meer geheugen als het woord langer is; een automaat ligt vast zodra je hem tekent."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Na abb en bab dezelfde toestand; dan een a. Wat volgt? | A (allebei hetzelfde) | 1 | Slide 8; even-a-automaat: na ab en ba allebei q1 |
| 1b | 9 | De even-a-automaat staat in q0, na aa en na bb. Weet hij nog welk van de twee hij las? Ja of nee. | Nee | 1 | Slide 8; zeg dat alleen q0 is bewaard, niet de weg ernaartoe |
| 2 | 11 | Vijf toestanden, zes voorvoegsels: wat is zeker? | B (minstens twee samen) | 2 | Slide 10, klik 4 opnieuw, en tel mee |
| 2b | 11 | Is de staart b een voorvoegsel van aaab? Ja of nee. | Nee | 2 | Slide 10; een voorvoegsel is het begin van het woord, de staart het stuk erachter |
| 2c | 11 | Vijf voorvoegsels, zes toestanden: moeten twee voorvoegsels dezelfde toestand delen? Ja of nee. | Nee | 2 | Slide 10, klik 4: het argument werkt alleen met méér voorvoegsels dan toestanden |
| 3 | 13 | Welke taal kan een eindige automaat niet? | C (haakjes die kloppen) | 3 | Slide 12: per taal "heeft het getal een grens?" |
| 4 | 16 | Welke staart maakt (( goed en ((( fout? | D (`))`) | 2 | Opdracht 1b klassikaal, per staart beide woorden |

Wat een fout antwoord betekent:

- Moment 1, B of C: de leerling geeft de automaat geheugen buiten zijn toestand. D: de redenering is nog niet af; ze geldt voor elke automaat.
- Moment 1b, ja: de leerling denkt dat de toestand de hele geschiedenis bewaart.
- Moment 2b, ja: de leerling verwart voorvoegsel en staart.
- Moment 2c, ja: de leerling denkt dat het argument altijd werkt. Zonder een voorvoegsel extra is er niets dubbel.
- Moment 2, A: de toestanden niet meegeteld. C: de leerling denkt dat alleen het lege woord in q0 eindigt. D: eindtoestanden spelen in het argument geen rol.
- Moment 3, D (precies 100 a's): de leerling denkt dat 100 te veel is. Dat is de belangrijkste misvatting: 101 toestanden is gewoon een grote automaat.
- Moment 4, A (`)))`): maakt juist ((( goed en (( fout; het argument werkt zo ook, maar de vraag was andersom. B of C: met die staart is geen van beide goed.

**Slides 15 en 16, 4 minuten: werkblad opdracht 1.** Het argument van slide 10 staat bovenaan het werkblad in een kader. Wijs de vier stappen aan.

1. Samen: opdracht 1a, de vier voorvoegsels met alleen `(`. Vier voorvoegsels, drie toestanden, dus twee eindigen samen.
2. Stel dat het `((` en `(((` zijn: welke staart? Op het wisbordje (moment 4).
3. Alleen: opdracht 1d en 1e, het paar `(` en `(((`. Antwoord: de staart `)`.

## Zelfstandig werken

**Slide 17, 11 minuten.** Begin pas als moment 3 en 4 goed gingen; doe anders eerst opdracht 1b klassikaal en kort de tijd in tot 8 minuten. Geen computer nodig in de les.

Op de slide staat:

- Basis: opdracht 2 en 3. Verdieping: opdracht 2 en 4.
- Vast? Eerst je buur, dan ik.
- Thuis: opdracht 5.
- Klaar? Maak opdracht 6.

Laat de leerling zelf een route kiezen; stuur wie bij moment 3 of 4 twijfelde naar de basis. De eerste twee minuten werkt iedereen alleen.

| Opdracht | Inhoud | Basis | Verdieping |
| --- | --- | --- | --- |
| 1 | Haakjes die kloppen (begeleid) | in de les | in de les |
| 2 | Vijf talen: kan het, met een reden | in de les, 5 min. | in de les, 4 min. |
| 3 | De telmachine | in de les, 5 min. | overslaan |
| 4 | Het argument zelf opschrijven | extra | in de les, 7 min.; 4d thuis |
| 5 | Haakjes tellen in Python (computer) | thuis, 10 min. | thuis, 10 min. |
| 6 | Deelbaar door 3 in binair | extra | extra |

Wie bij moment 3 of 4 onder de 80% zat, maakt eerst met jou opdracht 1b. Vraag tijdens het rondlopen "Wat is je volgende stap?" (opdracht 2 en 3) of "Hoe controleer je dat?" (opdracht 4).

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Wat onthoudt een eindige automaat, en wat niet? (doel 1; alleen zijn toestand)
2. Kan een eindige automaat "precies 50 a's" herkennen? En "evenveel a's als b's"? Leg uit. (doel 3; het eerste wel, met 51 toestanden, want er is een grens; het tweede niet)
3. Wat snap je nog niet helemaal?

Noteer na de les per vraag het percentage goed, en bij vraag 2 hoe vaak "te groot" voorkomt. Is vraag 2 onder de 80%, laat dan aan het begin van de volgende les één voorbeeld zien: precies 50 a's kan, evenveel a's als b's niet, en het verschil is de grens. Wie "te groot" schreef, krijgt in B4.5 een extra voorbeeld.

**Slide 19.** Vooruitblik: een programma met een teller kan het wel. In B4.1 komen grammatica's, en in B4.5 komt a<sup>n</sup>b<sup>n</sup> terug.

## Differentiatie havo/vwo

- **Havo:** deze les is alleen voor vwo; havo gaat van B3.4 naar B4.1. Een havist die het wil weten, krijgt slide 3 tot en met 6 als puzzel.
- **Basisroute:** herkennen wat een grens heeft en wat niet, en de telmachine (opdracht 2 en 3).
- **Verdiepingsroute:** het duivenhokargument zelf opschrijven, ook voor "evenveel a's als b's", en zien waarom het bij "een even aantal a's" niet werkt (opdracht 2 en 4).
- **Sneller klaar:** opdracht 6, deelbaar door 3 in binair (binaire getallen: C4.1; wie die les nog niet had, slaat hem over).
- **Meer steun nodig:** opdracht 1b klassikaal, en bij opdracht 2 per taal de vraag "heeft het getal een grens?".

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Geheugen van een automaat | toestand | Alles wat de automaat weet, staat in zijn toestand | Na `aa` en na `bb` staat de even-a-automaat in q0 | Het aantal a's dat hij las |
| Voorvoegsel | voorvoegsel | Het begin van een woord, ook het lege woord | a, aa en aaa bij aaab | De staart `b` |
| Duivenhokargument | duivenhokargument | Meer voorvoegsels dan toestanden: twee eindigen in dezelfde toestand | Vier voorvoegsels bij drie toestanden | Een bewijs met een rekensom |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Tot 100 tellen is te veel voor een automaat | Moment 3, D; "te groot" op het exit-ticket | Vraag op slide 12 bij elke taal: heeft het getal een grens? | 101 toestanden is een grote, gewone automaat | hypothese |
| Met een slimme automaat lukt het wel | Blijft toestanden bijtekenen | Laat op slide 5 eerst voorspellen | Slide 5: elke machine heeft een grens, en een woord erboven | hypothese |
| De eindtoestand speelt een rol in het argument | Moment 2, D | Zeg op slide 10: het gaat om de toestand na het voorvoegsel | Het argument gaat niet over accepteren | hypothese |
| "Kan niet" betekent "nog niet gevonden" | Blijft een grotere automaat tekenen | Slide 6: de ontdekking in één zin | Slide 10: het geldt voor elke automaat | hypothese |
| Een programma en een automaat zijn even sterk | Zegt dat Python het ook niet kan | Laat slide 14 eerst voorspellen | Slide 14: een variabele kan blijven groeien, een toestand niet | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, kladpapier voor slide 3, briefjes voor het exit-ticket.
- Bedien slide 4, 5 en 10 in het venster dat de klas ziet, niet in de presentatorweergave.
- Thuis: Python 3.11 of nieuwer voor opdracht 5 en 6, bijvoorbeeld met Thonny.
