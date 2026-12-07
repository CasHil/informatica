# Werkblad H2.1: Niet alles is een tabel

Naam: ............................................  Klas: ..............

Alle namen, titels en gegevens zijn verzonnen. Opdracht 1 tot en met 4 doe je op papier. Opdracht 5 en 6 hebben een computer nodig.

## Opdracht 1: een boek als document (samen en alleen)

**a.** Schrijf mee met de docent de eerste twee vakjes van dit boek op:

*Tijd voor thee*: roman van Mira Vos, 288 pagina's, uitgekomen in 2020. Yara gaf het een 5.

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

## Opdracht 2: een document lezen (havo, a tot en met g ongeveer 3 minuten, h huiswerk; vwo mag het overslaan)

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

Wat geven deze uitdrukkingen? Schrijf de uitkomst op. Als Python een foutmelding geeft, schrijf dan de melding.

| | uitdrukking | uitkomst |
| --- | --- | --- |
| **a** | `film["duur"]` | |
| **b** | `film["acteurs"][2]` | |
| **c** | `film["beoordelingen"][1]["kijker"]` | |
| **d** | `len(film["acteurs"])` | |
| **e** | `film["beoordelingen"][0]["punten"] + film["beoordelingen"][2]["punten"]` | |
| **f** | `"jaar" in film` | |
| **g** | `film["jaar"]` | |

**h.** Dit document heeft geen vakje `jaar`. Schrijf twee regels Python die `jaar` printen als het vakje er is, en niets doen als het er niet is.

## Opdracht 3: een graaf (havo en vwo, a tot en met c ongeveer 5 minuten, d huiswerk)

Vijf lezers. Deze paren zijn bevriend (in beide richtingen): Yara en Noor, Yara en Milan, Noor en Sam, Milan en Lotte.

Dit las iedereen:

| lezer | las |
| --- | --- |
| Yara | Code en koffie |
| Noor | Code en koffie, Sterrenkijken |
| Milan | Sterrenkijken, Tijd voor thee |
| Sam | Het stille meer |
| Lotte | Het stille meer, Tijd voor thee |

**a.** Schrijf de vriendschappen op als dictionary van lijsten. Elke lezer krijgt een sleutel, en elke vriendschap staat bij allebei de lezers.

```python
vrienden = {
```

**b.** Hoeveel stappen langs vriendenlijnen is het van Yara naar Lotte? En van Yara naar Sam? Schrijf het pad erbij.

**c.** Welke boeken kun je Yara tippen? Een tip is een boek dat een vriend van Yara las en Yara zelf niet. Schrijf de tips op en zet erachter via wie.

**d.** Noem één vriend van een vriend van Sam die Sam zelf niet kent.

## Opdracht 4: welke vorm past? (vwo, a en b ongeveer 3 minuten, c en d huiswerk)

Kies bij elke situatie de vorm die het eerst past: **tabel**, **document** of **graaf**. Schrijf in één zin waarom.

**a.** Een museum bewaart schilderijen (met schilder en jaar), fossielen (met vindplaats en tijdperk) en beelden (met materiaal en hoogte). Elke pagina op de website toont alles van één voorwerp.

**b.** De bieb wil weten hoeveel boeken er per maand zijn uitgeleend.

**c.** Een leesclub wil weten wie via vrienden van vrienden bij elkaar in de buurt zit.

**d.** Een klasgenoot zegt: "Een document is gewoon een tabel met één rij." Leg met de boeken uit de les uit waarom dat niet klopt.

## Opdracht 5: de leesclub in Python (huiswerk, ongeveer 15 minuten)

Zet `leesclub.py` en `boeken.json` in dezelfde map en start `leesclub.py`.

**a.** Wat staat er na het starten op het scherm? Schrijf het op.

**b.** Voeg *Tijd voor thee* (opdracht 1) toe aan `boeken.json`, achter *Sterrenkijken* (let op de komma). Start opnieuw. Wat is het totaal aantal pagina's nu?

**c.** Voeg onder de bestaande `print`-regels een regel toe die de tips voor Lotte print. Wat komt er?

**d.** Schrijf een functie `boeken_van(auteur, boeken)` die een lijst met de titels van die auteur teruggeeft. Test hem met `"Eva Lind"`.

**e.** (vwo) Schrijf een functie `gemiddelde(boek)` die het gemiddelde van de punten van de reviews teruggeeft. Welk boek heeft het hoogste gemiddelde?

## Opdracht 6: voor wie klaar is

Kies een serie, spel of band die je kent. Schrijf één item als document met minstens één lijst en één lijst met dictionaries. Schrijf vijf vragen over je document (zoals bij opdracht 2) en laat een klasgenoot de uitkomsten voorspellen.
