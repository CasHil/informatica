# Werkblad B2.3: Bomen

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Zo werkt een zoekboom: bij elke knoop ga je naar **links** als je getal kleiner is en naar **rechts** als het groter is. Is er geen knoop meer, dan zit het getal er niet in (zoeken) of komt hier de nieuwe knoop (invoegen).

Stappen tellen: een knoop bekijken is **1 stap**, een nieuwe knoop maken is **1 stap**. Zoeken kost dus het aantal knopen dat je bekijkt. Invoegen kost het aantal knopen dat je bekijkt plus 1.

## Opdracht 1: samen een boom bouwen

Voeg deze getallen in, in deze volgorde, in een lege boom: **40, 20, 60, 10, 30, 50, 70**.

**a.** Teken 40, 20 en 60. Zet bij elke knoop of je links of rechts ging.

**b.** Voeg 10 en 30 toe.

**c.** Voeg 50 en 70 toe. Noteer wat de wortel is en welke knopen bladeren zijn.

Wortel: ........ Bladeren: ........

Voeg nu 45 in. Schrijf op: bij welke knopen ga je links of rechts, waar komt 45, en hoeveel stappen?

.......................................................................................

## Opdracht 2: zoeken en niveaus (havo in de les, vwo huiswerk)

Dit is de boom van opdracht 1:

```
          40
        /    \
      20      60
     /  \    /  \
   10   30  50   70
```

**a.** Welke knopen bekijk je bij het zoeken naar 30? En naar 35? En naar 70? Zet erbij of het getal erin zit.

| zoek | knopen die je bekijkt | erin? |
| --- | --- | --- |
| 30 | | |
| 35 | | |
| 70 | | |

**b.** Wat is het grootste aantal knopen dat je in deze boom hoeft te bekijken?

**c.** Elk niveau heeft hoogstens twee keer zoveel knopen als het niveau erboven (1, 2, 4, 8, …). Een boom in balans heeft alle niveaus vol. Hoeveel niveaus heeft een boom in balans met deze aantallen knopen? Hoeveel knopen bekijk je hoogstens?

| aantal knopen | niveaus | hoogstens bekijken |
| --- | --- | --- |
| 7 | | |
| 15 | | |
| 31 | | |
| 1023 | | |

Waar zag je 15 en 4 eerder? Schrijf het op.

## Opdracht 3: invoegen

Voeg in de boom van opdracht 2 achter elkaar in: **45, 5, 65**. Vul per getal de tabel in.

| getal | route (40 links of rechts, dan …) | naast welke knoop komt het | stappen |
| --- | --- | --- | --- |
| 45 | | | |
| 5 | | | |
| 65 | | | |

Hoeveel knopen bekijk je nu hoogstens bij het zoeken?

## Opdracht 4: de volgorde telt

**a.** Voeg dezelfde zeven getallen nu in van klein naar groot: **10, 20, 30, 40, 50, 60, 70**. Teken de boom. Hoe ziet hij eruit?

**b.** Hoeveel knopen bekijk je om 70 te vinden? En in de boom van opdracht 1?

**c.** (huiswerk) Tel het aantal stappen om alle zeven getallen in te voegen: eerst in de volgorde van opdracht 1, dan van klein naar groot. Noteer per getal het aantal stappen.

| getal | stappen, volgorde van opdracht 1 | stappen, klein naar groot |
| --- | --- | --- |
| 1e getal | | |
| 2e getal | | |
| 3e getal | | |
| 4e getal | | |
| 5e getal | | |
| 6e getal | | |
| 7e getal | | |
| samen | | |

**d.** Waaraan uit B2.1 doet de boom van onderdeel a denken?

**e.** (huiswerk) Hoe moet je de zeven getallen invoegen zodat de boom in balans is? Welke binaire zoekregel uit B1.3 herken je?

## Opdracht 5: lijst, boom in balans of scheef? (huiswerk)

**a.** Vul in: hoeveel stappen kost het in het ergste geval bij 1023 getallen?

| | gesorteerde lijst | boom in balans | scheve boom |
| --- | --- | --- | --- |
| zoeken | | | |
| invoegen | | | |

Tip: invoegen in een gesorteerde lijst is eerst de plek zoeken (binair zoeken, B1.3) en dan opschuiven zoals in B2.1: in het ergste geval n opschuiven en één neerzetten.

**b.** Kies per situatie een gesorteerde lijst of een boom in balans. Leg uit met stappen.

1. Een woordenlijst wordt één keer ingelezen en daarna een miljoen keer doorzocht. Er komt nooit iets bij.
2. Een telefoonboek waarin dagelijks 100 nieuwe namen komen (in willekeurige volgorde) en waarin veel gezocht wordt.

**c.** (sneller klaar) Er komen telkens nieuwe getallen binnen, altijd groter dan alle getallen die er al zijn. Welke bouw kies je, een zoekboom of een gesorteerde lijst met `append`? Waarom?

## Opdracht 6: een boom in Python

```python
def maak(waarde, links, rechts):
    return {"waarde": waarde, "links": links, "rechts": rechts}

boom = maak(40,
            maak(20, maak(10, None, None), maak(30, None, None)),
            maak(60, maak(50, None, None), maak(70, None, None)))

def zoek(boom, doel):
    knoop = boom
    while knoop is not None:
        if doel == knoop["waarde"]:
            return True
        elif doel < knoop["waarde"]:
            knoop = knoop["links"]
        else:
            knoop = knoop["rechts"]
    return False
```

`knoop is not None` betekent: `knoop` is niet `None`, er is dus nog een knoop.

**a.** (traceren) Volg `zoek(boom, 50)` met een spoortabel.

| ronde | `knoop["waarde"]` | `doel` vergeleken met de waarde | `knoop` wordt |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |
| 3 | | | |

**b.** (traceren) Wat geven deze regels? Schrijf op wat Python teruggeeft.

1. `zoek(boom, 35)`
2. `boom["links"]["waarde"]`
3. `boom["rechts"]["links"]["waarde"]`
4. `boom["links"]["rechts"]["waarde"]`

**c.** (schrijven, vwo) Maak `invoegen(boom, getal)` af: een functie die een nieuw getal op de goede plek in de boom zet. Gelijke getallen mogen naar rechts. Gebruik `maak` om de nieuwe knoop te maken. Schrijf de drie regels in de les op papier. `knoop["links"] is None` betekent: er is links geen kind.

```python
def invoegen(boom, getal):
    knoop = boom
    klaar = False
    while not klaar:
        if getal < knoop["waarde"]:
            if knoop["links"] is None:
                ...
                klaar = True
            else:
                knoop = knoop["links"]
        else:
            if knoop["rechts"] is None:
                ...
                klaar = True
            else:
                knoop = ...
```

Op de puntjes schrijf je zelf de regel.

Thuis testen: `invoegen(boom, 45)` en daarna `zoek(boom, 45)`. Wat is nu `boom["rechts"]["links"]["links"]["waarde"]`?

## Opdracht 7: de diepte (vwo, extra, met computer, alleen als je recursie kent uit D1.28)

```python
def diepte(knoop):
    if knoop is None:
        return 0
    return 1 + max(diepte(knoop["links"]), diepte(knoop["rechts"]))
```

**a.** (traceren) Wat geeft `diepte(boom)` voor de boom van opdracht 6, voor en na `invoegen(boom, 45)`?

**b.** (uitleggen) Bouw met `invoegen` de scheve boom van opdracht 4a (10, 20, 30, 40, 50, 60, 70). Wat geeft `diepte` nu? Wat betekent die uitkomst voor het aantal stappen bij zoeken?
