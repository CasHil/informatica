# Toetsvragen B: Grondslagen

## B1.1-1 (R, havo en vwo)

Noem de drie eisen waaraan een stappenplan moet voldoen om een algoritme te zijn.

### Antwoord

- (1) Twee van deze drie: elke stap is precies; het werkt voor elke invoer; het stopt altijd.
- (1) Ook de derde eis.

## B1.1-2 (T1, havo en vwo)

Een automaat geeft munten van 50 cent terug met dit algoritme:

1. Zet `aantal` op 0.
2. Zolang `over` minstens 50 is: trek 50 van `over` af en tel 1 op bij `aantal`.
3. Geef `aantal` en `over` als uitvoer.

De invoer is `over` = 180. Maak een spoortabel met `over` en `aantal` en schrijf de uitvoer op.

### Antwoord

| | over | aantal |
| --- | --- | --- |
| begin | 180 | 0 |
| na keer 1 | 130 | 1 |
| na keer 2 | 80 | 2 |
| na keer 3 | 30 | 3 |

- (1) De tabel begint met 180 en 0, en `over` wordt per keer 50 kleiner.
- (1) De herhaling stopt bij 30, want 30 is kleiner dan 50.
- (1) Uitvoer: 3 en 30.

**Veelgemaakte fout.** Nog een keer 50 aftrekken: dan wordt `over` −20.

## B1.1-3 (T2, havo en vwo)

Een robot geeft een plant water met dit stappenplan:

1. Meet de vochtigheid.
2. Zolang de vochtigheid niet precies 60 is: geef een scheut water. De vochtigheid gaat dan 4 omhoog.
3. Meld "klaar".

Bij een vochtigheid van 48 werkt het. Bo zegt: "Dus het is een algoritme." Leg met een andere beginwaarde uit dat Bo ongelijk heeft, en verbeter stap 2.

### Antwoord

- (1) Een beginwaarde waarbij de robot 60 overslaat, bijvoorbeeld 50: 50, 54, 58, 62, 66 en zo verder. Een waarde boven de 60 is ook goed.
- (1) Het stappenplan stopt dan nooit, dus het is geen algoritme.
- (1) Verbetering: "Zolang de vochtigheid lager is dan 60".

## B1.2-1 (T1, havo en vwo)

Op een plank staan dozen met deze nummers. De plekken tellen vanaf 0.

| plek | 0 | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- | --- |
| **nummer** | 44 | 8 | 31 | 17 | 60 | 25 |

Je zoekt met lineair zoeken eerst nummer 17 en daarna nummer 50. Schrijf voor allebei de uitkomst en het aantal vergelijkingen op.

### Antwoord

- (1) 17: plek 3, na 4 vergelijkingen.
- (1) 50: uitkomst −1, na 6 vergelijkingen.

**Veelgemaakte fout.** 3 vergelijkingen bij 17: de plek is niet hetzelfde als het aantal.

## B1.2-2 (T1, havo en vwo)

```python
def zoek(lijst, doel):
    for i in range(len(lijst)):
        if lijst[i] == doel:
            return i
    return -1

print(zoek([6, 3, 9, 3, 5], 3))
```

Wat komt er op het scherm?

- A. `1`
- B. `3`
- C. `1` en daarna `3`

### Antwoord

- (1) A

Bij de eerste 3, op plek 1, stopt `return` de hele functie. Wie B of C kiest, denkt dat de lus doorloopt.

## B1.2-3 (T2, havo en vwo)

Een magazijn zoekt een pakket met lineair zoeken. De pakketten liggen door elkaar. Bij 240 pakketten duurt het zoeken in het ergste geval 12 seconden. Volgend jaar liggen er 720 pakketten. Bereken hoe lang het dan in het ergste geval duurt en leg je berekening uit.

### Antwoord

- (1) In het ergste geval bekijk je elk pakket, dus drie keer zoveel pakketten is drie keer zoveel vergelijkingen.
- (1) 3 × 12 = 36 seconden.

## B1.3-1 (T1, havo en vwo)

| index | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **getal** | 4 | 9 | 13 | 18 | 22 | 27 | 35 | 41 | 48 | 52 | 59 | 63 | 70 | 77 | 86 |

Zoek 59 met binair zoeken. Schrijf per ronde `laag`, `hoog` en `midden` op.

### Antwoord

| ronde | laag | hoog | midden | getal |
| --- | --- | --- | --- | --- |
| 1 | 0 | 14 | 7 | 41 |
| 2 | 8 | 14 | 11 | 63 |
| 3 | 8 | 10 | 9 | 52 |
| 4 | 10 | 10 | 10 | 59 |

- (1) Ronde 1 en 2 goed.
- (1) Ronde 3 goed.
- (1) Ronde 4 goed, en daarna gestopt.

Reken een fout maar één keer aan: wie daarna goed verder rekent, krijgt de andere punten.

## B1.3-2 (R, havo en vwo)

Aan welke voorwaarde moet een lijst voldoen voordat je er binair in mag zoeken?

### Antwoord

- (1) De lijst is gesorteerd (staat op volgorde).

## B1.3-3 (T1, havo en vwo)

Een gesorteerde lijst heeft 2000 namen. Bepaal hoeveel vergelijkingen binair zoeken hoogstens doet. Laat zien hoe je eraan komt.

### Antwoord

- (1) Steeds halveren en naar beneden afronden: 2000, 1000, 500, 250, 125, 62, 31, 15, 7, 3, 1.
- (1) Dat zijn 11 vergelijkingen.

Vwo mag ook ⌊log₂ 2000⌋ + 1 = 11 gebruiken.

**Veelgemaakte fout.** 10: de laatste vergelijking is niet meegeteld.

## B1.3-4 (I, havo en vwo)

Kim zegt: "In een gesorteerde lijst is binair zoeken altijd sneller dan lineair zoeken." Beoordeel de uitspraak van Kim. Gebruik een lijst van 40 getallen. Noem aantallen vergelijkingen voor een tegenvoorbeeld en voor het ergste geval.

### Antwoord

- (1) De uitspraak klopt niet, door het woord "altijd".
- (1) Een tegenvoorbeeld met aantallen: staat het getal vooraan, dan is lineair zoeken klaar na 1 vergelijking en heeft binair zoeken er meer nodig (5).
- (1) In het ergste geval heeft Kim wel gelijk: lineair 40 vergelijkingen, binair hoogstens 6.

## B1.4-1 (T1, havo en vwo)

Sorteer 33, 12, 45, 9, 27 met sorteren door selectie (selection sort), het kleinste getal vooraan. Schrijf de rij op na ronde 1, na ronde 2 en na ronde 3.

### Antwoord

- (1) Na ronde 1: 9, 12, 45, 33, 27.
- (1) Na ronde 2: 9, 12, 45, 33, 27. De 12 stond al goed.
- (1) Na ronde 3: 9, 12, 27, 33, 45.

**Veelgemaakte fout.** De 9 vooraan zetten en de rest laten opschuiven. Bij selection sort ruilen twee getallen van plek.

## B1.4-2 (T1, havo en vwo)

Deze regels wisselen `rij[i]` en `rij[k]`, maar ze staan door elkaar:

```text
regel P:  rij[k] = hulp
regel Q:  hulp = rij[i]
regel R:  rij[i] = rij[k]
```

Schrijf de goede volgorde op en leg uit waarvoor `hulp` nodig is.

### Antwoord

- (1) Q, R, P.
- (1) Na regel R staat in `rij[i]` de andere waarde. Zonder `hulp` ben je de oude waarde van `rij[i]` kwijt.

## B1.4-3 (T2, havo en vwo)

Een lijst van 500 namen staat door elkaar. Je kent deze aantallen vergelijkingen:

| wat je doet | vergelijkingen |
| --- | --- |
| de lijst één keer sorteren | 124 750 |
| één keer lineair zoeken (ergste geval) | 500 |
| één keer binair zoeken (ergste geval) | 9 |

Je gaat 1000 keer een naam zoeken. Laat met een berekening zien of het de moeite waard is om eerst te sorteren.

### Antwoord

- (1) Zonder sorteren: 1000 × 500 = 500 000 vergelijkingen.
- (1) Met sorteren: 124 750 + 1000 × 9 = 133 750 vergelijkingen.
- (1) Conclusie die bij de berekening past: ja, eerst sorteren is de moeite waard.

## B1.5-1 (T1, havo en vwo)

Sorteer 6, 2, 9, 4 met insertion sort. Schrijf de rij op na elke ronde en geef het totale aantal vergelijkingen.

### Antwoord

- (1) Na ronde 1: 2, 6, 9, 4. Na ronde 2: 2, 6, 9, 4.
- (1) Na ronde 3: 2, 4, 6, 9.
- (1) 1 + 1 + 3 = 5 vergelijkingen.

**Veelgemaakte fout.** 3 of 4 vergelijkingen: een vergelijking met het antwoord "nee" telt ook mee.

## B1.5-2 (T2, havo en vwo)

Een game bewaart 200 scores op volgorde van laag naar hoog. Er komt achteraan één nieuwe score bij en daarna sorteert de game de lijst opnieuw. Kies insertion sort of selection sort. Leg je keuze uit met het aantal vergelijkingen.

### Antwoord

- (1) Insertion sort.
- (1) De 200 oude scores liggen elk na hoogstens één vergelijking goed, en alleen de nieuwe schuift. Dat zijn hoogstens 199 + 200 = 399 vergelijkingen. Selection sort zoekt elke ronde de hele rest door, dus dat zijn er veel meer (20 100). De exacte aantallen hoeven niet.

## B1.5-3 (I, havo en vwo)

Naomi laat twee programma's dezelfde rij van 10 getallen sorteren. Het ene gebruikt insertion sort, het andere selection sort. Ze meet dit:

| programma | vergelijkingen | wissels |
| --- | --- | --- |
| X | 45 | 0 |
| Y | 9 | 0 |

Beredeneer welk programma selection sort gebruikt en wat je weet over de rij van Naomi.

### Antwoord

- (1) X is selection sort: dat doet bij 10 getallen altijd 9 + 8 + … + 1 = 45 vergelijkingen.
- (1) Y is insertion sort in het beste geval: één vergelijking per ronde.
- (1) De rij stond al op volgorde, want er is niets gewisseld.

## B1.6-1 (T1, havo en vwo)

Voeg de gesorteerde rijen 3, 8, 14 en 5, 6, 20 samen zoals merge sort dat doet. Schrijf de nieuwe rij op en het aantal vergelijkingen.

### Antwoord

- (1) 3, 5, 6, 8, 14, 20.
- (1) 5 vergelijkingen. De 20 blijft over en hoeft niet meer vergeleken te worden.

## B1.6-2 (T1, havo en vwo)

Sorteer 19, 4, 12, 7, 30, 2, 25, 9 met merge sort. Schrijf de rijtjes op na elke samenvoegronde.

### Antwoord

- (1) Paren: 4 19, 7 12, 2 30, 9 25.
- (1) Viertallen: 4 7 12 19 en 2 9 25 30.
- (1) De hele rij: 2 4 7 9 12 19 25 30.

## B1.6-3 (R, havo en vwo)

Hoe splitst merge sort een rij?

- A. In het midden, zonder naar de getallen te kijken.
- B. De kleine getallen links en de grote getallen rechts.
- C. Op de plek waar de volgorde voor het eerst niet klopt.

### Antwoord

- (1) A

## B1.7-1 (T1, havo en vwo)

Selection sort doet bij 300 getallen ongeveer 45 000 vergelijkingen. Hoeveel zijn het er ongeveer bij 600 en bij 1200 getallen?

### Antwoord

- (1) Bij 600 ongeveer 180 000: twee keer zoveel getallen is vier keer zoveel werk.
- (1) Bij 1200 ongeveer 720 000.

**Veelgemaakte fout.** 90 000 en 180 000: verdubbeld in plaats van keer vier.

## B1.7-2 (T2, havo en vwo)

Twee programma's bewerken foto's. Dit zijn de gemeten tijden in seconden:

| foto's | programma P | programma Q |
| --- | --- | --- |
| 1000 | 3 | 1 |
| 2000 | 6 | 4 |
| 4000 | 12 | 16 |

Je hebt 16 000 foto's. Welk programma kies je? Leg uit met de groei van allebei en een berekening.

### Antwoord

- (1) P groeit lineair: twee keer zoveel foto's kost twee keer zoveel tijd. Q groeit kwadratisch: vier keer zoveel tijd.
- (1) Bij 16 000 foto's kost P 48 seconden en Q 256 seconden.
- (1) Keuze voor P, passend bij de berekening.

## B1.7-3 (R, havo en vwo)

Een gesorteerde lijst wordt twee keer zo lang. Wat gebeurt er met het grootste aantal vergelijkingen bij binair zoeken?

- A. Er komt er één bij.
- B. Het wordt twee keer zo groot.
- C. Het wordt vier keer zo groot.

### Antwoord

- (1) A

## B1.8-1 (T2, havo en vwo)

Deze functie moet `True` geven als een lijst op volgorde staat, van klein naar groot:

```python
def op_volgorde(lijst):
    return lijst[0] <= lijst[-1]
```

Geef een lijst waarmee je bewijst dat de functie niet klopt. Schrijf erbij wat de functie geeft en wat het goede antwoord is.

### Antwoord

- (1) Een lijst die niet op volgorde staat en waarvan het eerste getal niet groter is dan het laatste, bijvoorbeeld [1, 5, 3].
- (1) De functie geeft `True`.
- (1) Het goede antwoord is `False`.

De lege lijst is ook goed: de functie stopt dan met een foutmelding, terwijl een lege lijst op volgorde staat.

## B1.8-2 (R, havo en vwo)

Leg uit wat een preconditie is en wat een postconditie is.

### Antwoord

- (1) Preconditie: wat waar moet zijn voordat het algoritme begint.
- (1) Postconditie: wat het algoritme belooft als het klaar is.

## B1.8-3 (T1, havo en vwo)

Bij selection sort geldt: na ronde k staan de k kleinste getallen vooraan, op volgorde. Een programma begint met 24, 7, 15, 3, 19. Na ronde 2 staat vooraan 3, 15. Wat hoort er na ronde 2 vooraan te staan? En wat na ronde 3?

### Antwoord

- (1) Na ronde 2: 3, 7. Het programma maakt dus een fout.
- (1) Na ronde 3: 3, 7, 15.

## B1.8-4 (I, havo en vwo)

Bij selection sort geldt: na ronde k staan de k kleinste getallen vooraan, op volgorde. Een lijst heeft 5 getallen. Leg uit waarom de hele lijst na ronde 4 al goed staat, terwijl de zin maar over 4 getallen gaat.

### Antwoord

- (1) Na ronde 4 staan de 4 kleinste getallen vooraan, op volgorde. Er blijft één getal over.
- (1) Dat getal hoort niet bij de 4 kleinste, dus het is minstens zo groot als de rest. Het staat achteraan, en daar hoort het.

## B1.9-1 (T1, havo en vwo)

![Graaf met zes knopen. A-B 4, A-C 2, B-C 1, B-D 5, C-D 8, C-E 10, D-E 2, D-F 6, E-F 3.](figuren/graaf.svg)

Bepaal met het algoritme van Dijkstra de kortste route van A naar F. Vul een tabel in met voor elke knoop de afstand en via welke knoop je komt. Schrijf daarna de route en de lengte op.

### Antwoord

| knoop | A | C | B | D | E | F |
| --- | --- | --- | --- | --- | --- | --- |
| afstand | 0 | 2 | 3 | 8 | 10 | 13 |
| via | | A | C | B | D | E |

- (1) C heeft afstand 2 en B wordt verbeterd van 4 naar 3, via C.
- (1) D wordt 8, via B.
- (1) E wordt 10, via D, en F wordt 13, via E.
- (1) De route is A, C, B, D, E, F, met lengte 13.

**Veelgemaakte fout.** B op 4 laten staan: een afstand mag nog verbeteren zolang de knoop niet vastligt.

## B1.9-2 (T2, havo en vwo)

Vier plekken liggen aan deze fietspaden (in minuten): huis-park 1, park-school 9, huis-brug 4, brug-school 3. Finn fietst van huis naar school en kiest op elke plek het kortste pad dat hij nog niet heeft gehad. Laat met een berekening zien of hij zo de snelste route vindt.

### Antwoord

- (1) Finn kiest huis, park, school: 1 + 9 = 10 minuten.
- (1) Via de brug is het 4 + 3 = 7 minuten. Hij vindt de snelste route dus niet.

## B1.9-3 (T1, havo en vwo)

Je beschrijft een natuurgebied als een graaf. Tussen de hutten lopen paden en van elk pad weet je de lengte. Schrijf op wat de knopen, de kanten en de gewichten zijn.

### Antwoord

- (1) De knopen zijn de hutten en de kanten zijn de paden ertussen.
- (1) De gewichten zijn de lengtes van de paden.

## B1.9-4 (I, havo en vwo)

In een graaf met positieve gewichten is A, B, C de kortste route van A naar C. Er loopt ook een kant direct van A naar C.

Iemand past de gewichten aan. Beredeneer voor allebei de gevallen of A, B, C zeker de kortste route blijft.

- Geval 1: elk gewicht wordt twee keer zo groot.
- Geval 2: bij elk gewicht komt 5 op.

### Antwoord

- (1) Geval 1: ja, de route blijft de kortste.
- (1) Elke route wordt precies twee keer zo lang, dus de volgorde van kort naar lang verandert niet.
- (1) Geval 2: nee, dat is niet zeker.
- (1) Bij A, B, C komt 10 op (twee kanten) en bij de directe kant maar 5. Voorbeeld: 1 + 1 = 2 tegen 3 wordt 12 tegen 8.

## B1.10-1 (T1, vwo)

Een computer doet 4 000 000 stappen per seconde. Programma P kost n² stappen, programma Q kost 2ⁿ stappen.

Bereken voor allebei de grootste n die in één seconde past. Bereken die daarna opnieuw voor een computer die 100 keer zo snel is.

### Antwoord

- (1) P: n = 2000, want 2000² = 4 000 000.
- (1) Q: n = 21, want 2²¹ = 2 097 152 past en 2²² = 4 194 304 niet.
- (1) P op de snelle computer: n = 20 000, want 20 000² = 400 000 000.
- (1) Q op de snelle computer: n = 28, want 2²⁸ = 268 435 456 past en 2²⁹ niet.

## B1.10-2 (T1, vwo)

Schrijf de groeiklasse in O-notatie:

- programma A: 3n² + 50n + 400 stappen
- programma B: 2ⁿ + 7n³ stappen

### Antwoord

- (1) A is O(n²).
- (1) B is O(2ⁿ).

## B1.10-3 (I, vwo)

Programma A doet n² stappen, programma B doet 30n + 64 stappen. Iris zegt: "B is O(n) en A is O(n²), dus B is altijd sneller." Beoordeel de uitspraak van Iris en bepaal vanaf welke n programma B minder stappen doet. Leg ook uit wat O-notatie wel zegt.

### Antwoord

- (1) De uitspraak klopt niet: bij kleine n doet A minder stappen, bijvoorbeeld bij n = 10: 100 tegen 364.
- (1) Bij n = 32 doen ze allebei 1024 stappen. Vanaf n = 33 doet B er minder (1054 tegen 1089).
- (1) O-notatie zegt alleen iets over de groei bij grote n, niet over elke n.

## B2.1-1 (T1, havo en vwo)

Dit is een keten: `kop → Ali → Sem → Bo → ×`. Je voegt Iris in na Sem. Schrijf de twee wijzers op die je instelt, in de goede volgorde, en teken de keten daarna.

### Antwoord

- (1) Eerst wijst Iris naar Bo, daarna wijst Sem naar Iris.
- (1) De volgorde klopt. Andersom ben je Bo kwijt.
- (1) `kop → Ali → Sem → Iris → Bo → ×`

## B2.1-2 (T1, havo en vwo)

Een rij en een keten hebben allebei 730 elementen. Je voegt vooraan een element in. Een element opschuiven of neerzetten is 1 stap. Een nieuwe knoop maken, met zijn wijzer erin, is 1 stap. De kop of de wijzer van een andere knoop aanpassen is ook 1 stap. Hoeveel stappen kost het invoegen in de rij? En in de keten?

### Antwoord

- (1) Rij: 731 stappen (730 opschuiven en 1 neerzetten).
- (1) Keten: 2 stappen (de nieuwe knoop maken en de kop aanpassen).

## B2.1-3 (T2, havo en vwo)

Een tekenprogramma onthoudt elke actie, zodat je die ongedaan kunt maken. Een nieuwe actie komt altijd vooraan. Bij "ongedaan maken" pakt het programma de voorste actie weg. Er zijn soms 50 000 acties. Kies een rij of een keten en leg je keuze uit met stappen.

### Antwoord

- (1) Een keten.
- (1) Vooraan invoegen kost bij een keten steeds 2 stappen, hoe lang de keten ook is.
- (1) Bij een rij schuiven alle andere acties op: tot 50 000 stappen per actie.

Ook goed: een rij met de nieuwste actie achteraan, met de reden dat er dan niets opschuift.

## B2.2-1 (T1, havo en vwo)

Kies bij elk gegeven een tupel, een record of een rij. Geef bij elke keuze een reden.

1. De stand van een wedstrijd: altijd eerst de punten van thuis en dan die van uit.
2. Alle temperaturen van een weerstation. Elk uur komt er één bij.
3. Een boek met een titel, een schrijver en een jaar.

### Antwoord

- (1) 1: een tupel, want het zijn altijd twee waarden in een vaste volgorde.
- (1) 2: een rij, want het zijn veel waarden van dezelfde soort en er komen er steeds bij.
- (1) 3: een record, want het aantal is vast en er is geen vaste afspraak over de volgorde, dus je hebt namen nodig.

## B2.2-2 (T1, havo en vwo)

Een winkel bewaart van een koptelefoon het merk (Sonar), het gewicht in gram (250), de prijs (89,95) en of hij een draad heeft (nee).

Schrijf dit record als dictionary in Python. Noem bij elk veld het datatype. Schrijf daarna de regel die de prijs op het scherm zet.

### Antwoord

```python
koptelefoon = {"merk": "Sonar", "gewicht": 250, "prijs": 89.95, "draad": False}
print(koptelefoon["prijs"])
```

- (1) Een dictionary met vier veldnamen tussen aanhalingstekens.
- (1) De waarden zijn goed geschreven: tekst met aanhalingstekens, een punt in 89.95 en `False` met een hoofdletter.
- (1) De datatypes: tekst, geheel getal, kommagetal en waar/onwaar (str, int, float, bool).
- (1) `print(koptelefoon["prijs"])`

## B2.2-3 (R, havo en vwo)

Hoe vraag je een waarde op uit een rij? En hoe uit een record?

### Antwoord

- (1) Uit een rij met de index (het nummer van de plek).
- (1) Uit een record met de veldnaam.

## B2.3-1 (T1, havo en vwo)

Zet deze getallen in deze volgorde in een lege zoekboom: 25, 40, 12, 18, 33, 50. Teken de boom en schrijf de bladeren op.

### Antwoord

```text
        25
      /    \
    12      40
      \    /  \
      18  33   50
```

- (1) 25 is de wortel, met 12 links en 40 rechts.
- (1) 18 staat rechts onder 12, 33 links onder 40 en 50 rechts onder 40.
- (1) De bladeren zijn 18, 33 en 50.

## B2.3-2 (T2, havo en vwo)

![Boom met wortel 50. Links onder 50 staat 30, rechts 70. Onder 30 staan 20 en 60, onder 70 staan 65 en 90.](figuren/boom.svg)

Is dit een zoekboom? Leg je antwoord uit.

### Antwoord

- (1) Nee.
- (1) 60 staat links van de wortel, terwijl 60 groter is dan 50. Links van een knoop moet alles kleiner zijn, ook de kleinkinderen.

**Veelgemaakte fout.** "Ja, want 60 is groter dan 30." De leerling vergelijkt een knoop alleen met de knoop erboven.

## B2.3-3 (T2, havo en vwo)

Je zet de getallen 2, 4, 6, 8 en 10 in een lege zoekboom. Dat kan in deze twee volgordes:

- volgorde P: 2, 4, 6, 8, 10
- volgorde Q: 8, 4, 10, 2, 6

Hoeveel knopen bekijk je in elke boom als je 10 zoekt? Leg het verschil uit.

### Antwoord

- (1) P: 5 knopen.
- (1) Q: 2 knopen (8 en 10).
- (1) Bij P komt elk getal rechts onder het vorige: de boom is scheef en werkt als een lijst. Bij Q is de boom in balans, dus bij elke stap valt een groot deel af.

## B2.4-1 (T1, havo en vwo)

Dit zijn de stappen per bewerking bij ongeveer 2000 gegevens:

| bewerking | rij | keten | boom in balans |
| --- | --- | --- | --- |
| zoeken op waarde | 2000 | 2000 | 11 |
| toevoegen | 1 | 2 | 12 |

Een app voegt 4000 keer iets toe en zoekt 300 keer. Bereken het totaal voor alle drie en schrijf op welke het minste werk doet. Het aantal gegevens blijft ongeveer 2000, omdat er steeds oude gegevens worden gewist.

### Antwoord

- (1) Rij: 4000 × 1 + 300 × 2000 = 604 000.
- (1) Keten: 4000 × 2 + 300 × 2000 = 608 000.
- (1) Boom: 4000 × 12 + 300 × 11 = 51 300. De boom doet het minste werk.

## B2.4-2 (T1, havo en vwo)

Kies bij elke situatie de structuur die het best past: tupel, record, rij, keten of boom.

1. De onderdelen van een bedrijf: afdelingen, met teams in elke afdeling.
2. Een tijd als twee getallen zonder naam erbij: altijd eerst het uur, dan de minuut.
3. 100 000 kentekens waarin de politie de hele dag zoekt. Er komen elke dag kentekens bij.

### Antwoord

- (1) 1: een boom.
- (1) 2: een tupel.
- (1) 3: een boom (een zoekboom in balans).

## B2.4-3 (I, havo en vwo)

Een docent bewaart de namen van een klas van 28 leerlingen. Lotte zegt: "Neem een zoekboom, want daarin zoek je het snelst." Beoordeel het advies van Lotte en schrijf op welke structuur jij kiest. Bedenk ook een verandering waardoor haar advies wel goed zou zijn.

### Antwoord

- (1) Het advies is niet goed: bij 28 namen scheelt zoeken hoogstens 28 tegen 5 stappen, en dat merk je niet.
- (1) Een rij is eenvoudiger (eleganter): korter en met minder kans op fouten.
- (1) Een passende verandering: heel veel namen waarin je vaak zoekt, bijvoorbeeld alle leerlingen van Nederland.

## B3.1-1 (T1, havo en vwo)

Dit is de overgangstabel van een koffieautomaat:

| toestand | munt | knop | klaar |
| --- | --- | --- | --- |
| wacht | betaald | wacht | wacht |
| betaald | betaald | bezig | betaald |
| bezig | bezig | bezig | wacht |

De automaat staat op `wacht`. Schrijf de toestand op na elke invoer: munt, knop, munt, klaar, knop, munt.

### Antwoord

- (1) Na de eerste drie: betaald, bezig, bezig.
- (1) Na de laatste drie: wacht, wacht, betaald.

## B3.1-2 (T1, havo en vwo)

Een schuifdak heeft één knop. Met elke druk gaat het van dicht naar half open, van half open naar open en van open naar dicht. Schrijf de toestanden en de invoer van het schuifdak op.

### Antwoord

- (1) De toestanden zijn dicht, half open en open.
- (1) De invoer is een druk op de knop.

## B3.1-3 (I, havo en vwo)

Een draaihek heeft twee toestanden: `dicht` en `open`. De eigenaar wil dat het hek na 500 bezoekers voor de rest van de dag dicht blijft. Leg uit waarom dat met deze twee toestanden niet kan, en hoe het met meer toestanden wel zou kunnen.

### Antwoord

- (1) Het hek onthoudt alleen of het open of dicht is. Het aantal bezoekers zit niet in de toestand.
- (1) Na 1 bezoeker en na 500 bezoekers staat het hek in dezelfde toestand, dus het doet daarna hetzelfde.
- (1) Het kan wel met toestanden die ook het aantal onthouden, van 0 tot en met 500 bezoekers. Vanaf 500 blijft het hek dicht.

## B3.2-1 (T1, havo en vwo)

Teken de automaat die bij deze overgangstabel hoort. De begintoestand is `slot`.

| toestand | pas | tik |
| --- | --- | --- |
| slot | klaar | slot |
| klaar | slot | open |
| open | open | slot |

### Antwoord

- (1) Drie cirkels met de namen `slot`, `klaar` en `open`, en een beginpijl naar `slot`.
- (1) Vier pijlen tussen de cirkels: slot naar klaar (pas), klaar naar slot (pas), klaar naar open (tik) en open naar slot (tik).
- (1) Twee lussen: slot (tik) en open (pas).

## B3.2-2 (T2, havo en vwo)

![Automaat met de toestanden P, Q en R en beginpijl naar P. Pijlen: P naar Q met 0, P naar P met 1, Q naar R met 0, Q naar P met 0, Q naar Q met 1, R naar P met 1.](figuren/automaat-fout.svg)

De invoer is 0 of 1. In deze tekening zitten twee fouten. Schrijf op welke dat zijn.

### Antwoord

- (1) Bij Q staan twee pijlen met 0: naar R en naar P.
- (1) Bij R ontbreekt een pijl met 0.

## B3.3-1 (T1, havo en vwo)

![Automaat met de toestanden S, A en B en beginpijl naar S. B heeft een dubbele cirkel. Pijlen: S naar A met a, S naar S met b, A naar A met a, A naar B met b, B naar A met a, B naar S met b.](figuren/automaat.svg)

Schrijf voor elk woord op of de automaat het accepteert: ab, abb, bab, aaba.

### Antwoord

- (1) ab wordt geaccepteerd en abb wordt afgewezen.
- (1) bab wordt geaccepteerd en aaba wordt afgewezen.

**Veelgemaakte fout.** abb accepteren, omdat je onderweg in B bent geweest. Alleen de laatste toestand telt.

## B3.3-2 (T2, havo en vwo)

![Automaat met de toestanden S, A en B en beginpijl naar S. B heeft een dubbele cirkel. Pijlen: S naar A met a, S naar S met b, A naar A met a, A naar B met b, B naar A met a, B naar S met b.](figuren/automaat.svg)

Beschrijf in één zin welke woorden deze automaat accepteert. Geef daarna aan welke toestand de dubbele cirkel moet krijgen als hij alle woorden moet accepteren die op een a eindigen.

### Antwoord

- (1) De automaat accepteert precies de woorden die eindigen op ab.
- (1) Toestand A: daar kom je bij elke a, en bij een b ga je er weer weg.

## B3.3-3 (T2, vwo)

Ontwerp een automaat voor woorden met de letters 0 en 1. Hij accepteert precies de woorden waarin het aantal enen deelbaar is door 3. Het lege woord hoort er ook bij. Teken de automaat.

### Antwoord

- (1) Drie toestanden, die onthouden of het aantal enen gedeeld door 3 rest 0, 1 of 2 heeft.
- (1) De pijlen met 1 gaan rond: van rest 0 naar 1, van 1 naar 2 en van 2 naar 0.
- (1) Elke toestand heeft een lus met 0.
- (1) Rest 0 is de begintoestand en de enige eindtoestand.

## B3.4-1 (T1, havo en vwo)

Een automaat heeft de toestanden P, Q en R. De beginpijl gaat naar P en R heeft een dubbele cirkel. Pijlen: P naar Q met a, P naar P met b, Q naar R met a, Q naar P met b, R naar R met a, R naar P met b.

Schrijf deze automaat in Python als `tabel`, `begin` en `eind`.

### Antwoord

```python
tabel = {
    "P": {"a": "Q", "b": "P"},
    "Q": {"a": "R", "b": "P"},
    "R": {"a": "R", "b": "P"},
}
begin = "P"
eind = ["R"]
```

- (1) Een dictionary met voor elke toestand een eigen dictionary.
- (1) Alle zes de pijlen kloppen.
- (1) `begin` is `"P"` en `eind` bevat alleen `"R"`.

## B3.4-2 (T1, havo en vwo)

```python
tabel = {"p": {"0": "p", "1": "q"}, "q": {"0": "q"}}
begin = "p"
eind = ["q"]

def accepteert(woord):
    toestand = begin
    for symbool in woord:
        if symbool not in tabel[toestand]:
            return False
        toestand = tabel[toestand][symbool]
    return toestand in eind
```

Bepaal wat `accepteert("0100")` geeft en wat `accepteert("011")` geeft. Schrijf ook de toestanden op.

### Antwoord

- (1) "0100" gaat van p naar p, q, q, q. De uitkomst is `True`, want q is een eindtoestand.
- (1) "011" gaat van p naar p en dan naar q. Bij de laatste 1 heeft q geen pijl.
- (1) De uitkomst is `False`.

## B3.4-3 (T2, havo en vwo)

```python
tabel = {"dicht": {"code": "open"}, "open": {"duw": "dicht"}}

def volgende(toestand, invoer):
    return tabel[toestand][invoer]

print(volgende("open", "code"))
```

Het programma stopt met een foutmelding. Leg uit waardoor dat komt en schrijf op wat je aan de tabel toevoegt, zodat een open deur bij `code` open blijft.

### Antwoord

- (1) In het laatje van `"open"` staat geen `"code"`, dus Python kan daar niets opzoeken (KeyError).
- (1) `"code": "open"` erbij in het laatje van `"open"`: `"open": {"duw": "dicht", "code": "open"}`.

## B3.5-1 (R, vwo)

Een automaat heeft 5 toestanden. Je leest 6 verschillende voorvoegsels. Wat weet je volgens het duivenhokargument zeker? En wat betekent dat voor wat de automaat daarna doet?

### Antwoord

- (1) Minstens twee voorvoegsels eindigen in dezelfde toestand.
- (1) Na die twee voorvoegsels behandelt de automaat elke staart hetzelfde.

## B3.5-2 (T2, vwo)

Bepaal voor elke taal of een eindige automaat hem kan herkennen. Geef bij elke taal een reden.

1. Woorden van a's en b's met twee keer zoveel a's als b's.
2. Woorden van a's en b's waarin het aantal a's deelbaar is door 5.
3. Haakjes die kloppen, met hoogstens drie haakjes tegelijk open.

### Antwoord

- (1) 1: nee, het aantal a's dat je moet onthouden heeft geen grens.
- (1) 2: ja, vijf toestanden zijn genoeg: rest 0 tot en met 4.
- (1) 3: ja, er zijn hoogstens drie haakjes open, dus het getal heeft een grens.

## B3.5-3 (I, vwo)

Een taal heeft alle woorden van x's en y's met meer x'en dan y's. Bewijs met het duivenhokargument dat geen eindige automaat deze taal herkent.

### Antwoord

- (1) Stel dat er wel zo'n automaat is, met k toestanden. Neem k + 1 voorvoegsels: x, xx, xxx en zo verder.
- (1) Twee ervan eindigen in dezelfde toestand: i keer x en j keer x, met i kleiner dan j.
- (1) Zet achter allebei i keer y. De automaat behandelt ze hetzelfde: allebei goed of allebei fout.
- (1) Het eerste woord heeft evenveel x'en als y's en hoort er niet bij, het tweede wel. Dat is een tegenspraak, dus zo'n automaat bestaat niet.

## B4.1-1 (T1, havo en vwo)

Deze grammatica maakt groeten. Het startsymbool is GROET.

```text
GROET → hoi NAAM
GROET → hoi NAAM en NAAM
NAAM → Ali
NAAM → Bo
```

Maak de groet `hoi Bo en Ali`. Schrijf elke stap op.

### Antwoord

- (1) GROET wordt `hoi NAAM en NAAM`.
- (1) Daarna één NAAM per stap: `hoi Bo en NAAM`, dan `hoi Bo en Ali`.

## B4.1-2 (R, havo en vwo)

Wat is het verschil tussen een terminal en een nonterminal?

### Antwoord

- (1) Een nonterminal moet je nog vervangen met een regel.
- (1) Een terminal blijft staan.

## B4.1-3 (T2, havo en vwo)

Deze grammatica maakt groeten voor één of twee namen. Het startsymbool is GROET.

```text
GROET → hoi NAAM
GROET → hoi NAAM en NAAM
NAAM → Ali
NAAM → Bo
```

Pas de regels aan, zodat een groet zoveel namen mag hebben als je wilt, steeds met `en` ertussen.

### Antwoord

```text
GROET → hoi RIJ
RIJ → NAAM
RIJ → NAAM en RIJ
NAAM → Ali
NAAM → Bo
```

- (1) Er is een nieuwe nonterminal voor de rij namen.
- (1) Een regel noemt zichzelf, met `en` ertussen: `RIJ → NAAM en RIJ`.
- (1) Een regel laat de rij stoppen: `RIJ → NAAM`.

## B4.2-1 (T1, havo en vwo)

Het startsymbool is SOM. CIJFER wordt een cijfer van 0 tot en met 9.

```text
SOM → TERM
SOM → TERM + SOM
TERM → CIJFER
TERM → CIJFER * TERM
```

Leid `7+2*5` af. Vervang steeds het meest linkse hoofdletterwoord.

### Antwoord

SOM ⇒ TERM + SOM ⇒ CIJFER + SOM ⇒ 7 + SOM ⇒ 7 + TERM ⇒ 7 + CIJFER * TERM ⇒ 7 + 2 * TERM ⇒ 7 + 2 * CIJFER ⇒ 7 + 2 * 5

- (1) De eerste stap is `TERM + SOM`.
- (1) Steeds één symbool per stap, en steeds het meest linkse.
- (1) De afleiding eindigt goed, met `TERM → CIJFER * TERM` voor het deel na de plus.

## B4.2-2 (T1, havo en vwo)

Het startsymbool is SOM. CIJFER wordt een cijfer van 0 tot en met 9.

```text
SOM → TERM
SOM → TERM + SOM
TERM → CIJFER
TERM → CIJFER * TERM
```

Teken de ontleedboom van `3*4+6` en schrijf op welk deel je als eerste uitrekent.

### Antwoord

```text
SOM
├─ TERM
│  ├─ CIJFER
│  │  └─ 3
│  ├─ *
│  └─ TERM
│     └─ CIJFER
│        └─ 4
├─ +
└─ SOM
   └─ TERM
      └─ CIJFER
         └─ 6
```

- (1) Onder de bovenste SOM staan TERM, + en SOM.
- (1) `3*4` hangt onder de linker TERM en `6` onder de rechter SOM.
- (1) Je rekent `3*4` als eerste uit, want dat hangt samen onder één TERM.

## B4.2-3 (T2, havo en vwo)

Het startsymbool is SOM. CIJFER wordt een cijfer van 0 tot en met 9.

```text
SOM → TERM
SOM → TERM + SOM
TERM → CIJFER
TERM → CIJFER * TERM
```

Hoort `8*+3` bij deze taal? Leg uit met de regels.

### Antwoord

- (1) Nee.
- (1) Na een `*` komt altijd een TERM, en elke TERM begint met een cijfer. Een `+` kan daar dus niet staan.

## B4.3-1 (T1, havo en vwo)

```text
<code>    ::= <letter> <cijfers>
<cijfers> ::= <cijfer> | <cijfer> <cijfers>
<letter>  ::= "A" | "B"
<cijfer>  ::= "0" | "1" | "2" | "3"
```

Welke van deze codes zijn geldig? Geef bij een foute code de reden: A3, B, BA1, A021.

### Antwoord

- (1) A3 en A021 zijn geldig.
- (1) B is fout, want er moet minstens één cijfer achter. BA1 is fout, want er mag maar één letter in.

## B4.3-2 (T2, havo en vwo)

Een thermometer schrijft hele graden op, zoals `7`, `-12` en `105`. Vooraan mag één minteken staan en daarna komen één of meer cijfers. Schrijf de BNF voor `<graden>`. Je mag `<cijfer>` gebruiken zonder die regel op te schrijven.

### Antwoord

```text
<graden>  ::= <cijfers> | "-" <cijfers>
<cijfers> ::= <cijfer> | <cijfer> <cijfers>
```

- (1) Een keuze tussen met en zonder minteken.
- (1) Een regel voor één of meer cijfers die zichzelf noemt. `<cijfer>+` is ook goed.
- (1) De schrijfwijze klopt: namen tussen `<` en `>`, `::=`, en het minteken tussen aanhalingstekens.

## B4.4-1 (T1, havo en vwo)

Het patroon is `[0-9]+(,[0-9])?`. Schrijf voor elk woord op of het bij het patroon past: `7`, `12,5`, `3,`, `,5`, `3,14`.

### Antwoord

- (1) `7` en `12,5` passen.
- (1) `3,` en `,5` passen niet: na de komma hoort een cijfer, en ervoor ook.
- (1) `3,14` past niet: na de komma mag maar één cijfer staan.

## B4.4-2 (T2, havo en vwo)

Een lokaal heeft een hoofdletter, een streepje en drie cijfers. Het eerste cijfer is nooit 0. Voorbeelden: `C-204` en `A-110`. Schrijf het patroon.

### Antwoord

`[A-Z]-[1-9][0-9][0-9]`

- (1) Precies één hoofdletter en een streepje.
- (1) Precies drie cijfers, waarvan het eerste van 1 tot en met 9.

## B4.4-3 (T2, vwo)

Emre controleert tijden zoals `08:15` en `23:40` met het patroon `[0-9]*:[0-9][0-9]`.

Geef twee woorden die bij het patroon passen, maar geen geldige tijd zijn, met elk een andere fout. Schrijf daarna een patroon dat alleen 00:00 tot en met 23:59 goedkeurt.

### Antwoord

`([01][0-9]|2[0-3]):[0-5][0-9]`

- (1) Een woord met foute uren, bijvoorbeeld `:30`, `123:15` of `45:00`.
- (1) Een woord met foute minuten, bijvoorbeeld `12:75`. Twee verschillende fouten in de uren zijn ook goed.
- (1) Het deel voor de uren klopt: 00 tot en met 23.
- (1) Het deel voor de minuten klopt: 00 tot en met 59.

## B4.5-1 (T1, vwo)

![Automaat met de toestanden S, A en B en beginpijl naar S. B heeft een dubbele cirkel. Pijlen: S naar A met a, S naar S met b, A naar A met a, A naar B met b, B naar A met a, B naar S met b.](figuren/automaat.svg)

Schrijf de grammatica in pijlvorm die dezelfde woorden maakt als deze automaat.

### Antwoord

```text
S → aA
S → bS
A → aA
A → bB
B → aA
B → bS
B → ε
```

- (1) De regels voor S en A kloppen.
- (1) De regels voor B met a en b kloppen.
- (1) `B → ε`, en geen andere ε-regel: alleen B is een eindtoestand.

## B4.5-2 (I, vwo)

Een editor controleert of elke `<b>` een `</b>` heeft, ook als ze in elkaar staan. Nina wil dat met een reguliere expressie doen.

Beredeneer of dat kan als tags zo diep in elkaar mogen staan als je wilt. Doe dat ook voor het geval dat ze hoogstens twee diep staan.

### Antwoord

- (1) Zonder grens kan het niet: je moet onthouden hoeveel tags er openstaan, en dat getal heeft geen grens.
- (1) Een reguliere expressie kan niet meer dan een eindige automaat, en die heeft maar een vast aantal toestanden. Je hebt een grammatica nodig.
- (1) Hoogstens twee diep kan wel: er zijn dan 0, 1 of 2 tags open, dus een paar toestanden zijn genoeg.
