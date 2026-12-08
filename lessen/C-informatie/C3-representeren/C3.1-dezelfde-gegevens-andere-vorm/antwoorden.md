# Antwoorden C3.1: Dezelfde gegevens, andere vorm

## Opdracht 1

| vraag | 1 twee lijsten | 2 dictionary | 3 lijst van dictionaries | 4 tekstbestand |
| --- | --- | --- | --- | --- |
| a. (T1) Welke klas heeft Daan? | nee | nee | ja | ja |
| b. (T1) Welk cijfer heeft Noor? | ja | ja | ja | ja |
| c. (T1) Wie zit in 4A? | nee | nee | ja | ja |

Vorm 1 en vorm 2 laten de klas weg. Een leerling die "ja" schrijft bij vorm 1 vraag b, heeft gelijk: het cijfer staat er, ook al moet je eerst de plek van Noor zoeken. Hoe makkelijk dat zoeken is, is C3.2.

## Opdracht 2

**a.** (T1)

```python
boeken = [
    {"titel": "Zomerwind", "schrijver": "Noor Smit", "jaar": 2011},
    {"titel": "Nachtvuur", "schrijver": "Daan Bos", "jaar": 2019},
    {"titel": "Maanbrug", "schrijver": "Noor Smit", "jaar": 2015},
]
```

**b.** (T1)

```python
jaren = {"Zomerwind": 2011, "Nachtvuur": 2019, "Maanbrug": 2015}
```

**c.** (T2) De schrijver is verloren. Je kunt niet meer beantwoorden: "Wie schreef Maanbrug?" en "Welke boeken schreef Noor Smit?"

Veelgemaakte fouten: de sleutels zonder aanhalingstekens; het jaar als tekst (`"2011"`); de schrijver als sleutel (twee boeken van Noor Smit: dan zou één verdwijnen, dat komt in C3.2).

## Opdracht 3

**a.** (T1) `['Sam', 'Noor', 'Daan', 'Yara']`

**b.** (T1) `{'Sam': '4B', 'Noor': '4A', 'Daan': '4B', 'Yara': '4A'}`

**c.** (T1) `[7.5, 6.0, 5.0, 8.5]`

**d.** (T2) Nee. In de lijst staan alleen de cijfers. De namen zijn bij het omzetten weggelaten, dus je weet niet bij wie 6.0 hoort. Wie zegt "het tweede cijfer is 6.0, dus Noor" kijkt naar de originele lijst, niet naar de omgezette.

## Opdracht 4

**a.** (T1)

```python
uitlening = {"wie": "Daan", "boek": 207, "uitgeleend": "maandag", "inleveren": "vrijdag"}
```

**b.** (T1)

```python
uitleningen = [
    {"wie": "Daan", "boek": 207, "uitgeleend": "maandag", "inleveren": "vrijdag"},
    {"wie": "Sam", "boek": 15, "uitgeleend": "dinsdag", "inleveren": "donderdag"},
]
```

**c.** (T2) Verloren: het boek en wanneer het is uitgeleend. Niet meer te beantwoorden: "Welk boek heeft Daan?" en "Wie leende als eerste?" Wel te beantwoorden: "Wie moet vrijdag inleveren?"

## Opdracht 5

**a.** (T2) `deel` is `['Noor', '4A', '6.0']` (een lijst met drie teksten). `leerlingen[1]` is `{'naam': 'Noor', 'klas': '4A', 'cijfer': 6.0}`.

**b.** (T2) Het cijfer blijft tekst: `'6.0'`. Optellen of vergelijken met een getal gaat dan mis. `'6.0' + 1` geeft een `TypeError`. `'6.0' > 5` geeft ook een `TypeError`. Het gemiddelde uitrekenen kan dus niet.

**c.** (I) Van vorm 4 naar vorm 3: er gaat niets verloren, alle drie de gegevens staan erin. Andersom ook niet, als je alle drie de gegevens met `write` en `;` terugschrijft. Wat wel anders is: in vorm 3 zijn het cijfer een getal en de klas een tekst; in vorm 4 is alles tekst.

**d.** (I) Een tekstbestand bewaart letters. Een getal, een tekst of een datum zijn er allemaal "een rijtje tekens"; het programma moet bij het lezen zelf bepalen wat het is (`float()`, `int()`).

## Opdracht 6

(T2) Eigen antwoord. Controleer dat alle vier de vormen kloppen, dat twee lijsten dezelfde volgorde houden, en dat de tabel klopt: twee lijsten en een dictionary bewaren minder gegevens dan er zijn, een lijst van dictionaries en een tekstbestand alles.

## Exit-ticket

1. (R) Doel 2. De klas. Of: elk gegeven behalve de naam en het cijfer. Veelgemaakte fout: "de namen" of "de cijfers" noemen.
2. (T1) Doel 1. `{"naam": "Sam", "klas": "4B", "cijfer": 7.5}` en `{"Sam": 7.5}`. Let op: aanhalingstekens bij de sleutels en bij de teksten, niet bij het cijfer; punt in plaats van komma.
3. (I) Doel 2 en 3. De klassen zijn bij het omzetten weggelaten: in de nieuwe vorm staan alleen naam en cijfer. Een lus kan niets terughalen wat niet is bewaard.

Veelgemaakte fouten: "je kunt het niet omdraaien" zonder reden; "een dictionary kan geen klassen bewaren" (dat kan wel, in een lijst van dictionaries).
