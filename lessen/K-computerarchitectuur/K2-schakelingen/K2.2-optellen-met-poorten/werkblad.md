# Werkblad K2.2: Optellen met poorten

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

Een volledige opteller heeft deze drie ingangen en twee uitgangen:

- ingangen: `A`, `B` en `Oin` (de overdracht van de kolom rechts ernaast)
- uitgangen: `som` en `Ouit` (de overdracht naar de kolom links ernaast)

De schakeling bestaat uit vijf poorten:

| poort | wat | ingangen |
| --- | --- | --- |
| x | XOR | A en B |
| e | AND | A en B |
| s | XOR | x en Oin (dit is de som) |
| f | AND | x en Oin |
| o | OR | e en f (dit is Ouit) |

Handige controle: tel de enen in A, B en Oin. Dat aantal is gelijk aan 2 keer Ouit plus som.

## Opdracht 1: de tabel van de volledige opteller

Vul de kolommen in. Rij 2 en 4 doen we samen in de les, rij 6 en 8 doe je daarna zelf; rij 1, 3, 5 en 7 (Oin = 0) maak je in het zelfstandig werk af.

| A | B | Oin | x (A XOR B) | e (A AND B) | f (x AND Oin) | som | Ouit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | 0 | 0 | | | | | |
| 0 | 0 | 1 | | | | | |
| 0 | 1 | 0 | | | | | |
| 0 | 1 | 1 | | | | | |
| 1 | 0 | 0 | | | | | |
| 1 | 0 | 1 | | | | | |
| 1 | 1 | 0 | | | | | |
| 1 | 1 | 1 | | | | | |

## Opdracht 2: twee getallen van twee bits optellen

Je telt twee getallen van twee bits op, `A1A0` en `B1B0`. Rechts (bit 0) staat een halve opteller, links (bit 1) een volledige. De overdracht van rechts gaat in `Oin` van links.

| | bit 0: halve opteller | bit 1: volledige opteller |
| --- | --- | --- |
| ingangen | A0, B0 | A1, B1, Oin (= overdracht van bit 0) |
| uitgangen | som0, overdracht | som1, Ouit |

De uitkomst lees je als `Ouit som1 som0`.

**a.** 01 + 11 (A1A0 = 01, B1B0 = 11)

| | A | B | Oin | som | overdracht of Ouit |
| --- | --- | --- | --- | --- | --- |
| bit 0 | | | niet | | |
| bit 1 | | | | | |

Uitkomst binair: ............  Decimaal: ........ + ........ = ........

**b.** 10 + 11 (A1A0 = 10, B1B0 = 11). Maak dezelfde tabel zelf.

Uitkomst binair: ............  Decimaal: ........ + ........ = ........

**c.** (huiswerk) 11 + 11. Hoeveel bits heeft de uitkomst? Waarom past die niet in twee bits?

## Opdracht 3: de fout zoeken (havo)

Een bouwer zet per ongeluk een **OR** in plaats van de XOR `x` (dus `x = A OR B`). De rest klopt.

**a.** Reken de acht rijen van opdracht 1 opnieuw door met de foute `x`. Bij welke rijen komt een andere som of Ouit uit dan in opdracht 1?

**b.** Wat hebben die rijen gemeen?

**c.** Waarom klopt Ouit in die rijen soms toch?

## Opdracht 4: formules en Python (vwo)

**a.** Schrijf som en Ouit op als formule van `A`, `B` en `Oin`, met `XOR`, `AND` en `OR`.

**b.** (huiswerk, schrijven) Vul de Python-regels aan en laat het programma alle acht combinaties controleren. In Python is `^` XOR, `&` AND en `|` OR.

```python
def volledige_opteller(a, b, oin):
    x = a ^ b
    som = ...
    ouit = ...
    return som, ouit

for a in (0, 1):
    for b in (0, 1):
        for oin in (0, 1):
            som, ouit = volledige_opteller(a, b, oin)
            klopt = a + b + oin == ... * ouit + som
            print(a, b, oin, "->", ouit, som, klopt)
```

**c.** (huiswerk) Een opteller voor getallen van 8 bits: rechts een halve opteller, de rest volledige. Hoeveel poorten zijn dat? En voor 32 bits?

## Opdracht 5: kunnen beide overdrachten tegelijk 1 zijn? (vwo)

In de volledige opteller geeft `e` een overdracht en `f` ook. Daarna doet een OR ze samen.

**a.** Wat moet gelden voor A en B als `e` = 1?

**b.** Wat is dan `x`, en dus `f`?

**c.** Leg uit dat je de laatste OR ook door een XOR mag vervangen.

## Opdracht 6: drie bits (extra)

Tel 101 en 110 op. Gebruik rechts een halve opteller en daarnaast twee volledige. Schrijf per bit op: de ingangen, som en de overdracht. Controleer de uitkomst door de decimale getallen op te tellen.
