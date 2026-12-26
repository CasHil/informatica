# Werkblad L3.1: Client-server, peer-to-peer en de cloud

Naam: ............................................  Klas: ..............

**Dit leer je.** Je zoekt uit wat er gebeurt als een computer in een netwerk uitvalt.

> **Zo bekijk je een systeem.** Stel drie vragen. **Waar staan de gegevens?** Op één plek, of verdeeld? **Wie doet wat?** Wie vraagt, wie antwoordt? **Wat valt uit?** Wat gebeurt er als één computer uitvalt?

> **Zo herken je de vorm.** Bij **client-server** bewaren één of meer servers de gegevens en vragen de clients. Bij **peer-to-peer** is iedereen client én server en zijn de gegevens verdeeld. De **cloud** is client-server met servers van een ander, die je per uur huurt.

## Opdracht 1: deel samen systemen in

Vul de tabel in. Rij a doet je docent voor. Rij b en c doe je met je buur, rij d, e en f alleen.

| | Systeem | Waar staan de gegevens? | Vorm | Wat valt uit als de server of één computer uitvalt? |
| --- | --- | --- | --- | --- |
| a | De mail van school | | | |
| b | Een webwinkel | | | |
| c | Een spel waarbij een server alle spelers en scores bijhoudt | | | |
| d | Twee telefoons sturen rechtstreeks een foto naar elkaar | | | |
| e | Een programma waarmee mensen bestanden delen: elke deelnemer geeft stukken door aan anderen | | | |
| f | Een bel-app. De gesprekken lopen rechtstreeks tussen de telefoons, maar een server regelt dat de twee elkaar vinden | | | |

**g.** In rij f zit een stuk client-server en een stuk peer-to-peer. Schrijf op welk stuk welke vorm is.

........................................................................................

## Opdracht 2: voorspel wat er uitvalt

**Schema 1.** Eén server in het midden heeft de foto's A, B, C en D. Vier computers (clients) vragen foto's aan de server.

**Schema 2.** Vier computers, elke foto staat op twee computers:

| computer 1 | computer 2 | computer 3 | computer 4 |
| --- | --- | --- | --- |
| A en B | B en C | C en D | D en A |

**a.** Schema 1: de server valt uit. Hoeveel computers kunnen nu nog een foto halen? ........

**b.** Schema 2: computer 1 valt uit. Leg uit of iedereen nog alle vier de foto's kan krijgen.

..............................................................................

**c.** Schema 2: noem twee computers die samen uitvallen waardoor er een foto verdwijnt, en schrijf op welke foto. ........................

**d.** Schema 2: noem twee computers die samen uit mogen vallen zonder dat er een foto verdwijnt. ........................

**e.** Tel hoeveel foto's er in totaal zijn opgeslagen, met alle kopieën. Schema 1: ........ Schema 2: ........

**f.** Wat heb je bij schema 2 meer nodig dan bij schema 1? ........................

## Opdracht 3: reken uit of kopen of huren goedkoper is

Een kaartverkoop heeft op gewone dagen 300 bezoekers tegelijk. Eén server kan 500 bezoekers tegelijk aan. De prijzen zijn een voorbeeld: een server kopen kost 1200 euro, een server huren in de cloud kost 0,40 euro per uur.

**a.** Op de dag van de actie zijn er 3 uur lang 2400 bezoekers tegelijk.

1. Hoeveel servers heb je dan nodig? ........
2. De kaartverkoop heeft er al één. Wat kost het om de rest te kopen? ........
3. Wat kost het om de extra servers 3 uur te huren? ........
4. Noem één nadeel van de cloud voor deze kaartverkoop. ........................

**b.** (vwo) Nu een situatie zonder pieken: er is elk uur van het jaar 1 server nodig (365 dagen van 24 uur).

1. Wat kost het om die server een jaar te huren? ........
2. Een gekochte server gaat 4 jaar mee. Wat kost hij per jaar, alleen de aanschaf? ........
3. Welke kosten zijn bij kopen nog niet meegerekend? Noem er twee. ........................
4. Leg uit wanneer huren slim is en wanneer niet. ........................................

## Opdracht 4: ontwerp een planning-app

De klas wil een app waarin iedereen taken en deadlines voor een groepsproject ziet.

**a.** Kies waar de planning staat: op een server, of op elke telefoon. Schrijf op waarom.

..............................................................................

**b.** Teken een schema met de computers of telefoons. Schrijf erbij wie wat doet en welke vorm het is.

**c.** Wijs de zwakke schakel van jouw ontwerp aan: het onderdeel waardoor alles stilvalt als het uitvalt. Schrijf op wat er dan gebeurt.

..............................................................................

**d.** (vwo) Stel dat elke telefoon een kopie van de planning bewaart. Sam en Noor veranderen zonder verbinding allebei dezelfde deadline: Sam maakt er vrijdag van, Noor maandag.

1. Wat is nu het probleem? ........................................
2. Bedenk twee regels om te beslissen welke kopie klopt. ........................
3. Geef bij elke regel een nadeel. ........................................

## Opdracht 5: herken de drie niveaus van de cloud (vwo, extra)

Een aanbieder kan op drie manieren iets van de cloud verhuren.

**a.** Schrijf achter elke zin het niveau: **app gebruiken**, **omgeving voor je eigen programma** of **een lege server huren**.

1. Je schrijft je werkstuk in een tekstverwerker in de browser. Je installeert niets.
2. Je zet je eigen programma neer. De aanbieder zorgt voor het besturingssysteem en de updates daarvan.
3. Je krijgt een lege computer en installeert zelf alles, ook de updates.

**b.** Leg uit bij welk niveau je de meeste controle hebt en bij welk het minste werk.

..............................................................................

## Opdracht 6: zoek met Python welke foto's verloren gaan (extra)

De foto's uit het spel met zes computers, als dictionary: bij elke foto een lijst van de computers waarop hij staat.

```python
fotos = {
    "A": ["comp1", "comp4"],
    "B": ["comp2", "comp5"],
    "C": ["comp3", "comp6"],
    "D": ["comp1", "comp6"],
}

def verloren(fotos, uitgevallen):
    weg = []
    for foto, plekken in fotos.items():
        over = [p for p in plekken if p not in uitgevallen]
        if len(over) == 0:
            weg.append(foto)
    return weg
```

> **Zo werkt het.** `fotos.items()` geeft bij elke ronde een foto en zijn lijst computers. `[p for p in plekken if p not in uitgevallen]` maakt een nieuwe lijst met alleen de computers die niet uitvielen.

**a.** Voorspel, zonder te draaien, wat deze drie regels afdrukken.

```python
print(verloren(fotos, ["comp1"]))
print(verloren(fotos, ["comp1", "comp4"]))
print(verloren(fotos, ["comp2", "comp3"]))
```

**b.** Typ de code over en controleer je voorspelling.

**c.** Zet foto A ook op `comp2`. Wat geeft `verloren(fotos, ["comp1", "comp4"])` nu?

**d.** Haal `comp2` eerst weer weg bij foto A. Schrijf een lus die alle paren computers langsloopt en afdrukt welke paren samen een foto laten verdwijnen. Tip: met `if a < b` neem je elk paar maar één keer.

**e.** Hoeveel van de vijftien paren laten een foto verdwijnen? ........

**f.** Maak een tweede dictionary `ster` waarin alle foto's alleen op `"server"` staan. Wat geeft `verloren(ster, ["server"])`? ........

**g.** Stel dat je elke foto drie keer opslaat in plaats van twee keer. Hoeveel computers mogen er dan altijd tegelijk uitvallen? Kun je met twee kopieën elk willekeurig paar computers uitzetten zonder dat er een foto verdwijnt? Leg uit.

..............................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Vraag bij elk systeem eerst: wie heeft de gegevens in huis?
- **Opdracht 1, hint 2.** Vraag daarna: is er één computer waar iedereen iets aan vraagt?
- **Opdracht 2, hint 1.** Streep de uitgevallen computer door. Welke letters zie je nog?
- **Opdracht 2, hint 2.** Schrijf achter elke foto op welke computers hij staat.
- **Opdracht 3, hint 1.** Deel het aantal bezoekers door wat één server aankan. Kun je een deel van een server nemen?
- **Opdracht 3, hint 2.** Huren reken je zo: aantal servers keer aantal uren keer de prijs per uur.
- **Opdracht 4, hint 1.** Stel de drie vragen uit het kader bovenaan over jouw eigen app.
- **Opdracht 4, hint 2.** Bij d: kan een telefoon weten wat de ander heeft veranderd?
- **Opdracht 5, hint 1.** Vraag bij elke zin: wat moet jij zelf nog regelen?
- **Opdracht 6, hint 1.** Bij a: kijk per foto of alle computers uit zijn lijst uitvielen.
- **Opdracht 6, hint 2.** Bij d: maak een lijst met de zes namen en gebruik twee lussen in elkaar.
