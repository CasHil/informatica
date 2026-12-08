# Lesplan M2.2: Meten, beslissen, bijsturen: de regelkring

| | |
| --- | --- |
| **Code** | M2.2 |
| **Domein** | M Physical computing, subdomein M2 Ontwikkeling |
| **Eindtermen** | M2 (fysieke systemen en processen modelleren met het oog op realtime besturing en daarmee een systeem bouwen dat ze bewaakt en bestuurt), M1 (sensor en actuator functioneel beschrijven als onderdelen van een kring) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | M2.1 Een proces als toestandsdiagram |
| **Volgende les** | M2.3 Op tijd reageren |
| **Voorkennis** | een functie met parameter en `return` (D1.10, D1.11); `if` en `while True` (D1.5, D1.7); een ruwe sensorwaarde omrekenen met twee ijkpunten (M1.4); sensor, actuator en de pinnen van de micro:bit (M1.2, M1.3); een proces met toestanden, gebeurtenissen en acties (M2.1) |

**Overdracht uit de lessen ervoor en erna (nagelopen in hun lesplannen).**

- M1.1: de nagebootste micro:bit `sim_microbit.py` (de kopie hier is gelijk aan die van M1.1), `sleep` en `while True`.
- M1.2 en M1.3: `pin0.read_analog()` (0 tot en met 1023) en `pin1.write_digital()`, en een sensorwaarde omrekenen. De leerling kent `round`, maar niet `max` of `min`; die komen hier niet voor.
- M1.4: de ijking met twee punten. De sensor in `kamer_wereld.py` is dezelfde als in M1.4 (ruw is 140 plus 3,2 keer de temperatuur, `graden = (ruw - 140) * 40 / 128`). De ophaalvraag van slide 2 gebruikt de getallen 220, 140 en 268 en de foute antwoorden komen uit M1.4 (252 geeft 35, 204 geeft 20). Opdracht 3b (vwo) gebruikt middelen tegen ruis uit M1.4; M1.4 opdracht 3e (de nachtlamp die flikkert) laat dezelfde verschijnselen zien.
- M2.1: de leerling kent toestand, gebeurtenis en actie en heeft het voetgangerslicht als `while True` met `if` en `elif` gezien. Ik zeg hardop dat deze regelaar geen variabele `toestand` nodig heeft, omdat de meting alles zegt.
- Door M2.2 aan M2.3: M2.3 begint met een ophaalvraag over een regelkring in code met `sleep(500)` en gaat ervan uit dat de leerling weet dat in de nagebootste kamer 1 seconde slapen 1 minuut kamertijd is; ik zeg dat hier bij slide 8 (klik 5) en in de vooruitblik. M2.3 beantwoordt de vooruitblik van deze les: bij een slagboom of robot is een seconde te laat.
- Door M2.2 aan M2.7 (alleen vwo): M2.7 gebruikt de `regel(temperatuur)` met `DOEL`, het woord slingeren, en de getallen van de nagebootste kamer (hoogste 21,9 graden, 7 keer aan of uit in het uur). `regelaar.py` van M2.7 heeft dezelfde kamerregels als `kamer_wereld.py` hier. Het havo krijgt M2.7 niet: ik zeg daarom in de les alleen dat het slingeren beter kan, en noem M2.7 alleen als vwo-vervolg.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. in een systeem de onderdelen van een regelkring (sensor, regelaar met doel, actuator, proces) **aanwijzen** (begrijpen). Je laat het zien door op je wisbordje te kiezen welk onderdeel de verstoring het eerst merkt en wat er bij een koudere dag verandert (controle 1 en 4), en in het exit-ticket de onderdelen te noemen;
2. **voorspellen** wat de aan/uit-regelaar `regel(temperatuur)` teruggeeft, 1 of 0, bij een gegeven meting (toepassen). Je laat het zien door de uitkomst bij vier metingen op te schrijven (controle 2 en 5, en exit-ticket vraag 2);
3. **verklaren** waarom de temperatuur bij aan/uit regelen om het doel schommelt, met de grafiek van meting en verwarming erbij (begrijpen). Je laat het zien door bij controle 3 de juiste zin te kiezen en in het exit-ticket in een of twee zinnen de traagheid van de verwarming te noemen.

Waarom dit ertoe doet: thermostaten, cruisecontrol, koelkasten en de lamp die zich aan het daglicht aanpast zijn allemaal zo gebouwd. Wie de kring ziet, kan hem bouwen en weet waarom hij soms schommelt.

De doelen komen op slide 5, na de ontdekking. Dat is een bewuste keuze: de leerlingen zien eerst dat een vast schema blind is en kijken niet, daarna geef ik het idee een naam en zeg ik wat ze ermee gaan kunnen. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Min | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- | --- |
| 0:00 | 4 | Voorkennis activeren | 2 | Ophaalvraag over ijken, wisbordjes, en een mondelinge traceervraag over een functie | Schrijft een letter, steekt op |
| 0:04 | 9 | Ontdekken | 3, 4 | Twee plannen voor een kamer, drie klikken, de naam regelkring | Voorspelt waar de temperatuur eindigt, zegt waarom plan 2 werkt |
| 0:13 | 1 | Leerdoelen | 5 | Benoemt de drie doelen en het waarom | Luistert |
| 0:14 | 5 | Uitleg stap 1 (de kring) | 6, 7 | Bouwt de kring op, controle 1 | Zegt de volgende stap voor, schrijft, steekt op |
| 0:19 | 6 | Uitleg stap 2 (de regelaar), voordoen | 8, 9 | Denkt hardop bij de code, controle 2 | Schrijft per rij op wat `regel` geeft |
| 0:25 | 5 | Uitleg stap 3 (slingeren) | 10, 11, 12 | Voorspelvraag, grafiek in drie klikken, controle 3 en 4 | Tekent een voorspelling, schrijft, steekt op |
| 0:30 | 5 | Begeleide inoefening | 13 | Koelkast: ik doe, wij doen, jij doet | Werkblad opdracht 1 |
| 0:35 | 11 | Zelfstandig werken | 14 | Loopt rond, begint bij de twijfelaars | Werkblad opdracht 2 en 3 |
| 0:46 | 4 | Afsluiting | 15, 16 | Exit-ticket, vooruitblik | Vult briefje in |

Totale tijd: 4 + 9 + 1 + 5 + 6 + 5 + 5 + 11 + 4 = 50 minuten.

Het langste stuk uitleg achter elkaar is het voordoen van de code op slide 8: 4 minuten. Daarna doet de klas controle 2.

Loopt de les uit: sla controle 4 (slide 12) over (de kou-redenering zit al in slide 3, klik 3) en kort het zelfstandig werken in tot opdracht 2; opdracht 3 wordt huiswerk (havo ongeveer 4 minuten erbij, vwo ongeveer 7 minuten). Controle 1, 2, 3 en 5 en het exit-ticket sla ik nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Eén ophaalvraag uit M1.4: de sensor geeft ruw 220, 0 graden is 140 en 40 graden is 268. Dat is een rekenvraag: de klas volgt de omrekening van ruw naar graden stap voor stap. Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: A (25 graden): 220 min 140 is 80, keer 40 is 3200, gedeeld door 128 is 25.
- B (80): de leerling vergeet de verhouding.
- C (35): hij rekent met de ruwe waarde 252 van M1.4.
- D (20): hij rekent met de ruwe waarde 204 van M1.4.
- Tweede vraag, mondeling, uit D1.10 en D1.11: "Wat geeft `dubbel(7)` terug bij `def dubbel(x): return x * 2`?" Veertien. Ik wacht minstens drie seconden, kies de leerling met een naamstokje en laat een tweede leerling het antwoord in eigen woorden herhalen. Wie "x * 2" of "7" zegt, ziet nog niet dat een functie een waarde teruggeeft: dat heb ik straks nodig bij `regel`.
- Brugzin: "Vandaag gebruiken we die graden om iets te besturen: de verwarming van een kamer."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | Een systeem dat kijkt naar wat het veroorzaakt, houdt de temperatuur op peil, ook als de wereld verandert (zelf ontdekt) | Geen onderdelen, geen code |
| 1 | 6 | De kring: sensor, regelaar met doel, actuator, proces, en de terugkoppeling | Geen ruis of traagheid, geen tijdstap |
| 2 | 8 | De regelaar als functie van de meting: kouder dan het doel geeft aan | Geen variabele `toestand`, geen proportionele regeling |
| 3 | 10 | De aan/uit-regelaar slingert om het doel, omdat de verwarming traag reageert | Geen hysterese, geen betere regelaar |

**Ontdekken (slide 3 en 4, 9 minuten).** Dezelfde kamer, drie keer een uur. De kamer begint op 15 graden, het doel is 20.

1. Vooraf leg ik de twee plannen uit: plan 1 is een vast schema (8 minuten vol aan, daarna op stand 30 procent), uitgerekend voor een gewone dag van 10 graden buiten; plan 2 kijkt de hele tijd naar de thermometer en zet de verwarming aan als het kouder is dan 20, anders uit.
2. Klik 1: het schema op een gewone dag eindigt op 20,0. Ik laat de klas eerst voorspellen.
3. Klik 2: hetzelfde schema op een koude dag (4 graden buiten) eindigt op 15,0. "Wat is er mis met het schema?" Het weet niet dat het kouder is.
4. Klik 3: plan 2 op de koude dag eindigt op 20,0, zonder dat iemand iets heeft aangepast. "Hoe weet plan 2 dat het koud is?" Het kijkt naar de thermometer.
5. Slide 4: de naam regelkring.

Dit is voorspellen, waarnemen, verklaren. De klas let op waar de lijn na een uur eindigt en of iemand iets heeft aangepast. Aan het eind verklaart een leerling waarom plan 2 de kou wel aankan.

**Verbinding:** op slide 4 zet ik de regelkring naast het voetgangerslicht van M2.1 (reageren op een knop, of op iets wat het systeem zelf veroorzaakt), en op slide 8 koppel ik de regel met `(ruw - 140) * 40 / 128` aan de ijking van M1.4.

Ik zeg tot slide 4 niets over onderdelen. Vragen die helpen: "Wat doet plan 2 anders?", "Wat moet plan 1 weten om te kunnen werken?"

## Voordoen (hardop denken)

**Slide 8, 4 minuten.** De aan/uit-regelaar. Eén klik per denkstap. Ik loop de code regel voor regel na en noem de waarden hardop, bijvoorbeeld "temperatuur is 17,5, dat is kleiner dan 20, dus `regel` geeft 1". Haakt een leerling af, dan laat ik hem op het bord de waarde van `temperatuur` en de uitkomst van `regel` in een tabelletje zetten. Ik zeg:

| Klik | Wat ik zeg |
| --- | --- |
| 1 (regel 1) | "Het doel staat bovenaan, één keer. Wil je 22 graden, dan verander je alleen hier." |
| 2 (regel 3 tot en met 6) | "De regelaar is een functie. Hij krijgt de temperatuur en geeft 1 of 0 terug: verwarming aan of uit. Is het kouder dan het doel? Dan aan. Anders uit. Dat is het hele besluit." |
| 3 (regel 8 tot en met 10) | "In de lus eerst meten. De sensor geeft een ruwe waarde, en met de ijking van M1.4 maak ik er graden van." |
| 4 (regel 11) | "Bijsturen. Binnen de haakjes gebeurt eerst het besluit, `regel(temperatuur)`, daarna schrijft `pin1` het naar de verwarming." |
| 5 (regel 12) | "Een kamer verandert langzaam. In de nabootsing is één seconde slapen één minuut in de kamer." |

Ik wijs erop dat er geen variabele `toestand` is: de meting zegt alles. In M2.1 had het voetgangerslicht geheugen nodig omdat dezelfde knop verschillend moest reageren.

**Slide 10, 3 minuten.** Eerst voorspellen: "Teken op je wisbordje hoe de temperatuur gaat lopen, vanaf 15." De klas let op de top van de curve en op de strook van de verwarming. Een leerling verklaart waarom de temperatuur door het doel gaat. Klik 1: de curve. Klik 2: de hoogste temperatuur, 21,9: "Waarom gaat het door het doel heen?" De verwarming gaat bij 20 uit, maar is nog warm en de kamer warmt nog even door. Klik 3: 7 keer aan of uit in een uur.

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment antwoordt iedereen tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 7 | Het raam gaat open: wat merkt de regelkring het eerst? | B (de thermometer) | 1 | Slide 6 nog eens, pijlen met de vinger volgen |
| 2 | 9 | `regel(17.0)`, `regel(19.9)`, `regel(20.0)`, `regel(23.5)`: wat geeft regel? | 1, 1, 0, 0 | 2 | Extra rij op het bord: `regel(20.1)` en `regel(19.99)` |
| 3 | 11 | Welke zin klopt over de aan/uit-regelaar? | C (de temperatuur schommelt, dat hoort erbij) | 3 | Slide 10 nog eens, nu met de verwarmingsstrook erbij |
| 4 | 12 | Het wordt buiten kouder: wat verander je in de regelaar? | D (niets, de verwarming staat vanzelf vaker aan) | 1 | Slide 3, klik 2 en 3 naast elkaar |
| 5 | 13 | Koelkast, DOEL 5, meting 7,2: wat geeft `regel`? | B (1, koelen aan) | 2 | Werkblad opdracht 1b samen doen |

Wat de foute antwoorden betekenen:

- Moment 1, A: de leerling denkt dat de actuator de verstoring ziet. C: hij slaat de sensor over. D: hij ziet niet dat de kamer koud wordt zonder dat het doel verandert.
- Moment 2, bij `regel(20.0)` het antwoord 1: de leerling leest `<` als "kleiner of gelijk". Laat 20.0 < 20 als False zien.
- Moment 3, A: de leerling verwacht een rechte lijn. B: hij denkt dat de regelaar een fout maakt; de fout zit niet in de code maar in de traagheid. D: hij heeft de strook niet gezien.
- Moment 4, A: de leerling verwart doel en verstoring. B en C: hij wil iets bijstellen wat niet kapot is.
- Moment 5, A: de leerling draait de vergelijking om. C en D: hij geeft een getal uit de vraag; de functie geeft alleen 1 of 0.

**Begeleide inoefening (slide 13, 5 minuten), werkblad opdracht 1.** Ik doe: "Een koelkast moet koud blijven, dus de regeling draait om. Bij een verwarming stond hier kleiner dan, bij een koelkast groter dan: koelen als het warmer is dan het doel." Wij doen: de klas zegt welke getallen er moeten staan (1 voor koelen aan, 0 voor uit). Jij doet: controle 5. Daarna opdracht 1b, de tabel met vier metingen.

## Zelfstandig werken

**Slide 14, 11 minuten.** Begin pas als controle 3 tot en met 5 goed gingen. Gingen ze niet goed, doe dan eerst opdracht 1b klassikaal en kort de tijd in.

De instructie telt mee in de elf minuten en staat ook op de slide:

- Wat: havo opdracht 2a tot en met 2d en 3a; vwo opdracht 2a tot en met 2e en 3a. Vond je opdracht 1b lastig, begin dan daar.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: elf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 4 met de computer.

| Opdracht | Soort | Inhoud | Minuten | Havo | Vwo |
| --- | --- | --- | --- | --- | --- |
| 2a tot en met 2d | verdieping | Regelkringen herkennen in drie systemen en een kring tegenover een vast schema | 5 | in de les | in de les |
| 2e | verdieping | Waarom is een vast schema soms prima? | 2 | extra | in de les |
| 3a | vastzetting | De regelaar volgen: ruw naar graden naar 1 of 0 | 4 | in de les | in de les |
| 3b | verdieping | Wat doet ruis bij een meting vlak bij het doel? | 3 | extra | huiswerk |
| 4 | vastzetting | `regelkring.py` draaien, een koude dag en een ander doel proberen | 15, met computer | huiswerk (klaar? in de les) | huiswerk |
| 5 | synthese | Minder vaak meten (`sleep(5000)`) en een idee voor minder slingeren | 15, met computer | extra | huiswerk |

Wie bij controle 3, 4 of 5 fout had, werkt de eerste minuten met mij aan opdracht 1b (de makkelijkste opdracht) en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 vraag ik "Hoe controleer je dat?" (zit er een pijl terug van het resultaat naar de sensor?) en bij 3a "Wat is je volgende stap?".

Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden. Computers gaan pas aan bij wie klaar is met opdracht 2 en 3: opstarten kost al snel twee minuten.

In de les past dit: havo 5 plus 4 is 9 minuten, vwo 5 plus 2 plus 4 is 11 minuten.

**Huiswerk.** Havo: opdracht 4, ongeveer 15 minuten (computer nodig). Vwo: opdracht 3b en 4 en 5, ongeveer 35 minuten.

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Noem de drie onderdelen van een regelkring en wat er terugkomt. (doel 1; antwoord: sensor, regelaar, actuator, en de terugkoppeling: wat de actuator doet, meet de sensor weer)
2. DOEL is 20. Wat geven `regel(19.9)` en `regel(20.0)`? (doel 2; antwoord: 1 en 0)
3. Waarom schommelt de temperatuur bij aan/uit regelen? (doel 3; antwoord: de verwarming reageert traag, dus de kamer warmt na het uitzetten nog door en koelt na het aanzetten nog even af)

Na de les noteer ik per antwoord het percentage. Vraag 1: alle drie en de terugkoppeling goed … %, onderdelen zonder terugkoppeling … %, anders … %. Vraag 2: 1 en 0 … %, 1 en 1 … %, anders … %. Vraag 3: traagheid genoemd … %, "de regelaar maakt een fout" … %, anders … %. Is minder dan 80% goed bij vraag 3, dan laat ik aan het begin van M2.3 eerst slide 10 van deze les zien en een leerling verklaren waarom de temperatuur door het doel gaat. Is minder dan 80% goed bij vraag 2, dan laat ik daar `regel(20.1)` en `regel(19.99)` op het bord invullen.

Slide 16 is de vooruitblik: in de nagebootste kamer was een minuut meten genoeg, bij een slagboom of een robot is een seconde te laat. Dat is M2.3.

## Differentiatie havo/vwo

- **Havo:** opdracht 2a tot en met 2d (verdieping) en 3a (vastzetting) in de les. Slingeren herkennen en verklaren in woorden. Geen wiskunde bij de traagheid.
- **Vwo:** opdracht 2e (verdieping) in de les: een vast schema is soms goed genoeg. Opdracht 3b (verdieping) als huiswerk: ruis vlak bij het doel laat de verwarming heen en weer schakelen (terug naar M1.4: middelen). Opdracht 5 (synthese): wat gebeurt er als je maar eens in de 5 minuten meet, en een eigen idee om minder te slingeren.
- **Sneller klaar (beide):** opdracht 4 in de les, op de micro:bit als er een staat.
- **Meer steun nodig:** opdracht 1b, en slide 6 op het bord naast het werkblad.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Regelkring | regelkring | Een systeem waarin de sensor meet wat de actuator veroorzaakt | De thermostaat van een kamer | Een tuinlamp met een klok |
| Regelaar | regelaar | Het deel dat de meting met het doel vergelijkt en beslist | De functie `regel(temperatuur)` | De verwarming zelf |
| Terugkoppeling | terugkoppeling | Wat de actuator doet, meet de sensor weer | De kamer die warmer wordt en dat de thermometer meldt | De pijl van regelaar naar actuator |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een regelaar moet weten waarom het koud is | Antwoord A of B bij controle 4 | Slide 3 laten voorspellen voordat plan 2 verschijnt | Slide 3, klik 3: plan 2 kent de kou niet, hij ziet alleen de meting | Hypothese |
| De regelaar stuurt de sensor | Antwoord C bij controle 1 | Op slide 6 per klik de pijl benoemen | Slide 6: de pijl gaat van sensor naar regelaar, niet andersom | Hypothese |
| Aan/uit regelen houdt het precies op 20 | Antwoord A bij controle 3 | Op slide 10 eerst laten voorspellen | Slide 10: de curve gaat door het doel heen | Hypothese |
| Slingeren betekent een fout in de code | Antwoord B bij controle 3 | Zeggen dat de code doet wat hij zegt | De regelaar doet wat zijn code zegt; de traagheid zit in de verwarming | Hypothese |
| `<` en `<=` doen hetzelfde | `regel(20.0)` geeft 1 bij controle 2 | De grens bewust in de vraag zetten (slide 9) | `20.0 < 20` is False; bij een kommagetal valt de grens zelden samen | Hypothese |
| Een vast schema is nooit goed | Zegt dit bij opdracht 2e | Opdracht 2d laat zowel kring als schema zien | Waar de wereld voorspelbaar is, is een vast schema simpel en goedkoop | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- M2.2` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften voor de controlemomenten (alle doelen), briefjes voor het exit-ticket.
- `materiaal/`: `sim_microbit.py` (identieke kopie van het bestand van M1.1), `kamer_wereld.py` (de nagebootste kamer met verwarming) en `regelkring.py` (opdracht 4 en 5; dient doel 2 en 3). Zet alle drie in één map; `python3 regelkring.py` werkt op elke computer met Python 3.11 of nieuwer, ook in Thonny. In de nabootsing is 1 seconde slapen 1 minuut in de kamer; na 60 minuten stopt het programma met een samenvatting. De uitkomsten zijn elke run gelijk. Op een echte micro:bit kopieer je alleen het programma vanaf `DOEL = 20`.
- Met hardware (optioneel, dient doel 2): een micro:bit met een temperatuursensor op pin0 (bijvoorbeeld een TMP36) en een verwarmingselement of lampje op pin1 via een transistor of relais, in een afgesloten doos. Geen netspanning aan de leerlingopstelling. Laat de sensor eerst ijken zoals in M1.4: de getallen 140 en 128 in het programma horen bij de nagebootste sensor.
- Er staan geen foutmeldingen op de slides, dus er is geen verschil met oudere Python-versies.
- `pin1.write_digital(1)` zet op de micro:bit de pin op 3,3 V en een pin kan maar weinig stroom leveren (microbit-micropython.readthedocs.io, pagina "Pins"); een verwarming of lamp hoort dus via een transistor of module te lopen (bron: BBC micro:bit MicroPython docs, Input/Output Pins en tech.microbit.org (Edge connector), https://microbit-micropython.readthedocs.io/en/v2-docs/pin.html, geraadpleegd 2026-12-07).
- De kamer is een model (traagheid 0,1 per minuut, afkoeling 0,03 per graad verschil per minuut, verwarming geeft 0,01 graad per procent per minuut). Het is verzonnen en niet bedoeld als natuurkunde, wel zodat een uur in 60 stappen past. Dezelfde regels staan in `regelaar.py` van M2.7.
- Slide 3, 6 en 10 zijn click-driven (het beeld hangt van het kliknummer af); bedien ze in het venster dat de klas ziet.
