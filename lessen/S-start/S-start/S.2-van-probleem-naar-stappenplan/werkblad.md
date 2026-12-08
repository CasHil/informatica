# Werkblad S.2: Van probleem naar stappenplan

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

**De robot.** De robot staat op een raster van 5 bij 5 vakjes. De kolommen heten A tot en met E, de rijen 1 tot en met 5. Rij 1 is de onderste rij. Het pijltje laat zien waar de robot staat en waar hij heen kijkt.

De robot kent precies drie opdrachten:

| Opdracht | Wat de robot doet |
| --- | --- |
| `vooruit` | Hij gaat één vakje vooruit in de richting waarin hij kijkt. |
| `draai links` | Hij draait een kwartslag naar links. Hij blijft op zijn vakje. |
| `draai rechts` | Hij draait een kwartslag naar rechts. Hij blijft op zijn vakje. |

Links en rechts zijn links en rechts van de robot zelf. Wil de robot van het raster af, dan botst hij en stopt hij.

Tip: gebruik een gum als robot en schuif hem over het raster.

## Opdracht 1: samen een stappenplan schrijven

De robot staat op A1 en kijkt omhoog. De vlag staat op D4.

| | A | B | C | D | E |
| --- | --- | --- | --- | --- | --- |
| **5** | | | | | |
| **4** | | | | vlag | |
| **3** | | | | | |
| **2** | | | | | |
| **1** | ▲ | | | | |

**a.** (uitleggen) Splits het probleem eerst in stukken. Uit welke stukken bestaat de route?

**b.** (schrijven) Schrijf het stappenplan. Eén opdracht per regel.

| regel | opdracht | | regel | opdracht |
| --- | --- | --- | --- | --- |
| 1 | | | 6 | |
| 2 | | | 7 | |
| 3 | | | 8 | |
| 4 | | | 9 | |
| 5 | | | 10 | |

**c.** (traceren) Ruil met je buur. Jij bent de robot: voer het stappenplan van je buur letterlijk uit met je vinger. Komt de robot op de vlag?

Aantal opdrachten in mijn stappenplan: ........

## Opdracht 2: een stappenplan uitvoeren (havo en vwo)

Voer elk stappenplan uit. Schrijf op in welk vakje de robot eindigt en waar hij heen kijkt (omhoog, naar rechts, omlaag of naar links).

**a.** (traceren) De robot staat op C1 en kijkt omhoog.

```text
vooruit
draai links
vooruit
vooruit
draai rechts
vooruit
```

**b.** (traceren) De robot staat op A5 en kijkt naar rechts.

```text
vooruit
vooruit
draai rechts
vooruit
draai rechts
vooruit
```

**c.** (traceren) De robot staat op E1 en kijkt omhoog.

```text
draai rechts
vooruit
```

Wat gebeurt er? Bij welke regel?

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

**a.** (traceren) Voer het stappenplan van Noor uit. Waar eindigt de robot?

**b.** (schrijven) Wat is Noor vergeten? Verbeter het stappenplan.

**c.** (uitleggen) Daan schrijft voor dezelfde opdracht:

```text
draai rechts
vooruit
vooruit
vooruit
draai links
vooruit
vooruit
```

Komt de robot van Daan op de vlag? Wat is het verschil met het verbeterde stappenplan van Noor?

## Opdracht 4: herhaling (havo en vwo)

Een stuk dat zich herhaalt, schrijf je één keer op met `herhaal ... keer:` erboven. Wat bij de herhaling hoort, springt in.

```text
herhaal 4 keer:
    vooruit
    vooruit
    draai rechts
```

**a.** (schrijven) De robot staat op A1 en kijkt omhoog. Dit stappenplan heeft twaalf regels:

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

**b.** (traceren) De robot staat op E1 en kijkt omhoog.

```text
herhaal 4 keer:
    vooruit
    vooruit
    vooruit
    draai links
```

1. Hoeveel opdrachten voert de robot in totaal uit?
2. Welke figuur loopt de robot? Waar eindigt hij, en waar kijkt hij heen?

**c.** (schrijven) De robot staat op A1 en kijkt omhoog. Hij moet naar A5 lopen en weer terug naar A1, en aan het eind weer omhoog kijken. Schrijf een stappenplan met `herhaal`.

## Opdracht 5: redeneren (vwo)

**a.** (schrijven) De robot staat op A1 en kijkt omhoog. Laat hem een rechthoek lopen van 3 vakjes omhoog en 1 vakje opzij, zodat hij weer op A1 eindigt. Gebruik `herhaal`.

**b.** (uitleggen) Bekijk dit stappenplan. Achter `vooruit` staat hoe vaak die regel onder elkaar staat: n keer.

```text
herhaal 4 keer:
    vooruit   (n keer)
    draai rechts
```

Leg uit waarom de robot altijd eindigt waar hij begon, met dezelfde kijkrichting, wat n ook is. Ga ervan uit dat hij nergens botst.

**c.** (uitleggen) De opdracht `draai links` gaat kapot. Kan de robot nog steeds elk vakje bereiken en elke kant op kijken? Leg uit. Welke van de drie opdrachten kan de robot echt niet missen?

**d.** (uitleggen) De robot staat op A1 en kijkt omhoog. De vlag staat k kolommen naar rechts en m rijen omhoog (k en m zijn allebei minstens 1). Uit hoeveel opdrachten bestaat het kortste stappenplan zonder `herhaal`? Leg uit waarom het niet korter kan.

## Opdracht 6: extra

**a.** (schrijven) De robot staat op A1 en kijkt omhoog. Laat hem met een stappenplan van hoogstens vijf regels een trap lopen naar E5.

**b.** (schrijven) Bedenk zelf een opdracht voor je buur: kies een beginvakje, een kijkrichting en een vlag, en zet kruisjes in drie vakjes waar de robot niet mag komen. Schrijf zelf eerst het kortste stappenplan op.
