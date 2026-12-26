# Lesplan M1.4: Meetfouten: ruis en ijken

De sensor ligt stil en de temperatuur verandert niet. Toch geeft elke meting een ander getal. Kapot? Nee, zo zijn sensoren. De klas ziet de metingen binnenkomen en bedenkt zelf wat je beste schatting is. Daarna berekenen de leerlingen hoeveel de metingen schommelen, wat middelen oplevert en wat het kost. Ook maken ze van kale getallen echte graden.

| | |
| --- | --- |
| **Code** | M1.4 |
| **Domein** | M Physical computing, subdomein M1 Sensoren en actuatoren |
| **Eindtermen** | M1 (een sensor functioneel beschrijven: wat hij meet, hoe betrouwbaar het getal is en hoe je het omrekent), M2 (meetwaarden bruikbaar maken voor een besturing) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | M1.3 Actuatoren: licht, geluid en beweging aansturen |
| **Volgende les** | M2.1 Een apparaat beschrijven met een toestandsdiagram |
| **Voorkennis** | een totaal in een lus en delen door `len` (D1.8, D1.14); `/` geeft een kommagetal (D1.4); functies met `return` (D1.10, D1.11); de spoortabel (D1.7); `pin0.read_analog()` (0 tot en met 1023) en `round(x)` (M1.2); `sleep(ms)` (M1.1) |

M2.2 en M2.4 gebruiken dezelfde sensor (ruw is 140 plus 3,2 keer de temperatuur), `graden = (ruw - 140) * 40 / 128` en middelen tegen ruis. Ging vraag 3 van het exit-ticket van M1.3 slecht? Reken dan vóór slide 2 op het bord één voorbeeld om: lichtwaarde 204 van 255 is 80 procent.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. de spreiding (grootste min kleinste) van een rij metingen van een stilliggende sensor **berekenen** als maat voor de ruis (toepassen). Je laat het zien door de spreiding van een rij metingen op te schrijven.
2. **uitleggen** dat het gemiddelde van meer metingen de ruis verkleint, en wat dat kost (begrijpen). Je laat het zien door bij een aantal metingen te zeggen wat je wint en hoeveel tijd het kost.
3. een ruwe waarde **omrekenen** naar graden met twee ijkpunten, met de hand en in Python (toepassen). Je laat het zien door een ruwe waarde om te rekenen en de stappen op te schrijven.

De doelen komen pas op slide 6: de klas bedenkt eerst zelf dat je metingen moet middelen.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over het gemiddelde, twee mondelinge vragen | Schrijft een letter op |
| 0:04 | Ontdekken | 3 tot 5 | Voorspelvraag, tien metingen, de naam ruis | Voorspelt, schat de echte waarde |
| 0:12 | Leerdoelen | 6 | Noemt de drie doelen | Luistert |
| 0:13 | Uitleg: spreiding | 7 en 8 | Grootste en kleinste, wisbordvraag | Leest af, schrijft op |
| 0:16 | Uitleg: middelen | 9 tot 11 | Drie rijen stippen, voordoen met de spoortabel, wisbordvraag | Voorspelt, zegt mee |
| 0:24 | Uitleg: ijken | 12 tot 14 | De ijklijn, voordoen, wisbordvraag | Schat, zegt de stappen mee |
| 0:32 | Ruis of afwijking | 15 | Wisbordvraag | Schrijft op |
| 0:33 | Begeleide inoefening | 16 | Ik doe 188, wij doen 220, jij doet 252 | Werkblad opdracht 1 |
| 0:38 | Zelfstandig werken | 17 | Loopt rond, begint bij wie twijfelde | Werkblad opdracht 2 en 3 |
| 0:46 | Afsluiting | 18 en 19 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het ijken op slide 12 en 13: 7 minuten. De klas voorspelt op slide 12 en zegt op slide 13 de stappen mee.

> **Loopt de les uit?** Sla slide 15 over. Opdracht 3 wordt dan huiswerk. Sla moment 1, 2, 3 en 5 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Een lus telt `[4, 6, 8, 6]` op en print het totaal gedeeld door `len(metingen)`. Wat print dit? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: A (6.0): 24 gedeeld door 4.
- B (24): de leerling vergeet te delen. C (4): het aantal metingen. D (8): het grootste getal.

Wie dit niet kan nalopen, kan de spoortabel van slide 10 niet volgen: doe daar de eerste twee rondes extra langzaam. Daarna mondeling:

- "Hoe vaak draait `for ronde in range(4)`?" Vier keer, met `ronde` 0 tot en met 3.
- "Een sensor geeft een getal. Vandaag: mag je dat getal geloven?"

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 5 | Een stilliggende sensor geeft toch wisselende getallen: ruis | Oorzaken van ruis |
| 1 | 7 | De spreiding (grootste min kleinste) meet hoeveel ruis er is | Standaardafwijking |
| 2 | 9 en 10 | Het gemiddelde van meer metingen heeft minder ruis, en kost tijd | Mediaan, bewegend gemiddelde |
| 3 | 12 en 13 | IJken: twee ijkpunten geven een rechte lijn van ruw naar graden | Sensoren die niet recht lopen (vwo, opdracht 6) |

**Slides 3 tot 5, 8 minuten.** Zeg tot slide 5 niets over middelen.

1. Slide 3: "De sensor ligt stil. Je meet tien keer. Wat staat er?" Goed is C. Wie A kiest, denkt dat een sensor een exact getal geeft; dat is de misconceptie van deze les.
2. Slide 4: na klik 3 staan er zes metingen. Iedereen schrijft zijn beste schatting van de echte waarde op het wisbordje. Vraag twee leerlingen hoe ze eraan kwamen. Klik 4 tot en met 6 tonen de rest en de streep (gemiddelde 204).
3. Slide 5: de naam ruis. Zeg erbij dat het geen fout in het programma is: het zit in de sensor.

Helpende vragen: "Welke van de zes zou je geloven?" en "Waarom is één meting niet genoeg?"

**Slide 9, 3 minuten.** Vraag eerst: "Liggen de stippen verder uit elkaar, even ver of dichter bij elkaar als je middelt?" Klik dan rij voor rij en noem de spreiding (10, 4,5, 2,4) en de tijd per rij. Havo: "meer metingen, minder ruis, meer tijd". Vwo erbij: "vier keer zoveel metingen, ongeveer de helft van de ruis."

**Slide 12, 4 minuten.** Klik 1 en 2 zetten de ijkpunten (140 bij 0 graden, 268 bij 40 graden), klik 3 de rechte lijn. Zeg: "De lijn is een aanname: de sensor reageert overal even sterk." Vraag vóór klik 4: "De sensor geeft 236. Hoeveel graden? Schrijf het op." (30)

**Verbinding:** op slide 10 zijn de metingen in de spoortabel dezelfde als op slide 4 (204, 207, 202, 205). Op slide 13 wijs je bij elke regel code de stap op de lijn van slide 12 aan.

## Voordoen (hardop denken)

**Slide 10, 4 minuten.** Het gemiddelde van vier metingen met de spoortabel, één klik per denkstap. Zeg bij elke ronde: "De sensor geeft een ander getal, dus ik meet opnieuw."

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Eerst een leeg vakje voor het totaal. Er is nog niets gemeten." |
| 2 en 3 | "Ronde 0. De sensor geeft 204. Dat tel ik bij het totaal op: 0 plus 204." |
| 4 en 5 | "Ronde 1. Nu geeft de sensor 207. 204 plus 207 is 411." |
| 6 en 7 | "Ronde 2: 202. 411 plus 202 is 613." |
| 8 en 9 | "Ronde 3, de laatste: 205. 613 plus 205 is 818." |
| 10 | "818 gedeeld door 4 is 204,5. Die 4 staat op twee plaatsen: in de lus en bij het delen." |
| 11 | "Eén getal, met minder ruis dan elk van de vier metingen." |

**Slide 13, 3 minuten.** Ruw 236 omrekenen, één klik per stap.

| Klik | Wat je zegt |
| --- | --- |
| 1 | "De sensor geeft 236." |
| 2 | "Hoeveel hoger is dat dan in ijswater? Daar gaf hij 140. 236 min 140 is 96." |
| 3 | "Van ijswater tot 40 graden steeg de sensor 128. Mijn 96 is 96 van die 128, keer 40 graden: 30." |
| 4 | "Hetzelfde antwoord als op de lijn. Eerst het begin eraf, dan de verhouding." |

Schrijf daarna op het bord: `def graden(ruw): return (ruw - 140) * 40 / 128`.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | 203, 207, 201, 205, 204, 206: wat is de spreiding? | B (6) | 1 | Nog een rij op het bord: 198, 202, 200, 205 |
| 2 | 11 | Gemiddelde van 16 met `sleep(10)`: wat verandert er? | D (minder ruis, 16 keer zo langzaam) | 2 | Slide 9: lees spreiding en tijd samen voor |
| 3 | 14 | Ruw 172: hoeveel graden? | A (10) | 3 | Nog een voorbeeld: ruw 204 (20 graden) |
| 4 | 15 | In ijswater rustig 150 in plaats van 140: wat helpt? | B (ijken) | 2, 3 | Slide 4: wat laat het gemiddelde wel en niet zien? |
| 5 | 16 | Ruw 252 omrekenen | 35 graden | 3 | Nog een voorbeeld: ruw 156 (5 graden) |

Wat een fout antwoord betekent:

- Moment 1, A (4): de eerste meting van het grootste afgetrokken. C (204): het gemiddelde. D (207): het grootste getal.
- Moment 2, A: de leerling ziet de tijd niet (elke ronde heeft een `sleep`). B: de winst niet. C: denkt dat middelen de ruis helemaal weghaalt; bij 16 is de spreiding nog 2,4.
- Moment 3, B (32): het begin eraf, maar geen verhouding. C (54): alleen door 3,2 gedeeld. D (40): het tweede ijkpunt.
- Moment 4, A: middelen tegen een afwijking; tien keer 150 gemiddeld is nog 150. D: ruis en afwijking lopen door elkaar.
- Moment 5, 79: het begin niet afgetrokken. 112: niet omgerekend. 4480: niet gedeeld.

**Slide 16, 5 minuten: werkblad opdracht 1.**

1. Jij doet 188 hardop op het bord: "188 min 140 is 48. 48 keer 40 is 1920. Gedeeld door 128 is 15."
2. Wij doen 220: de klas zegt de stappen voor, jij schrijft. Vraag bij aarzeling: "Welk getal haal je er eerst af?"
3. Jij doet: iedereen rekent 252 alleen uit en houdt het wisbordje omhoog (moment 5).

## Zelfstandig werken

**Slide 17, 8 minuten.** Begin pas als moment 4 en 5 goed gingen. Anders doe je eerst ruw 156 samen.

Iedereen maakt opdracht 2 en 3, alleen en op papier. De eerste twee minuten werkt iedereen zonder hulp. Wie klaar is, begint aan opdracht 4; laat de computer pas dan opstarten, want dat kost al snel twee minuten.

| Opdracht | Soort | Inhoud | Minuten | Havo | Vwo |
| --- | --- | --- | --- | --- | --- |
| 1 | vastzetting | Drie ruwe waarden omrekenen | 5 | samen | samen |
| 2 | vastzetting | Noors sensor ijken (e: vwo) | 5 | in de les | in de les |
| 3 | verdieping | Ruis of afwijking? (e en f: extra) | 3 | in de les | in de les |
| 4 | vastzetting | `meten.py`: spreiding bij 1, 4, 16 en 64 metingen | 15 | huiswerk | huiswerk |
| 5 | synthese | `ijken.py` aanpassen aan Noors sensor | 15 | huiswerk | extra |
| 6 | verdieping | Drie ijkpunten: een sensor die niet recht loopt | 10 | extra | huiswerk |
| 7 | synthese | Tijd tegenover ruis | 6 | extra | huiswerk |

Huiswerk: havo opdracht 4 en 5, vwo opdracht 4, 6 en 7 (ongeveer 30 minuten, computer nodig voor 4 en 5). Ga eerst naar wie bij de wisbordjes twijfelde; wie bij moment 4 of 5 fout zat, begint met jou aan opdracht 2b. Vraag tijdens het rondlopen "Hoe controleer je dat?" (opdracht 2) of "Hoe weet je welk middel past?" (opdracht 3).

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Een stille sensor geeft 201, 205, 203, 207. Wat is de spreiding, en waarom verschillen de getallen? (doel 1; 6, door ruis)
2. Je meet 8 keer, met 10 ms ertussen. Hoe lang duurt dat, en wat win je? (doel 2; ongeveer 80 ms, minder ruis)
3. Ruw 204. 0 graden is 140, 40 graden is 268. Hoeveel graden? (doel 3; 20)

Na de les: vraag 1 goed … %, vraag 2 goed … %, vraag 3 goed … %. Is vraag 3 onder de 80%, neem dan in M2.2 meer tijd voor de ijkopgave waarmee die les opent. Is vraag 1 of 2 onder de 80%, begin de volgende les met de spreiding van `[201, 205, 203, 207]` en de tijd van 8 metingen.

**Slide 19.** Vooruitblik: we kunnen nu een betrouwbaar getal meten, maar wat doe je ermee? Een voetgangerslicht reageert niet altijd hetzelfde op dezelfde knop. In M2.1 beschrijf je zo'n proces met toestanden.

## Differentiatie havo/vwo

- **Havo:** opdracht 2 en 3 in de les, met de stappen van slide 13 ernaast. Bij middelen alleen "meer metingen, minder ruis, meer tijd".
- **Vwo:** opdracht 2e (de rekenregel als Python-regel). Thuis opdracht 6 (een sensor die niet recht loopt) en 7 (tijd tegenover ruis), en het patroon uit opdracht 4: vier keer zoveel metingen, ongeveer de helft van de ruis.
- **Sneller klaar:** opdracht 4 of 5 in de les, op de micro:bit als die er is.
- **Meer steun nodig:** reken ruw 156 (5 graden) samen op het bord voordat de leerling aan opdracht 2 begint.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Ruis | ruis | Het schommelen van metingen terwijl er niets verandert | 201, 205, 203, 207 bij een stilliggende sensor | Een sensor die steeds 2 graden te weinig meet |
| Spreiding | spreiding | Grootste meting min kleinste meting | 207 min 201 is 6 | Het gemiddelde |
| IJken | ijken | Met twee bekende punten een ruwe waarde omrekenen naar graden | 140 is 0 graden, 268 is 40 graden | Meer metingen middelen |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een sensor geeft het ware getal | A of D bij slide 3 | Slide 3: eerst voorspellen | Slide 4: dezelfde sensor, tien keer een ander getal | [Volkwyn (2005)](https://open.uct.ac.za/bitstreams/5f1612ec-a1ef-486e-a958-1812ac8d7157/download), §1.1 en §1.2 (point paradigm) |
| Een gemiddelde van meer metingen is de ware waarde | Moment 2, C | Slide 9 toont ook de spreiding bij 16 | Bij 16 is de spreiding 2,4, niet 0 | [Volkwyn (2005)](https://open.uct.ac.za/bitstreams/5f1612ec-a1ef-486e-a958-1812ac8d7157/download), §3.3.1, codering SA24 |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Bestanden bij deze les: `sim_microbit.py` (gelijk aan dat van M1.1), `sensor_wereld.py` (een nagebootste temperatuursensor met ruis die elke run dezelfde getallen geeft), `meten.py` (opdracht 4) en `ijken.py` (opdracht 5). Zet ze in één map; ze werken met Python 3.11 of nieuwer, ook in Thonny. Op een echte micro:bit wijken de getallen af, want echte ruis is willekeurig.
- `round(x, 1)`, `max` en `min` staan in `meten.py` en `ijken.py`, maar zijn nog niet behandeld. De leerling hoeft ze alleen te lezen; het werkblad legt ze uit.
- De les werkt zonder hardware. Met hardware: een micro:bit met een analoge temperatuursensor (bijvoorbeeld een TMP36) op pin0, en `print(pin0.read_analog())` in een lus met `sleep(100)`. Zonder sensor ruist `display.read_light_level()` bij een stilliggende micro:bit ook.
- Een TMP36 geeft ongeveer 10 mV per graad en 500 mV bij 0 graden, bij 3,3 V dus ongeveer 155 plus 3,1 keer de temperatuur (bron: Analog Devices, TMP35/TMP36/TMP37 Datasheet, https://www.analog.com/media/en/technical-documentation/data-sheets/TMP35_36_37.pdf, geraadpleegd 2026-12-07). De nagebootste sensor (140 plus 3,2 keer de temperatuur) ligt daar dicht bij; een echte sensor geeft andere ijkpunten.
- IJswater (veel ijs, vijf minuten roeren) is 0 graden met ongeveer 0,5 graad nauwkeurigheid (bron: NIST Special Publication 1088, https://doi.org/10.6028/NIST.SP.1088, geraadpleegd 2026-12-07). Neem als tweede ijkpunt kraanwater van hoogstens 45 graden, gemeten met een thermometer. Geen kokend water in de klas.
- `pin0.read_analog()` geeft 0 tot en met 1023 (bron: BBC micro:bit MicroPython docs, Input/Output Pins, https://microbit-micropython.readthedocs.io/en/v2-docs/pin.html, geraadpleegd 2026-12-07). De ingebouwde `temperature()` meet de chip en geeft vaak een paar graden te veel: een echt voorbeeld van een afwijking.
- Computers met Python (voor opdracht 4 en 5).
