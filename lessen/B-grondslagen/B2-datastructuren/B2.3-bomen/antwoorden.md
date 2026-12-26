# Antwoorden B2.3: Bomen: gegevens met vertakkingen

Telregel: een knoop bekijken is 1 stap, een nieuwe knoop maken is 1 stap.

## Opdracht 1

De boom na 40, 20, 60, 10, 30, 50, 70:

```
          40
        /    \
      20      60
     /  \    /  \
   10   30  50   70
```

**a.** (T1) 40 is de wortel. 20 is kleiner dan 40: links. 60 is groter dan 40: rechts.

**b.** (T1) 10: kleiner dan 40 (links), kleiner dan 20 (links): links van 20. 30: kleiner dan 40 (links), groter dan 20 (rechts): rechts van 20.

**c.** (T1) 50: groter dan 40 (rechts), kleiner dan 60 (links): links van 60. 70: groter dan 40 (rechts), groter dan 60 (rechts): rechts van 60.

**d.** (T1) Wortel: **40**. Bladeren: **10, 30, 50 en 70**.

**e.** (T1) 45 is groter dan 40: rechts, naar 60. 45 is kleiner dan 60: links, naar 50. 45 is kleiner dan 50: links. Daar is niets: 45 komt **links van 50**. Drie knopen bekijken en één maken: **4 stappen**.

Veelgemaakte fouten: 45 rechts van 50 (de leerling vergelijkt niet met 50) of links van 60 (de leerling stopt te vroeg). Een leerling die 45 naast 40 zet, vergeet dat alles rechts van 40 groter dan 40 moet zijn, en dat 45 ook met 60 en 50 vergeleken moet worden.

## Opdracht 2

**a.** (T1)

| zoek | knopen die je bekijkt | erin? |
| --- | --- | --- |
| 30 | 40, 20, 30 | ja |
| 35 | 40, 20, 30 | nee (35 is groter dan 30: rechts, en daar is niets) |
| 70 | 40, 60, 70 | ja |

**b.** (T1) **3** knopen.

**c.** (T2)

| aantal knopen | niveaus | hoogstens bekijken |
| --- | --- | --- |
| 7 | 3 | 3 |
| 15 | 4 | 4 |
| 31 | 5 | 5 |
| 1023 | 10 | 10 |

Uitleg: 1 + 2 + 4 = 7 (3 niveaus), 1 + 2 + 4 + 8 = 15 (4 niveaus), 31 = 1 + 2 + 4 + 8 + 16, en 1023 is 1 + 2 + 4 + … + 512 (10 niveaus). Bij elk volgend niveau verdubbelt het aantal knopen, en je bekijkt per niveau één knoop.

**d.** (T2) Binair zoeken in 15 getallen kost hoogstens 4 vergelijkingen (B1.3, ophaalvraag van deze les). De boom van binair zoeken heeft precies 4 niveaus bij 15 getallen. Vwo: dat is ⌊log₂ n⌋ + 1.

## Opdracht 3

**a.** (T1)

| getal | route (40 links of rechts, dan …) | onder welke knoop, en links of rechts | stappen |
| --- | --- | --- | --- |
| 45 | 40: rechts, 60: links, 50: links | links van 50 | 4 |
| 5 | 40: links, 20: links, 10: links | links van 10 | 4 |
| 65 | 40: rechts, 60: rechts, 70: links | links van 70 | 4 |

**b.** (T1) **4** knopen: elk nieuw getal is een nieuw blad op niveau 4. De boom is nog bijna in balans: bij 10 knopen hoort een boom in balans met 4 niveaus.

## Opdracht 4

**a.** (T2) De boom is één lange tak naar rechts: 10 heeft alleen een rechterkind 20, 20 heeft alleen een rechterkind 30, enzovoort.

```
10
  \
   20
     \
      30
        \
         40
           \
            50
              \
               60
                 \
                  70
```

**b.** (T1) **7** knopen in de scheve boom, **3** in de boom van opdracht 1.

**c.** (T1)

| getal | stappen, volgorde van opdracht 1 | stappen, klein naar groot |
| --- | --- | --- |
| 1e getal | 1 | 1 |
| 2e getal | 2 | 2 |
| 3e getal | 2 | 3 |
| 4e getal | 3 | 4 |
| 5e getal | 3 | 5 |
| 6e getal | 3 | 6 |
| 7e getal | 3 | 7 |
| samen | 17 | 28 |

Uitleg: een getal dat op niveau k van de boom komt, kost k stappen (k − 1 bekijken en één maken). Boom van opdracht 1: 1 + 2 + 2 + 3 + 3 + 3 + 3 = 17. Scheve boom: 1 + 2 + 3 + 4 + 5 + 6 + 7 = 28.

**d.** (I) Een keten (B2.1): elke knoop heeft één wijzer naar de volgende. Zoeken in de scheve boom kost net zoveel stappen als in een keten.

**e.** (T2) Begin met het middelste getal (40), dan het midden van elke helft (20 en 60), dan de rest (10, 30, 50, 70). Ook andere volgordes geven dezelfde boom, zolang 40 eerst komt, 20 vóór 10 en 30, en 60 vóór 50 en 70. Bijvoorbeeld 40, 60, 20, 70, 10, 50, 30.

**f.** (I) Binair zoeken (B1.3) bekijkt steeds eerst het midden. De boom van binair zoeken is precies de boom in balans.

**g.** (T2) Nee. De wortel is weer 40, maar links hangt een schuine tak (10, 20, 30) en rechts ook (50, 60, 70). Je bekijkt hoogstens 4 knopen, tegen 3 bij opdracht 1. De eerste knoop alleen bepaalt de vorm niet.

## Opdracht 5

**a.** (T1)

| | gesorteerde lijst | boom in balans | scheve boom |
| --- | --- | --- | --- |
| zoeken | 10 | 10 | 1023 |
| invoegen | 1034 | 11 | 1024 |

Uitleg zoeken: lijst: binair zoeken, ⌊log₂ 1023⌋ + 1 = 10 (B1.3). Boom in balans: 10 niveaus. Scheve boom: alle 1023 knopen. Uitleg invoegen: lijst: de plek zoeken met binair zoeken (hoogstens 10), dan in het ergste geval 1023 opschuiven en één neerzetten (B2.1): 10 + 1023 + 1 = 1034. Een leerling die 1024 schrijft, heeft het opschuiven goed en is het zoeken vergeten; reken het goed als de uitleg klopt. Boom in balans: 10 knopen bekijken en één maken. Scheve boom: 1023 bekijken en één maken.

**b.** (I)

1. Een gesorteerde lijst. Zoeken kost 20 stappen (bij een miljoen is het ⌊log₂ 1 000 000⌋ + 1 = 20), invoegen is nooit nodig. De lijst is eenvoudiger (elegant) en kost niets extra.
2. Een boom in balans. Bij 1000 namen kost een nieuwe naam ongeveer 11 stappen; in een gesorteerde lijst kan dat oplopen tot ruim 1000 (opschuiven). Zoeken kost bij allebei ongeveer 10. Omdat de namen in willekeurige volgorde komen, wordt de boom niet scheef. Voor de docent: helemaal in balans blijft hij niet. Bij 1000 namen in willekeurige volgorde wordt een zoekboom ruim 20 niveaus diep in plaats van 10. Dat is nog steeds veel minder dan 1000.

**c.** (I) Een gesorteerde lijst met `append`. Als elk nieuw getal groter is dan alle andere, staat het achteraan, en `append` kost 1 stap. In een zoekboom gaat elk nieuw getal steeds naar rechts, dus de boom wordt scheef (een keten) en elk getal invoegen kost steeds meer stappen. De lijst zoekt ook sneller.

## Opdracht 6

**a.** (T1)

| ronde | `knoop["waarde"]` | `doel` vergeleken met de waarde | `knoop` wordt |
| --- | --- | --- | --- |
| 1 | 40 | 50 is groter dan 40 | `knoop["rechts"]`, de knoop met 60 |
| 2 | 60 | 50 is kleiner dan 60 | `knoop["links"]`, de knoop met 50 |
| 3 | 50 | 50 is gelijk aan 50 | de functie geeft `True` terug |

**b.** (T1)

1. `False`. Route: 40 (links), 20 (rechts), 30 (rechts), daar is niets meer: `knoop` is `None` en de lus stopt.
2. `20`.
3. `50` (rechts naar 60, dan links naar 50).
4. `30` (links naar 20, dan rechts naar 30).

**c.** (T2) Eén mogelijke oplossing (de puntjes in het werkblad zijn de drie regels `knoop["links"] = maak(getal, None, None)`, `knoop["rechts"] = maak(getal, None, None)` en `knoop["rechts"]`):

```python
def invoegen(boom, getal):
    knoop = boom
    klaar = False
    while not klaar:
        if getal < knoop["waarde"]:
            if knoop["links"] is None:
                knoop["links"] = maak(getal, None, None)
                klaar = True
            else:
                knoop = knoop["links"]
        else:
            if knoop["rechts"] is None:
                knoop["rechts"] = maak(getal, None, None)
                klaar = True
            else:
                knoop = knoop["rechts"]
```

Een oplossing met `return` op de plek van `klaar = True` is ook goed.

Veelgemaakte fouten: `knoop = maak(getal, None, None)` (dan verandert alleen de variabele `knoop`, de boom niet: het naamkaartje hangt aan een nieuwe dictionary) en een lus die nooit stopt omdat `knoop` niet verder gaat of `klaar` nooit `True` wordt.

**d.** (T1) `zoek(boom, 45)` geeft `True`, en `boom["rechts"]["links"]["links"]["waarde"]` is `45`.

## Opdracht 7

**a.** (T2) `diepte(boom)` is **3** voor de boom van opdracht 6. Na `invoegen(boom, 45)` is het **4**: 45 komt op een vierde niveau.

**b.** (T1) **7**.

**c.** (I) De diepte is het aantal niveaus, en dat is ook het grootste aantal knopen dat je bij zoeken bekijkt: 7, net zo veel als er knopen zijn. Bij de boom in balans met zeven knopen is het 3.

**d.** (I) Nee. Bij diepte 3 en zeven knopen moeten alle niveaus vol zijn. Dan staan er precies drie getallen links en drie rechts van de wortel. Alleen 4 heeft drie kleinere en drie grotere getallen.

## Exit-ticket

1. (T1) Doel 1. 5 is de wortel, 3 het linkerkind, 8 het rechterkind (3 en 8 zijn bladeren). De leerling schrijft de woorden wortel en blad erbij. Invoegvolgorde: 5; 3 < 5: links; 8 > 5: rechts. Veelgemaakte fouten: 3 als wortel (de leerling begint bij het kleinste getal), of 8 links van 5.
2. (T1) Doel 2. 4 komt **rechts van 3**: 4 is kleiner dan 5 (links), groter dan 3 (rechts), en daar is niets. **3 stappen**: twee knopen bekijken (5 en 3) en één maken. Veelgemaakte fouten: 2 stappen (de knoop maken is vergeten) en links van 8 (bij de wortel de verkeerde kant op).
3. (T2) Doel 3. **6** knopen. De getallen komen op volgorde, dus de boom is scheef: één keten van zes knopen. Veelgemaakte fouten: 3 (de leerling denkt dat een boom altijd snel is, een boom in balans) en 5 (de laatste knoop is niet meegeteld).
