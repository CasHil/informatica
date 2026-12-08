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
| **Volgende les** | C1.1 Gegevens, informatie en waarvoor je ze verwerkt (een nieuw domein; B4.5 sluit B3 en B4 af) |
| **Voorkennis** | een grammatica met nonterminals en terminals, een startsymbool en regels met een pijl, `|` voor "of", en een woord afleiden met ⇒ (B4.1, B4.2); vwo heeft in B4.1 (opdracht 6) zelf de regel `S → a b | a S b` gevonden; een eindige automaat tekenen en lezen (B3.1 tot en met B3.3); een automaat als dictionary en lus (B3.4); a<sup>n</sup>b<sup>n</sup> en "haakjes die kloppen" zijn niet door een eindige automaat te herkennen, met het duivenhokargument (B3.5); een reguliere expressie en dat elk patroon een automaat is (B4.4) |

**Aansluiting op B3 en op B4.1 tot en met B4.4.** Ik gebruik de schrijfwijze van B4.1 en B4.2: nonterminals in hoofdletters, een pijl (`→`) in de regel, afleiden met ⇒. De schrijfwijze van B4.3 (`<naam>` en `::=`) gebruik ik niet; het zijn dezelfde regels. Vier dingen zijn hier anders dan in die lessen, en ik zeg ze hardop:

- **Eén letter per nonterminal.** In B4.1 en B4.2 zijn nonterminals hele woorden (SOM, CIJFER) en staan er spaties tussen de symbolen (`a S b`). Hier is een nonterminal één hoofdletter (S, A, B, T) en schrijf ik de symbolen aan elkaar (`aSb`), omdat een nonterminal straks ook de naam van een toestand is. Ik zeg dat bij slide 2.
- **Het teken ε is nieuw.** B4.1 tot en met B4.3 gebruiken het niet. Ik voer het bij slide 3 in met één zin: ε is het lege woord, een regel `B → ε` betekent "B mag verdwijnen, hier mag het woord stoppen".
- **Namen van toestanden.** In B3.4, B3.5 en B4.4 heten toestanden q0, q1, .... Hier heten ze zoals de nonterminals: S, A, B, T. Een ontbrekende pijl betekent afgewezen (B3.4).
- **De taal a<sup>n</sup>b<sup>n</sup>.** Vwo-leerlingen schreven in B4.1 (opdracht 6b) al `S → a b | a S b`. Hier staat `S → aSb` met `S → ε`: dan hoort ook het lege woord erbij, zoals in B3.5. Bij slide 8 haal ik hun eigen regel op.

Andere draden die hier samenkomen: B4.3 opdracht 6 (een regel die zichzelf tussen haakjes noemt; "kan dat ook met alleen lussen?") en B4.4 slide 13 en 14 (elk patroon is een automaat). B3.5 belooft dat wie op het exit-ticket "te groot" schreef in plaats van "geen grens", in deze les een extra voorbeeld krijgt: dat is de postcode op slide 10 en 11 (lang, maar met een vaste vorm). Een syntaxdiagram uit B4.3 lijkt op een automaat, maar is het niet: in een diagram staan de tekens in de vakjes en kan een rechthoek een ander diagram aanroepen; in een automaat staan de tekens op de pijlen. Vraagt een leerling ernaar, dan is dat het antwoord. De vakwoorden "regulier" en "contextvrij" noem ik één keer als herkenning; de leerling hoeft ze niet te kunnen definiëren.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een eindige automaat met hoogstens drie toestanden **omzetten** in een grammatica met regels van de vorm `A → aB` en `A → ε`, en een grammatica van die vorm omzetten in een automaat (toestand = nonterminal, pijl = regel, eindtoestand = regel met ε) (toepassen). Je laat het zien door bij een automaat de regels te schrijven en bij een grammatica de automaat te tekenen;
2. **uitleggen** waarom een grammatica een taal als a<sup>n</sup>b<sup>n</sup> of "haakjes die kloppen" wel kan beschrijven en een eindige automaat niet: bij `S → aSb` staat de nonterminal in het midden, en de regel mag onbegrensd vaak worden toegepast (begrijpen). Je laat het zien door in een paar zinnen op te schrijven waarom geen eindige automaat alle goede haakjeswoorden herkent;
3. van een gegeven taal **kiezen** of een patroon of een automaat volstaat, of dat een grammatica met nesten nodig is, en dat **beargumenteren** met "heeft het getal een grens?" (evalueren). Je laat het zien door per taal een beschrijving te kiezen en de reden op te schrijven.

Waarom dit ertoe doet: een patroon, een automaat en een grammatica beschrijven dezelfde eenvoudige talen. Wie dat weet, kan voor een probleem het passende gereedschap kiezen, en kent de grens ertussen. Compilers gebruiken patronen voor de woorden van een programma en een grammatica voor de opbouw ervan: haakjes, blokken, functies in functies.

De doelen komen op slide 5, na de ontdekking. Dat is een bewuste keuze: de leerlingen zoeken eerst zelf bij elke regel de pijl. Daarna krijgt het een naam. De slide toont per doel het werkwoord en het criterium.

Vaste woorden in deze les: **nonterminal** (hoofdletter, nog niet af), **terminal** (kleine letter, komt in het woord), **startsymbool** (S), **afleiden** (B4.2), **toestand**, **overgang**, **begintoestand**, **eindtoestand**, **nesten** (een regel met de nonterminal in het midden, zodat stukken in elkaar zitten). Ik zeg "regel" en niet "productieregel".

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over afleiden, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4 | Laat een grammatica naast een automaat zien, klikt de koppels door | Zoekt zelf bij elke regel de pijl, controleert |
| 0:11 | Leerdoelen | 5 | Benoemt de drie doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1, controle 1 | 6, 7 | De drie vertaalregels; wisbordvraag | Voorspelt per klik, schrijft, steekt op |
| 0:17 | Voordoen, controle 2 | 8, 9 | Leidt aaabbb af met S → aSb; wisbordvraag | Voorspelt, volgt de klikken, schrijft |
| 0:25 | Uitleg stap 3, controle 3 | 10, 11 | Welke beschrijving past bij welke taal; wisbordvraag | Zegt per taal "heeft het getal een grens?" |
| 0:31 | Begeleide inoefening, controle 4 | 12 | Ik doe S → aT, wij doen de regels voor T, jij doet de rest | Schrijft de regels op het wisbordje |
| 0:36 | Zelfstandig werken | 13 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 14, 15 | Exit-ticket, afsluiting | Vult briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 8: 6 minuten, waarin de klas voorspelt en per klik meekijkt.

Tijden: 3 + 8 + 1 + 5 + 8 + 6 + 5 + 10 + 4 = 50 minuten.

Loopt de les uit: laat de derde klik van slide 10 (compiler) weg, doe van slide 12 alleen het ik-doe- en wij-doen-deel (klik 1 tot en met 3) en laat de leerlingen de laatste twee regels als eerste onderdeel van het zelfstandig werken schrijven, en kort het zelfstandig werken in tot opdracht 2 en 3; opdracht 5 wordt dan huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit B4.2: de regels `S → aS` en `S → b`. Welk woord kun je afleiden? Iedereen schrijft een letter op het wisbordje en steekt het bordje op mijn teken tegelijk omhoog.

- Goed antwoord: A (aab). S ⇒ aS ⇒ aaS ⇒ aab.
- Wie B, C of D kiest, zet de b niet aan het eind: de enige regel die S laat verdwijnen is `S → b`, dus de b komt altijd laatste.
- Ik zeg erbij: hoofdletters zijn nonterminals, kleine letters zijn terminals. In B4.1 waren het hele woorden zoals SOM; hier is het één letter. Dat blijft de hele les zo.
- Vervolgvraag, mondeling: "Welke taal beschrijft deze grammatica?" Nul of meer a's en dan één b: b, ab, aab, .... "En als patroon (B4.4)?" `a*b`.
- Tweede ophaalvraag, mondeling, uit B3.5 (een eerdere unit): "Welke taal kan een eindige automaat niet herkennen, en waarom niet?" Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Goed: evenveel a's als b's, want een eindige automaat heeft een eindig geheugen en kan niet onbegrensd tellen. Een tweede leerling zegt het in eigen woorden na. Ik heb dit nodig op slide 8.

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | Regel en pijl horen bij elkaar (zelf ontdekt) | Nog geen vertaalregels, geen nesten |
| 1 | 6 | Vertaalregels: `A → aB` is een pijl, `A → ε` een eindtoestand, `S` de begintoestand | Geen regels met twee hulpsymbolen, geen omzetting van willekeurige grammatica's |
| 2 | 8 | `S → aSb`: de nonterminal staat in het midden, zodat a's en b's samen groeien en de grammatica niet hoeft te tellen | Geen afleidingsboom, geen bewijs dat dit nooit met een automaat kan (dat is B3.5) |
| 3 | 10 | Kiezen: patroon of automaat als de vorm vast is, grammatica als de diepte onbegrensd is | Geen classificatie van alle talen, geen "contextgevoelig", geen Turingmachines |

**Ontdekken (slide 3 en 4, 8 minuten).**

1. Slide 3 (7 minuten): links een grammatica met vijf regels, rechts een automaat met drie toestanden. Opdracht: neem de vijf regels over op kladpapier en schrijf achter elke regel bij welke pijl hij hoort (van welke toestand naar welke, met welk symbool). Eén regel hoort niet bij een pijl. Ik leg in één zin uit wat het nieuwe teken ε betekent: het lege woord; `B → ε` zegt dat B mag verdwijnen, dus dat het woord hier mag stoppen. Tweetallen, drie minuten, geen hulp. Dan klik ik per regel.
2. Slide 4 (1 minuut): "Elke regel is een stuk van de automaat": vier regels zijn een pijl, de regel met ε is de dubbele cirkel. Ik zeg de namen: nonterminal is toestand, startsymbool is begintoestand, regel met ε is eindtoestand.

**Demo's.** Slide 6: de klas voorspelt per klik wat de regel wordt, let op wat links en rechts van de pijl staat, en een leerling verklaart waarom `A → ε` een eindtoestand maakt. Slide 8: de klas voorspelt wat er bij een regel met S in het midden gebeurt, let op waar S blijft staan en wat er links en rechts bij komt, en een leerling verklaart waarom elke a samen met een b komt.

**Verbinding:** op slide 3 en 4 zeg ik hardop dat de regels en de tekening twee weergaven van dezelfde taal zijn (van grammatica naar automaat), en op slide 3 koppel ik de taal aan het patroon `a+b+` uit B4.4. Wie bij het exit-ticket van B4.4 plus en ster door elkaar haalde, vraag ik hier: "Waarom is dit `a+b+` en niet `a*b*`?"

Vragen die helpen: "Wat is er bijzonder aan B in de tekening?", "Welke taal is dit?" (a+b+, uit B4.4), "Kun je zo'n lijn ook trekken voor de regel S → aSb?" (dat bewaar ik voor stap 2).

## Voordoen (hardop denken)

**Slide 8, 6 minuten.** De regel `S → aSb` met het woord aaabbb. Eén klik per afleidingsstap. Eerst vraag ik: "Wat denk je dat er bij een regel met S in het midden gebeurt?"

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "We beginnen met het startsymbool S." |
| 1 | "S → aSb. S wordt a, dan S, dan b. Let op: S staat nu in het midden, met links een a en rechts een b." |
| 2 | "Nog een keer op de S in het midden. Links nu aa, rechts bb. S blijft in het midden." |
| 3 | "En nog een keer. Drie a's links, drie b's rechts. Elke keer komt er één a en één b bij, tegelijk, aan weerszijden." |
| 4 | "Nu S → ε: S verdwijnt. Wat overblijft, is aaabbb." |

Dan haal ik B4.1 op: "In opdracht 6 schreven jullie voor deze taal zelf S → a b | a S b. Dit is dezelfde regel; met S → ε in plaats van S → a b hoort ook het lege woord erbij."

Daarna koppel ik terug aan B3.5: "De automaat kon dit niet: tellen zonder grens past niet in een eindig aantal toestanden. De grammatica hoeft niet te tellen. Het zit in de regel: elke a komt samen met een b. En je mag de regel zo vaak toepassen als je wilt: er is geen grens." Ik zeg ook waarom het hier anders is dan bij `A → aB`: daar staat de nonterminal achteraan, dus je hoeft niets te onthouden behalve waar je bent. Bij `S → aSb` staat er nog een b ná de nonterminal: dat moet je onthouden, en dat zijn er onbegrensd veel.

Eén ding zeg ik precies: dat de regel `S → aSb` geen pijl kan worden, bewijst nog niet dat er voor de taal geen automaat bestaat. Dat weten we uit B3.5. Er zijn regels met de nonterminal in het midden waarvan de taal wel een automaat heeft: `S → aSa` met `S → a` maakt a, aaa, aaaaa, een oneven aantal a's, en dat kan met twee toestanden.

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, ik wacht minstens drie seconden en geef de beurt willekeurig met een naamstokje, en ik ga pas verder als ongeveer 80% het goed heeft. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort, en pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Wat wordt de regel A → bC? | B (pijl van A naar C met b) | 1 | Slide 3, klik 3 (A → bB) en de regel hardop zeggen |
| 2 | 9 | Welke regel past niet in een automaat? | C (S → aSb) | 2 | Slide 8, klik 1 nog eens: waar staat de S? |
| 3 | 11 | Welke taal heeft een grammatica nodig? | B (haakjes die kloppen) | 3 | Per taal vragen: heeft het getal een grens? (slide 10) |
| 4 | 12 | Schrijf de regels voor de pijlen uit T op je wisbordje | `T → aS` en `T → bT` | 1 | Terug naar slide 6, klik 1; daarna de twee regels samen, pijl voor pijl, en de klas schrijft de regels voor S zelf |

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A: de leerling verwart de regel met een ε-regel. Antwoord C: de leerling draait de richting om. Antwoord D: de leerling ziet de kleine letter b als toestand; kleine letters zijn terminals, hoofdletters nonterminals en dus toestanden.
- Moment 2, antwoord A of D: de leerling ziet niet dat die regels een pijl worden (A → aB een pijl, S → bS een lus). Antwoord B: de leerling vergeet dat een regel met ε wel in de automaat past, als eindtoestand.
- Moment 3, antwoord A: de leerling ziet de postcode als lang en dus ingewikkeld; de vorm is vast. Antwoord C: de leerling vergeet dat even of oneven met twee toestanden kan (B3.3). Antwoord D: de leerling ziet een patroon als te simpel voor een regel; patronen zijn juist de eenvoudige talen.
- Moment 4: de richting omgedraaid (`T → Sa`), de lus `T → bT` niet als regel herkend, of de ε-regel voor S vergeten.

**Begeleide inoefening (slide 12, 5 minuten), werkblad opdracht 1.** De even-a-automaat, nu met S en T als toestanden. De tekening staat er altijd helemaal; de regels komen bij de klik.

- Ik doe: de pijl van S naar T met a wordt `S → aT`. Klik 1.
- Wij doen (controle 4): de twee pijlen uit T. Iedereen schrijft ze op het wisbordje, daarna klik ik 2 en 3 (`T → aS`, `T → bT`).
- Jij doet: `S → bS` en de regel voor de eindtoestand (opdracht 1c); controle met klik 4 en 5. Ik vraag: "Waarom is S de eindtoestand?" Het lege woord heeft nul a's, en dat is even.

## Zelfstandig werken

**Slide 13, 10 minuten.** Start alleen als moment 3 en 4 goed gingen. Anders doe ik eerst opdracht 1c en 1d klassikaal en kort ik de tijd in tot 7 minuten. Alles kan op papier; er is geen computer nodig.

De instructie telt mee in de tien minuten en staat ook op de slide:

- Wat: basisroute opdracht 2, 3 en 5; verdiepingsroute opdracht 2, 4 en 5.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: tien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat huiswerk is, doe je thuis.
- Klaar: opdracht 6.

| Opdracht | Soort | Inhoud | Minuten basis | Minuten verdieping |
| --- | --- | --- | --- | --- |
| 2 | vastzetting | Van grammatica naar automaat: tekenen en woorden toetsen | 4 (2a en 2b) | 3 (2a tot en met 2c) |
| 3 | vastzetting | Welke regels kunnen een pijl zijn? | 2 | overslaan |
| 4 | verdieping | Haakjes: twee afleidingen en waarom geen automaat | huiswerk (8) | 5 (4a tot en met 4d) |
| 5 | synthese | Kies de beschrijving die past, met een reden | 4 (5a tot en met 5d) | 2 (5e tot en met 5g) |
| 6 | synthese | Extra: een grammatica voor palindromen | extra | huiswerk (8) |

Huiswerk: basis opdracht 4 en de rest van opdracht 5, ongeveer 10 minuten. Verdieping opdracht 6 en de rest van opdracht 5, ongeveer 10 minuten. Wie bij moment 3 of 4 onder de balk zat, werkt de eerste minuten met mij aan opdracht 1c en 1d, de makkelijkste, en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 en 3 vraag ik "Wat is je volgende stap?", bij opdracht 4 en 5 "Hoe controleer je dat?".

## Afsluiting (exit-ticket)

**Slide 14, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Een automaat heeft een pijl met a van S naar A en een lus met b op A; A is de eindtoestand. Schrijf de regels. (doel 1; antwoord: `S → aA`, `A → bA`, `A → ε`)
2. Haakjes die kloppen: past een automaat of heb je een grammatica nodig? Leg uit. (doel 2 en 3; antwoord: een grammatica; hoe diep je in haakjes zit, kan elk getal zijn, een eindige automaat heeft een eindig geheugen; de regel `S → (S)S` doet het wel)
3. Wat snap je nog niet helemaal?

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … % (ε-regel vergeten, of de richting omgedraaid). Vraag 2: goed … %, fout … % ("te lang" of "te groot" in plaats van "geen grens"). Wie "te lang" of "te groot" noemt, krijgt het briefje terug met de vraag "hoe lang is een postcode, en heeft die een automaat?" erbij. Een volgende les over dit onderwerp is er niet; de terugkoppeling is het teruggegeven briefje. Slide 15: drie jassen, één taal. Dit is het einde van B3 en B4.

## Differentiatie havo/vwo

- **Havo:** niet in het havo-programma. Havo sluit B3 en B4 af met B4.4.
- **Basisroute (vwo):** opdracht 2, 3 en 5. De leerling vertaalt van grammatica naar automaat, ziet welke regels pijlen worden, en kiest de beschrijving die past. Geen eigen afleiding.
- **Verdiepingsroute (vwo):** opdracht 2, 4 en 5e tot en met 5g. De leerling leidt haakjeswoorden af met `S → (S)S | ε`, legt met het duivenhokargument uit waarom geen automaat past en gebruikt B4.4 bij opdracht 2c.
- **Sneller klaar (beide):** opdracht 6, een grammatica voor palindromen (abba, aba): de S zit weer in het midden.
- **Meer steun nodig:** opdracht 1 samen afmaken (1c en 1d) en de vertaalregels van slide 6 bij de hand; ze staan ook bovenaan het werkblad.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Grammatica in pijlvorm | grammatica in pijlvorm | Regels van de vorm `A → aB` en `A → ε`, die precies een automaat beschrijven | `S → aA`, `A → bA`, `A → ε` | `S → aSb` |
| Nesten | nesten | Een regel met de nonterminal in het midden, zodat stukken in elkaar zitten | `S → (S)S` | `A → bA` |
| Eindtoestand | eindtoestand | De toestand waar het woord mag stoppen, in de grammatica een regel met ε | A bij `A → ε` | S bij `S → aA` |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een grammatica is altijd krachtiger dan een automaat | Leerling zegt dat elke grammatica meer kan | Slide 4: de tekening en de regels naast elkaar | Slide 4 en 6: een grammatica in pijlvorm kan precies wat een automaat kan; pas met nesten kan hij meer | Hypothese |
| Een regel met een nonterminal is altijd een pijl | Antwoord A of D bij moment 2 | Slide 6: ik zeg erbij dat de nonterminal achteraan staat | Slide 8 en 9: de nonterminal moet helemaal achteraan staan | Hypothese |
| De pijlrichting van een regel mag omgedraaid worden | `T → Sa` bij moment 4 | Slide 6: ik zeg erbij dat links van de pijl staat waar je vandaan komt | Slide 6: links van de pijl staat waar je vandaan komt | Hypothese |
| `A → ε` betekent dat A weggaat of stopt met bestaan | Leerling schrijft geen ε-regel bij een eindtoestand | Slide 3: ik leg ε uit als "hier mag het woord stoppen" | Slide 6: ε is "hier mag het woord stoppen" | Hypothese |
| De grammatica kan tellen | Leerling zegt dat S "telt" hoeveel a's er zijn | Slide 8: ik zeg dat de regel niet telt | Slide 8: er wordt niet geteld, het zit in de regel: een a en een b komen samen | Hypothese |
| Een regel die geen pijl kan zijn, bewijst dat de taal geen automaat heeft | Leerling zegt bij opdracht 3 "dus kan een automaat dit niet" | Slide 8: ik zeg dat de regel geen pijl kan worden, en dat dat nog niets bewijst | De regel kan niet rechtstreeks worden vertaald; of er een andere automaat is, weet je pas met het argument uit B3.5. Voorbeeld: `S → aSa` met `S → a` maakt een oneven aantal a's, en dat kan met twee toestanden | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- B4.5` vanuit `tooling/projects/informatica`). Slide 3, 6, 8 en 12 hangen aan het kliknummer en werken bij terugklikken en springen.
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md). De tekening bij opdracht 1 staat in de map `afb/`.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Kladpapier voor de ontdekking op slide 3 (dient doel 1: de klas zoekt zelf bij elke regel de pijl).
- Alle opdrachten kunnen op papier; Python is niet nodig. Er staan geen foutmeldingen in deze les.
- Slide 10, klik 3 noemt de compiler (patronen voor de woorden, een grammatica voor de opbouw). De taalreferentie van Python (docs.python.org/3/reference/) is zo ingedeeld: het hoofdstuk "Lexical analysis" beschrijft de woorden, zoals de regel voor een getal uit B4.3, en het hoofdstuk "Full Grammar specification" de opbouw. De hoofdstuktitels zijn niet opnieuw opgehaald bij het nalopen (december 2026): controleer ze op docs.python.org voor je ze noemt.
- De componenten `AutomaatTekening` (kopie van B3.4), `GrammaticaAutomaat` en `Nesten` staan in `components/`; de automaten en regels in `components/automaten.ts`.
