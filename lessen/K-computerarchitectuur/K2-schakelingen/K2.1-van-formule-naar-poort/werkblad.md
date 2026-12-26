# Werkblad K2.1: Logische poorten: een formule als schakeling

Naam: ............................................  Klas: ..............

**Dit leer je.** Je leert hoe een chip AND, OR en NOT doet, en je tekent dat.

1 betekent aan (stroom), 0 betekent uit. Zet de rijen altijd in de volgorde van binair tellen: 00, 01, 10, 11.

## Opdracht 1: schakelaars en een lamp

Voorspel eerst wanneer de lamp brandt. Je docent test daarna alle standen.

**a.** Twee schakelaars staan achter elkaar (in serie). Vul de tabel in.

| A | B | lamp |
| --- | --- | --- |
| 0 | 0 | |
| 0 | 1 | |
| 1 | 0 | |
| 1 | 1 | |

**b.** Welke operator is dit? ........

**c.** Twee schakelaars staan naast elkaar (parallel). Vul de tabel in.

| A | B | lamp |
| --- | --- | --- |
| 0 | 0 | |
| 0 | 1 | |
| 1 | 0 | |
| 1 | 1 | |

**d.** Welke operator is dit? ........

## Opdracht 2: teken de schakeling

> **De poorten.** AND heeft een rechte rug en twee ingangen. OR heeft een gebogen rug en twee ingangen. NOT is een driehoek met een rondje en heeft één ingang.

Elke operator wordt één poort, elke letter een schakelaar. Teken op ruitjespapier.

**a.** `NOT (A AND B)`

**b.** `A OR NOT B`

**c.** `A AND (B OR NOT C)`

## Opdracht 3: reken de schakeling door (havo)

De schakeling heeft drie schakelaars en drie poorten. De lamp zit aan de uitgang van poort 3.

| Poort | Soort | Ingang 1 | Ingang 2 |
| --- | --- | --- | --- |
| 1 | AND | A | B |
| 2 | NOT | C | |
| 3 | OR | uitgang poort 1 | uitgang poort 2 |

**a.** Vul de tabel in. Reken van links naar rechts. Rij 1: poort 1 is 0, poort 2 is 1, dus de lamp is 1.

| A | B | C | poort 1 | poort 2 | lamp |
| --- | --- | --- | --- | --- | --- |
| 0 | 0 | 0 | | | |
| 0 | 0 | 1 | | | |
| 0 | 1 | 0 | | | |
| 0 | 1 | 1 | | | |
| 1 | 0 | 0 | | | |
| 1 | 0 | 1 | | | |
| 1 | 1 | 0 | | | |
| 1 | 1 | 1 | | | |

**b.** Schrijf de formule op die bij deze schakeling hoort: ........................

## Opdracht 4: van schakeling naar formule

**Schakeling 1.** De lamp zit aan poort 4.

| Poort | Soort | Ingang 1 | Ingang 2 |
| --- | --- | --- | --- |
| 1 | NOT | A | |
| 2 | NOT | B | |
| 3 | AND | uitgang poort 1 | uitgang poort 2 |
| 4 | NOT | uitgang poort 3 | |

**a.** Schrijf de formule op: ........................

**b.** (havo) Schrijf de formule korter. Schrijf elke stap op, met de regel erachter.

> De Morgan: `NOT (X AND Y)` is `NOT X OR NOT Y`. Dubbele ontkenning: `NOT NOT X` is `X`.

....................................................

....................................................

**c.** Schrijf op hoeveel poorten de kortste formule nodig heeft: ........

(vwo: je kortte deze formule al in bij K1.2 opdracht 6a.)

**Schakeling 2.** De lamp zit aan poort 4.

| Poort | Soort | Ingang 1 | Ingang 2 |
| --- | --- | --- | --- |
| 1 | OR | A | B |
| 2 | AND | A | B |
| 3 | NOT | uitgang poort 2 | |
| 4 | AND | uitgang poort 1 | uitgang poort 3 |

**d.** Schrijf de formule op: ........................

**e.** Vul de tabel in.

| A | B | lamp |
| --- | --- | --- |
| 0 | 0 | |
| 0 | 1 | |
| 1 | 0 | |
| 1 | 1 | |

**f.** Schrijf in één gewone zin wanneer de lamp brandt.

....................................................

## Opdracht 5: van woorden naar schakeling

De lamp brandt als knop C is ingedrukt, of als knop A en knop B allebei zijn ingedrukt.

**a.** Schrijf de formule op: ........................

**b.** Teken de schakeling.

**c.** Reken met je tekening na: brandt de lamp bij A = 1, B = 1 en C = 0? ........

De sirene gaat af als de deur open is (A) en niet allebei de sleutels (B en C) zijn gebruikt.

**d.** (vwo) Schrijf de formule op: ........................

**e.** (vwo) Teken de schakeling.

**f.** (vwo) Vul de tabel in.

| A | B | C | sirene |
| --- | --- | --- | --- |
| 0 | 0 | 0 | |
| 0 | 0 | 1 | |
| 0 | 1 | 0 | |
| 0 | 1 | 1 | |
| 1 | 0 | 0 | |
| 1 | 0 | 1 | |
| 1 | 1 | 0 | |
| 1 | 1 | 1 | |

## Opdracht 6: alles met NAND (vwo)

> **NAND.** Een NAND-poort is een AND-poort met een NOT erachter. Het symbool is een AND met een rondje. NAND is 0 als A en B allebei 1 zijn, en anders 1.

**a.** Vul de tabel van NAND in.

| A | B | NAND |
| --- | --- | --- |
| 0 | 0 | |
| 0 | 1 | |
| 1 | 0 | |
| 1 | 1 | |

**b.** Je zet beide ingangen van een NAND aan dezelfde schakelaar A. Schrijf op welke poort je dan hebt: ........

**c.** Teken A AND B met alleen NAND-poorten.

**d.** Teken A OR B met alleen NAND-poorten.

## Opdracht 7: de schakeling in Python

Dit is de schakeling van opdracht 3 als functie. `int(...)` maakt van `True` een 1 en van `False` een 0. Geen computer? Doe a met de hand.

```python
def lamp(a, b, c):
    poort1 = a and b
    poort2 = not c
    poort3 = poort1 or poort2
    return poort3

for a in [False, True]:
    for b in [False, True]:
        for c in [False, True]:
            print(int(a), int(b), int(c), int(lamp(a, b, c)))
```

**a.** Schrijf eerst de eerste twee regels op die het programma print. Voer het daarna uit en vergelijk met je tabel van opdracht 3.

**b.** Pas het programma aan voor `NOT (A AND B)` uit opdracht 2a:

- haal `c`, de derde lus en de regel met `poort3` weg;
- maak van `poort2` de regel `poort2 = not poort1`;
- schrijf `return poort2`.

Voer het uit en controleer de vier regels.

**c.** Schrijf nu zelf een functie voor schakeling 2 van opdracht 4, en print de vier regels.

## Opdracht 8: een trap met drie schakelaars (extra)

Boven een trap hangt één lamp met drie schakelaars. Zet je er één om, dan gaat de lamp van aan naar uit, of andersom. Bij A = 0, B = 0 en C = 0 is de lamp uit.

**a.** Vul de tabel in.

| A | B | C | lamp |
| --- | --- | --- | --- |
| 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | |
| 0 | 1 | 0 | |
| 0 | 1 | 1 | |
| 1 | 0 | 0 | |
| 1 | 0 | 1 | |
| 1 | 1 | 0 | |
| 1 | 1 | 1 | |

**b.** Teken een schakeling die dit doet. Tel je poorten: ........

**c.** Kan het ook met alleen AND-poorten en OR-poorten? Leg uit zonder alles te proberen.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Volg met je vinger de weg van de batterij naar de lamp. Waar stopt de stroom?
- **Opdracht 2, hint 1.** Wat tussen haakjes staat, teken je eerst.
- **Opdracht 2, hint 2.** Bij a: begin met een AND-poort voor A en B. Wat doet NOT daarna?
- **Opdracht 3, hint 1.** Begin bij de poorten die alleen letters als ingang hebben.
- **Opdracht 3, hint 2.** Rij 2 is 0, 0, 1. Poort 1 krijgt 0 en 0, dus 0. Poort 2 draait C om.
- **Opdracht 4, hint 1.** Schrijf bij elke poort op welk stukje formule eruit komt.
- **Opdracht 4, hint 2.** Uit poort 1 komt `NOT A`. Wat komt er uit poort 2 en poort 3?
- **Opdracht 5, hint 1.** Welk woord in de zin is OR, en welk deel hoort bij elkaar?
- **Opdracht 5, hint 2.** "A en B allebei" is `A AND B`. Waar komt C bij?
- **Opdracht 6, hint 1.** Bij c: wat moet je met de uitkomst van een NAND doen om AND te krijgen?
- **Opdracht 6, hint 2.** Bij d: NAND heeft een AND in zich. Hoe schrijf je `A OR B` met De Morgan met een AND?
- **Opdracht 7, hint 1.** `False` is 0. Reken de eerste rij van opdracht 3 na.
- **Opdracht 8, hint 1.** Kijk bij drie schakelaars hoeveel er aan staan. Wanneer brandt de lamp?
- **Opdracht 8, hint 2.** Welke schakeling op dit blad doet dit al voor twee schakelaars? Kun je die nog eens gebruiken?
- **Opdracht 8, hint 3.** Bij c: stel dat er alleen AND en OR zijn. Je zet één schakelaar aan. Kan een poort dan van 1 naar 0 gaan?
