# Antwoorden C4.5: Hoe een computer geluid opslaat

Alle getallen zijn met Python nagerekend. Rekenregel: bytes = samples per seconde × bytes per sample × kanalen × seconden. 1 byte = 8 bits, 1 MB = 1 000 000 bytes, 1 GB = 1 000 000 000 bytes.

## Opdracht 1

De golf achter de lijsten is een toon met twee golven in 16 tijdstappen en een top van 4. De metingen zijn afgerond op hele getallen.

**a.** (T1) **C** laat de golf het best zien: twee gladde golven. **A** het slechtst: een zigzag tussen 2 en -2, zonder de toppen van 4.

**b.** (I) Wat de golf tussen twee metingen doet. De lijn ertussen is rechtgetrokken, dus geraden. Bij A kan er tussen twee punten van alles gebeurd zijn, bij C bijna niets.

**c.** (I) **Minstens 4 metingen per golf.** Bij B (4 per golf) herken je de golf nog, met hoeken. Bij A (2 per golf) niet. Neem 3 tot 8 aan als de leerling het kan uitleggen. Op slide 13 komt de regel "meer dan 2 per golf": dat is het minimum voor de toonhoogte, voor een mooie vorm heb je er meer nodig.

## Opdracht 2

**a.** (T1) 8 000 × 1 × 1 × 60 = **480 000 bytes**.

**b.** (T1) 44 100 × 2 × 1 × 10 = **882 000 bytes**.

**c.** (T1) 22 050 × 1 × 2 × 5 = **220 500 bytes**. Veelgemaakte fouten: 110 250 (het tweede kanaal vergeten), 44 100 (de seconden vergeten) en 441 000 (2 bytes in plaats van 1).

**d.** (T1) (havo) 44 100 × 60 = **2 646 000 samples**.

**e.** (T2) (vwo) Tussen twee samples zit 1/8000 seconde = 0,000125 seconde, dat is **0,125 milliseconde**.

## Opdracht 3

**a.** (T1)

| bits per sample | 1 | 2 | 8 | 16 |
| --- | --- | --- | --- | --- |
| aantal niveaus | 2 | 4 | 256 | 65 536 |

**b.** (T2) (vwo) **10 bits.** 2 ** 9 = 512 is te weinig, 2 ** 10 = 1024 is genoeg.

**c.** (T2) (vwo) **2 bytes** (16 bits). Een sample bestaat uit hele bytes, dus je rondt 10 bits op.

**d.** (T2) (havo) **Daan.** Met 4 bits zijn er maar 16 niveaus: elke meting wordt grof afgerond en de golf wordt een trap. Dat hoor je als ruis. Met 16 bits zijn er 65 536 niveaus en volgt de trap de golf bijna precies.

Veelgemaakte fout: "Daan klinkt harder". De bitdiepte bepaalt niet het volume.

## Opdracht 4

**a.** (T1) (havo) 8 000 × 1 × 1 × 120 = **960 000 bytes**.

**b.** (T1) 3 minuten is 180 seconden. 44 100 × 2 × 2 × 180 = **31 752 000 bytes**, ongeveer **31,8 MB**.

**c.** (T2) (vwo) 24 bits is 3 bytes, 1 uur is 3 600 seconden. 48 000 × 3 × 2 × 3 600 = **1 036 800 000 bytes**, ongeveer **1,04 GB**.

**d.** (T2) (vwo) Per seconde: 44 100 × 2 × 2 = 176 400 bytes. 1 000 000 000 gedeeld door 176 400 is 5 668,9 seconden, dat is 94,5 minuten. Er passen **94 hele minuten** in.

**e.** (T2) **2 keer kleiner**: één kanaal in plaats van twee.

## Opdracht 5

**a.** (T1) (havo) Meer dan 2 × 500 = 1 000, dus **meer dan 1 000 keer per seconde**.

**b.** (I) Voor alle tonen die mensen horen, moet je meer dan 2 × 20 000 = 40 000 keer per seconde meten. 44 100 is meer dan 40 000, dus genoeg. 30 000 is minder: een toon van 20 000 Hz krijgt dan minder dan 2 samples per golf en klopt niet meer.

**c.** (T2) (vwo) 1 000 − 900 = **100 Hz**.

**d.** (I) (vwo) Je verliest niet alleen detail: je krijgt een toon die er niet was en die je niet van echt kunt onderscheiden. Achteraf kun je dat niet repareren, want de opname bevat alleen de metingen. (De regel 1000 − 900 geldt voor een toon tussen de helft van de samplefrequentie en de samplefrequentie zelf.)

**e.** (T2) **4 000 Hz**, de helft van 8 000.

**f.** (T2) Hogere tonen, zoals de s en de f, ontbreken of klinken verkeerd. Daarom klinkt een stem aan de telefoon dof.

## Opdracht 6

**a.** (T1) 17 regels: `0 2`, `1 4`, `2 3`, `3 1`, `4 -2`, `5 -4`, `6 -3`, `7 -1`, `8 2`, `9 4`, `10 3`, `11 1`, `12 -2`, `13 -4`, `14 -3`, `15 -1`, `16 2`. Dat is lijst C.

**b.** (T1) Met `range(0, 17, 2)` krijg je **lijst B** (2, 3, -2, -3, 2, 3, -2, -3, 2). Met `range(0, 17, 4)` krijg je **lijst A** (2, -2, 2, -2, 2). Hoe groter de stap, hoe minder vaak je meet.

**c.** (T2)

```python
def geluidgrootte(frequentie, bytes_per_sample, kanalen, seconden):
    return frequentie * bytes_per_sample * kanalen * seconden

print(geluidgrootte(44100, 2, 2, 60))
```

Uitvoer: `10584000`.

**d.** (T2) (vwo)

```python
def afronden(hoogte, bits):
    stap = 8 / (2 ** bits - 1)
    nummer = round((hoogte + 4) / stap)
    return -4 + nummer * stap

print(afronden(2.26, 2))
print(afronden(2.26, 1))
```

Uitvoer: `1.333333333333333` en `4.0`. Met 2 bits liggen de niveaus op -4, -1,33, 1,33 en 4; 2,26 ligt het dichtst bij 1,33. Met 1 bit zijn er alleen -4 en 4.

## Opdracht 7 (extra)

**a.** (R) Wel: hoe hoog de noot klinkt en hoe lang hij duurt. Niet: hoe hij klinkt (welk instrument, hoe hard, door wie gespeeld).

**b.** (T1) 44 100 × 2 × 1 × 2,5 = **220 500 bytes**. Veelgemaakte fout: 88 200 (de 2,5 seconden vergeten).

**c.** (I) Ja. Twee metingen per golf liggen een halve golf uit elkaar. Valt de eerste meting op 0, dan vallen alle metingen op 0. De opname is dan stil. Daarom moet je meer dan twee keer per golf meten, en niet precies twee keer.

## Exit-ticket

1. (R, doel 1) Het aantal samples (metingen) per seconde, in hertz. Veelgemaakte fouten: het aantal bits per sample en "hoe hard het geluid is".
2. (R, doel 1) Elke meting wordt fijner afgerond: meer niveaus (2 tot de macht n). Veelgemaakte fouten: "meer metingen per seconde" en "luider".
3. (R, doel 3) Het geluid klopt niet meer: je krijgt een toon die er niet was, en hoge tonen ontbreken. Veelgemaakte fout: "iets minder scherp".
4. (T1, doel 2) 8 000 × 1 × 1 × 3 = **24 000 bytes**. Veelgemaakte fouten: 8 000 (de seconden vergeten), 3 000 (de samples per seconde vergeten) en 192 000 (met bits gerekend).
5. Open vraag, geen label. Noteer per vraag het percentage goed en fout.
