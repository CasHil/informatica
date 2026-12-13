# Lesplan B4.5: Grammatica en automaat: twee kanten van één taal

| | |
| --- | --- |
| **Code** | B4.5 |
| **Domein** | B Grondslagen, subdomein B4 Grammatica's |
| **Eindtermen** | B4 (grammatica's gebruiken om talen te beschrijven: grammatica en automaat als twee beschrijvingen van dezelfde taal), B3 (eindige automaten: wat ze wel en niet kunnen) |
| **Niveau** | alleen vwo, met een basisroute en een verdiepingsroute bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | B4.4 Reguliere expressies |

Zeg vier dingen hardop, omdat ze anders zijn dan in eerdere lessen:

- **Eén letter per nonterminal.** In B4.1 waren nonterminals hele woorden zoals SOM. Hier is een nonterminal één hoofdletter, omdat hij ook de naam van een toestand is. De symbolen staan aan elkaar: `aSb`.
- **ε is nieuw.** Het is het lege woord. De regel `B → ε` betekent: B mag verdwijnen, en hier mag het woord stoppen.
- **Toestanden heten S, A, B en T**, net als de nonterminals, en niet q0 en q1. Een ontbrekende pijl betekent nog steeds afgewezen.
- **`S → aSb` met `S → ε`.** In B4.1 (opdracht 6) schreven de leerlingen `S → a b | a S b`. Met ε hoort ook het lege woord erbij, zoals in B3.5.

Vraagt een leerling of een syntaxdiagram uit B4.3 een automaat is: nee. In een diagram staan de tekens in de vakken, in een automaat op de pijlen. De woorden "regulier" en "contextvrij" noem je één keer; de leerling hoeft ze niet te kennen.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. een automaat met hoogstens drie toestanden **omzetten** in een grammatica met regels als `A → aB` en `A → ε`, en zo'n grammatica omzetten in een automaat (toepassen). Je laat het zien door bij een automaat de regels te schrijven en bij een grammatica de automaat te tekenen.
2. **uitleggen** waarom een grammatica a<sup>n</sup>b<sup>n</sup> of haakjes die kloppen wel kan beschrijven en een automaat niet (begrijpen). Je laat het zien door in een paar zinnen op te schrijven waarom geen eindige automaat alle goede haakjeswoorden herkent.
3. bij een taal **kiezen** of een patroon volstaat of dat een grammatica nodig is, en dat **beargumenteren** met de vraag "heeft het een grens?" (evalueren). Je laat het zien door per taal een keuze en een reden op te schrijven.

Waarom het ertoe doet: wie de grens tussen patroon en grammatica kent, kiest voor een probleem het juiste gereedschap. Een compiler gebruikt patronen voor de woorden van een programma en een grammatica voor de opbouw: haakjes, blokken, functies in functies. De doelen komen op slide 5, na de ontdekking.

Vaste woorden: **nonterminal**, **terminal**, **startsymbool**, **afleiden**, **toestand**, **eindtoestand** en **nesten** (een regel met de nonterminal in het midden). Zeg "regel", niet "productieregel".

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over afleiden | Schrijft een letter op |
| 0:03 | Ontdekken | 3 en 4 | Grammatica naast automaat, klikt de koppels door | Zoekt bij elke regel de pijl |
| 0:11 | Leerdoelen | 5 | Noemt de drie doelen | Luistert |
| 0:12 | Uitleg: regel en pijl | 6 en 7 | De drie vertaalregels, dan een wisbordvraag | Voorspelt per klik, schrijft op |
| 0:17 | Voordoen | 8 en 9 | Leidt aaabbb af met `S → aSb`, dan een wisbordvraag | Voorspelt, schrijft op |
| 0:25 | Uitleg: kiezen | 10 en 11 | Patroon of grammatica, dan een wisbordvraag | Zegt per taal of het een grens heeft |
| 0:31 | Begeleide inoefening | 12 | De regels bij de even-a-automaat | Werkblad opdracht 1 |
| 0:36 | Zelfstandig werken | 13 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:46 | Afsluiting | 14 en 15 | Exit-ticket, afsluiting | Vult het briefje in |

Het langste stuk uitleg achter elkaar is slide 8: 6 minuten, en de klas voorspelt per klik.

> **Loopt de les uit?** Sla op slide 10 de derde klik (compiler) over. Doe op slide 12 alleen klik 1 tot en met 3; de leerlingen maken 1c tot en met 1e aan het begin van het zelfstandig werken. Kort het zelfstandig werken in tot opdracht 2 en 3; opdracht 5 wordt huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** De regels `S → aS` en `S → b`: welk woord kun je afleiden? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: A (aab). S ⇒ aS ⇒ aaS ⇒ aab.
- B, C of D: de b staat niet achteraan. Alleen `S → b` laat S verdwijnen, dus de b komt altijd als laatste.
- Zeg erbij: hier is een nonterminal één hoofdletter, de hele les.

Daarna, mondeling:

- "Welke taal is dit? En welk patroon hoort erbij?" Nul of meer a's en dan een b: `a*b`.
- "Welke taal kan een eindige automaat niet herkennen, en waarom?" Goed: evenveel a's als b's, want een automaat heeft een eindig geheugen en kan niet zonder grens tellen. Dat heb je op slide 8 nodig.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 en 4 | Regel en pijl horen bij elkaar | Vertaalregels, nesten |
| 1 | 6 | `A → aB` is een pijl, `A → ε` een eindtoestand, S de begintoestand | Regels met twee nonterminals |
| 2 | 8 | Bij `S → aSb` staat de nonterminal in het midden: a's en b's groeien samen | Een bewijs dat het nooit met een automaat kan (dat is B3.5) |
| 3 | 10 | Patroon als de vorm een grens heeft, grammatica als het onbegrensd diep gaat | Andere soorten talen, Turingmachines |

**Slides 3 en 4, 8 minuten.**

1. Slide 3: links vijf regels, rechts een automaat met drie toestanden. Leg ε in één zin uit: het lege woord; `B → ε` betekent dat het woord hier mag stoppen.
2. Tweetallen, 3 minuten, zonder hulp: neem de regels over en schrijf achter elke regel bij welke pijl hij hoort. Eén regel hoort niet bij een pijl.
3. Klik per regel en laat elk tweetal controleren.
4. Slide 4: vier regels zijn een pijl, de regel met ε is de dubbele cirkel. Noem de taal: `a+b+` uit B4.4. Haalde iemand op het exit-ticket van B4.4 plus en ster door elkaar, vraag dan: "Waarom is dit `a+b+` en niet `a*b*`?"

**Slide 6, 3 minuten.** Laat per klik voorspellen wat de regel wordt. Vraag na de laatste klik: "Waarom maakt `A → ε` een eindtoestand?"

**Slide 10, 4 minuten.** Laat per taal zeggen: heeft het een grens? Een postcode is lang, maar heeft een vaste vorm, dus een patroon volstaat. Wie op het exit-ticket van B3.5 "te groot" schreef in plaats van "geen grens", krijgt hier dat voorbeeld.

## Voordoen (hardop denken)

**Slide 8, 6 minuten: `S → aSb` met aaabbb.** Vraag eerst: "Wat gebeurt er bij een regel met S in het midden?"

| Klik | Wat je zegt |
| --- | --- |
| 0 | "We beginnen met het startsymbool S." |
| 1 | "S wordt a, S, b. S staat nu in het midden, met links een a en rechts een b." |
| 2 | "Nog een keer op de S in het midden. Links aa, rechts bb." |
| 3 | "En nog een keer. Elke keer komt er tegelijk een a links en een b rechts bij." |
| 4 | "Nu `S → ε`: S verdwijnt. Wat overblijft is aaabbb." |

Haal daarna B4.1 op: "In opdracht 6 schreven jullie zelf `S → a b | a S b`. Met `S → ε` hoort ook het lege woord erbij."

Koppel terug aan B3.5: "De automaat kon dit niet, want tellen zonder grens past niet in een eindig aantal toestanden. De grammatica hoeft niet te tellen: elke a komt samen met een b." Bij `A → aB` staat de nonterminal achteraan, dus je hoeft niets te onthouden. Bij `S → aSb` komt er na de S nog een b, en dat moet je onthouden.

Zeg één ding precies: dat `S → aSb` geen pijl kan worden, bewijst nog niet dat de taal geen automaat heeft. Dat weten we uit B3.5. `S → aSa` met `S → a` heeft ook de S in het midden, maar maakt een oneven aantal a's, en dat kan met twee toestanden.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Wat wordt de regel A → bC? | B (pijl van A naar C met b) | 1 | Slide 3, klik 3 (`A → bB`); zeg de regel hardop |
| 1b | 7 | In `S → aA`, `A → bA`, `A → ε`: is S een eindtoestand? (ja of nee) | Nee | 1 | Slide 6, klik 2: alleen de ε-regel maakt een eindtoestand |
| 2 | 9 | Welke regel past niet in een automaat? | C (`S → aSb`) | 2 | Slide 8, klik 1: waar staat de S? |
| 2b | 9 | Is `A → bA` een regel met nesten? (ja of nee) | Nee | 2 | Vraag: "Staat de nonterminal in het midden?" |
| 3 | 11 | Welke taal heeft een grammatica nodig? | B (haakjes die kloppen) | 3 | Vraag per taal op slide 10: heeft het een grens? |
| 4 | 12 | Schrijf de regels voor de pijlen uit T | `T → aS` en `T → bT` | 1 | Slide 6, klik 1; doe de twee regels samen, pijl voor pijl |

Wat een fout antwoord betekent:

- Moment 1, A: verward met een ε-regel. C: de richting omgedraaid. D: de kleine letter b als toestand gezien; alleen hoofdletters zijn toestanden.
- Moment 1b, ja: de leerling denkt dat de begintoestand altijd een eindtoestand is.
- Moment 2b, ja: de leerling noemt elke regel met een nonterminal nesten.
- Moment 2, A of D: niet gezien dat die regels een pijl of een lus worden. B: vergeten dat een ε-regel een eindtoestand wordt.
- Moment 3, A: de postcode is lang, maar heeft een vaste vorm. C: even of oneven kan met twee toestanden (B3.3). D: een patroon lijkt te simpel, maar beschrijft juist de eenvoudige talen.
- Moment 4: de richting omgedraaid (`T → Sa`) of de lus `T → bT` niet als regel herkend.

**Slide 12, 5 minuten: werkblad opdracht 1.** De even-a-automaat uit B3.3, nu met de toestanden S en T. De regels verschijnen bij de klik.

1. Jij doet het voor (1a): "Links van de pijl staat waar ik vandaan kom, rechts wat ik lees en waar ik heen ga: `S → aT`." Klik 1.
2. Samen (1b, moment 4): iedereen schrijft de regels voor de pijlen uit T op het wisbordje. Help wie twijfelt met een vraag: "Wat weet je nu al?" Klik 2 en 3.
3. Alleen (1c en 1d): `S → bS` en de regel voor de eindtoestand. Controleer met klik 4 en 5. Vraag: "Waarom is S een eindtoestand?" Het lege woord heeft nul a's, en dat is even.

## Zelfstandig werken

**Slide 13, 10 minuten.** Begin pas als moment 3 en 4 goed gingen. Doe anders eerst opdracht 1c tot en met 1e klassikaal en kort het werken in tot 7 minuten. Alles kan op papier.

Op de slide staat:

- Basis: opdracht 2, 3 en 5. Verdieping: opdracht 2, 4 en 5.
- De eerste twee minuten werk je alleen.
- Vast? Eerst je buur, dan ik.
- Klaar? Maak opdracht 6.

| Opdracht | Inhoud | Basis | Verdieping |
| --- | --- | --- | --- |
| 1 | Regels bij een automaat (begeleid) | in de les | in de les |
| 2 | Automaat bij een grammatica | in de les, 4 min. (a en b); c en d thuis | in de les, 3 min. (a tot en met d) |
| 3 | Kan een regel een pijl worden? | in de les, 2 min. | overslaan |
| 4 | Haakjes | thuis | in de les, 5 min. |
| 5 | Patroon of grammatica? | in de les, 4 min. (a tot en met d); rest thuis | in de les, 2 min. (e tot en met g); rest thuis |
| 6 | Grammatica voor palindromen | extra | thuis |

Wie bij moment 3 of 4 onder de 80% zat, maakt eerst met jou opdracht 1c tot en met 1e. Vraag tijdens het rondlopen "Wat is je volgende stap?" (opdracht 2 en 3) of "Hoe controleer je dat?" (opdracht 4 en 5).

## Afsluiting (exit-ticket)

**Slide 14, 4 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur.

1. Een automaat heeft een pijl met a van S naar A en een lus met b op A. A is de eindtoestand. Schrijf de regels. (doel 1; `S → aA`, `A → bA`, `A → ε`)
2. Haakjes die kloppen: volstaat een automaat of heb je een grammatica nodig? Leg uit. (doel 2 en 3; een grammatica: hoe diep je in de haakjes zit, heeft geen grens, en een automaat heeft een eindig geheugen)
3. Wat snap je nog niet helemaal?

Noteer na de les per vraag het percentage goed. Let bij vraag 1 op een vergeten ε-regel of een omgedraaide richting, en bij vraag 2 op "te lang" of "te groot" in plaats van "geen grens". Geef zo'n briefje terug met de vraag: "Hoe lang is een postcode, en heeft die een automaat?"

**Slide 15.** Drie schrijfwijzen, één taal. Dit is het einde van B3 en B4.

## Differentiatie havo/vwo

- **Havo:** deze les is alleen voor vwo. Havo sluit B3 en B4 af met B4.4.
- **Basis:** van grammatica naar automaat (opdracht 2), welke regels een pijl worden (opdracht 3) en kiezen tussen patroon en grammatica (opdracht 5).
- **Verdieping:** haakjes afleiden en met het duivenhokargument uitleggen waarom geen automaat past (opdracht 4).
- **Sneller klaar:** opdracht 6, een grammatica voor palindromen; de S staat weer in het midden.
- **Meer steun nodig:** maak opdracht 1 samen af; de vertaalregels staan bovenaan het werkblad.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Grammatica in pijlvorm | grammatica in pijlvorm | Regels als `A → aB` en `A → ε`, die precies een automaat beschrijven | `S → aA`, `A → bA`, `A → ε` | `S → aSb` |
| Nesten | nesten | Een regel met de nonterminal in het midden, zodat stukken in elkaar zitten | `S → (S)S` | `A → bA` |
| Eindtoestand | eindtoestand | Een toestand waar het woord mag stoppen; in de grammatica een regel met ε | A bij `A → ε` | S bij `S → aA` |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een grammatica kan altijd meer dan een automaat | "Elke grammatica kan meer" | Slide 4: regels en tekening naast elkaar | Een grammatica in pijlvorm kan precies wat een automaat kan; pas met nesten kan hij meer | hypothese |
| Elke regel met een nonterminal is een pijl | A of D bij moment 2 | Slide 6: de nonterminal staat achteraan | Slide 8 en 9: alleen als de nonterminal helemaal achteraan staat | hypothese |
| De richting van een regel mag om | `T → Sa` bij moment 4 | Slide 6: links staat waar je vandaan komt | Slide 6, klik 1 nog eens | hypothese |
| `A → ε` betekent dat A ophoudt te bestaan | Geen ε-regel bij een eindtoestand | Slide 3: "hier mag het woord stoppen" | Slide 6: ε maakt een eindtoestand | hypothese |
| De grammatica telt | "S telt de a's" | Slide 8: de regel telt niet | Elke a komt samen met een b | hypothese |
| Een regel die geen pijl kan zijn, bewijst dat er geen automaat is | "Dus kan een automaat dit niet" bij opdracht 3 | Slide 8: zeg dat het nog niets bewijst | `S → aSa` met `S → a`: een oneven aantal a's kan met twee toestanden | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling. De tekening bij opdracht 1 staat op het werkblad.
- Wisbordjes en stiften, kladpapier voor slide 3, briefjes voor het exit-ticket.
- Geen computer nodig.
- Slide 10, klik 3 noemt de compiler. In de taalreferentie van Python (docs.python.org/3/reference/) beschrijft het hoofdstuk "Lexical analysis" de woorden en "Full Grammar specification" de opbouw. Kijk de hoofdstuktitels na voor je ze noemt.
