# Werkblad D1.14: Door een lijst lopen

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Dit heb je nodig

Lees dit na het kaartspel.

- Met `for` loop je **door een lijst**: elk element komt één keer langs, van voor naar achter.
- De **lusvariabele** krijgt elke ronde het volgende element. Het is een los vakje: als je de lusvariabele een nieuwe waarde geeft, verandert de lijst niet.
- Wat je wilt weten, houd je bij in een vakje dat je **vóór de lus** klaarzet. Het antwoord print je **na de lus**.

```python
cijfers = [7, 4, 9]

totaal = 0                      # optellen: begin met 0
for cijfer in cijfers:
    totaal = totaal + cijfer    # het element erbij

aantal = 0                      # tellen: begin met 0
for cijfer in cijfers:
    if cijfer >= 6:
        aantal = aantal + 1     # 1 erbij als het element meetelt

grootste = cijfers[0]           # grootste: begin met het eerste element
for cijfer in cijfers:
    if cijfer > grootste:
        grootste = cijfer       # onthoud het grootste tot nu toe
```

Welke lus kies je?

| Je hebt nodig | Lus | Wat zit er in de lusvariabele? |
| --- | --- | --- |
| alleen de elementen | `for cijfer in cijfers:` | het element |
| de index, om de lijst te veranderen of de plek te weten | `for i in range(len(cijfers)):` | de index; het element is `cijfers[i]` |

## Opdracht 1: samen de spoortabel invullen

Per ronde één regel. Schrijf op wat er aan het eind van de ronde in de vakjes zit.

**a.** (traceren) Deze doen we samen.

```python
cijfers = [6, 9, 3]
totaal = 0
for cijfer in cijfers:
    totaal = totaal + cijfer
print(totaal / len(cijfers))
```

| ronde | `cijfer` | `totaal` |
| --- | --- | --- |
| voor de lus | | 0 |
| 1 | | |
| 2 | | |
| 3 | | |

Uitvoer: ..............

**b.** (traceren) In tweetallen.

```python
temperaturen = [18, 22, 25, 19]
warm = 0
for temperatuur in temperaturen:
    if temperatuur > 20:
        warm = warm + 1
print(warm)
```

| ronde | `temperatuur` | telt mee? | `warm` |
| --- | --- | --- | --- |
| voor de lus | | | 0 |
| 1 | | | |
| 2 | | | |
| 3 | | | |
| 4 | | | |

Uitvoer: ..............

**c.** (traceren) Alleen. Vijf leerlingen liepen een rondje. Dit zijn hun tijden in seconden.

```python
tijden = [14, 12, 15, 9, 11]
snelste = tijden[0]
for tijd in tijden:
    if tijd < snelste:
        snelste = tijd
print(snelste)
```

| ronde | `tijd` | `snelste` |
| --- | --- | --- |
| voor de lus | | 14 |
| 1 | | |
| 2 | | |
| 3 | | |
| 4 | | |
| 5 | | |

Uitvoer: ..............

## Opdracht 2: voorspel (havo)

Op papier, zonder computer. Schrijf op wat er op het scherm komt.

**a.** (traceren)

```python
namen = ["Sam", "Noor"]
for naam in namen:
    print("Hoi", naam)
```

**b.** (traceren) Let op waar de `print` staat.

```python
bedragen = [5, 10, 15]
totaal = 0
for bedrag in bedragen:
    totaal = totaal + bedrag
    print(totaal)
```

**c.** (traceren)

```python
getallen = [4, 7, 10, 3]
even = 0
for getal in getallen:
    if getal % 2 == 0:
        even = even + 1
print(even)
```

**d.** (traceren en uitleggen) Dit programma moet de hoogste temperatuur van drie winterdagen printen.

```python
graden = [-5, -2, -8]
warmste = 0
for graad in graden:
    if graad > warmste:
        warmste = graad
print(warmste)
```

Wat print het? Klopt dat? Welke regel moet anders, en hoe?

## Opdracht 3: de temperaturen van een week (havo en vwo)

Op de computer. Begin met deze lijst:

```python
temperaturen = [17, 21, 19, 24, 26, 22, 18]
```

**a.** (schrijven) Laat het programma de gemiddelde temperatuur printen. Reken het antwoord eerst zelf uit, zodat je kunt controleren.

**b.** (schrijven) Laat het programma ook printen op hoeveel dagen het warmer was dan 20 graden.

**c.** (schrijven) Laat het programma ook de hoogste temperatuur printen.

De uitvoer ziet er dan zo uit, met op de puntjes jouw antwoorden:

```text
Gemiddeld: ...
Dagen boven de 20: ...
Hoogste: ...
```

## Opdracht 4: de index erbij (havo en vwo)

**a.** (schrijven) De winkel maakt alles 2 euro duurder. Schrijf een lus die de lijst zelf verandert, zodat `print(prijzen)` daarna `[12, 27, 10]` laat zien.

```python
prijzen = [10, 25, 8]
```

Probeer het eerst met `for prijs in prijzen:`. Wat print het programma dan, en waarom?

**b.** (schrijven) Print de namen onder elkaar, met een nummer ervoor dat bij 1 begint.

```python
namen = ["Sam", "Noor", "Daan", "Yara"]
```

```text
1 Sam
2 Noor
3 Daan
4 Yara
```

**c.** (schrijven; vwo) Print de hoogste score en de index waar die staat. Je houdt nu niet het grootste element bij, maar de index ervan.

```python
scores = [12, 30, 25, 41, 8]
```

```text
Hoogste score: 41 op index 3
```

## Opdracht 5: lussen in functies (vwo, huiswerk)

**a.** (schrijven) Schrijf een functie `gemiddelde(lijst)` die het gemiddelde van een lijst getallen teruggeeft. Test met `print(gemiddelde([6, 9, 3]))` en `print(gemiddelde([10, 20]))`.

**b.** (schrijven) Schrijf een functie `grootste(lijst)` die het grootste element teruggeeft. Test met `[4, 9, 2, 12]`.

**c.** (traceren en uitleggen) Deze functie heeft geen `return`.

```python
def verhoog_alles(lijst, erbij):
    for i in range(len(lijst)):
        lijst[i] = lijst[i] + erbij

punten = [5, 6, 7]
verhoog_alles(punten, 2)
print(punten)
```

Voorspel wat het programma print en voer het uit. Leg uit waarom `punten` verandert, terwijl de functie niets teruggeeft. Kijk terug naar opdracht 5 van D1.13.

**d.** (schrijven) Schrijf een functie `verhoogd(lijst, erbij)` die de lijst die hij krijgt niet verandert. Hij bouwt met `append` een nieuwe lijst op en geeft die terug. Test:

```python
oud = [5, 6, 7]
nieuw = verhoogd(oud, 2)
print(oud, nieuw)
```

**e.** (uitleggen) Welke van de twee functies, die van c of die van d, past bij de vuistregel van D1.12 ("erin via de parameters, eruit via return")? Noem één nadeel van de andere.

## Opdracht 6: het rapport (havo en vwo, huiswerk)

```python
cijfers = [6.5, 4.5, 7.0, 5.0, 8.5, 4.5]
```

Een cijfer lager dan 5.5 is een onvoldoende. Schrijf een programma dat:

**a.** (schrijven) elke onvoldoende print, op een eigen regel;

**b.** (schrijven) daarna print hoeveel onvoldoendes er zijn;

**c.** (schrijven) daarna het gemiddelde van alle cijfers print.

Kan dat met één lus? Probeer het.

## Opdracht 7: extra

**a.** (schrijven) Maak een lege lijst `worpen` en vul hem met honderd worpen van een dobbelsteen. Gebruik `append` en `random.randint(1, 6)`, met bovenaan `import random`.

**b.** (schrijven) Tel hoeveel zessen er in de lijst zitten.

**c.** (schrijven en uitleggen) Tel hoe vaak er twee zessen direct achter elkaar staan. Je hebt nu steeds twee elementen tegelijk nodig: `worpen[i]` en `worpen[i + 1]`. Tot welke index mag `i` lopen? Wat gebeurt er als je één te ver gaat?
