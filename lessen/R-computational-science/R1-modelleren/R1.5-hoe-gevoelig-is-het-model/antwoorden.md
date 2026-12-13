# Antwoorden R1.5: Hoe gevoelig is het model?

Alle getallen zijn nagerekend met Python 3.13.

## Opdracht 1

| instelling | uitkomst na 20 weken | verschil in % |
| --- | --- | --- |
| basis | 3207 | |
| start 1100 | 3528 | 10,0 |
| groei 0,11 | 3870 | 20,7 |
| vertrek 0,044 | 2974 | −7,3 |

**a.** (T1) (3527,85 − 3207,14) : 3207,14 × 100 = 10,0%.

**b.** (T1) (3869,68 − 3207,14) : 3207,14 × 100 = 20,66, dus 20,7%. Met de afgeronde getallen uit de tabel komt er ook 20,7 uit.

**c.** (T1) (2973,57 − 3207,14) : 3207,14 × 100 = −7,28, dus −7,3%.

Veelgemaakte fouten: delen door de nieuwe uitkomst (bij b dan 17,1 in plaats van 20,7); het verschil zelf opschrijven (+663) in plaats van het percentage.

**d.** (T1) Groei (20,7), start (10,0), vertrek (7,3). Het min-teken zegt de richting; voor de volgorde telt de grootte.

**e.** (T2) Groei: een fout daar telt het zwaarst. Wie "start" kiest omdat die precies 10% geeft, ziet over het hoofd dat groei twee keer zo zwaar telt.

## Opdracht 2

**a.** (T1)

| dagen | start +10% | groei +10% | maximum +10% | gevoeligste |
| --- | --- | --- | --- | --- |
| 5 | 9,5 | 17,0 | 0,4 | groei |
| 12 | 4,3 | 18,2 | 5,1 | groei |
| 30 | 0,0 | 0,0 | 10,0 | maximum |

Bij dag 30 kan Python `-0.0` laten zien in plaats van `0.0`; dat is hetzelfde.

**b.** (I) Na 30 dagen zit de vijver vol: er zijn zoveel algen als het maximum toelaat. Hoe snel ze groeiden of hoeveel er in het begin waren, maakt dan niet meer uit; alleen het maximum bepaalt het aantal.

## Opdracht 3

**a.** (T2) Groei 0,4 geeft 399, groei 0,6 geeft 870. Tussen 399 en 870 algen.

**b.** (T2) Maximum 900 geeft 900, maximum 1100 geeft 1100. Tussen 900 en 1100 algen.

**c.** (T2) Start 9 geeft 65,7 en start 11 geeft 79,6. Tussen 65,7 en 79,6 algen.

**d.** (I) Bij a: 471 van 656 (72%). Bij b: 200 van 1000 (20%). Bij c: 13,9 van 72,7 (19%). Het bereik is bij a het breedst.

**e.** (I) De groei. Let op: de groei is hier ook onzekerder gekozen (0,4 tot 0,6 is 20% naar beide kanten) dan het maximum en de start (10%). Een leerling die dat opmerkt, kijkt goed.

## Opdracht 4

**a.** (T2)

| groei hoger met | groei | uitkomst na 12 dagen | verschil in % |
| --- | --- | --- | --- |
| 1% | 0,505 | 668,7 | 1,9 |
| 10% | 0,55 | 775,3 | 18,2 |
| 50% | 0,75 | 989,8 | 50,9 |

**b.** (I) 1,9 : 1 = 1,9; 18,2 : 10 = 1,8; 50,9 : 50 = 1,0. Hoe groter de verandering, hoe kleiner dat getal.

**c.** (I) Hoe groot de verandering was (hier 10%). Bij een andere verandering hoort een ander percentage.

## Opdracht 5

**a.** (T2) Groei 0,55 en maximum 900 geeft 721,4 algen: (721,4 − 656,05) : 656,05 × 100 = +10,0%.

**b.** (T2) Alleen maximum 900 geeft 618,6 algen: −5,7%.

**c.** (I) 18,2 + (−5,7) = 12,5. Dat is niet gelijk aan 10,0.

**d.** (I) De instellingen werken in het model op elkaar in: een lager maximum remt een hogere groei sterker af. De effecten tellen dus niet gewoon op. Ben je over twee instellingen onzeker, kijk dan ook naar de combinatie.

## Opdracht 6

**a.** (T1) Uitvoer, afgerond op 3 decimalen:

| stap | x | y |
| --- | --- | --- |
| 5 | 0,443 | 0,443 |
| 10 | 0,104 | 0,104 |
| 15 | 0,412 | 0,412 |
| 20 | 0,328 | 0,331 |
| 25 | 0,373 | 0,415 |
| 30 | 0,973 | 0,284 |

Bij stap 20 zie je het eerste verschil; bij stap 25 en 30 zijn x en y heel anders.

**b.** (T2) Stap 22 (x = 0,4712, y = 0,4575). Een mogelijke uitwerking:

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

**c.** (I) Een verschil van 0,0001 groeit uit tot een groot verschil: na 22 stappen is het meer dan 0,01, na 30 stappen lijken x en y niet meer op elkaar. Een weermodel dat zo gevoelig is, kan maar een paar dagen vooruit; daarna zegt de uitkomst niets meer, hoe goed je thermometer ook is.

## Exit-ticket

1. (T1) Doel 1. (56 − 50) : 50 × 100 = 12%. Veelgemaakte antwoorden: 10,7% (gedeeld door 56), 6 (het verschil zelf) en 112% (nieuw gedeeld door oud).
2. (T1) Doel 2. Het maximum: op dag 30 zit de vijver vol. Veelgemaakte antwoorden: groei (het antwoord van dag 12) en alle drie even.
3. (T2) Doel 3. Draai het model met 0,4 en met 0,6 en schrijf "tussen 399 en 870 algen na 12 dagen". Veelgemaakte antwoorden: één getal (de beste schatting, 656) of een bereik van een andere dag.
