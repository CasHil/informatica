# Werkblad B2.3: Bomen: gegevens met vertakkingen

Naam: ............................................  Klas: ..............

**Dit leer je.** Je bewaart getallen in een vorm met vertakkingen en zoekt ze daarin terug.

> **Zo werkt een zoekboom.** Bij elke knoop ga je naar **links** als je getal kleiner is en naar **rechts** als het groter is. Is er geen knoop meer, dan zit het getal er niet in (zoeken) of komt hier de nieuwe knoop (invoegen).

> **Zo tel je stappen.** Een knoop bekijken is **1 stap**, een nieuwe knoop maken is **1 stap**. Zoeken kost dus het aantal knopen dat je bekijkt. Invoegen kost het aantal knopen dat je bekijkt plus 1.

## Opdracht 1: bouw samen een boom

Voeg deze getallen in, in deze volgorde, in een lege boom: **40, 20, 60, 10, 30, 50, 70**.

**a.** Teken 40, 20 en 60. Zet bij elke knoop of je links of rechts ging.

**b.** Voeg 10 en 30 toe.

**c.** Voeg 50 en 70 toe.

**d.** Welke knoop is de wortel? Welke knopen zijn bladeren?

Wortel: ........ Bladeren: ........

**e.** Voeg 45 in. Schrijf bij elke knoop op of je links of rechts gaat, waar 45 komt en hoeveel stappen het kost.

.......................................................................................

## Opdracht 2: zoek in de boom en tel de niveaus

Dit is de boom van opdracht 1:

```
          40
        /    \
      20      60
     /  \    /  \
   10   30  50   70
```

**a.** Vul de tabel in: welke knopen bekijk je als je 30, 35 en 70 zoekt, en zit het getal in de boom?

| zoek | knopen die je bekijkt | erin? |
| --- | --- | --- |
| 30 | | |
| 35 | | |
| 70 | | |

**b.** Hoeveel knopen bekijk je in deze boom hoogstens? ........

**c.** Elk niveau heeft hoogstens twee keer zoveel knopen als het niveau erboven (1, 2, 4, 8, …). In een boom in balans is elk niveau zo vol mogelijk: alleen op het onderste niveau mag plek over zijn. Vul de tabel in voor een boom in balans.

| aantal knopen | niveaus | hoogstens bekijken |
| --- | --- | --- |
| 7 | | |
| 15 | | |
| 31 | | |
| 1023 | | |

**d.** Bij 15 getallen kijk je hoogstens 4 keer. Bij welke vraag aan het begin van de les zag je dat ook?

................................................................

## Opdracht 3: voeg getallen in

**a.** Voeg in de boom van opdracht 2 achter elkaar **45, 5 en 65** in. Vul per getal de tabel in.

| getal | route (40 links of rechts, dan …) | onder welke knoop, en links of rechts | stappen |
| --- | --- | --- | --- |
| 45 | | | |
| 5 | | | |
| 65 | | | |

**b.** Hoeveel knopen bekijk je nu hoogstens als je zoekt? ........

## Opdracht 4: verander de volgorde

**a.** Voeg dezelfde zeven getallen nu in van klein naar groot: **10, 20, 30, 40, 50, 60, 70**. Teken de boom hieronder.



**b.** Hoeveel knopen bekijk je om 70 te vinden, in deze boom en in de boom van opdracht 1?

Deze boom: ........ Opdracht 1: ........

**c.** Tel per getal hoeveel stappen het invoegen kost: in de volgorde van opdracht 1 en van klein naar groot.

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

**d.** Aan welke structuur uit de les over rij en keten doet de boom van a je denken? ................................

**e.** In welke volgorde moet je de zeven getallen invoegen zodat de boom in balans is?

................................................................

**f.** Welke regel van binair zoeken herken je in die volgorde?

................................................................

**g.** Begin weer met 40, maar voeg de rest van klein naar groot in: 40, 10, 20, 30, 50, 60, 70. Krijg je dezelfde boom als bij opdracht 1? Hoeveel knopen bekijk je hoogstens?

................................................................

## Opdracht 5: kies een lijst of een boom

**a.** Vul in hoeveel stappen het in het ergste geval kost bij 1023 getallen.

| | gesorteerde lijst | boom in balans | scheve boom |
| --- | --- | --- | --- |
| zoeken | | | |
| invoegen | | | |

Tip: invoegen in een gesorteerde lijst is eerst de plek zoeken (binair zoeken) en dan opschuiven zoals bij de rij in de les over rij en keten: in het ergste geval n opschuiven en één neerzetten.

**b.** Kies per situatie een gesorteerde lijst of een boom in balans. Schrijf eronder: *Ik kies ..., want dat kost ... stappen.* Kosten ze evenveel stappen? Kies dan de eenvoudigste.

1. Een woordenlijst van een miljoen woorden wordt één keer ingelezen en daarna heel vaak doorzocht. Er komt nooit iets bij.

   ............................................................
2. Een telefoonboek met ongeveer 1000 namen, waarin dagelijks 100 nieuwe namen komen (in willekeurige volgorde) en waarin veel gezocht wordt.

   ............................................................

**c.** (extra) Er komen telkens nieuwe getallen binnen, altijd groter dan alle getallen die er al zijn. Welke structuur kies je, een zoekboom of een gesorteerde lijst met `append`? Waarom?

................................................................

## Opdracht 6: zoek in een boom in Python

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

**a.** Volg `zoek(boom, 50)` in de spoortabel.

| ronde | `knoop["waarde"]` | `doel` vergeleken met de waarde | `knoop` wordt |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |
| 3 | | | |

**b.** Schrijf achter elke regel wat Python teruggeeft.

1. `zoek(boom, 35)`
2. `boom["links"]["waarde"]`
3. `boom["rechts"]["links"]["waarde"]`
4. `boom["links"]["rechts"]["waarde"]`

**c.** (vwo) Maak de functie `invoegen(boom, getal)` af. Die zet een nieuw getal op de goede plek in de boom; gelijke getallen gaan naar rechts. Schrijf op de drie plekken met puntjes de ontbrekende regel. Gebruik `maak` voor de nieuwe knoop. `knoop["links"] is None` betekent: er is links geen kind.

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

**d.** (vwo) Test je functie op de computer met `invoegen(boom, 45)` en daarna `zoek(boom, 45)`. Wat is nu `boom["rechts"]["links"]["links"]["waarde"]`?

## Opdracht 7: bereken de diepte (vwo, extra)

Voor a tot en met c heb je een computer nodig. Je kent recursie uit de les over recursie.

```python
def diepte(knoop):
    if knoop is None:
        return 0
    return 1 + max(diepte(knoop["links"]), diepte(knoop["rechts"]))
```

**a.** Wat geeft `diepte(boom)` voor de boom van opdracht 6, voor en na `invoegen(boom, 45)`?

**b.** Bouw met `invoegen` de scheve boom van opdracht 4a (10, 20, 30, 40, 50, 60, 70). Wat geeft `diepte` nu?

**c.** Wat zegt die uitkomst over het aantal stappen bij zoeken?

**d.** Bestaat er een volgorde van 1 tot en met 7 die *niet* met 4 begint en toch diepte 3 geeft? Bedenk het op papier en leg uit.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Begin voor elk getal bovenaan, bij 40. Kleiner of groter?
- **Opdracht 1, hint 2.** Voor 10: kleiner dan 40, dus links, bij 20. Vergelijk nu met 20.
- **Opdracht 2, hint 1.** Loop de boom af vanaf 40 en schrijf elke knoop op die je bekijkt.
- **Opdracht 2, hint 2.** Bij c: tel de knopen per niveau. 1, dan 2, dan 4. Wanneer kom je aan 15?
- **Opdracht 3, hint 1.** Volg bij elk getal de regel van de zoekboom, tot er geen knoop meer is.
- **Opdracht 3, hint 2.** 45 is groter dan 40, dus rechts. Daar staat 60. Vergelijk verder.
- **Opdracht 4, hint 1.** Waar komt een getal dat groter is dan alle getallen in de boom?
- **Opdracht 4, hint 2.** Bij e: welk getal moet bovenaan staan om links en rechts even veel te krijgen?
- **Opdracht 5, hint 1.** Bij a: hoeveel niveaus heeft een boom in balans met 1023 knopen? Kijk bij opdracht 2c. Bij b: welk werk komt in de situatie vaak voor?
- **Opdracht 5, hint 2.** Bij c: waar komt elk nieuw getal terecht, in de boom en in de lijst?
- **Opdracht 6, hint 1.** Begin bij ronde 1 met `knoop = boom`. Welke waarde staat daar?
- **Opdracht 6, hint 2.** Bij c: de lege plek zit aan de knoop waar je nu bent. Welke kant moet je daar vullen?
- **Opdracht 7, hint 1.** Bij d: hoeveel knopen passen links van de wortel, als de diepte 3 is?
