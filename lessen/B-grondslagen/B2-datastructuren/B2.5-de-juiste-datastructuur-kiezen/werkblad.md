# Werkblad B2.5: De juiste datastructuur kiezen

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Bij alle opdrachten gebruik je deze kostentabel. Het zijn stappen bij **n = 10 000** elementen, geteld zoals in B2.1. De keten is de gekoppelde lijst van B2.1, met alleen een kop. "Kan niet" betekent: de structuur heeft die bewerking niet.

| Bewerking | Lijst | Keten | Dictionary |
| --- | --- | --- | --- |
| Zoeken op naam | 10 000 | 10 000 | 1 |
| Opvragen op index | 1 | 10 000 | kan niet |
| Toevoegen, plek maakt niet uit | 1 | 2 | 1 |
| Voorin invoegen | 10 001 | 2 | kan niet |

Zo reken je een mix uit: per bewerking het aantal keer × de stappen per keer, dan optellen. De structuur met de minste stappen wint. Reken steeds met 10 000 elementen, ook als er elementen bij komen.

## Opdracht 1: samen kiezen

Per geval: wat is de vorm van de gegevens, welke bewerking komt het vaakst voor, en welke structuur kies je?

| Geval | Vorm | Vaakste bewerking | Structuur |
| --- | --- | --- | --- |
| Webwinkel: 20 000 keer per dag zoeken op productnummer | naam met waarde | zoeken op naam | Dictionary |
| Telefoon: het nieuwste venster ligt bovenop en de terugknop sluit het bovenste | | | |
| Toernooi met 8 teams in vaste volgorde, één keer doorlopen | | | |

Hoeveel stappen kost het webwinkelgeval met een lijst? En met een dictionary?

## Opdracht 2: een mix uitrekenen

Reken voor elke mix de totalen uit en kruis de winnaar aan. Bij een "kan niet" schrijf je dat op.

**a.** Alarmlijst: 2000 keer toevoegen, 5 keer zoeken.

| | Lijst | Keten | Dictionary |
| --- | --- | --- | --- |
| totaal | | | |

**b.** Chat met de nieuwste bovenaan: 3000 keer voorin invoegen, 100 keer opvragen op index.

| | Lijst | Keten | Dictionary |
| --- | --- | --- | --- |
| totaal | | | |

**c.** (huiswerk) Scorebord: 10 000 keer opvragen op index, 20 keer toevoegen.

| | Lijst | Keten | Dictionary |
| --- | --- | --- | --- |
| totaal | | | |

## Opdracht 3: de vorm van de gegevens

Noem bij elke situatie de vorm en kies een structuur uit: lijst, dictionary, stapel, wachtrij, boom, graaf. Schrijf in een paar woorden waarom.

| Situatie | Vorm | Structuur | Waarom |
| --- | --- | --- | --- |
| a. De mappen op een schijf | | | |
| b. Wie bevriend is met wie op een sociaal netwerk | | | |
| c. Printopdrachten die één voor één worden afgehandeld | | | |
| d. "Ongedaan maken" in een tekstverwerker | | | |
| e. Een woordenboek Nederlands naar Engels | | | |
| f. De top 10 van een hitlijst | | | |

## Opdracht 4: elegant (huiswerk)

Een school wil per dag de lessen van een klas bewaren: maandag informatica en wiskunde, dinsdag Nederlands, woensdag gym en informatica.

**a.** (schrijven) Bewaar dit op twee manieren in Python: met twee lijsten naast elkaar (de dagen en de lessen per dag), en met één dictionary.

**b.** (uitleggen) Je wilt de lessen van dinsdag opvragen. Beschrijf per manier wat je doet. Welke manier is korter? Wat gaat er mis als iemand in de lijst met dagen twee dagen omwisselt?

**c.** (schrijven) Bewaar deze gegevens in Python in de structuur die het best past, en test met `print`:
1. de top 3 van je favoriete nummers, in volgorde;
2. de cijfers van Sam (7), Noor (9) en Daan (6);
3. het spoornet: Utrecht heeft een verbinding met Amersfoort, Arnhem en Gouda, en elk van die drie heeft alleen een verbinding met Utrecht.

Zeg bij elk waarom je die structuur koos.

## Opdracht 5: twee structuren erbij (vwo)

Twee structuren die je kent staan niet in de kostentabel. Bij 10 000 elementen:

| Bewerking | Gesorteerde lijst | Zoekboom in balans |
| --- | --- | --- |
| Zoeken op naam | 14 | 14 |
| Toevoegen op de goede plek | 10 015 | 15 |

De gesorteerde lijst zoekt met binair zoeken (B1.3): hoogstens ⌊log₂ 10 000⌋ + 1 = 14 stappen. Toevoegen is eerst de plek zoeken (14 stappen) en dan in het ergste geval 10 000 keer opschuiven en 1 keer neerzetten: 10 015 stappen, geteld zoals in B2.3. Een zoekboom in balans met 10 000 knopen heeft 14 niveaus: zoeken kost hoogstens 14 stappen, toevoegen 14 knopen bekijken en 1 knoop maken (B2.3).

**a.** Reken het telefoonboek van duel 1 uit voor de gesorteerde lijst en voor de zoekboom in balans: 1000 keer zoeken, 10 keer toevoegen. Zet de vijf totalen op volgorde (de les gaf: dictionary 1010, lijst 10 000 010, keten 10 000 020).

**b.** (huiswerk) Stel dat je z keer zoekt en t keer toevoegt. Schrijf het totaal op voor de gewone lijst en voor de gesorteerde lijst. Bij welke verhouding tussen z en t wint de gesorteerde lijst?

**c.** (huiswerk) De dictionary zoekt nog sneller dan de gesorteerde lijst en de zoekboom. Geef een bewerking die zij wel kunnen en de dictionary niet. En wat is de zwakke plek van de zoekboom (B2.3)?

## Opdracht 6: extra

Verzin drie klussen, elk een mix van twee of drie bewerkingen uit de kostentabel: één waarbij de lijst wint, één waarbij de keten wint en één waarbij de dictionary wint. Reken ze alle drie uit. Bedenk bij elke mix een situatie waarin hij echt voorkomt.
