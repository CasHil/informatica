# Antwoorden C4.5: Geluid, meten wat je hoort

Alle getallen hieronder zijn met Python nagerekend. Rekenregel: bytes = samples per seconde × bytes per sample × kanalen × seconden. 1 byte = 8 bits, 1 MB = 1 000 000 bytes, 1 GB = 1 000 000 000 bytes.

## Opdracht 1

De golf achter de lijsten is een toon met twee golven in 16 tijdstappen, met een top van 4 (de metingen zijn afgerond op hele getallen).

**a.** (T1) **C** geeft de golf het best terug: je ziet twee gladde golven. **A** geeft hem het slechtst terug: de lijn is een zigzag van 2 en -2, je ziet niet eens een golf met een top van 4.

**b.** (I) Je weet niet wat de golf doet tussen twee metingen. Alles tussen de punten is geraden: de lijn is rechtgetrokken. Bij A kan er van alles gebeurd zijn tussen twee punten, bij C bijna niets.

**c.** (I) Een goed antwoord ligt bij **minstens 4 metingen per golf**. Bij B (4 metingen per golf van 8 stappen) herken je de golf nog, met hoeken. Bij A (2 metingen per golf) herken je hem niet. Neem 3 tot 8 aan als de leerling het kan uitleggen. De regel "meer dan 2 per golf" komt op slide 13 terug: dat is het minimum om de toonhoogte te houden; voor een mooie vorm (zoals bij B en C) heb je er meer nodig.

## Opdracht 2

**a.** (T1) 8 000 × 1 × 1 × 60 = **480 000 bytes**.

**b.** (T1) 44 100 × 2 × 1 × 10 = **882 000 bytes**.

**c.** (T1) 22 050 × 1 × 2 × 5 = **220 500 bytes**.

Veelgemaakte fouten bij c: 110 250 (het tweede kanaal vergeten), 44 100 (de seconden vergeten) en 441 000 (2 bytes in plaats van 1 gebruikt).

## Opdracht 3

**a.** (T1) 44 100 × 60 = **2 646 000 samples**.

**b.** (T2) (vwo) Tussen twee samples zit 1/8000 seconde = **0,000125 seconde**, dat is **0,125 milliseconde**.

## Opdracht 4

**a.** (T1)

| bits per sample | 1 | 2 | 8 | 16 |
| --- | --- | --- | --- | --- |
| aantal niveaus | 2 | 4 | 256 | 65 536 |

16 bits is 2 ** 16 = 256 × 256 = 65 536.

**b.** (T2) (vwo) **10 bits.** 2 ** 9 = 512 is te weinig, 2 ** 10 = 1024 is genoeg. Een sample bestaat uit hele bytes (zie de grootte-som), dus je rondt op naar **2 bytes** (16 bits). Er is dan ruimte over: 65 536 niveaus.

**c.** (T2) **Daan** klinkt zuiverder. Met 4 bits zijn er maar 16 niveaus: elke meting wordt grof afgerond en de golf wordt een trap. Dat hoor je als ruis. Met 16 bits zijn er 65 536 niveaus en volgt de trap de golf bijna precies.

Veelgemaakte fout: "Daan klinkt harder" (bitdiepte is niet het volume).

## Opdracht 5

**a.** (T1) 8 000 × 1 × 1 × 120 = **960 000 bytes**.

**b.** (T1) 3 minuten is 180 seconden. 44 100 × 2 × 2 × 180 = **31 752 000 bytes**, ongeveer **31,8 MB**.

**c.** (T2) (vwo) 24 bits is 3 bytes. 1 uur is 3 600 seconden. 48 000 × 3 × 2 × 3 600 = **1 036 800 000 bytes**, ongeveer **1,04 GB**.

**d.** (T2) (vwo) Per seconde 44 100 × 2 × 2 = 176 400 bytes. 1 GB gedeeld door 176 400 is 5 668,9 seconden, dat is 94,5 minuten. Er passen **94 hele minuten** op.

**e.** (T2) **2 keer kleiner**: één kanaal in plaats van twee.

## Opdracht 6

**a.** (T1) (havo) Meer dan 2 × 500 = 1 000, dus **meer dan 1 000 keer per seconde**.

**b.** (I) Meer dan 2 × 20 000 = 40 000 samples per seconde is genoeg voor alle tonen die mensen horen. 44 100 is iets meer dan 40 000, dus genoeg. 30 000 is minder dan 40 000: een toon van 20 000 Hz krijgt dan minder dan 2 samples per golf, en klopt niet meer.

**c.** (I) (vwo) 1 000 - 900 = **100 Hz**. Er klinkt een toon van 100 Hz die er niet was. Dit is erger dan "minder nauwkeurig": je verliest niet alleen detail, je krijgt iets nieuws dat je niet meer van echt kunt onderscheiden, en achteraf kun je het niet repareren, want de opname bevat alleen de metingen. (De regel geldt voor een toon tussen de helft van de samplefrequentie en de samplefrequentie zelf.)

**d.** (T2) De hoogste toon die goed meekomt is **4 000 Hz** (de helft van 8 000). Hogere tonen, zoals de s en de f in spraak, ontbreken of klinken verkeerd. Daarom klinkt een telefoon dof.

## Opdracht 7

**a.** (T2)

```python
def geluidgrootte(frequentie, bytes_per_sample, kanalen, seconden):
    return frequentie * bytes_per_sample * kanalen * seconden

print(geluidgrootte(44100, 2, 2, 60))
```

Uitvoer: `10584000`.

**b.** (T1) Uitvoer: 17 regels, `0 2`, `1 4`, `2 3`, `3 1`, `4 -2`, `5 -4`, `6 -3`, `7 -1`, `8 2`, `9 4`, `10 3`, `11 1`, `12 -2`, `13 -4`, `14 -3`, `15 -1`, `16 2`. Met `range(0, 17, 2)` krijg je **lijst B** (2, 3, -2, -3, 2, 3, -2, -3, 2); met `range(0, 17, 4)` **lijst A** (2, -2, 2, -2, 2). De derde waarde van het bereik is de stap: hoe groter de stap, hoe lager de samplefrequentie.

**c.** (T2) (vwo)

```python
def afronden(hoogte, bits):
    stap = 8 / (2 ** bits - 1)
    nummer = round((hoogte + 4) / stap)
    return -4 + nummer * stap

print(afronden(2.26, 2))
print(afronden(2.26, 1))
```

Uitvoer: `1.333333333333333` (ongeveer 1,33) en `4.0`. Met 2 bits liggen de niveaus op -4, -1,33, 1,33 en 4; 2,26 ligt dichter bij 1,33 dan bij 4. Met 1 bit zijn er alleen -4 en 4.

## Opdracht 8 (extra)

**a.** (R) Er staat hoe hoog de noot klinkt en hoe lang hij duurt. Er staat niet hoe hij klinkt (welk instrument, hoe zacht of hard, door wie gespeeld).

**b.** (T1) 44 100 × 2 bytes × 2,5 seconden = 220 500 bytes. Veelgemaakte fout: 88 200 bytes (de 2,5 seconden vergeten, dat is één seconde).

**c.** (T3) Een opname. Een blaffende hond is geen reeks noten met een toonhoogte en een lengte; het notenschrift kan het geluid niet beschrijven. Een opname meet de golf, welk geluid het ook is.

## Exit-ticket

1. (R, doel 1) Het aantal samples (metingen) per seconde, in hertz. Veelgemaakte fouten: het aantal bits per sample en "hoe hard het geluid is".
2. (R, doel 1) Elke meting wordt fijner afgerond: meer niveaus (2 tot de macht n). Niet: meer metingen per seconde, niet: luider. Veelgemaakte fouten: "meer metingen per seconde" en "luider".
3. (R, doel 3) Het geluid klopt niet meer: je krijgt een trager of vals geluid dat er niet was (en hoge tonen ontbreken). Niet alleen "minder mooi". Veelgemaakte fout: "iets minder scherp".
4. (T1, doel 2) 8 000 × 1 × 1 × 3 = **24 000 bytes**. Veelgemaakte fouten: 8 000 (de seconden vergeten), 3 000 (de samples per seconde vergeten) en 192 000 (met bits gerekend).
5. Open vraag, geen label. Noteer per vraag het percentage goed en fout.
