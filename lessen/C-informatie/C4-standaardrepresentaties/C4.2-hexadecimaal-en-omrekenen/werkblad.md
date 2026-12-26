# Werkblad C4.2: Hexadecimale getallen en omrekenen

Naam: ............................................  Klas: ..............

## Opdracht 1: schrijf 24 bits korter

Dit zijn 24 bits:

`000111110001110101010010`

**a.** Bedenk een korter schrift en schrijf de bits daarin op. Je tafelgenoot moet ze kunnen terugzetten naar de 24 bits.

**b.** Hoeveel verschillende groepjes van vier bits bestaan er?

**c.** Je schrijft elk groepje van vier bits als gewoon getal en zet de getallen zonder spaties achter elkaar. Wat gaat er mis?

## Opdracht 2: omzetten naar hex

Zet elk groepje van vier bits om met de kaarten 8, 4, 2 en 1, en zoek het teken erbij.

| decimaal | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **hex** | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | A | B | C | D | E | F |

**a.** Zet 10110011 om naar hex.

Groepjes: ........ en ........  Hex: ........

**b.** Zet 90 om naar hex. `//` geeft hoe vaak 16 erin past, `%` wat er overblijft.

`90 // 16` is ........ en `90 % 16` is ........  Hex: ........

**c.** In de kleurcode `#3C7A00` is 3C het rode deel, 7A het groene deel en 00 het blauwe deel. Hoeveel groen zit erin (decimaal)?

## Opdracht 3: omzetten

Schrijf je tussenstappen op. Controleer elk antwoord door terug te rekenen.

- Havo: maak a1 tot en met a3, b1 en b2, c2 en c3, d1 en d2.
- Vwo: maak c en d helemaal.

**a.** Zet om naar hex:

1. 11010100
2. 00111010
3. 11111111
4. 10000001

**b.** Zet om naar bits:

1. 7C
2. E1
3. 0F

**c.** Zet om naar decimaal:

1. 1A
2. 7C
3. B0
4. FF

**d.** Zet om naar hex:

1. 45
2. 100
3. 255
4. 171

## Opdracht 4: kleurcodes lezen

Een kleurcode is `#RRGGBB`: twee tekens rood, twee tekens groen, twee tekens blauw.

**a.** Vul de tabel in.

| code | rood | groen | blauw |
| --- | --- | --- | --- |
| #FF8000 | | | |
| #0A141E | | | |
| #FBF7EC | | | |

**b.** Wat is de code als rood, groen en blauw alle drie 0 zijn? En als ze alle drie 255 zijn?

**c.** Wat is de kleurcode bij rood 31, groen 29 en blauw 82? Vergelijk met opdracht 1.

**d.** Leg uit waarom een kleurcode altijd zes tekens lang is. Gebruik het woord byte.

## Opdracht 5: controleer met Python

Reken eerst zelf. Gebruik Python daarna om te controleren.

**a.** Voorspel wat dit programma print. Draai het daarna.

```python
print(hex(200))
print(int("C8", 16))
print(0xC8)
print(hex(255))
```

**b.** Controleer je antwoorden van opdracht 3c en 3d met `int("1A", 16)` en `hex(45)`. Python schrijft de letters klein en zet `0x` ervoor.

**c.** (vwo) Vul de functie aan (denk aan `//` en `%` uit opdracht 2b), zodat `kleurcode(31, 29, 82)` de tekst `"#1F1D52"` teruggeeft.

```python
CIJFERS = "0123456789ABCDEF"

def hexbyte(getal):
    links = ........
    rechts = ........
    return CIJFERS[links] + CIJFERS[rechts]

def kleurcode(rood, groen, blauw):
    return "#" + hexbyte(rood) + ........ + ........

print(kleurcode(31, 29, 82))
```

## Opdracht 6: waarom zestien? (vwo)

**a.** Zet om naar decimaal: 1FF, 100 en ABC. Bij drie hextekens telt de linkse plek 256 keer.

**b.** Leg uit waarom een byte van 8 bits precies in twee hextekens past.

**c.** Zou dat ook lukken met groepjes van 3 bits, of van 5 bits? Leg uit.

**d.** Hoeveel hextekens heb je nodig voor 16 bits? En voor 32 bits?

**e.** Hoeveel verschillende waarden passen in n hextekens? Schrijf een formule.

## Opdracht 7: hex in het wild (extra)

**a.** Elke netwerkkaart in een computer heeft een eigen nummer van 48 bits, geschreven in hex. Uit hoeveel tekens bestaat dat nummer?

**b.** Het rode deel van `#FF0000` is FF. Leg met bits uit waarom FF het grootste rode deel is.
