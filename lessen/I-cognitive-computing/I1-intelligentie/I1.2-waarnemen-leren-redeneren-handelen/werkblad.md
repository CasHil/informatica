# Werkblad I1.2: Wat AI doet: waarnemen, leren, redeneren, handelen

Naam: ............................................  Klas: ..............

**Dit leer je.** Je ontdekt welke stappen een slim systeem zet voordat het iets doet.

> **De vier processen van een intelligent systeem.**
> - **Waarnemen**: ruwe signalen omzetten in iets bruikbaars.
> - **Leren**: beter worden door ervaring, kennis halen uit voorbeelden.
> - **Redeneren**: uit wat het systeem ziet en weet een besluit afleiden.
> - **Handelen**: iets doen in de wereld. Daarna begint het opnieuw.

## Opdracht 1: de vier processen van een spamfilter

Een spamfilter bekijkt je binnenkomende berichten en zet spam in een aparte map.

Schrijf bij elk proces wat het spamfilter doet.

| Proces | Wat doet het spamfilter? |
| --- | --- |
| Waarnemen | |
| Leren | |
| Redeneren | |
| Handelen | |

## Opdracht 2: welk proces is dit?

Schrijf bij elke situatie waarnemen, leren, redeneren of handelen.

| | Situatie | Proces |
| --- | --- | --- |
| a | Een app zet het geluid van je stem om in woorden. | |
| b | Na elke video die je afkijkt, past de app zijn advies aan. | |
| c | Een robotstofzuiger bedenkt dat hij de kamer in banen moet doen om niets over te slaan. | |
| d | Het stuur van een zelfrijdende auto draait naar links. | |
| e | Een camera herkent in de pixels dat er een persoon staat. | |
| f | Een schaakprogramma kiest de zet met de beste score. | |

## Opdracht 3: de thermostaat met de hand (havo)

Dit zijn drie functies van de thermostaat uit de les:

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

Schrijf je antwoord en je berekening onder elke vraag. De sensor geeft `1850`; reken dat eerst om met `waarnemen`. Je kwam de laatste vijf dagen thuis op deze tijden, in minuten na 17:00: `[20, 40, 50, 30, 60]`.

**a.** Wat geeft `leren` terug? Reken het uit.

**b.** Het is 5 minuten na 17:00. Wat geeft `redeneren` terug? En om 15 minuten na 17:00?

Er komt een dag bij: je kwam om 100 minuten na 17:00 thuis.

**c.** Wat geeft `leren` nu terug?

**d.** Wat geeft `redeneren` nu terug om 15 minuten na 17:00?

**e.** Welk proces zorgt voor het verschil tussen **b** en **d**?

## Opdracht 4: wat gaat er mis? (vwo)

Gebruik de code en de vijf aankomsttijden van opdracht 3. Schrijf je antwoord onder elke vraag.

**a.** De sensor is stuk en geeft `3000` in plaats van `1850`. Wat geeft `redeneren` terug om 15 minuten na 17:00?

**b.** Leg uit waarom de ketel dan niet aangaat, terwijl het leren wel klopt.

**c.** Het leren van de thermostaat is een gemiddelde. Noem een situatie waarin dat gemiddelde slecht werkt. Hoe zou je het leren dan verbeteren?

**d.** Een foto-app die honden vindt, leert vooraf. Een spamfilter leert ook tijdens het gebruik. Noem een voordeel en een risico van leren tijdens het gebruik.

## Opdracht 5: de thermostaat in Python (extra)

Typ de drie functies van opdracht 3 over en zet dit eronder:

```python
aankomsten = [20, 40, 50, 30, 60]
temp = waarnemen(1850)
verwacht = leren(aankomsten)
print("ketel", redeneren(temp, verwacht, 15))
```

**a.** Wat print het programma? Schrijf eerst je voorspelling op en controleer die daarna.

**b.** Zet `aankomsten.append(100)` vóór de regel met `leren` en voer het programma opnieuw uit. Wat verandert er?

**c.** Haal de regel uit **b** weer weg. Verander de 30 in `redeneren` in 45. Bij welke waarden van `nu` gaat de ketel nu aan?

**d.** Stel dat je vandaag niet thuiskomt. Wat doet deze thermostaat dan? Bedenk wat hij extra moet waarnemen en verander `redeneren`.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Stel je voor dat je zelf het spamfilter bent. Wat kijk je eerst na?
- **Opdracht 1, hint 2.** Bij leren: wat onthoudt het spamfilter van berichten die jij als spam aanwijst?
- **Opdracht 2, hint 1.** Vraag je af: komt er iets binnen, wordt er gekozen of gebeurt er echt iets?
- **Opdracht 2, hint 2.** Kiezen of plannen is nog niet hetzelfde als doen.
- **Opdracht 3, hint 1.** Tel de vijf tijden op en deel door het aantal dagen.
- **Opdracht 3, hint 2.** Bij b: reken eerst `verwacht - 30` uit. Is `nu` al zo groot?
- **Opdracht 4, hint 1.** Bij a: reken eerst `waarnemen(3000)` uit.
- **Opdracht 4, hint 2.** Bij c: bedenk een dag die heel anders is dan de andere.
- **Opdracht 4, hint 3.** Bij d: wie geeft de voorbeelden als het systeem tijdens het gebruik leert?
- **Opdracht 5, hint 1.** Reken bij c eerst de nieuwe grens uit: `verwacht - 45`.
- **Opdracht 5, hint 2.** Bij d: kijk welke dingen `redeneren` nu binnenkrijgt. Weet hij of jij komt?
