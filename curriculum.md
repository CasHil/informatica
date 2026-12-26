# Curriculumkaart informatica havo/vwo

Deze kaart verdeelt het hele examenprogramma informatica (havo en vwo, sinds 2019) over lessen van 50 minuten. Elke les krijgt een eigen map met deck, lesplan, werkblad en antwoorden volgens [lesmodel.md](lesmodel.md).

Een les waarvan de titel een link is, is gebouwd. Lessen zonder link moeten nog gemaakt worden. `python3 scripts/status.py` werkt de links bij.

## Bronnen

- Examenprogramma informatica havo/vwo, examenblad.nl (examenjaar 2026), geraadpleegd op 6 december 2026: <https://www.examenblad.nl/2026/vwo/vakken/exacte-vakken/informatica-vwo>
- SLO, Handreiking schoolexamen informatica havo/vwo, geraadpleegd op 6 december 2026: <https://www.slo.nl/handreikingen/havo-vwo/handreiking-se-info-hv/>. De letterlijke tekst van elke eindterm staat met de link naar SLO in [eindtermen.json](eindtermen.json), geraadpleegd op 23 december 2026.
- Voorbeeldmodules voor de keuzethema's: <https://ieni.github.io/inf2019/>

De cursus volgt sinds 12 december 2026 de handreiking als bron van waarheid. Verwijderde onderwerpen: stapel en wachtrij, grafen, hashtabel, tekencodering (ASCII/Unicode) en foutdetectie (pariteit).

Wat daaruit volgt:

- Informatica heeft **geen centraal examen**. Het hele vak wordt afgesloten met het schoolexamen. Er is daarom geen syllabus van het CvTE; het examenprogramma en de SLO-handreiking zijn de norm.
- **Kernprogramma** (verplicht voor iedereen): domein A Vaardigheden en de domeinen B tot en met F.
- **Keuzethema's**: domeinen G tot en met R. **Havo** doet er twee: één uit G tot en met N en één uit O tot en met R. **Vwo** doet er vier, met minstens één uit elke groep.
- **Havo en vwo** hebben bijna dezelfde eindtermen. Het [examenprogramma](https://wetten.overheid.nl/BWBR0022061/2026-10-01#Bijlage1) (bijlage 1, geraadpleegd op 23 december 2026) zet "in het havo-programma" of "in het vwo-programma" bij elk verschil. Dat zijn er vijf: vwo doet twee keuzethema's meer; bij Onderzoeken voert havo een onderzoek uit volgens instructies en werkt vwo de onderzoeksvraag zelf uit; A4 vraagt van vwo dat ze het eigen handelen kritisch analyseren aan de hand van ethische dilemma's; A6 voegt voor vwo wetenschappelijke contexten toe; en bij G1 is de vwo-eindterm zwaarder (exponentieel tegenover polynomiaal). Geen enkel subdomein is alleen voor vwo, ook G3 Logica en H3 Linked data niet. Lessen met niveau v zijn een eigen verdieping.
- De eindtermen zijn globaal geformuleerd. De indeling in lessen hieronder is een eigen uitwerking, geen voorschrift.

## Uren

| | Havo | Vwo |
| --- | --- | --- |
| Studielast van het vak | 320 SLU | 440 SLU |
| Kernprogramma in deze kaart | 104 lessen | 110 lessen |
| Keuzethema's in deze kaart | 20 tot 22 lessen | 4 × 12 lessen |
| Totaal aantal lessen voor één leerling | 124 tot 126 | 158 |

De studielast is contacttijd plus zelfstudie. 124 lessen van 50 minuten is ongeveer 103 klokuren; de rest van de 320 SLU is huiswerk, practicum en het eindproject buiten de les. Voor vwo is 158 lessen ongeveer 132 klokuren van de 440. **[open: aantal contacturen per week en per leerjaar verschilt per school; de kaart gaat uit van 2 à 3 lessen per week]**

Alle twaalf keuzethema's worden uitgewerkt, zodat een school kan kiezen. Samen met de kern zijn dat **254 lessen**.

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
| S.1 | [Wat is informatica?](lessen/S-start/S-start/S.1-wat-is-informatica/lesplan.md) | A2 | hv |
| S.2 | [Van probleem naar stappenplan](lessen/S-start/S-start/S.2-van-probleem-naar-stappenplan/lesplan.md) | A2, B1 | hv |

### D: Programmeren (havo 31 lessen, vwo 34)

Taal: Python.

| Code | Les | Eindtermen | Niveau |
| --- | --- | --- | --- |
| D1.1 | [Je eerste programma in Python](lessen/D-programmeren/D1-ontwikkelen/D1.1-eerste-programma/lesplan.md) | D1, A5 | hv |
| D1.2 | [Variabelen: waarden onthouden](lessen/D-programmeren/D1-ontwikkelen/D1.2-variabelen/lesplan.md) | D1 | hv |
| D1.3 | [Invoer van de gebruiker en datatypes](lessen/D-programmeren/D1-ontwikkelen/D1.3-invoer-en-datatypes/lesplan.md) | D1 | hv |
| D1.4 | [Rekenen in Python](lessen/D-programmeren/D1-ontwikkelen/D1.4-rekenen-en-expressies/lesplan.md) | D1 | hv |
| D1.5 | [Keuzes maken met if en else](lessen/D-programmeren/D1-ontwikkelen/D1.5-if-en-else/lesplan.md) | D1 | hv |
| D1.6 | [Meer keuzes met elif, and, or en not](lessen/D-programmeren/D1-ontwikkelen/D1.6-elif-en-logische-operatoren/lesplan.md) | D1 | hv |
| D1.7 | [Herhalen met while](lessen/D-programmeren/D1-ontwikkelen/D1.7-while/lesplan.md) | D1 | hv |
| D1.8 | [Herhalen met for en range](lessen/D-programmeren/D1-ontwikkelen/D1.8-for-en-range/lesplan.md) | D1 | hv |
| D1.9 | [Practicum: een raadspel programmeren](lessen/D-programmeren/D1-ontwikkelen/D1.9-practicum-raadspel/lesplan.md) | D1, A1 | hv |
| D1.10 | [Functies: een stuk code een naam geven](lessen/D-programmeren/D1-ontwikkelen/D1.10-functies/lesplan.md) | D1 | hv |
| D1.11 | [Functies met parameters en return](lessen/D-programmeren/D1-ontwikkelen/D1.11-parameters-en-return/lesplan.md) | D1 | hv |
| D1.12 | [Scope: welke variabelen een functie kan zien](lessen/D-programmeren/D1-ontwikkelen/D1.12-scope/lesplan.md) | D1 | hv |
| D1.13 | [Lijsten: veel waarden in één variabele](lessen/D-programmeren/D1-ontwikkelen/D1.13-lijsten/lesplan.md) | D1, B2, C3 | hv |
| D1.14 | [Door een lijst lopen](lessen/D-programmeren/D1-ontwikkelen/D1.14-door-een-lijst-lopen/lesplan.md) | D1 | hv |
| D1.15 | [Tekst doorlopen, teken voor teken](lessen/D-programmeren/D1-ontwikkelen/D1.15-tekst-als-rij-tekens/lesplan.md) | D1, C3 | hv |
| D1.16 | [Dictionaries: opzoeken op naam](lessen/D-programmeren/D1-ontwikkelen/D1.16-dictionaries/lesplan.md) | D1, B2, C3 | hv |
| D1.17 | [Een lijst van dictionaries](lessen/D-programmeren/D1-ontwikkelen/D1.17-lijst-van-dictionaries/lesplan.md) | D1, C3 | hv |
| D1.18 | [Bestanden lezen en schrijven](lessen/D-programmeren/D1-ontwikkelen/D1.18-bestanden/lesplan.md) | D1 | hv |
| D1.19 | [Een groot programma opdelen in functies](lessen/D-programmeren/D1-ontwikkelen/D1.19-probleem-opdelen/lesplan.md) | D1, A1 | hv |
| D1.20 | [Leesbare code schrijven](lessen/D-programmeren/D1-ontwikkelen/D1.20-leesbare-code/lesplan.md) | D1 | hv |
| D1.21 | [Bibliotheken: code van anderen gebruiken](lessen/D-programmeren/D1-ontwikkelen/D1.21-bibliotheken/lesplan.md) | D1, A5 | hv |
| D1.22 | [Eigen programma 1: idee, eisen en ontwerp](lessen/D-programmeren/D1-ontwikkelen/D1.22-practicum-idee-en-ontwerp/lesplan.md) | D1, A1, A3 | hv |
| D1.23 | [Eigen programma 2: de kern bouwen en testen](lessen/D-programmeren/D1-ontwikkelen/D1.23-practicum-kern-bouwen/lesplan.md) | D1, A1, A3 | hv |
| D1.24 | [Eigen programma 3: uitbreiden en opknappen](lessen/D-programmeren/D1-ontwikkelen/D1.24-practicum-uitbreiden/lesplan.md) | D1, A1, A3 | hv |
| D1.25 | [Eigen programma 4: afronden en presenteren](lessen/D-programmeren/D1-ontwikkelen/D1.25-practicum-afronden/lesplan.md) | D1, A1, A3 | hv |
| D1.26 | [Klassen en objecten](lessen/D-programmeren/D1-ontwikkelen/D1.26-klassen-en-objecten/lesplan.md) | D1 | v |
| D1.27 | [Objecten laten samenwerken](lessen/D-programmeren/D1-ontwikkelen/D1.27-objecten-laten-samenwerken/lesplan.md) | D1 | v |
| D1.28 | [Recursie: een functie die zichzelf aanroept](lessen/D-programmeren/D1-ontwikkelen/D1.28-recursie/lesplan.md) | D1, B1 | v |
| D2.1 | [Code lezen en de uitvoer voorspellen](lessen/D-programmeren/D2-inspecteren/D2.1-code-lezen/lesplan.md) | D2 | hv |
| D2.2 | [Debuggen: fouten in code vinden](lessen/D-programmeren/D2-inspecteren/D2.2-debuggen/lesplan.md) | D2 | hv |
| D2.3 | [Je programma testen](lessen/D-programmeren/D2-inspecteren/D2.3-testen/lesplan.md) | D2 | hv |
| D2.4 | [De code van iemand anders aanpassen](lessen/D-programmeren/D2-inspecteren/D2.4-andermans-code-aanpassen/lesplan.md) | D2 | hv |
| D2.5 | [Code herschrijven zonder dat het gedrag verandert](lessen/D-programmeren/D2-inspecteren/D2.5-herschrijven/lesplan.md) | D2 | hv |
| D2.6 | [Elkaars code beoordelen](lessen/D-programmeren/D2-inspecteren/D2.6-elkaars-code-beoordelen/lesplan.md) | D2, A3 | hv |

### B: Grondslagen (havo 21 lessen, vwo 24)

| Code | Les | Eindtermen | Niveau |
| --- | --- | --- | --- |
| B1.1 | [Wat is een algoritme?](lessen/B-grondslagen/B1-algoritmen/B1.1-wat-is-een-algoritme/lesplan.md) | B1 | hv |
| B1.2 | [Lineair zoeken: van voor naar achter](lessen/B-grondslagen/B1-algoritmen/B1.2-lineair-zoeken/lesplan.md) | B1 | hv |
| B1.3 | [Binair zoeken: snel zoeken in een gesorteerde lijst](lessen/B-grondslagen/B1-algoritmen/B1.3-binair-zoeken/lesplan.md) | B1, D2 | hv |
| B1.4 | [Sorteren: een lijst op volgorde zetten](lessen/B-grondslagen/B1-algoritmen/B1.4-sorteren-waarom-en-hoe/lesplan.md) | B1 | hv |
| B1.5 | [Twee sorteeralgoritmen vergelijken](lessen/B-grondslagen/B1-algoritmen/B1.5-twee-sorteeralgoritmen-vergelijken/lesplan.md) | B1 | hv |
| B1.6 | [Merge sort: een snelle manier om te sorteren](lessen/B-grondslagen/B1-algoritmen/B1.6-merge-sort/lesplan.md) | B1 | hv |
| B1.7 | [Efficiëntie: hoeveel stappen kost een algoritme?](lessen/B-grondslagen/B1-algoritmen/B1.7-efficientie-stappen-tellen/lesplan.md) | B1 | hv |
| B1.8 | [Klopt een algoritme altijd?](lessen/B-grondslagen/B1-algoritmen/B1.8-correctheid/lesplan.md) | B1 | hv |
| B1.9 | [De kortste route vinden](lessen/B-grondslagen/B1-algoritmen/B1.9-de-kortste-route/lesplan.md) | B1, B2 | hv |
| B1.10 | [Hoe snel groeit het aantal stappen?](lessen/B-grondslagen/B1-algoritmen/B1.10-groei-vergelijken/lesplan.md) | B1 | v |
| B2.1 | [Array of gekoppelde lijst](lessen/B-grondslagen/B2-datastructuren/B2.1-rij-of-keten/lesplan.md) | B2 | hv |
| B2.2 | [Tupels en records: gegevens die bij elkaar horen](lessen/B-grondslagen/B2-datastructuren/B2.2-tupels-en-records/lesplan.md) | B2 | hv |
| B2.3 | [Bomen: gegevens met vertakkingen](lessen/B-grondslagen/B2-datastructuren/B2.3-bomen/lesplan.md) | B2 | hv |
| B2.4 | [De juiste datastructuur kiezen](lessen/B-grondslagen/B2-datastructuren/B2.4-de-juiste-datastructuur-kiezen/lesplan.md) | B2, C3 | hv |
| B3.1 | [Toestanden: wat een machine onthoudt](lessen/B-grondslagen/B3-automaten/B3.1-toestanden-en-overgangen/lesplan.md) | B3 | hv |
| B3.2 | [Een automaat tekenen en lezen](lessen/B-grondslagen/B3-automaten/B3.2-eindige-automaten-tekenen-en-lezen/lesplan.md) | B3 | hv |
| B3.3 | [Automaten die invoer goedkeuren of afkeuren](lessen/B-grondslagen/B3-automaten/B3.3-automaten-die-invoer-herkennen/lesplan.md) | B3 | hv |
| B3.4 | [Een automaat programmeren in Python](lessen/B-grondslagen/B3-automaten/B3.4-van-automaat-naar-programma/lesplan.md) | B3, D1 | hv |
| B3.5 | [Wat een eindige automaat niet kan](lessen/B-grondslagen/B3-automaten/B3.5-wat-een-automaat-niet-kan/lesplan.md) | B3 | v |
| B4.1 | [Wat is een grammatica?](lessen/B-grondslagen/B4-grammaticas/B4.1-een-taal-met-regels/lesplan.md) | B4 | hv |
| B4.2 | [Woorden maken met een grammatica: afleiden en ontleedbomen](lessen/B-grondslagen/B4-grammaticas/B4.2-afleiden-en-ontleedbomen/lesplan.md) | B4 | hv |
| B4.3 | [Een grammatica opschrijven: syntaxdiagram en BNF](lessen/B-grondslagen/B4-grammaticas/B4.3-syntaxdiagrammen-en-bnf/lesplan.md) | B4 | hv |
| B4.4 | [Reguliere expressies: tekst zoeken met een patroon](lessen/B-grondslagen/B4-grammaticas/B4.4-reguliere-expressies/lesplan.md) | B4, B3 | hv |
| B4.5 | [Grammatica en automaat vergelijken](lessen/B-grondslagen/B4-grammaticas/B4.5-grammatica-en-automaat/lesplan.md) | B4, B3 | v |

### C: Informatie (16 lessen)

| Code | Les | Eindtermen | Niveau |
| --- | --- | --- | --- |
| C1.1 | [Gegevens en informatie: wat is het verschil?](lessen/C-informatie/C1-doelstellingen/C1.1-gegevens-informatie-en-doelen/lesplan.md) | C1 | hv |
| C2.1 | [Gegevens herkennen in een situatie](lessen/C-informatie/C2-identificeren/C2.1-welke-gegevens-zitten-erin/lesplan.md) | C2, A6 | hv |
| C3.1 | [Dezelfde gegevens op verschillende manieren opschrijven](lessen/C-informatie/C3-representeren/C3.1-dezelfde-gegevens-andere-vorm/lesplan.md) | C3 | hv |
| C3.2 | [De beste vorm voor je gegevens kiezen](lessen/C-informatie/C3-representeren/C3.2-representaties-vergelijken/lesplan.md) | C3, B2 | hv |
| C4.1 | [Binaire getallen: tellen met alleen 0 en 1](lessen/C-informatie/C4-standaardrepresentaties/C4.1-tellen-met-twee-cijfers/lesplan.md) | C4 | hv |
| C4.2 | [Hexadecimale getallen en omrekenen](lessen/C-informatie/C4-standaardrepresentaties/C4.2-hexadecimaal-en-omrekenen/lesplan.md) | C4 | hv |
| C4.3 | [Negatieve getallen en kommagetallen in de computer](lessen/C-informatie/C4-standaardrepresentaties/C4.3-negatieve-getallen-en-kommagetallen/lesplan.md) | C4 | hv |
| C4.4 | [Hoe een computer beeld opslaat: pixels en kleur](lessen/C-informatie/C4-standaardrepresentaties/C4.4-beeld-pixels-en-kleur/lesplan.md) | C4 | hv |
| C4.5 | [Hoe een computer geluid opslaat](lessen/C-informatie/C4-standaardrepresentaties/C4.5-geluid-meten-wat-je-hoort/lesplan.md) | C4 | hv |
| C4.6 | [Compressie: bestanden kleiner maken](lessen/C-informatie/C4-standaardrepresentaties/C4.6-compressie/lesplan.md) | C4 | hv |
| C5.1 | [Databases: tabellen en hun verbanden](lessen/C-informatie/C5-gestructureerde-data/C5.1-tabellen-en-verbanden/lesplan.md) | C5, C3 | hv |
| C5.2 | [SQL: gegevens opzoeken met SELECT en WHERE](lessen/C-informatie/C5-gestructureerde-data/C5.2-select-en-where/lesplan.md) | C5 | hv |
| C5.3 | [SQL: sorteren, tellen en groeperen](lessen/C-informatie/C5-gestructureerde-data/C5.3-sorteren-tellen-groeperen/lesplan.md) | C5 | hv |
| C5.4 | [SQL: tabellen combineren met JOIN](lessen/C-informatie/C5-gestructureerde-data/C5.4-tabellen-combineren-met-join/lesplan.md) | C5 | hv |
| C5.5 | [Practicum SQL: van vraag naar query](lessen/C-informatie/C5-gestructureerde-data/C5.5-practicum-van-vraag-naar-query/lesplan.md) | C5, C1 | hv |
| C5.6 | [Gegevens in bestanden: CSV, JSON en XML](lessen/C-informatie/C5-gestructureerde-data/C5.6-csv-json-xml/lesplan.md) | C5, C3 | hv |

### E: Architectuur (12 lessen)

| Code | Les | Eindtermen | Niveau |
| --- | --- | --- | --- |
| E1.1 | [Een computer in lagen: van app tot chip](lessen/E-architectuur/E1-decompositie/E1.1-een-computer-in-lagen/lesplan.md) | E1 | hv |
| E1.2 | [Processor en geheugen](lessen/E-architectuur/E1-decompositie/E1.2-processor-en-geheugen/lesplan.md) | E1 | hv |
| E1.3 | [Hoe een processor je programma uitvoert](lessen/E-architectuur/E1-decompositie/E1.3-ophalen-en-uitvoeren/lesplan.md) | E1 | hv |
| E1.4 | [Wat doet het besturingssysteem?](lessen/E-architectuur/E1-decompositie/E1.4-het-besturingssysteem/lesplan.md) | E1 | hv |
| E1.5 | [Van Python-code naar machinecode](lessen/E-architectuur/E1-decompositie/E1.5-van-broncode-naar-machinecode/lesplan.md) | E1 | hv |
| E1.6 | [Hoe een bericht over internet reist](lessen/E-architectuur/E1-decompositie/E1.6-pakketjes-en-lagen/lesplan.md) | E1 | hv |
| E1.7 | [Adressen, namen en routes op internet](lessen/E-architectuur/E1-decompositie/E1.7-adressen-namen-en-routes/lesplan.md) | E1 | hv |
| E1.8 | [Hoe een website op je scherm komt](lessen/E-architectuur/E1-decompositie/E1.8-het-web-client-server-http/lesplan.md) | E1 | hv |
| E1.9 | [Een app ontleden: alle lagen samen](lessen/E-architectuur/E1-decompositie/E1.9-een-app-ontleden-in-lagen/lesplan.md) | E1, A2 | hv |
| E2.1 | [Digitale bedreigingen: wat kan er misgaan?](lessen/E-architectuur/E2-security/E2.1-wat-kan-er-misgaan/lesplan.md) | E2 | hv |
| E2.2 | [Versleuteling: berichten geheimhouden](lessen/E-architectuur/E2-security/E2.2-versleuteling/lesplan.md) | E2 | hv |
| E2.3 | [Wachtwoorden veilig opslaan en andere beveiliging](lessen/E-architectuur/E2-security/E2.3-wachtwoorden-hashes-maatregelen/lesplan.md) | E2 | hv |

### F: Interactie (10 lessen)

| Code | Les | Eindtermen | Niveau |
| --- | --- | --- | --- |
| F1.1 | [Goed en slecht ontwerp herkennen](lessen/F-interactie/F1-usability/F1.1-goed-en-slecht-ontwerp/lesplan.md) | F1 | hv |
| F1.2 | [Tien vuistregels voor een goede interface](lessen/F-interactie/F1-usability/F1.2-tien-vuistregels/lesplan.md) | F1 | hv |
| F1.3 | [Een interface beoordelen en verbeteren](lessen/F-interactie/F1-usability/F1.3-interface-beoordelen/lesplan.md) | F1, A1 | hv |
| F2.1 | [Hoe techniek ons contact veranderde](lessen/F-interactie/F2-maatschappelijke-aspecten/F2.1-hoe-techniek-ons-contact-veranderde/lesplan.md) | F2 | hv |
| F2.2 | [Hoe sociale media je aandacht vasthouden](lessen/F-interactie/F2-maatschappelijke-aspecten/F2.2-aandacht-algoritmen-en-sociale-media/lesplan.md) | F2, A4 | hv |
| F3.1 | [Wat apps en websites over jou weten](lessen/F-interactie/F3-privacy/F3.1-wat-weten-ze-van-jou/lesplan.md) | F3 | hv |
| F3.2 | [Jouw privacyrechten: de AVG](lessen/F-interactie/F3-privacy/F3.2-jouw-rechten-de-avg/lesplan.md) | F3 | hv |
| F3.3 | [Privacy of gemak: een dilemma](lessen/F-interactie/F3-privacy/F3.3-gemak-tegen-vrijheid/lesplan.md) | F3, A4 | hv (vwo: ethische analyse) |
| F4.1 | [Social engineering: hoe oplichters mensen misleiden](lessen/F-interactie/F4-security/F4.1-de-mens-als-zwakke-plek/lesplan.md) | F4 | hv |
| F4.2 | [Veilig werken met afspraken en gewoontes](lessen/F-interactie/F4-security/F4.2-afspraken-en-gewoontes/lesplan.md) | F4, E2 | hv |

### P: Eindproject kern (12 lessen)

Hier komen de vaardigheden van domein A samen, in een product voor een echte gebruiker.

| Code | Les | Eindtermen | Niveau |
| --- | --- | --- | --- |
| P.1 | [Eindproject 1: een probleem en een gebruiker kiezen](lessen/P-eindproject/P-eindproject/P.1-een-kans-zien/lesplan.md) | A1, A6 | hv |
| P.2 | [Eindproject 2: eisen opstellen](lessen/P-eindproject/P-eindproject/P.2-eisen-opstellen/lesplan.md) | A1 | hv |
| P.3 | [Eindproject 3: een ontwerp maken](lessen/P-eindproject/P-eindproject/P.3-ontwerpen-voor-je-bouwt/lesplan.md) | A1 | hv |
| P.4 | [Eindproject 4: taken, planning en versiebeheer](lessen/P-eindproject/P-eindproject/P.4-samenwerken-taken-en-versies/lesplan.md) | A3, A5 | hv |
| P.5 | [Eindproject 5: de kern bouwen](lessen/P-eindproject/P-eindproject/P.5-bouwronde-1-de-kern/lesplan.md) | A1, A3, D1, D2 | hv |
| P.6 | [Eindproject 6: verder bouwen en testen](lessen/P-eindproject/P-eindproject/P.6-bouwronde-2-verder-bouwen-en-testen/lesplan.md) | A1, A3, D1, D2 | hv |
| P.7 | [Eindproject 7: demo en feedback](lessen/P-eindproject/P-eindproject/P.7-demo-en-feedback/lesplan.md) | A1, A3, D1, D2 | hv |
| P.8 | [Eindproject 8: feedback verwerken](lessen/P-eindproject/P-eindproject/P.8-bouwronde-3-verwerken/lesplan.md) | A1, A3, D1, D2 | hv |
| P.9 | [Eindproject 9: afmaken en opruimen](lessen/P-eindproject/P-eindproject/P.9-afmaken-en-opruimen/lesplan.md) | A1, A3, D1, D2 | hv |
| P.10 | [Eindproject 10: testen met echte gebruikers](lessen/P-eindproject/P-eindproject/P.10-testen-met-echte-gebruikers/lesplan.md) | A1, F1 | hv |
| P.11 | [Eindproject 11: presenteren en opleveren](lessen/P-eindproject/P-eindproject/P.11-presenteren-en-opleveren/lesplan.md) | A1, A3 | hv |
| P.12 | [Eindproject 12: terugkijken op je project](lessen/P-eindproject/P-eindproject/P.12-terugkijken/lesplan.md) | A4, A2 | hv (vwo: ethisch dilemma en wetenschappelijke context) |

## Keuzethema's

Elk thema heeft 12 lessen. Meestal zijn er 10 voor havo en vwo en 2 verdiepende voor vwo (les 11 en 12). Thema G heeft 11 lessen voor havo en thema H 12, omdat G3 en H3 ook bij het havo-programma horen. Les 9 en 10 zijn steeds een practicum of een kleine eindopdracht waarmee het thema voor het schoolexamen kan worden afgesloten.

### Groep 1: G tot en met N

#### G: Algoritmiek, berekenbaarheid en logica

| Code | Les | Niveau |
| --- | --- | --- |
| G1.1 | [Hoe hard groeit het werk van een algoritme?](lessen/G-algoritmiek/G1-complexiteit/G1.1-hoe-hard-groeit-het-werk/lesplan.md) | hv |
| G1.2 | [Algoritmen vergelijken op groei](lessen/G-algoritmiek/G1-complexiteit/G1.2-algoritmen-vergelijken-op-groei/lesplan.md) | hv |
| G1.3 | [Het handelsreizigersprobleem: de kortste rondreis](lessen/G-algoritmiek/G1-complexiteit/G1.3-het-handelsreizigersprobleem/lesplan.md) | hv |
| G1.4 | [Rugzak, rooster en kleuren: meer moeilijke problemen](lessen/G-algoritmiek/G1-complexiteit/G1.4-rugzak-roosters-kleuren/lesplan.md) | hv |
| G1.5 | [Heuristieken: snel een oplossing die goed genoeg is](lessen/G-algoritmiek/G1-complexiteit/G1.5-goed-genoeg-heuristieken/lesplan.md) | hv |
| G2.1 | [De Turingmachine: wat is rekenen?](lessen/G-algoritmiek/G2-berekenbaarheid/G2.1-wat-is-rekenen-turingmachine/lesplan.md) | hv |
| G2.2 | [Een Turingmachine programmeren](lessen/G-algoritmiek/G2-berekenbaarheid/G2.2-een-turingmachine-programmeren/lesplan.md) | hv |
| G2.3 | [Het stopprobleem: wat geen computer kan](lessen/G-algoritmiek/G2-berekenbaarheid/G2.3-het-stopprobleem/lesplan.md) | hv |
| G2.4 | [Practicum: een moeilijk probleem aanpakken met een programma](lessen/G-algoritmiek/G2-berekenbaarheid/G2.4-practicum-moeilijk-probleem/lesplan.md) | hv |
| G2.5 | [Eindopdracht: is dit probleem haalbaar voor een computer?](lessen/G-algoritmiek/G2-berekenbaarheid/G2.5-eindopdracht-haalbaar/lesplan.md) | hv |
| G1.6 | [P en NP: makkelijk te controleren, moeilijk te vinden](lessen/G-algoritmiek/G1-complexiteit/G1.6-p-en-np/lesplan.md) | v |
| G3.1 | [Logica: precies opschrijven wat een programma doet](lessen/G-algoritmiek/G3-logica/G3.1-logica-eigenschappen-in-formules/lesplan.md) | hv |

#### H: Databases

| Code | Les | Niveau |
| --- | --- | --- |
| H1.1 | [Een database ontwerpen: entiteiten en verbanden](lessen/H-databases/H1-informatiemodellering/H1.1-van-verhaal-naar-model/lesplan.md) | hv |
| H1.2 | [ER-diagram: je database tekenen](lessen/H-databases/H1-informatiemodellering/H1.2-een-er-diagram-tekenen/lesplan.md) | hv |
| H1.3 | [Van ER-diagram naar tabellen](lessen/H-databases/H1-informatiemodellering/H1.3-van-model-naar-tabellen/lesplan.md) | hv |
| H1.4 | [Normaliseren: dubbele gegevens voorkomen](lessen/H-databases/H1-informatiemodellering/H1.4-dubbele-gegevens-voorkomen/lesplan.md) | hv |
| H1.5 | [Een database bouwen met SQL](lessen/H-databases/H1-informatiemodellering/H1.5-een-database-bouwen-met-sql/lesplan.md) | hv |
| H1.6 | [Sleutels en regels: fouten in een database tegenhouden](lessen/H-databases/H1-informatiemodellering/H1.6-regels-bewaken-sleutels-en-beperkingen/lesplan.md) | hv |
| H2.1 | [Databases zonder tabellen: documenten en grafen](lessen/H-databases/H2-paradigmas/H2.1-niet-alles-is-een-tabel/lesplan.md) | hv |
| H2.2 | [Welke soort database past bij welke toepassing?](lessen/H-databases/H2-paradigmas/H2.2-welk-paradigma-past-waarbij/lesplan.md) | hv |
| H2.3 | [Practicum: een database voor een echte situatie](lessen/H-databases/H2-paradigmas/H2.3-practicum-database-voor-echte-situatie/lesplan.md) | hv |
| H2.4 | [Eindopdracht: je eigen database ontwerpen en bouwen](lessen/H-databases/H2-paradigmas/H2.4-eindopdracht-model-database-verantwoording/lesplan.md) | hv |
| H3.1 | [Linked data: gegevens op het web die naar elkaar wijzen](lessen/H-databases/H3-linked-data/H3.1-gegevens-die-naar-elkaar-wijzen/lesplan.md) | hv |
| H3.2 | [SPARQL: gegevens uit meer bronnen combineren](lessen/H-databases/H3-linked-data/H3.2-bronnen-combineren-met-sparql/lesplan.md) | hv |

#### I: Cognitive computing

| Code | Les | Niveau |
| --- | --- | --- |
| I1.1 | [Wanneer noem je een computer intelligent?](lessen/I-cognitive-computing/I1-intelligentie/I1.1-wat-noemen-we-intelligent/lesplan.md) | hv |
| I1.2 | [Wat AI doet: waarnemen, leren, redeneren, handelen](lessen/I-cognitive-computing/I1-intelligentie/I1.2-waarnemen-leren-redeneren-handelen/lesplan.md) | hv |
| I2.1 | [Zelf regels schrijven of een computer laten leren](lessen/I-cognitive-computing/I2-machine-learning/I2.1-regels-schrijven-of-laten-leren/lesplan.md) | hv |
| I2.2 | [Machine learning: leren van voorbeelden](lessen/I-cognitive-computing/I2-machine-learning/I2.2-leren-van-voorbeelden/lesplan.md) | hv |
| I2.3 | [Hoe een neuraal netwerk werkt](lessen/I-cognitive-computing/I2-machine-learning/I2.3-neuraal-netwerk/lesplan.md) | hv |
| I2.4 | [Een AI-model trainen en testen](lessen/I-cognitive-computing/I2-machine-learning/I2.4-trainen-en-testen/lesplan.md) | hv |
| I2.5 | [Hoe een chatbot tekst schrijft](lessen/I-cognitive-computing/I2-machine-learning/I2.5-taalmodellen-het-volgende-woord/lesplan.md) | hv |
| I2.6 | [Wanneer gebruik je AI, en wanneer niet?](lessen/I-cognitive-computing/I2-machine-learning/I2.6-past-dit-bij-ai/lesplan.md) | hv |
| I3.1 | [Practicum: je eigen AI-model trainen](lessen/I-cognitive-computing/I3-toepassen/I3.1-practicum-eigen-model-trainen/lesplan.md) | hv |
| I3.2 | [Eindopdracht: een AI-toepassing bouwen en beoordelen](lessen/I-cognitive-computing/I3-toepassen/I3.2-eindopdracht-toepassing-bouwen-en-beoordelen/lesplan.md) | hv |
| I2.7 | [Reinforcement learning: leren door belonen](lessen/I-cognitive-computing/I2-machine-learning/I2.7-leren-door-belonen/lesplan.md) | v |
| I3.3 | [Gradiënten: hoe een AI-model zichzelf verbetert](lessen/I-cognitive-computing/I3-toepassen/I3.3-gradienten-volgen/lesplan.md) | v |

#### J: Programmeerparadigma's

| Code | Les | Niveau |
| --- | --- | --- |
| J1.1 | [Programmeerparadigma's: verschillende manieren van programmeren](lessen/J-programmeerparadigmas/J1-paradigmas/J1.1-meer-dan-een-manier-van-denken/lesplan.md) | hv |
| J1.2 | [Functioneel programmeren: functies zonder bijwerkingen](lessen/J-programmeerparadigmas/J1-paradigmas/J1.2-functioneel-zonder-bijwerkingen/lesplan.md) | hv |
| J1.3 | [Functies doorgeven: map, filter en reduce](lessen/J-programmeerparadigmas/J1-paradigmas/J1.3-map-filter-reduce/lesplan.md) | hv |
| J1.4 | [Recursie in plaats van lussen](lessen/J-programmeerparadigmas/J1-paradigmas/J1.4-recursie-in-plaats-van-lussen/lesplan.md) | hv |
| J1.5 | [Objectgeoriënteerd programmeren: gegevens en gedrag samen](lessen/J-programmeerparadigmas/J1-paradigmas/J1.5-objecten-gegevens-en-gedrag/lesplan.md) | hv |
| J1.6 | [Overerving en polymorfie: klassen uitbreiden](lessen/J-programmeerparadigmas/J1-paradigmas/J1.6-overerving-en-polymorfie/lesplan.md) | hv |
| J1.7 | [Eén programma in drie paradigma's](lessen/J-programmeerparadigmas/J1-paradigmas/J1.7-een-probleem-drie-paradigmas/lesplan.md) | hv |
| J2.1 | [Welk paradigma past bij welk probleem?](lessen/J-programmeerparadigmas/J2-paradigma-kiezen/J2.1-welk-paradigma-past-bij-welk-probleem/lesplan.md) | hv |
| J2.2 | [Practicum: een programma omzetten naar een ander paradigma](lessen/J-programmeerparadigmas/J2-paradigma-kiezen/J2.2-practicum-nieuw-paradigma/lesplan.md) | hv |
| J2.3 | [Eindopdracht: een programma bouwen en je paradigma verantwoorden](lessen/J-programmeerparadigmas/J2-paradigma-kiezen/J2.3-eindopdracht-bouwen-en-verantwoorden/lesplan.md) | hv |
| J1.8 | [Logisch programmeren: feiten en regels](lessen/J-programmeerparadigmas/J1-paradigmas/J1.8-logisch-programmeren/lesplan.md) | v |
| J1.9 | [Hogere-ordefuncties en luie evaluatie](lessen/J-programmeerparadigmas/J1-paradigmas/J1.9-hogere-ordefuncties-en-luie-evaluatie/lesplan.md) | v |

#### K: Computerarchitectuur

| Code | Les | Niveau |
| --- | --- | --- |
| K1.1 | [AND, OR en NOT: rekenen met waar en onwaar](lessen/K-computerarchitectuur/K1-logica/K1.1-waar-of-onwaar/lesplan.md) | hv |
| K1.2 | [Waarheidstabellen en formules korter maken](lessen/K-computerarchitectuur/K1-logica/K1.2-tabellen-en-vereenvoudigen/lesplan.md) | hv |
| K2.1 | [Logische poorten: een formule als schakeling](lessen/K-computerarchitectuur/K2-schakelingen/K2.1-van-formule-naar-poort/lesplan.md) | hv |
| K2.2 | [Optellen met logische poorten](lessen/K-computerarchitectuur/K2-schakelingen/K2.2-optellen-met-poorten/lesplan.md) | hv |
| K2.3 | [De flipflop: hoe een chip één bit onthoudt](lessen/K-computerarchitectuur/K2-schakelingen/K2.3-onthouden-met-poorten/lesplan.md) | hv |
| K2.4 | [De rekeneenheid: hoe een processor rekent](lessen/K-computerarchitectuur/K2-schakelingen/K2.4-van-optelsom-tot-rekeneenheid/lesplan.md) | hv |
| K3.1 | [De instructieset: wat een processor kan](lessen/K-computerarchitectuur/K3-machinetaal/K3.1-de-instructieset/lesplan.md) | hv |
| K3.2 | [Programmeren in machinetaal](lessen/K-computerarchitectuur/K3-machinetaal/K3.2-programmeren-in-machinetaal/lesplan.md) | hv |
| K4.1 | [Waarom chips van telefoon tot supercomputer verschillen](lessen/K-computerarchitectuur/K4-processoren/K4.1-waarom-chips-verschillen/lesplan.md) | hv |
| K4.2 | [Eindopdracht: een schakeling of machinetaalprogramma maken](lessen/K-computerarchitectuur/K4-processoren/K4.2-eindopdracht-schakeling-of-machinetaal/lesplan.md) | hv |
| K3.3 | [Lussen en geheugen in machinetaal](lessen/K-computerarchitectuur/K3-machinetaal/K3.3-sprongen-lussen-en-geheugen/lesplan.md) | v |
| K4.3 | [Snellere processors: pijplijn en meer kernen](lessen/K-computerarchitectuur/K4-processoren/K4.3-sneller-dan-een-instructie/lesplan.md) | v |

Volgorde voor vwo: K3.2, K3.3, K4.1, K4.3, K4.2.

#### L: Netwerken

| Code | Les | Niveau |
| --- | --- | --- |
| L1.1 | [Protocollen: afspraken tussen computers](lessen/L-netwerken/L1-protocollen/L1.1-afspraken-om-te-kunnen-praten/lesplan.md) | hv |
| L1.2 | [Netwerklagen: van kabel tot app](lessen/L-netwerken/L1-protocollen/L1.2-lagen-van-kabel-tot-app/lesplan.md) | hv |
| L1.3 | [Wat als een pakketje zoekraakt?](lessen/L-netwerken/L1-protocollen/L1.3-betrouwbaar-over-een-onbetrouwbaar-net/lesplan.md) | hv |
| L1.4 | [Drukte op het netwerk](lessen/L-netwerken/L1-protocollen/L1.4-druk-op-het-net/lesplan.md) | hv |
| L2.1 | [IP-adressen en routes](lessen/L-netwerken/L2-adressering/L2.1-adressen-en-routes/lesplan.md) | hv |
| L2.2 | [DNS: van een naam naar een IP-adres](lessen/L-netwerken/L2-adressering/L2.2-namen-zoeken-dns/lesplan.md) | hv |
| L3.1 | [Client-server, peer-to-peer en de cloud](lessen/L-netwerken/L3-architecturen/L3.1-client-server-peer-to-peer-cloud/lesplan.md) | hv |
| L4.1 | [Aanvallen op een netwerk: afluisteren, vervalsen, platleggen](lessen/L-netwerken/L4-netwerkbeveiliging/L4.1-afluisteren-vervalsen-platleggen/lesplan.md) | hv |
| L4.2 | [Een netwerk beveiligen: TLS, firewall en VPN](lessen/L-netwerken/L4-netwerkbeveiliging/L4.2-verdedigen-tls-firewall-vpn/lesplan.md) | hv |
| L4.3 | [Eindopdracht: een netwerk ontwerpen en beveiligen](lessen/L-netwerken/L4-netwerkbeveiliging/L4.3-eindopdracht-netwerk-ontwerpen-beveiligen/lesplan.md) | hv |
| L1.5 | [Practicum: je eigen protocol ontwerpen](lessen/L-netwerken/L1-protocollen/L1.5-practicum-je-eigen-protocol/lesplan.md) | v |
| L3.2 | [Hoe computers het eens worden zonder baas](lessen/L-netwerken/L3-architecturen/L3.2-het-eens-worden-zonder-baas/lesplan.md) | v |

#### M: Physical computing

| Code | Les | Niveau |
| --- | --- | --- |
| M1.1 | [Physical computing: een computer die voelt en beweegt](lessen/M-physical-computing/M1-sensoren-actuatoren/M1.1-een-computer-die-voelt-en-beweegt/lesplan.md) | hv |
| M1.2 | [Sensoren: meten met een computer](lessen/M-physical-computing/M1-sensoren-actuatoren/M1.2-sensoren-van-wereld-naar-getal/lesplan.md) | hv |
| M1.3 | [Actuatoren: licht, geluid en beweging aansturen](lessen/M-physical-computing/M1-sensoren-actuatoren/M1.3-actuatoren-van-getal-naar-wereld/lesplan.md) | hv |
| M1.4 | [Meetfouten: ruis en ijken](lessen/M-physical-computing/M1-sensoren-actuatoren/M1.4-meten-is-niet-weten/lesplan.md) | hv |
| M2.1 | [Een apparaat beschrijven met een toestandsdiagram](lessen/M-physical-computing/M2-besturen/M2.1-een-proces-als-toestandsdiagram/lesplan.md) | hv |
| M2.2 | [De regelkring: meten, beslissen en bijsturen](lessen/M-physical-computing/M2-besturen/M2.2-de-regelkring/lesplan.md) | hv |
| M2.3 | [Hoe snel moet een besturing reageren?](lessen/M-physical-computing/M2-besturen/M2.3-op-tijd-reageren/lesplan.md) | hv |
| M2.4 | [Eindopdracht besturing 1: model en opstelling](lessen/M-physical-computing/M2-besturen/M2.4-model-en-opstelling/lesplan.md) | hv |
| M2.5 | [Eindopdracht besturing 2: programmeren en testen](lessen/M-physical-computing/M2-besturen/M2.5-besturing-programmeren-en-testen/lesplan.md) | hv |
| M2.6 | [Eindopdracht besturing 3: toets en demo](lessen/M-physical-computing/M2-besturen/M2.6-eindopdracht-systeem-bestuurt-proces/lesplan.md) | hv |
| M2.7 | [Soepel regelen: een kamer op precies 20 graden](lessen/M-physical-computing/M2-besturen/M2.7-soepel-regelen/lesplan.md) | v |
| M2.8 | [Meer taken tegelijk op één processor](lessen/M-physical-computing/M2-besturen/M2.8-meer-dingen-tegelijk-doen/lesplan.md) | v |

#### N: Security

| Code | Les | Niveau |
| --- | --- | --- |
| N1.1 | [Beveiliging: denken als een aanvaller](lessen/N-security/N1-risicoanalyse/N1.1-denken-als-een-aanvaller/lesplan.md) | hv |
| N1.2 | [Wat beveilig je? Vertrouwelijk, kloppend, beschikbaar](lessen/N-security/N1-risicoanalyse/N1.2-vertrouwelijk-kloppend-beschikbaar/lesplan.md) | hv |
| N1.3 | [Kwetsbare software: hoe een aanvaller binnenkomt](lessen/N-security/N1-risicoanalyse/N1.3-kwetsbaarheden-in-software/lesplan.md) | hv |
| N1.4 | [Kwetsbare mensen: phishing en andere trucs](lessen/N-security/N1-risicoanalyse/N1.4-kwetsbaarheden-in-mensen/lesplan.md) | hv |
| N1.5 | [Een risicoanalyse maken](lessen/N-security/N1-risicoanalyse/N1.5-een-risicoanalyse-maken/lesplan.md) | hv |
| N2.1 | [Versleutelen met één sleutel](lessen/N-security/N2-cryptografie/N2.1-geheimschrift-met-een-sleutel/lesplan.md) | hv |
| N2.2 | [Versleutelen met twee sleutels](lessen/N-security/N2-cryptografie/N2.2-geheimschrift-met-twee-sleutels/lesplan.md) | hv |
| N2.3 | [Digitaal bewijzen wie je bent](lessen/N-security/N2-cryptografie/N2.3-bewijzen-wie-je-bent/lesplan.md) | hv |
| N2.4 | [Beveiliging organiseren: beleid, back-ups en oefenen](lessen/N-security/N2-cryptografie/N2.4-organisatie-beleid-backups-oefenen/lesplan.md) | hv |
| N2.5 | [Eindopdracht: beveiligingsadvies voor een echte toepassing](lessen/N-security/N2-cryptografie/N2.5-eindopdracht-analyse-en-advies/lesplan.md) | hv |
| N2.6 | [Hoe RSA-versleuteling werkt](lessen/N-security/N2-cryptografie/N2.6-zo-werkt-rsa/lesplan.md) | v |
| N1.6 | [Practicum: een testomgeving aanvallen en beveiligen](lessen/N-security/N1-risicoanalyse/N1.6-practicum-testomgeving-aanvallen-en-dichten/lesplan.md) | v |

### Groep 2: O tot en met R

#### O: Usability

| Code | Les | Niveau |
| --- | --- | --- |
| O1.1 | [Hoe je ogen een scherm lezen](lessen/O-usability/O1-mens-en-interface/O1.1-hoe-je-ogen-een-scherm-lezen/lesplan.md) | hv |
| O1.2 | [Geheugen en aandacht van de gebruiker](lessen/O-usability/O1-mens-en-interface/O1.2-geheugen-en-aandacht/lesplan.md) | hv |
| O1.3 | [Snel de juiste knop raken: de wetten van Fitts en Hick](lessen/O-usability/O1-mens-en-interface/O1.3-mikken-en-kiezen/lesplan.md) | hv |
| O1.4 | [Toegankelijk ontwerpen voor iedereen](lessen/O-usability/O1-mens-en-interface/O1.4-ontwerpen-voor-iedereen/lesplan.md) | hv |
| O2.1 | [Een gebruikerstest opzetten](lessen/O-usability/O2-gebruikerstesten/O2.1-een-gebruikerstest-opzetten/lesplan.md) | hv |
| O2.2 | [Een gebruikerstest afnemen: waarnemen en meten](lessen/O-usability/O2-gebruikerstesten/O2.2-waarnemen-en-meten/lesplan.md) | hv |
| O2.3 | [Van testresultaten naar verbeterpunten](lessen/O-usability/O2-gebruikerstesten/O2.3-van-resultaten-naar-verbeterpunten/lesplan.md) | hv |
| O3.1 | [Schetsen en prototypes maken](lessen/O-usability/O3-ontwerpen/O3.1-schetsen-en-prototypes/lesplan.md) | hv |
| O3.2 | [Practicum: een interface ontwerpen, testen en verbeteren](lessen/O-usability/O3-ontwerpen/O3.2-practicum-ontwerpen-testen-verbeteren/lesplan.md) | hv |
| O3.3 | [Eindopdracht: een interface met onderbouwing](lessen/O-usability/O3-ontwerpen/O3.3-eindopdracht-interface-met-onderbouwing/lesplan.md) | hv |
| O2.4 | [Twee ontwerpen vergelijken: is B echt beter?](lessen/O-usability/O2-gebruikerstesten/O2.4-twee-versies-vergelijken/lesplan.md) | v |
| O1.5 | [Mentale modellen: wat verwacht de gebruiker?](lessen/O-usability/O1-mens-en-interface/O1.5-mentale-modellen/lesplan.md) | v |

#### P: User experience

De lescodes beginnen met `UX`, omdat `P` al de code van het eindproject is.

| Code | Les | Niveau |
| --- | --- | --- |
| UX1.1 | [User experience: wat voel je bij een app?](lessen/UX-user-experience/UX1-effecten/UX1.1-wat-voel-je-bij-een-app/lesplan.md) | hv |
| UX1.2 | [Drie effecten van een app: denken, doen en voelen](lessen/UX-user-experience/UX1-effecten/UX1.2-denken-doen-voelen/lesplan.md) | hv |
| UX1.3 | [Hoe apps gewoontes bouwen](lessen/UX-user-experience/UX1-effecten/UX1.3-gewoontes-bouwen/lesplan.md) | hv |
| UX1.4 | [Misleidend ontwerp herkennen](lessen/UX-user-experience/UX1-effecten/UX1.4-misleidend-ontwerp-herkennen/lesplan.md) | hv |
| UX1.5 | [Een bestaande app ontleden](lessen/UX-user-experience/UX1-effecten/UX1.5-een-bestaande-app-ontleden/lesplan.md) | hv |
| UX2.1 | [Persona's en scenario's: voor wie ontwerp je?](lessen/UX-user-experience/UX2-ontwerp/UX2.1-voor-wie-ontwerp-je/lesplan.md) | hv |
| UX2.2 | [De reis van een gebruiker in kaart brengen](lessen/UX-user-experience/UX2-ontwerp/UX2.2-de-reis-van-een-gebruiker/lesplan.md) | hv |
| UX2.3 | [Van schets naar klikbaar prototype](lessen/UX-user-experience/UX2-ontwerp/UX2.3-van-schets-naar-klikbaar-prototype/lesplan.md) | hv |
| UX2.4 | [Practicum: je app bouwen en bijsturen](lessen/UX-user-experience/UX2-ontwerp/UX2.4-practicum-bouwen-en-bijsturen/lesplan.md) | hv |
| UX2.5 | [Eindopdracht: je app en je keuzes verantwoorden](lessen/UX-user-experience/UX2-ontwerp/UX2.5-eindopdracht-toepassing-met-verantwoording/lesplan.md) | hv |
| UX1.6 | [Mag je gebruikers beïnvloeden?](lessen/UX-user-experience/UX1-effecten/UX1.6-ethiek-van-beinvloeden/lesplan.md) | v |
| UX2.6 | [Meten wat je ontwerp doet](lessen/UX-user-experience/UX2-ontwerp/UX2.6-effecten-meten/lesplan.md) | v |

#### Q: Maatschappelijke en individuele invloed van informatica

| Code | Les | Niveau |
| --- | --- | --- |
| Q1.1 | [Wie wint en wie verliest bij nieuwe techniek?](lessen/Q-maatschappij/Q1-impact/Q1.1-winnaars-en-verliezers/lesplan.md) | hv |
| Q1.2 | [Automatisering: wat gebeurt er met ons werk?](lessen/Q-maatschappij/Q1-impact/Q1.2-werk-economie-en-automatisering/lesplan.md) | hv |
| Q1.3 | [Nieuws, filterbubbels en democratie](lessen/Q-maatschappij/Q1-impact/Q1.3-nieuws-bubbels-en-democratie/lesplan.md) | hv |
| Q1.4 | [De gevolgen van techniek voorspellen](lessen/Q-maatschappij/Q1-impact/Q1.4-voorspellen-over-tien-jaar/lesplan.md) | hv |
| Q2.1 | [Auteursrecht en licenties: van wie is het?](lessen/Q-maatschappij/Q2-recht/Q2.1-van-wie-is-het/lesplan.md) | hv |
| Q2.2 | [Computercriminaliteit en aansprakelijkheid](lessen/Q-maatschappij/Q2-recht/Q2.2-wat-mag-wel-en-niet/lesplan.md) | hv |
| Q3.1 | [Privacy beschermen met techniek, wet en gedrag](lessen/Q-maatschappij/Q3-privacy/Q3.1-privacy-beschermen/lesplan.md) | hv |
| Q3.2 | [Onderzoeken of een privacymaatregel werkt](lessen/Q-maatschappij/Q3-privacy/Q3.2-onderzoek-werkt-de-maatregel/lesplan.md) | hv |
| Q4.1 | [Kunst, muziek en games in een digitale wereld](lessen/Q-maatschappij/Q4-cultuur/Q4.1-kunst-muziek-en-games/lesplan.md) | hv |
| Q4.2 | [Eindopdracht: een standpunt onderbouwen](lessen/Q-maatschappij/Q4-cultuur/Q4.2-eindopdracht-onderbouwd-standpunt/lesplan.md) | hv |
| Q2.3 | [Algoritmen die over mensen beslissen](lessen/Q-maatschappij/Q2-recht/Q2.3-algoritmen-die-over-mensen-beslissen/lesplan.md) | v |
| Q1.5 | [Een toekomstscenario onderbouwen](lessen/Q-maatschappij/Q1-impact/Q1.5-een-toekomstscenario-onderbouwen/lesplan.md) | v |

#### R: Computational science

| Code | Les | Niveau |
| --- | --- | --- |
| R1.1 | [Modellen en simulaties: de werkelijkheid nabouwen](lessen/R-computational-science/R1-modelleren/R1.1-waarom-nabouwen/lesplan.md) | hv |
| R1.2 | [Een model maken: van metingen naar regels](lessen/R-computational-science/R1-modelleren/R1.2-van-verschijnsel-naar-regels/lesplan.md) | hv |
| R1.3 | [Een model laten lopen: stap voor stap in de tijd](lessen/R-computational-science/R1-modelleren/R1.3-stap-voor-stap-in-de-tijd/lesplan.md) | hv |
| R1.4 | [Toeval in een model](lessen/R-computational-science/R1-modelleren/R1.4-toeval-in-een-model/lesplan.md) | hv |
| R2.1 | [Een epidemie simuleren](lessen/R-computational-science/R2-simuleren/R2.1-een-epidemie-simuleren/lesplan.md) | hv |
| R2.2 | [Eenvoudige regels, ingewikkeld gedrag](lessen/R-computational-science/R2-simuleren/R2.2-eenvoudige-regels/lesplan.md) | hv |
| R2.3 | [Klopt het model? Vergelijken met metingen](lessen/R-computational-science/R2-simuleren/R2.3-klopt-het-model/lesplan.md) | hv |
| R2.4 | [Experimenteren met een simulatie](lessen/R-computational-science/R2-simuleren/R2.4-proeven-doen-met-een-simulatie/lesplan.md) | hv |
| R2.5 | [Practicum: je eigen model bouwen](lessen/R-computational-science/R2-simuleren/R2.5-practicum-een-eigen-model/lesplan.md) | hv |
| R2.6 | [Eindopdracht: een vraag beantwoorden met je model](lessen/R-computational-science/R2-simuleren/R2.6-eindopdracht-een-vraag-uit-een-ander-vak/lesplan.md) | hv |
| R1.5 | [Hoe gevoelig is een model?](lessen/R-computational-science/R1-modelleren/R1.5-hoe-gevoelig-is-het-model/lesplan.md) | v |
| R2.7 | [Afrondingsfouten die oplopen](lessen/R-computational-science/R2-simuleren/R2.7-rekenfouten-die-oplopen/lesplan.md) | v |

## Bouwvolgorde

De lessen worden per domein gebouwd en per batch samengevoegd. Elke les gaat langs een reviewer die de checklist in [lesmodel.md](lesmodel.md) en deze kaart naloopt.

| Batch | Inhoud | Lessen |
| --- | --- | --- |
| 0 | Kaart, lesmodel en voorbeeldles B1.3 | 1 |
| 1 | S en D1.1 tot en met D1.12 | 14 |
| 2 | D1.13 tot en met D1.28 en D2 | 22 |
| 3 | B1 en B2 | 12 |
| 4 | B3, B4 en C | 26 |
| 5 | E en F | 22 |
| 6 | P | 12 |
| 7 tot 10 | Keuzethema's G tot en met N, twee per batch | 96 |
| 11 en 12 | Keuzethema's O tot en met R, twee per batch | 48 |
