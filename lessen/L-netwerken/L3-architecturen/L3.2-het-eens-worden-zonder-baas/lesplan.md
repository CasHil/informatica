# Lesplan L3.2: Het eens worden zonder baas

| | |
| --- | --- |
| **Code** | L3.2 |
| **Domein** | L Netwerken (keuzethema), subdomein L3 Distributie |
| **Eindtermen** | L3 (vormen van samenwerking en verdeling van functies en gegevens beschrijven), D1 (programmacomponenten ontwikkelen) |
| **Niveau** | alleen vwo (verdieping van thema L); havo slaat deze les over |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | L3.1 Client-server, peer-to-peer en de cloud |
| **Volgende les** | L4.1 Afluisteren, vervalsen en platleggen |
| **Voorkennis** | een zwakke schakel (één computer met alles) en kopieën op meer computers (L3.1, ook opdracht 4d), bevestiging en time-out als manier om uitval te merken (L1.3, alleen als zin), de eigenschappen integriteit en beschikbaarheid (E2.1); Python: functies met return (D1.10, D1.11), `//` en gehele deling (D1.4) |

**Waar deze les op voortbouwt.** L3.1 liet zien dat één computer met alles een zwakke schakel is; in opdracht 4d van L3.1 kreeg vwo al de vraag welke van twee kopieën klopt. Deze les geeft een derde regel: laat de meerderheid beslissen. Nieuw is het woord **knoop**: een computer in de groep die samen één lijst bewaart.

Noem in één zin: in het echt merk je uitval doordat een bevestiging uitblijft (L1.3), knoop 3 in de kaartverkoop is traag omdat zijn antwoord in een rij staat (L1.4), en een onthouden DNS-antwoord is een kopie die kan verouderen (L2.2, bij opdracht 6). Niet in deze les: hoe knopen berichten sturen, Paxos en Raft, verloren berichten en blockchain. Havo slaat deze les over en gaat van L3.1 naar L4.1.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. **uitleggen** waarom een besluit pas telt bij een meerderheid van alle knopen, en waarom twee verschillende besluiten dan niet allebei kunnen slagen (begrijpen). Je laat het zien bij controle 3 en exit-ticket vraag 1.
2. voor een groep van n knopen **uitrekenen** hoeveel ja's een meerderheid is en hoeveel knopen mogen uitvallen (toepassen). Je laat het zien bij controle 2 en 4, opdracht 2 en exit-ticket vraag 2.
3. **voorspellen** of een groep met uitgevallen knopen nog kan besluiten, en zeggen wat er gebeurt als dat niet kan (toepassen). Je laat het zien bij opdracht 3 en 4 en exit-ticket vraag 3.

De doelen komen op slide 6, na de kaartverkoop. De klas ontdekt eerst zelf dat "één ja is genoeg" een kaart twee keer verkoopt; daarna krijgt het een naam: meerderheid, en het vakwoord **consensus**.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over de zwakke schakel (controle 1), vraag over `//` | Schrijft een letter op |
| 0:03 | Ontdekken | 3 tot 5 | Het verhaal, de kaartverkoop, de puzzel | Voorspelt, puzzelt in tweetallen |
| 0:12 | Leerdoelen | 6 | Noemt de drie doelen en het woord consensus | Luistert |
| 0:13 | Uitleg: de meerderheid, controle 2 | 7, 8 | n // 2 + 1 | Voorspelt de rij |
| 0:16 | Voordoen: de gedeelde knoop, controle 3 | 9, 10 | Denkt hardop bij twee groepen | Zegt mee |
| 0:21 | Uitleg: uitval, controle 4 | 11, 12 | Laat knopen uitvallen | Voorspelt |
| 0:25 | Begeleide inoefening, controle 5 | 13 tot 15 | Doet `meerderheid` voor, `kan_besluiten` samen | Opdracht 1 |
| 0:32 | Zelfstandig werken | 16 | Loopt rond | Basis 2, 3, 4; verdieping 2, 3, 5 |
| 0:45 | Afsluiting | 17, 18 | Exit-ticket | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 9: 4 minuten, en de klas zegt mee.

> **Loopt de les uit?** Kort eerst de puzzel op slide 5 in tot één minuut: geef het antwoord 3 en laat de klas het nazeggen. Is dat niet genoeg, maak dan opdracht 4 huiswerk. Sla slide 12 (controle 4) en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén server heeft de hele kaartenlijst en valt uit, en alles staat stil. Wat is die server? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: C, een zwakke schakel.
- A (een peer): verwart het met peer-to-peer.
- B (een client): denkt aan de bezoeker.
- D (een router): haalt een tussenstation erbij.

Minder dan 80% goed? Laat slide 6 van L3.1 zien. Vraag daarna mondeling: "Welke waarde heeft `x` na `x = 9 // 2`? En na `x = 9 // 2 + 1`?" Goed is 4 en 5; wie 4,5 zegt, vergeet dat `//` naar beneden afrondt. Zeg dan: "We zetten de lijst op vijf computers. Maar wat als de vijf kopieën niet hetzelfde zeggen? Dat was opdracht 4d van vorige les."

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Eén ja is niet genoeg: de kaart wordt dubbel verkocht (zelf ontdekt) | Het woord meerderheid, de formule |
| 1 | 7 | Een meerderheid is meer dan de helft van alle n knopen: n // 2 + 1 | Waarom het werkt |
| 2 | 9 | Twee meerderheden delen altijd een knoop, en die zegt maar één keer ja | Uitval |
| 3 | 11 | Met uitgevallen knopen besluit de groep alleen als er nog een meerderheid van alle knopen werkt | Een leider kiezen |

**Slide 3 tot en met 5, 9 minuten.** Noem tot slide 6 het woord meerderheid niet.

1. **Slide 3, 1 minuut.** "Er is nog één kaart. Vijf computers, knopen, bewaren elk een kopie van de lijst. Sam en Noor willen allebei de kaart."
2. **Slide 4, 5 minuten, zes klikken.** Vraag vóór klik 3: "Als één ja genoeg is, wie heeft de kaart?" Klik 3 laat zien: allebei. Zeg pas dan: "Dubbel verkocht. De lijst klopt niet meer." Laat vóór klik 4 en 5 voorspellen: "En bij twee ja's? En bij drie?" Bij klik 6 komt het trage antwoord van knoop 3 aan.
3. **Slide 5, 3 minuten.** Tweetallen tekenen vijf cirkels en zoeken het kleinste aantal ja's waarbij Sam en Noor nooit allebei genoeg hebben. Verwacht: 3. Snelle tweetallen proberen 4 en 6 knopen (3 en 4).

**Slide 11.** De klas let op het aantal werkende knopen tegenover het aantal dat nodig is. Laat iemand uitleggen waarom de groep bij twee werkende knopen niets besluit.

## Voordoen (hardop denken)

**Slide 9, 4 minuten, vier klikken; daarna controle 3 op slide 10.** Vraag vooraf: "Waar passen twee groepen van 2 in een rij van 5?"

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Drempel 2. Sam heeft ja's van knoop 1 en 2." |
| 2 | "Noor heeft ja's van knoop 4 en 5. 2 en 2 is 4, en er zijn er 5: het past. Dubbel verkocht." |
| 3 | "Nu drempel 3. Sam en Noor hebben samen zes knopen nodig, maar er zijn er vijf. Hoe ver ik ze ook uit elkaar zet, het past niet." |
| 4 | "Knoop 3 zit in allebei de groepen en zegt maar één keer ja. Dus mist een van de twee een ja." |

Vat samen: "Een groep van meer dan de helft raakt elke andere zo'n groep. Daarom kan er maar één meerderheid zijn."

**Slide 13 en 14.** Noem bij de code de waarden hardop (n is 5, levend is 3). Bij `meerderheid`: "De helft van 4 is 2, en 2 is niet meer dan de helft. Dus `4 // 2 + 1` is 3." Bij `kan_besluiten`: "De werkende knopen moeten een meerderheid zijn van álle n knopen, niet van de knopen die nog werken."

## Begeleide inoefening en controle van begrip

Bij elke controle antwoordt iedereen tegelijk op het wisbordje. Ga pas verder als ongeveer 80% het goed heeft; anders doe je wat in de laatste kolom staat.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | Eén server met de hele lijst valt uit. Wat is hij? | C (zwakke schakel) | voorkennis | Slide 6 van L3.1 |
| 1a | 6 | Sam bekijkt de kaartverkoop op zijn telefoon. Is zijn telefoon een knoop? (ja of nee) | Nee | 1 | Zeg: een knoop bewaart een kopie van de lijst; Sam vraagt alleen |
| 2 | 8 | 9 knopen: hoeveel ja's is een meerderheid? | B (5) | 2 | Slide 7 opnieuw, met 7 en 8 erbij |
| 2b | 8 | Is 2 van 4 knopen een meerderheid? (ja of nee) | Nee | 2 | Slide 7: een meerderheid is meer dan de helft, dus 3 |
| 3 | 10 | Waarom kunnen Sam en Noor niet allebei winnen? | D (hun meerderheden delen een knoop die één keer ja zegt) | 1 | Slide 9, klik 3 en 4 opnieuw |
| 3b | 10 | Een baas beslist voor alle vijf knopen. Is dat consensus? (ja of nee) | Nee | 1 | Zeg: consensus is het eens worden zonder baas |
| 4 | 12 | 6 knopen: hoeveel mogen er uitvallen? | A (2) | 2, 3 | Slide 11: tel de knopen na elke klik |
| 5 | 15 | Hoeveel procent dubbel verkocht bij drempel 2, en bij drempel 3? | ongeveer 63% en 0% | 1 | Slide 4, klik 4 en 5 |

Wat foute antwoorden betekenen:

- Moment 1a, ja: ziet elke computer in het verhaal als knoop.
- Moment 2b, ja: ziet precies de helft als meerderheid.
- Moment 3b, ja: haalt consensus en besluiten door elkaar.
- Moment 2: A (4) rondt de helft af zonder plus 1. C (6) neemt twee derde. D (9) laat iedereen ja zeggen: veilig, maar één uitvaller legt alles stil.
- Moment 3: A (een van de twee is sneller) en B (er is maar één kaart) kloppen, maar verklaren niets. C (knopen mogen niet liegen): hier liegt geen knoop.
- Moment 4: B (3) is precies de helft, niet meer. C (4) is de meerderheid zelf: vraag hoeveel er dan nog werken. D (1) is te voorzichtig.
- Moment 5: 0% bij drempel 2 betekent meestal dat de leerling twee keer `proef(5, 3)` draaide. `TypeError: '>=' not supported between instances of 'int' and 'NoneType'` betekent dat `meerderheid` nog `None` teruggeeft.

**Slide 13 tot en met 15, 7 minuten, opdracht 1.** Op slide 13 schrijf je `meerderheid` en typt de klas mee. Op slide 14 zegt de klas de regels van `kan_besluiten` voor; noem zelf de valkuil `meerderheid(levend)`. Op slide 15 draait iedereen `proef(5, 2)` en `proef(5, 3)` (controle 5).

## Zelfstandig werken

**Slide 16, 13 minuten.** Begin pas als controle 4 en 5 goed gingen. Zo niet, doe opdracht 2 klassikaal en kort het zelfstandig werken in tot 8 minuten.

- Wat: basis opdracht 2, 3 en 4; verdieping opdracht 2, 3, 5a en 5b.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp.
- Hulp: eerst je buur, dan de docent.
- Klaar: opdracht 6.

| Opdracht | Inhoud | Basis | Verdieping | Minuten |
| --- | --- | --- | --- | --- |
| 2 | Meerderheid en uitval voor n van 3 tot en met 9 | in de les | in de les | 3 |
| 3 | `proef` met drempel 1 tot en met 5 en uitval 0 tot en met 3 | in de les | in de les | 5 |
| 4 | Op papier: 3 of 4 servers, een netwerk dat breekt | in de les | thuis | 3 |
| 5 | `pat_kans`: twee knopen willen tegelijk leider zijn | thuis, extra | 5a en 5b in de les, de rest thuis | 5, thuis 8 |
| 6 | Lees- en schrijfgroepen: R + W > n | extra | thuis | 10 |

Opdracht 3 kost de meeste tijd: elke run duurt een paar seconden. Vraag bij opdracht 2 en 3 "Hoe controleer je dat?" en bij 4 en 5 "Wat is je volgende stap?". Geef geen cijfer. **Huiswerk:** basis wat niet af is, eventueel opdracht 5 (8 minuten); verdieping opdracht 4, 5d, 5e en 6 (20 minuten).

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Vier vragen op een briefje met naam:

1. Waarom telt een besluit pas bij een meerderheid van alle knopen, en niet bij de helft? (doel 1; goed: twee meerderheden delen een knoop die maar één keer ja zegt)
2. Zeven knopen: hoeveel ja's is een meerderheid, en hoeveel knopen mogen uitvallen? (doel 2; goed: 4 en 3)
3. Zes knopen, drie vallen uit. Kan de groep nog besluiten? Wat gebeurt er? (doel 3; goed: nee, 3 is minder dan 4, dus de kaart blijft vrij)
4. Wat snap je nog niet helemaal?

Noteer na de les per vraag het percentage goed. Antwoorden als "een meerderheid is eerlijker" missen de gedeelde knoop; is minder dan 80% vraag 1 goed, begin de volgende les dan met slide 9.

**Slide 18, 1 minuut.** "Een groep zonder baas is veilig als elk besluit een meerderheid van alle knopen nodig heeft, en dat kost soms beschikbaarheid. Dit werkt als alle knopen eerlijk zijn. Wat als één knoop liegt? Dat is opdracht 4 van L4.1."

## Differentiatie havo/vwo

- **Havo:** slaat deze les over en gaat van L3.1 door naar L4.1.
- **Vwo, basis:** de meerderheid in Python, dubbel verkopen en uitval (opdracht 2 tot en met 4).
- **Vwo, verdieping:** de patstelling bij meer kandidaten (opdracht 5) en lees- en schrijfgroepen (opdracht 6).
- **Sneller klaar:** opdracht 6.
- **Meer steun nodig:** slide 4 nog eens klik voor klik, met de vraag "wie heeft de kaart?" bij elke drempel.

## Misconcepties

| Begrip | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- |
| Knoop | Een computer in de groep die samen één lijst bewaart | Een van de vijf computers in de kaartverkoop | Een client die alleen iets vraagt |
| Meerderheid | Meer dan de helft van alle n knopen: n // 2 + 1 | 3 van 5, en 3 van 4 | 2 van 4 |
| Consensus | Het eens worden over één waarde zonder baas | De groep besluit dat Sam de kaart heeft | Een baas die voor iedereen beslist |

| Misconceptie | Herkennen | Herstellen |
| --- | --- | --- |
| Eén ja is genoeg | "Sam heeft het toch gevraagd" bij slide 4 | Slide 4, klik 3: dubbel verkocht |
| De helft is een meerderheid | Controle 2, antwoord A | Slide 9, klik 2: twee helften passen naast elkaar |
| De meerderheid telt alleen werkende knopen | `meerderheid(levend)` in `kan_besluiten` | Opdracht 4b en 4c: bij een breuk denken beide kanten dat ze winnen |
| Meer knopen is altijd beter | Opdracht 2b | De tabel: 4 knopen verdragen één uitvaller, net als 3 |
| Als niemand wint, is er iets stuk | Reactie bij slide 4, klik 6 | Liever geen besluit dan een fout besluit; er komt een nieuwe poging (opdracht 5) |

Alle misconcepties zijn hypotheses, niet gemeten in de klas.

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- In `materiaal/`: [consensus.py](materiaal/consensus.py) (de simulaties `proef` en `pat_kans`, niet aanpassen) en [knopen.py](materiaal/knopen.py) (het beginbestand). Zet ze per leerling in dezelfde map; Python 3.11 of nieuwer.
- Papier voor de puzzel op slide 5, wisbordjes en stiften, briefjes voor het exit-ticket.
- De simulaties gebruiken een vast zaad (`zaad=1`) en 10000 runs, dus iedereen krijgt dezelfde getallen als het antwoordenblad.
- Achtergrond: het idee van een meerderheid (quorum) zit in Paxos (Lamport) en Raft (Ongaro en Ousterhout). Raft laat knopen een willekeurige tijd wachten voor ze zich kandidaat stellen; dat is opdracht 5e. Het model laat verloren en vertraagde berichten weg.
- Slide 4, 9 en 11 zijn klikbaar; terugklikken werkt.
