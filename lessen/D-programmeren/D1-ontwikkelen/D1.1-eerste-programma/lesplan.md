# Lesplan D1.1: Je eerste programma: opdrachten in volgorde

| | |
| --- | --- |
| **Code** | D1.1 |
| **Domein** | D Programmeren, subdomein D1 Ontwikkelen |
| **Eindtermen** | D1 (programmacomponenten ontwikkelen in een programmeertaal), A5 (hulpmiddelen gebruiken: een editor en de foutmeldingen van Python) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Fable 5.2; nagekeken: Claude Fable 5.2 |
| **Vorige les** | S.2 Van probleem naar stappenplan |
| **Volgende les** | D1.2 Variabelen: een naam voor een waarde |
| **Voorkennis** | een stappenplan is een rij exacte opdrachten in een vaste volgorde, en een robot voert precies uit wat er staat (S.2). De leerlingen hebben nog nooit geprogrammeerd. |

## Leerdoelen

Aan het eind van deze les kan de leerling:

1. van een programma met hoogstens vijf `print`-opdrachten letterlijk opschrijven wat er op het scherm komt (volgorde, regels, spaties, wel of geen aanhalingstekens, commentaar);
2. zelf een programma met `print`-opdrachten en commentaar typen, bewaren en uitvoeren;
3. in een foutmelding van Python het regelnummer en de soort fout aanwijzen, en een ontbrekend aanhalingsteken of haakje herstellen.

Waarom dit ertoe doet: elke app, elk spel en elke website is een programma. Alles wat we dit jaar bouwen, begint met opdrachten in de goede volgorde. En wie een foutmelding kan lezen, kan zichzelf verder helpen.

De doelen komen op slide 6, na de stroken. Dat is een bewuste keuze: de leerlingen ontdekken eerst zelf dat de computer precies doet wat er staat, daarna zeg ik wat ze ermee gaan kunnen.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 | Vraag over de robot uit S.2, wisbordjes | Schrijft een letter, steekt het bordje op |
| 0:03 | Ontdekken | 3, 4, 5 | Laat vijf opdrachten ordenen, voert de volgorde van de klas uit | Ordent in tweetallen, voorspelt de uitvoer, zegt de regel in eigen woorden |
| 0:11 | Leerdoelen | 6 | Benoemt de drie doelen en het waarom | Luistert |
| 0:12 | Uitleg stap 1 en voordoen | 7 | Speelt de computer, denkt hardop | Voorspelt per klik wat erbij komt |
| 0:16 | Controle van begrip | 8 | Wisbordvraag | Schrijft, steekt op |
| 0:18 | Uitleg stap 2 | 9 | Meer stukken tekst in één `print` | Voorspelt, kijkt |
| 0:20 | Controle van begrip | 10 | Wisbordvraag | Schrijft, steekt op |
| 0:22 | Uitleg stap 3 | 11, 12 | Laat voorspellen wat een tikfout doet, leest de foutmelding in drie stappen | Voorspelt, leest mee |
| 0:26 | Controle van begrip | 13 | Wisbordvraag bij een nieuwe foutmelding | Schrijft regelnummer en teken |
| 0:28 | Uitleg stap 4 | 14 | Commentaar | Voorspelt het aantal regels uitvoer |
| 0:30 | Begeleide inoefening | 15 | Startroutine op het grote scherm, loopt rond | Opent de editor, typt, voert uit, maakt en herstelt een fout (opdracht 2) |
| 0:35 | Zelfstandig werken | 16 | Loopt rond, begint bij de twijfelaars | Werkblad, eigen route |
| 0:45 | Afsluiting | 17, 18 | Exit-ticket, vooruitblik | Vult briefje in |

De tijden tellen op tot 50 minuten: 3 + 8 + 1 + 4 + 2 + 2 + 2 + 4 + 2 + 2 + 5 + 10 + 5.

## Voorkennis activeren

**Slide 2, 3 minuten.** Eén ophaalvraag uit S.2: een robot krijgt een stappenplan met een fout erin, wat doet hij? Iedereen schrijft een letter op het wisbordje en steekt op mijn teken tegelijk op.

- Goed antwoord: B (hij doet precies wat er staat).
- Wie A kiest (hij snapt wat je bedoelt), denkt dat een robot meedenkt zoals een mens. Vraag: "Wat deed de robot vorige les met het foute stappenplan van Sam? Zei hij er iets van?"
- Wie C of D kiest, geeft de robot ook eigen verstand: overslaan of navragen is een beslissing, en die neemt hij niet.
- Brug naar vandaag: "Vandaag is de robot een echte computer. Jullie schrijven het stappenplan."

Dit antwoord is precies de regel die de leerlingen straks bij de stroken terugzien. Ik zeg dat nog niet.

## Uitleg in kleine stappen

Elke stap brengt één nieuw idee. Tussen de stappen zit steeds iets wat de leerling doet.

| Stap | Slide | Het ene nieuwe idee | Wat er niet bij komt |
| --- | --- | --- | --- |
| 0 | 3, 4, 5 | De computer doet precies wat er staat, in de volgorde waarin het er staat (zelf ontdekt) | Nog geen vaktermen, geen computer |
| 1 | 7 | Een programma loopt regel voor regel van boven naar beneden; `print` zet de tekst tussen de aanhalingstekens op een nieuwe regel | Het woord string alleen terloops; geen enkele of dubbele aanhalingstekens vergelijken |
| 2 | 9 | Een komma in `print` zet stukken tekst naast elkaar met een spatie ertussen | Geen getallen, geen rekenen, geen `sep` of `end` |
| 3 | 11, 12 | Eén ontbrekend teken en het programma start niet; de foutmelding zegt waar (regelnummer) en wat (laatste regel) | Alleen een ontbrekend aanhalingsteken of haakje. Geen fouten tijdens het uitvoeren, zoals `NameError` (vwo komt hem tegen in opdracht 4c) |
| 4 | 14 | Alles na een `#` is commentaar: voor mensen, de computer slaat het over | Geen regels over wanneer commentaar goed is (D1.20) |

Variabelen (D1.2), invoer (D1.3) en rekenen (D1.4) blijven bewust weg. De enige uitzondering is één regel `print(3 + 4)` in de extra opdracht 6, als vooruitblik.

**Ontdekken (slide 3 tot en met 5, 8 minuten).**

1. Slide 3, 3 minuten. Werkblad opdracht 1, in tweetallen, computers dicht. Vijf `print`-opdrachten van een klop-klopmop staan door elkaar. De leerlingen zetten ze in een goede volgorde (1a) en schrijven letter voor letter op wat er volgens hen op het scherm komt (1b). Ik leg niets uit over `print` of aanhalingstekens. Ik loop rond en let bij 1b op wie `print` of de aanhalingstekens mee opschrijft.
2. Wisbordjes omhoog met de volgorde. Goed is B D E A C.
3. Slide 4, 4 minuten. Ik klik de stroken aan in de volgorde van de klas. Voor ik op "Voer uit" klik: "Wat staat er straks op de eerste regel van het scherm? Schrijf het precies op." Dan uitvoeren. Vraag: "Wat staat er wel in de code en niet op het scherm?"
4. Tweede ronde: ik klik een foute volgorde aan (C A E D B). "Geeft de computer nu een foutmelding?" Uitvoeren: nee, hij zet de mop gewoon door elkaar neer. Vraag: "Waarom verbetert de computer de volgorde niet?"
5. Een leerling zegt de regel in eigen woorden. Dan pas slide 5: "De computer doet precies wat er staat." Nu krijgt het een naam: een programma, geschreven in de taal Python.

Vragen die helpen zonder iets weg te geven: "Wat denk je dat print betekent?", "Waar begint de tekst en waar houdt hij op?", "Wie bepaalt de volgorde: jij of de computer?"

## Voordoen (hardop denken)

**Slide 7, 4 minuten.** Ik speel de computer. Eén klik per regel. Voor elke klik vraag ik: "Wat komt er nu bij op het scherm?"

| Klik | Wat ik zeg |
| --- | --- |
| 0 | "Ik ben de computer. Ik heb een programma van drie regels gekregen. Het scherm is nog leeg." |
| 1 | "Ik begin altijd bovenaan, bij regel 1. Er staat print. Dat betekent: zet iets op het scherm. Wat? Alles tussen de aanhalingstekens. De aanhalingstekens zelf laat ik weg: die vertellen mij alleen waar de tekst begint en waar hij ophoudt." |
| 2 | "Regel 1 is klaar. Ik kijk niet vooruit en niet terug, ik ga één regel omlaag. Weer print. Ik begin op een nieuwe regel op het scherm en zet de tekst neer." |
| 3 | "Eén omlaag. Zelfde werk. Daarna is er geen regel meer, dus ik stop." |

Daarna geef ik de woorden: programma, opdracht, uitvoeren, uitvoer. Ik zeg erbij dat tekst tussen aanhalingstekens in Python een string heet, en gebruik zelf het woord tekst.

**Slide 9, 2 minuten.** Eerst voorspellen: "Regel 1 heeft een komma. Wat denk je dat er komt?"

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Ik zie twee stukken tekst met een komma ertussen. Ik zet ze achter elkaar op dezelfde regel. Tussen de stukken zet ik zelf een spatie. De komma laat ik niet zien: die staat buiten de aanhalingstekens." |
| 2 | "Nu één stuk tekst. Dat komt op een nieuwe regel." |
| 3 | "Een nieuwe print, dus weer een nieuwe regel. Zelfde woorden als in regel 1, maar nu onder elkaar." |

**Slide 11 en 12, 4 minuten.** Slide 11 is een voorspelvraag, geen controle: in regel 2 ontbreekt een aanhalingsteken, wat gebeurt er? De meeste leerlingen kiezen A of C. Het goede antwoord is D: er komt geen enkele regel op het scherm. Ik zeg: "Python leest eerst het hele programma door. Klopt er één teken niet, dan begint hij niet eens. Een mens leest hier overheen. De computer weet niet waar de tekst ophoudt."

Op slide 12 lees ik de foutmelding in drie stappen, één klik per stap:

| Klik | Wat ik zeg |
| --- | --- |
| 1 | "Ik schrik niet van de Engelse tekst. Ik zoek eerst een getal: line 2. De fout zit in regel 2, of vlak daarvoor." |
| 2 | "Dan het pijltje. Dat wijst naar de plek waar Python vastliep: hier begint een tekst." |
| 3 | "De laatste regel zegt wat er mis is. Unterminated string: een tekst die niet is afgesloten. Ik zoek dus een aanhalingsteken dat ontbreekt." |

Ik zeg erbij: een foutmelding is hulp, geen straf. Elke programmeur krijgt ze elke dag.

**Slide 14, 2 minuten.** Eerst op het wisbordje: "Hoeveel regels komen er op het scherm?" (2). Per klik: "Deze regel begint met een hekje. Hij is voor mensen, ik sla hem over." Bij regel 3: "Ook al staat er print achter het hekje: ik voer het niet uit." Bij regel 4: "De print voer ik uit. Wat na het hekje komt, lees ik niet."

## Begeleide inoefening en controle van begrip

Vijf controlemomenten. Bij elk moment geldt dezelfde regel: iedereen antwoordt tegelijk op een wisbordje, en ik ga pas verder als ongeveer 80% het goed heeft.

| Moment | Slide | Vraag | Goed | Doel | Als het tegenvalt |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | `print("Doei")` en daaronder `print("Hoi")`: wat komt er op het scherm? | B (Doei, daaronder Hoi) | 1 | Nog één voorbeeld op het bord: `print("A")` en `print("B")` |
| 2 | 10 | `print("Dag", "Yara", "!")` | A (`Dag Yara !`) | 1 | Terug naar slide 9, klik 1 |
| 3 | 13 | Nieuwe foutmelding: welke regel, wat ontbreekt? | regel 3, haakje sluiten | 3 | Terug naar slide 12, de drie stappen hardop |
| 4 | 14 | Hoeveel regels uitvoer geeft het programma met hekjes? | 2 | 1 | Klik 3 nog eens: het hekje wint van `print` |
| 5 | 15 | Na opdracht 2b: welk regelnummer stond in jouw foutmelding? | 2 | 2 en 3 | 2a nog één keer voordoen, tweetallen achter één computer |

Wat de foute antwoorden betekenen:

- Moment 1, antwoord A (Hoi, Doei): de leerling denkt dat de computer er iets logisch van maakt. Terug naar de stroken: de foute volgorde gaf ook geen foutmelding.
- Moment 1, antwoord C (met aanhalingstekens): de leerling denkt dat de aanhalingstekens bij de tekst horen.
- Moment 1, antwoord D (op één regel): de leerling weet nog niet dat elke `print` op een nieuwe regel begint.
- Moment 2, antwoord B (`DagYara!`): de spatie van de komma vergeten.
- Moment 2, antwoord C (`Dag, Yara, !`): de leerling denkt dat de komma bij de tekst hoort. Vraag: "Staat de komma binnen of buiten de aanhalingstekens?"
- Moment 3, regel 4: de leerling kijkt naar de code en niet naar de melding. Wijs `line 3` aan.
- Moment 3, "aanhalingsteken": de leerling leest de laatste regel niet. `'(' was never closed` gaat over een haakje.
- Moment 4, antwoord 3 of 4: de leerling denkt dat `print` altijd wordt uitgevoerd.
- Moment 5, geen melding of regel 1: de leerling heeft een ander teken weggehaald. Laat de melding hardop lezen in drie stappen.

**Begeleide inoefening (slide 15, 5 minuten), werkblad opdracht 2.** Nu gaan de computers open. De eerste drie minuten zijn de vaste startroutine, die elke programmeerles terugkomt: open de editor, typ, bewaar, voer uit, kijk naar de uitvoer.

- Ik doe (1 minuut): op het grote scherm laat ik de vier stappen zien in de editor van school (bijvoorbeeld Thonny: groene knop of F5). Ik wijs aan waar de code staat en waar de uitvoer komt.
- Wij doen (2 minuten): iedereen typt opdracht 2a over en voert uit. Wie uitvoer ziet, steekt een duim op. Wie klaar is, helpt de buur. Ik wacht tot ik bijna alle duimen zie.
- Jij doet (2 minuten): opdracht 2b. Haal zelf het laatste aanhalingsteken van regel 2 weg, voer uit, lees de melding, herstel. Daarna moment 5 op het wisbordje.

## Zelfstandig werken

**Slide 16, 10 minuten.** Alleen starten als moment 3 en 5 goed gingen. Als minder dan 80% een werkend programma heeft, doe ik 2a nog één keer voor, zet ik tweetallen achter één computer en kort ik het zelfstandig werken in tot opdracht 3a en 4a.

De vaste werkwijze: eerst voorspellen op papier, dan typen en uitvoeren.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 2c | Nog een fout maken en herstellen (haakje) | wie 2b lastig vond | wie 2b lastig vond |
| 3a, 3b | Uitvoer voorspellen en controleren | in de les | overslaan |
| 3c | Uitvoer voorspellen met een hekje en een komma in de tekst | extra | in de les |
| 4a | Een foutmelding lezen op papier | in de les | in de les |
| 4b | Twee fouten herstellen op de computer | in de les | in de les |
| 4c | Een fout die pas tijdens het uitvoeren opduikt | extra | in de les |
| 5 | Een eigen programma: een visitekaartje | huiswerk | starten in de les, afmaken als huiswerk |
| 6 | Uitzoeken: rekenen, aanhalingstekens in tekst, een lege regel | extra | extra |

Tellen wat er in tien minuten past: 3a en 3b zijn samen zes regels voorspellen en typen (ongeveer 5 minuten voor een leerling die voor het eerst typt), 4a is lezen (2 minuten), 4b is vier regels typen en twee fouten herstellen (3 tot 4 minuten). Dat is krap maar haalbaar; wat niet af is, gaat mee als huiswerk samen met opdracht 5.

Ik loop eerst langs de leerlingen die bij de wisbordjes twijfelden of nog geen werkend programma hadden. Bij een foutmelding help ik niet meteen. Ik vraag: "Welk regelnummer staat er? Wat zegt de laatste regel?"

## Afsluiting (exit-ticket)

**Slide 17, 4 minuten.** Computers dicht. Drie vragen op een briefje, naam erop, inleveren bij de deur:

1. Wat komt er op het scherm? (doel 1, antwoord: `Tot morgen` en daaronder `Sam`)
2. Een ander programma. Python zegt: `line 4`, `unterminated string`. Wat doe je? (doel 3, antwoord: in regel 4 het ontbrekende aanhalingsteken erbij zetten)
3. Schrijf één regel code die `Ik ben Noor` laat zien. (doel 2, bijvoorbeeld `print("Ik ben Noor")`)

Doel 2 (zelf schrijven en uitvoeren) heb ik in de les al bij iedereen gezien, bij de duimen van opdracht 2a. Na de les sorteer ik de briefjes op vraag 1. Dat bepaalt de ophaalvraag van D1.2: bij veel fouten met het hekje of de spatie begin ik daar met één extra voorspelvraag.

**Slide 18, 1 minuut.** Vooruitblik: tot nu toe staat alle tekst vast in de code. Hoe onthoudt een programma iets? Volgende les: variabelen.

## Differentiatie havo/vwo

- **Havo:** voorspellen en controleren met gewone programma's (3a, 3b), foutmeldingen lezen en herstellen voor de twee fouten uit de les: aanhalingsteken en haakje (4a, 4b). Het eigen programma is huiswerk.
- **Vwo:** slaat de eenvoudige voorspelopdrachten over en doet de randgevallen (3c: een hekje binnen aanhalingstekens, een komma binnen de tekst). In 4c ontdekken ze zelf het verschil tussen een fout die Python vooraf ziet (er wordt niets uitgevoerd) en een fout die pas tijdens het uitvoeren opduikt (alles tot die regel is al uitgevoerd). Dat verschil krijgt pas later een naam.
- **Sneller klaar (beide):** opdracht 6, drie kleine onderzoekjes, waaronder de vooruitblik `print(3 + 4)`.
- **Meer steun nodig:** opdracht 2c, en samen met een buur achter één computer.

## Misconcepties

| Misconceptie | Hoe je hem herkent | Wat helpt |
| --- | --- | --- |
| De computer begrijpt wat je bedoelt | Antwoord A bij de voorkennisvraag of bij moment 1 | De stroken in de foute volgorde: geen foutmelding, wel een mop door elkaar |
| Aanhalingstekens horen bij de tekst | Schrijft ze mee op bij opdracht 1b; antwoord C bij moment 1 | Slide 7, klik 1: ze zeggen alleen waar de tekst begint en ophoudt |
| De komma in `print` komt op het scherm | Antwoord C bij moment 2 | "Staat de komma binnen of buiten de aanhalingstekens?" Opdracht 3c |
| Bij een fout voert de computer de rest wel uit | Antwoord A of C op slide 11 | Zelf ervaren in opdracht 2b: het scherm blijft leeg |
| Een foutmelding betekent dat ik het niet kan | Leerling wist alles en begint opnieuw, of roept meteen om hulp | De drie stappen: regelnummer, pijltje, laatste regel. Zelf laten lezen |
| De fout zit altijd precies op de regel uit de melding | Zoekt alleen in die regel | "In die regel of vlak daarvoor." Opdracht 4b laat zien dat Python één fout per keer meldt |
| Hoofdletters maken niet uit (`Print`) | Krijgt `NameError` bij het typen | Zelfde leeswijze: regelnummer, laatste regel. Python let op hoofdletters. Uitleg volgt bij vwo in 4c |

## Materiaal

- Unplugged-alternatief: [Papier programmeren](https://www.informaticaunplugged.nl/de-werkvormen/papier-programmeren/) van Informatica Unplugged (TU Delft en Radboud Universiteit, CC BY-NC-SA 4.0, ongeveer 15 minuten). Gebruik: figuren op een 5×5-rooster programmeren en ruilen: precieze instructies. Haal de PowerPoint en het werkblad van de site; ze staan bewust niet in deze map.
- Deck: `slides.md` in deze map (`npm run les -- D1.1` vanuit `tooling/projects/informatica`).
- [Werkblad](werkblad.md), één per leerling, en de [antwoorden](antwoorden.md).
- Wisbordjes en stiften, briefjes voor het exit-ticket.
- Een computer met Python 3 per leerling (per tweetal kan ook) vanaf slide 15. Welke editor maakt niet uit; Thonny is een voorbeeld. Controleer vooraf of de editor start en of leerlingen een bestand kunnen bewaren.
- De foutmeldingen op de slides, het werkblad en in de antwoorden zijn die van Python 3.10 en nieuwer (nagelopen met Python 3.9 tot en met 3.14 op 2026-12-06). Controleer vooraf welke versie op school draait, want de tekst verschilt per versie:
  - Python 3.9 en ouder zegt bij een ontbrekend aanhalingsteken `EOL while scanning string literal`, met het pijltje aan het eind van de regel in plaats van bij het begin van de tekst.
  - Python 3.9 en ouder meldt een ontbrekend haakje pas een regel later, als `invalid syntax` (slide 13: `line 4`; opdracht 2c: `line 2`), of als `unexpected EOF while parsing` wanneer het de laatste regel is. De zin `'(' was never closed` bestaat pas vanaf 3.10. Met zo'n oude versie kloppen slide 13, opdracht 2c en opdracht 4b niet: werk Python dan eerst bij.
  - Bij de `NameError` van opdracht 4c staat de hint `Did you mean: 'print'?` er vanaf 3.10 en de streepjes `^^^^^` onder de naam vanaf 3.11.
  - Een editor kan er zelf iets omheen zetten: het volledige pad bij `File`, of een extra regel `Traceback (most recent call last):` boven een `SyntaxError`. De drie leesstappen (regelnummer, pijltje, laatste regel) blijven gelijk.
- Wie echte stroken wil: knip opdracht 1 van het werkblad in vijf stroken per tweetal. Het werkt ook zonder knippen, met de letters.
- Slide 4 is interactief en hangt niet aan het kliknummer. Bedien hem in het venster dat de klas ziet, niet in de presentatorweergave.
