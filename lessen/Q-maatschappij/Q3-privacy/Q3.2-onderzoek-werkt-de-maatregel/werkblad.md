# Werkblad Q3.2: Onderzoek: werkt deze maatregel?

Naam: ............................................  Klas: ..............

Alle apps, scholen en personen op dit werkblad zijn verzonnen.

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Zo zet je een onderzoek op

Drie vragen:

1. **Doel:** wat moet de maatregel tegenhouden?
2. **Meting:** welk getal laat zien of dat lukt? Het getal gaat over het doel.
3. **Vergelijking:** waarmee vergelijk je? Een groep zonder de maatregel, of dezelfde groep ervoor.

En drie delen in een conclusie: **uitkomst** (het getal), **bewijst wel** (wat dat laat zien, met kleine woorden), **bewijst niet** (de grens: toeval, te weinig gegevens, een andere oorzaak, het meet iets naast het doel).

## Opdracht 1: onze kaartjes (tijdens de les)

Voorspelling: welke letter deelt vaker? A / B / gelijk

| | Aantal kaartjes | Aantal D | Percentage D |
| --- | --- | --- | --- |
| A (standaard AAN) | | | |
| B (standaard UIT) | | | |

Verschil: ........ procentpunten.

Na de schudtest: in ........ van de ........ keer was het verschil even groot of groter.

Wat zeg ik hierover? ........................................................

## Opdracht 2: een onderzoek opzetten

Kies één maatregel en vul de tabel in.

- a. Schoolcomputers loggen na 5 minuten niets doen automatisch uit.
- b. Een school hangt een camera bij de fietsenstalling.
- c. De school geeft een les over phishing (nepmails).

| Doel | Meting | Vergelijking | Wat kan er anders zijn geweest? |
| --- | --- | --- | --- |
| | | | |

## Opdracht 3: wordt het veiliger met een tweede stap? (samen)

Een school zet de tweede stap bij het inloggen standaard aan voor alle leerlingen.

**a. Doel:** ........................................................

**b. Meting:** ........................................................

**c. Vergelijking:** ........................................................

**d.** Wat kan er in de periode ervoor of erna anders zijn geweest? ........................................................

## Opdracht 4: een conclusie in drie delen

Het Berkenlaan College zet in januari de tweede stap standaard aan. In het kwartaal ervoor werden 30 accounts per 1000 leerlingen gehackt. In het kwartaal erna 12 per 1000. In het kwartaal ervoor zat de toetsweek, waarin leerlingen vaak wachtwoorden delen.

Schrijf de conclusie:

**Uitkomst:** ........................................................

**Bewijst wel:** ........................................................

**Bewijst niet:** ........................................................

## Opdracht 5 (vwo): toeval en meten wat je bedoelt

**a.** Twee onderzoeken met kaartje A en kaartje B. Bij elk is 5000 keer geschud:

| Uitkomst | Kaartjes per groep | Verschil | In hoeveel van de 5000 keer was het verschil even groot of groter? |
| --- | --- | --- | --- |
| 9 van 12 tegen 6 van 12 | 12 | 25 procentpunten | ongeveer 2000 |
| 90 van 120 tegen 60 van 120 | 120 | 25 procentpunten | 0 of 1 |

Het verschil is hetzelfde. Waarom is het bewijs niet hetzelfde? ........................................................

**b. (thuis)** Nederland kreeg in 2016 een meldplicht voor datalekken. Daarna steeg het aantal gemelde datalekken sterk. Een politicus zegt: "Door de wet is Nederland onveiliger geworden." Wat meet het aantal meldingen? Wat meet het niet? Wat is er mis met de conclusie van de politicus? ........................................................

De cijfers per jaar staan op autoriteitpersoonsgegevens.nl; zoek ze op als je ze wilt gebruiken (bron: Autoriteit Persoonsgegevens, Rapportages datalekken).

## Opdracht 6 (huiswerk, ongeveer 15 minuten, met Python)

Dit is de ledenlijst van zwemclub De Brasem uit Q3.1, nu in Python:

```python
leden = [
    {"jaar": 2012, "postcode": "7412", "geslacht": "v", "bijzonderheid": "geen"},
    {"jaar": 2010, "postcode": "7421", "geslacht": "v", "bijzonderheid": "diabetes"},
    {"jaar": 2011, "postcode": "7412", "geslacht": "v", "bijzonderheid": "astma"},
    {"jaar": 2013, "postcode": "7411", "geslacht": "v", "bijzonderheid": "geen"},
    {"jaar": 2010, "postcode": "7411", "geslacht": "m", "bijzonderheid": "geen"},
    {"jaar": 2012, "postcode": "7411", "geslacht": "m", "bijzonderheid": "geen"},
    {"jaar": 2011, "postcode": "7421", "geslacht": "v", "bijzonderheid": "diabetes"},
    {"jaar": 2012, "postcode": "7412", "geslacht": "m", "bijzonderheid": "astma"},
    {"jaar": 2010, "postcode": "7422", "geslacht": "v", "bijzonderheid": "diabetes"},
    {"jaar": 2011, "postcode": "7412", "geslacht": "m", "bijzonderheid": "geen"},
    {"jaar": 2010, "postcode": "7412", "geslacht": "m", "bijzonderheid": "geen"},
    {"jaar": 2011, "postcode": "7411", "geslacht": "v", "bijzonderheid": "geen"},
]

def kleinste_groep(leden, velden):
    groepen = {}
    for lid in leden:
        sleutel = ""
        for veld in velden:
            sleutel = sleutel + str(lid[veld]) + " "
        groepen[sleutel] = groepen.get(sleutel, 0) + 1
    return min(groepen.values())
```

**a. (traceren)** Voorspel zonder te runnen, en schrijf op wat de functie teruggeeft:

| Aanroep | Mijn voorspelling | Uitkomst |
| --- | --- | --- |
| `kleinste_groep(leden, ["geslacht"])` | | |
| `kleinste_groep(leden, ["bijzonderheid"])` | | |
| `kleinste_groep(leden, ["jaar"])` | | |
| `kleinste_groep(leden, ["geslacht", "bijzonderheid"])` | | |

**b. (uitleggen)** Draai het programma en vul de uitkomst in. Klopte je voorspelling? Welke ene kolom geeft de grootste k? ........

**c. (schrijven, vwo)** Schrijf een functie `aantal_alleen(leden, velden)` die teruggeeft hoeveel groepen uit precies één lid bestaan. Test met `["jaar", "geslacht"]` en `["jaar", "postcode"]`. Wat valt op? ........................................................

## Bijlage: de kaartjes (voor de docent: knippen, half A en half B)

**Kaartje A**

De app Ritmo is net geïnstalleerd. Bovenaan staat: *Mijn locatie delen met vrienden: AAN*. Je kunt dit laten staan of uitzetten. Wat doe je? Schrijf **D** als je het laat staan (je deelt). Schrijf **N** als je het uitzet.

Mijn antwoord: ........

**Kaartje B**

De app Ritmo is net geïnstalleerd. Bovenaan staat: *Mijn locatie delen met vrienden: UIT*. Je kunt dit laten staan of aanzetten. Wat doe je? Schrijf **D** als je het aanzet (je deelt). Schrijf **N** als je het uit laat staan.

Mijn antwoord: ........
