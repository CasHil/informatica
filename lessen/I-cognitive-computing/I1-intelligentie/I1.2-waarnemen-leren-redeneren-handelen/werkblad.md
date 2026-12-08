# Werkblad I1.2: Waarnemen, leren, redeneren, handelen

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

De vier processen van een intelligent systeem:

- **Waarnemen**: ruwe signalen omzetten in iets bruikbaars.
- **Leren**: beter worden door ervaring, kennis halen uit voorbeelden.
- **Redeneren**: uit wat je ziet en weet een besluit afleiden.
- **Handelen**: iets doen in de wereld. Daarna begint het opnieuw.

## Opdracht 1: samen, een spamfilter

Een spamfilter bekijkt je binnenkomende berichten en zet spam in een aparte map. Schrijf bij elk proces wat het filter doet.

| Proces | Wat doet het spamfilter? |
| --- | --- |
| Waarnemen | |
| Leren | |
| Redeneren | |
| Handelen | |

Waarnemen doet de docent voor, leren doen jullie samen, redeneren en handelen doe je alleen.

## Opdracht 2: welk proces is dit?

Schrijf waarnemen, leren, redeneren of handelen.

| | Situatie | Proces |
| --- | --- | --- |
| a | Een app zet het geluid van je stem om in woorden. | |
| b | Na elke video die je afkijkt, past de app zijn advies aan. | |
| c | Een robotstofzuiger bedenkt dat hij de kamer in banen moet doen om niets te missen. | |
| d | Het stuur van een zelfrijdende auto draait naar links. | |
| e | Een camera maakt van pixels het besluit: er staat een persoon. | |
| f | Een schaakprogramma kiest de zet met de beste score. | |

## Opdracht 3: de thermostaat nalopen (havo)

Dit zijn de functies uit de les:

```python
def waarnemen(ruw):
    return ruw / 100

def leren(aankomsten):
    return sum(aankomsten) / len(aankomsten)

def redeneren(temp, verwacht, nu):
    if temp < 20 and nu >= verwacht - 30:
        return "aan"
    return "uit"
```

De aankomsttijden van de laatste vijf dagen, in minuten na 17:00: `[30, 45, 60, 30, 45]`. De sensor geeft `1850`.

**a.** (traceren) Wat geeft `leren` terug? Reken uit.

**b.** (traceren) Het is 10 minuten na 17:00. Wat geeft `redeneren` terug? En bij 15 minuten?

**c.** (uitleggen) Er komt een dag bij: je kwam om 90 minuten na 17:00 thuis. Wat is het nieuwe gemiddelde? Wat geeft `redeneren` nu bij 15 minuten? Welk proces zorgt voor het verschil?

## Opdracht 4: wat gaat er mis? (vwo)

**a.** (uitleggen) De sensor van de thermostaat is stuk en geeft `3000` in plaats van `1850`. Wat geeft `redeneren` terug bij 15 minuten na 17:00? Leg uit waarom de ketel dan niet aangaat, ook al klopt het leren.

**b.** (uitleggen) Het leren van de thermostaat is een gemiddelde. Noem een situatie waarin dat gemiddelde slecht werkt. Hoe zou je het leren verbeteren?

**c.** (uitleggen) (huiswerk) Bij een foto-app die honden vindt gebeurt het leren vooraf. Bij een spamfilter ook tijdens het gebruik. Leg uit wat het voordeel en wat het risico is van leren tijdens het gebruik.

## Opdracht 5: extra, met computer (huiswerk, ongeveer 15 minuten)

Typ de drie functies over en voeg dit toe:

```python
aankomsten = [30, 45, 60, 30, 45]
temp = waarnemen(1850)
verwacht = leren(aankomsten)
print("ketel", redeneren(temp, verwacht, 15))
```

**a.** (traceren) Voorspel de uitvoer en draai het programma.

**b.** (schrijven) Voeg `aankomsten.append(90)` toe vóór de regel met `leren` en draai opnieuw. Wat verandert?

**c.** (schrijven) Pas de 30 in `redeneren` aan naar 45. Voor welke waarden van `nu` gaat de ketel nu aan?

## Afsluiting: exit-ticket

Op een los briefje:

1. Noem de vier processen en zeg bij elk wat het doet.
2. Welk proces is "een camera zet pixels om in een persoon"?
3. Wat gaat er mis als waarnemen een fout geeft?
