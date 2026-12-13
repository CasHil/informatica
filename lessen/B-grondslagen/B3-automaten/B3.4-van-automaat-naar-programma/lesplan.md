# Lesplan B3.4: Van automaat naar programma

| | |
| --- | --- |
| **Code** | B3.4 |
| **Domein** | B Grondslagen, subdomein B3 Automaten |
| **Eindtermen** | B3 (eindige automaten gebruiken om algoritmen te karakteriseren: een automaat omzetten in een programma), D1 (programmacomponenten ontwikkelen in een imperatieve taal: een dictionary en een lus over invoer) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | B3.3 Automaten die invoer herkennen |
| **Volgende les** | B3.5 Wat een eindige automaat niet kan (alleen vwo); havo gaat verder met B4.1 |
| **Voorkennis** | een eindige automaat lezen: toestand, overgang, begintoestand, eindtoestand, accepteren en afwijzen (B3.1 tot en met B3.3); een dictionary met `in` en `KeyError` (D1.16); een dictionary in een dictionary (D1.17); `for symbool in woord` (D1.15); functies met `return` (D1.10, D1.11); de spoortabel (D1.7) |

Twee dingen zijn anders dan in B3.1 tot en met B3.3. Zeg ze allebei hardop:

- **Namen.** Toestanden heten nu q0, q1, q2, omdat ze sleutels worden in een dictionary: een toestand "b" verwar je met het symbool b. Zeg bij slide 13 dat q0 in B3.3 even heette en q1 oneven.
- **Een ontbrekende pijl.** Tot nu toe was elke automaat compleet. Vanaf slide 11 mag een pijl ontbreken: dan zit de automaat vast en is het woord afgewezen.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een automaat met hoogstens vier toestanden **opschrijven** als dictionary in een dictionary, en eruit aflezen waar een pijl heen gaat (toepassen). Je laat het zien door `tabel`, `begin` en `eind` van een getekende automaat te schrijven.
2. met de hand **uitvoeren** wat de functie `accepteert` doet met een woord (toepassen). Je laat het zien met een spoortabel en het antwoord `True` of `False`.
3. **voorspellen** wat de functie doet als er voor een symbool geen pijl is (toepassen). Je laat het zien door de uitkomst op te schrijven en in één zin te zeggen waarom `if symbool not in tabel[toestand]` nodig is.

Waarom het ertoe doet: pas als je een automaat als gegevens en een lus opschrijft, kan een computer er een wachtwoord of postcode mee controleren. De lus blijft voor elke automaat hetzelfde; alleen de tabel verandert. De doelen komen op slide 6, nadat de klas zelf een woord met alleen regels heeft uitgewerkt.

Vaste woorden: **toestand**, **overgang**, **begintoestand**, **eindtoestand**, **accepteren**, **afwijzen**, **overgangstabel**, **spoortabel** en **laatje** (D1.16: op het laatje staat de sleutel, erin zit de waarde).

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag bij een getekende automaat | Schrijft een letter op |
| 0:04 | Ontdekken | 3 tot 5 | Geeft zes regels zonder tekening, toont dan de tekening | Werkt abaab uit in tweetallen |
| 0:11 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:12 | Uitleg: de tabel | 7 en 8 | Pijlen worden laatjes, dan een wisbordvraag | Zegt de regel voor, schrijft op |
| 0:17 | Voordoen | 9 en 10 | Denkt hardop bij de lus, dan een wisbordvraag | Zegt de drie zinnen mee |
| 0:25 | Uitleg: geen pijl | 11 en 12 | Laat zien wat er zonder pijl gebeurt, wisbordvraag | Voorspelt, schrijft op |
| 0:29 | Begeleide inoefening | 13 en 14 | Even aantal a's: samen de tabel, dan het spoor | Werkblad opdracht 1 |
| 0:34 | Zelfstandig werken | 15 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:46 | Afsluiting | 16 en 17 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 9: 6 minuten, en de klas zegt vanaf klik 5 de drie zinnen mee.

> **Loopt de les uit?** Laat op slide 9 de ronde met de b lopen zonder elke klik uit te spreken. Kort het zelfstandig werken in tot opdracht 2; opdracht 3 wordt dan huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** De automaat "eindigt op ab" leest aab. In welke toestand eindig je? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (q2): a naar q1, a blijft q1, b naar q2.
- A of C: de leerling leest de pijlen verkeerd. Zeg: "Begin bij q0 en volg per symbool één pijl."
- D: de leerling denkt dat de automaat vastzit, maar elke toestand heeft hier een pijl voor a en b.

Daarna, mondeling:

- "Is aab dan geaccepteerd?" Ja, q2 is een eindtoestand. Deze automaat gebruik je de hele les.
- Leg uit waarom de toestanden nu q0, q1 en q2 heten. "Welke naam had q1 in de vorige les gekregen?" Bijvoorbeeld: a gezien.
- `d = {"a": 1, "b": 2}`. "Wat geeft `d["b"]`?" Twee. Wie "b" zegt, geeft de sleutel in plaats van de waarde: haal D1.16 kort terug.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Een tabel met regels en steeds dezelfde handeling is genoeg | Dictionary, Python |
| 1 | 7 | Elke toestand wordt een laatje met zijn pijlen | Een klasse of een bestand |
| 2 | 9 | Een lus houdt de toestand bij; de laatste regel beslist | De tabel als parameter |
| 3 | 11 | Geen pijl voor dit symbool: afgewezen, de lus stopt | `try`, `.get()` |

**Slides 3 tot 5, 7 minuten.** Zeg niets over een tabel of dictionary.

1. Slide 3, 3 minuten: geen tekening, alleen zes regels, een begin- en een eindtoestand. Tweetallen werken op papier uit of abaab wordt geaccepteerd.
2. Slide 4, 2 minuten: een tweetal noemt de toestanden (q0, q1, q2, q1, q1, q2) en de uitkomst (geaccepteerd). Klik: de tekening loopt het woord. Laat de klas hun rijtje vergelijken met de cirkel die oplicht.
3. Slide 5, 2 minuten: "Wat deed je bij elk symbool?" Twee of drie leerlingen zeggen het in eigen woorden. Klik daarna de drie zinnen erbij.

**Verbinding:** zeg op slide 7 bij elke klik welke pijl bij welk paar in het laatje hoort. Zeg op slide 9 dat de cirkel die oplicht de waarde van `toestand` is.

## Voordoen (hardop denken)

**Slide 7, 4 minuten: van pijlen naar een dictionary.** Laat de klas steeds de regel voorspellen voordat je klikt.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Uit q0 vertrekken twee pijlen: met a naar q1, met b terug naar q0. Dat worden twee paren in het laatje q0." |
| 2 | "Uit q1: met a blijf ik in q1, met b naar q2. Wie zegt de regel voor?" |
| 3 | "Uit q2: met a naar q1, met b naar q0. Drie laatjes met elk twee paren: de zes regels van slide 3." |
| 4 | "Nog niet in de tabel: waar ik begin, en welke toestanden een ring hebben. `eind` is een lijst, want er kunnen meer eindtoestanden zijn." |
| 5 | "Ik lees van links naar rechts: eerst het laatje q1, daarin de sleutel b. Daar zit q2." |

**Slide 9, 6 minuten: de functie met het woord aab.** Zeg bij elk symbool dezelfde drie zinnen:

1. "De lus pakt het volgende symbool." (regel 3)
2. "Is er een pijl voor dit symbool in deze toestand?" (regel 4)
3. "Zoek de nieuwe toestand op en bewaar die in hetzelfde vakje." (regel 6)

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Regel 2: ik begin in de begintoestand. `toestand` wordt q0." |
| 2 | "Regel 3: de lus pakt het eerste symbool, een a." |
| 3 | "Regel 4: staat a in het laatje q0? Ja, dus ik ga door." |
| 4 | "Regel 6: q0 met a geeft q1. In de tekening licht dezelfde pijl op." |
| 5 tot 7 | "Weer een a. q1 heeft een pijl voor a: ik blijf in q1." (de klas zegt mee) |
| 8 tot 10 | "Een b. q1 heeft een pijl voor b: naar q2." |
| 11 | "Regel 7: het woord is op. q2 staat in `eind`, dus de functie geeft True." |

Zeg erbij: de lus beslist niets, hij houdt alleen bij waar je bent. Pas de laatste regel zegt ja of nee. Haakt iemand af, wijs dan de cirkel aan die oplicht en begin de ronde opnieuw.

**Slide 11, 3 minuten: geen pijl.** Een automaat die alleen ab accepteert, met het woord ba. Laat eerst voorspellen: "Wat gebeurt er met een b in q0?"

1. "Ik begin in q0. De lus pakt de b."
2. "Regel 4: staat b in het laatje q0? Nee, er staat alleen a in."
3. "`return False`: de functie stopt meteen. Zonder die regel gaf `tabel["q0"]["b"]` een KeyError, zoals in D1.16."
4. "Vanaf nu spreken we af: vastzitten betekent afgewezen. Een toestand fout zoals in B3.3 doet hetzelfde, maar kost meer laatjes."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Wat geeft `tabel["q1"]["b"]`? | C (q2) | 1 | Slide 7, klik 3; dan `tabel["q2"]["a"]` |
| 1b | 8 | Is de hele `tabel` één laatje? (ja of nee) | Nee | 1 | Herhaal: een laatje hoort bij één toestand; de tabel heeft een laatje per toestand |
| 2 | 10 | `accepteert("abb")` met de tabel van slide 7 | B (False) | 2 | Spoor van abb op het bord: q0, q1, q2, q0 |
| 2b | 10 | Is de lijst `["q0", "q1", "q2"]` een overgangstabel? (ja of nee) | Nee | 1 | Herhaal: een tabel is een dictionary met per toestand een laatje met pijlen |
| 3 | 12 | `accepteert("abb")` als het laatje van q2 leeg is | D (False) | 3 | Slide 11, klik 3 en 4, nu met abb |
| 3b | 12 | q1 heeft een pijl met a naar q1 zelf. Is dat een ontbrekende pijl? (ja of nee) | Nee | 3 | Herhaal: een lus is een pijl; ontbrekend is als het symbool niet in het laatje staat |
| 4 | 13 | Schrijf het laatje van q1 (even aantal a's) | `"q1": {"a": "q0", "b": "q1"}` | 1 | Lees samen het laatje van q0 af |
| 5 | 14 | `accepteert("abaa")` (even aantal a's) | A (False) | 2 | Opdracht 1c klassikaal: q0, q1, q1, q0, q1 |

Wat een fout antwoord betekent:

- Moment 1, A of B: verkeerd laatje of verkeerde sleutel. D: de leerling geeft de sleutel in plaats van de waarde.
- Moment 1b, ja: de leerling ziet de tabel als het laatje van één toestand.
- Moment 2b, ja: de leerling noemt elke lijst of rij een tabel.
- Moment 3b, ja: de leerling ziet een lus als een pijl die ontbreekt.
- Moment 2, A: de leerling stopt bij q2, maar het woord is nog niet op. C: de leerling denkt dat er een pijl ontbreekt. D: de leerling geeft de toestand terug in plaats van True of False.
- Moment 3, B: de leerling ziet de laatste b niet. A: de leerling vergeet dat regel 4 en 5 dit opvangen.
- Moment 4: aanhalingstekens vergeten of a en b omgedraaid. Toestanden en symbolen zijn teksten.
- Moment 5, B: de leerling telt twee a's. C: de leerling denkt aan een ontbrekende pijl.

**Slides 13 en 14, 5 minuten: werkblad opdracht 1.** De automaat voor een even aantal a's.

1. Jij doet het voor: lees het laatje van q0 af en schrijf het op het bord. "Bij a ga ik naar q1, bij b blijf ik in q0." Klik 1.
2. Samen: het laatje van q1 op het wisbordje (moment 4). Klik 2.
3. Klik 3: begin en eind. Let op: de eindtoestand is hier q0.
4. Alleen: de spoortabel van abaa (opdracht 1c). Dan moment 5.

## Zelfstandig werken

**Slide 15, 12 minuten.** Begin pas als moment 4 en 5 goed gingen; doe anders eerst opdracht 1c klassikaal en kort de tijd in.

Op de slide staat:

- Havo: opdracht 2 en 3. Vwo: opdracht 2, 3 en 5.
- Opdracht 3 maak je met z'n tweeën.
- Vast? Eerst je buur, dan ik.
- Klaar? Maak opdracht 6. Opdracht 4 is huiswerk.

Zeg erbij: opdracht 2 en 5 maak je alleen, op papier. Bij opdracht 3 typt de een en denkt de ander mee; wissel na 3b. Stel de tweetallen zelf samen en zet de computers vooraf aan.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 1 | Even aantal a's: tabel en spoor (begeleid) | in de les | in de les |
| 2 | Bevat ba: tabel aanvullen en woorden volgen | in de les, 5 min. | in de les, 4 min. |
| 3 | De functie intypen en draaien (computer) | in de les, 7 min. | in de les, 5 min. |
| 4 | Een ontbrekende pijl en de KeyError (computer) | huiswerk | huiswerk |
| 5 | Van tabel naar tekening; 100 b's | extra | in de les, 3 min. |
| 6 | Eén functie voor elke automaat | extra | extra |

Huiswerk: opdracht 4, ongeveer 10 minuten, en wat van opdracht 3 niet af is. Wie bij moment 4 of 5 onder de 80% zat, maakt eerst met jou opdracht 1c. Vraag tijdens het rondlopen "Wat is je volgende stap?" (opdracht 2) of "Hoe controleer je dat?" (opdracht 3 en 4).

## Afsluiting (exit-ticket)

**Slide 16, 4 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Schrijf het laatje van q1 met de pijlen q1 + a → q1 en q1 + b → q2. (doel 1; `"q1": {"a": "q1", "b": "q2"}`)
2. Wat doet de lus als er voor een symbool geen pijl is? (doel 3; hij stopt en geeft `False` terug)
3. Wat snap je nog niet helemaal?

Doel 2 is al gecontroleerd bij moment 2 en 5. Noteer na de les per vraag het percentage goed, en bij vraag 1 hoe vaak sleutels zijn omgedraaid of aanhalingstekens vergeten. De volgende les herhaalt de dictionary niet: geef wie vraag 1 fout had het briefje terug met het goede laatje erbij, en laat opdracht 1 thuis opnieuw maken.

**Slide 17.** Vooruitblik: één functie werkt voor elke automaat. Vwo: in B3.5 kijk je wat een automaat niet kan. Havo: B4.1 gaat over grammatica's.

## Differentiatie havo/vwo

- **Havo:** de automaat is steeds gegeven; de leerling schrijft de tabel en voorspelt (opdracht 2 en 3).
- **Vwo:** ook de andere kant op, van tabel naar tekening, en hoeveel laatjes "precies 100 b's" kost (opdracht 5). Dat bereidt B3.5 voor: een automaat onthoudt alleen met zijn toestanden.
- **Sneller klaar:** opdracht 6, één functie met de tabel als parameter.
- **Meer steun nodig:** opdracht 1 opnieuw, met de tekening naast de tabel; wijs bij elk paar de pijl aan.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Overgangstabel | tabel | Een dictionary met per toestand een laatje | `tabel["q1"]["b"]` geeft `"q2"` | Een lijst met pijlen |
| Laatje | laatje | De dictionary van één toestand: symbool als sleutel, nieuwe toestand als waarde | `{"a": "q1", "b": "q0"}` | De hele tabel |
| Ontbrekende pijl | ontbrekende pijl | Het symbool staat niet in het laatje: het woord is afgewezen | `"q2": {}` en het symbool b | Een lus |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De lus beslist of het woord geaccepteerd is | Zet `return True` in de lus | Zeg bij elke klik: de lus houdt alleen de toestand bij | Slide 9, klik 11: pas na het laatste symbool | hypothese |
| Sleutels zijn geen teksten | Aanhalingstekens ontbreken, `NameError` | Lees op slide 7 de aanhalingstekens mee | Slide 7: sleutels zijn teksten, zoals in D1.16 | hypothese |
| Zonder pijl loopt het programma vast met een fout | Moment 3, A | Kondig de nieuwe afspraak aan | Slide 11: regel 4 en 5 voeren de afspraak uit | hypothese |
| De tabel hoort bij de functie | Kopieert de hele functie voor een andere automaat | Zeg bij opdracht 3: alleen de gegevens veranderen | Opdracht 3c en 6 | hypothese |
| De eindtoestand is de laatste toestand in de tekening | Schrijft `eind = ["q1"]` | Zeg bij slide 13 dat q0 hier de eindtoestand is | Opdracht 1: de eindtoestand is q0 | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python 3.11 of nieuwer voor opdracht 3, 4 en 6, bijvoorbeeld met Thonny. De `KeyError` in opdracht 4 heeft vanaf 3.11 een regel met `~` en `^` die aanwijst waar het misgaat; oudere versies laten die weg.
