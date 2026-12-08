# Lesplan C3.2: Representaties vergelijken

| | |
| --- | --- |
| **Code** | C3.2 |
| **Domein** | C Informatie, subdomein C3 Representeren (met B2 Datastructuren) |
| **Eindtermen** | C3 (gegevens representeren in een geschikte datastructuur en representaties vergelijken), B2 (datastructuren vergelijken op elegantie en efficiëntie, hier met de lijst van dictionaries en de dictionary) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | C3.1 Dezelfde gegevens, andere vorm |
| **Volgende les** | C4.1 Tellen met twee cijfers (een andere les; deze les belooft daar niets over) |
| **Voorkennis** | wat een representatie bewaart en wat verloren gaat (C3.1); een dictionary met sleutel en waarde, `len()` (D1.16); een lijst van dictionaries doorlopen met `for` (D1.17, D1.14); een lijst met index (D1.13) |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. een sleutel **kiezen** die voor elk ding anders is (toepassen). Je laat het zien door bij een situatie met twee dezelfde namen een goede sleutel op te schrijven, en door te zeggen dat bij twee gelijke sleutels de laatste wint;
2. **voorspellen** hoeveel kaarten een lus bekijkt om één leerling in een lijst van dictionaries te vinden, en dat vergelijken met een dictionary (toepassen). Je laat het zien door dat getal op te schrijven voor een lijst van 2000 kaarten en voor een dictionary;
3. voor een situatie een representatie **onderbouwen** met de drie vragen: hoeveel gegevens per ding, zoeken op een sleutel, dubbele sleutels (evalueren). Je laat het zien door de vorm te noemen en één van de drie vragen als reden op te schrijven.

Waarom dit ertoe doet: een vorm kiezen is een ontwerpbeslissing met gevolgen. Een verkeerde sleutel overschrijft stilletjes gegevens. Een verkeerde vorm is bij honderd gegevens prima en bij een miljoen veel te traag. Wie de vragen kent, kan zijn keuze verantwoorden. Dat is wat de eindterm C3 vraagt: representeren in een geschikte datastructuur, en representaties vergelijken. B2 komt erbij: datastructuren vergelijken op elegantie (past de vorm bij de gegevens?) en efficiëntie (hoeveel werk kost het?).

De doelen komen op slide 7, na de ontdekking. Dat is een bewuste keuze: de leerlingen zien eerst zelf dat een dictionary Sam laat verdwijnen en dat een lus meegroeit met de lijst. Daarna krijgt het een naam. De slide toont per doel het werkwoord en het criterium.

**Aanname:** C3.1 is de vorige les: de klas weet dat een vorm gegevens kan weglaten. B1 (zoeken, efficiëntie, B1.7) komt in het jaar pas na domein C. Ik gebruik hier dus geen "lineair zoeken", geen "ergste geval" als term en geen logaritmen: ik tel alleen hoeveel kaarten de computer bekijkt. B2 (stapel, wachtrij, bomen, grafen) en C5 (tabellen en SQL) worden elders gebouwd; ik haal er niets uit. Hoe een dictionary zo snel opzoekt (de hashtabel) valt buiten deze les. Ik zeg alleen: één laatje. Het getal "ongeveer 50 milliseconden voor een lus langs een miljoen kaarten" is gemeten op één machine (zie Materiaal); nakijken: de uitkomst hangt van de computer af.

Woorden in deze les: **sleutel** en **waarde** (D1.16), **kaart** (D1.17), **representatie** (C3.1), **de lus bekijkt een kaart** voor één keer langs een kaart in de lus. "Uniek" zeg ik als "voor elk ding anders".

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Vraag over een dictionary, wisbordjes, een traceervraag uit D1.14 | Schrijft een letter, houdt het bordje omhoog |
| 0:04 | Ontdekken | 3, 4, 5, 6 | Twee Sams, daarna de balken | Voorspelt, kijkt, voorspelt, zegt wat opvalt |
| 0:13 | Leerdoelen | 7 | Benoemt de drie doelen en het waarom | Luistert |
| 0:14 | Uitleg stap 1 en controle 1 | 8, 9 | Sleutels kiezen | Schrijft, houdt het bordje omhoog |
| 0:20 | Uitleg stap 2, voordoen en controle 2 | 10, 11 | Kaarten tellen | Voorspelt per rij, schrijft, houdt het bordje omhoog |
| 0:27 | Uitleg stap 3, voordoen en controle 3 | 12, 13 | Drie vragen, webshop hardop | Zegt de vragen mee, schrijft, houdt het bordje omhoog |
| 0:32 | Begeleide inoefening, controle 4 | 14 | Ik doe a, wij doen b, jij doet c | Werkblad opdracht 2 |
| 0:37 | Zelfstandig werken | 15 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 16, 17 | Exit-ticket, vooruitblik | Vult briefje in |

Tijden: 4 + 9 + 1 + 6 + 7 + 5 + 5 + 9 + 4 = 50 minuten.

Het langste stuk uitleg achter elkaar is stap 2 met het voordoen op slide 10: 5 minuten (0:20 tot 0:25), met per rij een voorspelling van de klas.

Loopt de les uit: laat slide 6 (de ontdekking in één zin) vallen en kort het zelfstandig werken in tot 7 minuten (alleen opdracht 3a tot en met 3c en 4a en 4b); opdracht 5 wordt huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 4 minuten.** Eén ophaalvraag uit C3.1: een dictionary van naam naar cijfer; wat bewaart hij niet? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: C (de klas).
- Wie A of B kiest, ziet niet dat naam en cijfer wel in de dictionary staan.
- Wie D (het aantal leerlingen) kiest, ziet een afgeleid gegeven als gegeven: het aantal volgt uit de rest en hoeft niet bewaard te worden.

- Tweede vraag, een traceervraag uit D1.14 (een eerdere unit), met de code op het bord: `totaal = 0`, dan `for g in [3, 4, 5]:` met `totaal = totaal + g`, dan `print(totaal)`. Iedereen schrijft het getal op het wisbordje. Goed: 12. Ik loop de code regel voor regel na en noem de waarden hardop: `totaal` is 0, `g` is 3 en `totaal` wordt 3, `g` is 4 en `totaal` wordt 7, `g` is 5 en `totaal` wordt 12. Wie 5 of 3 noemt, leest alleen de laatste of eerste ronde; wie 15 noemt, telt de beginwaarde niet goed. Ik zeg erbij: een lus doet elke ronde werk. Vandaag tellen we hoeveel. De opener op slide 2 blijft een ophaalvraag; de traceervraag staat erachter.
- Ik kies de leerling met een naamstokje, wacht minstens drie seconden en laat een tweede leerling het antwoord in eigen woorden herhalen.

Dan: "Vorige les keken we naar wat er in een vorm past. Vandaag naar wat er gebeurt als je ermee werkt."

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 tot 6 | Een sleutel kan maar één keer voorkomen, en een lus groeit met de lijst mee (zelf ontdekt) | Nog geen namen |
| 1 | 8 | Een sleutel moet voor elk ding anders zijn | Waarom een dictionary snel is |
| 2 | 10 | Een lus bekijkt alle kaarten, een dictionary één laatje | Tijd, grote O, `break` |
| 3 | 12 | Drie vragen kiezen de vorm | Dictionary van dictionaries, `get`, tekstbestanden zoeken |

**Ontdekken (slide 3 tot en met 6, 9 minuten).**

1. Slide 3 (2 minuten): voorspel wat `len(cijfers)` is na vier regels met twee keer de sleutel "Sam". Wisbordjes. Veel leerlingen schrijven 3. Ik zeg niet waarom.
2. Slide 4 (2 minuten): per regel zien hoe de dictionary er na afloop uitziet. Bij klik 4 zeggen ze het zelf: het laatje Sam bestaat al, de 7.5 is overschreven. Ik vraag: "Wat zou je kunnen doen zodat beide Sams blijven?" Laat twee of drie ideeën horen, niet beoordelen.
3. Slide 5 (4 minuten): "Je zoekt de laatste leerling. Hoeveel kaarten bekijkt een lus langs alle kaarten, en hoeveel een dictionary?" Eerst voorspellen in tweetallen voor een groepje van 4, dan klikken. Daarna voor een school, een stad en een land. Vraag: "Wat valt je op?" De lus groeit mee, de dictionary blijft op 1.
4. Slide 6 (1 minuut): een leerling zegt in eigen woorden wat hij zag.

Waarop de klas let: bij slide 4 en 5 kijkt de klas naar wat er met de eerste Sam gebeurt en naar welke balk meegroeit. Wie verklaart: een leerling, met de zin "het laatje Sam bestond al" bij slide 4 en "de lus groeit mee, de dictionary niet" bij slide 5. De voorspelling staat er al: de klas schrijft eerst twee getallen op voordat ik klik.

**Verbinding:** op slide 12 koppel ik de drie vragen aan de vormen van vorige les (C3.1): elke vorm van C3.1 beantwoordt de vragen anders. Zo wordt "wat bewaart een vorm" van vorige les "welke vorm past" van vandaag.

Ik zeg tot slide 7 niets over de regel dat een sleutel uniek moet zijn en niets over snelheid. Vragen die helpen: "Wat is er met de eerste Sam gebeurd?" "Wat gebeurt er met het werk van de lus als de lijst tien keer zo lang wordt?"

## Voordoen (hardop denken)

**Slide 10 en 12, ongeveer 8 minuten.** Ik loop de code op slide 4 regel voor regel na en noem de waarden hardop; op slide 10 tel ik per rij hardop de kaarten. Haakt een leerling af, dan ga ik terug naar de rij waar het misging en vraag welke kaart de lus nu bekijkt. Twee keer hardop: eerst tellen, dan kiezen.

Slide 10, het aantal kaarten:

| Rij | Wat ik zeg |
| --- | --- |
| 1 | "Een lus langs 10 kaarten. Ik zoek de laatste. Ik bekijk elke kaart: 10." |
| 2 | "2000 kaarten, 200 keer zoveel. Ik bekijk elke kaart nog steeds één keer: 2000. De lus groeit met de lijst mee." |
| 3 en 4 | "Een dictionary: ik pak het laatje met de sleutel. Eén. En bij 2000 kaarten? Nog steeds één." |

Slide 12, de keuze. Het voorbeeld is een webshop die duizenden keren per seconde de prijs bij een productcode opzoekt. Ik stel altijd dezelfde drie vragen:

1. "Heb ik meer gegevens per ding nodig? Alleen de prijs. Een dictionary kan dat: één waarde per sleutel."
2. "Zoek ik op een sleutel? Ja, steeds. En snel: dictionary."
3. "Is de productcode voor elk ding anders? Ja. Dan overschrijft niets."

"Mijn keuze: dictionary." Het tegenvoorbeeld: een cijferlijst met naam, klas en cijfer waarvan ik alle kaarten doorloop. "Drie gegevens per ding: een lijst van dictionaries."

## Begeleide inoefening en controle van begrip

Vier controlemomenten. Bij elk geldt: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en geef ik de beurt willekeurig met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort, en pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Twee leerlingen heten Sam. Wat wordt de sleutel? | A (het leerlingnummer) | 1 | "Is hij voor elk ding anders?" nog twee keer, met de leerlingen van C3.1 |
| 2 | 11 | Je zoekt de laatste van 2000 kaarten in een lijst. Hoeveel kaarten bekijkt de lus? | C (2000) | 2 | Slide 5 nog eens: de klik op "een school" |
| 3 | 13 | Een webshop zoekt de prijs bij een productcode, duizenden keren per seconde. Welke vorm? | B (dictionary met productcode als sleutel) | 3 | De drie vragen nog een keer op deze situatie |
| 4 | 14 | Opdracht 2c: een cijferlijst met naam, klas en cijfer. Welke vorm? | lijst van dictionaries | 3 | Opdracht 2c samen, dan pas zelfstandig |

Wat de foute antwoorden betekenen:

- Moment 1, B (voornaam): het probleem van slide 3 komt terug. Moment 1, C (klas): twee leerlingen in 4B overschrijven elkaar. Moment 1, D (cijfer): gelijke cijfers komen vaak voor.
- Moment 2, A: de leerling denkt aan de dictionary. Moment 2, B: de leerling neemt het gemiddelde; ik vraag naar de laatste kaart. Moment 2, D: telt dubbel.
- Moment 3, C: een vorm die kan, maar traag wordt bij veel producten. Vraag: "Hoeveel kaarten bekijkt de lus bij een miljoen producten?"
- Moment 3, A: elke vraag moet het bestand opnieuw lezen en in stukken knippen. Moment 3, D: twee lijsten die op elkaar moeten blijven passen, het probleem van D1.16.
- Moment 4, dictionary: de leerling ziet drie gegevens per ding niet; een dictionary heeft één waarde per sleutel.

**Begeleide inoefening (slide 14, 5 minuten), werkblad opdracht 2.** Drie situaties: a een afspeellijst waarvan de volgorde telt, b een telefoonboek waar je het nummer bij een naam zoekt, c een cijferlijst met naam, klas en cijfer.

- Ik doe a: "Vraag 1: één gegeven per ding, een titel. De volgorde telt: een lijst. Dubbele nummers mogen. Een dictionary kan dat niet, want twee dezelfde titels overschrijven elkaar."
- Wij doen b: de klas zegt de drie vragen mee. Dictionary, want opzoeken op een naam. Opmerking: een naam kan dubbel zijn; een telefoonboek met twee Sams heeft dus een andere sleutel nodig.
- Jij doet c alleen: één vorm op het wisbordje, tegelijk omhoog.

## Zelfstandig werken

**Slide 15, 9 minuten.** Begin pas als moment 4 goed ging. Ging het niet goed, doe dan eerst opdracht 2c klassikaal en kort het zelfstandig werken in.

De instructie telt mee in de negen minuten en staat ook op de slide:

- Wat: havo opdracht 3 en 4; vwo opdracht 3 en 5.
- Hoe: alleen, op papier. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: negen minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat niet af is, is huiswerk.
- Klaar: opdracht 6.

| Opdracht | Soort | Inhoud | Minuten | Havo | Vwo |
| --- | --- | --- | --- | --- | --- |
| 1 | vastzetting | Wat staat er in de dictionary? (twee keer dezelfde sleutel) | 2 | huiswerk | overslaan |
| 3 | vastzetting | Kaarten tellen: lus en dictionary | 4 (vwo: a en b, 2) | a tot en met c in de les, d huiswerk | a en b in de les, c en d huiswerk |
| 4 | verdieping | Vier situaties: vorm kiezen en uitleggen | 5 (alleen a tot en met c) | in de les, d huiswerk | huiswerk |
| 5 | verdieping | Een gegeven dat op veel plekken staat | 7 | extra | in de les |
| 6 | synthese | Ontwerp een eigen app | 10 | extra | extra |

Er is geen computer nodig. Havo: 3a tot en met 3c (4 min) plus 4a tot en met 4c (5 min) zijn 9 minuten. Vwo: 3a en 3b (2 min) plus 5a tot en met 5c (7 min) zijn 9 minuten. Wat niet af is: huiswerk.

Wie bij moment 4 fout had, werkt de eerste minuten met mij aan opdracht 4a (de makkelijkste opdracht) en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 3 vraag ik "Wat is je volgende stap?", bij opdracht 4 "Hoe controleer je dat?".

**Huiswerk:** havo ongeveer 10 minuten (opdracht 1, 3d en 4d), vwo ongeveer 15 minuten (opdracht 3c, 3d, 4 en 5d).

## Afsluiting (exit-ticket)

**Slide 16, 3 minuten, daarna slide 17.** Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Waarom kies je het leerlingnummer en niet de voornaam als sleutel? (doel 1, antwoord: het nummer is voor elke leerling anders, een voornaam kan dubbel zijn en overschrijft dan)
2. Een lijst heeft 5000 kaarten. Hoeveel bekijkt de lus voor de laatste? (doel 2, antwoord: 5000)
3. Kies een vorm voor een agenda met titel, datum en plaats, en geef één reden. (doel 3, antwoord: lijst van dictionaries, drie gegevens per afspraak en meer afspraken op één dag)

Na de les noteer ik per antwoord het percentage. Vraag 1: nummer genoemd met reden … %, fout … %. Vraag 2: 5000 … %, 2500 … %, anders … %. Vraag 3: lijst van dictionaries met reden … %, dictionary zonder naar dubbele datums te kijken … %, anders … %. Is bij een vraag minder dan 80% goed, dan begin ik de volgende les met één extra opgave bij dat doel.

Slide 17 is de vooruitblik: onder al deze vormen slaat een computer alles op als bits. Over dat onderwerp gaat een volgende les in domein C; ik beloof niets over de inhoud.

## Differentiatie havo/vwo

- **Havo:** opdracht 3 en 4. Het aantal kaarten tellen, een sleutel kiezen en een vorm kiezen met de drie vragen.
- **Vwo:** opdracht 3 (korter) en 5. In opdracht 5 komt herhaling: dezelfde mentor op vijftien kaarten betekent vijftien keer aanpassen. Een tweede dictionary van klas naar mentor lost dat op, maar kost een extra opzoeking. Dat is de afweging tussen elegantie (niet herhalen) en efficiëntie (minder opzoekingen), en de aanloop naar C5.
- **Sneller klaar (beide):** opdracht 6, een eigen app ontwerpen met een vorm en een reden per onderdeel.
- **Meer steun nodig:** opdracht 4a en 4b, met de drie vragen als kaartje erbij.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Vorm | vorm (vakterm: representatie) | De manier waarop gegevens zijn vastgelegd; ik zeg in de les steeds "vorm" | Een dictionary | De gegevens zelf |
| Sleutel | sleutel | Het gegeven waarmee je een laatje in een dictionary opzoekt; het is voor elk ding anders | Het leerlingnummer | De voornaam (kan dubbel zijn) |
| Kaart | kaart | Eén dictionary met alle gegevens van één ding | `{"naam": "Sam", "klas": "4B"}` | De hele lijst |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een dictionary geeft een foutmelding bij een dubbele sleutel | Antwoord D bij slide 3 | Eerst laten voorspellen op slide 3 | Slide 4: de waarde wordt overschreven, zonder melding | Hypothese |
| Een dictionary kan alles wat een lijst van dictionaries kan | Moment 4, antwoord dictionary, of opdracht 2a met een dictionary | Slide 12: de drie vragen, te beginnen met "meer gegevens per ding?" | De drie vragen: meer gegevens per ding? | Hypothese |
| De lus bekijkt gemiddeld de helft, dus de helft is het antwoord | Antwoord B bij moment 2 | Slide 10: ik zoek steeds de laatste leerling | Het ergste geval: de laatste kaart. We rekenen met wat je zeker weet | Hypothese |
| Opzoeken in een dictionary duurt even lang als in een lijst | Slide 5: de leerling voorspelt twee even grote getallen | Slide 5: eerst voorspellen, dan klikken | Slide 5: de tweede balk blijft op 1 | Hypothese |
| Een snellere vorm is altijd de beste | Opdracht 2a of 4a: de leerling kiest dictionary | Slide 12: het tegenvoorbeeld van de cijferlijst | Een dictionary mist gegevens en overschrijft dubbele sleutels | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- C3.2` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket. Een computer is niet nodig.
- Slide 5 gebruikt het onderdeel `StappenTellen` (dient doel 2): de bovenste balk is steeds even lang; de tweede is zijn deel daarvan. Slide 4 gebruikt de gedeelde `CodeSpoor` (dient doel 1); slide 10 de gedeelde `Voorspel` (dient doel 2).
- Meting voor de docent (niet voor de klas): op een gewone computer met Python 3.13 duurt een lus langs een miljoen kaarten ongeveer 50 milliseconden voor de laatste kaart, en een opzoeking in een dictionary met een miljoen sleutels een paar microseconden (het meten zelf is ruisgevoelig). Zelf proberen kan met `time.perf_counter()`; de les gebruikt `time` niet. nakijken: de uitkomst hangt van de computer af, daarom staat er "ongeveer".
- Alle namen en getallen zijn verzonnen. Er staat geen foutmelding in deze les; er is dus geen verschil tussen Python-versies. Python toont een dictionary met enkele aanhalingstekens.
