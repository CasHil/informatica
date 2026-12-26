# Werkblad K2.2: Optellen met logische poorten

Naam: ............................................  Klas: ..............

> **De volledige opteller.** Hij telt drie bits op: `A`, `B` en `Oin` (overdracht in), het getal dat je onthoudt uit de kolom rechts. Er komen twee bits uit: `som` en `Ouit` (overdracht uit), het getal dat naar de kolom links gaat. Hij heeft vijf poorten:
>
> | poort | soort | ingangen |
> | --- | --- | --- |
> | x | XOR | A en B |
> | e | AND | A en B |
> | som | XOR | x en Oin |
> | f | AND | x en Oin |
> | Ouit | OR | e en f |
>
> Controle: tel de enen in A, B en Oin. Dat aantal is 2 × Ouit + som.

## Opdracht 1: de tabel van de volledige opteller

Vul de tabel in.

| A | B | Oin | x | e | f | som | Ouit |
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

Je telt twee getallen van twee bits op. Bit 0 (rechts) gaat door een halve opteller, die geen `Oin` heeft. Bit 1 (links) gaat door een volledige opteller. De overdracht van bit 0 is de `Oin` van bit 1. De uitkomst lees je als `Ouit som1 som0`.

**a.** Tel 01 en 11 op. Vul de tabel in.

| | A | B | Oin | som | overdracht |
| --- | --- | --- | --- | --- | --- |
| bit 0 | | | geen | | |
| bit 1 | | | | | |

Uitkomst binair: ............  Decimaal: ........ + ........ = ........

**b.** Tel 10 en 11 op. Vul de tabel in.

| | A | B | Oin | som | overdracht |
| --- | --- | --- | --- | --- | --- |
| bit 0 | | | geen | | |
| bit 1 | | | | | |

Uitkomst binair: ............  Decimaal: ........ + ........ = ........

**c.** Tel 11 en 11 op. Hoeveel bits heeft de uitkomst? Waarom past die niet in twee bits?

## Opdracht 3: zoek de fout (havo)

Een bouwer zet per ongeluk een OR waar poort `x` moet staan: `x = A OR B`. De rest klopt.

**a.** Bij welke rijen van opdracht 1 komt er nu een andere som of Ouit uit?

**b.** Wat hebben die rijen gemeen?

**c.** In die rijen klopt Ouit toch. Leg uit waarom.

## Opdracht 4: formules en Python (vwo)

**a.** Schrijf `som` en `Ouit` op als formule van A, B en Oin, met XOR, AND en OR.

**b.** Vul de puntjes in het programma in. In Python is `^` XOR, `&` AND en `|` OR. Voer het programma uit: in elke regel moet `True` staan.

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

**c.** Een opteller voor getallen van 8 bits heeft rechts een halve opteller en verder alleen volledige. Hoeveel poorten heeft hij? En een opteller voor 32 bits?

## Opdracht 5: kunnen e en f allebei 1 zijn? (vwo)

In de volledige opteller kan een overdracht uit `e` komen of uit `f`. Een OR voegt ze samen.

**a.** Wat weet je over A en B als `e` = 1?

**b.** Wat is dan `x`? En `f`?

**c.** Leg uit waarom je de OR aan het eind ook door een XOR mag vervangen.

## Opdracht 6: drie bits optellen (extra)

Tel 101 en 110 op met een halve opteller voor bit 0 en volledige optellers voor bit 1 en bit 2.

| | A | B | Oin | som | overdracht |
| --- | --- | --- | --- | --- | --- |
| bit 0 | | | geen | | |
| bit 1 | | | | | |
| bit 2 | | | | | |

Uitkomst binair: ............  Decimaal: ........ + ........ = ........
