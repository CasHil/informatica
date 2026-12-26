# Antwoorden Q3.1: Privacy beschermen met techniek, wet en gedrag

Bronnen: AVG (Verordening (EU) 2016/679) art. 5, 25, 32, 33 en 83, autoriteitpersoonsgegevens.nl, Sweeney (2000, 2002). Geraadpleegd 2026-12-07: eur-lex.europa.eu/eli/reg/2016/679/oj, Sweeney (2000) en Sweeney (2002), doi:10.1142/S0218488502001648.

Alle tabellen zijn met python3 nagerekend (tellen van groepen met een dictionary).

## Opdracht 1

| | Soort | Houdt tegen | Het gat |
| --- | --- | --- | --- |
| a (T1) | technisch (het systeem wist zelf) | dat oude ritten jarenlang blijven liggen | in die 30 dagen kan er nog steeds iets lekken; wat al gelekt is, wist niemand |
| b (T1) | juridisch (een regel verplicht Trapper) | dat een lek lang geheim blijft voor de toezichthouder (de leden zelf moet Trapper alleen waarschuwen bij een hoog risico) | melden voorkomt het lek niet; het werkt alleen als Trapper het lek merkt en zich aan de regel houdt |
| c (T1) | sociaal (leden spreken het af) | dat een route naar iemands huis rondgaat in de club | werkt alleen als iedereen zich eraan houdt; wat een buitenstaander deelt, valt erbuiten |

Een mengvorm bij b of c is goed als de leerling zegt wie het uitvoert. Bijvoorbeeld bij c: "Trapper kan de afspraak afdwingen met een instelling": dan is de afspraak sociaal en de instelling technisch.

Veelgemaakte fout: bij a "juridisch" omdat de AVG bewaren beperkt. De maatregel zelf (automatisch wissen) is technisch; de regel dat het moet is juridisch. Vraag: "Wie voert het uit?"

## Opdracht 2

**a.** (T1) k = 1. Alle acht staan er alleen in (alle acht rijen zijn verschillend).

**b.** (T1)

| Versimpeling | Groepen (grootte) | k |
| --- | --- | --- |
| A: wijk weg | leeftijd en school: zes groepen, vier staan er alleen, twee zijn een groep van 2 (16 havo en 17 havo) | 1 |
| B: wijk en school weg | leeftijd: 14, 15, 16 en 17 hebben elk 2 leden | 2 |
| C: leeftijdsgroep en school | 14 of 15 met vwo: 2; 14 of 15 met havo: 2; 16 of 17 met havo: 4 | 2 |

Bij A (leeftijd en school): de groepen zijn (14 vwo), (14 havo), (15 havo), (15 vwo), (16 havo) × 2 en (17 havo) × 2. De kleinste groep is dus 1: k = 1. (Controle met python3: groepen [1, 1, 1, 1, 2, 2], k = 1.)

**c.** (T2) Versimpeling C: k = 2 en twee kolommen blijven over (leeftijdsgroep en school). Versimpeling B geeft ook k = 2, maar houdt maar één kolom. De club wil zoveel mogelijk houden, dus C.

**d.** (T2) Voorbeelden: "Hoeveel leden komen uit Noord?" (de wijk is weg), "Hoeveel leden zijn 15?" (de leeftijd is in groepen). Elke vraag die de weggelaten of grovere gegevens nodig heeft, is goed.

Alle combinaties, voor de docent (python3, k en het aantal leden dat alleen staat): leeftijd, wijk en school: k = 1 (8 alleen); leeftijd en wijk: k = 1 (6 alleen); leeftijd en school: k = 1 (4 alleen); alleen leeftijd: k = 2; leeftijdsgroep, wijk en school: k = 1 (4 alleen); leeftijdsgroep en wijk: k = 1 (3 alleen); leeftijdsgroep en school: k = 2; alleen leeftijdsgroep: k = 4; wijk en school: k = 1 (4 alleen); alleen wijk: k = 1; alleen school: k = 2.

## Opdracht 3

(T2) Voorbeelden (elke maatregel met een kloppend gat is goed):

| Soort | Maatregel | Houdt tegen | Het gat |
| --- | --- | --- | --- |
| Technisch | de app versleutelt de cijfers; of: cijfers worden na een jaar vanzelf gewist | iemand die een kopie van de database steelt leest ze niet; oude cijfers blijven niet liggen | de sleutel kan gelekt worden; in dat jaar kan er nog van alles gebeuren |
| Juridisch | een regel dat Studiehulp een lek binnen 72 uur meldt en niet meer bewaart dan nodig | stille lekken en eindeloos bewaren | werkt alleen met naleving en toezicht; een regel stopt het lek niet |
| Sociaal | jij vult je school niet in; of: je deelt je cijfers niet met de hele klas | dat jouw gegevens in een lek zitten | beschermt alleen jou; wat anderen over je delen, is niet van jou |

Let bij het gat op de zin "werkt alleen als": dat is de test voor een goed gat. Een gat dat alleen "het is niet perfect" zegt, is te vaag. Vraag door: "Wat gebeurt er dan?"

## Opdracht 4 (vwo)

**a.** (T2) Yara heeft diabetes, ook al is haar rij niet te vinden: in die groep (742*, 2010 of 2011) hebben alle drie diabetes.

**b.** (T2) Sam woont in 741*, geboren in 2013: een van de rijen 4 tot en met 6. Zeker is: geen diabetes (niemand in die groep heeft het). Niet zeker: welke rij het is, en of Sam astma heeft (één op drie).

**c.** (I) k telt hoeveel rijen er passen, niet hoeveel verschillende bijzonderheden er in de groep zitten. In groep 1 passen drie rijen en toch weet je alles.

**d.** (I) Voorbeelden: de twee groepen samenvoegen tot één groep van zes (k = 6; in de groep zitten drie keer diabetes, twee keer geen en één keer astma, dus niemand is zeker); kosten: de club weet niet meer in welk deel van de stad of welk geboortejaar diabetes voorkomt. Of: de bijzonderheid weghalen (kosten: de club kan er geen vragen meer over stellen). Niet goed: de bijzonderheid grover maken tot "ziek of niet", want dan zijn de drie rijen in groep 1 nog steeds hetzelfde.

## Opdracht 5

(T2) Eigen antwoord. Vwo schrijft bij elke maatregel ook het gat. Goed is een maatregel die bij de soort past en die de leerling kan aanwijzen in de app of de privacyverklaring. Controleer de soort met "wie of wat voert het uit?". Voorbeelden:

- Technisch: berichten zijn versleuteld; automatisch uitloggen; een tweede stap bij het inloggen (zie E2.3).
- Juridisch: de privacyverklaring noemt de bewaartermijn, de reden en hoe je inzage vraagt (zie F3.2); de app moet een lek melden.
- Sociaal: wat jij zelf doet of afspreekt (minder invullen, een afspraak met vrienden). Een instelling die je zelf kiest (profiel op privé, locatie uit) is een mengvorm: jouw keuze is sociaal, de instelling technisch. Reken beide goed als de leerling zegt wie wat uitvoert.

## Opdracht 6

**a.** (I) Yara heeft diabetes. Er ging één lid weg en het aantal met diabetes daalde met één.

**b.** (I) Het verschil tussen de twee berichten gaat over precies één persoon.

**c.** (I) Elke redelijke maatregel met een gat is goed. Bijvoorbeeld: de club noemt het aantal maar één keer per jaar. Gat: stopt er in dat jaar maar één lid, dan zie je het verschil nog. Of: de club noemt geen medische aantallen meer. Gat: dan kan niemand die cijfers nog gebruiken, en oude berichten blijven bestaan.

## Het exit-ticket

1. (T1) Doel 1. Sociaal. De leden doen het, door een afspraak. Veelgemaakte fouten: "juridisch" omdat het een afspraak is, of "technisch" omdat het om een app gaat.
2. (R) Doel 2. Er passen minstens drie leden bij mijn gegevens en ik weet niet welke van de drie ik ben. Het kost: de club kan minder vragen beantwoorden (het detail is weg). Veelgemaakte fouten: "er zijn drie leden in de lijst" en "het kost niets".
3. (T1) Doel 3. Elke maatregel met een gat dat klopt. Voorbeelden: een regel werkt alleen als iemand zich eraan houdt en controleert; grover maken laat een groep met dezelfde bijzonderheid open; minder delen beschermt alleen jezelf. Veelgemaakte fouten: een maatregel zonder gat, of een gat als "het is niet perfect".
4. Geen label: wat de leerling nog niet snapt; noteer en neem mee naar Q3.2.

## Controle van de tellingen (python3)

```python
from collections import Counter
leden = [(16, "Zuid", "havo"), (14, "Noord", "vwo"), (17, "Oost", "havo"), (15, "Oost", "vwo"),
         (14, "Oost", "havo"), (16, "Oost", "havo"), (17, "Noord", "havo"), (15, "Oost", "havo")]
def k(sleutel):
    groepen = Counter(sleutel(lid) for lid in leden)
    return min(groepen.values()), sorted(groepen.values())
print(k(lambda l: l))                                       # (1, [1, 1, 1, 1, 1, 1, 1, 1])
print(k(lambda l: (l[0], l[2])))                            # A: (1, [1, 1, 1, 1, 2, 2])
print(k(lambda l: l[0]))                                    # B: (2, [2, 2, 2, 2])
print(k(lambda l: (l[0] >= 16, l[2])))                      # C: (2, [2, 2, 4])
```
