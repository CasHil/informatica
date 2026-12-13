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

Er is geen computer nodig. Havo vergelijkt met de verhouding D : W, vwo rekent ook met de logaritme.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. met de wet van Fitts **voorspellen** welk van twee doelen sneller te raken is (toepassen). Havo rekent met D : W, vwo ook met ID = log2(D/W + 1). Je laat het zien door van twee doelen D : W uit te rekenen en het snelste aan te wijzen.
2. een ontwerp **verbeteren** door afstand en grootte van een doel aan te passen en de rand van het scherm te gebruiken (toepassen). Je laat het zien door op te schrijven wat je verandert en waarom een doel aan de rand makkelijk te raken is.
3. met de wet van Hick **voorspellen** hoe de keuzetijd verandert als het aantal opties verdubbelt (toepassen). Je laat het zien voor 8 naar 16 opties.

De doelen komen pas op slide 6, na de tikproef: de klas meet eerst zelf dat ver en klein tijd kost. Fitts is een model van bewegen (biologisch), Hick een model van kiezen (cognitief).

Vaste woorden: **afstand D**, **breedte W**, **verhouding D : W**, **moeilijkheid** (vwo: **ID**, in bits), **wet van Fitts**, **rand**, **keuzetijd** en **wet van Hick**. Niet in deze les: varianten van de formule, touchschermen en lange onbekende lijsten.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Wisbordvraag over brokken | Schrijft een letter op |
| 0:03 | Ontdekken | 3 en 4 | Leidt de tikproef, vult de klasgegevens in | Voorspelt, tikt en telt in tweetallen |
| 0:12 | Naam en leerdoelen | 5 en 6 | Geeft de naam, noemt de doelen | Luistert |
| 0:13 | Uitleg: Fitts | 7 en 8 | Bedient de schuifjes, wisbordvraag | Voorspelt, schrijft op |
| 0:18 | Uitleg: de rand | 9 en 10 | Zet het doel aan de rand, wisbordvraag | Voorspelt, schrijft op |
| 0:21 | Uitleg: Hick | 11 tot 13 | Laat voorspellen, klikt de balken | Voorspelt, schrijft op |
| 0:26 | Voordoen | 14 | Denkt hardop bij twee ontwerpen | Rekent mee |
| 0:31 | Begeleide inoefening | 15 | Laat twee knoppen vergelijken | Schrijft 1 of 2 en een reden |
| 0:35 | Zelfstandig werken | 16 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:46 | Afsluiting | 17 en 18 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 14: 5 minuten.

> **Loopt de les uit?** Sla slide 9 en 10 over; de rand komt dan alleen terug in het exit-ticket. Kort het zelfstandig werken in tot opdracht 2 en 3 (havo) of 2 en 4 (vwo). De tikproef en het exit-ticket sla je nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Een code van zes cijfers die je in twee groepen van drie onthoudt: hoeveel brokken? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: C (2).
- A (6): de leerling telt cijfers.
- B (3): de leerling telt de groepen verkeerd.
- D (1): dat klopt alleen als je de code al kent.

Vraag daarna mondeling: "Bij binair zoeken wordt de lijst twee keer zo lang. Hoeveel vergelijkingen komen erbij?" Goed: één. Dat idee komt terug bij Hick.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 3 en 4 | Ver en klein kost tijd | Naam, formule |
| 1 | 7 en 8 | De moeilijkheid hangt af van D : W (vwo: ID) | a en b meten |
| 2 | 9 en 10 | Een doel aan de rand is heel breed, want de cursor stopt | Touchschermen |
| 3 | 11 tot 13 | Elke verdubbeling van het aantal opties kost evenveel keuzetijd | Lange onbekende lijsten |

**Slides 3 en 4, 9 minuten.** Vier borden met twee vlakken: breed (30 mm) of smal (5 mm), dichtbij (60 mm tussen de middens) of ver (180 mm). Ze staan op `tikbladen.svg`.

1. De klas zet op papier de borden op volgorde, van snel naar traag. Niemand zegt het hardop.
2. Tweetallen tikken tien seconden om en om, een stip per tik. A tikt bord 1 en 4, B bord 2 en 3; de buur telt de stippen in de vlakken. Jij zegt "start" en "stop".
3. Vul op slide 4 de gemiddelden van de klas in. Geen tijd? Klik op **Voorbeeld**.

Vraag: "Klopt je voorspelling? Wat kost meer: smaller of verder?" Een leerling legt uit waarom het ene bord trager is. Noem pas op slide 5 de wet.

**Slides 7 en 8, 5 minuten.** De klas voorspelt wat er met de tijd gebeurt als je D of W verandert. Zet het getal D : W op het bord: de tikborden hebben 2, 12, 6 en 36. Vwo: ID is 1,58; 3,70; 2,81 en 5,21. Zeg erbij dat de tijd op de slide een voorbeeldwaarde is. Slide 8 is moment 2.

**Slides 9 en 10, 3 minuten.** Zet W op 10 mm en D op 120 mm: moeilijk. Zet dan **Doel aan de rand** aan. Zeg: "De cursor stopt aan de rand. Je kunt niet te ver schieten, dus het doel is heel breed." Een knop met een strookje ruimte tot de rand wint niets. Slide 10 is moment 3.

**Slides 11 tot 13, 5 minuten.** Vraag eerst: "Bij twee opties is de balk 0,35 seconde. Hoe hoog wordt hij bij vier?" Klik de balken: elke verdubbeling kost 0,15 seconde erbij. Koppel het aan B1.3: "log2(n) is het aantal ja-neevragen om uit n opties te kiezen." Zeg erbij dat de wet geldt voor opties die je kent; een lange onbekende lijst moet je afzoeken. Slide 13 is moment 4; pas het daarna toe op één concreet geval: "Een menu gaat van 8 naar 16 opties. Hoeveel tijd komt er ongeveer bij?" (0,15 s.)

## Voordoen (hardop denken)

**Slide 14, 5 minuten.** Twee ontwerpen van de knop "Opslaan". A: D = 60 mm, W = 40 mm. B: D = 150 mm, W = 15 mm. Eén klik per denkstap.

| Klik | Wat je zegt |
| --- | --- |
| 0 | "De muis staat links. Welke knop raak je sneller? Handen omhoog." |
| 1 | "Ik schrijf de afstand D en de breedte W op: A is 60 en 40, B is 150 en 15." |
| 2 | "D gedeeld door W. A is 1,5, B is 10. B is veel moeilijker." |
| 3 | "Voor de moeilijkheid tel ik er 1 bij op en neem ik log2. A is log2(2,5), dat is 1,32. B is log2(11), dat is 3,46." |
| 4 | "De voorbeeldtijd is 0,1 plus 0,12 keer de moeilijkheid. A is 0,26 seconde, B is 0,52." |
| 5 | "B kost twee keer zoveel tijd. Bij elke klik, voor elke gebruiker." |

Havo stopt bij klik 2, vwo rekent mee. Zeg erbij: "Fitts zegt hoe lang iets kost, niet wat goed is. Bij Verwijderen wil je het soms juist moeilijk maken."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 2 | Zes cijfers in twee groepen: hoeveel brokken? | C (2) | voorkennis | Voorbeeld USB, TV, DVD, GPS |
| 2 | 8 | X (20 mm ver, 10 mm breed) of Y (200 mm ver, 40 mm breed)? | A (X is sneller) | 1 | Zet de schuifjes op deze waarden |
| 3 | 10 | Waarom is een knop in de hoek makkelijk te raken? | B (de cursor stopt) | 2 | Terug naar **Doel aan de rand** |
| 4 | 13 | Twee keer zoveel opties: wat gebeurt er met de keuzetijd? | D (vast stukje erbij) | 3 | Terug naar de balken: 2 naar 4 en 32 naar 64 |
| 5 | 15 | Welke "Opslaan" is sneller, en waarom? | 2, met D : W (1,3 tegen 12,5) | 1 en 2 | Nog een paar op het bord |

Wat een fout antwoord betekent:

- Moment 2, B: de leerling kijkt alleen naar de breedte. Een grote knop ver weg is niet snel.
- Moment 3, A: de leerling denkt dat de knop groter is. Hij is even groot, maar je kunt hem niet voorbijschieten.
- Moment 4, A: de leerling denkt dat twee keer zoveel opties twee keer zoveel tijd kosten.
- Moment 5, 1: de leerling kijkt naar de volgorde of de naam, niet naar D : W.

**Slide 15, 4 minuten.** Ontwerp 1: 12 mm breed, 150 mm van de muis. Ontwerp 2: 30 mm breed, 40 mm van de muis. Tweetallen schrijven "1" of "2" en één zin met D : W. Loopt een tweetal vast, help dan met een vraag ("Wat is hier D en wat is W?"). Goed: 2 (vwo: ID 1,22 tegen 3,75). Vraag daarna: "Hoe verbeter je ontwerp 1?"

## Zelfstandig werken

**Slide 16, 11 minuten.** Begin pas als moment 2 tot en met 5 goed gingen. Zo niet, doe opdracht 2a dan eerst klassikaal.

De slide noemt de route: havo maakt opdracht 2, 3 en 4, vwo opdracht 2, 4 en 5. De eerste twee minuten werkt iedereen alleen. Wie klaar is, maakt opdracht 6. Wat niet af is, maken ze thuis; vwo maakt ook opdracht 3 thuis (ongeveer 15 minuten).

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 1 | De tikproef | tijdens de ontdekking | tijdens de ontdekking |
| 2 | Vijf knoppen vergelijken | in de les | in de les, met ID |
| 3 | Een bestelformulier verbeteren | in de les | thuis |
| 4 | Hick: keuzetijd en een menu | in de les (zonder d) | in de les |
| 5 | Het model testen met tikgegevens | overslaan | in de les |
| 6 | Een knop in je eigen app | extra | extra |

Wie bij moment 2 tot en met 5 fout had, doet opdracht 2a eerst met jou. Vraag tijdens het rondlopen "Wat is je volgende stap?" (opdracht 2 en 4) of "Hoe controleer je dat?" (opdracht 3 en 5).

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Vier vragen op een briefje met naam, inleveren bij de deur:

1. Wat zegt de wet van Fitts? (doel 1)
2. Waarom is een knop tegen de rand makkelijk te raken? (doel 2)
3. Een menu gaat van 8 naar 16 opties. Wat verandert er aan de keuzetijd? (doel 3)
4. Wat snap je nog niet helemaal?

Na de les: noteer per vraag hoeveel procent goed is. Heeft minder dan 80% vraag 3 goed, begin O1.4 dan met één voorbeeld van Hick op het bord.

**Slide 18.** Vat samen: drie modellen van de gebruiker (oog, geheugen en aandacht, hand en keuze). Volgende les: de gebruiker die niet de gemiddelde is.

## Differentiatie havo/vwo

- **Havo:** vergelijken met D : W, zonder formule. Hick met log2 van machten van twee (het werkblad legt log2 uit).
- **Vwo:** ID uitrekenen, het model testen met tikgegevens (opdracht 5) en de grens van Hick benoemen (opdracht 4d).
- **Sneller klaar:** opdracht 6, een knop in een eigen app.
- **Meer steun nodig:** doe opdracht 2 samen voor de eerste twee knoppen en laat de schuifjes van slide 7 op het scherm staan.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Wet van Fitts | wet van Fitts | Hoe verder en kleiner een doel, hoe langer het duurt om het te raken | Knop 15 mm breed op 150 mm | Hoe lang het lezen van een lijst duurt |
| Rand | rand | Een doel tegen de rand van het scherm, waar de cursor stopt | De menubalk bovenaan | Een knop met een strookje ruimte tot de rand |
| Wet van Hick | wet van Hick | Bij elke verdubbeling van het aantal opties komt er een vast stukje keuzetijd bij | Van 8 naar 16 opties: 0,15 s erbij | Twee keer zoveel opties, twee keer zoveel tijd |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Een grote knop is altijd snel | Moment 2, B | De tikproef eerst laten voorspellen (slide 3) | D : W: breedte én afstand tellen | hypothese |
| Een knop in de hoek is groter | Moment 3, A | Zeg op slide 9 dat de knop even groot blijft | Je kunt hem niet voorbijschieten | hypothese |
| Dubbel zoveel opties is dubbel zoveel tijd | Moment 4, A | Laat op slide 11 eerst voorspellen | De balken: 2 naar 4 en 32 naar 64 verschillen evenveel | hypothese |
| Eén lijst is altijd sneller dan groepen | Opdracht 4c | Noem op slide 11 de voorwaarde: bekende opties | Een onbekende lange lijst moet je afzoeken | hypothese |
| Fitts zegt wat goed ontwerp is | "Dan maak je alles groot" | Zeg het op slide 14 | Soms wil je het juist moeilijk maken: Verwijderen | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- [Tikbladen](tikbladen.svg): vier borden op A4 liggend, één per tweetal. Print op 100%, niet "passend maken". Zonder printer tekenen tweetallen de borden met een liniaal (reken dan een minuut extra).
- Wisbordjes en stiften, pennen, een klok of stopwatch, rekenmachines en briefjes voor het exit-ticket.
- Slide 4, 7 en 9 zijn interactief. Bedien ze in het venster dat de klas ziet, niet in de presentatorweergave.
- Bronnen (geraadpleegd 8 december 2026):
  - Fitts (1954), "The information capacity of the human motor system in controlling the amplitude of movement", *Journal of Experimental Psychology*. De vorm ID = log2(D/W + 1) is van MacKenzie (1989), *Journal of Motor Behavior* 21(3), 323–330, https://doi.org/10.1080/00222895.1989.10735486, en MacKenzie (1992), *Human–Computer Interaction* 7(1), 91–139.
  - Hick (1952), "On the rate of gain of information", *Quarterly Journal of Experimental Psychology*; Hyman (1953), *Journal of Experimental Psychology*.
  - De waarden a = 0,1 s en b = 0,12 s per bit (Fitts) en a = 0,2 s en b = 0,15 s (Hick) zijn voorbeeldwaarden, geen metingen.
