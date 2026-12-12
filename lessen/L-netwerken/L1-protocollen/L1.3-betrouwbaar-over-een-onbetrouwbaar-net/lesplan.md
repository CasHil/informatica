# Lesplan L1.3: Betrouwbaar over een onbetrouwbaar net

| | |
| --- | --- |
| **Code** | L1.3 |
| **Domein** | L Netwerken (keuzethema), subdomein L1 Netwerkcommunicatie |
| **Eindtermen** | L1 (beschrijven en analyseren hoe netwerkcomponenten communiceren) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | L1.2 Lagen: van kabel tot app |
| **Volgende les** | L1.4 Wat gebeurt er als het druk wordt? |
| **Voorkennis** | de reis van een pakketje en dat een router alleen de kop verbinding vervangt (L1.2); een protocol als afspraak over formaat en volgorde (L1.1); een ontvanger vraagt een gemist stuk opnieuw en pakketjes hebben een stuknummer (E1.6); alleen opdracht 5: functies, `while`, `random` (D1.7, D1.10, D1.21) |

**Aansluiting op de kern en op de vorige lessen.** In E1.6 vroeg de ontvanger een gemist stuk opnieuw ("stuur stuk 3 opnieuw") en gebruikte hij het stuknummer om de zin weer in elkaar te zetten. Dat herhaal ik niet. Deze les gaat dieper op wat daar open bleef: de zender weet niet dat er iets kwijt is, tenzij er een bevestiging komt. Nieuw zijn de woorden **bevestiging**, **time-out**, **opnieuw sturen** en de twee protocollen van de laag transport, **TCP** en **UDP**. L1.2 heeft TCP al genoemd als protocol van de laag transport en beloofde dat de leerlingen die bij het exit-ticket "internet" schreven op vraag 2 (welke kop is nieuw na een router?) aan het begin van deze les een korte herhaling van de reis krijgen: die staat in "Voorkennis activeren".

**Aanname over de buren.** L1.4 (drukte) gebruikt volgens zijn lesplan het woord "venster" voor "zoveel pakketjes tegelijk onderweg" en legt het zelf uit. Ik gebruik het niet: in dit model stuurt de zender alle stukken tegelijk en wacht daarna. Dat is een vereenvoudiging van het echte TCP en dat zeg ik niet in de les, wel hieronder bij Materiaal. L1.5 (practicum, alleen vwo) gaat ervan uit dat de leerling de woorden bevestiging, time-out en opnieuw sturen kent en dat de zender na een stilte alleen het stuk opnieuw stuurt dat mist; dat staat in stap 1 en 2 van deze les. L2 (adressen, DNS) en L4 (beveiliging) komen hier niet voor.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. **uitleggen** hoe bevestiging, time-out en opnieuw sturen samen een verloren stuk of een verloren bevestiging herstellen, en wat de ontvanger met een dubbel stuk doet (begrijpen). Je laat het zien door in twee zinnen op te schrijven wat de zender doet zonder bevestiging en wat de ontvanger met een dubbel stuk doet;
2. bij een verhaal over verlies **tellen** hoeveel stukken de zender in totaal verstuurt (toepassen). Je laat het zien door het totaal te noteren;
3. **kiezen** of een toepassing TCP (betrouwbaar) of UDP (snel) nodig heeft en dat met een reden onderbouwen (beoordelen). Je laat het zien door bij een toepassing TCP of UDP te kiezen en in één zin waarom.

Waarom dit ertoe doet: elke foto, pagina en elk bericht komt over een net dat soms iets kwijtraakt. Wie weet hoe dat herstel werkt, snapt waarom het soms even stilvalt, en waarom een videogesprek liever een gaatje heeft dan een wachttijd.

De doelen komen op slide 7, na het spel. Dat is een bewuste keuze: de leerlingen bedenken eerst zelf een manier om verlies te ontdekken, daarna geef ik die een naam en zeg ik wat ze ermee gaan kunnen. De slide toont per doel het werkwoord en het criterium. Elk doel is op hetzelfde niveau gecontroleerd: doel 1 bij controle 1 en 2 en in vraag 1 van het exit-ticket, doel 2 bij controle 3 en in vraag 2, doel 3 bij controle 4 en in vraag 3.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over de reis van L1.2 | Schrijft een letter, steekt het bordje op |
| 0:04 | Ontdekken, ronde 1 | 3, 4 | Deelt kanaalkaarten uit, laat spelen zonder in te grijpen | Zender, kanaal of ontvanger, alleen de zender praat |
| 0:07 | Ontdekken, ronde 2 | 5 | Laat de ontvanger terugsturen, loopt rond | Bedenkt zelf een terugmelding, speelt met een nieuw woord |
| 0:12 | Nabespreking en de naam | 6 | Noemt bevestiging, time-out en opnieuw sturen | Zegt wat er terugkwam, schrijft de drie woorden op |
| 0:15 | Leerdoelen | 7 | Benoemt de drie doelen en het waarom | Luistert |
| 0:16 | Uitleg stap 1: één verlies herstellen | 8, 9 | Laat het herstel stap voor stap zien, controle 1 | Voorspelt per klik, beantwoordt controle 1 |
| 0:21 | Uitleg stap 2 en voordoen: ook een bevestiging raakt zoek | 10, 11 | Denkt hardop bij twee verliezen, controle 2 | Voorspelt, beantwoordt controle 2 |
| 0:27 | Begeleide inoefening | 12 | Laat stukken tellen, controle 3 | Telt zelf, beantwoordt controle 3 |
| 0:29 | Uitleg stap 3: TCP of UDP | 13, 14 | Zet TCP naast UDP, controle 4 | Kiest per toepassing, beantwoordt controle 4 |
| 0:33 | Zelfstandig werken | 15 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 16, 17 | Exit-ticket, vooruitblik | Vult briefje in |

Totale tijd: 4 (voorkennis) + 10 (ontdekken en nabespreking) + 1 (naam) + 1 (doelen) + 5 (stap 1 en controle 1) + 6 (stap 2, voordoen en controle 2) + 2 (begeleid en controle 3) + 4 (stap 3 en controle 4) + 13 (zelfstandig) + 4 (afsluiting) = 50 minuten.

Het langste stuk uitleg achter elkaar is het voordoen op slide 10: 5 minuten, met een voorspelling van de klas bij elke klik.

**Loopt de les uit?** Eerst vervalt slide 13, de vergelijking van TCP en UDP in twee kolommen: ik zeg in twee zinnen wat het verschil is en ga naar controle 4 (slide 14). Daarna kort ik het zelfstandig werken in tot 10 minuten: havo doet dan opdracht 1 en 3, vwo opdracht 1, 3 en een deel van 4; opdracht 2 wordt huiswerk. Ronde 2 van het spel verkort ik tot drie minuten. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Eén ophaalvraag uit L1.2: een router stuurt een pakketje door, welke kop is nieuw? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: A (verbinding).
- Wie B kiest (internet), denkt dat het adres onderweg verandert. De kop internet blijft gelijk tot de server.
- Wie C of D kiest, ziet niet welke kop over de volgende buur gaat.
- L1.2 beloofde: wie op het exit-ticket "internet" schreef, krijgt nu één minuut herhaling. Dat doe ik zo: L1.2 slide 10 (klik 1 en 2) en de zin "De router vervangt alleen de kop verbinding."
- Tweede vraag, mondeling, uit E1.6: "Een pakketje heeft een stuknummer. Waarvoor is dat nuttig?" Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Goed: de ontvanger ziet aan het nummer welk stuk ontbreekt en kan dat stuk opnieuw vragen. Zegt de leerling "voor de volgorde", dan klopt dat deels; ik vul het ontbrekende stuk aan. Dat gebruik ik straks: ook een ontvanger moet kunnen merken dat er iets mis is.
- Bij minder dan 80% goed neem ik één minuut: de reis van het pakketje, kort.
- Na de klik: "Die reis ging goed. Vandaag gaat het mis: wat als een pakketje onderweg zoekraakt? Dat gaan jullie zelf uitzoeken."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 6 | Zonder terugmelding weet de zender niet of er iets kwijt is: de bevestiging (zelf ontdekt, daarna de naam) | Nog geen time-out als woord, geen TCP |
| 1 | 8 | Bevestiging, time-out en opnieuw sturen herstellen één kwijt stuk | Hoe lang de time-out is, hoeveel stukken tegelijk (L1.4) |
| 2 | 10 | Ook een bevestiging kan zoekraken. De zender kan het verschil niet zien, dus stuurt hij opnieuw, en de ontvanger gooit het dubbele weg met het stuknummer | Volgorde van aankomst, versleuteling (L4) |
| 3 | 13, 14 | De laag transport kent twee protocollen: TCP bevestigt en stuurt opnieuw, UDP stuurt en vergeet. Je kiest wat bij de toepassing past | Hoe UDP en TCP in detail werken |

**Ontdekken (slide 3 tot en met 6, 10 minuten).** Het kanaalspel in groepjes van drie: zender (Z), kanaal (K) en ontvanger (O). Z en O zitten zo dat ze elkaar niet zien en niet kunnen praten; ze kunnen alleen strookjes doorgeven via K.

1. **Uitdelen.** Per groepje een kanaalkaart (zie Materiaal), strookjes papier en voor Z het woord van ronde 1. De woorden hebben zes letters en verschillen per groepje. Op het werkblad staan de tabellen voor O.
2. **Ronde 1 (3 minuten).** Z schrijft zes strookjes (nummer en letter, bijvoorbeeld `3 N`) en geeft ze één voor één aan K. K leest per strookje het volgende getal van de kanaalkaart. 1 of 2: het strookje is kwijt, K legt het opzij. Anders geeft K het aan O. O schrijft het op bij het nummer. Alleen Z stuurt. Na ronde 1 zegt O wat hij heeft: letters en gaten. Het woord is bijna nooit compleet; dat is de bedoeling.
3. **Ronde 2 (5 minuten).** Nieuw woord, kanaalkaart gaat verder. Nu mag O strookjes terugsturen, ook via K, en K gebruikt ook daar voor elk strookje het volgende getal. Eerst 30 seconden afspraken tussen Z en O (zonder dat K het hoort). Ik noteer wat ik zie: een letter terug, een lijstje met wat er is, "ontvangen" per stuk. Stop na 4 minuten spelen.
4. **Nabespreking en naam (slide 6, 2 minuten).** "Wie had het hele woord in ronde 1? In ronde 2?" "Wat stuurde de ontvanger terug?" "Wat deed de zender als er niets terugkwam?" Dan de woorden op het bord: **bevestiging**, **time-out** (een tijd wachten), **opnieuw sturen**.

**Verbinding:** op slide 8 zeg ik dat wat de klas in ronde 2 terugstuurde nu bevestiging heet (van spel naar vakterm), en op slide 13 koppel ik TCP aan wat ze net zagen en UDP aan telefoneren (leefwereld).

**Demo's.** Bij het herstel (slide 8) en de bevestiging die zoekraakt (slide 10) voorspelt de klas bij elke klik. Ik zeg waarop ze let: wat de zender wel en niet ziet. Daarna verklaart een leerling waarom alleen stuk 2 opnieuw gaat (slide 8) en waarom de zender beide stukken opnieuw stuurt (slide 10).

Ik zeg tot slide 6 niets over bevestigen of opnieuw sturen. Vragen die helpen: "Hoe weet Z dat er iets kwijt is?", "Wat doet hij dan?", "Hoe lang wacht je?" Bedenken leerlingen de terugmelding van E1.6 ("stuur stuk 3 opnieuw"), laat dat toe en vraag: "Hoe weet O dat het laatste stuk mist? En als die vraag zelf zoekraakt?" Een zender die bevestigingen wil zien, lost dat op.

## Voordoen (hardop denken)

**Slide 10, 5 minuten.** Dezelfde zes stukken (KANAAL), nu raakt ook een bevestiging zoek. Eén klik per denkstap. Voor elke klik vraag ik de klas: "Wat denk je dat er nu gebeurt?"

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "De zender stuurt alle zes en wacht." |
| 2 | "Stuk 2 raakt zoek. Dat gaat net als zonet." |
| 3 | "De ontvanger bevestigt vijf stukken. Maar kijk: de bevestiging van stuk 5 raakt zoek. Dat stuk is wel aangekomen." |
| 4 | "De zender mist twee bevestigingen, bij stuk 2 en bij stuk 5. Wat ziet hij? Alleen stilte. Hij weet niet of het stuk kwijt is of de bevestiging." |
| 5 | "Na de time-out stuurt hij beide opnieuw. Dat zijn twee stukken extra: acht in totaal. Hij kan niet anders: hij weet niet welke van de twee zoek was." |
| 6 | "Stuk 2 is nieuw voor de ontvanger. Stuk 5 had hij al. Hij kent het stuknummer, dus hij gooit het weg. Maar hij bevestigt wel weer: anders blijft de zender stuk 5 eindeloos opnieuw sturen." |
| 7 | "Nu komen de twee bevestigingen aan. Alles is bevestigd. Acht stukken verstuurd, zes nodig." |

Slide 8 (één verlies) loop ik met dezelfde vraag door: "Wat gebeurt er nu?" Daar blijft de uitleg per klik korter, omdat er maar één kwijt stuk is.

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | De zender hoort niets over stuk 4. Wat weet hij? | B (stuk 4 of de bevestiging is kwijt, of nog onderweg) | 1 | Slide 8, klik 3 en 4: wat ziet de zender precies? |
| 2 | 11 | Stuk 5 komt twee keer aan. Wat doet de ontvanger? | C (weggooien en weer bevestigen) | 1 | Slide 10, klik 6 en 7 |
| 3 | 12 | Acht stukken, stuk 3 en de bevestiging van stuk 6 raken zoek: hoeveel stukken verstuurt de zender? | A (10) | 2 | Slide 10, klik 5: wijs elk stuk aan en tel hardop |
| 4 | 14 | TCP of UDP bij vier toepassingen | TCP, UDP, TCP, UDP | 3 | Nog één rij op het bord: een foto versturen (TCP) |

**Begeleide inoefening (slide 8 tot en met 12).** Ik doe: slide 8 en slide 10 stap voor stap. Wij doen: controle 1 en 2, waar de klas redeneert wat de zender en de ontvanger kunnen weten. Jij doet: controle 3, een nieuw verhaal dat de leerlingen zelf tellen, en daarna opdracht 1 van het werkblad in de eerste minuten van het zelfstandig werken.

Wat de foute antwoorden betekenen:

- Moment 1, A: de leerling denkt dat stilte altijd verlies van het stuk betekent. De zender kan het verschil niet zien.
- Moment 1, C: de leerling bedenkt een oorzaak die er niet staat. Moment 1, D: de leerling ziet één kwijt stuk als een kapot net.
- Moment 2, A: de leerling zet het stuk dubbel in het woord (KANAAAL). Het stuknummer laat zien dat het al in het woord zit.
- Moment 2, B: de leerling ziet niet dat de zender de bevestiging nodig heeft. Zonder bevestiging stuurt hij oneindig opnieuw.
- Moment 2, D: de leerling haalt de volgorde van stukken door elkaar.
- Moment 3, B (9): de leerling telt maar één stuk opnieuw. Moment 3, C (8): de leerling telt alleen de eerste keer. Moment 3, D (12): de leerling telt twee extra per kwijt stuk.
- Moment 4, "TCP" bij videobellen of online spel: de leerling denkt dat betrouwbaar altijd beter is. Laat het verschil in wachten zien: een stukje beeld dat te laat is, is niets meer waard.

## Zelfstandig werken

**Slide 15, 13 minuten.** Begin pas als controle 2 tot en met 4 goed gingen. Gingen ze niet goed, doe dan eerst opdracht 1a samen en kort het zelfstandig werken in tot 10 minuten. De instructie telt mee in de minuten en staat ook op de slide:

- Wat: havo opdracht 1, 2 en 3; vwo opdracht 1, 3 en 4. Vond je controle 1, 2 of 3 lastig, begin dan met 1a.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: dertien minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat huiswerk heet, doe je thuis.
- Klaar: opdracht 5 (computer).

Het werkblad kan op papier; alleen opdracht 5 vraagt een computer met Python.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 1 | vastzetting | Een verhaal met verlies lezen en tellen (4 stukken) | in de les | in de les | 3 |
| 2 | vastzetting | Zelf een overdracht doen met een dobbelreeks | in de les | overslaan | 4 |
| 3 | verdieping | TCP of UDP kiezen | in de les | in de les | 3 |
| 4 | verdieping | Redeneren: de time-out, het stuknummer, de bevestiging van een dubbel stuk | huiswerk | in de les | 5 in de les |
| 5 | synthese | Python: het verhaal simuleren | huiswerk (a en b) | huiswerk (a, b en c) | 15 |

Bij elkaar in de les: havo 3 + 4 + 3 = 10 minuten, vwo 3 + 3 + 5 = 11 minuten. Er blijven twee tot drie minuten over om te beginnen en voor vragen. Het opstarten van een computer is in dit schema niet nodig. Huiswerk: havo ongeveer 15 minuten (opdracht 4 en 5a, b), vwo ongeveer 20 minuten (opdracht 5).

Ik loop eerst langs de leerlingen die bij controle 1, 2 of 3 twijfelden. Wie onder de balk bleef, werkt de eerste minuten met mij aan opdracht 1 en gaat daarna zelfstandig verder. Ik geef opmerkingen over de aanpak, geen cijfer: bij opdracht 1 en 2 vraag ik "Wat is je volgende stap?", bij 3 en 4 "Hoe controleer je dat?".

## Afsluiting (exit-ticket)

**Slide 16, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Wat doet de zender als hij geen bevestiging krijgt? (doel 1; antwoord: hij wacht een tijd, de time-out, en stuurt het stuk opnieuw)
2. Zes stukken. Stuk 2 en de bevestiging van stuk 4 raken zoek. Hoeveel stukken verstuurt de zender in totaal? (doel 2; antwoord: 8)
3. Noem een toepassing die UDP kiest. Waarom? (doel 3; antwoord: bijvoorbeeld videobellen of een online spel, wachten is erger dan een gat)
4. Wat snap je nog niet?

Na de les noteer ik per vraag het percentage. Vraag 1: goed … %. Vraag 2: 8 … %, 7 … %, 6 … %, anders … %. Vraag 3: UDP met reden … %, TCP … %. Wie 7 schrijft, telt het stuk bij de verloren bevestiging niet mee: de zender weet niet dat het stuk wel aankwam. Heeft minder dan 80% vraag 2 goed, dan begin ik L1.4 met één extra telopgave.

Slide 17 is de vooruitblik: elk kwijt stuk kost tijd. Wat als er heel veel kwijtraken omdat het druk is?

## Differentiatie havo/vwo

- **Havo:** het herstel volgen en tellen (opdracht 1 tot en met 3). Opdracht 4 (redeneren) en 5a, b (Python) zijn huiswerk.
- **Vwo:** hetzelfde, maar met redeneren over het ontwerp (opdracht 4: waarom een dubbel stuk toch weer bevestigd wordt, wat een time-out te kort of te lang doet) en in Python de verwachte aantallen berekenen (opdracht 5c: gemiddeld 1 / (1 − kans)² pogingen per stuk). Dat sluit aan op wat een kans is in de wiskunde; het werkblad geeft de formule.
- **Sneller klaar (beide):** opdracht 5.
- **Meer steun nodig:** opdracht 1 samen doen met de tijdlijn naast het blad; bij opdracht 2 per worp hardop zeggen "1 of 2 is kwijt".

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Bevestiging | bevestiging | Een bericht van de ontvanger dat een stuk is aangekomen | "Stuk 3 ontvangen" | Het stuk zelf |
| Time-out | time-out | De tijd die de zender wacht op een bevestiging | Na de time-out volgt opnieuw sturen | Een vast aantal seconden voor altijd |
| Opnieuw sturen | opnieuw sturen | De zender stuurt een stuk nog eens als de bevestiging uitblijft | Stuk 2 gaat na de time-out nog een keer | Het hele woord opnieuw beginnen |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De zender weet dat er iets kwijt is | "Hij ziet toch dat het mist" bij controle 1 | Ronde 2 laten spelen zonder in te grijpen | Controle 1: stilte is stilte, de zender ziet niets | Hypothese |
| Stilte betekent dat het stuk kwijt is | Antwoord A bij controle 1 | Bij klik 3 van slide 10 laten voorspellen wat de zender ziet | Slide 10, klik 4: stuk 5 was wel aangekomen | Hypothese |
| De ontvanger moet een dubbel stuk negeren | Antwoord B bij controle 2 | Slide 10 laten voorspellen wat de ontvanger doet | Slide 10, klik 6: anders stuurt de zender eeuwig opnieuw | Hypothese |
| Betrouwbaar is altijd beter | "TCP" bij videobellen | Eerst vragen "zou je altijd TCP willen?" (slide 13) | Een stukje beeld dat te laat is, is niets meer waard | Hypothese |
| Opnieuw sturen kost niets | Zegt dat het "maar één stuk extra" is | Het totaal laten tellen (controle 3) | Tel samen: bij 8 stukken met twee verliezen zijn het er 10 | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- L1.3` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling (het bovenste deel is "Ontdekken"), en de [antwoorden](antwoorden.md).
- Het kanaalspel (slide 3 tot en met 5) dient doel 1: de leerlingen ontdekken zelf dat een terugmelding nodig is.
- Wisbordjes en stiften, ongeveer 15 strookjes papier per groepje van drie, briefjes voor het exit-ticket.
- Per groepje één kanaalkaart. Kopieer en knip; de getallen staan in volgorde van links naar rechts, rij voor rij. Bij 1 of 2 raakt het strookje kwijt. De woorden van ronde 1 en 2 staan erbij; de eerste zes getallen zijn voor ronde 1, de rest voor ronde 2.
  - Kaart A (KANAAL, daarna ROUTER): 3 1 1 5 3 4 | 4 5 3 2 6 2 3 4 1 2 5 4 1 1 1 6 4 4 1 5 6 6 4 3. In ronde 1 zijn strookje 2 en 3 kwijt (ontvanger heeft K _ _ A A L).
  - Kaart B (PAKKET, daarna ZENDER): 2 6 2 6 4 4 | 1 4 1 5 1 3 3 6 5 4 2 4 4 3 4 2 1 1 6 4 1 5 1 6. In ronde 1 zijn strookje 1 en 3 kwijt (ontvanger heeft _ A _ K E T).
  - Kaart C (SERVER, daarna SCHERM): 5 6 1 1 6 4 | 3 6 1 3 1 6 4 1 4 1 1 3 4 1 3 1 3 3 1 3 4 1 4 4. In ronde 1 zijn strookje 3 en 4 kwijt (ontvanger heeft S E _ _ E R).
  - Heb je meer groepjes, geef dan dezelfde kaarten aan twee groepjes met een ander woord, of schuif de kaart een plek op.
- Computers met Python voor opdracht 5 (mag ook als huiswerk). De code gebruikt `random`, `while` en een functie; geen foutmeldingen op de slides, dus geen verschil tussen Python-versies.
- Vereenvoudigd model: echt TCP stuurt meerdere stukken tegelijk met een venster (L1.4) en bevestigt het hoogste stuknummer dat aaneengesloten is aangekomen, niet elk stuk apart. TCP is beschreven in RFC 9293 (IETF, 2022), UDP in RFC 768 (1980) (bron: W. Eddy (2022), Transmission Control Protocol (TCP), RFC 9293; J. Postel (1980), User Datagram Protocol, RFC 768 (rfc-editor.org), https://www.rfc-editor.org/rfc/rfc9293, geraadpleegd 2026-12-08). Dat TCP bevestigt en opnieuw stuurt en UDP niet, is de kern van het verschil.
- TCP en UDP bij videobellen en online spellen: "vaak" is het juiste woord; sommige diensten gebruiken andere mengvormen. Tip: bespreek de voorbeelden van slide 14 klassikaal als iemand een uitzondering noemt.
- Slide 8 en 10 bedien ik zelf met klikken; ze tonen hetzelfde bij vooruit en terug klikken.
