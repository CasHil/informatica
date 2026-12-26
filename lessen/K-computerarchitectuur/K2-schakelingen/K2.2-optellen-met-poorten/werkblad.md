# Werkblad K2.2: Optellen met logische poorten

Naam: ............................................  Klas: ..............

**Dit leer je.** Je laat poorten samen getallen optellen, zoals een computer dat doet.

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

Vul de tabel in. De kolommen `x`, `e` en `f` zijn de poorten uit het kader.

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

Je telt twee getallen van twee bits op. Bit 0 (rechts) gaat door een halve opteller, die geen `Oin` heeft. Bit 1 (links) gaat door een volledige opteller. De overdracht van bit 0 is de `Oin` van bit 1. De uitkomst lees je zo: eerst de overdracht van bit 1, dan de som van bit 1, dan de som van bit 0.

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

**c.** Tel 11 en 11 op. Schrijf op hoeveel bits de uitkomst heeft, en waarom twee bits niet genoeg zijn.

....................................................

## Opdracht 3: zoek de fout (havo)

Een bouwer zet per ongeluk een OR waar poort `x` moet staan: `x = A OR B`. De rest klopt.

**a.** Schrijf op bij welke rijen van opdracht 1 er nu een andere som of Ouit uit komt.

....................................................

**b.** Schrijf op wat die rijen gemeen hebben.

....................................................

**c.** In die rijen klopt Ouit toch. Leg uit waarom.

....................................................

## Opdracht 4: formules en Python (vwo)

**a.** Schrijf `som` en `Ouit` op als formule van A, B en Oin, met XOR, AND en OR.

som = ........................   Ouit = ........................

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

**c.** Een opteller voor getallen van 8 bits heeft rechts een halve opteller en verder alleen volledige. Schrijf op hoeveel poorten hij heeft, en hoeveel een opteller voor 32 bits heeft.

....................................................

## Opdracht 5: kunnen e en f allebei 1 zijn? (vwo)

In de volledige opteller kan een overdracht uit `e` komen of uit `f`. Een OR voegt ze samen.

**a.** Schrijf op wat je weet over A en B als `e` = 1: ........

**b.** Schrijf op wat `x` en `f` dan zijn: ........

**c.** Leg uit waarom je de OR aan het eind ook door een XOR mag vervangen.

## Opdracht 6: zeven stemmen tellen (extra)

Zeven mensen drukken elk op een knop: 1 is ja, 0 is nee. Een schakeling moet het aantal ja-stemmen als binair getal geven.

**a.** Schrijf op hoeveel bits je nodig hebt voor de getallen 0 tot en met 7: ........

**b.** Een volledige opteller telt drie stemmen. Teken hem als blok, met drie ingangen en de uitgangen `som` en `Ouit`.

**c.** Teken een schakeling voor zeven stemmen met alleen zulke blokken. Probeer het met zo min mogelijk blokken.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Vul eerst `x` en `e` in. Die gebruiken alleen A en B.
- **Opdracht 1, hint 2.** Rij `0 1 1`: `x` is 1 en `e` is 0. `f` is de AND van `x` en `Oin`.
- **Opdracht 2, hint 1.** Begin bij bit 0: dat is het rechtse cijfer van elk getal.
- **Opdracht 2, hint 2.** Bij a: bit 0 is 1 + 1. De overdracht zet je bij bit 1 onder `Oin`.
- **Opdracht 3, hint 1.** Bij welke A en B geven OR en XOR iets anders?
- **Opdracht 4, hint 1.** Lees het kader: welke ingangen heeft elke poort?
- **Opdracht 4, hint 2.** `x` is A XOR B. Vul dat in bij `som`.
- **Opdracht 5, hint 1.** `e` is de AND van A en B. Wat moet dan waar zijn?
- **Opdracht 6, hint 1.** De uitgang `som` van een blok is weer een bit. Die kun je nog eens optellen.
- **Opdracht 6, hint 2.** Tel eerst twee groepjes van drie stemmen. Wat doe je met de zevende stem?
