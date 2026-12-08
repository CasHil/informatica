# Werkblad L3.1: Client-server, peer-to-peer en de cloud

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Bij elk systeem stel je drie vragen. Ze staan ook op het bord.

1. **Waar staan de gegevens?** Op één plek, of verdeeld?
2. **Wie doet wat?** Wie vraagt, wie antwoordt?
3. **Wat valt uit?** Wat gebeurt er als één computer uitvalt?

## Opdracht 1: samen indelen

Er zijn drie vormen: **client-server** (één of meer servers bewaren de gegevens, clients vragen), **peer-to-peer** (iedereen is client én server, de gegevens zijn verdeeld) en **cloud** (client-server met servers van een ander die je per uur huurt).

| | Systeem | Waar staan de gegevens? | Vorm | Wat valt uit als de server of één computer uitvalt? |
| --- | --- | --- | --- | --- |
| a | De mail van school (**ik doe**) | | | |
| b | Een webwinkel (**wij doen**) | | | |
| c | Een spel waarbij een server alle spelers en scores bijhoudt (**wij doen**) | | | |
| d | Twee telefoons sturen rechtstreeks een foto naar elkaar (**jij doet**) | | | |
| e | Een programma waarmee mensen bestanden delen: elke deelnemer geeft stukken door aan anderen (**jij doet**) | | | |
| f | Een bel-app. De gesprekken lopen rechtstreeks tussen de telefoons, maar een server regelt dat de twee elkaar vinden (**jij doet**) | | | |

Bij f zit er een stuk client-server en een stuk peer-to-peer in. Welk stuk is welke vorm?

## Opdracht 2: uitval voorspellen

**Schema 1.** Eén server in het midden heeft de foto's A, B, C en D. Vier computers (clients) vragen foto's aan de server.

**Schema 2.** Vier computers, elke foto staat op twee computers:

| computer 1 | computer 2 | computer 3 | computer 4 |
| --- | --- | --- | --- |
| A en B | B en C | C en D | D en A |

**a.** Schema 1: de server valt uit. Hoeveel computers kunnen nu nog een foto halen?

**b.** Schema 2: computer 1 valt uit. Kan iedereen nog alle vier de foto's krijgen? Leg uit.

**c.** Schema 2: noem twee computers die samen uitvallen waardoor er een foto verdwijnt. Welke foto? Zijn er ook twee computers die samen uit mogen vallen zonder dat er iets verdwijnt?

**d.** Hoeveel foto's staan er in totaal opgeslagen in schema 1 en in schema 2 (tel alle kopieën)? Wat kost schema 2 extra?

## Opdracht 3: kopen of huren

Een kaartverkoop heeft op gewone dagen 300 bezoekers tegelijk. Eén server kan 500 bezoekers tegelijk aan. De prijzen zijn verzonnen: een server kopen kost 1200 euro, een server huren in de cloud kost 0,40 euro per uur.

**a.** Op de dag van de actie zijn er 3 uur lang 2400 bezoekers tegelijk.

1. Hoeveel servers heb je dan nodig?
2. De school heeft er al één. Wat kost het om de rest te kopen?
3. Wat kost het om de extra servers 3 uur te huren?
4. Noem één nadeel van de cloud voor deze kaartverkoop.

**b.** (vwo) Nu een situatie zonder pieken: er is elk uur van het jaar 1 server nodig (365 dagen van 24 uur).

1. Wat kost het om die server een jaar te huren?
2. Een gekochte server gaat 4 jaar mee. Wat kost hij per jaar, alleen de aanschaf?
3. Welke kosten zijn bij kopen nog niet meegerekend? Noem er twee.
4. Wanneer is huren dus slim, en wanneer niet?

## Opdracht 4: ontwerp een planning-app

De klas wil een app waarin iedereen taken en deadlines voor een groepsproject ziet.

**a.** Waar staat de planning: op een server, of op elke telefoon?

**b.** Teken een schema met de computers of telefoons erin, en zeg wie wat doet. Welke vorm is het?

**c.** Wat is de zwakke schakel van jouw ontwerp? Wat gebeurt er als hij uitvalt?

**d.** (vwo) Stel dat elke telefoon een kopie van de planning bewaart. Sam en Noor veranderen zonder verbinding allebei dezelfde deadline: Sam maakt er vrijdag van, Noor maandag. Wat is nu het probleem? Bedenk twee regels om te beslissen welke kopie klopt, en geef bij elke regel een nadeel.

## Opdracht 5: de cloud in drie niveaus (vwo, extra)

Een aanbieder kan op drie manieren iets van de cloud verhuren. Koppel elke omschrijving aan een niveau: **app gebruiken**, **omgeving voor je eigen programma**, **een lege server huren**.

1. Je schrijft je werkstuk in een tekstverwerker in de browser. Je installeert niets.
2. Je zet je eigen programma neer. De aanbieder zorgt voor het besturingssysteem en de updates daarvan.
3. Je krijgt een lege computer en installeert zelf alles, ook de updates.

Bij welk niveau heb je de meeste controle, en bij welk het minste werk? Leg uit.

## Opdracht 6: Python, welke foto's gaan verloren? (extra)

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

**a.** (traceren) Voorspel, zonder te draaien, wat deze drie regels afdrukken. Typ de code daarna over en controleer.

```python
print(verloren(fotos, ["comp1"]))
print(verloren(fotos, ["comp1", "comp4"]))
print(verloren(fotos, ["comp2", "comp3"]))
```

**b.** (schrijven) Schrijf een lus die alle paren computers langsloopt en afdrukt welke paren samen een foto laten verdwijnen. Hoeveel paren zijn dat van de vijftien mogelijke? Tip: met `if a < b` neem je elk paar maar één keer.

**c.** (schrijven) Maak een tweede dictionary `ster` waarin alle foto's alleen op `"server"` staan. Wat geeft `verloren(ster, ["server"])`?
