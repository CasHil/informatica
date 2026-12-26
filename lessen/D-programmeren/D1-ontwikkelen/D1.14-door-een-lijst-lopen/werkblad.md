# Werkblad D1.14: Door een lijst lopen

Naam: ............................................  Klas: ..............

**Dit leer je.** Je laat de computer een hele lijst langsgaan, om te tellen, op te tellen of te zoeken.

## Opdracht 1: vul de spoortabel in

> **Zo loop je door een lijst**
>
> - Met `for` loop je **door een lijst**: elk element komt één keer langs, van voor naar achter.
> - De **lusvariabele** krijgt elke ronde het volgende element. Het is een los vakje: geef je de lusvariabele een nieuwe waarde, dan verandert de lijst niet.
> - Komt Python bij `return`, dan stopt de functie meteen, ook midden in een lus.
> - Wat je wilt weten, houd je bij in een vakje dat je **vóór de lus** klaarzet. Het antwoord print je **na de lus**.
>
> ```python
> cijfers = [7, 4, 9]
>
> totaal = 0                      # optellen: begin met 0
> for cijfer in cijfers:
>     totaal = totaal + cijfer    # het element erbij
>
> aantal = 0                      # tellen: begin met 0
> for cijfer in cijfers:
>     if cijfer >= 6:
>         aantal = aantal + 1     # 1 erbij als het element meetelt
>
> grootste = cijfers[0]           # grootste: begin met het eerste element
> for cijfer in cijfers:
>     if cijfer > grootste:
>         grootste = cijfer       # onthoud het grootste tot nu toe
> ```
>
> | Je hebt nodig | Lus | Wat zit er in de lusvariabele? |
> | --- | --- | --- |
> | alleen de elementen | `for cijfer in cijfers:` | het element |
> | de index, om de lijst te veranderen of de plek te weten | `for i in range(len(cijfers)):` | de index; het element is `cijfers[i]` |

Vul per ronde één regel in: wat zit er aan het eind van de ronde in de vakjes? Schrijf daarna de uitvoer op. Programma a doen we samen, b doe je met je buur en c alleen.

**a.**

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

**b.**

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

**c.** Vijf leerlingen liepen een rondje. Dit zijn hun tijden in seconden.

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

## Opdracht 2: voorspel wat er op het scherm komt (havo)

Doe deze opdracht op papier, zonder computer. Schrijf bij a tot en met d op wat er op het scherm komt.

**a.**

```python
namen = ["Sam", "Noor"]
for naam in namen:
    print("Hoi", naam)
```

..............................................................................

**b.** Let op waar de `print` staat.

```python
bedragen = [5, 10, 15]
totaal = 0
for bedrag in bedragen:
    totaal = totaal + bedrag
    print(totaal)
```

..............................................................................

**c.** Weet je nog? `getal % 2` is de rest als je door 2 deelt. Bij een even getal is die rest 0.

```python
getallen = [4, 7, 10, 3]
even = 0
for getal in getallen:
    if getal % 2 == 0:
        even = even + 1
print(even)
```

..............................................................................

**d.** Dit programma moet de hoogste temperatuur van drie winterdagen printen.

```python
graden = [-5, -2, -8]
warmste = 0
for graad in graden:
    if graad > warmste:
        warmste = graad
print(warmste)
```

..............................................................................

**e.** Klopt de uitvoer van d? Leg uit.

..............................................................................

**f.** Welke regel van d moet anders? Schrijf de verbeterde regel op.

..............................................................................

## Opdracht 3: de temperaturen van een week

Doe deze opdracht op de computer. Dit programma telt de temperaturen van een week op en print het totaal:

```python
temperaturen = [17, 21, 19, 24, 26, 22, 18]

totaal = 0
for temperatuur in temperaturen:
    totaal = totaal + temperatuur
print(totaal)
```

**a.** Reken de gemiddelde temperatuur eerst zelf uit, zodat je straks kunt controleren. ..........

**b.** Typ het programma over en pas het aan, zodat het de gemiddelde temperatuur print.

**c.** Laat het programma ook printen op hoeveel dagen het warmer was dan 20 graden.

**d.** Laat het programma ook de hoogste temperatuur printen.

De uitvoer ziet er dan zo uit, met op de puntjes jouw antwoorden:

```text
Gemiddeld: ...
Dagen boven de 20: ...
Hoogste: ...
```

## Opdracht 4: de index erbij

Doe deze opdracht op de computer. De winkel maakt alles 2 euro duurder.

```python
prijzen = [10, 25, 8]
```

**a.** Probeer het eerst met `for prijs in prijzen:` en in het blok `prijs = prijs + 2`. Wat laat `print(prijzen)` daarna zien? ..........

**b.** Leg uit waarom.

..............................................................................

**c.** Schrijf een lus die de lijst zelf verandert, zodat `print(prijzen)` daarna `[12, 27, 10]` laat zien.

**d.** Print de namen onder elkaar, met een nummer ervoor dat bij 1 begint.

```python
namen = ["Sam", "Noor", "Daan", "Yara"]
```

```text
1 Sam
2 Noor
3 Daan
4 Yara
```

**e.** (vwo) Print de hoogste score en de index waar die staat. Je houdt nu niet het grootste element bij, maar de index ervan.

```python
scores = [12, 30, 25, 41, 8]
```

```text
Hoogste score: 41 op index 3
```

## Opdracht 5: lussen in functies (vwo)

Doe deze opdracht op de computer.

**a.** Schrijf een functie `gemiddelde(lijst)` die het gemiddelde van een lijst getallen teruggeeft. Test met `print(gemiddelde([6, 9, 3]))` en `print(gemiddelde([10, 20]))`.

**b.** Schrijf een functie `grootste(lijst)` die het grootste element teruggeeft. Test met `[4, 9, 2, 12]`.

Deze functie heeft geen `return`:

```python
def verhoog_alles(lijst, erbij):
    for i in range(len(lijst)):
        lijst[i] = lijst[i] + erbij

punten = [5, 6, 7]
verhoog_alles(punten, 2)
print(punten)
```

**c.** Voorspel wat het programma print. Voer het daarna uit. ..........

**d.** Leg uit waarom `punten` verandert, terwijl de functie niets teruggeeft. Kijk terug naar opdracht 6 van D1.13.

..............................................................................

**e.** Schrijf een functie `verhoogd(lijst, erbij)` die de lijst die ze krijgt niet verandert. Ze bouwt met `append` een nieuwe lijst op en geeft die terug. Test:

```python
oud = [5, 6, 7]
nieuw = verhoogd(oud, 2)
print(oud, nieuw)
```

**f.** Welke van de twee functies past bij de vuistregel van D1.12: "erin via de parameters, eruit via return"? ..........

**g.** Noem één nadeel van de andere functie.

..............................................................................

## Opdracht 6: het rapport

```python
cijfers = [6.5, 4.5, 7.0, 5.0, 8.5, 4.5]
```

Een cijfer lager dan 5.5 is een onvoldoende. Doe deze opdracht op de computer. Schrijf een programma dat:

**a.** elke onvoldoende print, op een eigen regel;

**b.** daarna print hoeveel onvoldoendes er zijn;

**c.** daarna het gemiddelde van alle cijfers print.

**d.** Lukt het met één lus? Probeer het.

## Opdracht 7: honderd worpen (extra)

Doe deze opdracht op de computer.

**a.** Maak een lege lijst `worpen` en vul die met honderd worpen van een dobbelsteen. Gebruik `append` en `random.randint(1, 6)`, met bovenaan `import random`.

**b.** Tel hoeveel zessen er in de lijst zitten.

**c.** Tel hoe vaak er twee zessen direct achter elkaar staan. Je hebt nu steeds twee elementen tegelijk nodig: `worpen[i]` en `worpen[i + 1]`.

**d.** Tot welke index mag `i` bij c lopen? ..........

**e.** Wat gebeurt er als je één te ver gaat?

..............................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Kijk eerst naar de regel `voor de lus`. Welk element komt in ronde 1 aan de beurt?
- **Opdracht 1, hint 2.** Bij a is `cijfer` in ronde 1 gelijk aan 6. Tel die 6 op bij `totaal`.
- **Opdracht 2, hint 1.** Speel de computer. Schrijf per ronde op wat er in elk vakje zit.
- **Opdracht 2, hint 2.** Bij d: stel voor het eerste getal de vraag `-5 > 0`. Doe daarna de andere twee.
- **Opdracht 3, hint 1.** Kijk in het kader bij opdracht 1. Welk van de drie stukken heb je bij c en bij d nodig?
- **Opdracht 3, hint 2.** Bij b: het totaal heb je al. Deel het na de lus door `len(temperaturen)`.
- **Opdracht 3, hint 3.** Bij c: zet vóór een lus `warm = 0`.
- **Opdracht 4, hint 1.** Kijk in het kader: welk vakje krijgt hier de nieuwe waarde?
- **Opdracht 4, hint 2.** Bij c heb je de index nodig. Begin met `for i in range(len(prijzen)):`.
- **Opdracht 4, hint 3.** Bij d begint `i` bij 0. Hoe maak je daar in de `print` een 1 van?
- **Opdracht 5, hint 1.** Welke lus uit opdracht 1 doet al bijna wat de functie moet doen?
- **Opdracht 5, hint 2.** Begin met `def gemiddelde(lijst):` en zet daaronder `totaal = 0`.
- **Opdracht 6, hint 1.** Welke stukken uit het kader bij opdracht 1 herken je in a, b en c?
- **Opdracht 6, hint 2.** Zet vóór de lus `aantal = 0` en `totaal = 0`.
- **Opdracht 7, hint 1.** Bij a: begin met `worpen = []`. Welke regel herhaal je honderd keer?
- **Opdracht 7, hint 2.** Bij c: schrijf zes worpen op papier. Welke twee vergelijk je steeds?
- **Opdracht 7, hint 3.** Bij c moeten twee dingen tegelijk waar zijn. Met welk woord zet je die in één `if`?
