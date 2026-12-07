# Lesplan B3.3: Automaten die invoer herkennen

| | |
| --- | --- |
| **Code** | B3.3 |
| **Domein** | B Grondslagen, subdomein B3 Automaten |
| **Eindtermen** | B3 (eindige automaten gebruiken om algoritmen te karakteriseren: een automaat die woorden accepteert of afwijst) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | B3.2 Eindige automaten tekenen en lezen |
| **Volgende les** | B3.4 Van automaat naar programma |
| **Voorkennis** | toestand, invoer en overgangstabel (B3.1); tekenen en lezen van een automaat, begintoestand, lus en "per toestand per symbool precies één pijl" (B3.2) |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. voor een gegeven automaat en een woord bepalen of de automaat het woord accepteert of afwijst, door te kijken of de automaat na het laatste symbool in een eindtoestand staat;
2. in gewone woorden zeggen welke woorden een gegeven automaat accepteert;
3. bij een gegeven regel in een tekening de eindtoestanden kiezen (vwo: zelf een kleine automaat tekenen).

Waarom dit ertoe doet: een wachtwoordcontrole, een e-mailcheck en een zoekopdracht zeggen allemaal ja of nee over wat je intypt. Zo'n controle is vaak een automaat, en met een tekening zie je precies welke invoer erdoor komt.

De doelen komen op slide 6, na de ontdekking: de leerlingen hebben de geheime regel dan zelf gevonden.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over het aantal overgangen | Schrijft een letter, houdt hem omhoog |
| 0:03 | Ontdekken | 3 | Bedient de geheime automaat met woorden van de klas | Noemt woorden, zoekt de regel |
| 0:09 | Voorspellen | 4 | Wisbordvraag: ja of nee op baabab | Schrijft, houdt het bordje omhoog |
| 0:11 | Naam geven | 5 | Laat het plaatje zien, de ring verschijnt | Zegt welke toestand bij ja hoort |
| 0:13 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:14 | Voordoen | 7, 8 | Volgt baab (geaccepteerd) en baaba (afgewezen) | Zegt de toestand mee |
| 0:19 | Controle 1 | 9 | Wisbordvraag abbaab | Schrijft, houdt het bordje omhoog |
| 0:21 | Uitleg stap 2 | 10 | Verplaatst de ring: andere woorden | Voorspelt, kijkt |
| 0:24 | Controle 2 | 11 | Wisbordvraag: welke woorden nu? | Schrijft, houdt het bordje omhoog |
| 0:26 | Begeleide inoefening | 12 | Zet de ring voor "eindigt op b" en "niet op b" | Werkblad opdracht 1 |
| 0:32 | Controle 3 | 13 | Wisbordvraag: precies één a | Schrijft, houdt het bordje omhoog |
| 0:34 | Zelfstandig werken | 14 | Loopt rond | Werkblad, eigen route |
| 0:45 | Afsluiting | 15, 16 | Exit-ticket, vooruitblik | Vult briefje in |

Tijdsom: 3 (voorkennis) + 8 (ontdekken en voorspellen: 6 + 2) + 2 (naam geven) + 1 (doelen) + 3 + 2 (voordoen) + 2 (controle 1) + 3 (uitleg stap 2) + 2 (controle 2) + 6 (begeleid) + 2 (controle 3) + 11 (zelfstandig) + 5 (exit) = 50 minuten.

Loopt de les uit: sla slide 8 over (een afgewezen woord laat controle 1 al zien) en kort het zelfstandig werken in tot 8 minuten; opdracht 2 en 4 worden dan huiswerk. Het exit-ticket vervalt nooit.

## Voorkennis activeren

**Slide 2, 3 minuten.** Ophaalvraag uit B3.2: een automaat heeft drie toestanden en de symbolen a en b. Hoeveel overgangen? Iedereen schrijft een letter en houdt die op mijn teken tegelijk omhoog.

- Goed antwoord: D (6).
- Wie A (5) kiest, telt de pijlen in een tekening in plaats van de overgangen. Wie C (9) vermenigvuldigt toestanden met toestanden.
- Vraag erbij: "Wat gebeurt er als een overgang ontbreekt?" De automaat zit vast. Dat heb ik straks nodig: een automaat die woorden beoordeelt, moet bij elk woord kunnen doorlopen.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | De automaat zegt ja of nee; ja betekent: je eindigt in de dubbele cirkel, de eindtoestand | Nog geen programma (B3.4) |
| 1 | 7, 8 | Accepteren en afwijzen: het gaat om waar je eindigt, niet om waar je langs komt | Nog geen eindtoestand in het midden van een woord |
| 2 | 10 | Dezelfde tekening met een andere ring herkent andere woorden; alle geaccepteerde woorden samen | Geen formele taaldefinitie (B4); geen automaat met meer dan één ring in de les |
| 3 | 12 | De ring plaatsen bij een gegeven regel | Geen automaat ontwerpen met meer dan twee toestanden voor havo |

**Ontdekken (slide 3 en 4, 8 minuten).**

1. Slide 3. Ik heb een geheime automaat; het plaatje is verborgen. De klas noemt woorden met alleen a en b, ik voer ze in met de knoppen en het scherm zegt Ja of Nee. Reeks om mee te beginnen: ab (nee), aa (ja), b (ja), a (nee), aba (ja), baab (ja), bbb (ja).
2. Na vier of vijf woorden: "Wie weet de regel?" Ik laat in tweetallen opschrijven wat de regel is. Regel: het aantal a's is even; b doet niets.
3. Slide 4: iedereen voorspelt baabab zonder plaatje. Antwoord: nee (drie a's). Wie ja zegt, telt de lengte (zes, even): ab is ook even lang en geeft toch nee.
4. Slide 5: nu pas het plaatje, met de toestanden even en oneven. De klas zegt welke toestand bij ja hoort. Klik: de ring. Ik noem de naam eindtoestand, en "de ring" als alledaags woord voor de dubbele cirkel.

## Voordoen (hardop denken)

**Slide 7 en 8, 5 minuten.** Dezelfde drie zinnen als in de vorige les, plus één: "Waar staat mijn vinger?" "Wat is het volgende symbool?" "Welke pijl heeft dat label?" En aan het eind: "Het woord is op. In welke toestand sta ik? Is dat een eindtoestand?"

| Klik | Wat ik zeg (baab) |
| --- | --- |
| 1 | "Vinger op even. B. De lus met b: ik blijf op even." |
| 2 | "A. Naar oneven." |
| 3 | "A. Terug naar even." |
| 4 | "B. Lus, even. Het woord is op. Ik sta in even, en dat is een eindtoestand: de automaat accepteert het woord." |

Slide 8 (baaba): bij klik 1 tot en met 5 zegt de klas de toestand voordat ik klik, vanaf klik 2. Aan het eind: "Het woord is op. Ik sta in oneven. Geen eindtoestand: de automaat wijst het woord af." Ik benadruk dat ik tussendoor in even was en dat dat niet telt.

## Begeleide inoefening en controle van begrip

Drie controlemomenten, plus de voorspelling op slide 4. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Wat doet de automaat met abbaab? | A (afgewezen: eindigt in oneven) | 1 | Nog een woord in tweetallen, met de vinger op het scherm |
| 2 | 11 | Ring om oneven: welke woorden accepteert hij? | C (een oneven aantal a's) | 2 | Terug naar slide 10 en vijf woorden samen |
| 3 | 13 | Precies één a: welke toestand krijgt de ring? | B (een) | 3 | Opdracht 1c klassikaal, dan opnieuw |

**Begeleide inoefening (slide 12, 6 minuten), werkblad opdracht 1.** Een automaat die onthoudt of het laatste symbool een b was (toestanden niet b en b), nog zonder ring.

- Ik doe: "Ik wil woorden die op b eindigen. De ring moet om de toestand waarin de machine zegt: het laatste was een b." Klik 1: ring om b. Test aab (ja), aba (nee), het lege woord (nee).
- Wij doen: "Woorden die niet op b eindigen." De klas zegt waar de ring heen moet. Klik 2: ring om niet b. Test aab (nu nee) en het lege woord (ja: het eindigt niet op b).
- Jij doet: werkblad 1c, "woorden die op a eindigen". De leerling ziet dat een ring om niet b ook het lege woord accepteert en zegt dat de regel dus niet precies klopt. Dat is een valkuil die ik bewust laat zien. De oplossing (een derde toestand) staat in de antwoorden bij 1c; vwo-opdracht 5 oefent het idee van een derde toestand, "fout".

Wat de foute antwoorden betekenen:

- Moment 1, B: de leerling kijkt of hij tussendoor in een eindtoestand komt. Alleen het eind telt.
- Moment 1, C: begin en eind verward.
- Moment 1, D: de leerling ziet de pijlen niet per cirkel; terug naar B3.2.
- Moment 2, A: de leerling kijkt naar de oude eindtoestand. Moment 2, B: de leerling denkt dat de laatste letter telt. Moment 2, D: de ring zit om één toestand, niet om alle.
- Moment 3, A: de leerling wil "geen a". Moment 3, C: "minstens twee a's". Moment 3, D: accepteert ook woorden zonder a.

## Zelfstandig werken

**Slide 14, 11 minuten.** Pas beginnen als moment 2 en 3 goed gingen. Anders opdracht 1c klassikaal doen. Geen computer nodig; de figuren staan op het werkblad.

| Opdracht | Inhoud | Minuten | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | Ring plaatsen (begeleid) | zie boven | in de les | in de les |
| 2 | Woorden accepteren of afwijzen (even aantal a's) | 3 | in de les | huiswerk |
| 3 | Beschrijven wat de automaat accepteert (bevat bb) | 4 | in de les | in de les |
| 4 | Ringen kiezen bij vier regels (nul, een, meer) | 3 | in de les | huiswerk |
| 5 | Een automaat ontwerpen: woorden die met a beginnen | 6 | extra | in de les |
| 6 | Zelf een regel en automaat bedenken | 10 | extra, huiswerk | extra, huiswerk |

Havo in de les: 2, 3 en 4 (3 + 4 + 3 = 10 minuten, plus een minuut om te beginnen). Vwo in de les: 3 en 5 (4 + 6 = 10 minuten, plus een minuut).

**Huiswerk:** havo ongeveer 10 minuten (opdracht 5 of 6), vwo ongeveer 8 minuten (opdracht 2 en 4).

## Afsluiting (exit-ticket)

**Slide 15, 5 minuten.** Drie vragen op een briefje met je naam; inleveren bij de deur. De automaat staat op de slide:

1. Accepteert hij abbaab? (doel 1; goed: ja)
2. Welke woorden accepteert hij? (doel 2; goed: woorden met twee b's direct achter elkaar)
3. Een lamp (uit, zacht, fel) moet ja zeggen als hij brandt. Welke toestanden krijgen een ring? (doel 3; goed: zacht en fel)

Na de les sorteer ik de briefjes op vraag 3 en begin B3.4 met een voorbeeld. Slide 16 is de vooruitblik: dit als programma.

## Differentiatie havo/vwo

- **Havo:** woorden volgen, accepteren of afwijzen, beschrijven in woorden en een of twee ringen kiezen in een gegeven tekening (opdracht 1 tot en met 4).
- **Vwo:** zelf een automaat ontwerpen uit een regel, met een "foutstoestand" waar je nooit meer uit komt (opdracht 5). Dat is de aanloop naar de vraag in B3.5: welke regels kan een automaat niet aan?
- **Sneller klaar (beide):** opdracht 6.
- **Meer steun nodig:** opdracht 1 met alle woorden stap voor stap en de tabel naast de tekening.

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| Een woord wordt geaccepteerd als je tussendoor in een eindtoestand komt | Antwoord B bij moment 1 | Slide 8: tussendoor in even, toch afgewezen |
| De begintoestand is nooit een eindtoestand | Zegt dat het lege woord altijd wordt afgewezen | Slide 10: ring om even accepteert het lege woord |
| De laatste letter bepaalt alles | Antwoord B bij moment 2 | Vraag: waarom accepteert hij ab wel of niet? |
| De ring is een stap of een pijl | Tekent de ring als een extra pijl | Slide 5: de ring is een eigenschap van een toestand |
| Er is precies één eindtoestand | Tekent altijd één dubbele cirkel | Opdracht 4c: twee ringen (een en meer) |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- B3.3` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md) met figuren uit `figuren/` (SVG), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Slide 3 is een door de docent bediende demo: bedien hem in het venster dat de klas ziet, niet in de presentatorweergave. Het onderdeel `Automaat` is identiek aan het onderdeel in B3.1 en B3.2.
- Aanname: B3.1 en B3.2 zijn gegeven, met de woorden toestand, overgang, begintoestand en lus. Van B3.4 ga ik alleen uit van de titel; ik beloof alleen dat het daar gaat om een programma dat dit ja of nee laat zeggen.
