# Lesplan D1.1: Je eerste programma in Python

Vijf regels Python liggen door elkaar en niemand in de klas heeft ooit geprogrammeerd. Toch lukt het om ze op volgorde te leggen en te voorspellen wat er op het scherm komt. De computer blijkt precies te doen wat er staat, van boven naar beneden. Daarna schrijven de leerlingen hun eigen eerste programma en leren ze een foutmelding lezen: op welke regel zit de fout, en wat ontbreekt er?

| | |
| --- | --- |
| **Code** | D1.1 |
| **Domein** | D Programmeren, subdomein D1 Ontwikkelen |
| **Eindtermen** | D1 (programmacomponenten ontwikkelen in een programmeertaal), A5 (hulpmiddelen gebruiken: een editor en de foutmeldingen van Python) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | S.2 Van probleem naar stappenplan |
| **Volgende les** | D1.2 Variabelen: waarden onthouden |
| **Voorkennis** | een stappenplan is een rij exacte opdrachten in een vaste volgorde, en een robot voert precies uit wat er staat (S.2). De leerlingen hebben nog nooit geprogrammeerd. |

## Leerdoelen

Aan het eind van de les kan de leerling:

1. van een programma met hoogstens vijf `print`-opdrachten **voorspellen** wat er op het scherm komt (toepassen). Je laat het zien door de uitvoer letterlijk op te schrijven: volgorde, regels, spaties, wel of geen aanhalingstekens, commentaar.
2. zelf een programma met `print`-opdrachten en commentaar **schrijven** (toepassen). Je laat het zien door het te typen, te bewaren en uit te voeren.
3. in een foutmelding van Python het regelnummer en de soort fout **aanwijzen** en de fout **herstellen** (toepassen). Je laat het zien bij een ontbrekend aanhalingsteken of haakje.

De doelen komen pas op slide 7, na de stroken: de klas ontdekt eerst zelf dat de computer precies doet wat er staat.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 en 3 | Wisbordvraag over de robot, dan het overzicht | Schrijft een letter op |
| 0:03 | Ontdekken | 4 tot 6 | Laat vijf opdrachten ordenen, voert ze uit | Ordent in tweetallen, voorspelt |
| 0:11 | Leerdoelen | 7 | Noemt de drie doelen | Luistert |
| 0:12 | Voordoen | 8 | Speelt de computer, denkt hardop | Voorspelt per klik |
| 0:16 | Controle van begrip | 9 | Wisbordvraag | Schrijft op |
| 0:18 | Uitleg: de komma | 10 | Meer stukken tekst in één `print` | Voorspelt, kijkt |
| 0:20 | Controle van begrip | 11 | Wisbordvraag | Schrijft op |
| 0:22 | Uitleg: foutmeldingen | 12 en 13 | Laat voorspellen, leest de melding in drie stappen | Voorspelt, leest mee |
| 0:26 | Controle van begrip | 14 | Wisbordvraag bij een nieuwe melding | Schrijft regel en teken |
| 0:28 | Uitleg: commentaar | 15 | Commentaar met een hekje | Voorspelt het aantal regels |
| 0:30 | Begeleide inoefening | 16 | Doet de startroutine voor | Werkblad opdracht 2 |
| 0:35 | Zelfstandig werken | 17 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:45 | Afsluiting | 18 en 19 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 8: 4 minuten, en de klas voorspelt bij elke klik.

> **Loopt de les uit?** Kort het zelfstandig werken in tot opdracht 3a en 4. De rest wordt huiswerk. Sla het exit-ticket nooit over.

## Voorkennis activeren

Laat iedereen bij binnenkomst inloggen. Daarna gaat het scherm dicht of uit, tot slide 16. Lukt inloggen niet, dan werkt die leerling met de buur achter één computer. Leg de antwoorden van het huiswerk klaar; de leerlingen kijken zelf na.

**Slides 2 en 3, 3 minuten.** Een robot krijgt een stappenplan met een fout: wat doet hij? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (hij doet precies wat er staat).
- A (hij snapt wat je bedoelt): de leerling denkt dat een robot meedenkt. Vraag: "Wat deed de robot vorige les met het foute stappenplan van Sam?"
- C of D: de leerling geeft de robot eigen verstand. Overslaan of navragen is een beslissing, en die neemt hij niet.

Zeg daarna: "Vandaag is de robot een echte computer. Jullie schrijven het stappenplan." Vraag mondeling, uit S.1: "Hoe loste de computer de puzzel met de wolf, de geit en de kool op?" (volgens vaste stappen, zonder de puzzel te begrijpen).

Lees op slide 3 de vier regels van het overzicht voor en zeg dat elke les op de vorige bouwt.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 4 tot 6 | De computer doet precies wat er staat, in die volgorde | Vaktermen, de computer |
| 1 | 8 | Een programma loopt van boven naar beneden; `print` zet tekst op een nieuwe regel | Het woord string, alleen terloops |
| 2 | 10 | Een komma in `print` zet stukken tekst naast elkaar, met een spatie | Getallen, rekenen, `sep` en `end` |
| 3 | 12 en 13 | Ontbreekt een aanhalingsteken of haakje, dan start het programma niet; de melding zegt waar en wat | Fouten tijdens het uitvoeren (vwo: opdracht 5) |
| 4 | 15 | Alles na een `#` is commentaar | Wanneer commentaar goed is (latere les over leesbare code) |

**Slides 4 tot 6, 8 minuten.** Leg niets uit over `print` of aanhalingstekens.

1. Slide 4: werkblad opdracht 1 in tweetallen, computers dicht. Maak de tweetallen met de briefjes van S.2: wie vraag 2 miste, zit naast iemand die hem goed had. Let bij 1b op wie `print` of de aanhalingstekens mee opschrijft.
2. Wisbordjes omhoog met de volgorde. Goed is B D E A C.
3. Slide 5: klik de stroken aan in de volgorde van de klas. Laat eerst de eerste regel van het scherm voorspellen, voer dan uit. Vraag: "Wat staat er wel in de code en niet op het scherm?"
4. Tweede ronde met een foute volgorde (C A E D B). "Geeft de computer nu een foutmelding?" Nee. "Waarom verbetert hij de volgorde niet?"
5. Een leerling zegt de regel in eigen woorden. Pas dan slide 6. Geef het een naam: een programma, in de taal Python.

Helpende vragen: "Wat denk je dat print betekent?" en "Wie bepaalt de volgorde: jij of de computer?"

**Slide 10, 2 minuten.** Laat eerst voorspellen: "Regel 1 heeft een komma. Wat komt er op het scherm?" Klik dan door. Een leerling legt uit waarom `Ik ben` en `Sam` daarna onder elkaar staan.

**Slide 12, 2 minuten.** In regel 2 ontbreekt een aanhalingsteken: wat gebeurt er? Dit is een voorspelvraag, geen controle; de meesten kiezen A of C. Goed is D. Zeg: "Python leest eerst het hele programma door. Ontbreekt er een aanhalingsteken of een haakje, dan kan hij het niet lezen en begint hij niet eens."

**Slide 15, 2 minuten.** Eerst op het wisbordje: "Hoeveel regels komen er op het scherm?" (2). Dit is moment 5. Klik dan door en leg uit dat alles na `#` commentaar is. Sluit af met een nieuw voorbeeld op het wisbordje: "Wat komt er op het scherm bij `print("A") # print("B")`?" (alleen `A`).

**Verbinding:** zeg op slide 5 en 6 dat de stroken een stappenplan zijn zoals in S.2, en dat de computer de robot is.

## Voordoen (hardop denken)

**Slide 8, 4 minuten.** Je speelt de computer. Vraag voor elke klik: "Wat komt er nu bij op het scherm?"

De zinnen per klik staan in de notities.

Geef daarna de woorden: programma, opdracht, uitvoeren, uitvoer. Tekst tussen aanhalingstekens heet in Python een string; zeg zelf gewoon "tekst". Stel daarna moment 1 op het wisbordje: "Is het plan 'zet Hoi op het scherm' in je hoofd al een programma, ja of nee?" (nee).

**Slide 13, 2 minuten.** Lees de foutmelding in drie stappen, één klik per stap:

De zinnen per klik staan in de notities.

Zeg erbij: "Een foutmelding is hulp, geen straf. Elke programmeur krijgt ze elke dag."

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | Is 'zet Hoi op het scherm' in je hoofd een programma, ja of nee? | Nee | 1 | Vergelijk een idee in je hoofd met de uitgeschreven regels van slide 8 |
| 2 | 9 | `print("Doei")`, `print("Hoi")`: wat komt er op het scherm? | B | 1 | Nog een voorbeeld op het bord: `print("A")`, `print("B")` |
| 3 | 11 | `print("Dag", "Yara", "!")` | A (`Dag Yara !`) | 1 | Terug naar slide 10, klik 1 |
| 4 | 14 | Welke regel, wat ontbreekt? | regel 3, haakje sluiten | 3 | Terug naar slide 13, de drie stappen hardop |
| 5 | 15 | Hoeveel regels uitvoer? | 2 | 1 | Klik 3 nog eens: het hekje wint van `print` |
| 6 | 16 | Welk regelnummer stond in jouw melding bij 2b? | 2 | 2 en 3 | Doe 2a nog eens voor, tweetallen achter één computer |

Wat een fout antwoord betekent:

- Moment 1, ja: de leerling verwart een idee met uitgeschreven opdrachten die een computer stap voor stap kan uitvoeren.
- Moment 2, A: de leerling denkt dat de computer er iets logisch van maakt. C: de aanhalingstekens horen er volgens hem bij. D: hij weet niet dat elke `print` op een nieuwe regel begint.
- Moment 3, B: de spatie van de komma vergeten. C: de komma hoort er volgens hem bij. Vraag: "Staat de komma binnen of buiten de aanhalingstekens?"
- Moment 4, regel 4: de leerling kijkt naar de code, niet naar de melding. "Aanhalingsteken": hij leest de laatste regel niet.
- Moment 5, 3 of 4: de leerling denkt dat `print` altijd wordt uitgevoerd.

**Slide 16, 5 minuten: werkblad opdracht 2.** Nu gaan de computers open.

1. Doe de vier stappen voor op het grote scherm: editor openen, typen, bewaren, uitvoeren (in Thonny: de groene knop of F5).
2. Iedereen typt 2a over en voert uit. Wie uitvoer ziet, steekt een duim op en helpt de buur. Loopt iemand vast, vraag dan: "Bij welke van de vier stappen ben je?" Wacht tot je bijna alle duimen ziet.
3. Iedereen doet 2b tot en met 2d alleen. Daarna moment 6.

## Zelfstandig werken

**Slide 17, 10 minuten.** Begin pas als moment 4 en 6 goed gingen. Eerst voorspellen op papier, dan typen.

De slide geeft de route: havo maakt 3a, 3b, 4 en 5a tot en met 5c, vwo 3c, 3d, 4, 5 en begint aan 6. De eerste twee minuten werkt iedereen alleen. Wie vastloopt, leest eerst een hint onderaan het werkblad. Wie klaar is, maakt opdracht 7. Opdracht 6 is huiswerk (havo ongeveer 15 minuten, vwo 10 minuten afmaken), samen met wat niet af is. Wie thuis geen Python heeft, schrijft het programma op papier, met eronder precies wat er op het scherm komt.

| Opdracht | Soort | Inhoud | Havo | Vwo |
| --- | --- | --- | --- | --- |
| 3a, 3b | vastzetting | Uitvoer voorspellen | in de les | overslaan |
| 3c, 3d | verdieping | Een hekje en een komma in de tekst | extra | in de les |
| 4 | vastzetting | Een foutmelding lezen op papier | in de les | in de les |
| 5a tot 5c | vastzetting | Twee fouten herstellen op de computer | in de les | in de les |
| 5d tot 5f | verdieping | Een fout die pas tijdens het uitvoeren opduikt | extra | in de les |
| 6 | synthese | Een eigen programma: een visitekaartje | huiswerk | beginnen, thuis afmaken |
| 7 | verdieping | Rekenen, aanhalingstekens in tekst, een lege regel | extra | extra |

Wie bij moment 4 of 6 fout had, doet eerst met jou het voorbeeld hieronder. Help bij een foutmelding niet meteen, maar vraag: "Welk regelnummer staat er? Wat zegt de laatste regel?" Over de aanpak: "Hoe weet je dat je voorspelling klopt, voordat je typt?"

Voorbeeld op het bord: haal het laatste haakje van regel 1 van `eerste.py` weg. Python meldt `line 1` en `SyntaxError: '(' was never closed`: het haakje is nooit gesloten. Lees de melding samen in drie stappen en herstel.

## Afsluiting (exit-ticket)

**Slide 18, 4 minuten.** Computers dicht. Drie vragen op een briefje met naam, inleveren bij de deur:

1. Wat komt er op het scherm? (doel 1, `Tot morgen` en daaronder `Sam`)
2. Python meldt `line 4`, `unterminated string`. Wat doe je? (doel 3, in regel 4 het ontbrekende aanhalingsteken erbij zetten)
3. Schrijf één regel code die `Ik ben Noor` laat zien. (doel 2, bijvoorbeeld `print("Ik ben Noor")`)

Na de les: vraag 1 goed … %, `Doei` erbij … %, `Totmorgen` … %, anders … %. Vraag 2 goed … %. Vraag 3 goed … %. Heeft minder dan 80% vraag 1 goed, loop dan bij de ophaalvraag van D1.2 de vier antwoorden één voor één langs.

**Slide 19, 1 minuut.** Vooruitblik: alle tekst staat nu vast in de code. Hoe onthoudt een programma iets? Volgende les: variabelen.

## Differentiatie havo/vwo

- **Havo:** uitvoer voorspellen (3a, 3b) en foutmeldingen lezen en herstellen bij een aanhalingsteken en een haakje (4, 5a tot 5c). Het visitekaartje (6) is huiswerk.
- **Vwo:** de randgevallen (3c, 3d) en in 5d tot 5f het verschil tussen een fout die Python vooraf ziet en een fout die pas tijdens het uitvoeren opduikt. Dat verschil krijgt later een naam.
- **Sneller klaar:** opdracht 7, met de vooruitblik `print(3 + 4)`.
- **Meer steun nodig:** het voorbeeld met het haakje op het bord, en samen met een buur achter één computer.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Programma | programma | Opdrachten die de computer van boven naar beneden uitvoert | De vijf regels van de klop-klopmop | Een losse opdracht in je hoofd |
| Uitvoer | uitvoer | Wat het programma op het scherm zet | `Hoi!` bij `print("Hoi!")` | De code met `print` en aanhalingstekens |
| Foutmelding | foutmelding | De tekst van Python die zegt waar en wat er misgaat | `line 2` en `unterminated string literal` | Een voorstel om het te herstellen |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| De computer begrijpt wat je bedoelt | A bij de voorkennisvraag of moment 2 | Eerst de foute volgorde uitvoeren (slide 5) | De stroken in de foute volgorde: geen foutmelding | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 1, 2 en 7 |
| Aanhalingstekens in de code komen ook op het scherm | Opdracht 1b; C bij moment 2 | Zeg bij elke klik dat ze niet op het scherm komen | Slide 8, klik 1 | [Sorva (2012)](https://aaltodoc.aalto.fi/handle/123456789/3534), bijlage A, nr. 158 |
| Een foutmelding betekent dat ik het niet kan | Wist alles, of roept meteen om hulp | Zeg dat elke programmeur ze krijgt | De drie stappen: regelnummer, pijltje, laatste regel | [Gorson en O'Rourke (2020)](https://doi.org/10.1145/3372782.3406273), 13 programmeermomenten, o.a. syntaxfouten |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Per leerling een wisbordje, stift en exit-briefje. Naamstokjes.
- Een computer met Python 3 per leerling of tweetal vanaf slide 16. Controleer vooraf of de editor start en of leerlingen een bestand kunnen bewaren.
- Slide 5 is interactief. Bedien hem in het venster dat de klas ziet, niet in de presentatorweergave.
- Wie echte stroken wil: knip opdracht 1 in vijf stroken per tweetal.
- De foutmeldingen zijn die van Python 3.10 en nieuwer. Controleer vooraf de versie op school:
  - Python 3.9 en ouder zegt bij een ontbrekend aanhalingsteken `EOL while scanning string literal`, met het pijltje aan het eind van de regel.
  - Python 3.9 en ouder meldt een ontbrekend haakje een regel later als `invalid syntax` (slide 14: `line 4`), of als `unexpected EOF while parsing` op de laatste regel. Dan kloppen slide 13 en opdracht 5 niet: werk Python eerst bij.
  - Bij de `NameError` van opdracht 5d staat `Did you mean: 'print'?` er vanaf 3.10 en `^^^^^` vanaf 3.11.
  - Een editor kan het volledige pad bij `File` zetten, of `Traceback (most recent call last):` boven een `SyntaxError`. De drie leesstappen blijven gelijk.
- Unplugged, als alternatief: [Papier programmeren](https://www.informaticaunplugged.nl/de-werkvormen/papier-programmeren/) van Informatica Unplugged (TU Delft en Radboud Universiteit, CC BY-NC-SA 4.0, ongeveer 15 minuten). Figuren op een rooster programmeren en ruilen; dient doel 2. Haal de bestanden van hun site.
