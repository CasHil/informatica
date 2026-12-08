# Lesplan O3.2: Practicum ontwerpen, testen, verbeteren

| | |
| --- | --- |
| **Code** | O3.2 |
| **Domein** | O Usability (keuzethema), subdomein O3 Ontwerp |
| **Eindtermen** | O3 (elementen van een interface ontwerpen: een ontwerp maken, uitproberen en verbeteren), O2 (een interface evalueren via gebruikersonderzoek: twee testers, waarnemen, verbeterpunten), O1 (ontwerpkeuzes verklaren met een model) |
| **Niveau** | havo en vwo, met eigen basiseisen (havo: vier schermen, drie keuzes, twee verbeterpunten; vwo: vijf schermen, vier keuzes, drie verbeterpunten) |
| **Duur** | 50 minuten; practicumles, de voorlaatste van het thema |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | O3.1 Schetsen en prototypes |
| **Volgende les** | O3.3 Eindopdracht: een interface met onderbouwing |
| **Voorkennis** | een papieren prototype met schermen en pijlen, de toestanden normaal, bezig, gelukt en mislukt, en computer spelen (O3.1); de matrix, de ernst, de score en de ramp, en het verbeterpunt in drie delen (O2.3); een taak geven zonder aanwijzing, hardop denken en zwijgen (O2.1); de modellenkaart van O3.1 (opvallen, groeperen, werkgeheugen, herkennen, aandacht, Fitts, Hick, kleur en contrast, zoals O1.1 tot en met O1.4 ze leren) |

Aanname: O1.1 tot en met O1.4, O2.1 tot en met O2.3 en O3.1 zijn gegeven. Uit O2.1 gebruik ik het scenario (een taak als doel, zonder woorden van het scherm), de vaste tekst voor de tester (het draaiboek) en de gedachte van het succescriterium: de verwachting van deze les is een succescriterium voor één ontwerpkeuze. Uit O2.2 gebruik ik de woorden waarneming, taak gelukt en meetregel (afspreken wanneer de taak gelukt is en wat een tik zonder scherm is); het SUS-formulier en de telbladen gebruik ik niet. De modellenkaart van O3.1 staat ook achterop het werkblad. De leerlingen werken in tweetallen en testen elkaar in groepen van vier; dat is dezelfde opzet als P.7 en P.10, met een tweetal in plaats van een groep van drie of vier. Een computer is niet nodig; wie een klikbaar prototype wil, gebruikt `klikbaar.html` of `prototype.py` uit deze map.

**Dit is een practicumles, en de tijdsverdeling wijkt af van het lesmodel.** Er komt één nieuw idee bij (een ontwerpkeuze heeft een verwachting die een test kan weerleggen); de rest is toepassen van O2.3 en O3.1 op een eigen ontwerp. De ophaalvraag en de instructie duren samen 12 minuten, het voordoen en de begeleide inoefening vallen samen in slide 5 en 6, en de tweetallen werken 34 minuten aan hun dossier (twee wisbordvragen en de overgangen inbegrepen). De controle van begrip zit in drie wisbordvragen (voor het practicum, voor het testen, voor het ordenen) en in het aftekenen.

**Hoe dit practicum bij de eindopdracht hoort.** Het dossier (het werkblad) is het bewijs voor de eindopdracht in O3.3. Het ontwerp, de test en de verbeterlijst zijn voor het tweetal samen; de onderbouwing in O3.3 schrijft elke leerling alleen. Het volledige beoordelingsmodel (acht onderdelen met niveaus en weging) staat in het lesplan en de antwoorden van O3.3. Of de leerlingen een AI-hulp mogen gebruiken, beslis ik vóór deze les (twee keuzes staan in de antwoorden van O3.3) en zeg ik bij slide 9.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. bij een eigen ontwerpkeuze het model uit thema O noemen en een verwachting **formuleren** die een test kan weerleggen (toepassen), met een getal bij een taak. Je laat het zien door bij elke keuze in blad 1 het model en een verwachting met een getal te zetten (controle 1, exit-ticket 1);
2. een prototype door twee testers **uitproberen** (toepassen): de taak zonder aanwijzing geven en opschrijven wat je ziet en hoort, zonder oordeel. Je laat het zien door twee notulistbladen met waarnemingen zonder oordeel in te leveren (controle 2, exit-ticket 2);
3. de uitslag **omzetten** in een verbeterlijst (toepassen): matrix, ernst, score en ramp, met verbeterpunten in drie delen, en één verbetering doorvoeren in versie 2. Je laat het zien door blad 3 in te vullen (controle 3, exit-ticket 3).

Waarom dit ertoe doet: een ontwerper die niet test, ontwerpt voor zichzelf; een ontwerper die niets verwacht, leert niets van de test. Dit practicum is het hele rondje van eindterm O3 (ontwerpen) met O2 (gebruikersonderzoek) erin, en O1 (de modellen) als reden voor de keuzes.

De doelen komen op slide 4, na de ontdekking. Dat is een bewuste keuze: de leerlingen zien eerst een verzonnen test, voorspellen wat misgaat, en merken dat niemand zijn verwachting vooraf had opgeschreven. De slide toont per doel het werkwoord en het criterium.

Vaste woorden in deze les: **verwachting** (een uitspraak met een getal bij een taak, die een test kan weerleggen), **ontwerpkeuze**, **model** (uit thema O), **dossier** (het werkblad), **mijlpaal**, **notulistblad**, **versie 1 en versie 2**. De woorden uit O2.3 en O3.1 (matrix, ernst, score, ramp, verbeterpunt, toestand) blijven gelijk.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over een tik zonder scherm, wisbordjes | Schrijft een letter, steekt op |
| 0:03 | Ontdekken: de verzonnen test | 3 | Laat A, B of C kiezen, daarna de uitslag per klik | Kiest met een modelwoord, ziet de uitslag |
| 0:06 | Leerdoelen | 4 | Benoemt de drie doelen en het waarom | Luistert |
| 0:07 | Uitleg, voordoen en controle 1 | 5, 6 | Een ontwerpkeuze met model en verwachting, hardop denkend | Schrijft een verwachting, steekt op |
| 0:10 | Planning en opdracht | 7, 8, 9 | Loopt de mijlpalen af, laat een opdracht kiezen, zegt wat telt | Kiest een opdracht |
| 0:12 | Practicum: ontwerp v1 (mijlpaal 1) | 10 | Loopt rond, vraagt naar model en verwachting | Maakt het prototype en de keuzetabel (blad 1) |
| 0:23 | Controle van begrip 2 | 11 | Wisbordvraag: welke taak geef je | Schrijft, steekt op |
| 0:24 | Practicum: testen (mijlpaal 2) | 12 | Loopt rond, zwijgt, tekent mijlpaal 1 af | Test, speelt computer, noteert (blad 2) |
| 0:34 | Controle van begrip 3 | 13 | Wisbordvraag: wat eerst | Schrijft, steekt op |
| 0:35 | Practicum: ordenen | 14 | Loopt rond, begint bij twijfelaars | Matrix, ernst, score (blad 3) |
| 0:39 | Practicum: verbeteren (mijlpaal 3 en 4) | 15 | Tekent af met een vraag per leerling | Verbeterpunten en versie 2 |
| 0:46 | Afsluiting | 16 | Exit-ticket, vooruitblik | Vult briefje in |

Samen: 3 + 3 + 1 + 3 + 2 + 11 + 1 + 10 + 1 + 4 + 7 + 4 = 50 minuten (voorkennis 3, ontdekken 3, doelen 1, uitleg met controle 1 3, planning en opdracht 2, ontwerp v1 11, controle 2 1, testen 10, controle 3 1, ordenen 4, verbeteren 7, afsluiting 4).

Het langste stuk uitleg achter elkaar is twee minuten (slide 5, daarna controle 1; de planning op slide 7 tot en met 9 duurt samen twee minuten met een korte keuze ertussen). De rest van de les werken de tweetallen.

Loopt de les uit: de testrondes kort ik niet in (liever één tester minder dan een test in de haast). Wat wel vervalt: slide 8 (de opdrachten staan op het werkblad), de uitleg op slide 14 (de tweetallen kennen het ordenen uit O2.3), het tekenen van versie 2 (dat wordt huiswerk) en de verbeterpunten die niet in de tijd passen (die gaan mee naar huis). Sla controle 2 en 3 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit O3.1: de tester tikt op iets waar geen scherm voor is. Wat doe je? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (niets laten gebeuren, opschrijven wat hij verwachtte).
- Wie A kiest, legt uit en bederft de test.
- Wie C kiest, helpt, en merkt nooit dat de knop niet te vinden is.
- Wie D kiest, verandert het prototype tijdens de test.
- Vervolgvraag, mondeling: "Wat is het verschil tussen een tik zonder scherm en een tester die vastloopt?" (zonder scherm: het prototype is onaf; vastlopen: het ontwerp is onduidelijk. Beide zijn waarnemingen.)
- Tweede vraag, mondeling, uit O2.1 (een eerdere unit): "Waarom laat je een tester hardop denken?" (zodat je hoort wat hij verwacht en waar hij twijfelt, voordat hij iets doet). Ik wacht minstens drie seconden en kies de leerling met een naamstokje. Wie dit niet weet, kent het doel van de test nog niet; ik herhaal dat bij de testronde.
- Brug: "Vandaag doen jullie het hele rondje: ontwerpen, testen en verbeteren."

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 | Wie vooraf geen verwachting opschrijft, kan achteraf altijd zeggen dat hij het wist (zelf ontdekt) | Nog geen naam |
| 1 | 5, 6 | Een ontwerpkeuze heeft drie delen: keuze, model, verwachting die een test kan weerleggen | Nieuwe modellen, het volledige dossier |
| 2 | 7 | De planning: vier mijlpalen en wie ze aftekent | Het beoordelingsmodel (O3.3) |

**Ontdekken (slide 3, 3 minuten).** Studieplek is een verzonnen app: je boekt een plek in de mediatheek. Het scherm heeft drie ontwerpkeuzes: A een kleine knop in de hoek, B een menu met negen gelijke links, C een lichtgrijze datum. Vóór de eerste klik schrijft de klas A, B of C op het wisbordje, met één modelwoord als reden (Fitts, Hick, contrast, kleur, geheugen). Ik tel de verdeling op het bord. Dan drie klikken: de uitslag van een verzonnen test met vier testers (A: 3 van 4 tikten er eerst naast, ernst 2. B: alle 4 slaagden, maar zochten lang, ernst 1. C: 3 van 4 boekten de verkeerde dag, ernst 3). Na elke klik: "Wie had dit verwacht?" Handen omhoog. De vierde klik zegt: de verwachting stond vooraf niet op papier, dus niemand kon zien wie gelijk had. Ik zeg dat de getallen verzonnen zijn.

De klas let tijdens de uitslag op wie een verwachting had en of daar een getal bij hoorde. Na klik 4 verklaart een leerling, door mij gekozen met een naamstokje, waarom niemand kon zien wie gelijk had.

**Verbinding:** op slide 5 zeg ik dat het model uit O1.3 (Fitts) de reden van de ontwerpkeuze is en dat de verwachting hoort bij de test die ze deden in O2 en O3.1: van model naar ontwerp naar test. Zo zien ze dat de eerdere units hier samenkomen.

Vragen die helpen zonder te verklappen: "Waar was je zeker van, en waarom?", "Wat zou je zien als je gelijk had?", "Hoe weet je achteraf dat je het voorspeld had?"

## Voordoen (hardop denken)

**Slide 5, 2 minuten.** Eén ontwerpkeuze bij Studieplek, een klik per deel.

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Mijn keuze bij Studieplek: de knop Boek wordt groot en komt onderaan." |
| 1 | "Het model: Fitts uit O1.3. Groot en dichtbij raak je sneller." |
| 2 | "Mijn verwachting: minstens twee van twee testers tikken Boek de eerste keer goed. Dat kan een test laten zien of niet. Als een tester ernaast tikt, klopt mijn verwachting niet en weet ik wat ik moet veranderen." |
| 3 | "Een verwachting als 'gebruikers vinden het fijn' kan nooit niet kloppen. Zo'n zin helpt niemand." |

**Wij doen** is controle 1 (slide 6): welke van vier verwachtingen kan een test weerleggen? Daarna schrijft iedereen op het wisbordje een verwachting bij "het menu heeft drie links in plaats van negen" (voorbeeld: "Beide testers vinden Boek zonder te zoeken") en laat hem zien. **Jij doet** is het ontwerpen van versie 1: elk tweetal schrijft de eigen verwachtingen.

## Begeleide inoefening en controle van begrip

Drie controlemomenten, plus de ophaalvraag. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje en ik ga pas verder als ongeveer 80% het goed heeft. Bij een mondelinge vraag wacht ik minstens drie seconden en kies ik de leerling met een naamstokje. "Zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaan de tweetallen aan het werk.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 6 | Welke verwachting kan een test weerleggen? | C (2 van 2 testers vinden Boek zonder hulp) | 1 | De drie meningen op het bord ombouwen tot een telbare verwachting |
| 2 | 11 | Welke taak geef je de tester? | B (Boek een plek voor morgen om tien uur) | 2 | De taak van twee tweetallen samen herschrijven |
| 3 | 13 | Twee testers ernst 3, of één tester ernst 1? | D (het eerste: score 6 tegen 1) | 3 | O2.3, slide 10 tot en met 13 nog een keer (score en ramp) |

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A (gebruikers vinden het fijn), B (overzichtelijk) of D (mooi): een mening of een gevoel; een test kan dat niet weerleggen. Ik vraag: "Welk getal kun je tellen?"
- Moment 2, antwoord A (tik op Boek) of D (zoek de knop in de hoek): een aanwijzing waar de knop zit; je test dan alleen of de tester tikt waar jij zegt. Antwoord C (test of de knop duidelijk is): dat is de testvraag, geen taak voor de tester.
- Moment 3, antwoord A (de tekst eerst, die is makkelijk): de leerling kiest wat makkelijk is; dat mag een tweede reden zijn, niet de eerste. Antwoord B (beide even belangrijk): rekent niet. Antwoord C (niets, twee testers is te weinig): gebruikt "te weinig" als reden om niets te doen; met twee testers beweer je niet dat het altijd gebeurt, je zegt wat je zag.

## Zelfstandig werken

**Het practicum, 34 minuten, in vier blokken.** Dit is het zelfstandig werken van een practicumles: de tweetallen werken aan hun eigen dossier. Het is pas verantwoord na controle 1; slaagt minder dan 80%, dan eerst de verwachtingen samen op het bord. Tweetallen die dan nog onder de balk zitten, maken met mij de eerste ontwerpkeuze van hun dossier voordat ze zelf verder gaan. Geen computer nodig.

**De instructie** telt mee in de elf minuten van het eerste blok en staat op slide 10:

- Wat: blad 1. Havo vier schermen en drie keuzes, vwo vijf schermen en vier keuzes.
- Hoe: in het tweetal. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: elf minuten voor het ontwerp, met de timer op de slide. Elk volgend blok heeft zijn eigen timer.
- Hulp: eerst de hulpkaart op het werkblad, dan het andere tweetal in je groep, dan ik.
- Het werk: ik teken de mijlpalen af. Wat niet af is, is huiswerk.
- Klaar: test je eigen taak alvast op jezelf en schrijf op wat je verandert.

| Blok | Soort | Tijd | Wat | Havo | Vwo |
| --- | --- | --- | --- | --- | --- |
| Ontwerp v1 | synthese | 11 min | Opdracht kiezen, taak, schermen, keuzetabel (blad 1) | 4 schermen, 3 keuzes | 5 schermen, 4 keuzes |
| Testen | vastzetting | 10 min | Twee rondes van 5 minuten (blad 2) | twee testers | twee testers, noteert ook de ernst per verwachting |
| Ordenen | vastzetting | 4 min | Matrix, ernst, score, ramp (blad 3) | ja | ja, met reden bij elke ernst |
| Verbeteren | synthese | 7 min | Verbeterpunten in drie delen en versie 2 (blad 3) | 2 verbeterpunten, 1 scherm opnieuw | 3 verbeterpunten, 1 scherm opnieuw |

Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij het ontwerp vraag ik "Wat is je volgende stap?" en "Welk model hoort hierbij?", bij het verbeteren "Hoe controleer je dat?" en "Hoe weet je dat je verbetering werkt?".

Elk blok is realistisch gebudgetteerd, dus de tweetallen zullen niet alles halen: dat is de bedoeling. Wat niet af is, is huiswerk: ongeveer 15 minuten voor havo (blad 1 tot en met 3 compleet, met de laatste kolom van de keuzetabel), ongeveer 20 minuten voor vwo (hetzelfde, plus bij elke keuze waarom de uitslag haar wel of niet bevestigt, en wat twee testers niet kunnen zeggen). Wie sneller is, gaat door met het volgende blok.

**Aftekenen.** Vier mijlpalen. Mijlpaal 1 teken ik af terwijl de eerste testronde loopt (taak, schermen, verwachtingen). Mijlpaal 2 tekenen de testers zelf op het notulistblad. Mijlpaal 3 teken ik af met één vraag aan beide leerlingen; ik haal niet iedereen voor het einde van de les, de rest doe ik tijdens het schrijven in O3.3 (daar staat het in het lesplan). Mijlpaal 4 (versie 2 in het dossier) teken ik begin O3.3 af. De vragen en de controlepunten staan in de antwoorden.

**Logistiek.** Groepen van vier, twee tweetallen die elkaar testen. Ronde 1: tweetal A is computer en notulist, tweetal B levert twee testers die een voor een de taak doen, elk ongeveer twee minuten; de tester die wacht, zit met de rug naar het prototype. Ronde 2: wisselen. Bij een oneven aantal tweetallen speel ik zelf tester of maak ik één groep van zes. Ik loop rond, ik zwijg ook, en grijp alleen in als iemand uitlegt of helpt.

## Afsluiting (exit-ticket)

**Slide 16, 4 minuten.** Briefje met naam, inleveren bij de deur. Gegeven: X heeft ernst 3 bij 2 van 2 testers, Y heeft ernst 4 bij 1 van 2.

1. Negen links wordt drie: welk model, welke verwachting? (doel 1; antwoord: Hick, "beide testers vinden Boek zonder te zoeken")
2. Een tester zegt: "Dit is raar." Wat noteer je? (doel 2; antwoord: wat hij deed en zei, zonder oordeel, en wat hij verwachtte)
3. Wat doe je met X en Y? (doel 3; antwoord: beide aanpakken, X eerst met score 6, Y mee omdat het een ramp is)
4. Wat snap je nog niet?

Na de les noteer ik per vraag het percentage. Vraag 1: goed … %, fout … %. Vraag 2: goed … %, fout … %. Vraag 3: goed … %, fout … %. Schrijft meer dan een kwart bij vraag 1 een mening in plaats van een telbare verwachting, dan begin ik O3.3 met slide 5 en 6 van deze les (3 minuten; in O3.3 vervalt dan slide 8, zie het lesplan van O3.3). Vooruitblik, laatste minuut: "Volgende les maak je het dossier af en schrijf je zelf op waarom jouw ontwerpkeuzes werken. Neem je dossier mee. Terwijl jullie schrijven, teken ik de mijlpalen af die ik nog niet heb gezien." (Staat in O3.3, slide 8 en 10.)

## Differentiatie havo/vwo

- **Havo:** vier schermen met een toestand mislukt, drie ontwerpkeuzes, twee verbeterpunten, één scherm opnieuw getekend.
- **Vwo:** vijf schermen (met bezig), vier ontwerpkeuzes, drie verbeterpunten, de ernst van elke verwachting als hij niet klopt, en in het huiswerk een toelichting bij elke keuze: wat de uitslag wel en niet zegt bij twee testers.
- **Sneller klaar (beide):** een tweede ronde test met een nieuwe tester uit een andere groep, of een klikbaar prototype (`klikbaar.html` of `prototype.py`) van versie 2.
- **Meer steun nodig:** de opdracht met een voorbeeldkeuze erbij (zie de antwoorden: het uitgewerkte voorbeeld Studieplek) en per keuze de zinsbegin "Als de tester ..., dan ...".

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Verwachting | verwachting | Een uitspraak met een getal bij een taak, die een test kan weerleggen | "2 van 2 testers vinden Boek zonder hulp" | "Gebruikers vinden het fijn" |
| Ontwerpkeuze | ontwerpkeuze | Wat je koos, met het model en de verwachting erbij | Boek is groot en staat onderaan, volgens Fitts | Een kleur die je mooi vindt |
| Mijlpaal | mijlpaal | Een punt waarop ik laat zien wat er al ligt | Mijlpaal 2: twee notulistbladen met handtekening | Het cijfer aan het eind |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een verwachting is een gevoel | "Gebruikers vinden het fijn" | Op blad 1 staat "een aantal bij een taak" bij de kolom Verwachting | Moment 1: een getal bij een taak | Hypothese |
| Een test bevestigt je ontwerp | Tweetal schrijft "klopt" bij elke verwachting | Blad 1 heeft een kolom "Klopt?" en de uitleg bij de ontdekking dat de verwachting vooraf op papier staat | Voorbeeld Studieplek: een verwachting die niet klopt is een goed resultaat | Hypothese |
| De tester helpt je als hij vastloopt | De notulist of computer zegt iets | De testers zitten met de rug naar het prototype en ik zwijg zelf ook | Slide 2: zwijgen en opschrijven | Hypothese |
| De taak mag een aanwijzing zijn | Antwoord A of D bij moment 2 | Blad 1 vraagt een taak "zonder te zeggen hoe" | De taak zegt wat de tester wil, niet hoe | Hypothese |
| Twee testers geven een percentage | "100 procent vond het" | Blad 3 zegt: schrijf "2 van 2", geen percentage | O2.3: schrijf "2 van 2", en wat je niet weet | Hypothese |
| Een groter aantal testers is altijd ernstiger | Score als wet | Op blad 3 gaat een probleem met ernst 4 altijd mee | Moment 3 en de ramp-regel | Hypothese |
| Versie 2 is mooier | Hetzelfde scherm met andere kleuren | Blad 3 vraagt bij elk scherm "Bij welk verbeterpunt" | Mijlpaal 4: een verandering bij een verbeterpunt | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- O3.2` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md) (het dossier), één per leerling, met de opdrachtenlijst, de planning, de modellenkaart en een uitleg van de twee klikbare sjablonen, en de [antwoorden](antwoorden.md) met het uitgewerkte voorbeeld Studieplek en de controlepunten per mijlpaal.
- Papier en stiften, kaartjes voor schermen (dient doel 1: het ontwerp van versie 1), wisbordjes, briefjes voor het exit-ticket, een klok of een Timer op de slide. Het notulistblad (blad 2) dient doel 2.
- Voor een klikbaar prototype (dient doel 2: tikken en seconden tellen; niet verplicht, met de app Leenbox uit O2.3 als voorbeeld): `klikbaar.html` (dubbelklik, opent in een browser; de leerling verandert alleen teksten en de namen achter `href="#..."`) en `prototype.py` (Python 3, geen bibliotheken; getest met Python 3; het telt tikken, tikken zonder scherm en seconden). Geen installatie nodig. Het HTML-bestand gebruikt `:has()` in CSS, dat alle gangbare browsers sinds eind 2023 ondersteunen (bron: MDN Web Docs, :has() (CSS), https://developer.mozilla.org/en-US/docs/Web/CSS/:has, geraadpleegd 2026-12-08); een oudere schoolbrowser toont het begin-scherm dan niet en de leerling moet `klikbaar.html#lijst` openen.
- Eigen onderdelen: `Proef.vue` (de verzonnen test van Studieplek met uitslag per klik), `Keuzeregel.vue` (een ontwerpkeuze in drie delen) en `Planning.vue` (de tijdlijn met de vier mijlpalen). Slide 3 en 5 hangen alleen aan het kliknummer; slide 7 staat stil.
- De apps zijn verzonnen; er staan geen echte merken of schermafbeeldingen in. De uitslag op slide 3 is verzonnen om het idee van een verwachting te laten zien, niet om Fitts, Hick of contrast te bewijzen.
- Bron voor testen met twee testers tegelijk (co-discovery) en het papieren prototype: O3.1 noemt Snyder (2003) en Kelley (1984), nakijken. In deze les testen de testers een voor een, dus er is geen co-discovery nodig.
