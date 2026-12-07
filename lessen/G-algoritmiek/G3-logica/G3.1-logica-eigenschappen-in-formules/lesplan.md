# Lesplan G3.1: Logica, eigenschappen van een programma in formules

| | |
| --- | --- |
| **Code** | G3.1 |
| **Domein** | G Algoritmiek, berekenbaarheid en logica (keuzethema), subdomein G3 Logica |
| **Eindtermen** | G3 (eigenschappen van digitale artefacten uitdrukken in logische formules) |
| **Niveau** | alleen vwo, met een basis- en een verdiepingsroute bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | G2.5 Eindopdracht: is dit probleem haalbaar? (G3.1 staat los van G1 en G2) |
| **Volgende les** | geen in thema G (dit is de laatste les van het thema) |
| **Voorkennis** | vergelijkingen geven `True` of `False` (D1.5); `and`, `or`, `not` en samengestelde voorwaarden (D1.6); een functie met `return` (D1.10, D1.11); testgevallen en een tegenvoorbeeld (D2.3, B1.8); `for` met een lijst (D1.14) voor het huiswerk |

**Aanname over de buren.** Thema G heeft geen les die deze les nodig heeft; ik neem aan dat G3.1 na G1 en G2 komt, maar de les rust er niet op. Uit thema K (Booleaanse algebra, K1.1 en K1.2) neem ik niets aan: heeft een leerling die lessen gehad, dan is slide 7 herhaling en kan die in een minuut. Het verschil is de insteek: in K gaat het om schakelingen en vereenvoudigen, hier om eisen aan programma's en het zoeken naar een tegenvoorbeeld. De **implicatie** (→) is nieuw voor iedereen. De les noemt G1.6 niet; alleen op de laatste slide komt "2 tot de macht n" uit G1 terug, als herinnering en zonder belofte.

**Nieuwe woorden in deze les.** **Stelling** (een bewering die waar of onwaar is: "de pas is geldig"), **formule** (stellingen verbonden met ¬, ∧, ∨, → en haakjes), **¬** niet, **∧** en, **∨** of, **→** als-dan (implicatie), **waarheidstabel** (alle combinaties van W en O met de uitkomst), **eis** (een formule die moet gelden voor elk gebruik van het programma), **tegenvoorbeeld** (een invoer waarbij de eis onwaar wordt; zoals in B1.8). W staat voor waar, O voor onwaar.

Wat deze les niet doet: logische wetten en omzetten van formules (alleen De Morgan als verdieping), bewijzen met formules, kwantoren ("voor alle", "er bestaat"), predicaatlogica, tijd in formules ("altijd", "ooit"), en het automatisch bewijzen dat een programma klopt.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een zin over een programma omzetten in een formule met ¬, ∧, ∨, → en haakjes;
2. een waarheidstabel invullen voor een formule met twee of drie stellingen, en zeggen wanneer p → q onwaar is;
3. bij een eis aan een programma de invoer vinden die de eis schendt (het tegenvoorbeeld) en daarmee een test maken.

Waarom dit ertoe doet: eisen aan liften, pinautomaten en vliegtuigen moeten voor iedereen hetzelfde betekenen. Gewone taal is dubbelzinnig, een formule niet. Met een formule weet je ook waar je moet zoeken naar de invoer waarbij het fout gaat.

De doelen komen op slide 6, na de dubbelzinnige zin: de leerlingen hebben dan zelf gezien dat gewone taal niet genoeg is.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over `and`, wisbordjes | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3 | Geeft de deurregel en vier situaties | Beslist per situatie open of dicht |
| 0:06 | Ontdekken | 4 | Bedient de tabel: lezing A en B | Voorspelt waar de lezingen verschillen |
| 0:09 | Ontdekken | 5 | De ontdekking in één zin | Zegt hem na |
| 0:10 | Leerdoelen | 6 | Benoemt de doelen en het waarom | Luistert |
| 0:11 | Uitleg stap 1 | 7 | De tekens ¬, ∧, ∨ naast Python | Leest mee |
| 0:13 | Voordoen | 8 | Zin naar formule in vier klikken | Kijkt, zegt de lezing |
| 0:16 | Controle van begrip | 9 | Controle 1 | Schrijft, steekt op |
| 0:18 | Uitleg stap 2 | 10, 11 | De belofte, dan de tabel van p → q | Voorspelt per rij |
| 0:23 | Controle van begrip | 12 | Controle 2 | Schrijft, steekt op |
| 0:24 | Uitleg stap 3 | 13, 14, 15 | Eis als formule, rij die schendt, test | Zoekt het tegenvoorbeeld |
| 0:30 | Controle van begrip | 16, 17 | Controle 3 en 4 | Schrijft, steekt op |
| 0:32 | Begeleide inoefening | 18 | Ik doe, wij doen, jij doet; controle 5 | Vertaalt drie zinnen |
| 0:35 | Zelfstandig werken | 19 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 20, 21 | Exit-ticket, vooruitblik | Vult briefje in |

Tijdsom: 3 + 3 + 3 + 1 + 1 + 2 + 3 + 2 + 3 + 2 + 1 + 2 + 2 + 2 + 1 + 1 + 3 + 11 + 4 = 50 minuten.

**Loopt de les uit.** Eerst vervalt slide 14 (de tabel bij de eis; de klas kijkt direct naar slide 15) en wordt het zelfstandig werken drie minuten korter (alleen opdracht 3a tot en met 3c voor beide routes); opdracht 2 en 4 gaan dan naar huis. Het exit-ticket vervalt nooit.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit D1.5 en D1.6: `leeftijd = 16`, `heeft_kaart = True`, wat is `leeftijd >= 18 and heeft_kaart`? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (`False`).
- Wie A kiest, kijkt alleen naar `heeft_kaart`: bij `and` moeten beide delen waar zijn.
- Wie C of D kiest, leest de vergelijking niet als `True` of `False`.
- Vervolgvraag, mondeling: "Wat verandert er bij `or`?" Dan wordt het `True`.

Daarna de deurregel (slide 3): die haalt de ervaring op dat een zin als "pas én lesuur of alarm" in het dagelijks leven vaak niet precies is.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen doet de leerling iets.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Gewone taal is dubbelzinnig, een formule niet (zelf ontdekt) | Nog geen tekens |
| 1 | 7, 8 | De tekens ¬, ∧, ∨ en haakjes | → en tabellen |
| 2 | 10, 11 | De implicatie p → q: alleen onwaar bij p waar en q onwaar | Omkeren en ontkennen |
| 3 | 13 tot 15 | Een eis is een formule en de rij die hem schendt is een test | Bewijzen, kwantoren |

**Ontdekken (slide 3 tot en met 5, 7 minuten).**

1. Slide 3: de regel "De deur gaat open als de pas geldig is en het lesuur is of het alarm afgaat" en vier situaties met ja/nee. In tweetallen, op papier, per situatie "open" of "dicht". Ik zeg niets over haakjes. Bij situatie 3 (pas ongeldig, geen lesuur, alarm aan) verschillen de antwoorden. Een handopsteking per situatie laat dat zien.
2. Slide 4: de waarheidstabel met twee lezingen. Eerst voorspellen: "In hoeveel van de acht rijen verschillen A en B?" (twee). Klik 1 en 2 tonen de kolommen, klik 3 kleurt de verschillende rijen. Ik vraag welke lezing je bij brand wilt.
3. Slide 5: de ontdekking in één zin. Een leerling zegt hem na.

Vragen die helpen: "Welke lezing had jij?" "Hoe vertel je dit aan een programmeur zodat hij het niet verkeerd begrijpt?"

## Voordoen (hardop denken)

**Slide 8, 3 minuten.** De zin "De deur gaat open als het alarm afgaat, of als de pas geldig is en het lesuur is." Eén klik per denkstap.

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Eerst zoek ik de losse beweringen die waar of onwaar kunnen zijn. Dat zijn er drie. Ik geef ze een letter." |
| 2 | "Wat staat er vooraan? Het alarm gaat af. Dat is alleen r." |
| 3 | "Dan het stuk met 'en'. Pas geldig én lesuur. Ik zet er haakjes omheen, zodat het één blok is." |
| 4 | "Welk woord staat tussen de twee delen? 'Of'. Dus ∨. En kijk: in Python schrijf ik bijna hetzelfde, met or en and." |

Daarna vraag ik: "Is dit lezing A of B van net?" Antwoord: A, want het alarm staat los van de pas.

**Slide 10 en 11, 5 minuten.** De belofte "Als het regent, neem ik een paraplu mee". Vier rijen, eerst iedereen op het wisbordje "gehouden" of "gebroken", dan klik ik.

- Rij 1: "Het regent en ik heb een paraplu: precies wat ik beloofde. Gehouden."
- Rij 2: "Het regent en ik heb geen paraplu. Dat is de enige manier om te breken."
- Rij 3 en 4: "Het is droog. Ik beloofde alleen wat er bij regen gebeurt. Ik kan niets breken."
- Slide 11: "Het teken → lees je als: als p, dan q. Onwaar betekent: de belofte is gebroken. Er is één onwaar in de kolom. En dit is precies hetzelfde als niet p, of q."

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment geldt: iedereen antwoordt tegelijk, en ik ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Alarm als de deur open is buiten lesuur: welke formule? | C (d ∧ ¬l) | 1 | Nog een zin samen vertalen, eerst zonder ontkenning |
| 2 | 12 | p onwaar en q onwaar: wat is p → q? | A (waar) | 2 | Rijen van de belofte nalopen: "gebroken of niet?" |
| 3 | 16 | Eis "bedrag > saldo, dan niet opnemen": welke formule? | D (b → ¬m) | 1 | "Wanneer is de eis geschonden?" noemen: b en ¬m |
| 4 | 17 | `return not geblokkeerd`: welke invoer schendt de eis? | B ((50, 80, False)) | 3 | b en m op het bord, per optie W of O invullen |
| 5 | 18 | Vertaal "De lift rijdt alleen als de deur dicht is" | r → d | 1 | "Alleen als" samen bespreken: r waar kan alleen als d waar is |

**Begeleide inoefening (slide 18, 3 minuten), werkblad opdracht 1.**

- Zin 1 doe ik voor (ik doe): "Twee beweringen met 'en'. Knop is k, niet overbelast is ¬o."
- Zin 2 doen we samen (wij doen): "Wat is p, wat is q? Als overbelast, dan niet rijden: o → ¬r."
- Zin 3 doet de klas alleen (jij doet): iedereen schrijft, steekt op, dan klik ik.

Wat de foute antwoorden betekenen:

- Moment 1, A: de leerling leest "en" als "of". B: de ontkenning is vergeten. D: d en l zijn omgedraaid.
- Moment 2, B: de leerling denkt dat → onwaar is als p onwaar is. C: de leerling vindt het vreemd dat er een uitkomst is; elke rij heeft er een. D: zoekt een uitzondering.
- Moment 3, A: de leerling schrijft de verboden situatie op in plaats van de eis. B: de belofte is omgedraaid (¬b → m is een andere eis). C: p en q zijn omgedraaid.
- Moment 4, A: b is onwaar, dus de eis is niet geschonden. C: m is onwaar. D: b en m zijn allebei onwaar.
- Moment 5: wie d → r schrijft, draait "alleen als" om.

## Zelfstandig werken

**Slide 19, 11 minuten.** Alleen starten als controle 2, 4 en 5 goed gingen (ongeveer 80%). Anders eerst opdracht 1 klassikaal afmaken en het zelfstandig werken inkorten.

| Opdracht | Inhoud | Basis | Verdieping | Minuten (in de les) |
| --- | --- | --- | --- | --- |
| 1 | Drie zinnen vertalen | begeleide inoefening | begeleide inoefening | 3 (slide 18) |
| 2 | Waarheidstabellen en wanneer is een eis onwaar | in de les | overslaan | 5 |
| 3a tot 3c | Een lift met een eis: tegenvoorbeeld en herstel | in de les | in de les | 6 |
| 3d | Python: alle gevallen nalopen | huiswerk | huiswerk | geen |
| 4 | De Morgan en de omgekeerde implicatie | extra | in de les | 5 |
| 5 | Twee eisen die elkaar tegenspreken | extra | huiswerk | geen |

De basisroute doet 2 en 3a tot 3c (11 minuten), de verdiepingsroute 3a tot 3c en 4 (11 minuten). Opdracht 3d en 5 hebben een computer nodig of veel tijd: huiswerk, zodat het opstarten niet meetelt.

**Huiswerk (ongeveer):** basis opdracht 3d, 10 minuten; verdieping opdracht 3d en 5, 25 minuten.

## Afsluiting (exit-ticket)

**Slide 20, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Zet om: "Als het alarm afgaat, is de deur open." (a: alarm, d: deur open) (doel 1; goed: a → d)
2. Wanneer is p → q onwaar? (doel 2; goed: alleen als p waar is en q onwaar)
3. Eis: g → ¬m. Wat voor invoer is een tegenvoorbeeld? (doel 3; goed: een invoer met g waar en m waar, dus de pas is geblokkeerd en het programma geeft toch True)

Na de les sorteer ik de briefjes op vraag 2. Wie "onwaar als p onwaar" zegt, krijgt de belofte-tabel nog eens.

Slide 21 is de afsluiting: bij stellingen met alleen waar en onwaar kun je alle gevallen testen, bij n stellingen zijn dat 2ⁿ rijen. Ik beloof er niets over.

## Differentiatie havo/vwo

- **Havo:** slaat deze les over (G3 is vwo-stof in deze kaart; zie curriculum.md).
- **Vwo basis:** zinnen vertalen, waarheidstabellen invullen, een tegenvoorbeeld zoeken en het programma herstellen (opdracht 2 en 3).
- **Vwo verdieping:** De Morgan en de omgekeerde implicatie met tabellen (opdracht 4), en in opdracht 5 twee eisen die elkaar tegenspreken: de tabel laat zien dat er een invoer is zonder goede uitvoer.
- **Meer steun nodig:** opdracht 1, steeds eerst stellingen met een letter noteren.

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| p → q is onwaar als p onwaar is | Antwoord B bij moment 2 | De belofte: droog weer breekt niets |
| "p alleen als q" is q → p | d → r bij moment 5 | "Mag de lift rijden als de deur dicht is?" Dat zegt de zin niet |
| ¬ geldt voor de hele formule | ¬p ∧ q wordt ¬(p ∧ q) | Haakjes: ¬ geldt voor wat er direct achter staat |
| "of" is "óf allebei niet" | Zegt dat p ∨ q onwaar is als beide waar zijn | Tabelrij W, W van p ∨ q |
| Een eis is dezelfde formule als wat het programma doet | m en g door elkaar | g gaat over de invoer, m over de uitvoer |
| Met een paar tests weet je dat het klopt | "Ik heb drie tests gedaan, dus het is goed" | Slide 15: één rij uit de tabel vond de fout (B1.8); hier zijn alle gevallen te testen |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- G3.1` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Computers met Python voor opdracht 3d (mag ook thuis). Het bestand [lift.py](lift.py) is de uitwerking van opdracht 3d.
- Slide 4, 8, 10, 11, 14 en 15 hangen aan het kliknummer: bedien ze in het venster dat de klas ziet.
- Component `FormuleTabel.vue` (waarheidstabel die kolom voor kolom wordt opgebouwd, met ¬ ∧ ∨ →) zit in `components/`. Het is bruikbaar voor thema K; verplaatsen naar `addon/components/` is aan de beheerder.
