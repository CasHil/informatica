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

**Aansluiting.** In E1.6 vroeg de ontvanger een gemist stuk opnieuw en zette hij met het stuknummer de zin weer in elkaar. Wat daar open bleef: de zender weet niet dat er iets kwijt is, tenzij er een bevestiging komt. Nieuw zijn **bevestiging**, **time-out**, **opnieuw sturen** en de twee protocollen van de laag transport, **TCP** en **UDP**. L1.4 gebruikt het woord venster; deze les niet, want hier stuurt de zender alle stukken tegelijk en wacht daarna. L1.5 rekent op de drie nieuwe woorden en op het idee dat de zender alleen het stuk opnieuw stuurt dat niet bevestigd is.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. **uitleggen** hoe bevestiging, time-out en opnieuw sturen samen een verloren stuk of een verloren bevestiging herstellen, en wat de ontvanger met een dubbel stuk doet (begrijpen). Je laat het zien in twee zinnen: wat de zender doet zonder bevestiging, en wat de ontvanger met een dubbel stuk doet.
2. bij een verhaal over verlies **tellen** hoeveel stukken de zender in totaal verstuurt (toepassen). Je laat het zien door het totaal op te schrijven.
3. **kiezen** of een toepassing TCP (betrouwbaar) of UDP (snel) nodig heeft, met een reden (beoordelen). Je laat het zien door bij een toepassing TCP of UDP te kiezen en in één zin te zeggen waarom.

Waarom dit ertoe doet: elke foto, pagina en elk bericht gaat over een net dat soms iets kwijtraakt. Wie weet hoe het herstel werkt, snapt waarom het soms even stilvalt, en waarom een videogesprek liever een gat heeft dan een wachttijd. De doelen komen pas op slide 7: de klas bedenkt eerst zelf hoe je verlies merkt.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over de reis van L1.2 | Schrijft een letter op |
| 0:04 | Ontdekken, ronde 1 | 3 en 4 | Deelt kanaalkaarten uit, laat spelen | Zender, kanaal of ontvanger; alleen de zender stuurt |
| 0:07 | Ontdekken, ronde 2 | 5 | Laat de ontvanger terugsturen, loopt rond | Bedenkt een terugmelding, speelt met een nieuw woord |
| 0:12 | Nabespreking en de naam | 6 | Noemt bevestiging, time-out en opnieuw sturen | Vertelt wat er terugkwam, schrijft de woorden op |
| 0:15 | Leerdoelen | 7 | Noemt de drie doelen | Luistert |
| 0:16 | Uitleg: één verlies herstellen | 8 en 9 | Toont het herstel stap voor stap, wisbordvraag | Voorspelt per klik |
| 0:21 | Voordoen: een bevestiging raakt zoek | 10 en 11 | Denkt hardop bij twee verliezen, wisbordvraag | Voorspelt per klik |
| 0:27 | Begeleide inoefening | 12 | Laat stukken tellen | Telt zelf, schrijft het totaal op |
| 0:29 | Uitleg: TCP of UDP | 13 en 14 | Zet TCP naast UDP, wisbordvraag | Kiest per toepassing |
| 0:33 | Zelfstandig werken | 15 | Loopt rond, begint bij wie twijfelde | Werkblad, eigen route |
| 0:46 | Afsluiting | 16 en 17 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 10: 5 minuten, en de klas voorspelt bij elke klik.

> **Loopt de les uit?** Vat slide 13 (TCP naast UDP) samen in twee zinnen en ga door naar controle 4. Kort ronde 2 van het spel in tot drie minuten. Kort het zelfstandig werken in tot 10 minuten: havo doet opdracht 1 en 3, vwo opdracht 1, 3 en een deel van 4. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Een router stuurt een pakketje door: welke kop is nieuw (L1.2)? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: A (verbinding).
- B (internet): denkt dat het adres onderweg verandert.
- C of D: ziet niet welke kop over de volgende buur gaat.

Heeft minder dan 80% het goed, of schreef een deel van de klas "internet" op het exit-ticket van L1.2? Toon dan L1.2 slide 10, klik 1 en 2, en zeg: "De router vervangt alleen de kop verbinding."

Vraag daarna mondeling (E1.6): "Een pakketje heeft een stuknummer. Waarvoor is dat nuttig?" Goed: de ontvanger ziet welk stuk ontbreekt. "Voor de volgorde" klopt deels; vul het aan. Zeg na de klik: "Die reis ging goed. Vandaag gaat het mis: wat als een pakketje zoekraakt?"

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 6 | Zonder terugmelding weet de zender niet of er iets kwijt is: de bevestiging | De woorden time-out en TCP |
| 1 | 8 | Bevestiging, time-out en opnieuw sturen herstellen een kwijt stuk | Hoe lang de time-out is, het venster (L1.4) |
| 2 | 10 | Ook een bevestiging kan zoekraken. De zender ziet het verschil niet en stuurt opnieuw; de ontvanger gooit het dubbele stuk weg | De volgorde van aankomst |
| 3 | 13 en 14 | TCP bevestigt en stuurt opnieuw, UDP stuurt en vergeet. Je kiest wat bij de toepassing past | De details van TCP en UDP |

**Slides 3 tot 6, 11 minuten: het kanaalspel.** Groepjes van drie: zender (Z), kanaal (K) en ontvanger (O). Z en O zien elkaar niet en praten niet; alleen K geeft strookjes door. Zeg tot slide 6 niets over bevestigen of opnieuw sturen.

1. Deel per groepje een kanaalkaart, strookjes papier en voor Z het woord van ronde 1 uit (zie Materiaal).
2. Ronde 1, 3 minuten: Z schrijft zes strookjes met nummer en letter, zoals `3 N`, en geeft ze één voor één aan K. K kijkt per strookje naar het volgende getal op de kaart: bij 1 of 2 legt K het weg, anders geeft K het aan O. O vult de tabel op het werkblad in. Het woord is daarna bijna nooit compleet; dat is de bedoeling.
3. Ronde 2, 5 minuten: nieuw woord, de kaart loopt door. Nu mag O strookjes terugsturen, ook via K en met hetzelfde risico. Z en O spreken eerst 30 seconden af, zonder dat K het hoort. Kijk wat ze terugsturen: een letter, een lijstje, "ontvangen" per nummer.
4. Slide 6, 2 minuten: vraag "Wie had het hele woord in ronde 1? En in ronde 2?", "Wat stuurde de ontvanger terug?" en "Wat deed de zender als er niets terugkwam?" Zet dan op het bord: **bevestiging**, **time-out** (een tijd wachten) en **opnieuw sturen**. Vraag op het wisbordje: "De ontvanger heeft stuk 2 gekregen. Is het stuk zelf een bevestiging, ja of nee?" Goed: nee (controle 1a).

Helpt het, vraag dan: "Hoe weet Z dat er iets kwijt is?" of "Hoe lang wacht je?" Bedenkt een groepje "stuur stuk 3 opnieuw" (zoals in E1.6), vraag dan: "Hoe weet O dat het laatste stuk mist? En als die vraag zelf zoekraakt?"

**Slide 8, 3 minuten.** Eén kwijt stuk. Vraag vóór elke klik: "Wat gebeurt er nu?" Laat na afloop een leerling uitleggen waarom alleen stuk 2 opnieuw gaat.

**Slide 13, 2 minuten.** TCP bevestigt en stuurt opnieuw, net als in het spel. UDP stuurt en vergeet, zoals bij telefoneren: een woord dat wegvalt, vraag je niet terug. Vraag: "Zou je altijd TCP willen?"

**Verbinding:** zeg op slide 8 dat wat de klas in ronde 2 terugstuurde, een bevestiging heet.

## Voordoen (hardop denken)

**Slide 10, 5 minuten.** Dezelfde zes stukken (KANAAL), nu raakt ook een bevestiging zoek. Vraag vóór elke klik: "Wat gebeurt er nu?"

| Klik | Wat je zegt |
| --- | --- |
| 1 | "De zender stuurt alle zes en wacht." |
| 2 | "Stuk 2 raakt zoek, net als zonet." |
| 3 | "De ontvanger bevestigt vijf stukken. Maar de bevestiging van stuk 5 raakt zoek. Dat stuk is wel aangekomen." |
| 4 | "De zender mist twee bevestigingen, van stuk 2 en stuk 5. Wat ziet hij? Alleen stilte. Hij weet niet of het stuk kwijt is of de bevestiging." |
| 5 | "Na de time-out stuurt hij beide opnieuw. Dat zijn er acht in totaal. Hij kan niet anders." |
| 6 | "Stuk 2 is nieuw voor de ontvanger. Stuk 5 had hij al: het stuknummer laat dat zien, dus hij gooit het weg. Maar hij bevestigt het wel, anders blijft de zender stuk 5 opnieuw sturen." |
| 7 | "Nu komen beide bevestigingen aan. Acht stukken verstuurd, zes nodig." |

Laat na klik 5 een leerling uitleggen waarom de zender beide stukken opnieuw stuurt.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1a | 6 | Het stuk is aangekomen. Is het stuk zelf een bevestiging? (ja of nee) | Nee | 1 | Zeg: de bevestiging is het bericht dat terugkomt, niet het stuk |
| 1 | 9 | De zender hoort niets over stuk 4. Wat weet hij? | B (stuk 4 of de bevestiging is kwijt, of nog onderweg) | 1 | Slide 8, klik 3 en 4: wat ziet de zender precies? |
| 1b | 9 | Stuurt de zender stuk 2 opnieuw voordat de time-out voorbij is? (ja of nee) | Nee | 1 | Slide 8, klik 3: eerst wachten, dan opnieuw sturen |
| 1c | 9 | Stuk 2 is kwijt. Stuurt de zender het hele woord opnieuw? (ja of nee) | Nee | 1 | Slide 8, klik 4: alleen stuk 2 gaat opnieuw |
| 2 | 11 | Stuk 5 komt twee keer aan. Wat doet de ontvanger? | C (weggooien en opnieuw bevestigen) | 1 | Slide 10, klik 6 en 7 |
| 3 | 12 | Acht stukken; stuk 3 en de bevestiging van stuk 6 raken zoek. Hoeveel stukken verstuurt de zender? | A (10) | 2 | Slide 10, klik 5: wijs elk stuk aan en tel hardop |
| 4 | 14 | TCP of UDP bij vier toepassingen | TCP, UDP, TCP, UDP | 3 | Nog één op het bord: een foto versturen (TCP) |

Wat een fout antwoord betekent:

- Moment 1a, ja: ziet het stuk en de terugmelding als hetzelfde.
- Moment 1b, ja: ziet de time-out niet als wachttijd.
- Moment 1c, ja: denkt dat opnieuw sturen het hele woord betreft.
- Moment 1, A: denkt dat stilte altijd betekent dat het stuk kwijt is. C: bedenkt een oorzaak die er niet staat. D: ziet één kwijt stuk als een kapot net.
- Moment 2, A: zet het stuk dubbel in het woord (KANAAAL). B: ziet niet dat de zender de bevestiging nodig heeft. D: haalt de volgorde van de stukken door elkaar.
- Moment 3, B (9): telt maar één stuk opnieuw. C (8): telt alleen de eerste keer. D (12): telt twee extra per verlies.
- Moment 4, TCP bij videobellen of een spel: denkt dat betrouwbaar altijd beter is. Een stukje beeld dat te laat komt, is niets meer waard.

**Slides 8 tot 12.** Jij doet slide 8 en 10 voor. Bij controle 1 en 2 redeneert de klas wat zender en ontvanger kunnen weten. Controle 3 is een nieuw verhaal dat iedereen alleen telt.

**Slide 15, voor de timer start.** Doe opdracht 1a samen. Vraag: "Wat weet je al? Welke stukken stuurde de zender twee keer?" Geef alleen een vraag als hulp. Daarna maakt iedereen opdracht 1 alleen.

## Zelfstandig werken

**Slide 15, 13 minuten.** Begin pas als controle 2 tot en met 4 goed gingen. Anders maak je eerst opdracht 1a tot en met 1c samen en kort je in tot 10 minuten. Alles in de les kan op papier; alleen opdracht 5 vraagt een computer met Python.

De route staat op de slide: havo maakt opdracht 1, 2 en 3, vwo opdracht 1, 3 en 4. De eerste twee minuten werkt iedereen alleen. Wie klaar is, begint aan opdracht 5.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 1 | vastzetting | Een verhaal met verlies tellen (4 stukken) | in de les (3 min) | in de les (3 min) |
| 2 | vastzetting | Een overdracht met dobbelstenen | in de les (4 min) | overslaan |
| 3 | verdieping | TCP of UDP kiezen | in de les (3 min) | in de les (3 min) |
| 4 | verdieping | Redeneren over time-out, dubbele stukken en stuknummers | huiswerk | in de les (5 min) |
| 5 | synthese | Python: verlies simuleren | huiswerk, a tot en met g | huiswerk, a tot en met j |

Huiswerk: havo ongeveer 20 minuten (opdracht 4 en 5a tot en met 5g), vwo ongeveer 25 minuten (opdracht 5). Opdracht 5 gebruikt `random`, `while` en een functie.

Wie bij controle 1, 2 of 3 onder de 80% zat, maakt de eerste minuten met jou opdracht 1. Vraag tijdens het rondlopen: "Wat is je volgende stap?" (opdracht 1 en 2) of "Hoe controleer je dat?" (opdracht 3 en 4). Zeg bij opdracht 2 per worp hardop: "1 of 2 is kwijt."

## Afsluiting (exit-ticket)

**Slide 16, 4 minuten.** Vier vragen op een briefje met naam, inleveren bij de deur:

1. Wat doet de zender als hij geen bevestiging krijgt? (doel 1: hij wacht de time-out af en stuurt het stuk opnieuw)
2. Zes stukken. Stuk 2 en de bevestiging van stuk 4 raken zoek. Hoeveel stukken verstuurt de zender in totaal? (doel 2: 8)
3. Noem een toepassing die UDP gebruikt. Waarom? (doel 3: bijvoorbeeld videobellen of een online spel; wachten is erger dan een gat)
4. Wat snap je nog niet helemaal?

Na de les: vraag 1 goed … %. Vraag 2: 8 … %, 7 … %, 6 … %. Vraag 3: UDP met reden … %, TCP … %. Wie 7 schrijft, telt het stuk bij de verloren bevestiging niet mee. Heeft minder dan 80% vraag 2 goed, begin L1.4 dan met één extra telopgave.

**Slide 17, 1 minuut.** Vooruitblik: elk kwijt stuk kost tijd. Wat als er heel veel kwijtraken omdat het druk is?

## Differentiatie havo/vwo

- **Havo:** het herstel volgen en tellen (opdracht 1 tot en met 3). Redeneren (4) en Python (5a tot en met 5g) zijn huiswerk.
- **Vwo:** redeneren over het ontwerp: waarom een dubbel stuk toch bevestigd wordt en wat een te korte of te lange time-out doet (opdracht 4). In Python het verwachte aantal pogingen uitrekenen met 1 / (1 − kans)² (5h tot en met 5j); de formule staat op het werkblad.
- **Sneller klaar:** opdracht 5.
- **Meer steun nodig:** opdracht 1 samen, met de tijdlijn naast het blad.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Bevestiging | bevestiging | Een bericht van de ontvanger dat een stuk is aangekomen | "Stuk 3 ontvangen" | Het stuk zelf |
| Time-out | time-out | De tijd die de zender wacht op een bevestiging | Na de time-out volgt opnieuw sturen | Een vast aantal seconden voor altijd |
| Opnieuw sturen | opnieuw sturen | De zender stuurt een stuk nog eens als de bevestiging uitblijft | Stuk 2 gaat na de time-out nog een keer | Het hele woord opnieuw beginnen |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De zender weet dat er iets kwijt is | "Hij ziet toch dat het mist" | Laat ronde 2 spelen zonder in te grijpen | Controle 1: stilte is stilte, de zender ziet niets | hypothese |
| Stilte betekent dat het stuk kwijt is | Moment 1, A | Laat bij slide 10, klik 3 voorspellen wat de zender ziet | Slide 10, klik 4: stuk 5 was wel aangekomen | hypothese |
| De ontvanger moet een dubbel stuk negeren | Moment 2, B | Laat op slide 10 voorspellen wat de ontvanger doet | Slide 10, klik 6: anders stuurt de zender eindeloos opnieuw | hypothese |
| Betrouwbaar is altijd beter | TCP bij videobellen | Vraag op slide 13: "Zou je altijd TCP willen?" | Een stukje beeld dat te laat komt, is niets meer waard | hypothese |
| Opnieuw sturen kost niets | "Het is maar één stuk extra" | Laat het totaal tellen (controle 3) | Tel samen: acht stukken met twee verliezen worden er tien | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md) (één per leerling; bovenaan het spel).
- Wisbordjes en stiften, ongeveer 15 strookjes papier per groepje van drie, briefjes voor het exit-ticket.
- Per groepje één kanaalkaart. Kopieer en knip. De getallen worden van links naar rechts gebruikt; de eerste zes zijn voor ronde 1, de rest voor ronde 2. Bij 1 of 2 raakt het strookje kwijt.
  - Kaart A (KANAAL, daarna ROUTER): 3 1 1 5 3 4 | 4 5 3 2 6 2 3 4 1 2 5 4 1 1 1 6 4 4 1 5 6 6 4 3. In ronde 1 zijn strookje 2 en 3 kwijt (K _ _ A A L).
  - Kaart B (PAKKET, daarna ZENDER): 2 6 2 6 4 4 | 1 4 1 5 1 3 3 6 5 4 2 4 4 3 4 2 1 1 6 4 1 5 1 6. In ronde 1 zijn strookje 1 en 3 kwijt (_ A _ K E T).
  - Kaart C (SERVER, daarna SCHERM): 5 6 1 1 6 4 | 3 6 1 3 1 6 4 1 4 1 1 3 4 1 3 1 3 3 1 3 4 1 4 4. In ronde 1 zijn strookje 3 en 4 kwijt (S E _ _ E R).
  - Meer groepjes? Geef twee groepjes dezelfde kaart met een ander woord.
- Een computer met Python voor opdracht 5 (thuis).
- Vereenvoudiging: echt TCP stuurt meerdere stukken tegelijk met een venster (L1.4) en bevestigt het hoogste stuknummer dat zonder gat is aangekomen, niet elk stuk apart. Bronnen: W. Eddy (2022), Transmission Control Protocol (TCP), RFC 9293; J. Postel (1980), User Datagram Protocol, RFC 768 (https://www.rfc-editor.org/rfc/rfc9293, geraadpleegd 2026-12-08).
- Videobellen en online spellen gebruiken vaak UDP, niet altijd. Noemt iemand een uitzondering, bespreek die dan bij slide 14.
