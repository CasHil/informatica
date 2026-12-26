# Antwoorden C3.1: Dezelfde gegevens op verschillende manieren opschrijven

## Opdracht 1

**a.** (T1)

| vraag | vorm 1 | vorm 2 | vorm 3 | vorm 4 |
| --- | --- | --- | --- | --- |
| Welke klas heeft Daan? | nee | nee | ja | ja |
| Welk cijfer heeft Noor? | ja | ja | ja | ja |
| Wie zit in 4A? | nee | nee | ja | ja |

Bij vorm 1 moet je voor het cijfer van Noor eerst haar index in `namen` zoeken. Het cijfer staat er wel. Hoe makkelijk dat zoeken is, komt in C3.2.

**b.** (T1) Vorm 1 en vorm 2.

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

**c.** (T2) De schrijver is verloren. Je kunt bijvoorbeeld niet meer beantwoorden: "Wie schreef Maanbrug?" of "Welke boeken schreef Noor Smit?"

Veelgemaakte fouten: sleutels zonder aanhalingstekens; het jaar als tekst (`"2011"`); de schrijver als sleutel. Dan verdwijnt een van de twee boeken van Noor Smit (dat komt in C3.2).

## Opdracht 3

**a.** (T1) `['Sam', 'Noor', 'Daan', 'Yara']`

**b.** (T1) `{'Sam': '4B', 'Noor': '4A', 'Daan': '4B', 'Yara': '4A'}`

**c.** (T1) `[7.5, 6.0, 5.0, 8.5]`

**d.** (T2) Nee. In de lijst staan alleen de cijfers, dus je weet niet bij wie 6.0 hoort. Wie zegt "het tweede cijfer is van Noor", kijkt naar de oude lijst, niet naar de nieuwe.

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

**c.** (T2) Het boek en de dag van uitlenen.

**d.** (T2) Bijvoorbeeld "Welk boek heeft Daan?" of "Wie leende als eerste?" Wel te beantwoorden is: "Wie moet vrijdag inleveren?"

## Opdracht 5

**a.** (T2) `['Noor', '4A', '6.0']`: een lijst met drie teksten.

**b.** (T2) `{'naam': 'Noor', 'klas': '4A', 'cijfer': 6.0}`

**c.** (T2) Het cijfer blijft de tekst `'6.0'`, dus rekenen gaat mis. `'6.0' + 1` en `'6.0' > 5` geven allebei een `TypeError`. Een gemiddelde uitrekenen kan dus niet.

**d.** (I) Nee, in beide richtingen niet: alle drie de gegevens staan erin. Wel anders: in vorm 4 is alles tekst, in vorm 3 is het cijfer een getal. Daarom moet het programma bij het inlezen zelf zeggen wat een getal is (`float()`).

## Opdracht 6

(T2) Eigen antwoord. Controleer dat de vier vormen kloppen, dat de twee lijsten dezelfde volgorde hebben en dat de tabel klopt: twee lijsten en een dictionary bewaren één gegeven niet, een lijst van dictionaries en een tekstbestand bewaren alles.

**c.** (I) Ja, met een derde lijst, zoals `klassen`, in dezelfde volgorde. Haal je uit maar één lijst iets weg, dan schuift de rest op. Namen, klassen en cijfers horen dan bij de verkeerde leerling, en je krijgt geen foutmelding. In een kaart blijft alles bij elkaar.

## Exit-ticket

1. (R) Doel 2. De klas, of elk ander gegeven dan naam en cijfer. Veelgemaakte fout: "de namen" of "de cijfers".
2. (T1) Doel 1. `{"naam": "Sam", "klas": "4B", "cijfer": 7.5}` en `{"Sam": 7.5}`. Let op de aanhalingstekens bij sleutels en teksten, niet bij het cijfer, en een punt in plaats van een komma.
3. (I) Doel 2 en 3. De klassen zijn bij het omzetten weggelaten. Een lus kan niets terughalen wat niet bewaard is. Veelgemaakte fout: "je kunt het niet omdraaien", zonder reden.
