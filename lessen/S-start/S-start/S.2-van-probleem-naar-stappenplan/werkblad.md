# Werkblad S.2: Van probleem naar stappenplan

Naam: ............................................  Klas: ..............

**Dit leer je.** Je geeft een robot zulke precieze opdrachten dat hij doet wat jij wilt.

> **De robot.** De robot staat op een raster van 5 bij 5 vakjes. De kolommen heten A tot en met E, de rijen 1 tot en met 5; rij 1 is de onderste rij. Het pijltje laat zien waar de robot staat en waar hij heen kijkt. Wil de robot van het raster af, dan botst hij en stopt hij.

De robot kent precies drie opdrachten:

| Opdracht | Wat de robot doet |
| --- | --- |
| `vooruit` | Hij gaat één vakje vooruit in de richting waarin hij kijkt. |
| `draai links` | Hij draait een kwartslag naar links. Hij blijft op zijn vakje. |
| `draai rechts` | Hij draait een kwartslag naar rechts. Hij blijft op zijn vakje. |

Links en rechts zijn links en rechts van de robot zelf. Gebruik een gum als robot en schuif hem over het raster.

## Opdracht 1: van A1 naar de vlag

De robot staat op A1 en kijkt omhoog. De vlag staat op D4.

| | A | B | C | D | E |
| --- | --- | --- | --- | --- | --- |
| **5** | | | | | |
| **4** | | | | vlag | |
| **3** | | | | | |
| **2** | | | | | |
| **1** | ▲ | | | | |

**a.** Splits de route in stukken. Schrijf de stukken op.

...........................................................................................

**b.** Schrijf het stappenplan. Eén opdracht per regel.

| regel | opdracht | | regel | opdracht |
| --- | --- | --- | --- | --- |
| 1 | | | 6 | |
| 2 | | | 7 | |
| 3 | | | 8 | |
| 4 | | | 9 | |
| 5 | | | 10 | |

**c.** Ruil met je buur. Voer zijn stappenplan precies uit met je vinger. Komt de robot op de vlag? ........

**d.** Hoeveel opdrachten heeft jouw stappenplan? ........

**e.** Klaar? Kan het met minder opdrachten? Leg uit.

## Opdracht 2: een stappenplan uitvoeren

Gebruik dit raster om de robot te laten lopen.

| | A | B | C | D | E |
| --- | --- | --- | --- | --- | --- |
| **5** | | | | | |
| **4** | | | | | |
| **3** | | | | | |
| **2** | | | | | |
| **1** | | | | | |

Bij a en b: in welk vakje eindigt de robot, en waar kijkt hij heen (omhoog, naar rechts, omlaag of naar links)?

**a.** De robot staat op C1 en kijkt omhoog.

```text
vooruit
draai links
vooruit
vooruit
draai rechts
vooruit
```

**b.** De robot staat op A5 en kijkt naar rechts.

```text
vooruit
vooruit
draai rechts
vooruit
draai rechts
vooruit
```

**c.** De robot staat op E1 en kijkt omhoog. Wat gebeurt er, en bij welke regel?

```text
draai rechts
vooruit
```

## Opdracht 3: een fout opsporen (havo)

De robot staat op B1 en kijkt omhoog. De vlag staat op E3.

| | A | B | C | D | E |
| --- | --- | --- | --- | --- | --- |
| **5** | | | | | |
| **4** | | | | | |
| **3** | | | | | vlag |
| **2** | | | | | |
| **1** | | ▲ | | | |

Noor schrijft dit stappenplan:

```text
vooruit
vooruit
draai rechts
vooruit
vooruit
```

**a.** Voer het stappenplan van Noor uit. Waar eindigt de robot? ........

**b.** Wat is Noor vergeten? Schrijf het verbeterde stappenplan op.

Daan schrijft voor dezelfde opdracht:

```text
draai rechts
vooruit
vooruit
vooruit
draai links
vooruit
vooruit
```

**c.** Komt de robot van Daan op de vlag? ........

**d.** Wat is het verschil met het verbeterde stappenplan van Noor?

## Opdracht 4: korter schrijven met herhaal

> **Herhaling.** Een stuk dat zich herhaalt, schrijf je één keer op, met `herhaal ... keer:` erboven. De regels die herhaald worden, schrijf je iets naar rechts, onder `herhaal`. Dat heet inspringen. Een regel die niet inspringt, hoort niet bij de herhaling. Dit voorbeeld laat de robot een vierkant lopen:

```text
herhaal 4 keer:
    vooruit
    vooruit
    draai rechts
```

**a.** De robot staat op A1 en kijkt omhoog. Dit stappenplan heeft twaalf regels:

```text
vooruit
draai rechts
vooruit
draai links
vooruit
draai rechts
vooruit
draai links
vooruit
draai rechts
vooruit
draai links
```

1. Schrijf het korter met `herhaal`.
2. Waar eindigt de robot, en waar kijkt hij heen?
3. Op welke figuur lijkt de route van de robot?

**b.** De robot staat op E1 en kijkt omhoog.

```text
herhaal 4 keer:
    vooruit
    vooruit
    vooruit
    draai links
```

1. Hoeveel opdrachten voert de robot in totaal uit?
2. Welke figuur loopt de robot?
3. Waar eindigt hij, en waar kijkt hij heen?

**c.** De robot staat op A1 en kijkt omhoog. Hij moet naar A5 lopen en weer terug naar A1, en aan het eind weer omhoog kijken. Schrijf een stappenplan met `herhaal`.

## Opdracht 5: waarom werkt het? (vwo)

**a.** De robot staat op A1 en kijkt omhoog. Laat hem een rechthoek lopen van 3 vakjes omhoog en 1 vakje opzij, zodat hij weer op A1 eindigt. Gebruik `herhaal`.

**b.** Bekijk dit stappenplan. Achter `vooruit` staat hoe vaak die regel onder elkaar staat: n keer.

```text
herhaal 4 keer:
    vooruit   (n keer)
    draai rechts
```

Leg uit waarom de robot altijd eindigt waar hij begon, met dezelfde kijkrichting, wat n ook is. Ga ervan uit dat hij nergens botst.

**c.** De opdracht `draai links` gaat kapot. Kan de robot nog steeds elk vakje bereiken en elke kant op kijken? Leg uit.

**d.** Welke van de drie opdrachten kan de robot echt niet missen? Leg uit.

**e.** De robot staat op A1 en kijkt omhoog. De vlag staat k kolommen naar rechts en m rijen omhoog (k en m zijn allebei minstens 1). Uit hoeveel opdrachten bestaat het kortste stappenplan zonder `herhaal`? Leg uit waarom het niet korter kan.

## Opdracht 6: kom je altijd terug? (extra)

**a.** De robot staat op B2 en kijkt omhoog. Voorspel waar hij eindigt. Controleer het met je gum.

```text
herhaal 4 keer:
    vooruit
    vooruit
    draai rechts
    vooruit
```

**b.** Bedenk een stuk waarbij de robot na `herhaal 4 keer` niet terug is op zijn beginvakje.

**c.** Wanneer komt de robot na vier keer altijd terug? Leg uit. Denk aan een veld zonder rand.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Hoeveel rijen moet de robot omhoog? En hoeveel kolommen opzij?
- **Opdracht 1, hint 2.** Begin met drie keer `vooruit`. Dan staat hij op A4.
- **Opdracht 2, hint 1.** Leg na elke regel je gum neer. Welke kant wijst hij op?
- **Opdracht 2, hint 2.** Bij a: na `vooruit` en `draai links` staat hij op C2 en kijkt naar links.
- **Opdracht 3, hint 1.** Bij a: na regel 3 staat Noor op B3. Voer nu de rest uit.
- **Opdracht 3, hint 2.** Bij b: tel de stappen van kolom B naar kolom E.
- **Opdracht 4, hint 1.** Welk groepje regels zie je steeds terugkomen?
- **Opdracht 4, hint 2.** Bij a: zoek waar regel 1 en 2 samen terugkomen. Vergelijk dan de regels erna.
- **Opdracht 5, hint 1.** Bij een rechthoek: welk stuk komt twee keer terug?
- **Opdracht 5, hint 2.** Bij b: welke kant kijkt de robot na elke ronde op?
- **Opdracht 5, hint 3.** Bij c: probeer met je gum uit welke kanten hij nog op kan kijken.
- **Opdracht 6, hint 1.** Kijk na één ronde. Kijkt de robot nog dezelfde kant op?
- **Opdracht 6, hint 2.** Bij b: verander het aantal draaien in het stuk. Kijk welke kant hij na een ronde op kijkt.
