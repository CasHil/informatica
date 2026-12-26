# Lesplan B3.3: Automaten die invoer goedkeuren of afkeuren

Je hebt een geheime automaat die op elk woord met ja of nee antwoordt. De klas noemt woorden met de letters a en b en probeert de regel te raden. Het gaat niet om de lengte, maar om het aantal a's. Dan komt de tekening tevoorschijn en blijkt waar het antwoord vandaan komt: eindig je in een dubbele cirkel, dan is het ja. Daarna kiezen de leerlingen zelf waar die dubbele cirkel hoort.

| | |
| --- | --- |
| **Code** | B3.3 |
| **Domein** | B Grondslagen, subdomein B3 Automaten |
| **Eindtermen** | B3 (eindige automaten gebruiken om algoritmen te karakteriseren: een automaat die woorden accepteert of afwijst) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | B3.2 Een automaat tekenen en lezen |
| **Volgende les** | B3.4 Een automaat programmeren in Python |
| **Voorkennis** | toestand, invoer en overgangstabel (B3.1); tekenen en lezen van een automaat, begintoestand, lus en "per toestand per symbool precies één pijl" (B3.2) |

## Leerdoelen

Aan het eind van de les kan de leerling:

1. voor een automaat en een woord **bepalen** of de automaat het woord accepteert of afwijst (toepassen). Je laat het zien door de toestand na het laatste symbool te noemen en te zeggen of dat een eindtoestand is.
2. in gewone woorden **beschrijven** welke woorden een automaat accepteert (begrijpen). Je laat het zien door de regel in één zin op te schrijven.
3. bij een regel de eindtoestanden **kiezen** in een tekening (toepassen; vwo: zelf een kleine automaat ontwerpen). Je laat het zien door de ringen te zetten en met twee testwoorden te controleren.

Waarom het ertoe doet: een wachtwoordcontrole of een e-mailcheck zegt ja of nee over wat je intypt, en zo'n controle is vaak een automaat. De doelen komen op slide 6, nadat de klas de geheime regel zelf heeft gevonden.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over het aantal overgangen | Schrijft een letter op |
| 0:03 | Ontdekken | 3 en 4 | Bedient de geheime automaat, dan een voorspelling | Noemt woorden, zoekt de regel |
| 0:11 | Naam geven | 5 | Laat het plaatje zien, dan de ring | Zegt welke toestand bij ja hoort |
| 0:13 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:14 | Voordoen | 7 en 8 | Volgt baab en baaba | Zegt de toestand mee |
| 0:19 | Controle van begrip | 9 | Wisbordvraag: abbaab | Schrijft op |
| 0:21 | Uitleg: de ring verhuist | 10 en 11 | Verplaatst de ring, dan een wisbordvraag | Voorspelt, schrijft op |
| 0:26 | Begeleide inoefening | 12 | Zet de ring voor twee regels | Werkblad opdracht 1 |
| 0:32 | Controle van begrip | 13 | Wisbordvraag: precies één a | Schrijft op |
| 0:34 | Zelfstandig werken | 14 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:45 | Afsluiting | 15 en 16 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 7 en 8: 5 minuten, en de klas zegt vanaf klik 2 de toestand mee.

> **Loopt de les uit?** Sla slide 8 over: controle 1 laat ook een afgewezen woord zien. Kort het zelfstandig werken in tot 8 minuten; opdracht 2 en 4 worden dan huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Een automaat heeft drie toestanden en de symbolen a en b. Hoeveel overgangen? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: D (6).
- A (5): de leerling telt de pijlen in een tekening in plaats van de overgangen.
- C (9): de leerling vermenigvuldigt toestanden met toestanden.

Daarna twee vragen, mondeling:

- "Wat gebeurt er als een overgang ontbreekt?" De automaat zit vast. Straks moet een automaat elk woord tot het eind kunnen lezen.
- "Wat is `7 % 2`?" (uit D1.4, rekenen met de rest) Eén, de rest. "Even of oneven" is straks het geheugen van de automaat.

Leg bij binnenkomst de antwoorden van het huiswerk klaar; de leerlingen kijken zelf na.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | De automaat zegt ja als je eindigt in de dubbele cirkel: de eindtoestand | Een programma (B3.4) |
| 1 | 7 en 8 | Alleen waar je eindigt telt, niet waar je langskomt | Meer dan één ring |
| 2 | 10 | Dezelfde tekening met een andere ring accepteert andere woorden | Een formele taal (B4) |
| 3 | 12 | Bij een regel de ring kiezen | Havo: zelf een automaat ontwerpen |

**Slides 3 en 4, 8 minuten.** Leg niets uit.

1. Slide 3: het plaatje is verborgen. De klas noemt woorden van a en b, jij tikt ze in met de knoppen, het scherm zegt Ja of Nee. Begin met ab (nee), aa (ja), b (ja), a (nee), aba (ja), baab (ja), bbb (ja).
2. Laat de klas bij elk woord eerst ja of nee voorspellen. Vraag na vier of vijf woorden: "Wat hebben de ja-woorden gemeen?" Tweetallen schrijven de regel op: het aantal a's is even, b doet niets.
3. Slide 4: iedereen voorspelt baabab. Goed: nee (drie a's). Wie ja zegt, telt de lengte; ab is ook even lang en geeft nee.

**Slide 5, 2 minuten.** Nu het plaatje, met de toestanden even en oneven. "Welke toestand hoort bij ja?" Klik: de ring. Noem het woord eindtoestand, en "de ring" als gewoon woord voor de dubbele cirkel.

**Slide 10, 3 minuten.** Laat de klas voorspellen of baab nog geaccepteerd wordt als de ring naar oneven verhuist. Klik: hetzelfde woord, nu afgewezen. "Welke woorden accepteert hij nu?" Een oneven aantal a's. Vraag ook naar het lege woord: eerst geaccepteerd, nu niet.

**Verbinding:** even en oneven is het geheugen uit B3.1 (niet hoeveel a's, alleen of het even is), en het plaatje is getekend zoals in B3.2.

## Voordoen (hardop denken)

**Slides 7 en 8, 5 minuten.** Zeg bij elk symbool: "Waar staat mijn vinger? Wat is het volgende symbool? Welke pijl heeft dat label?" Zeg aan het eind: "Het woord is op. In welke toestand sta ik? Is dat een eindtoestand?"

Op slide 8 (baaba) zegt de klas vanaf klik 2 de toestand voordat je klikt. Zeg erbij dat je tussendoor in even was, en dat dat niet telt. De zinnen per klik staan in de notities.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Wat doet de automaat met abbaab? | A (afgewezen: eindigt in oneven) | 1 | Nog een woord in tweetallen, met de vinger |
| 1b | 9 | Je komt tijdens het woord langs een eindtoestand, maar eindigt in een andere toestand. Accepteert hij het woord? (ja of nee) | Nee | 1 | Herhaal: alleen waar je eindigt telt, niet waar je langskomt |
| 2 | 11 | Ring om oneven: welke woorden accepteert hij? | C (een oneven aantal a's) | 2 | Terug naar slide 10, vijf woorden samen |
| 2b | 11 | Ring om oneven. Accepteert hij het lege woord? (ja of nee) | Nee | 2 | Herhaal: bij het lege woord blijf je in de begintoestand, en die heeft hier geen ring |
| 3 | 13 | Precies één a: welke toestand krijgt de ring? | B (een) | 3 | Doe samen de eerste twee rijen van opdracht 4a, met de vinger op de tekening |
| 3b | 13 | Is een toestand een eindtoestand omdat je er tijdens het woord langs komt? (ja of nee) | Nee | 3 | Herhaal: een eindtoestand heeft een ring, en alleen het eind van het woord telt |

Wat een fout antwoord betekent:

- Moment 1, B: de leerling denkt dat langskomen in een eindtoestand telt. C: begin en eind verward. D: de leerling ziet niet dat elke toestand een pijl heeft voor a en voor b.
- Moment 1b, ja: de leerling denkt dat langskomen in een eindtoestand telt.
- Moment 2b, ja: de leerling denkt dat de begintoestand nooit een eindtoestand is, of dat een leeg woord altijd wordt afgewezen of altijd geaccepteerd.
- Moment 3b, ja: de leerling ziet een eindtoestand als een plek op de weg.
- Moment 2, A: de leerling kijkt naar de oude ring. B: de leerling denkt dat de laatste letter telt; vraag "Waarom accepteert hij ab?". D: de ring zit maar om één toestand.
- Moment 3, A: de leerling leest "geen a". C: "minstens twee a's". D: accepteert ook aa.

**Slide 12, 6 minuten: werkblad opdracht 1.** De automaat onthoudt of het laatste symbool een b was, nog zonder ring.

1. Jij doet het voor: "Ik wil de woorden die op b eindigen. De ring moet om de toestand die zegt: het laatste was een b." Klik 1. Test aab (ja), aba (nee), het lege woord (nee).
2. Samen: "Nu de woorden die niet op b eindigen." De klas zegt waar de ring heen moet. Klik 2. Test aab (nee) en het lege woord (ja).
3. Alleen: opdracht 1e, de woorden die op a eindigen. Met de ring om niet b wordt ook het lege woord geaccepteerd, dus de regel klopt niet precies. De oplossing: de begintoestand mag geen ring hebben, zodat het lege woord wordt afgewezen. Dat kan met twee toestanden: niet a (begintoestand, geen ring) en a (ring). Bij a ga je altijd naar a, bij b altijd naar niet a.

## Zelfstandig werken

**Slide 14, 11 minuten.** Begin pas als moment 2 en 3 goed gingen; doe anders eerst samen de eerste twee rijen van opdracht 4a. Geen computer nodig.

Wie klaar is, maakt opdracht 6.

Op de slide staat:

- Havo: opdracht 2, 3 en 4. Vwo: opdracht 3 en 5.
- De eerste twee minuten werk je alleen.
- Vast? Hint, dan je buur, dan ik.
- Lastig? Maak opdracht 1 af. Klaar? Opdracht 6. Thuis vwo: 2 en 4.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 1 | De ring plaatsen (begeleid) | in de les | in de les |
| 2 | Woorden volgen: even aantal a's | in de les, 3 min. | huiswerk |
| 3 | Beschrijven wat hij accepteert: bevat bb | in de les, 4 min. | in de les, 4 min. |
| 4 | Ringen kiezen bij vier regels | in de les, 3 min. | huiswerk |
| 5 | Een automaat ontwerpen: begint met a | extra | in de les, 6 min. |
| 6 | Zelf een regel en automaat bedenken | extra | extra |

Huiswerk: vwo ongeveer 8 minuten (opdracht 2 en 4), havo geen. Wie bij moment 2 of 3 onder de 80% zat, maakt eerst met jou opdracht 1 af. Vraag tijdens het rondlopen "Wat is je volgende stap?" (opdracht 1 en 2) of "Hoe controleer je dat?" (opdracht 3 en 4).

## Afsluiting (exit-ticket)

**Slide 15, 5 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur. De automaat (bevat bb) staat op de slide.

1. Accepteert hij abbaab? (doel 1; ja)
2. Welke woorden accepteert hij? (doel 2; woorden met twee b's direct na elkaar)
3. Een andere automaat heeft de toestanden uit, zacht en fel. Hij zegt ja als de lamp brandt. Welke toestanden krijgen een ring? (doel 3; zacht en fel)

Noteer na de les per vraag het percentage goed, en bij vraag 2 hoe vaak "eindigt op bb" voorkomt. Is vraag 3 onder de 80%, begin de volgende les dan met een regel op het bord waarbij de klas de ringen zet. Is vraag 1 onder de 80%, volg dan samen nog een woord met de vinger.

**Slide 16.** Vooruitblik: hoe bouw je dit als programma?

## Differentiatie havo/vwo

- **Havo:** woorden volgen, beschrijven wat een automaat accepteert en ringen kiezen in een tekening (opdracht 1 tot en met 4).
- **Vwo:** zelf een automaat ontwerpen met een toestand fout waar je nooit meer uitkomt (opdracht 5). Dat bereidt B3.5 voor: welke regels kan een automaat niet aan?
- **Sneller klaar:** opdracht 6.
- **Meer steun nodig:** volg bij opdracht 1 elk woord samen, met de vinger op de tekening.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Eindtoestand | eindtoestand | Een toestand met een dubbele cirkel (de ring) | even bij de geheime automaat | Een toestand waar je alleen langskomt |
| Accepteren | accepteren | Het woord is op en je staat in een eindtoestand | baab met de ring om even | baaba met de ring om even |
| Het lege woord | het lege woord | Geen symbolen, dus je blijft in de begintoestand | Geaccepteerd als de begintoestand een ring heeft | Het woord a |

Voor deze les is geen onderzoek naar misconcepties gevonden.

## Materiaal

- De [dia's](slides.md).
- Per leerling: het [werkblad](werkblad.md) met de figuren. Deel het pas uit bij slide 12: bovenaan staat wat een eindtoestand is.
- Per leerling: een wisbordje met stift en een briefje voor het exit-ticket.
- Slide 3 bedien je zelf met de knoppen a en b, in het venster dat de klas ziet, niet in de presentatorweergave.
