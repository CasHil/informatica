# Werkblad S.2: Van probleem naar stappenplan

Naam: ............................................  Klas: ..............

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

**c.** Ruil met je buur. Voer het stappenplan van je buur letterlijk uit met je vinger. Komt de robot op de vlag? ........

**d.** Hoeveel opdrachten heeft jouw stappenplan? ........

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

**a.** Voer het stappenplan van Noor uit. Waar eindigt de robot?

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

**c.** Komt de robot van Daan op de vlag?

**d.** Wat is het verschil met het verbeterde stappenplan van Noor?

## Opdracht 4: korter schrijven met herhaal

> **Herhaling.** Een stuk dat zich herhaalt, schrijf je één keer op, met `herhaal ... keer:` erboven. Wat bij de herhaling hoort, springt in. Dit voorbeeld laat de robot een vierkant lopen:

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
3. Op welke figuur lijkt het spoor van de robot?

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

## Opdracht 6: een trap en een eigen opdracht (extra)

**a.** De robot staat op A1 en kijkt omhoog. Laat hem met een stappenplan van hoogstens vijf regels een trap lopen naar E5.

**b.** Bedenk een opdracht voor je buur. Teken in het raster een beginvakje met een pijltje, een vlag en drie kruisjes: vakjes waar de robot niet mag komen.

| | A | B | C | D | E |
| --- | --- | --- | --- | --- | --- |
| **5** | | | | | |
| **4** | | | | | |
| **3** | | | | | |
| **2** | | | | | |
| **1** | | | | | |

**c.** Schrijf zelf het kortste stappenplan op, voordat je de opdracht aan je buur geeft.
