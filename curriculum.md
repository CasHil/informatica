# Curriculumkaart informatica havo/vwo

Deze kaart verdeelt het hele examenprogramma informatica (havo en vwo, sinds 2019) over lessen van 50 minuten. Elke les krijgt een eigen map met deck, lesplan, werkblad en antwoorden volgens [lesmodel.md](lesmodel.md).

Een les waarvan de titel een link is, is gebouwd. Lessen zonder link moeten nog gemaakt worden. `python3 scripts/status.py` werkt de links bij.

## Bronnen

- Examenprogramma informatica havo/vwo, examenblad.nl (examenjaar 2026), geraadpleegd op 6 december 2026: <https://www.examenblad.nl/2026/vwo/vakken/exacte-vakken/informatica-vwo>
- SLO, Handreiking schoolexamen informatica havo/vwo, geraadpleegd op 6 december 2026: <https://www.slo.nl/handreikingen/havo-vwo/handreiking-se-info-hv/>
- Voorbeeldmodules voor de keuzethema's: <https://ieni.github.io/inf2019/>

Wat daaruit volgt:

- Informatica heeft **geen centraal examen**. Het hele vak wordt afgesloten met het schoolexamen. Er is daarom geen syllabus van het CvTE; het examenprogramma en de SLO-handreiking zijn de norm.
- **Kernprogramma** (verplicht voor iedereen): domein A Vaardigheden en de domeinen B tot en met F.
- **Keuzethema's**: domeinen G tot en met R. **Havo** doet er twee: één uit G tot en met N en één uit O tot en met R. **Vwo** doet er vier, met minstens één uit elke groep.
- **Havo en vwo** hebben bijna dezelfde eindtermen. De verschillen: vwo doet twee keuzethema's meer, A4 vraagt van vwo dat ze het eigen handelen kritisch analyseren aan de hand van ethische dilemma's, A6 voegt wetenschappelijke contexten toe, en bij G1 is de vwo-eindterm zwaarder (exponentieel tegenover polynomiaal). In de handreiking staan G3 Logica en H3 Linked data cursief; deze kaart behandelt ze als vwo-stof. **[open: per keuzedomein in de pdf van het examenprogramma nalopen welke subdomeinen alleen voor vwo gelden; de pdf was vanuit deze sessie niet letterlijk te lezen]**
- De eindtermen zijn globaal geformuleerd. De indeling in lessen hieronder is een eigen uitwerking, geen voorschrift.

## Uren

| | Havo | Vwo |
| --- | --- | --- |
| Studielast van het vak | 320 SLU | 440 SLU |
| Kernprogramma in deze kaart | 107 lessen | 114 lessen |
| Keuzethema's in deze kaart | 2 × 10 lessen | 4 × 12 lessen |
| Totaal aantal lessen voor één leerling | 127 | 162 |

De studielast is contacttijd plus zelfstudie. 127 lessen van 50 minuten is ongeveer 106 klokuren; de rest van de 320 SLU is huiswerk, practicum en het eindproject buiten de les. Voor vwo is 162 lessen ongeveer 135 klokuren van de 440. **[open: aantal contacturen per week en per leerjaar verschilt per school; de kaart gaat uit van 2 à 3 lessen per week]**

Alle twaalf keuzethema's worden uitgewerkt, zodat een school kan kiezen. Samen met de kern zijn dat **258 lessen**.

## Lescodes

Een lescode is het subdomein plus een volgnummer: `B1.3` is de derde les van subdomein B1. Twee reeksen hebben geen subdomein uit het examenprogramma: `S` (start) en `P` (eindproject). Domein A heeft geen eigen lessen; de vaardigheden zitten in de lessen van B tot en met R en in het project. De kolom "A" laat zien waar.

## Voorgestelde volgorde

| Periode | Havo | Vwo |
| --- | --- | --- |
| Leerjaar 4, eerste helft | S, D1.1 tot en met D1.18 | idem |
| Leerjaar 4, tweede helft | D2, C, B1 | idem |
| Leerjaar 5, eerste helft | B2 tot en met B4, E, F | idem, plus de vwo-lessen van D en B |
| Leerjaar 5, tweede helft | Eindproject P, twee keuzethema's | Eindproject P, twee keuzethema's |
| Leerjaar 6 | | twee keuzethema's |

Programmeren staat vooraan omdat B, C5 en de meeste keuzethema's erop bouwen.

## Kernprogramma

### S: Start (2 lessen)

| Code | Les | Eindtermen | Niveau |
| --- | --- | --- | --- |
| S.1 | [Wat is informatica? Een probleem oplossen zonder computer](lessen/S-start/S-start/S.1-wat-is-informatica/lesplan.md) | A2 | hv |
| S.2 | [Van probleem naar stappenplan](lessen/S-start/S-start/S.2-van-probleem-naar-stappenplan/lesplan.md) | A2, B1 | hv |

### D: Programmeren (havo 31 lessen, vwo 34)

Eindtermen: **D1 Ontwikkelen** (programmacomponenten ontwikkelen in een imperatieve taal, met abstractie, zo gestructureerd dat anderen ze kunnen begrijpen en beoordelen) en **D2 Inspecteren en aanpassen** (structuur en werking van gegeven componenten uitleggen en ze aanpassen na evaluatie of veranderde eisen). Taal: Python.

| Code | Les | Eindtermen | Niveau |
| --- | --- | --- | --- |
| D1.1 | [Je eerste programma: opdrachten in volgorde](lessen/D-programmeren/D1-ontwikkelen/D1.1-eerste-programma/lesplan.md) | D1, A5 | hv |
| D1.2 | [Variabelen: een naam voor een waarde](lessen/D-programmeren/D1-ontwikkelen/D1.2-variabelen/lesplan.md) | D1 | hv |
| D1.3 | [Invoer en datatypes](lessen/D-programmeren/D1-ontwikkelen/D1.3-invoer-en-datatypes/lesplan.md) | D1 | hv |
| D1.4 | [Rekenen en expressies](lessen/D-programmeren/D1-ontwikkelen/D1.4-rekenen-en-expressies/lesplan.md) | D1 | hv |
| D1.5 | [Keuzes maken met if en else](lessen/D-programmeren/D1-ontwikkelen/D1.5-if-en-else/lesplan.md) | D1 | hv |
| D1.6 | [Meer keuzes: elif, and, or, not](lessen/D-programmeren/D1-ontwikkelen/D1.6-elif-en-logische-operatoren/lesplan.md) | D1 | hv |
| D1.7 | [Herhalen met while](lessen/D-programmeren/D1-ontwikkelen/D1.7-while/lesplan.md) | D1 | hv |
| D1.8 | [Herhalen met for en range](lessen/D-programmeren/D1-ontwikkelen/D1.8-for-en-range/lesplan.md) | D1 | hv |
| D1.9 | [Practicum: lussen en keuzes in één spel](lessen/D-programmeren/D1-ontwikkelen/D1.9-practicum-raadspel/lesplan.md) | D1, A1 | hv |
| D1.10 | [Functies: een stuk code een naam geven](lessen/D-programmeren/D1-ontwikkelen/D1.10-functies/lesplan.md) | D1 | hv |
| D1.11 | [Parameters en return](lessen/D-programmeren/D1-ontwikkelen/D1.11-parameters-en-return/lesplan.md) | D1 | hv |
| D1.12 | [Wat een functie wel en niet kan zien (scope)](lessen/D-programmeren/D1-ontwikkelen/D1.12-scope/lesplan.md) | D1 | hv |
| D1.13 | [Lijsten: veel waarden onder één naam](lessen/D-programmeren/D1-ontwikkelen/D1.13-lijsten/lesplan.md) | D1, B2, C3 | hv |
| D1.14 | [Door een lijst lopen](lessen/D-programmeren/D1-ontwikkelen/D1.14-door-een-lijst-lopen/lesplan.md) | D1 | hv |
| D1.15 | [Tekst als rij tekens](lessen/D-programmeren/D1-ontwikkelen/D1.15-tekst-als-rij-tekens/lesplan.md) | D1, C3 | hv |
| D1.16 | [Dictionaries: opzoeken op naam](lessen/D-programmeren/D1-ontwikkelen/D1.16-dictionaries/lesplan.md) | D1, B2, C3 | hv |
| D1.17 | [Structuren in elkaar: een lijst van dictionaries](lessen/D-programmeren/D1-ontwikkelen/D1.17-lijst-van-dictionaries/lesplan.md) | D1, C3 | hv |
| D1.18 | [Bestanden lezen en schrijven](lessen/D-programmeren/D1-ontwikkelen/D1.18-bestanden/lesplan.md) | D1 | hv |
| D1.19 | [Een groot probleem opdelen](lessen/D-programmeren/D1-ontwikkelen/D1.19-probleem-opdelen/lesplan.md) | D1, A1 | hv |
| D1.20 | [Leesbare code: namen, commentaar, opbouw](lessen/D-programmeren/D1-ontwikkelen/D1.20-leesbare-code/lesplan.md) | D1 | hv |
| D1.21 | [Bibliotheken gebruiken](lessen/D-programmeren/D1-ontwikkelen/D1.21-bibliotheken/lesplan.md) | D1, A5 | hv |
| D1.22 | [Practicum eigen programma: idee, eisen en ontwerp](lessen/D-programmeren/D1-ontwikkelen/D1.22-practicum-idee-en-ontwerp/lesplan.md) | D1, A1, A3 | hv |
| D1.23 | [Practicum eigen programma: de kern bouwen en testen](lessen/D-programmeren/D1-ontwikkelen/D1.23-practicum-kern-bouwen/lesplan.md) | D1, A1, A3 | hv |
| D1.24 | [Practicum eigen programma: uitbreiden en opknappen](lessen/D-programmeren/D1-ontwikkelen/D1.24-practicum-uitbreiden/lesplan.md) | D1, A1, A3 | hv |
| D1.25 | [Practicum eigen programma: afronden, presenteren en terugkijken](lessen/D-programmeren/D1-ontwikkelen/D1.25-practicum-afronden/lesplan.md) | D1, A1, A3 | hv |
| D1.26 | [Klassen en objecten](lessen/D-programmeren/D1-ontwikkelen/D1.26-klassen-en-objecten/lesplan.md) | D1 | v |
| D1.27 | [Objecten laten samenwerken](lessen/D-programmeren/D1-ontwikkelen/D1.27-objecten-laten-samenwerken/lesplan.md) | D1 | v |
| D1.28 | [Recursie: een functie die zichzelf aanroept](lessen/D-programmeren/D1-ontwikkelen/D1.28-recursie/lesplan.md) | D1, B1 | v |
| D2.1 | [Code lezen: voorspel de uitvoer](lessen/D-programmeren/D2-inspecteren/D2.1-code-lezen/lesplan.md) | D2 | hv |
| D2.2 | [Debuggen: soorten fouten en een aanpak](lessen/D-programmeren/D2-inspecteren/D2.2-debuggen/lesplan.md) | D2 | hv |
| D2.3 | [Testen: testgevallen en randen](lessen/D-programmeren/D2-inspecteren/D2.3-testen/lesplan.md) | D2 | hv |
| D2.4 | [Andermans code aanpassen](lessen/D-programmeren/D2-inspecteren/D2.4-andermans-code-aanpassen/lesplan.md) | D2 | hv |
| D2.5 | [Herschrijven: zelfde gedrag, betere code](lessen/D-programmeren/D2-inspecteren/D2.5-herschrijven/lesplan.md) | D2 | hv |
| D2.6 | [Elkaars code beoordelen](lessen/D-programmeren/D2-inspecteren/D2.6-elkaars-code-beoordelen/lesplan.md) | D2, A3 | hv |

### B: Grondslagen (havo 22 lessen, vwo 26)

Eindtermen: **B1 Algoritmen** (een oplossingsrichting uitwerken tot een algoritme, standaardalgoritmen herkennen en gebruiken, correctheid en efficiëntie onderzoeken), **B2 Datastructuren** (abstracte datastructuren vergelijken op elegantie en efficiëntie), **B3 Automaten** (eindige automaten gebruiken om algoritmen te karakteriseren), **B4 Grammatica's** (grammatica's gebruiken om talen te beschrijven).

| Code | Les | Eindtermen | Niveau |
| --- | --- | --- | --- |
| B1.1 | [Wat is een algoritme?](lessen/B-grondslagen/B1-algoritmen/B1.1-wat-is-een-algoritme/lesplan.md) | B1 | hv |
| B1.2 | [Lineair zoeken](lessen/B-grondslagen/B1-algoritmen/B1.2-lineair-zoeken/lesplan.md) | B1 | hv |
| B1.3 | [Binair zoeken](lessen/B-grondslagen/B1-algoritmen/B1.3-binair-zoeken/lesplan.md) | B1, D2 | hv |
| B1.4 | [Sorteren: waarom en hoe](lessen/B-grondslagen/B1-algoritmen/B1.4-sorteren-waarom-en-hoe/lesplan.md) | B1 | hv |
| B1.5 | [Twee sorteeralgoritmen vergelijken](lessen/B-grondslagen/B1-algoritmen/B1.5-twee-sorteeralgoritmen-vergelijken/lesplan.md) | B1 | hv |
| B1.6 | [Verdeel en heers: merge sort](lessen/B-grondslagen/B1-algoritmen/B1.6-merge-sort/lesplan.md) | B1 | hv |
| B1.7 | [Efficiëntie: stappen tellen](lessen/B-grondslagen/B1-algoritmen/B1.7-efficientie-stappen-tellen/lesplan.md) | B1 | hv |
| B1.8 | [Correctheid: klopt het altijd?](lessen/B-grondslagen/B1-algoritmen/B1.8-correctheid/lesplan.md) | B1 | hv |
| B1.9 | [De kortste route: een algoritme op een graaf](lessen/B-grondslagen/B1-algoritmen/B1.9-de-kortste-route/lesplan.md) | B1, B2 | hv |
| B1.10 | [Groei vergelijken: van lineair tot exponentieel](lessen/B-grondslagen/B1-algoritmen/B1.10-groei-vergelijken/lesplan.md) | B1 | v |
| B2.1 | [Rij of keten: array en gekoppelde lijst](lessen/B-grondslagen/B2-datastructuren/B2.1-rij-of-keten/lesplan.md) | B2 | hv |
| B2.2 | [Stapel en wachtrij](lessen/B-grondslagen/B2-datastructuren/B2.2-stapel-en-wachtrij/lesplan.md) | B2 | hv |
| B2.3 | [Bomen](lessen/B-grondslagen/B2-datastructuren/B2.3-bomen/lesplan.md) | B2 | hv |
| B2.4 | [Grafen](lessen/B-grondslagen/B2-datastructuren/B2.4-grafen/lesplan.md) | B2 | hv |
| B2.5 | [De juiste datastructuur kiezen](lessen/B-grondslagen/B2-datastructuren/B2.5-de-juiste-datastructuur-kiezen/lesplan.md) | B2, C3 | hv |
| B2.6 | [De hashtabel: direct op de goede plek](lessen/B-grondslagen/B2-datastructuren/B2.6-de-hashtabel/lesplan.md) | B2 | v |
| B3.1 | [Toestanden en overgangen](lessen/B-grondslagen/B3-automaten/B3.1-toestanden-en-overgangen/lesplan.md) | B3 | hv |
| B3.2 | [Eindige automaten tekenen en lezen](lessen/B-grondslagen/B3-automaten/B3.2-eindige-automaten-tekenen-en-lezen/lesplan.md) | B3 | hv |
| B3.3 | [Automaten die invoer herkennen](lessen/B-grondslagen/B3-automaten/B3.3-automaten-die-invoer-herkennen/lesplan.md) | B3 | hv |
| B3.4 | [Van automaat naar programma](lessen/B-grondslagen/B3-automaten/B3.4-van-automaat-naar-programma/lesplan.md) | B3, D1 | hv |
| B3.5 | [Wat een eindige automaat niet kan](lessen/B-grondslagen/B3-automaten/B3.5-wat-een-automaat-niet-kan/lesplan.md) | B3 | v |
| B4.1 | [Een taal met regels: wat is een grammatica?](lessen/B-grondslagen/B4-grammaticas/B4.1-een-taal-met-regels/lesplan.md) | B4 | hv |
| B4.2 | [Afleiden en ontleedbomen](lessen/B-grondslagen/B4-grammaticas/B4.2-afleiden-en-ontleedbomen/lesplan.md) | B4 | hv |
| B4.3 | [Syntaxdiagrammen en BNF](lessen/B-grondslagen/B4-grammaticas/B4.3-syntaxdiagrammen-en-bnf/lesplan.md) | B4 | hv |
| B4.4 | [Reguliere expressies](lessen/B-grondslagen/B4-grammaticas/B4.4-reguliere-expressies/lesplan.md) | B4, B3 | hv |
| B4.5 | [Grammatica en automaat: twee kanten van één taal](lessen/B-grondslagen/B4-grammaticas/B4.5-grammatica-en-automaat/lesplan.md) | B4, B3 | v |

### C: Informatie (18 lessen)

Eindtermen: **C1 Doelstellingen** (doelen van informatie- en gegevensverwerking onderscheiden), **C2 Identificeren** (informatie en gegevens herkennen in contexten), **C3 Representeren** (gegevens representeren in een geschikte datastructuur en representaties vergelijken), **C4 Standaardrepresentaties** (standaardrepresentaties van getallen en media gebruiken en aan elkaar relateren), **C5 Gestructureerde data** (een informatiebehoefte vertalen in een zoekopdracht).

| Code | Les | Eindtermen | Niveau |
| --- | --- | --- | --- |
| C1.1 | [Gegevens, informatie en waarvoor je ze verwerkt](lessen/C-informatie/C1-doelstellingen/C1.1-gegevens-informatie-en-doelen/lesplan.md) | C1 | hv |
| C2.1 | [Welke gegevens zitten er in deze situatie?](lessen/C-informatie/C2-identificeren/C2.1-welke-gegevens-zitten-erin/lesplan.md) | C2, A6 | hv |
| C3.1 | [Dezelfde gegevens, andere vorm](lessen/C-informatie/C3-representeren/C3.1-dezelfde-gegevens-andere-vorm/lesplan.md) | C3 | hv |
| C3.2 | [Representaties vergelijken](lessen/C-informatie/C3-representeren/C3.2-representaties-vergelijken/lesplan.md) | C3, B2 | hv |
| C4.1 | [Tellen met twee cijfers](lessen/C-informatie/C4-standaardrepresentaties/C4.1-tellen-met-twee-cijfers/lesplan.md) | C4 | hv |
| C4.2 | [Hexadecimaal en omrekenen](lessen/C-informatie/C4-standaardrepresentaties/C4.2-hexadecimaal-en-omrekenen/lesplan.md) | C4 | hv |
| C4.3 | [Negatieve getallen en kommagetallen](lessen/C-informatie/C4-standaardrepresentaties/C4.3-negatieve-getallen-en-kommagetallen/lesplan.md) | C4 | hv |
| C4.4 | [Tekst: van ASCII tot Unicode](lessen/C-informatie/C4-standaardrepresentaties/C4.4-tekst-van-ascii-tot-unicode/lesplan.md) | C4 | hv |
| C4.5 | [Beeld: pixels en kleur](lessen/C-informatie/C4-standaardrepresentaties/C4.5-beeld-pixels-en-kleur/lesplan.md) | C4 | hv |
| C4.6 | [Geluid: meten wat je hoort](lessen/C-informatie/C4-standaardrepresentaties/C4.6-geluid-meten-wat-je-hoort/lesplan.md) | C4 | hv |
| C4.7 | [Compressie: kleiner zonder verlies, en met](lessen/C-informatie/C4-standaardrepresentaties/C4.7-compressie/lesplan.md) | C4 | hv |
| C4.8 | [Fouten ontdekken en herstellen](lessen/C-informatie/C4-standaardrepresentaties/C4.8-fouten-ontdekken-en-herstellen/lesplan.md) | C4 | hv |
| C5.1 | [Tabellen en hun verbanden](lessen/C-informatie/C5-gestructureerde-data/C5.1-tabellen-en-verbanden/lesplan.md) | C5, C3 | hv |
| C5.2 | [Vragen stellen met SELECT en WHERE](lessen/C-informatie/C5-gestructureerde-data/C5.2-select-en-where/lesplan.md) | C5 | hv |
| C5.3 | [Sorteren, tellen en groeperen](lessen/C-informatie/C5-gestructureerde-data/C5.3-sorteren-tellen-groeperen/lesplan.md) | C5 | hv |
| C5.4 | [Tabellen combineren met JOIN](lessen/C-informatie/C5-gestructureerde-data/C5.4-tabellen-combineren-met-join/lesplan.md) | C5 | hv |
| C5.5 | [Practicum: van vraag naar query](lessen/C-informatie/C5-gestructureerde-data/C5.5-practicum-van-vraag-naar-query/lesplan.md) | C5, C1 | hv |
| C5.6 | [Gestructureerde data buiten de database: CSV, JSON, XML](lessen/C-informatie/C5-gestructureerde-data/C5.6-csv-json-xml/lesplan.md) | C5, C3 | hv |

### E: Architectuur (12 lessen)

Eindtermen: **E1 Decompositie** (structuur en werking van digitale artefacten uitleggen met de lagen fysiek, logisch en toepassing, hun componenten en de interactie daartussen) en **E2 Security** (enkele bedreigingen en veelgebruikte technische maatregelen benoemen en relateren aan architectuurelementen).

| Code | Les | Eindtermen | Niveau |
| --- | --- | --- | --- |
| E1.1 | [Een computer in lagen](lessen/E-architectuur/E1-decompositie/E1.1-een-computer-in-lagen/lesplan.md) | E1 | hv |
| E1.2 | [Processor en geheugen](lessen/E-architectuur/E1-decompositie/E1.2-processor-en-geheugen/lesplan.md) | E1 | hv |
| E1.3 | [Ophalen en uitvoeren: de processor stap voor stap](lessen/E-architectuur/E1-decompositie/E1.3-ophalen-en-uitvoeren/lesplan.md) | E1 | hv |
| E1.4 | [Het besturingssysteem](lessen/E-architectuur/E1-decompositie/E1.4-het-besturingssysteem/lesplan.md) | E1 | hv |
| E1.5 | [Van broncode naar machinecode](lessen/E-architectuur/E1-decompositie/E1.5-van-broncode-naar-machinecode/lesplan.md) | E1 | hv |
| E1.6 | [Hoe komt een bericht aan? Pakketjes en lagen](lessen/E-architectuur/E1-decompositie/E1.6-pakketjes-en-lagen/lesplan.md) | E1 | hv |
| E1.7 | [Het internet: adressen, namen en routes](lessen/E-architectuur/E1-decompositie/E1.7-adressen-namen-en-routes/lesplan.md) | E1 | hv |
| E1.8 | [Het web: client, server en HTTP](lessen/E-architectuur/E1-decompositie/E1.8-het-web-client-server-http/lesplan.md) | E1 | hv |
| E1.9 | [Een app ontleden in lagen](lessen/E-architectuur/E1-decompositie/E1.9-een-app-ontleden-in-lagen/lesplan.md) | E1, A2 | hv |
| E2.1 | [Wat kan er misgaan? Bedreigingen](lessen/E-architectuur/E2-security/E2.1-wat-kan-er-misgaan/lesplan.md) | E2 | hv |
| E2.2 | [Versleuteling](lessen/E-architectuur/E2-security/E2.2-versleuteling/lesplan.md) | E2 | hv |
| E2.3 | [Wachtwoorden, hashes en andere technische maatregelen](lessen/E-architectuur/E2-security/E2.3-wachtwoorden-hashes-maatregelen/lesplan.md) | E2 | hv |

### F: Interactie (10 lessen)

Eindtermen: **F1 Usability** (gebruikersinterfaces evalueren met heuristieken en vuistregels van goed ontwerp toepassen), **F2 Maatschappelijke aspecten** (de invloed op sociale interactie en persoonlijke levenssfeer herkennen en in historisch perspectief plaatsen), **F3 Privacy** (redeneren over de gevolgen voor persoonlijke vrijheid), **F4 Security** (bedreigingen en socio-technische maatregelen benoemen en relateren aan sociale en menselijke factoren).

| Code | Les | Eindtermen | Niveau |
| --- | --- | --- | --- |
| F1.1 | [Goed en slecht ontwerp herkennen](lessen/F-interactie/F1-usability/F1.1-goed-en-slecht-ontwerp/lesplan.md) | F1 | hv |
| F1.2 | [Tien vuistregels voor een interface](lessen/F-interactie/F1-usability/F1.2-tien-vuistregels/lesplan.md) | F1 | hv |
| F1.3 | [Een interface beoordelen en verbeteren](lessen/F-interactie/F1-usability/F1.3-interface-beoordelen/lesplan.md) | F1, A1 | hv |
| F2.1 | [Hoe techniek ons contact veranderde](lessen/F-interactie/F2-maatschappelijke-aspecten/F2.1-hoe-techniek-ons-contact-veranderde/lesplan.md) | F2 | hv |
| F2.2 | [Aandacht, algoritmen en sociale media](lessen/F-interactie/F2-maatschappelijke-aspecten/F2.2-aandacht-algoritmen-en-sociale-media/lesplan.md) | F2, A4 | hv |
| F3.1 | [Wat weten ze van jou?](lessen/F-interactie/F3-privacy/F3.1-wat-weten-ze-van-jou/lesplan.md) | F3 | hv |
| F3.2 | [Jouw rechten: de AVG](lessen/F-interactie/F3-privacy/F3.2-jouw-rechten-de-avg/lesplan.md) | F3 | hv |
| F3.3 | [Gemak tegen vrijheid: een dilemma](lessen/F-interactie/F3-privacy/F3.3-gemak-tegen-vrijheid/lesplan.md) | F3, A4 | hv (vwo: ethische analyse) |
| F4.1 | [De mens als zwakke plek: social engineering](lessen/F-interactie/F4-security/F4.1-de-mens-als-zwakke-plek/lesplan.md) | F4 | hv |
| F4.2 | [Afspraken en gewoontes als beveiliging](lessen/F-interactie/F4-security/F4.2-afspraken-en-gewoontes/lesplan.md) | F4, E2 | hv |

### P: Eindproject kern (12 lessen)

Hier komen de vaardigheden van domein A samen: **A1** ontwerpen en ontwikkelen, **A2** informatica als perspectief, **A3** samenwerken en interdisciplinariteit, **A4** ethisch handelen, **A5** informatica-instrumentarium, **A6** werken in contexten.

| Code | Les | Eindtermen | Niveau |
| --- | --- | --- | --- |
| P.1 | Een kans zien: voor wie maak je wat? | A1, A6 | hv |
| P.2 | Eisen opstellen | A1 | hv |
| P.3 | Ontwerpen voor je bouwt | A1 | hv |
| P.4 | Samenwerken: taken, planning en versiebeheer | A3, A5 | hv |
| P.5 tot P.9 | Bouwen in rondes, met een tussentijdse demo | A1, A3, D1, D2 | hv |
| P.10 | Testen met echte gebruikers | A1, F1 | hv |
| P.11 | Presenteren en opleveren | A1, A3 | hv |
| P.12 | Terugkijken: wat heb je gemaakt en wat doet het met mensen? | A4, A2 | hv (vwo: ethisch dilemma en wetenschappelijke context) |

## Keuzethema's

Elk thema heeft 10 lessen voor havo en vwo en 2 verdiepende lessen voor vwo (les 11 en 12). Les 9 en 10 zijn steeds een practicum of een kleine eindopdracht waarmee het thema voor het schoolexamen kan worden afgesloten.

### Groep 1: G tot en met N

#### G: Algoritmiek, berekenbaarheid en logica

Eindtermen: **G1 Complexiteit van algoritmen** (havo: complexiteit van gegeven algoritmen vergelijken en klassieke moeilijke problemen herkennen; vwo: het verschil tussen exponentiële en polynomiale complexiteit uitleggen), **G2 Berekenbaarheid** (berekeningen op verschillende abstractieniveaus karakteriseren, klassieke onberekenbare problemen herkennen), **G3 Logica** (eigenschappen van digitale artefacten uitdrukken in logische formules).

| Code | Les | Niveau |
| --- | --- | --- |
| G1.1 | Hoe hard groeit het werk? | hv |
| G1.2 | Algoritmen vergelijken op groei | hv |
| G1.3 | Het handelsreizigersprobleem | hv |
| G1.4 | Meer moeilijke problemen: rugzak, roosters, kleuren | hv |
| G1.5 | Goed genoeg: heuristieken | hv |
| G2.1 | Wat is rekenen? De Turingmachine | hv |
| G2.2 | Een Turingmachine programmeren | hv |
| G2.3 | Het stopprobleem: wat geen computer kan | hv |
| G2.4 | Practicum: een moeilijk probleem aanpakken | hv |
| G2.5 | Eindopdracht: is dit probleem haalbaar? | hv |
| G1.6 | P en NP: makkelijk te controleren, moeilijk te vinden | v |
| G3.1 | Logica: eigenschappen van een programma in formules | v |

#### H: Databases

Eindtermen: **H1 Informatiemodellering** (een informatiemodel opstellen voor een eenvoudige praktische situatie en daarmee een database definiëren), **H2 Databaseparadigma's** (naast het relationele paradigma minstens één ander paradigma beschrijven en afwegen), **H3 Linked data** (data uit verschillende bronnen met elkaar in verband brengen).

| Code | Les | Niveau |
| --- | --- | --- |
| H1.1 | Van verhaal naar model: entiteiten en verbanden | hv |
| H1.2 | Een ER-diagram tekenen | hv |
| H1.3 | Van model naar tabellen | hv |
| H1.4 | Dubbele gegevens voorkomen: normaliseren | hv |
| H1.5 | Een database bouwen met SQL | hv |
| H1.6 | Regels bewaken: sleutels en beperkingen | hv |
| H2.1 | Niet alles is een tabel: documenten en grafen | hv |
| H2.2 | Welk paradigma past bij welke toepassing? | hv |
| H2.3 | Practicum: een database voor een echte situatie | hv |
| H2.4 | Eindopdracht: model, database en verantwoording | hv |
| H3.1 | Linked data: gegevens die naar elkaar wijzen | v |
| H3.2 | Bronnen combineren met SPARQL | v |

#### I: Cognitive computing

Eindtermen: **I1 Intelligent gedrag** (de processen beschrijven die nodig zijn voor intelligent gedrag en hoe informatica die gebruikt), **I2 Kenmerken** (de kenmerken van cognitive-computingsystemen uitleggen, het verschil met traditionele artefacten, en beoordelen of een probleem zich ervoor leent), **I3 Toepassen** (een eenvoudige toepassing realiseren).

| Code | Les | Niveau |
| --- | --- | --- |
| I1.1 | Wat noemen we intelligent? | hv |
| I1.2 | Waarnemen, leren, redeneren, handelen | hv |
| I2.1 | Regels schrijven of laten leren | hv |
| I2.2 | Leren van voorbeelden: een lijn door punten | hv |
| I2.3 | Een neuraal netwerk van binnen | hv |
| I2.4 | Trainen, testen en waarom het misgaat | hv |
| I2.5 | Taalmodellen: het volgende woord voorspellen | hv |
| I2.6 | Past dit probleem bij AI? Vooroordelen en grenzen | hv |
| I3.1 | Practicum: een eigen model trainen | hv |
| I3.2 | Eindopdracht: een toepassing bouwen en beoordelen | hv |
| I2.7 | Leren door belonen | v |
| I3.3 | Onder de motorkap: gradiënten volgen | v |

#### J: Programmeerparadigma's

Eindtermen: **J1 Alternatief paradigma** (van minstens één extra paradigma de kenmerken beschrijven en er programma's in ontwikkelen en evalueren), **J2 Keuze van een paradigma** (voor een probleem een afweging maken tussen paradigma's).

| Code | Les | Niveau |
| --- | --- | --- |
| J1.1 | Meer dan één manier van denken | hv |
| J1.2 | Functioneel: functies zonder bijwerkingen | hv |
| J1.3 | Functies als waarde: map, filter, reduce | hv |
| J1.4 | Recursie in plaats van lussen | hv |
| J1.5 | Objectgeoriënteerd: gegevens en gedrag samen | hv |
| J1.6 | Overerving en polymorfie | hv |
| J1.7 | Eén probleem, drie paradigma's | hv |
| J2.1 | Welk paradigma past bij welk probleem? | hv |
| J2.2 | Practicum: een programma in een nieuw paradigma | hv |
| J2.3 | Eindopdracht: bouwen en de keuze verantwoorden | hv |
| J1.8 | Logisch programmeren: feiten en regels | v |
| J1.9 | Hogere-ordefuncties en luie evaluatie | v |

#### K: Computerarchitectuur

Eindtermen: **K1 Booleaanse algebra** (rekenen met formules), **K2 Digitale schakelingen** (eenvoudige schakelingen op bitniveau construeren), **K3 Machinetaal** (een eenvoudig programma in machinetaal schrijven aan de hand van een instructieset), **K4 Variatie in computerarchitectuur** (variatie verklaren uit technologische ontwikkelingen en toepassingsdomeinen).

| Code | Les | Niveau |
| --- | --- | --- |
| K1.1 | Waar of onwaar: rekenen met AND, OR en NOT | hv |
| K1.2 | Waarheidstabellen en formules vereenvoudigen | hv |
| K2.1 | Van formule naar poort | hv |
| K2.2 | Optellen met poorten | hv |
| K2.3 | Onthouden met poorten: de flipflop | hv |
| K2.4 | Van optelsom tot rekeneenheid | hv |
| K3.1 | De instructieset: wat een processor kan | hv |
| K3.2 | Programmeren in machinetaal | hv |
| K4.1 | Van telefoon tot supercomputer: waarom chips verschillen | hv |
| K4.2 | Eindopdracht: een schakeling of een machinetaalprogramma | hv |
| K3.3 | Sprongen, lussen en het geheugen in machinetaal | v |
| K4.3 | Sneller dan één instructie tegelijk | v |

#### L: Netwerken

Eindtermen: **L1 Netwerkcommunicatie** (beschrijven en analyseren hoe netwerkcomponenten communiceren, schalingseffecten herkennen), **L2 Internet** (de basisprincipes van het internet uitleggen en de gevolgen voor toepassingen en gebruikers), **L3 Distributie** (vormen van samenwerking en verdeling van functies en gegevens beschrijven), **L4 Netwerksecurity** (gevaren van inbreuk analyseren en maatregelen adviseren).

| Code | Les | Niveau |
| --- | --- | --- |
| L1.1 | Afspraken om te kunnen praten: protocollen | hv |
| L1.2 | Lagen: van kabel tot app | hv |
| L1.3 | Betrouwbaar over een onbetrouwbaar net | hv |
| L1.4 | Wat gebeurt er als het druk wordt? | hv |
| L2.1 | Adressen en routes | hv |
| L2.2 | Namen zoeken: DNS | hv |
| L3.1 | Client-server, peer-to-peer en de cloud | hv |
| L4.1 | Afluisteren, vervalsen en platleggen | hv |
| L4.2 | Verdedigen: TLS, firewalls en VPN | hv |
| L4.3 | Eindopdracht: een netwerk ontwerpen en beveiligen | hv |
| L1.5 | Practicum: je eigen protocol | v |
| L3.2 | Het eens worden zonder baas | v |

#### M: Physical computing

Eindtermen: **M1 Sensoren en actuatoren** (herkennen en functioneel beschrijven), **M2 Ontwikkeling** (fysieke systemen en processen modelleren met het oog op realtime besturing en daarmee een systeem bouwen dat ze bewaakt en bestuurt).

| Code | Les | Niveau |
| --- | --- | --- |
| M1.1 | Een computer die voelt en beweegt | hv |
| M1.2 | Sensoren: van de wereld naar een getal | hv |
| M1.3 | Actuatoren: van een getal naar de wereld | hv |
| M1.4 | Meten is niet weten: ruis en ijken | hv |
| M2.1 | Een proces als toestandsdiagram | hv |
| M2.2 | Meten, beslissen, bijsturen: de regelkring | hv |
| M2.3 | Op tijd reageren | hv |
| M2.4 tot M2.6 | Practicum en eindopdracht: een systeem dat een proces bestuurt | hv |
| M2.7 | Soepel regelen | v |
| M2.8 | Meer dingen tegelijk doen | v |

#### N: Security

Eindtermen: **N1 Risicoanalyse** (risico's, bedreigingen en kwetsbaarheden analyseren, technisch en menselijk), **N2 Maatregelen** (keuzes voor technische en organisatorische maatregelen verantwoorden).

| Code | Les | Niveau |
| --- | --- | --- |
| N1.1 | Denken als een aanvaller | hv |
| N1.2 | Vertrouwelijk, kloppend, beschikbaar | hv |
| N1.3 | Kwetsbaarheden in software | hv |
| N1.4 | Kwetsbaarheden in mensen | hv |
| N1.5 | Een risicoanalyse maken | hv |
| N2.1 | Geheimschrift met één sleutel | hv |
| N2.2 | Geheimschrift met twee sleutels | hv |
| N2.3 | Bewijzen wie je bent | hv |
| N2.4 | Organisatie: beleid, back-ups en oefenen | hv |
| N2.5 | Eindopdracht: analyse en advies voor een echte toepassing | hv |
| N2.6 | Zo werkt RSA | v |
| N1.6 | Practicum: een testomgeving aanvallen en dichten | v |

### Groep 2: O tot en met R

#### O: Usability

Eindtermen: **O1 Gebruikersinterfaces** (de werking beschrijven en verklaren met cognitieve en biologische modellen), **O2 Gebruikersonderzoek** (interfaces evalueren via gebruikersonderzoek), **O3 Ontwerp** (elementen van een interface ontwerpen).

| Code | Les | Niveau |
| --- | --- | --- |
| O1.1 | Hoe je ogen een scherm lezen | hv |
| O1.2 | Geheugen en aandacht | hv |
| O1.3 | Mikken en kiezen: de wetten van Fitts en Hick | hv |
| O1.4 | Ontwerpen voor iedereen | hv |
| O2.1 | Een gebruikerstest opzetten | hv |
| O2.2 | Waarnemen en meten | hv |
| O2.3 | Van resultaten naar verbeterpunten | hv |
| O3.1 | Schetsen en prototypes | hv |
| O3.2 | Practicum: ontwerpen, testen, verbeteren | hv |
| O3.3 | Eindopdracht: een interface met onderbouwing | hv |
| O2.4 | Twee versies vergelijken: wat mag je concluderen? | v |
| O1.5 | Mentale modellen | v |

#### P: User experience

De lescodes beginnen met `UX`, omdat `P` al de code van het eindproject is.

Eindtermen: **P1 Analyse** (de relatie uitleggen tussen ontwerpkeuzes en de verwachte cognitieve, gedragsmatige en affectieve effecten), **P2 Ontwerp** (gebruikersinteractie vormgeven, ontwerpbeslissingen verantwoorden en voor een eenvoudige toepassing implementeren).

| Code | Les | Niveau |
| --- | --- | --- |
| UX1.1 | Wat voel je bij een app? | hv |
| UX1.2 | Denken, doen en voelen: drie soorten effect | hv |
| UX1.3 | Gewoontes bouwen: haken en beloningen | hv |
| UX1.4 | Misleidend ontwerp herkennen | hv |
| UX1.5 | Een bestaande app ontleden | hv |
| UX2.1 | Voor wie ontwerp je? Persona's en scenario's | hv |
| UX2.2 | De reis van een gebruiker | hv |
| UX2.3 | Van schets naar klikbaar prototype | hv |
| UX2.4 | Practicum: bouwen en bijsturen | hv |
| UX2.5 | Eindopdracht: een toepassing met verantwoording | hv |
| UX1.6 | Ethiek van beïnvloeden | v |
| UX2.6 | Effecten meten | v |

#### Q: Maatschappelijke en individuele invloed van informatica

Eindtermen: **Q1 Maatschappelijke invloed** (positieve en negatieve effecten verklaren en voorspellen), **Q2 Juridische aspecten** (analyseren), **Q3 Privacy** (effecten van technische, juridische en sociale maatregelen onderzoeken), **Q4 Cultuur** (redeneren over de invloed op culturele uitingen).

| Code | Les | Niveau |
| --- | --- | --- |
| Q1.1 | Elke techniek heeft winnaars en verliezers | hv |
| Q1.2 | Werk, economie en automatisering | hv |
| Q1.3 | Nieuws, bubbels en democratie | hv |
| Q1.4 | Voorspellen: wat doet deze techniek over tien jaar? | hv |
| Q2.1 | Van wie is het? Auteursrecht en licenties | hv |
| Q2.2 | Wat mag wel en niet: computercriminaliteit en aansprakelijkheid | hv |
| Q3.1 | Privacy beschermen: techniek, wet en gedrag | hv |
| Q3.2 | Onderzoek: werkt deze maatregel? | hv |
| Q4.1 | Kunst, muziek en games in een digitale wereld | hv |
| Q4.2 | Eindopdracht: een onderbouwd standpunt | hv |
| Q2.3 | Algoritmen die over mensen beslissen | v |
| Q1.5 | Een toekomstscenario onderbouwen | v |

#### R: Computational science

Eindtermen: **R1 Modelleren** (aspecten van een andere wetenschap modelleren in computationele termen), **R2 Simuleren** (modellen en simulaties bouwen en gebruiken om verschijnselen in die wetenschap te onderzoeken).

| Code | Les | Niveau |
| --- | --- | --- |
| R1.1 | Waarom zou je de werkelijkheid nabouwen? | hv |
| R1.2 | Van verschijnsel naar regels | hv |
| R1.3 | Stap voor stap in de tijd | hv |
| R1.4 | Toeval in een model | hv |
| R2.1 | Een epidemie simuleren | hv |
| R2.2 | Eenvoudige regels, ingewikkeld gedrag | hv |
| R2.3 | Klopt het model? Vergelijken met metingen | hv |
| R2.4 | Proeven doen met een simulatie | hv |
| R2.5 | Practicum: een eigen model | hv |
| R2.6 | Eindopdracht: een vraag uit een ander vak beantwoorden | hv |
| R1.5 | Hoe gevoelig is het model? | v |
| R2.7 | Rekenfouten die oplopen | v |

## Bouwvolgorde

De lessen worden per domein gebouwd en per batch samengevoegd. Elke les gaat langs een reviewer die de checklist in [lesmodel.md](lesmodel.md) en deze kaart naloopt.

| Batch | Inhoud | Lessen |
| --- | --- | --- |
| 0 | Kaart, lesmodel en voorbeeldles B1.3 | 1 |
| 1 | S en D1.1 tot en met D1.12 | 14 |
| 2 | D1.13 tot en met D1.28 en D2 | 22 |
| 3 | B1 en B2 | 15 |
| 4 | B3, B4 en C | 28 |
| 5 | E en F | 22 |
| 6 | P | 12 |
| 7 tot 10 | Keuzethema's G tot en met N, twee per batch | 96 |
| 11 en 12 | Keuzethema's O tot en met R, twee per batch | 48 |
