# Werkblad C4.2: Hexadecimaal en omrekenen

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Opdracht 1: een korter schrift verzinnen

Dit zijn 24 bits:

`000111100011101000101011`

**a.** Schrijf ze korter op, in een schrift dat je zelf verzint. Je tafelgenoot moet het kunnen terugzetten naar de 24 bits.

**b.** Hoeveel verschillende groepjes van vier bits bestaan er? (Denk aan C4.1: 2 tot de macht n.)

**c.** Je schrijft elk groepje van vier bits als een gewoon getal. Wat gaat er mis als je die getallen zonder spaties achter elkaar zet?

## Opdracht 2: samen omzetten

Zo werkt het: zet elk groepje van vier bits om met de kaarten 8, 4, 2, 1 en zoek het teken erbij.

| decimaal | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **hex** | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | A | B | C | D | E | F |

**a.** Zet 10110011 om naar hex. Groepjes: ........ en ........

**b.** Zet het decimale getal 90 om naar hex. Reken: `90 // 16` is ........ en `90 % 16` is ........

**c.** Een kleurcode is `#3C7A00`. Het rode deel is 3C, het groene deel is 7A, het blauwe deel is 00. Hoeveel groen zit er in de kleur (decimaal)?

## Opdracht 3: omzetten (havo en vwo)

Schrijf je tussenstappen op. Controleer elk antwoord door terug te rekenen.

**a.** Zet om naar hex:

1. 11010100
2. 00111010
3. 11111111
4. 10000001

**b.** Zet om naar bits (acht bits per twee hextekens):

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

Havo maakt van elk onderdeel twee tot drie nummers (a: 1 tot en met 3, b: 1 en 2, c: 2 en 3, d: 1 en 2). Vwo maakt 3d helemaal en slaat 3a en 3b over als opdracht 2 goed ging.

## Opdracht 4: kleurcodes lezen (havo en vwo)

**a.** Vul de tabel in. Een kleurcode is `#RRGGBB`: twee tekens rood, twee tekens groen, twee tekens blauw.

| code | rood | groen | blauw |
| --- | --- | --- | --- |
| #FF8000 | | | |
| #0A141E | | | |
| #F5EFE0 | | | |

**b.** Wat is de code als er van alle drie 0 is? En als er van alle drie 255 is?

**c.** Je wilt een kleur met rood 30, groen 58 en blauw 43 opslaan. Wat is de kleurcode? (Kijk eens naar opdracht 1.)

**d.** Een kleurcode is altijd zes tekens lang. Leg uit waarom, met het woord byte.

## Opdracht 5: Python rekent mee (huiswerk, computer nodig)

Reken eerst zelf, controleer dan met Python.

**a.** (traceren) Voorspel de uitvoer. Draai het daarna.

```python
print(hex(200))
print(int("C8", 16))
print(0xC8)
print(hex(255))
```

**b.** (schrijven) Controleer je antwoorden van opdracht 3c en 3d met `int("1A", 16)` en `hex(45)`. Let op: Python schrijft de letters klein en zet `0x` ervoor.

**c.** (vwo, schrijven) Vul de functie aan zodat `kleurcode(30, 58, 43)` de tekst `"#1E3A2B"` teruggeeft. De functie `hexbyte` gebruik je voor elk van de drie delen.

```python
CIJFERS = "0123456789ABCDEF"

def hexbyte(getal):
    links = ........
    rechts = ........
    return CIJFERS[links] + CIJFERS[rechts]

def kleurcode(rood, groen, blauw):
    return "#" + hexbyte(rood) + ........ + ........

print(kleurcode(30, 58, 43))
```

## Opdracht 6: waarom zestien? (vwo)

**a.** Zet om naar decimaal: 1FF, 100 en ABC. Bij drie hextekens telt de linkse plek 256 keer.

**b.** Een byte is 8 bits. Waarom past dat precies in twee hextekens? Zou het ook precies passen als je groepjes van 3 bits nam? Of van 5 bits?

**c.** Hoeveel hextekens heb je nodig voor 16 bits? En voor 32 bits? Hoeveel verschillende waarden passen in `n` hextekens (een formule met 16)?

## Opdracht 7: extra, hex in het wild

**a.** Een netwerkkaart heeft een adres van 48 bits. Dat adres wordt als hexadecimale tekens geschreven. Uit hoeveel tekens bestaat het?

**b.** Het rode deel van `#FF0000` is FF. Waarom is FF het grootste rode deel dat een kleurcode kan hebben? Reken het uit met bits.
