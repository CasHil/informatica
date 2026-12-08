# Lesplan M2.8: Meer dingen tegelijk doen

| | |
| --- | --- |
| **Code** | M2.8 |
| **Domein** | M Physical computing, subdomein M2 Ontwikkeling |
| **Eindtermen** | M2 (fysieke systemen en processen modelleren met het oog op realtime besturing en daarmee een systeem bouwen dat ze bewaakt en bestuurt) |
| **Niveau** | alleen vwo, met een basisroute en een verdiepingsroute bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | M2.7 Soepel regelen |
| **Volgende les** | geen: dit is de laatste les van keuzethema M |
| **Voorkennis** | een lus met `sleep()` die niets ziet, reactietijd en `running_time() - laatste >= periode` voor één taak (M2.3), `is_pressed()` (M1.1), een toestand in code (M2.1, B3.1), `while` en spoortabellen (D1.7), `if` (D1.5), een functie aanroepen (D1.10) |

**Overdracht uit M1.1, M2.1, M2.3 en M2.7** (gelezen in de lesplannen, stand 7 december 2026).

- M1.1 en M2.1: `is_pressed()` kennen alle leerlingen (M1.1), `was_pressed()` leert M2.1 voor iedereen (slide 10 daar). M2.1 laat een toestand in code zien (een variabele die de toestand onthoudt, zoals het voetgangerslicht) en stelt aan het eind de vraag hoe je het trappenhuislicht programmeert zonder lange `sleep`: dat antwoord geeft M2.3 en deze les werkt het uit. Toestand, overgang en pijl uit een toestandsdiagram zijn bekend (B3.1, M2.1).
- M2.3 (havo en vwo): een lus die slaapt ziet niets (het spel met de kaart), de reactietijd, de deadline, en `if running_time() - laatste >= 5000:` met `laatste = running_time()` voor één taak (slide 11 daar, werkblad opdracht 4). Ook het verschil tussen `laatste = running_time()` en `laatste = laatste + periode` (drift) zat in opdracht 5b voor vwo. Wat M2.3 bewust niet deed: meer taken in één lus. Dat is het nieuwe idee van slide 8 hier. `is_pressed` tegenover `was_pressed` bij een korte druk was daar alleen opdracht 5c en 6 (extra), dus slide 2 legt `is_pressed()` kort uit in de vraag zelf.
- M2.7 geeft `regel(meting)`; die komt hier niet terug. De twee lessen delen alleen het idee dat een besturing steeds meet en bijstuurt. M2.4 tot en met M2.6 heb ik niet nodig.
- Simulator: de programma's `taken_1` tot en met `taken_4` gebruiken `sim_microbit.py` van M1.1 (een gelijke kopie in `materiaal/`) en daarnaast `taken_wereld.py`, de wereld met de lamp, de trage sensor, de pomp en de knop. Dat is dezelfde opzet als `kamer_wereld.py` in M2.2: `sim.zet_wereld(...)`, `sim.stop_na` en `button_a.script(...)`. Alle namen in de programma's (`sleep`, `running_time`, `button_a`, `pin0`, `pin1`, `display`) zijn dezelfde als van de echte `microbit`-module. M2.3 heeft een eigen, oudere versie van `sim_microbit.py` (daar is `stop_na` een functie); gebruik in M2.8 niet die van M2.3.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. **uitleggen** wat een lange `sleep()` (of een lange rekentaak) kost aan andere taken, en in een tijdlijn aanwijzen welke knopdruk gemist of te laat gezien wordt (begrijpen). Je laat het zien door bij een tijdlijn de gemiste druk aan te wijzen en in één zin te zeggen waarom (controle 3, exit-ticket vraag 1, werkblad opdracht 2a);
2. een programma met twee of meer taken **schrijven** en lezen waarin elke taak een eigen periode heeft, met `running_time()`, een `laatste`-variabele per taak en geen lange sleep (toepassen). Je laat het zien door in een spoortabel `laatste_knipper` per ronde bij te werken en een derde taak toe te voegen (controle 1 en 2, exit-ticket vraag 2, werkblad opdracht 1 en 3);
3. een taak die lang duurt **opknippen** met een toestand (rust en bezig) zodat de andere taken op tijd blijven reageren (toepassen). Je laat het zien door in woorden of code de twee stappen te noemen die `sleep(750)` vervangen (controle 4, exit-ticket vraag 3, werkblad opdracht 4a).

Waarom dit ertoe doet: een echte machine moet meer doen dan regelen. Een wasmachine draait, bewaakt de temperatuur en luistert naar de deurknop. Dat gaat op één processor, door snel af te wisselen. Wie begrijpt waarom een lange wachttijd alle andere taken blind maakt, kan realtime besturing bouwen die betrouwbaar blijft.

De doelen staan op slide 7, na het spel. De klas bedenkt eerst zelf "kijk steeds op de klok", daarna geef ik doelen en namen. De slide toont per doel het werkwoord en het criterium.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over sleep en een korte knopdruk | Schrijft een letter, steekt tegelijk op |
| 0:04 | Ontdekken | 3, 4 | Spel "ogen dicht": een leerling is de micro:bit | Speelt, de klas steekt kort een hand op |
| 0:08 | Ontdekken | 5, 6 | Tijdlijn laten lopen, vraagt hoe het beter kan | Voorspelt, bedenkt de oplossing |
| 0:12 | Leerdoelen | 7 | Benoemt de drie doelen en het waarom | Luistert |
| 0:13 | Uitleg stap 1, voordoen | 8 | Denkt hardop bij de klok van de lamp | Kijkt, zegt de stappen mee |
| 0:19 | Controle van begrip 1 en 2 | 9, 10 | Twee wisbordvragen | Schrijft, steekt op |
| 0:22 | Uitleg stap 2 | 11 | Tijdlijn van het programma met klok | Leest de reactietijden af |
| 0:25 | Controle van begrip 3 | 12 | Wisbordvraag over kijkinterval | Schrijft, steekt op |
| 0:26 | Uitleg stap 3 | 13, 14, 15 | Voorspelvraag, tijdlijn van de trage sensor, toestandsdiagram | Voorspelt, zegt de toestanden mee |
| 0:31 | Controle van begrip 4 | 16 | Wisbordvraag over een rekentaak | Schrijft, steekt op |
| 0:32 | Begeleide inoefening | 17 | Spoortabel opdracht 1a tot en met 1e | Rekent, schrijft nieuw `laatste_knipper` op |
| 0:36 | Zelfstandig werken | 17 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 18, 19 | Exit-ticket, terugblik op thema M | Vult briefje in |

Tijden: 4 + 4 + 4 + 1 + 6 + 3 + 3 + 1 + 5 + 1 + 4 + 10 + 4 = 50 minuten.

Het langste stuk uitleg achter elkaar is het voordoen op slide 8: 6 minuten, waarin de klas vanaf klik 7 meezegt.

Loopt de les uit: sla slide 4 (de kaart) en de tweede rol in het spel over, en kort het zelfstandig werken in; opdracht 3 en 5 worden dan huiswerk. Sla het exit-ticket nooit over. Zonder computers vervalt opdracht 2 als zelfstandig werk: de leerlingen lezen de rapporten uit de antwoorden en de tijdlijnen in het deck.

## Voorkennis activeren

**Slide 2, 4 minuten, controlemoment 0.** Retrieval uit M2.3 (een lus die slaapt ziet niets): een programma doet `sleep(1000)` en kijkt dan met `is_pressed()` of de knop is ingedrukt. Je drukt 0,2 seconde. `is_pressed()` is waar zolang de knop wordt vastgehouden; dat staat in de vraag op de slide. Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: C (misschien helemaal niet). Tijdens sleep kijkt het programma niet; is de knop los voor de sleep klaar is, dan is de druk voorbij.
- Wie A kiest (meteen), denkt dat het programma altijd meekijkt.
- Wie B kiest (na hooguit een seconde), denkt aan een druk die lang genoeg duurt.
- Tweede vraag, mondeling, uit D1.7 (een eerdere unit): ik schrijf `n = 0`, `while n < 3:` en `n = n + 1` op het bord. "Hoe vaak draait de lus, en wat is `n` erna?" Drie keer, en `n` is 3. Wie 2 of 4 zegt, loopt de lus niet na met een spoortabel; dat heb ik straks nodig bij `while True` met `laatste_knipper`. Ik kies de leerling met een naamstokje en wacht minstens drie seconden.
- Wie D kiest (altijd, de micro:bit onthoudt het), denkt aan `was_pressed()` (M2.1). Dat onthoudt wel, maar de vraag gaat over `is_pressed()`. Zeg dat in één zin. `was_pressed()` meldt of de knop is ingedrukt sinds de vorige aanroep, volgens de MicroPython-documentatie van de micro:bit (bron: BBC micro:bit MicroPython docs, Buttons (is_pressed en was_pressed), https://microbit-micropython.readthedocs.io/en/v2-docs/button.html, geraadpleegd 2026-12-07).

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 6 | Een slapende processor ziet niets (zelf ontdekt), dus kijk steeds op de klok | Nog geen code, geen namen |
| 1 | 8 | Meer taken in één lus: elke taak heeft een eigen `laatste` en de lus doet per ronde een kleine sleep (`nu - laatste >= periode` zelf kent de klas uit M2.3) | Geen trage taken, geen drift |
| 2 | 11 | Daardoor reageert de knop binnen één ronde (reactietijd uit M2.3, nu van de hele lus) | Nog geen rekentaken |
| 3 | 13, 14, 15 | Een trage taak maakt de andere blind; los het op met een toestand | Geen onderbrekingen (interrupts), geen threads |

**Ontdekken (slide 3 tot en met 6, 8 minuten).**

1. Slide 3 en 4. Een leerling is de micro:bit en voert de kaart uit: lamp aan (hand omhoog), ogen dicht en tel stil tot twee, lamp uit (hand omlaag), ogen dicht en tel tot twee, dan kijken of iemand een hand opsteekt. De klas is de knop en steekt na een paar rondes op eigen moment kort (een seconde of korter) een hand op. Na drie rondes vraag ik de processor hoeveel handen hij zag en de klas hoeveel er stonden.
2. Slide 5. De tijdlijn van `taken_1_slaap.py`. Eerst voorspellen: de dozen zijn de drukken, welke ziet het programma? Klik 1 en 2 laten het zien: één druk 797 ms te laat, één helemaal gemist, één 793 ms te laat.
3. Slide 6. "Hoe houd je knop en lamp tegelijk in de gaten?" Ik laat een paar leerlingen hardop zeggen wat de processor moet doen. Klik pas als iemand "op de klok kijken" zegt.

Ik zeg niets over `running_time()` of periodes tot slide 6. Vragen die helpen: "Wat moet de processor ELKE keer doen?", "Hoe weet jij of de pauze bijna voorbij is?".

**Wat de klas voorspelt, waarop ze let en wie verklaart.** Slide 5: de klas voorspelt welke van de drie drukken het programma ziet, let op de blokken waarin het programma slaapt en een leerling verklaart waarom de tweede druk gemist wordt. Slide 11 en 14: de klas voorspelt, let op het getal bij elke druk en een leerling verklaart het verschil met de vorige tijdlijn. Slide 13: de klas voorspelt hoe lang een druk onopgemerkt blijft en een leerling verklaart het antwoord bij slide 14.

**Verbinding:** op slide 8 koppel ik de code van één taak uit M2.3 (`nu - laatste >= periode`) aan een lus met twee taken (van de vorige les van dit thema naar deze), en op slide 15 het toestandsdiagram van M2.1 aan de code van de trage sensor (van weergave naar weergave).

## Voordoen (hardop denken)

**Slide 8, 6 minuten.** Eén klik per denkstap. De code heeft één taak (de lamp) en de knop, beide in dezelfde lus.

| Klik | Wat ik zeg |
| --- | --- |
| 1 en 2 | "De lamp wisselt om de 500 ms. Ik onthoud wanneer het voor het laatst was: bij 0." |
| 3 | "Ik kijk op de klok. Nu is het 490." |
| 4 | "490 min 0 is 490. Dat is minder dan 500. Nog niet aan de beurt." |
| 5 | "Dan kijk ik of de knop is ingedrukt. Nee." |
| 6 | "Korte pauze van 10 ms, en weer kijken." |
| 7 | "Nu is het 500." |
| 8 | "500 min 0 is 500, niet minder dan 500. De lamp is aan de beurt." |
| 9 en 10 | "Wissel de lamp, en onthoud: laatste is nu 500." |
| 11 en 12 | "Is de knop ingedrukt? Ja. Noodstop, in dezelfde ronde." |

Ik benadruk: een korte `sleep(10)` is geen probleem, een lange wel. Vanaf klik 7 zegt de klas "nu min laatste" mee.

Ik loop de code regel voor regel na en noem de waarden hardop ("nu is 490, laatste_knipper is 0, het verschil is 490"). Haken leerlingen af, dan laat ik een leerling bij een nieuwe `nu` het verschil uitrekenen voordat ik klik, en ga ik zo nodig een klik terug.

**Slide 15, 2 minuten.** Eén klik per stap, met het toestandsdiagram uit M2.1.

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Rust: het programma kijkt elke ronde of er weer gemeten moet worden." |
| 1 | "2000 ms voorbij: ik geef de sensor opdracht en onthoud wanneer." |
| 2 | "Nu is de toestand bezig. Ik slaap niet: ik kijk verder naar lamp en knop." |
| 3 | "Elke ronde: zijn de 750 ms voorbij? Nee? Dan verder." |
| 4 | "Ja: lees de meting en terug naar rust." |

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment antwoordt iedereen tegelijk op het wisbordje; ik ga pas verder bij ongeveer 80% goed. Bij een mondelinge vraag wacht ik minstens drie seconden en geef ik de beurt willekeurig met een naamstokje. "Zijn er vragen?" is geen controlemoment. Heeft de klas minder dan 80% goed, dan volgt de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Moment 0 is de ophaalvraag (slide 2).

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | nu 1340, laatste_knipper 800, KNIPPER 500 | A (lamp wisselt, laatste wordt 1340) | 2 | Slide 8 terug, klik 7 tot en met 10 met deze getallen |
| 2 | 10 | Hoeveel laatste-variabelen: lamp om de 500 ms, meting om de 2000 ms, knop elke ronde | B (2) | 2 | Per taak vragen: heeft hij een periode? |
| 3 | 12 | Knop een keer per seconde bekeken: hoe lang drukken | D (1000 ms) | 1 | Slide 5 terug: waar zit de druk tussen de blikken? |
| 4 | 16 | Taak A rekent 40 ms, knop binnen 30 ms | B (nee, de knop wacht) | 3 | Slide 14: een rekentaak is voor de processor net zo goed een blok |

Wat de foute antwoorden betekenen:

- Moment 1, B: de leerling rekent het verschil fout uit of vergelijkt met 1340. C: bijwerken van `laatste_knipper` vergeten, dan wisselt de lamp elke ronde. D: denkt dat er twee periodes voorbij zijn, maar 540 is maar iets meer dan één.
- Moment 2, A: één klok voor alles. C: de knop heeft ook een klok, terwijl hij elke ronde gekeken wordt. D: telt `nu` mee.
- Moment 3, A of B: denkt dat een druk altijd gezien wordt. C: mist het ergste geval: de druk kan precies tussen twee blikken vallen.
- Moment 4, A: denkt dat een taak een eigen processor heeft. C: denkt dat de sleep het probleem is, terwijl de rekentijd zelf een blok is. D: denkt dat `was_pressed()` dit oplost; het onthoudt de druk, maar de reactie blijft te laat.

Slide 13 (hoe lang blijft de knop onopgemerkt als het programma op de sensor wacht) is een voorspelling vóór de uitleg en telt niet als controle.

**Begeleide inoefening (slide 17, 4 minuten), werkblad opdracht 1.** De spoortabel van de lamp.

- Ik doe: rij a (nu 490, laatste 0, wisselt niet) staat ingevuld; ik loop de vier kolommen langs.
- Wij doen: rij b (nu 500): het verschil is 500, dus wisselen en `laatste_knipper` wordt 500.
- Jij doet: rij c, d en e alleen. Na rij d schrijft iedereen het nieuwe `laatste_knipper` op het wisbordje (antwoord 1000) en steekt op.

## Zelfstandig werken

**Slide 17, 10 minuten.** Alleen starten als rij d bij ongeveer 80% goed is. Anders eerst rij d en e klassikaal en het zelfstandig werken met 2 minuten inkorten.

De instructie telt mee in de 10 minuten en staat ook op de slide:

- Wat: basis opdracht 1f, 2 en 3a; verdieping opdracht 1f, 2 en beginnen aan 4.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: 10 minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee; wat huiswerk heet in de tabel doe je thuis.
- Klaar: opdracht 6, of verder met opdracht 4 of 5.

| Opdracht | Soort | Inhoud | Basis | Verdieping | Minuten |
| --- | --- | --- | --- | --- | --- |
| 1f | vastzetting | Een ronde die te lang duurt | in de les | in de les | 1 |
| 2 | vastzetting | Python: drie programma's draaien en het rapport lezen | in de les | in de les (alleen a en c) | 6 (basis), 4 (verdieping) |
| 3a | verdieping | Een derde taak toevoegen: de drie stukjes code | in de les | huiswerk | 3 |
| 3b, 3c | verdieping | Draaien en uitleggen | huiswerk | huiswerk | 5 (computer) |
| 4 | synthese | De trage sensor met een toestand oplossen | niet | in de les beginnen (5), rest huiswerk | 15 |
| 5 | verdieping | Papier: past het wel (rondetijd) en klokdrift | niet | huiswerk | 8 |
| 6 | synthese | micro:bit | extra | extra | 15 |

Feedback tijdens het werk gaat over de aanpak, niet over de persoon of een cijfer. Bij opdracht 2 vraag ik: "Hoe controleer je dat dit getal bij dit programma hoort?" Bij opdracht 3 en 4: "Wat is je volgende stap?" Een leerling die bij moment 1 of 2 onder de 80% zat, werkt de eerste minuten met mij aan de makkelijkste opdracht: opdracht 1, rij b en c.

Basis in de les: 1 + 6 + 3 = 10 minuten. Verdieping in de les: 1 + 4 + 5 = 10 minuten. Opstarten van de computer zit in de 6 minuten van opdracht 2.

Huiswerk: basis ongeveer 10 minuten (opdracht 3b en 3c), verdieping ongeveer 25 minuten (opdracht 3, opdracht 4 afmaken en opdracht 5). Opdracht 2 en 3 hebben een computer nodig; zonder computers zijn de rapporten te vinden in de antwoorden en de tijdlijnen in het deck. Opdracht 6 heeft een micro:bit nodig.

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Een programma kijkt elke twee seconden naar een knop. Wat kan het missen? (doel 1)
2. Als nu 2600 is, laatste_knipper 2000 en KNIPPER 500, wat gebeurt er dan? (doel 2, antwoord: de lamp wisselt, laatste_knipper wordt 2600)
3. Een sensor heeft 800 ms nodig. Hoe zorg je dat het programma niet wacht? (doel 3)

Na de les noteer ik per vraag het percentage. Vraag 1: goed … %, fout … % (een druk van 2 seconden of langer genoemd). Vraag 2: goed … %, fout … % (`laatste_knipper` blijft 2000). Vraag 3: goed … %, fout … % (een kortere `sleep`). Dit is de laatste les van thema M, dus er is geen volgende les om op terug te komen. Is minder dan 80% goed bij vraag 3, dan geef ik die leerlingen `taken_4_toestand.py` als voorbeeld mee en vraag ik hen de twee stappen in woorden op te schrijven. Slide 19 is de terugblik op het thema: van sensor naar getal (M1) via een regelkring (M2.2 en M2.7) naar meer taken op één processor.

## Differentiatie havo/vwo

Deze les is alleen voor vwo; havo slaat hem over. Binnen vwo zijn er twee routes.

- **Basisroute:** de klok van de lamp (spoortabel), de rapporten lezen en een derde taak toevoegen (opdracht 1, 2, 3). Geen toestanden zelf schrijven.
- **Verdiepingsroute:** de trage sensor zelf oplossen met een toestand (opdracht 4) en rekenen aan de langste ronde en aan klokdrift (opdracht 5).
- **Sneller klaar (beide):** opdracht 6 (micro:bit).
- **Meer steun nodig:** opdracht 1 met rijen a, b en c samen op het bord; bij opdracht 3 de drie nieuwe stukjes code als voorbeeld uit `taken_2_klok.py` laten kopiëren.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| De klok van één taak | `laatste` | Het moment waarop een taak voor het laatst aan de beurt was | `laatste_knipper = nu` | `sleep(500)` |
| Een ronde van de lus | ronde | Eén keer langs alle taken, met daarna een korte sleep | 10 ms bij `taken_2_klok.py` | Eén taak die 750 ms duurt |
| Een taak opknippen | toestand | De variabele die onthoudt of de sensor rust of bezig is | `meting_bezig = True` | `sleep(750)` |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De computer doet echt twee dingen tegelijk | Zegt "die taak loopt ernaast" | Op slide 6 zeggen dat één processor snel wisselt | Slide 6: één processor wisselt snel, het lijkt tegelijk | Hypothese |
| Een sleep mag nooit | Haalt alle `sleep` weg | Op slide 8 zeggen dat een korte sleep prima is | Slide 8: `sleep(10)` per ronde is prima. Het gaat om de lengte | Hypothese |
| `was_pressed()` lost alles op | Antwoord D bij moment 0 of 4 | Het verschil met `is_pressed()` in één zin noemen bij moment 0 | Het onthoudt de druk, maar het programma reageert nog steeds te laat | Hypothese |
| Een taak die niets doet, kost niets | Denkt dat een trage sensor "op de achtergrond" wacht | Slide 13 eerst laten voorspellen | Slide 14: wachten met sleep blokkeert, wachten met een toestand niet | Hypothese |
| Als de gemiddelde ronde kort is, is het goed | Rekent met 11 ms in plaats van met de langste ronde | Bij opdracht 5 vragen naar de langste ronde | Opdracht 5d: een deadline geldt in het slechtste geval | Hypothese |
| De lamp blijft precies 500 ms | Vergelijkt `laatste = nu` niet met `laatste += periode` | Opdracht 1f laten doen: de gemiste wissel wordt niet ingehaald | Opdracht 5e: de klok loopt stilletjes achter (de vraag van M2.3 opdracht 5b, nu met een lamp) | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- M2.8` vanuit `tooling/projects/informatica`). Slide 5, 11 en 14 hebben klikken; bedien ze in het venster dat de klas ziet. Doel per hulpmiddel: het spel "ogen dicht" (slide 3 en 4) dient de ontdekking van doel 1, `TaakTijdlijn` (slide 5, 11 en 14) dient doel 1 en 3, `CodeSpoor` (slide 8) doel 2, `MetingToestand` (slide 15) doel 3, `taken_wereld.py` en de rapporten doel 1 tot en met 3.
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- `materiaal/sim_microbit.py` (gelijk aan de versie van M1.1), `materiaal/taken_wereld.py` (de wereld met lamp, trage sensor, pomp en knop) en de vier programma's `taken_1_slaap.py` tot en met `taken_4_toestand.py`. Dit is de route zonder hardware: Python 3.11 of nieuwer (Thonny is een voorbeeld), alles in dezelfde map zetten. Het rapport komt vanzelf na 7 seconden, met de regel "simulatie klaar" van `sim_microbit` ervoor. Let op: in de simulatie loopt de klok alleen bij `sleep()`; een lus zonder `sleep` blijft dus hangen. Voor opdracht 2 en 3 zit er altijd een `sleep(10)` in. Alle getallen in het deck en de antwoorden komen hieruit. Op de tijdlijn in het deck zijn dezelfde getallen nagerekend (`components/taken.ts`).
- Een micro:bit (alleen voor opdracht 6; geen extra onderdelen nodig): zet `taken_2_klok.py` met de Mu-editor of de online editor op het bordje. De programma's proberen eerst `from microbit import *` en vallen op de computer terug op `sim_microbit` en `taken_wereld`. Linksboven (pixel 0, 0) knippert de lamp; rechtsonder (pixel 4, 4) gaat een lampje aan bij een druk op knop A. nakijken, want dit is niet op een echt bordje geprobeerd: `display.set_pixel(x, y, helderheid)`, `button_a.is_pressed()`, `pin0.read_analog()` (zonder aangesloten sensor een zwevende waarde), `pin1.write_digital()` en `running_time()` in milliseconden; dat het bordje de bestanden zonder `sim_microbit` en `taken_wereld` draait; en de snelheid van een ronde (de sleep van 10 ms is een veilige keuze; een lege lus zonder sleep zou ook werken).
- Het feit dat een echte temperatuursensor 750 ms nodig kan hebben, is realistisch: de DS18B20 heeft bij de hoogste resolutie ongeveer 750 ms per meting nodig (volgens het gegevensblad van de fabrikant) (bron: Analog Devices (Maxim Integrated), DS18B20 Data Sheet, https://www.analog.com/en/products/ds18b20.html, geraadpleegd 2026-12-07). De sensor is verder niet nodig; in de simulatie is het een getal: de wachttijd staat in het programma (`sleep(750)`) en de meting zelf kost 20 ms (`taken_wereld.py`).
- Onderwerpen die ik bewust niet behandel, maar die een leerling kan noemen: onderbrekingen (interrupts), threads, `uasyncio`. Niet gecontroleerd of de MicroPython van het bordje ze aanbiedt (nakijken). De leerling die erom vraagt, krijgt als antwoord: dit is dezelfde gedachte (taken wisselen), maar dan door het systeem geregeld in plaats van door jouw lus.
