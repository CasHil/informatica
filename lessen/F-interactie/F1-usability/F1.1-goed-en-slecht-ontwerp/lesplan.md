# Lesplan F1.1: Goed en slecht ontwerp herkennen

| | |
| --- | --- |
| **Code** | F1.1 |
| **Domein** | F Interactie, subdomein F1 Usability |
| **Eindtermen** | F1 (gebruikersinterfaces evalueren met heuristieken en vuistregels van goed ontwerp toepassen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | E2.3 Wachtwoorden, hashes en andere technische maatregelen (de laatste les van domein E) |
| **Volgende les** | F1.2 Tien vuistregels voor een interface |
| **Voorkennis** | `int(input())` en de fout bij tekst die geen getal is (D1.3); een melding van een fout in drie delen: wat ik deed, wat ik verwachtte, wat er gebeurde (D1.24, herhaald in D2.6) |

Uit domein E is niets nodig: een school die F eerder geeft, kan deze les zonder aanpassing geven. De klacht in drie delen leunt op D1.24; zonder die les duurt slide 15 een minuut langer.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. bij een ontwerp dat niet werkt een klacht **beschrijven** in drie delen: wat ik deed, wat ik verwachtte, wat er gebeurde (toepassen). Je laat het zien door een klacht met alle drie de delen op te schrijven.
2. **uitleggen** waarom een fout die veel gebruikers maken meestal een fout van het ontwerp is (begrijpen). Je laat het zien door dat in twee zinnen op te schrijven.
3. een klacht **sorteren** onder een van drie vragen: "Wat kan ik hier doen?", "Wat gebeurt er nu?" en "Wat als ik iets fout doe?" (toepassen). Je laat het zien door elke klacht onder de juiste vraag te zetten.

De doelen komen pas op slide 8, na de drie voorbeelden: de klas heeft dan zelf gemerkt wat er misgaat en heeft er eigen woorden voor.

Vaste woorden: **ontwerp**, **gebruiker**, **uitnodiging** (wat de vorm je uitnodigt te doen; noem één keer het vakwoord affordance), **klacht** en **de drie vragen**. De tien vuistregels, het woord "heuristiek" en de ernst van een probleem komen nog niet aan bod.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 en 3 | Wisbordvraag over `int(input())`, overzicht van de unit | Schrijft een letter op |
| 0:03 | Ontdekken | 4 tot 7 | Formulier, pictogrammen en deur; vraagt wat ze gemeen hebben | Voorspelt, schrijft opdracht 1 |
| 0:14 | Leerdoelen | 8 | Noemt de drie doelen | Luistert |
| 0:15 | Uitleg: ontwerpfout | 9 en 10 | Uitnodiging, wisbordvraag | Schrijft een letter op |
| 0:19 | Uitleg: drie vragen | 11 | Drie vragen met een voorbeeld uit de les | Noemt een voorbeeld |
| 0:21 | Voordoen | 12 | Sorteert twee klachten hardop | Kijkt, zegt de kolom mee |
| 0:24 | Begeleide inoefening | 13 en 14 | Vier klachten en een nieuwe situatie | Schrijft 1, 2 of 3 op |
| 0:29 | Uitleg: klacht | 15 en 16 | Klacht in drie delen, wisbordvraag | Schrijft een letter op |
| 0:31 | Zelfstandig werken | 17 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:45 | Afsluiting | 18 en 19 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is slide 9: 3 minuten, met een vraag aan de klas erin.

> **Loopt de les uit?** Sla bij de pictogrammen de taak "maak een kopie" over en kort het zelfstandig werken in tot 10 minuten; opdracht 3 en 4 worden dan huiswerk. Sla slide 15 en 16 niet over: ze toetsen doel 1. Sla het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Wat doet `int(input())` als de gebruiker "dertien" typt? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (het programma stopt met een ValueError).
- A: denkt dat Python woorden voor getallen kent. C: beschrijft wat een goed programma zou doen. D: verwart `int` met een standaardwaarde.

Vraag daarna, nog zonder antwoord: "Wie heeft hier de fout gemaakt: de gebruiker of de maker van het programma?" Laat drie leerlingen kiezen; op slide 9 kom je erop terug. Tweede vraag, uit E2.1: "Welke drie eigenschappen kan een bedreiging aantasten?" (vertrouwelijkheid, integriteit en beschikbaarheid).

**Slide 3, een halve minuut.** Vandaag kijken we wat er misgaat, in F1.2 krijgt het een naam, in F1.3 beoordeel je zelf een interface.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 4 tot 7 | Een ontwerp kan je laten struikelen (zelf ontdekt) | Vakwoorden, regels |
| 1 | 9 | Maken veel mensen dezelfde fout, dan is het ontwerp fout; uitnodiging | Een definitie van affordance |
| 2 | 11 | Drie vragen om klachten onder te sorteren | De tien vuistregels (F1.2) |
| 3 | 15 | Een klacht zegt wat ik deed, verwachtte en kreeg | Hoe ernstig een klacht is (F1.3) |

**Slides 4 tot 7, 11 minuten.** Zeg in deze fase niets over de oorzaak. Na elk voorbeeld schrijft iedereen bij opdracht 1 wat er misging en wat hij of zij dacht.

1. Formulier (4 minuten). Een leerling vult het in. Na Verzenden gebeurt drie seconden niets, dan staat er "Fout 17" en is alles leeg. Laat daarna iemand op Wissen drukken: alles weg, zonder vraag.
2. Pictogrammen (3 minuten). Laat eerst voorspellen wat pictogram 2, 3 en 4 doen, en tik dan. Daarna de taak "maak een kopie": vier tikken.
3. Deur (3 minuten). Iedereen schrijft T (trekken) of D (duwen) op. De meesten kiezen T. Laat een leerling uitleggen waarom.
4. Samen (1 minuut). Elk tweetal zegt in één zin wat de drie gemeen hebben. Schrijf de woorden van drie tweetallen op het bord en verbeter niets.

Helpende vragen: "Wat dacht je dat er zou gebeuren?", "Waar zag je dat aan?" en "Wat zou je anders willen zien?"

**Slide 9, 3 minuten.** "De meesten van jullie trokken. Niet omdat jullie dom zijn, maar omdat het handvat zegt: trek." Haal de vraag van slide 2 terug: het programma zei niet wat het wilde, en dat was een keuze van de maker. Eén leerling die het fout doet, is toeval; bijna iedereen is het ontwerp. Sluit af met een wisbordvraag (moment 1): "Is een bordje met 'duwen' een uitnodiging van de vorm, ja of nee?" (nee: het bordje is uitleg, een duwplaat is wel een uitnodiging).

**Slide 11, 2 minuten.** Noem bij elke vraag een voorbeeld uit de les: de deur, Verzenden zonder reactie en Wissen zonder terug. "Dit is een ruwe indeling. In F1.2 krijgt elk probleem een scherpere naam." Vraag aan de klas op wisbordjes: "Je ziet een knop zonder tekst. Welke vraag stel je: 1, 2 of 3?" (1).

**Slide 15, 1 minuut.** De klacht in drie delen ken je uit D1.24, nu over een ontwerp: "Ik tikte op Verzenden. Ik verwachtte een bericht. Er gebeurde drie seconden niets." Een klacht beschrijft wat er gebeurde; "het is slecht" is een mening.

## Voordoen (hardop denken)

**Slide 12, 3 minuten.** Je sorteert twee klachten, met steeds dezelfde vraag: komt het probleem vóór of na mijn actie?

| Klik | Wat je zegt |
| --- | --- |
| 1 | "Het handvat zegt: trekken. Het moet duwen. Wat kon de bezoeker niet zien? Wat hij met de deur kon doen." |
| 2 | "Gaat het om wat er al staat, of om wat er daarna gebeurt? Wat ik zie voor ik iets doe: kolom 1." |
| 3 | "Na Verzenden gebeurt drie seconden niets. Het probleem begint ná mijn actie." |
| 4 | "Na mijn actie en ik zie niets: kolom 2. Na mijn actie en ik kan niet terug: kolom 3." |

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 9 | Is een bordje met "duwen" een uitnodiging van de vorm, ja of nee? | Nee (uitleg, geen vorm) | 2 | Zet de duwplaat (slide 6) naast het bordje |
| 2 | 10 | Iedereen trekt aan een duwdeur. Wat zegt dat? | C (verkeerd signaal) | 2 | Terug naar slide 6, "Betere deur" |
| 3 | 13 | Vier klachten sorteren | 3, 1, 2 (of 1 met uitleg), 3 | 3 | Twee klachten uit het formulier samen |
| 4 | 14 | Geen bevestiging na betalen: welke vraag? | B (Wat gebeurt er nu?) | 3 | Een liftknop die niet oplicht |
| 5 | 16 | Welke klacht kan een ontwerper gebruiken? | D (drie delen) | 1 | Maak samen van klacht C drie delen |

Wat een fout antwoord betekent:

- Moment 1, ja: verwart een geschreven aanwijzing met de vorm zelf. Vraag: "Zou je zonder het bordje weten wat je moet doen?"
- Moment 2, A: legt de schuld bij de gebruiker. Vraag: "Hoe vaak moet het gebeuren voor het geen toeval meer is?" B: ziet niet dat het patroon het bewijs is. D: vindt dat de gebruiker zich moet aanpassen.
- Moment 3, klacht 3 met 2: ziet dat er iets gebeurt, maar de vraag is of je terug kunt. Klacht 4 met 3: denkt aan de prullenbak (klacht 5).
- Moment 3, klacht 5: een grensgeval; bespreek het 30 seconden. Kolom 1 is goed als de leerling uitlegt dat het pictogram niet zegt wat het doet.
- Moment 4, A: noemt het een fout, maar er ging niets mis; er werd alleen niets getoond. C: kijkt naar wat er vóór de actie stond.
- Moment 5, A, B of C: een smaak of mening. Vraag: "Wat zou de ontwerper dan veranderen?"

**Slide 13, 4 minuten: samen oefenen.** Sorteer de vier klachten één voor één met wisbordjes. Twijfelt de klas, geef dan geen kolom maar vraag: "Komt het probleem vóór of na jouw actie?"

## Zelfstandig werken

**Slide 17, 14 minuten.** Begin pas als moment 3, 4 en 5 goed gingen. Zo niet, doe dan opdracht 2 eerst klassikaal en kort de tijd in. Er is geen computer nodig.

De slide zegt het al: havo maakt opdracht 2 en 3, vwo opdracht 2 en 4. De eerste twee minuten werkt iedereen alleen.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 1 | De drie voorbeelden in eigen woorden | samen (slide 4 tot 6) | samen (slide 4 tot 6) |
| 2 | Zes klachten sorteren | in de les | in de les |
| 3 | Drie ontwerpen verbeteren | in de les | huiswerk |
| 4 | Waarom een goed ontwerp werkt (vwo) | extra | in de les |
| 5 | Zelf een slecht ontwerp zoeken | huiswerk | huiswerk |

Huiswerk havo: ongeveer 10 minuten. Huiswerk vwo: ongeveer 18 minuten. Wie bij moment 3, 4 of 5 fout had, maakt eerst met jou opdracht 2. Vraag tijdens het rondlopen "Wat is je volgende stap?" (opdracht 2) of "Hoe controleer je dat?" (opdracht 3 en 4).

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Drie vragen op een briefje met naam, inleveren bij de deur:

1. Wat gaat er mis bij zo'n deur? Zeg het in drie delen. (doel 1)
2. Ligt het aan de gebruiker of aan het ontwerp? Leg uit. (doel 2)
3. Een app toont na Opslaan niets. Welke vraag is dat? (doel 3; goed: "Wat gebeurt er nu?")

Na de les: vraag 1 alle drie de delen … %. Vraag 2 "het ontwerp" … %, "de gebruiker" … %. Vraag 3 goed … %. Schrijft meer dan een kwart "de gebruiker", begin F1.2 dan nog een keer met de deur.

**Slide 19.** Vooruitblik: drie vragen is een ruwe indeling. Een onderzoeker bekeek veel echte problemen en haalde er tien regels uit; die komen in F1.2.

## Differentiatie havo/vwo

- **Havo:** klachten sorteren en drie ontwerpen verbeteren in één zin (opdracht 2 en 3).
- **Vwo:** onderzoekt in opdracht 4 waarom een goed ontwerp bijna niet opvalt en waarom slechte ontwerpen blijven bestaan. Dat is de aanloop naar beoordelen in F1.3.
- **Sneller klaar:** opdracht 5 alvast beginnen.
- **Meer steun nodig:** opdracht 2 met de vraag "vóór of na mijn actie?" erbij, en de opmerking dat een grensgeval twee goede antwoorden mag hebben.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Wat een vorm je laat doen | uitnodiging | Wat de vorm je uitnodigt te doen | Een staaf als handvat: trekken | Het bordje "duwen" (uitleg, geen vorm) |
| Een beschreven probleem | klacht | Wat ik deed, verwachtte en kreeg | "Ik tikte op Verzenden, kreeg Fout 17" | "Ik vind dit scherm lelijk" |
| De indeling | de drie vragen | Wat kan ik? Wat gebeurt er? Wat als het fout gaat? | Na Verzenden gebeurt niets: vraag 2 | De tien vuistregels (F1.2) |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| "Dat ligt aan mij, ik ben er niet handig in" | Zegt "ik snap het niet" in plaats van wat er gebeurde | Laat eerst de deur kiezen (slide 6) | Slide 9: als bijna iedereen trekt, ligt het aan de deur | Norman (zie Materiaal) |
| Slecht ontwerp is lelijk ontwerp | Klachten als "het is lelijk" | Laat klachten in drie delen schrijven (slide 15) | Een mooi scherm kan verwarrend zijn, een lelijk scherm duidelijk | hypothese |
| Een goede gebruiker leest de handleiding | Moment 2, D | Vraag bij de deur wie een handleiding las | "Wie las de handleiding van een deur?" | hypothese |
| Elke klacht hoort bij precies één vraag | Raakt gefrustreerd bij klacht 5 | Zeg vooraf dat het een ruwe indeling is (slide 11) | Een grensgeval mag twee antwoorden hebben | hypothese |
| Een ontwerp is af als het werkt | Zegt "het werkt toch?" | Vraag bij de deur of opengaan genoeg is | De deur ging open, maar niet zoals je verwachtte | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Wisbordjes en stiften, briefjes voor het exit-ticket. Leerlingen hebben geen computer nodig.
- Slide 4, 5 en 6 zijn interactief. Bedien ze in het venster dat de klas ziet, niet in de presentatorweergave. Laat de knop "Docent: de verborgen regel" bij het formulier alleen zien als de klas er niet uitkomt.
- De drie voorbeelden gebruiken geen echte merken of schermafbeeldingen van echte producten.
- De drie vragen zijn een eenvoudige indeling voor deze les, afgeleid van Norman (zien wat kan, terugkoppeling krijgen, fouten herstellen); het is geen vaste indeling uit de vakliteratuur.
- Bron voor de deur en de uitnodiging: Don Norman, The Design of Everyday Things, herziene uitgave (Basic Books, 2013; oorspronkelijk 1988), https://jnd.org/books/the-design-of-everyday-things-revised-and-expanded-edition/, geraadpleegd 8 december 2026.
