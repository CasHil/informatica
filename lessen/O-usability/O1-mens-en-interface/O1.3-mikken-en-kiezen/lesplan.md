# Lesplan O1.3: Mikken en kiezen: de wetten van Fitts en Hick

| | |
| --- | --- |
| **Code** | O1.3 |
| **Domein** | O Usability, subdomein O1 Gebruikersinterfaces |
| **Eindtermen** | O1 (de werking van gebruikersinterfaces beschrijven en verklaren met cognitieve en biologische modellen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | O1.2 Geheugen en aandacht |
| **Volgende les** | O1.4 Ontwerpen voor iedereen |
| **Voorkennis** | model, biologisch en cognitief model (O1.1); werkgeheugen en brokken (O1.2); "elke verdubbeling is één halvering erbij" bij binair zoeken (B1.3; vwo kent daar ook log2); regel 5 van de vuistregels, foutpreventie (F1.2) |

Aanname: O1.1 en O1.2 zijn gegeven; de woorden "model", "biologisch model" en "cognitief model" komen uit O1.1, brokken uit O1.2. Voor log2 leunt de les op B1.3 (binair zoeken); de leerlingen hoeven geen logaritme te kunnen rekenen buiten de rekenmachine, en havo rekent de vergelijking met D : W (een verhouding), niet met de logaritme. Er is geen computer nodig. Wat O1.4 behandelt, staat in curriculum.md; deze les belooft daar niets over behalve de vooruitblik op de laatste slide.

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. met de wet van Fitts **voorspellen** welk van twee doelen sneller te raken is (havo: met de verhouding afstand : breedte; vwo: met ID = log2(D/W + 1)) (toepassen). Je laat het zien door van twee doelen D : W (vwo: ID) uit te rekenen en het snelste aan te wijzen;
2. een ontwerp **verbeteren** door afstand en grootte van een doel aan te passen, en daarbij een rand of hoek van het scherm te benutten (toepassen). Je laat het zien door op te schrijven wat je aanpast en waarom een doel aan de rand makkelijk te raken is;
3. met de wet van Hick **voorspellen** hoe de keuzetijd verandert als het aantal opties verdubbelt (toepassen). Je laat het zien door voor 8 naar 16 opties te zeggen dat er een vast stukje bij komt.

Waarom dit ertoe doet: een knop die net te klein of te ver is, kost elke gebruiker elke keer tijd; een menu met te veel opties kost elke keer bedenktijd. Dat telt op over duizenden gebruikers. Eindterm O1 vraagt dit te verklaren met modellen van de gebruiker. Fitts is een model van bewegen (hand en oog, biologisch), Hick een model van kiezen (cognitief).

De doelen komen op slide 6, na de tikproef. Dat is een bewuste keuze: de klas heeft zelf gemeten dat ver en klein tijd kost, voordat de doelen het verklappen. De slide toont per doel het werkwoord en het criterium.

Vaste woorden in deze les: **afstand D** en **breedte W** (in mm, van de beginplek tot het midden van het doel, en de breedte van het doel in de richting van de beweging), **verhouding D : W**, **moeilijkheid** (vwo: **ID**, in bits), **wet van Fitts**, **rand** (een doel dat tegen de rand van het scherm zit), **keuzetijd** en **wet van Hick**. Niet in deze les: varianten van de formule, het meten van a en b, touchschermen, en keuzes uit lange onbekende lijsten.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Ophaalvraag over brokken (controle 1) | Schrijft een letter, steekt op |
| 0:03 | Ontdekken | 3, 4 | Laat de borden zien, laat de volgorde voorspellen, leidt de tikproef, vult de klasgegevens in | Voorspelt op papier, tikt en telt in tweetallen |
| 0:12 | Naam en doelen | 5, 6 | Geeft de naam en benoemt de drie doelen | Luistert |
| 0:13 | Uitleg stap 1: Fitts | 7, 8 | Bedient de schuifjes, wisbordvraag (controle 2) | Voorspelt, schrijft, steekt op |
| 0:18 | Uitleg stap 2: randen | 9, 10 | Zet het doel aan de rand, wisbordvraag (controle 3) | Voorspelt, schrijft, steekt op |
| 0:21 | Uitleg stap 3: Hick | 11, 12, 13 | Voorspelvraag, balken met kliks, geeft de naam, wisbordvraag (controle 4) | Tekent een voorspelling, schrijft, steekt op |
| 0:26 | Voordoen | 14 | Denkt hardop bij twee ontwerpen van een knop, vijf klikken | Kijkt, rekent mee |
| 0:31 | Begeleide inoefening | 15 | Twee knoppen vergelijken (controle 5) | Schrijft 1 of 2 en een reden, steekt op |
| 0:35 | Zelfstandig werken | 16 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:46 | Afsluiting | 17, 18 | Exit-ticket, slot | Vult briefje in |

Samen: 3 + 9 + 1 + 5 + 3 + 5 + 5 + 4 + 11 + 4 = 50 minuten.

Loopt de les uit: laat stap 2 (slides 9 en 10) vallen en gebruik de rand alleen in het exit-ticket (vraag 2), en kort het zelfstandig werken in tot opdracht 2 en 3 (havo) of 2 en 4 (vwo). De tikproef zelf mag niet vervallen; dat is de ontdekking. Het exit-ticket vervalt nooit.

Het langste stuk uitleg achter elkaar is het voordoen op slide 14: 5 minuten, met een vraag aan de klas voor klik 1. Stap 1 duurt ook 5 minuten, maar de klas voorspelt en speelt daar met de schuifjes.

## Voorkennis activeren

**Slide 2, 3 minuten (controle 1).** Eén ophaalvraag uit O1.2: een code van zes cijfers die je in twee groepen van drie onthoudt, hoeveel brokken? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: C (2).
- Wie A kiest (6), telt cijfers. Wie B (3) kiest, telt de groepen verkeerd. Wie D (1) kiest, ziet de zes cijfers als één getal; dat klopt alleen als de code bekend is.
- Als minder dan 80% C heeft: één voorbeeld uit O1.2 erbij (USB, TV, DVD, GPS), daarna door.

Tweede vraag, mondeling, uit B1.3 (eerdere unit): "Bij binair zoeken wordt de lijst twee keer zo lang. Hoeveel vergelijkingen komen erbij?" Goed: één. Ik kies de leerling met een naamstokje, wacht minstens drie seconden en laat een tweede leerling het in eigen woorden herhalen. Dat idee komt terug bij Hick (slide 11).

Brug: "Vorige week ging het over wat je moet onthouden. Vandaag over wat je moet raken en wat je moet kiezen."

## Uitleg in kleine stappen

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4 | Ver en klein kost tijd (zelf gemeten) | Nog geen naam, geen formule |
| 1 | 7, 8 | Moeilijkheid hangt af van afstand : breedte (havo); ID = log2(D/W + 1) (vwo) | Geen meten van a en b |
| 2 | 9, 10 | Een rand is een groot doel, want de cursor stopt | Geen touchschermen |
| 3 | 11, 12, 13 | Keuzetijd groeit met het aantal opties; elke verdubbeling kost evenveel | Geen lange onbekende lijsten |

**Verbinding:** op slide 11 koppel ik de balken van Hick aan binair zoeken uit B1.3: elke verdubbeling kost één vergelijking, hier één stukje keuzetijd erbij (van de ene unit naar de andere). Op slide 5 koppel ik wat de klas zelf mat aan de naam van de wet.

**Ontdekken (slides 3 en 4, 9 minuten).** Vier borden met twee vlakken: breed (30 mm) of smal (5 mm), dichtbij (60 mm tussen de middens) of ver (180 mm). Het blad `tikbladen.svg` heeft ze op A4 liggend (print op 100%). Zonder printer tekenen tweetallen de borden zelf met een liniaal; reken dan een minuut extra.

1. Voorspellen (op papier, niemand zegt het): zet de borden van snelst naar traagst.
2. Meten: tien seconden om en om tikken, een stip per tik; de buur telt de stippen die in een vlak zitten. In een tweetal tikt A bord 1 en 4 en B bord 2 en 3 (zo hoeft niemand alle vier), en ze delen de scores. Ik zeg "start" en "stop". Reken 4 minuten.
3. Klasgegevens (slide 4): ik vul de gemiddelden in; de balken laten het verschil zien. Is er geen tijd: de knop Voorbeeld (verzonnen waarden).

De klas let op welke borden de meeste stippen geven; op slide 4 verklaart een leerling (naamstokje) waarom het ene bord trager is. Vragen die helpen: "Klopt je voorspelling?" "Wat kost meer: smaller of verder?" Ik noem pas op slide 5 een wet.

**Stap 1, slides 7 en 8 (controle 2).** De klas voorspelt wat er met de tijd gebeurt als ik D of W verander, en let op het getal D : W. Een leerling verklaart het verschil. De schuifjes: afstand en breedte. D : W bepaalt de moeilijkheid. De tikborden hebben D : W = 2, 12, 6 en 36; de volgorde van de klas moet er ongeveer mee kloppen. Vwo: ID = log2(D/W + 1): 1,58; 3,70; 2,81 en 5,21 bits. De voorbeeldtijd MT = 0,1 + 0,12 maal ID is een illustratie met voorbeeldwaarden (nakijken).

**Stap 2, slides 9 en 10 (controle 3).** Zet W = 10 mm en D = 120 mm: moeilijk. (Met de rand aan rekent de schuif met een doel van 200 mm breed: een illustratie van "heel breed", geen meting.) Zet "Doel aan de rand" aan: de cursor stopt aan de rand, je kunt niet te ver schieten; het doel is in de bewegingsrichting heel breed. Een knop met een strookje ruimte tussen de knop en de rand wint niets.

**Stap 3, slides 11 tot en met 13 (controle 4).** Eerst voorspellen: "Bij twee opties is de balk 0,35 seconde. Hoe hoog wordt hij bij vier?" De klas let op de hoogte van elke nieuwe balk ten opzichte van de vorige; een leerling verklaart waarom 2 naar 4 en 32 naar 64 evenveel verschillen. Dan de balken: elke verdubbeling kost 0,15 s erbij. Dat is T = a + b maal log2(n), met a = 0,2 s en b = 0,15 s: voorbeeldwaarden, geen meting (nakijken). Koppeling met B1.3: log2(n) is het aantal ja-nee-vragen om uit n opties te kiezen. De wet geldt voor opties die je kent en die even waarschijnlijk zijn; een lange onbekende lijst moet je afzoeken.

## Voordoen (hardop denken)

**Slide 14, 5 minuten.** Twee ontwerpen van de knop "Opslaan" (verzonnen). A: D = 60 mm, W = 40 mm. B: D = 150 mm, W = 15 mm. Eén klik per denkstap.

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "De muis staat links. Welke knop raakt hij sneller? Handen op." |
| 1 | "Ik zie twee doelen. Ik schrijf de afstand D en de breedte W op: A is 60 en 40, B is 150 en 15." |
| 2 | "D gedeeld door W. A is 1,5. B is 10. B is veel moeilijker." |
| 3 | "Voor de moeilijkheid tel ik er 1 bij op en neem de log2. A is log2(2,5), dat is 1,32. B is log2(11), dat is 3,46." |
| 4 | "De voorbeeldtijd is 0,1 plus 0,12 maal de moeilijkheid. A is 0,26 seconde, B is 0,52." |
| 5 | "B kost twee keer zoveel tijd. Bij elke klik, voor elke gebruiker." |

Havo stopt bij klik 2: een groter D : W is een langere tijd. Vwo rekent mee. Ik zeg erbij: Fitts zegt hoe lang iets kost, niet wat goed is. Bij "Verwijderen" wil je soms juist traag (regel 5, foutpreventie).

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft. Na een mondelinge vraag wacht ik minstens drie seconden en geef ik de beurt willekeurig (naamstokjes); "zijn er vragen?" is geen controlemoment. Zit de klas onder de 80%, dan volgen de actie uit de laatste kolom en een extra opgave van hetzelfde soort. Pas daarna gaat de klas zelfstandig werken.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | Zes cijfers in twee groepen: hoeveel brokken? | C (2) | voorkennis O1.2 | Voorbeeld USB, TV, DVD, GPS |
| 2 | 8 | X (20 mm ver, 10 mm breed) of Y (200 mm ver, 40 mm breed)? | A (X is sneller) | 1 | Schuifjes op deze waarden zetten; nog een paar op het bord |
| 3 | 10 | Waarom is een knop in de hoek makkelijk te raken? | B (de cursor stopt aan de rand) | 2 | Terug naar de schuif met "Doel aan de rand" |
| 4 | 13 | Twee keer zoveel opties: wat gebeurt er met de keuzetijd? | D (er komt een vast stukje bij) | 3 | Terug naar de balken: 2 naar 4 en 32 naar 64 verschillen evenveel |
| 5 | 15 | Welke "Opslaan" is sneller, 1 of 2, en waarom? (wisbordje, show) | 2, met D : W (1,3 tegenover 12,5) | 1 en 2 | Nog een paar op het bord |

**Begeleide inoefening (slide 15, 4 minuten).** Ik doe (slide 14), wij doen (slide 15: op het wisbordje "1" of "2" en één zin met D : W), jij doet (werkblad). Ontwerp 1: 12 mm breed, 150 mm van de muis. Ontwerp 2: 30 mm breed, 40 mm van de muis. Antwoord: 2. Vwo: ID = 1,22 tegenover 3,75. Daarna: "Hoe verbeter je ontwerp 1?" Een leerling noemt breder, dichterbij of beide.

Wat de foute antwoorden betekenen:

- Moment 2, antwoord B: de leerling kijkt alleen naar breedte; een grote knop is niet sneller als hij ver weg staat.
- Moment 2, antwoord C of D: de leerling ziet geen verband tussen D : W en tijd. Terug naar de schuifjes.
- Moment 3, antwoord A: de leerling denkt dat de knop groter is. Hij is even groot; het doel is niet te overschieten.
- Moment 3, antwoord C of D: de leerling mist het idee van de rand.
- Moment 4, antwoord A: de leerling denkt lineair (twee keer zoveel opties, twee keer zoveel tijd). Terug naar de balken.
- Moment 4, antwoord B: de leerling ziet het kleine verschil niet.
- Moment 5, antwoord 1: de leerling kijkt naar de volgorde of de naam, niet naar D : W.

## Zelfstandig werken

**Slide 16, 11 minuten.** Begin pas als moment 2 tot en met 5 goed gingen. Gingen ze niet goed, doe dan eerst opdracht 2a klassikaal en kort het zelfstandig werken in.

De instructie telt mee in de elf minuten en staat ook op de slide:

- Wat: havo opdracht 2, 3, 4a en 4b; vwo opdracht 2, 4 en 5.
- Hoe: alleen. De eerste twee minuten werkt iedereen zonder hulp en loop ik alleen rond.
- Hoe lang: elf minuten, met de timer op de slide.
- Hulp: eerst de hulpkaart op het werkblad, dan je buur, dan ik.
- Het werk: ik kijk tijdens het rondlopen mee. Wat in de tabel huiswerk heet, doe je thuis.
- Klaar: opdracht 6.

| Opdracht | Soort | Inhoud | Havo | Vwo | Minuten |
| --- | --- | --- | --- | --- | --- |
| 1 | demo | De tikproef noteren | tijdens de ontdekking | tijdens de ontdekking | 0 |
| 2 | vastzetting | Vijf knoppen: D : W (havo) of ID (vwo) | in de les | in de les, met ID | 3 havo, 4 vwo |
| 3 | verdieping | Een bestelformulier verbeteren | 3a en 3b in de les, 3c en 3d huiswerk | huiswerk | 5 |
| 4 | vastzetting | Hick: keuzetijd uitrekenen en een menu kiezen | 4a en 4b in de les, 4c huiswerk | 4a en 4b in de les, 4c en 4d huiswerk | 3 |
| 5 | verdieping | Het model testen met tikgegevens | extra | 5a en 5b in de les, 5c en 5d huiswerk | 4 |
| 6 | synthese | Je eigen app: een knop meten en verbeteren | extra | extra | 10 |

Havo in de les: 3 + 5 + 3 = 11 minuten. Vwo in de les: 4 + 3 + 4 = 11 minuten. Nodig: rekenmachine (log2 via ln of de log-toets), liniaal. Geen computer.

Huiswerk (ongeveer): havo 15 minuten (3c, 3d en 4c); vwo 15 minuten (opdracht 3, 4c, 4d, 5c en 5d).

Wie bij moment 2 tot en met 5 fout had, werkt de eerste minuten met mij aan opdracht 2a en gaat daarna zelfstandig verder. Tijdens het rondlopen geef ik opmerkingen over de aanpak, geen cijfer: bij opdracht 2 en 4 vraag ik "Wat is je volgende stap?", bij 3 en 5 "Hoe controleer je dat?".

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Vier vragen op een briefje, naam erop, inleveren bij de deur:

1. Wat zegt de wet van Fitts? (doel 1; antwoord: hoe verder en kleiner een doel, hoe langer het duurt om het te raken)
2. Een knop vlak bij de rand: waarom is hij makkelijk te raken? (doel 2; antwoord: de cursor stopt aan de rand, je kunt niet te ver schieten)
3. Een menu gaat van 8 naar 16 opties: wat verandert er met de keuzetijd? (doel 3; antwoord: er komt een vast stukje bij, het wordt niet het dubbele)
4. Wat snap je nog niet helemaal?

Na de les noteer ik per antwoord het percentage. Vraag 1: goed … %, fout … % (alleen "groot is snel"). Vraag 2: goed … %, fout … % ("de knop is groter"). Vraag 3: goed … %, fout … % (het dubbele). Is minder dan 80% goed bij vraag 3, dan begin ik de volgende les met één extra voorbeeld van Hick op het bord.

Slide 18 is de afsluiting: drie modellen van de gebruiker (oog, geheugen en aandacht, hand en keuze). O1.4 gaat over de gebruiker die niet de gemiddelde is.

## Differentiatie havo/vwo

- **Havo:** vergelijken met D : W, de formule hoeft niet. Hick met log2 van machten van twee (het werkblad legt log2 in één zin uit: hoe vaak halveren tot 1). Opdracht 3 met een bestelformulier.
- **Vwo:** ID = log2(D/W + 1) uitrekenen, het model testen met tikgegevens (opdracht 5: a en b schatten) en bij Hick de grenzen noemen (wanneer groeperen wel helpt).
- **Sneller klaar (beide):** opdracht 6, je eigen app.
- **Meer steun nodig:** opdracht 2 met vooringevulde D : W voor rij a en b; de schuifjes op de slide als hulp.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Wet van Fitts | wet van Fitts | Hoe verder en kleiner een doel, hoe langer het duurt om het te raken (D : W) | Knop 15 mm breed op 150 mm afstand | Hoe lang het duurt om een lijst te lezen |
| Rand | rand | Een doel dat tegen de rand van het scherm zit, waar de cursor stopt | De menubalk bovenaan | Een knop met een strookje ruimte tegen de rand |
| Wet van Hick | wet van Hick | Bij elke verdubbeling van het aantal opties komt er een vast stukje keuzetijd bij | Van 8 naar 16 opties: 0,15 s erbij | Twee keer zoveel opties, twee keer zoveel tijd |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een grote knop is altijd snel | Moment 2, antwoord B | Eerst de tikproef laten voorspellen (slide 3) | D : W: breedte én afstand tellen | Hypothese; het model dat dit corrigeert is Fitts, 1954 |
| Een knop in de hoek is groter | Moment 3, antwoord A | Op slide 9 zeggen dat de knop even groot blijft | De knop is even groot; het doel is niet te overschieten | Hypothese |
| Dubbel zoveel opties is dubbel zoveel tijd | Moment 4, antwoord A | Op slide 11 eerst laten voorspellen | Balken: 2 naar 4 en 32 naar 64 verschillen evenveel | Hypothese; het model dat dit corrigeert is Hick, 1952 |
| Een kort menu is altijd sneller dan groepen | Opdracht 4c | De voorwaarde noemen: bekende opties (slide 11) | Hick geldt voor bekende opties; een onbekende lange lijst moet je afzoeken | Hypothese |
| Fitts zegt wat goed ontwerp is | "Dan maak je alles groot" | Op slide 14 zeggen dat Fitts hoe lang het kost zegt | Soms wil je juist traag: Verwijderen (regel 5, foutpreventie) | Hypothese |

## Materiaal

- Deck: `slides.md` in deze map (`npm run les -- O1.3` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- [Tikbladen](tikbladen.svg): vier borden op A4 liggend, printen op 100% (geen "passend maken"), één per tweetal. Zonder printer: tekenen met een liniaal (afmetingen op het werkblad). Dit blad is nodig voor de ontdekking en dient doel 1.
- Wisbordjes en stiften (controlemomenten bij alle doelen), pennen en een klok of stopwatch (de tikproef, doel 1), briefjes voor het exit-ticket, rekenmachines.
- Slide 4, 7 en 9 zijn interactief en hangen niet aan het kliknummer; bedien ze in het venster dat de klas ziet, niet in de presentatorweergave.
- Bronnen (geraadpleegd 2026-12-08):
  - Fitts, "The information capacity of the human motor system in controlling the amplitude of movement", Journal of Experimental Psychology, 1954. De vorm ID = log2(D/W + 1) is de variant van MacKenzie: hij stelde haar al voor in 1989 en maakte haar in 1992 bekend in HCI (bron: MacKenzie (1989), A note on the information-theoretic basis for Fitts' law, Journal of Motor Behavior 21(3), 323–330, https://doi.org/10.1080/00222895.1989.10735486; MacKenzie (1992), Human–Computer Interaction 7(1), 91–139, geraadpleegd 2026-12-08).
  - Hick, "On the rate of gain of information", Quarterly Journal of Experimental Psychology, 1952; Hyman, "Stimulus information as a determinant of reaction time", Journal of Experimental Psychology, 1953.
  - Voorbeeldwaarden a = 0,1 s en b = 0,12 s per bit (Fitts) en a = 0,2 s en b = 0,15 s (Hick) zijn bedacht ter illustratie, geen metingen.
- Onderdelen in `components/`: `Bladen.vue` (de vier borden op schaal), `Tikdata.vue` (klasgegevens met balken), `Fitts.vue` (schuifjes en rand), `Hick.vue` (balken per klik), `Beslis.vue` (twee ontwerpen, per klik).
