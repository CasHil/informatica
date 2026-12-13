# Lesplan E1.1: Een computer in lagen

| | |
| --- | --- |
| **Code** | E1.1 |
| **Domein** | E Architectuur, subdomein E1 Decompositie |
| **Eindtermen** | E1 (structuur en werking van digitale artefacten uitleggen met de niveaulagen fysiek, logisch en toepassingen, hun componenten en de interactie daartussen) |
| **Niveau** | havo en vwo, met een eigen route bij het zelfstandig werken |
| **Duur** | 50 minuten |
| **Gemaakt door** | gebouwd: Claude Sonnet 5.5; nagekeken: Claude Sonnet 5.5 |
| **Vorige les** | C5.6 Gegevens als bestand: CSV, JSON en XML (laatste les van domein C; geen inhoudelijke voorkennis) |
| **Volgende les** | E1.2 Processor en geheugen |
| **Voorkennis** | een variabele is een vakje in het geheugen (D1.2); een programma is tekst die de computer uitvoert (D1.1) |

Deze les legt de drie woorden vast die heel domein E gebruikt: **fysieke laag, logische laag, toepassingslaag**. E1.2 en E1.3 kijken in de fysieke laag, E1.4 en E1.5 in de logische laag, E1.6 tot en met E1.9 behandelen het netwerk met een eigen indeling in lagen.

## Leerdoelen

Aan het eind van de les kan de leerling:

1. voorbeelden van onderdelen en software **indelen** in de fysieke laag, de logische laag en de toepassingslaag (toepassen). Je laat het zien door bij elk voorbeeld de laag te noemen.
2. bij het opslaan in Word **aanwijzen** welke laag tussen Word en de opslagchip zit (begrijpen). Je laat het zien door die laag te noemen.
3. bij een verandering (een nieuwe app, een update, meer geheugen) **bepalen** welke laag verandert (toepassen). Je laat het zien door die laag te noemen.

De doelen komen pas op slide 7: de klas vindt de lagen eerst zelf met de kaartjes.

## Lesverloop in één oogopslag

| Tijd | Fase | Slide | Wat de docent doet | Wat de leerling doet |
| --- | --- | --- | --- | --- |
| 0:00 | Voorkennis activeren | 2 en 3 | Wisbordvraag over `x = 5`, daarna het overzicht | Schrijft een letter op |
| 0:03 | Ontdekken | 4 en 5 | Deelt kaartjes uit, klikt de rijen open | Legt in tweetallen een stapel |
| 0:12 | De namen | 6 | Geeft de drie lagen hun naam | Schrijft de drie woorden op |
| 0:14 | Leerdoelen | 7 | Noemt de drie doelen | Luistert |
| 0:15 | Controle van begrip | 8 | Wisbordvraag over de camera-app | Schrijft een letter op |
| 0:17 | Voordoen | 9 | Speelt Opslaan door de lagen | Voorspelt, noemt de laag |
| 0:23 | Controle van begrip | 10 | Wisbordvraag | Schrijft een letter op |
| 0:25 | Uitleg: één laag vervangen | 11 en 12 | Drie voorbeelden, wisbordvraag | Schrijft een letter op |
| 0:29 | Begeleide inoefening | 13 | Doet 1 en 2 voor, laat dan los | Werkblad opdracht 2 |
| 0:35 | Zelfstandig werken | 14 | Loopt rond, begint bij wie twijfelt | Werkblad, eigen route |
| 0:45 | Afsluiting | 15 en 16 | Exit-ticket, vooruitblik | Vult het briefje in |

Het langste stuk uitleg achter elkaar is het voordoen op slide 9: 6 minuten, en de klas noemt bij elke klik de laag.

> **Loopt de les uit?** Laat op slide 11 alleen het spel en het werkgeheugen zien. Laat opdracht 4 (havo) of 5 (vwo) vervallen. Sla controle 2 en het exit-ticket nooit over.

## Voorkennis activeren

**Slide 2, 3 minuten.** Waar staat `x = 5` in de computer? Iedereen houdt het wisbordje tegelijk omhoog.

- Goed: B (in het geheugen).
- A: de leerling verwart wat je ziet met wat er bewaard wordt. `print` laat zien, het geheugen bewaart.
- C: het toetsenbord is invoer, geen plek om te bewaren.
- D: Python is een programma dat draait; de 5 staat in het geheugen.

Vraag daarna: "Is het geheugen iets wat je kunt vastpakken?" Ja, het is een chip. Dan nog één vraag uit C4.1: "Wat is het grootste getal dat in een byte past?" (255). Weet de klas dat niet, noteer het dan voor E1.2.

**Slide 3, een halve minuut.** Het overzicht van de unit: eerst de drie lagen, dan de fysieke laag van binnen, dan besturingssysteem en vertalen, dan het netwerk.

## Uitleg in kleine stappen

| Stap | Slide | Het nieuwe idee | Wat er nog niet bij komt |
| --- | --- | --- | --- |
| 0 | 4 en 5 | Wat onderaan ligt, heeft niets anders nodig | Namen |
| 1 | 6 en 8 | Drie lagen: fysiek, logisch, toepassing | Wat het besturingssysteem precies doet (E1.4) |
| 2 | 9 | Een vraag gaat omlaag, het antwoord omhoog; elke laag praat alleen met zijn buren | Hoe de chip bits schrijft |
| 3 | 11 | Je kunt één laag vervangen en de rest blijft werken | Wat er misgaat als een laag niet past |

**Slides 4 en 5, 9 minuten.**

1. Deel per tweetal de twaalf kaartjes uit (achteraan het werkblad) en zeg alleen de regel: "Onderaan ligt wat niets anders nodig heeft. Bovenaan ligt wat alles eronder nodig heeft. Je mag rijen maken." Drie minuten.
2. Loop rond en vraag: "Heeft Minecraft Windows nodig, of Windows Minecraft?" Zeg nog niets over lagen, hardware of software.
3. Twee tweetallen noemen hun stapel. Twee of vier rijen is allebei bruikbaar.
4. Klik op slide 5 de rijen open, van onderaf. Vraag bij elke rij: "Waarom ligt dit onder dat?"
5. Had een tweetal twee rijen, vraag dan: "Wat doet Windows voor WhatsApp?" Zo komt de middelste rij.

Vraagt iemand wat een stuurprogramma is: "Een klein programma dat weet hoe één onderdeel werkt, bijvoorbeeld de printer."

**Slide 6, 2 minuten.** Lees de stapel van onder naar boven voor:

- **fysieke laag**: alles wat je kunt aanraken (processor, werkgeheugen, opslag, scherm, camera, de verbindingen);
- **logische laag**: de software die de onderdelen aanstuurt (besturingssysteem met stuurprogramma's; ook compilers, het DBMS en het netwerk, die alleen noemen);
- **toepassingslaag**: de programma's waar jij zelf mee werkt, ook je eigen Python-programma's.

Zeg erbij: "Er bestaan ook andere indelingen in lagen, bijvoorbeeld voor netwerken. Die komen later; deze drie gebruiken we steeds." De klas schrijft de drie woorden op.

**Slides 11 en 12, 4 minuten.** Vraag bij elk voorbeeld op slide 11: "Wat verandert er? Wat blijft hetzelfde?" Vergelijk het met een nieuw telefoonhoesje: de telefoon merkt er niets van.

## Voordoen (hardop denken)

**Slide 9, 6 minuten.** "Opslaan in Word", één klik per denkstap. Vraag voor klik 2: "Praat Word nu rechtstreeks met de opslagchip?" Laat twee leerlingen gokken.

| Klik | Wat je zegt |
| --- | --- |
| 0 | "Ik typ een werkstuk in Word. Alles wat je nu ziet, gebeurt in de toepassingslaag." |
| 1 | "Ik klik op Opslaan. Word weet dat het bestand bewaard moet worden. Maar Word weet niet hoe een opslagchip werkt." |
| 2 | "Dus Word vraagt het aan de laag eronder: het besturingssysteem. Dat is de logische laag." |
| 3 | "Het besturingssysteem weet hoe deze chip werkt en stuurt hem aan. Nu zijn we in de fysieke laag." |
| 4 | "De chip schrijft de bits. Alleen hier verandert er echt iets in een onderdeel." |
| 5 | "Het antwoord gaat omhoog: gelukt. Eerst naar de logische laag." |
| 6 | "Dan naar Word. Word laat zien: opgeslagen. Jij hebt van al die lagen niets gemerkt." |

Vraag vanaf klik 3 steeds: "In welke laag zijn we nu?" Zeg bij klik 2 en 6: "Elke laag praat alleen met de laag onder zich en de laag boven zich." Laat na klik 6 een leerling uitleggen waarom Word nooit rechtstreeks met de chip praat. Pas de regel daarna toe op een nieuw geval, op de wisbordjes: "Je speelt een liedje af in Spotify. Welke laag zit tussen Spotify en de luidspreker?" Goed: de logische laag.

## Begeleide inoefening en controle van begrip

Iedereen antwoordt tegelijk op een wisbordje. Ga pas verder als ongeveer 80% het goed heeft. Wacht bij een mondelinge vraag minstens drie seconden en kies de leerling met een naamstokje.

| Moment | Slide | Vraag | Goed | Doel | Onder de 80% |
| --- | --- | --- | --- | --- | --- |
| 1 | 8 | In welke laag zit de camera-app? | C (toepassingslaag) | 1 | Nog twee voorbeelden: Spotify, de accu |
| 1b | 8 | Is Windows een voorbeeld van de fysieke laag? (ja of nee) | Nee | 1 | Vraag: "Kun je Windows aanraken?" Leg Windows naast de processor |
| 2 | 10 | Welke software praat met de opslagchip? | B (het besturingssysteem) | 2 | Speel slide 9 nog eens; de klas noemt de laag |
| 2b | 10 | Is WhatsApp een voorbeeld van de logische laag? (ja of nee) | Nee | 1 | Vraag: "Stuurt WhatsApp een onderdeel aan, of gebruikt de klant het?" |
| 3 | 12 | Een snellere processor: welke laag verandert? | A (de fysieke laag) | 3 | Slide 11: "Wat blijft hetzelfde?" |
| 4 | 13 | Pinautomaat nummer 5 en 3: welke laag? | Allebei logisch | 1 | Havo: begin opdracht 4 samen; vwo: slide 9 nog eens |

Wat een fout antwoord betekent:

- Moment 1, A: de leerling verwart de camera (onderdeel) met de camera-app (programma).
- Moment 1, B: de leerling rekent alle software tot de logische laag. Vraag: "Werkt de camera-app direct met de camera, of via iets anders?"
- Moment 1b, ja: de leerling rekent alle onderdelen van de computer tot de fysieke laag, ook software.
- Moment 2, A: de leerling slaat de logische laag over. Vraag: "Waar ging de vraag naartoe na Word?"
- Moment 2, C of D: de gebruiker praat alleen met de app; het scherm is een onderdeel, geen software.
- Moment 2b, ja: de leerling rekent alle software tot de logische laag.
- Moment 3, D: de leerling denkt dat alles meeverandert. Vraag: "Moet je WhatsApp opnieuw installeren?"
- Moment 4, F bij nummer 3: de leerling ziet "kaartlezer" en denkt aan het onderdeel.

**Slide 13, 6 minuten: werkblad opdracht 2.** Een pinautomaat in lagen.

1. Doe nummer 1 en 2 voor: "Een toetsenpaneel kan ik aanraken, dus fysiek." "Met het menu werkt de klant zelf: toepassing."
2. Nummer 3 en 4 samen: de klas zegt de laag, jij schrijft op het bord. Help met een vraag, niet met het antwoord: "Wat weet je nu al?"
3. Nummer 5 en 6 alleen. Daarna moment 4 op het wisbordje.

## Zelfstandig werken

**Slide 14, 10 minuten.** Begin pas als moment 3 en 4 goed gingen.

De slide zegt het al: havo maakt opdracht 3 en 4, vwo opdracht 3 en 5. De eerste twee minuten werkt iedereen alleen. Wie klaar is, begint aan opdracht 6; die is voor iedereen huiswerk.

| Opdracht | Inhoud | Havo | Vwo |
| --- | --- | --- | --- |
| 1 | Kaartjes in een stapel | samen | samen |
| 2 | Pinautomaat in lagen | samen | samen |
| 3 | Welke laag verandert? | in de les | in de les |
| 4 | De reis van een foto | in de les | overslaan |
| 5 | Waarom lagen handig zijn | extra | in de les |
| 6 | Een eigen apparaat in lagen | huiswerk | huiswerk |

Wie bij moment 3 of 4 fout had, maakt eerst met jou opdracht 2 af. Vraag tijdens het rondlopen "Wat is je volgende stap?" (opdracht 4) of "Hoe controleer je dat?" (opdracht 3).

## Afsluiting (exit-ticket)

**Slide 15, 4 minuten.** Vier vragen op een briefje met naam, inleveren bij de deur:

1. Noem een voorbeeld uit elke laag. (doel 1)
2. Word slaat een bestand op. Welke laag zit tussen Word en de opslagchip? (doel 2, de logische laag)
3. Je koopt meer opslag. Welke laag verandert? (doel 3, de fysieke laag)
4. Wat snap je nog niet helemaal?

Na de les: vraag 2 goed … %, vraag 1 en 3 goed … %. Heeft minder dan 80% vraag 2 goed, speel slide 9 dan aan het begin van E1.2 nog eens af.

**Slide 16.** Vooruitblik: we zagen de processor als blokje in de fysieke laag. Volgende les kijken we erin.

## Differentiatie havo/vwo

- **Havo:** indelen in lagen en de reis van een actie volgen (opdracht 3 en 4).
- **Vwo:** in opdracht 5 redeneren waarom lagen werken (de logische laag verbergt de verschillen) en wat ze kosten.
- **Sneller klaar:** opdracht 6.
- **Meer steun nodig:** doe opdracht 2 nog eens samen, met de woorden van slide 6 erbij.

## Misconcepties

| Begrip | Vaste term | In één zin | Voorbeeld | Geen voorbeeld |
| --- | --- | --- | --- | --- |
| Fysieke laag | fysieke laag | Alles wat je kunt aanraken | Processor, werkgeheugen, scherm | Windows |
| Logische laag | logische laag | De software die de onderdelen aanstuurt | Android, het stuurprogramma van de printer | WhatsApp |
| Toepassingslaag | toepassingslaag | De programma's waar de gebruiker zelf mee werkt | WhatsApp, een eigen Python-programma | De accu |

| Misconceptie | Herkennen | Voorkomen | Herstellen | Bron |
| --- | --- | --- | --- | --- |
| Software is één blok | Geen verschil tussen Windows en WhatsApp | De stapel eerst zelf laten leggen | "Heeft WhatsApp Windows nodig, of andersom?" | hypothese |
| Een app praat rechtstreeks met de hardware | Moment 2, A | Laat bij slide 9 eerst voorspellen | Slide 9: Word vraagt het besturingssysteem | hypothese |
| Een app en zijn onderdeel zijn hetzelfde | Moment 1, A | Vraag steeds: kun je het aanraken? | Camera en camera-app naast elkaar op het bord | hypothese |
| Een verandering in één laag verandert alles | Moment 3, D | Vraag bij slide 11 "wat blijft hetzelfde?" | Slide 11 nog eens | hypothese |
| Lagen zijn plekken in de computer | Zoekt de logische laag "ergens in" het apparaat | Noem lagen een manier van beschrijven | Lagen zijn een manier van kijken, geen plek | hypothese |

## Materiaal

- De [dia's](slides.md) en het [werkblad](werkblad.md), één per leerling.
- Per tweetal twaalf kaartjes, geknipt uit het werkblad (reken op vijf minuten knippen).
- Wisbordjes en stiften, briefjes voor het exit-ticket. Geen computer nodig.
- Op slide 5 en 9 klik je per stap; terugklikken werkt ook.
- Bron voor de drie lagen: examenprogramma informatica havo/vwo, subdomein E1 (examenblad.nl, examenjaar 2026), en SLO, Handreiking schoolexamen informatica havo/vwo, subdomein E1, https://www.slo.nl/handreikingen/havo-vwo/handreiking-se-info-hv/ (geraadpleegd 8 december 2026).
