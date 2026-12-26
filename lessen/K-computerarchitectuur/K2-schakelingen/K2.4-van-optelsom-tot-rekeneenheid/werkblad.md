# Werkblad K2.4: De rekeneenheid: hoe een processor rekent

Naam: ............................................  Klas: ..............

**Dit leer je.** Je ziet hoe een processor met poorten optelt en aftrekt.

> **De rekeneenheid.** Ze rekent met getallen van vier bits. De opdrachtcode kiest welke uitkomst naar buiten gaat.
>
> | opdrachtcode | bewerking | uitkomst |
> | --- | --- | --- |
> | 00 | TEL | A + B |
> | 01 | AFTREK | A min B |
> | 10 | AND | per plek: 1 als beide bits 1 zijn |
> | 11 | OR | per plek: 1 als minstens één bit 1 is |
>
> **Aftrekken:** draai alle bits van B om, zet de overdracht in (Oin) van de eerste kolom op 1 en tel op. Een vijfde bit links valt weg.
>
> De **nul-vlag** is 1 als de uitkomst 0000 is, en anders 0.

## Opdracht 1: vul de vier uitkomsten in

**a.** A = 0111 en B = 0010. Vul de tabel in.

| opdrachtcode | bewerking | uitkomst | nul-vlag |
| --- | --- | --- | --- |
| 00 | TEL | | |
| 01 | AFTREK | | |
| 10 | AND | | |
| 11 | OR | | |

**b.** A = 1001 en B = 0011. Vul de tabel in.

| opdrachtcode | bewerking | uitkomst | nul-vlag |
| --- | --- | --- | --- |
| 00 | TEL | | |
| 01 | AFTREK | | |
| 10 | AND | | |
| 11 | OR | | |

## Opdracht 2: tel op met vier optellers (havo)

Reken kolom voor kolom, van rechts naar links. De overdracht in van kolom 1 is 0.

**a.** Reken 0101 + 0110 uit.

| kolom (van rechts) | A | B | overdracht in | som | overdracht uit |
| --- | --- | --- | --- | --- | --- |
| 1 | | | 0 | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |

Uitkomst: ............ (decimaal ........)

**b.** Reken 1001 + 1001 uit.

| kolom (van rechts) | A | B | overdracht in | som | overdracht uit |
| --- | --- | --- | --- | --- | --- |
| 1 | | | 0 | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |

Uitkomst in vier bits: ............

**c.** 9 + 9 is 18. Leg uit waarom de uitkomst van b niet klopt. Dit heet **overloop**.

....................................................

## Opdracht 3: trek af met de opteller

**a.** Reken 0110 min 0100 uit, zoals op de dia 'Zo rekent de schakeling 6 min 3 uit'.

| stap | wat | bits |
| --- | --- | --- |
| 1 | B omdraaien | |
| 2 | Oin van kolom 1 | |
| 3 | A + omgedraaide B + Oin | |
| 4 | uitkomst (vijfde bit weglaten) | |

**b.** Reken 0100 min 0110 uit met dezelfde stappen.

| stap | wat | bits |
| --- | --- | --- |
| 1 | B omdraaien | |
| 2 | Oin van kolom 1 | |
| 3 | A + omgedraaide B + Oin | |
| 4 | uitkomst | |

**c.** Lees de uitkomst van b als getal met min-teken (zoals bij negatieve getallen in binair). Schrijf het getal op: ........

In vier bits zijn de plekken -8, 4, 2 en 1 waard. Zo is 1101 gelijk aan -8 + 4 + 1 = -3.

## Opdracht 4: bepaal uitkomst en nul-vlag (havo)

**a.** Vul de tabel in.

| A | B | opdrachtcode | uitkomst | nul-vlag |
| --- | --- | --- | --- | --- |
| 0101 | 0101 | 01 AFTREK | | |
| 0011 | 0001 | 01 AFTREK | | |
| 1100 | 1010 | 10 AND | | |
| 0101 | 0010 | 10 AND | | |

**b.** In de vierde regel zijn A en B niet gelijk. Toch is de nul-vlag 1. Leg uit hoe dat kan.

....................................................

## Opdracht 5: vergelijk met de rekeneenheid (vwo)

Een processor heeft geen aparte schakeling om twee getallen te vergelijken. Hij gebruikt de rekeneenheid.

**a.** Je wilt weten of A gelijk is aan B. Schrijf op welke opdrachtcode je kiest en welk bit je afleest.

....................................................

**b.** Kijk terug naar opdracht 3a en 3b. Vul de tabel in.

| aftrekking | A groter of kleiner dan B? | overdracht uit kolom 4 |
| --- | --- | --- |
| 0110 min 0100 | | |
| 0100 min 0110 | | |

**c.** Schrijf op hoe je na AFTREK ziet of A groter dan of gelijk aan B is, zonder naar de uitkomst te kijken.

....................................................

## Opdracht 6: tel de poorten en de wachttijd (vwo)

Een volledige opteller heeft 5 poorten (de les over optellen). Voor aftrekken komt er per bit één XOR bij, voor B.

**a.** Hoeveel poorten heeft een rekeneenheid die optelt en aftrekt? Reken het uit voor 4, 8 en 32 bits.

| bits | poorten |
| --- | --- |
| 4 | |
| 8 | |
| 32 | |

**b.** Reken 0111 + 0001 uit. Schrijf op welke kolom op welke kolom moet wachten.

....................................................

**c.** Schrijf twee getallen van vier bits op waarbij de overdracht door alle vier de kolommen loopt: ........ en ........

**d.** Leg in één zin uit waarom zo'n lange keten de schakeling langzamer maakt.

....................................................

## Opdracht 7: de rekeneenheid in Python (extra)

`&` is AND en `|` is OR. `0b1111` is 1111 binair. `& 0b1111` houdt alleen de laatste vier bits over. Geen computer? Doe a met de hand.

```python
def rekeneenheid(a, b, code):
    if code == 0:
        uit = a + b
    elif code == 1:
        uit = a - b
    elif code == 2:
        uit = a & b
    else:
        uit = a | b
    uit = uit & 0b1111
    vlag = int(uit == 0)
    return uit, vlag
```

**a.** Wat geven deze drie aanroepen? Schrijf eerst je voorspelling op en controleer daarna in Python.

```python
print(rekeneenheid(9, 9, 0))
print(rekeneenheid(4, 6, 1))
print(rekeneenheid(6, 6, 1))
```

**b.** `rekeneenheid(4, 6, 1)` geeft 14, terwijl 4 min 6 gelijk is aan -2. Leg uit waarom allebei klopt.

....................................................

**c.** De rekeneenheid heeft geen NOT. Maak toch alle bits van A = 0101 omgedraaid. Schrijf op welke opdrachtcode je kiest en welke twee getallen.

....................................................

**d.** Ze heeft ook geen XOR. Maak A XOR B met alleen de vier bewerkingen, in meer stappen. Test je idee met A = 0110 en B = 0011.

....................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Bij AFTREK: draai eerst B om. Wat is Oin?
- **Opdracht 1, hint 2.** AND en OR doe je per plek. Er is geen overdracht.
- **Opdracht 2, hint 1.** Begin bij het rechtse cijfer van A en B.
- **Opdracht 2, hint 2.** De overdracht uit kolom 1 is de overdracht in van kolom 2.
- **Opdracht 3, hint 1.** Draaien: elke 0 wordt 1, elke 1 wordt 0.
- **Opdracht 3, hint 2.** Bij a is B omgedraaid 1011. Tel nu A, die B en 1 op.
- **Opdracht 4, hint 1.** Bereken eerst de uitkomst. Kijk daarna of hij 0000 is.
- **Opdracht 5, hint 1.** Wat komt eruit als je twee gelijke getallen aftrekt?
- **Opdracht 5, hint 2.** Vergelijk in je tabel de twee regels. Wat is anders?
- **Opdracht 6, hint 1.** Hoeveel poorten zijn er voor één kolom? Tel de XOR voor B mee.
- **Opdracht 6, hint 2.** Bij c: wat moet er in kolom 1 gebeuren, en daarna in elke volgende kolom?
- **Opdracht 7, hint 1.** Reken eerst gewoon decimaal en schrijf het getal binair op.
- **Opdracht 7, hint 2.** Bij c: van welk getal kun je elk bit aftrekken zonder te lenen?
- **Opdracht 7, hint 3.** Bij d: in welke plekken zijn OR en XOR verschillend?
