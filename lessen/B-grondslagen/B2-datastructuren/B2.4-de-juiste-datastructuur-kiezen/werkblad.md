# Werkblad B2.4: De juiste datastructuur kiezen

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Bij opdracht 2 gebruik je deze kostentabel. Het zijn stappen bij **n = 10 000** elementen, geteld zoals in B2.1 en B2.3. De keten is de gekoppelde lijst van B2.1, met alleen een kop. De boom is een zoekboom in balans: hij heeft bij 10 000 knopen 14 niveaus. "Kan niet" betekent: de structuur heeft die bewerking niet.

| Bewerking | Rij | Keten | Boom |
| --- | --- | --- | --- |
| Zoeken op waarde | 10 000 | 10 000 | 14 |
| Opvragen op index | 1 | 10 000 | kan niet |
| Toevoegen, plek maakt niet uit | 1 | 2 | 15 |
| Voorin invoegen | 10 001 | 2 | kan niet |

Tupels en records staan niet in de tabel. Ze bewaren één ding met een vast aantal gegevens: een gegeven opvragen kost 1 stap, toevoegen kan niet.

Zo reken je een mix uit: per bewerking het aantal keer × de stappen per keer, dan optellen. De structuur met de minste stappen wint. Reken steeds met 10 000 elementen, ook als er elementen bij komen.

## Opdracht 1: samen kiezen

Per geval: wat is de vorm van de gegevens, welke bewerking komt het vaakst voor, en welke structuur kies je?

| Geval | Vorm | Vaakste bewerking | Structuur |
| --- | --- | --- | --- |
| Webwinkel: 20 000 keer per dag zoeken op productnummer, in 10 000 producten | veel producten met een nummer | zoeken op waarde | Zoekboom |
| Eén leerling met naam, klas en cijfer | | | |
| Toernooi met 8 teams in vaste volgorde, één keer doorlopen | | | |

Hoeveel stappen kost het webwinkelgeval met een rij? En met een zoekboom in balans?

## Opdracht 2: een mix uitrekenen

Reken voor elke mix de totalen uit en kruis de winnaar aan. Bij een "kan niet" schrijf je dat op.

**a.** Alarmlijst: 2000 keer toevoegen, 5 keer zoeken.

| | Rij | Keten | Boom |
| --- | --- | --- | --- |
| totaal | | | |

**b.** Chat met de nieuwste bovenaan: 3000 keer voorin invoegen, 100 keer opvragen op index.

| | Rij | Keten | Boom |
| --- | --- | --- | --- |
| totaal | | | |

**c.** (huiswerk) Scorebord: 10 000 keer opvragen op index, 20 keer toevoegen.

| | Rij | Keten | Boom |
| --- | --- | --- | --- |
| totaal | | | |

## Opdracht 3: de vorm van de gegevens

Noem bij elke situatie de vorm en kies een structuur uit: tupel, record, rij, keten, boom. Schrijf in een paar woorden waarom.

| Situatie | Vorm | Structuur | Waarom |
| --- | --- | --- | --- |
| a. De mappen op een schijf | | | |
| b. De plek van een school op de kaart: breedtegraad en lengtegraad | | | |
| c. Eén leerling met naam, klas en cijfer | | | |
| d. De top 10 van een hitlijst | | | |
| e. Een logboek van 10 000 regels waar steeds de nieuwste regel voorin komt | | | |
| f. Een telefoonboek van 10 000 namen waarin je vaak een nummer zoekt | | | |

## Opdracht 4: elegant (huiswerk)

Een school bewaart van elke leerling de naam, de klas en het cijfer. Sam zit in 4a en heeft een 7.

**a.** (schrijven) Bewaar Sam op drie manieren in Python: als rij `["Sam", "4a", 7]`, als tupel `("Sam", "4a", 7)` en als record, een dictionary met de velden `naam`, `klas` en `cijfer`.

**b.** (uitleggen) Je wilt het cijfer van Sam. Schrijf per manier op wat je typt. Welke manier laat het best zien wat de 7 is? Wat gaat er mis als iemand de volgorde in de rij verandert? Wat doet Python bij het tupel als je het cijfer probeert te veranderen met `sam[2] = 8`, en waarom kan dat handig zijn?

**c.** (schrijven) Bewaar deze gegevens in Python in de structuur die het best past, en test met `print`:
1. de top 3 van je favoriete nummers, in volgorde;
2. de plek (4, 7) op een raster van een spel;
3. de mappen Documenten met daarin School en Foto's, en in School de mappen Informatica en Wiskunde.

Zeg bij elk waarom je die structuur koos.

## Opdracht 5: de zoekboom onder de loep (vwo)

Een zoekboom in balans is snel. Maar hij heeft een zwakke plek, en er is een andere manier om snel te zoeken: een gesorteerde rij met binair zoeken (B1.3). Bij 10 000 elementen:

| Bewerking | Gesorteerde rij | Zoekboom, scheef |
| --- | --- | --- |
| Zoeken op waarde | 14 | 10 000 |
| Toevoegen op de goede plek | 10 015 | 10 001 |

De gesorteerde rij zoekt met binair zoeken: hoogstens ⌊log₂ 10 000⌋ + 1 = 14 stappen. Toevoegen is eerst de plek zoeken (14 stappen) en dan in het ergste geval 10 000 keer opschuiven en 1 keer neerzetten: 10 015 stappen. Een scheve zoekboom is een keten geworden: zoeken kost hoogstens 10 000 stappen, toevoegen 10 000 knopen bekijken en 1 maken (B2.3).

**a.** Reken het telefoonboek van duel 1 uit voor de gesorteerde rij en voor de scheve zoekboom: 1000 keer zoeken, 10 keer toevoegen. Zet de vijf totalen op volgorde (de les gaf: boom in balans 14 150, rij 10 000 010, keten 10 000 020).

**b.** (huiswerk) Stel dat je z keer zoekt en t keer toevoegt. Schrijf het totaal op voor de gewone rij en voor de gesorteerde rij. Bij welke verhouding tussen z en t wint de gesorteerde rij?

**c.** (huiswerk) Je voegt de getallen 1, 2, 3, 4, 5 in die volgorde toe aan een lege zoekboom. Teken de boom. Hoeveel stappen kost het zoeken naar de 5? Wat is dus de zwakke plek van de zoekboom, en wat kun je doen om hem te vermijden?

## Opdracht 6: extra

Verzin drie klussen, elk een mix van twee of drie bewerkingen uit de kostentabel: één waarbij de rij wint, één waarbij de keten wint en één waarbij de boom wint. Reken ze alle drie uit. Bedenk bij elke mix een situatie waarin hij echt voorkomt.
