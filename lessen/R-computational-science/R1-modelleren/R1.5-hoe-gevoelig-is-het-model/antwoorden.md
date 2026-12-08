# Antwoorden R1.5: Hoe gevoelig is het model?

Alle getallen zijn met `python3` uitgerekend.

## Opdracht 1

| instelling | uitkomst na 20 weken | verschil in % |
| --- | --- | --- |
| basis | 3207 | |
| a. start 1100 | 3528 | 10,0 |
| b. groei 0,11 | 3870 | 20,7 |
| c. vertrek 0,044 | 2974 | −7,3 |

(T1) Opdracht 1a, 1b en 1c. Controle: (3527,85 − 3207,14) / 3207,14 = 10,0%. (3869,68 − 3207,14) / 3207,14 = 20,66, dus 20,7%. (2973,57 − 3207,14) / 3207,14 = −7,28, dus −7,3%.

**d.** (T1) Groei (20,7), start (10,0), vertrek (7,3). Het min-teken laat je weg: het gaat om de grootte.

**e.** (T2) Groei: een fout daar telt het zwaarst. Een leerling die "start" kiest omdat die nu precies 10% geeft, ziet de grootte van de andere twee over het hoofd.

Veelgemaakte fouten: delen door de nieuwe uitkomst (b geeft dan 17,1 in plaats van 20,7); het verschil zelf opschrijven (+663) in plaats van het percentage; de volgorde op het min-teken zetten in plaats van op de grootte.

## Opdracht 2

**a.** (T1)

| dagen | start +10% | groei +10% | maximum +10% | gevoeligste |
| --- | --- | --- | --- | --- |
| 5 | 9,5 | 17,0 | 0,4 | groei |
| 12 | 4,3 | 18,2 | 5,1 | groei |
| 30 | 0,0 | 0,0 | 10,0 | maximum |

Let op: bij dag 30 kan Python `-0.0` laten zien in plaats van `0.0`; dat is dezelfde uitkomst.

**b.** (I) Na 30 dagen zit het meer vol: de algen zitten bij het maximum. Hoe snel ze groeiden of hoeveel er in het begin waren, maakt dan niet meer uit; alleen de grootte van het meer bepaalt het aantal.

## Opdracht 3

**a.** (T2) Groei 0,4 geeft 399 algen, groei 0,6 geeft 870. Antwoord: tussen 399 en 870 algen.

**b.** (T2) Maximum 900 geeft 900 algen, maximum 1100 geeft 1100. Antwoord: tussen 900 en 1100 algen.

**c.** (T2) Start 9 geeft 65,7 en start 11 geeft 79,6 (de basis is 72,7). Antwoord: tussen 65,7 en 79,6 algen.

**d.** (I) Breedte van het bereik ten opzichte van de beste schatting: bij a 471 van 656 (72%), bij b 200 van 1000 (20%), bij c 13,9 van 72,7 (19%). Het bereik is bij a het breedst. De groei meten loont dus het meest, omdat een onzekerheid van 0,1 daar een hele brede band geeft. (Let op: de groei is hier ook 20% onzeker, 0,4 tot 0,6, terwijl maximum en start 10% onzeker zijn.)

## Opdracht 4 (verdieping)

**a.** (T2)

| groei hoger met | groei | uitkomst na 12 dagen | verschil in % |
| --- | --- | --- | --- |
| 1% | 0,505 | 668,7 | 1,9 |
| 10% | 0,55 | 775,3 | 18,2 |
| 50% | 0,75 | 989,8 | 50,9 |

**b.** (I) 1,9 / 1 = 1,9; 18,2 / 10 = 1,8; 50,9 / 50 = 1,0. Het getal wordt kleiner als de verandering groter wordt.

**c.** (I) "Gevoeligheid van 18,2%" geldt voor een verandering van 10% en niet voor elke verandering. Bij een grotere verandering is de uitkomst minder dan evenredig gevoelig. Bij een kleine verandering is de verhouding ongeveer 1,9 (dat getal bepaalt de gevoeligheid voor kleine fouten). Daarom noem je altijd erbij hoe groot de verandering was.

## Opdracht 5 (verdieping)

**a.** (T2) Groei 0,55 en maximum 900 geeft 721,4 na 12 dagen. Dat is (721,4 − 656,05) / 656,05 = +10,0% ten opzichte van de basis.

**b.** (T2) Alleen maximum 900 geeft 618,6, dus −5,7%.

**c.** (I) 18,2 + (−5,7) = 12,5. Dat is niet gelijk aan 10,0. De effecten tellen niet gewoon op, omdat de instellingen in hetzelfde model op elkaar werken: een lager maximum remt de groei sterker af als de groei hoger is, en andersom. Daarom kijk je ook naar combinaties als je onzeker bent over twee instellingen tegelijk.

## Opdracht 6 (huiswerk)

**a.** (T1) Uitvoer (afgerond op 3 decimalen):

| stap | x | y |
| --- | --- | --- |
| 5 | 0,443 | 0,443 |
| 10 | 0,104 | 0,104 |
| 15 | 0,412 | 0,412 |
| 20 | 0,328 | 0,331 |
| 25 | 0,373 | 0,415 |
| 30 | 0,973 | 0,284 |

Bij stap 20 begint het verschil te zien; bij stap 25 en 30 zijn de uitkomsten anders.

**b.** (T2) Stap 22: dan is `abs(x - y)` voor het eerst groter dan 0,01 (x = 0,4712, y = 0,4575). Voorbeeld:

```python
x = 0.5
y = 0.5001
for stap in range(1, 31):
    x = 3.9 * x * (1 - x)
    y = 3.9 * y * (1 - y)
    if abs(x - y) > 0.01:
        print(stap)
        break
```

**c.** (I) Een verschil van 0,0001 groeit in dit model uit tot een groot verschil: na 22 stappen is het meer dan 0,01 en na 30 stappen zijn x en y niet meer te vergelijken. Een weermodel dat zo gevoelig is, kan alleen een paar dagen vooruit voorspellen: daarna zegt de uitkomst niets meer, wat voor thermometer je ook gebruikt.

## Exit-ticket

1. (T1) Doel 1. (56 − 50) / 50 × 100 = 12%. Veelgemaakte antwoorden: 11% of 10,7% (gedeeld door 56, de nieuwe uitkomst), 6 (het verschil zelf) en 112% (nieuw gedeeld door oud).
2. (T1) Doel 2. Het maximum. Op dag 30 zit het meer vol. Veelgemaakte antwoorden: groei (het antwoord van dag 12) en alle drie even.
3. (T2) Doel 3. Draai het model met 0,4 en met 0,6 en schrijf "tussen 399 en 870 algen na 12 dagen". Veelgemaakte antwoorden: een enkel getal (de beste schatting, 656) en een bereik van het verkeerde moment.
