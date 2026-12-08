# Werkblad B2.4: Grafen

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

De vriendengroep uit de les, als dictionary van lijsten. Bij elke knoop staan de buren in een vaste volgorde. In die volgorde pak je ze ook bij breedte eerst.

```python
vrienden = {
    "Sam": ["Noor", "Daan"],
    "Noor": ["Sam", "Yara", "Mees"],
    "Daan": ["Sam", "Mees"],
    "Yara": ["Noor", "Lieke"],
    "Mees": ["Noor", "Daan", "Lieke"],
    "Lieke": ["Yara", "Mees", "Tim"],
    "Tim": ["Lieke"],
}
```

## Opdracht 1: samen breedte eerst

Regels: pak de eerste uit de wachtrij. Bekijk zijn buren, in de volgorde van de lijst. Een buur die nog niet bij bezocht staat, komt achteraan in de wachtrij en bij bezocht.

**a.** (traceren) Begin bij **Tim**. De eerste regel is ingevuld.

| uit de wachtrij | nieuwe buren | wachtrij daarna |
| --- | --- | --- |
| Tim | Lieke | Lieke |
| | | |
| | | |
| | | |
| | | |
| | | |
| | | |

Volgorde waarin de knopen uit de wachtrij kwamen: ..........................................

**b.** (traceren) Begin nu alleen bij **Yara**. Maak dezelfde tabel op de achterkant.

Volgorde: ..........................................

## Opdracht 2: opschrijven

![Graaf A: Eva, Bo, Fenna, Ravi en Jip](figuren/graaf-a.svg)

**a.** (schrijven) Schrijf graaf A als dictionary van lijsten. De volgorde van de buren in een lijst mag je zelf kiezen.

```python
vriendengroep = {
    "Eva": [
```

**b.** Schrijf graaf A als matrix. Een 1 als er een kant is, anders een 0. Gebruik de volgorde Eva, Bo, Fenna, Ravi, Jip.

| | Eva | Bo | Fenna | Ravi | Jip |
| --- | --- | --- | --- | --- | --- |
| **Eva** | | | | | |
| **Bo** | | | | | |
| **Fenna** | | | | | |
| **Ravi** | | | | | |
| **Jip** | | | | | |

Hoeveel enen staan er in totaal? ........ Hoeveel kanten heeft de graaf? ........

## Opdracht 3: kiezen met tellen

**a.** Een school heeft 600 leerlingen. Elke leerling is bevriend met ongeveer 10 anderen. Hoeveel vakjes heeft de matrix? Hoeveel plekken hebben alle lijsten samen?

**b.** (huiswerk) Een klas van 20 leerlingen waarin bijna iedereen elkaar kent. Welke opslag past? Reken met getallen en leg in twee zinnen uit waarom.

**c.** (vwo) Een graaf heeft n knopen en elke knoop heeft gemiddeld d buren. Hoeveel vakjes heeft de matrix? Hoeveel plekken hebben de lijsten samen? Bij welke d zijn ze ongeveer even groot?

## Opdracht 4: breedte eerst op een nieuwe graaf

![Graaf B: acht mensen](figuren/graaf-b.svg)

```python
groep = {
    "Lars": ["Mila", "Jesse"],
    "Mila": ["Lars", "Fenna"],
    "Jesse": ["Lars", "Fenna"],
    "Fenna": ["Mila", "Jesse", "Kai"],
    "Kai": ["Fenna", "Lot", "Sem"],
    "Lot": ["Kai", "Roos"],
    "Sem": ["Kai", "Roos"],
    "Roos": ["Lot", "Sem"],
}
```

**a.** (traceren) Begin bij **Lars**. Schrijf de volgorde op waarin de knopen uit de wachtrij komen. Maak zelf een tabel zoals bij opdracht 1.

**b.** (traceren) Schrijf bij elke naam de ronde (Lars is ronde 0). Wie ligt het verst van Lars? Hoeveel kanten zitten er tussen hen?

**c.** (traceren, vwo, extra) Begin nu bij **Roos**. Welke volgorde krijg je? Wat valt je op?

## Opdracht 5: breedte eerst in Python (huiswerk)

```python
def breedte_eerst(graaf, start):
    bezocht = [start]
    wachtrij = [start]
    while len(wachtrij) > 0:
        knoop = wachtrij.pop(0)
        for buur in graaf[knoop]:
            if buur not in bezocht:
                bezocht.append(buur)
                wachtrij.append(buur)
    return bezocht
```

`in` ken je van dictionaries (D1.16: zit deze sleutel erin?). Het werkt ook bij een lijst: zit dit element erin? `not in` is het tegenovergestelde: waar als het element niet in de lijst zit.

**a.** (traceren) Voorspel wat `print(breedte_eerst(vrienden, "Tim"))` laat zien. Typ de code met de dictionary `vrienden` van de eerste bladzijde over en controleer.

**b.** (uitleggen) Wat zou er gebeuren als je de regel `if buur not in bezocht:` weglaat (de twee regels eronder blijven staan, maar springen niet meer in)? Voorspel eerst. Test het daarna op `{"A": ["B"], "B": ["A"]}` met start `"A"` en stop het programma met de stopknop.

**c.** (schrijven, vwo) Pas de functie aan. Hij geeft nu een dictionary terug met per knoop de ronde (het aantal kanten vanaf de start), bijvoorbeeld `{"Tim": 0, "Lieke": 1, ...}`. Tip: begin met `afstand = {start: 0}`, en gebruik `buur not in afstand`.

## Opdracht 6: kanten met een gewicht (vwo, huiswerk)

![Graaf C: vier knopen met afstanden](figuren/graaf-c.svg)

De getallen bij de kanten zijn gewichten, zoals de minuten op de kaart van B1.9. Zo sla je ze op: een dictionary waarvan de waarden zelf dictionaries zijn. Bij elke buur staat het gewicht van de kant ernaartoe.

```python
wegen = {
    "A": {"B": 4, "C": 2},
    "B": {"A": 4, "C": 1, "D": 5},
    "C": {"A": 2, "B": 1, "D": 8},
    "D": {"B": 5, "C": 8},
}
```

**a.** (traceren) Wat is `wegen["B"]["D"]`? Welke buren heeft C? Hoe lang is de route A, B, D?

**b.** (uitleggen) Breedte eerst vanaf A zet D in ronde 2. Is de route met de minste kanten ook de kortste route? Reken alle routes van A naar D uit waarin geen knoop twee keer voorkomt. Welk algoritme uit B1.9 vindt de kortste zonder alles te proberen?

## Opdracht 7: extra

(schrijven) Schrijf een functie `meeste_vrienden(graaf)` die de naam teruggeeft van de knoop met de meeste buren. Test met `vrienden`. Wat geeft je functie bij gelijke stand?
