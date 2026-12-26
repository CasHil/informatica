# Werkblad H2.1: Databases zonder tabellen: documenten en grafen

Naam: ............................................  Klas: ..............

**Dit leer je.** Je bewaart gegevens op twee nieuwe manieren, naast de tabel.

Opdracht 1 tot en met 4 en 6 doe je op papier. Voor opdracht 5 heb je een computer nodig.

## Opdracht 1: schrijf een boek als document

*Tijd voor thee*: roman van Mira Vos, 288 pagina's, uitgekomen in 2020. Yara gaf het een 5.

**a.** Schrijf samen met je docent de eerste twee vakjes op.

```python
boek = {
    "titel": ............................,
    "soort": ............................,
```

**b.** Schrijf zelf de rest. Gebruik een lijst voor de auteurs en een lijst met een dictionary voor de reviews.

```python
    "auteurs": ............................,
    "paginas": ............................,
    "jaar": ............................,
    "reviews": ............................,
}
```

## Opdracht 2: lees een document (havo)

```python
film = {
    "titel": "De laatste trein",
    "regisseur": "Mila Vos",
    "duur": 96,
    "acteurs": ["Sam Aarts", "Noor Bos", "Daan Kok"],
    "beoordelingen": [
        {"kijker": "Yara", "punten": 4},
        {"kijker": "Milan", "punten": 5},
        {"kijker": "Lotte", "punten": 3},
    ],
}
```

Wat geven deze uitdrukkingen? Geeft Python een foutmelding, schrijf dan de melding op.

| | uitdrukking | uitkomst |
| --- | --- | --- |
| **a** | `film["duur"]` | |
| **b** | `film["acteurs"][2]` | |
| **c** | `film["beoordelingen"][1]["kijker"]` | |
| **d** | `len(film["acteurs"])` | |
| **e** | `film["beoordelingen"][0]["punten"] + film["beoordelingen"][2]["punten"]` | |
| **f** | `"jaar" in film` | |
| **g** | `film["jaar"]` | |

**h.** Deze regel geeft een foutmelding. Pas hem aan, zodat hij `jaar` alleen print als het vakje er is.

```python
print(film["jaar"])
```

.........................................................................................................

.........................................................................................................

## Opdracht 3: volg de lijnen van een graaf

Vijf lezers. Deze paren zijn bevriend, in beide richtingen: Yara en Noor, Yara en Milan, Noor en Sam, Milan en Lotte. Dit las iedereen:

| lezer | las |
| --- | --- |
| Yara | Code en koffie |
| Noor | Code en koffie, Sterrenkijken |
| Milan | Sterrenkijken, Tijd voor thee |
| Sam | Het stille meer |
| Lotte | Het stille meer, Tijd voor thee |

**a.** Iemand begon de vriendschappen op te schrijven als dictionary van lijsten, maar is niet klaar. Elke lezer krijgt een sleutel, en elke vriendschap staat bij allebei de lezers. Maak de dictionary af.

```python
vrienden = {
    "Yara": ["Noor", "Milan"],
    "Noor": ["Sam"],
    "Milan": ["Lotte"],
}
```

Niet elke lijn werkt twee kanten op. Volgt Kim op een app Bo, maar Bo niet Kim? Dan staat Bo bij Kim, en Kim niet bij Bo: `{"Kim": ["Bo"], "Bo": []}`.

**b.** Vul de tabel in. Een stap is één vriendenlijn. Schrijf bij pad de namen onder elkaar met pijlen, bijvoorbeeld Noor → Yara → Milan.

| van | naar | aantal stappen | pad |
| --- | --- | --- | --- |
| Yara | Lotte | | |
| Yara | Sam | | |

**c.** Een tip is een boek dat een vriend van Yara las en Yara zelf niet. Welke boeken kun je Yara tippen? Schrijf achter elke tip via welke vriend.

.........................................................................................................

**d.** Wie is een vriend van een vriend van Sam, maar geen vriend van Sam zelf?

.........................................................................................................

## Opdracht 4: welke vorm past? (vwo)

Kies bij a, b en c de vorm die het best past: **tabel**, **document** of **graaf**. Schrijf in één zin waarom.

**a.** Een museum bewaart schilderijen (met schilder en jaar), fossielen (met vindplaats en tijdperk) en beelden (met materiaal en hoogte). Elke pagina op de website toont alles van één voorwerp.

**b.** De bieb wil weten hoeveel boeken er per maand zijn uitgeleend.

**c.** Een leesclub wil weten wie via vrienden van vrienden bij elkaar in de buurt zit.

**d.** Een klasgenoot zegt: "Een document is gewoon een tabel met één rij." Leg met het boek uit opdracht 1 uit waarom dat niet klopt.

## Opdracht 5: de leesclub in Python

Je docent deelt `leesclub.py` en `boeken.json` uit. Zet ze in dezelfde map en start `leesclub.py`.

**a.** Wat staat er na het starten op het scherm?

**b.** Zet je document van opdracht 1 (alleen van `{` tot en met `}`) in `boeken.json`, achter *Sterrenkijken*. Zet een komma tussen de twee boeken. Na de laatste waarde in een document mag geen komma staan. Start opnieuw. Hoeveel pagina's zijn het nu samen?

**c.** Zet onder de `print`-regels een regel die de tips voor Lotte print. Gebruik de functie `tips`. Wat komt er op het scherm?

**d.** Schrijf een functie `boeken_van(auteur, boeken)` die een lijst met de titels van die auteur teruggeeft. Wat geeft `boeken_van("Eva Lind", boeken)`?

**e.** (vwo) Schrijf een functie `gemiddelde(boek)` die het gemiddelde van de punten in de reviews teruggeeft. Welk boek heeft het hoogste gemiddelde?

## Opdracht 6: maak je eigen document (extra)

**a.** Kies een serie, spel of band die je kent. Schrijf één item als document, met minstens één lijst en één lijst met dictionaries. Schrijf er vijf uitdrukkingen bij zoals in opdracht 2, en laat een klasgenoot de uitkomsten voorspellen.

**b.** Bedenk een vraag over je onderwerp die je met losse documenten lastig beantwoordt. Schrijf op welke vorm dan beter past en waarom.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Een lijst staat tussen blokhaken. Welke vakjes zijn een lijst?
- **Opdracht 1, hint 2.** De eerste regel van b is `"auteurs": ["Mira Vos"],`.
- **Opdracht 2, hint 1.** Waar begint Python te tellen in een lijst?
- **Opdracht 2, hint 2.** Bij c: pak eerst `film["beoordelingen"][1]`. Zoek daarin het vakje `kijker`.
- **Opdracht 2, hint 3.** Bij h: kijk naar de vraag bij f. Daarmee vraag je of een vakje bestaat.
- **Opdracht 3, hint 1.** Bij a: loop de vier vriendschappen langs. Staat elke vriendschap bij allebei de lezers?
- **Opdracht 3, hint 2.** Bij c: schrijf eerst op wie de vrienden van Yara zijn. Kijk dan wat zij lazen.
- **Opdracht 4, hint 1.** Vraag je af: lijken de dingen op elkaar, of gaat het om wie met wie verbonden is?
- **Opdracht 5, hint 1.** Krijg je `JSONDecodeError`? Kijk naar de komma's rond je nieuwe boek.
- **Opdracht 5, hint 2.** Bij d: loop met `for` door `boeken`. In welk vakje van een boek staan de namen van de auteurs?
- **Opdracht 5, hint 3.** Begin met `def boeken_van(auteur, boeken):` en `titels = []`. Eindig met `return titels`.
- **Opdracht 6, hint 1.** Bij b: denk aan een vraag die iets over al je items tegelijk wil weten.
