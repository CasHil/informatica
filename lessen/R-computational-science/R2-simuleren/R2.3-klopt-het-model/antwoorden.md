# Antwoorden R2.3: Klopt het model? Vergelijken met metingen

Alle getallen zijn nagerekend met Python 3.15 (model in stapjes van één minuut, begin 90 graden, kamer 20 graden). Afrondingen: afwijkingen op één decimaal, gemiddelden op één of twee decimalen.

## Opdracht 1

| minuut | meting | model 0,025 | afwijking | zonder teken | model 0,030 | afwijking | zonder teken |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 10 | 72,0 | 74,3 | +2,3 | 2,3 | 71,6 | −0,4 | 0,4 |
| 20 | 60,0 | 62,2 | +2,2 | 2,2 | 58,1 | −1,9 | 1,9 |
| 30 | 51,0 | 52,8 | +1,8 | 1,8 | 48,1 | −2,9 | 2,9 |
| 40 | 43,5 | 45,4 | +1,9 | 1,9 | 40,7 | −2,8 | 2,8 |
| 50 | 38,5 | 39,7 | +1,2 | 1,2 | 35,3 | −3,2 | 3,2 |

- **a.** (T1) 2,3 + 2,2 + 1,8 + 1,9 + 1,2 = 9,4; gedeeld door 5 is **1,9** graden (9,4 : 5 = 1,88).
- **b.** (T1) 0,4 + 1,9 + 2,9 + 2,8 + 3,2 = 11,2; gedeeld door 5 is **2,2** graden (2,24).
- **c.** (T2) factor = 0,025 past op deze vijf punten beter (1,9 tegen 2,2). Let op: factor = 0,030 zit steeds *onder* de meting (alle afwijkingen negatief), 0,025 steeds *erboven*. Op het hele uur is het ook zo: 1,7 tegen 2,0.

Veelgemaakte fouten: de afwijkingen met hun teken optellen (bij factor = 0,030 geeft dat −11,2 en gedeeld door 5 is −2,2, een negatieve "afwijking" waar de leerling niets mee kan); vergeten te delen (9,4 of 11,2); delen door 4 in plaats van 5.

## Opdracht 2

- **a.** (T1) factor = 0,025 (1,7 graden).
- **b.** (T2) Tussen 0,020 en 0,030: dat zijn de buren van de laagste waarde (0,025). Links ervan is het slechter (6,1), rechts ook (2,0). Dus het beste ligt ertussen. Een leerling die "tussen 0,025 en 0,030" zegt, kijkt naar het kleine verschil tussen 1,7 en 2,0; dat is een goede gok (de computer vindt 0,027), maar uit de tabel alleen blijft 0,020 tot 0,030 het zekere antwoord.
- **c.** (T2) Een waarde tussen 0,025 en 0,030, bijvoorbeeld 0,027 of 0,028; goed als de leerling uitlegt dat daar de afwijking laag is en 0,030 maar iets slechter is dan 0,025. Met factor = 0,027 is de gemiddelde afwijking 0,57. Niet goed: 0,040 (waarden aan de verkeerde kant), of "0,025, want die is het laagst" zonder verder te zoeken.

## Opdracht 3

- **a.** (T2) Ja. De gemiddelde afwijking op nieuwe metingen is 1,3 graden, bij temperaturen tussen ongeveer 47 en 34 graden. Dat is iets slechter dan 0,5 maar nog steeds klein. Het model vertoont geen grote sprong.
- **b.** (I) Noor heeft de factor zo gekozen dat het model bij de eerste zeven metingen past. Die metingen kent het model als het ware al. De nieuwe metingen heeft het nooit gezien. Een kleine toename is normaal. Een heel grote toename zou betekenen dat het model iets mist.
- **c.** (I) Een afwijking van 0,5 zegt alleen dat het model past bij de metingen waarmee je afstelde. Je hebt nog niet gezien of het ook klopt bij metingen die je er niet in stopte. Dat controleer je met nieuwe metingen. (Een goed antwoord noemt dit verschil; "omdat de docent het zegt" is niet goed.)

## Opdracht 4

De afwijkingen voor het glas met factor = 0,028 zijn 0,0 · +3,7 · +5,7 · +7,2 · +8,2 · +8,9 · +8,4 · +8,4 · +8,5 · +8,0 · +7,9 · +7,7 · +6,7 (gemiddelde afwijking 6,9 graden).

- **a.** (T2) Alle afwijkingen zijn plus (op minuut 0 na, daar is het 0): het model zit steeds te hoog.
- **b.** (I) Sneller: het model met factor = 0,028 zit steeds te hoog.
- **c.** (I) Groter dan 0,028. Een grotere factor laat de temperatuur sneller dalen. De computer vindt factor = 0,039 met een gemiddelde afwijking van 0,3 graden.

Als de formule goed is, hoort de factor bij de beker en de omstandigheden. Dat is dezelfde les als opdracht 3: de afwijking op metingen uit een andere situatie vertelt of het model daar nog geldt.

## Opdracht 5

- **a.** (T1) De lus print:

```
0.02 6.09
0.025 1.67
0.03 2.05
0.035 5.14
```

- **b.** (T1) Ja, dit klopt met de tabel van opdracht 2, maar nu op twee decimalen.
- **c.** (T1) `0.027 0.57`: 0,57 graden.

Wie de zoeklus van slide 12 onder het programma zet, krijgt dezelfde uitkomst:

```python
beste_factor = 0.01
beste_afwijking = gemiddelde_afwijking(0.01)
for duizendste in range(11, 60):
    factor = duizendste / 1000
    afwijking = gemiddelde_afwijking(factor)
    if afwijking < beste_afwijking:
        beste_factor = factor
        beste_afwijking = afwijking
print(beste_factor, round(beste_afwijking, 2))
```

Uitvoer: `0.027 0.57`.

## Opdracht 6 (vwo)

- **a.** (T1) P: (1 + 1 + 1 + 1) : 4 = 1. Q: (0 + 0 + 0 + 4) : 4 = 1. Dezelfde gemiddelde afwijking.
- **b.** (T1) P: (1 + 1 + 1 + 1) : 4 = 1. Q: (0 + 0 + 0 + 16) : 4 = 4.
- **c.** (I) Q heeft een uitschieter (4). De kwadraten maken die zichtbaar: 4 tegen 1. Een gemiddelde van afstanden laat het verschil niet zien.
- **d.** (I) Bijvoorbeeld een brug, een medicijn of een vliegtuigvleugel: één grote afwijking kan dan gevaarlijk zijn, ook als alle andere punten kloppen.

## Opdracht 7 (extra)

- **a.** (T2) 0,039, met een gemiddelde afwijking van 0,28 graden (0,040 geeft 0,37).
- **b.** (T2) Eigen antwoord. Een factor tussen 0,02 en 0,04 is realistisch voor thee in een mok. Een afwijking van meer dan 3 graden na afstellen wijst meestal op een invoerfout: een meting in de verkeerde volgorde, of een kamer die niet 20 graden is.

- **c.** (I) Nee. Elke meting apart vraagt een iets andere factor. Minuut 5 (80,0 graden) past bij een factor van 0,0304, minuut 60 (33,5 graden) bij 0,0271. Eén factor kan niet allebei zijn. De metingen schommelen ook en zijn afgerond op een halve graad. Een goed antwoord noemt twee metingen die een andere factor vragen.

## De controlemomenten

- **Slide 2 (ophaalvraag):** B (87,9). **Slide 6 (moment 1):** −3. **Slide 8 (moment 2):** C. **Slide 10 (moment 3):** A, want (2 + 1 + 1 + 4 + 2) : 5 = 2. **Slide 11 (moment 4):** nee. **Slide 14 (moment 5):** D. **Moment 6 (slide 16):** 2,2.
- De betekenis van foute antwoorden staat in het lesplan.

## Exit-ticket

1. (T1) 1, −3, 2, 0: (1 + 3 + 2 + 0) : 4 = 1,5 (doel 1). Veelgemaakte antwoorden: 0 of 0,0 (plus en min opgeheven: 1 − 3 + 2 + 0 = 0) en 6 (vergeten te delen).
2. (T2) Een waarde tussen 0,025 en 0,030 (bijvoorbeeld 0,027 of 0,028), want de laagste afwijking zit bij 0,025 en 0,030 is maar weinig slechter (doel 2). Ook goed: "kleiner dan 0,030 en groter dan 0,020". Veelgemaakte antwoorden: 0,035 of hoger (de verkeerde kant op) en 0,025 (de beste uit de tabel, zonder te zoeken).
3. (I) Een model dat je hebt afgesteld, past bij de metingen die je ervoor gebruikte. Om te weten of het ook klopt, vergelijk je het met nieuwe metingen die het model niet kende (doel 3). Veelgemaakte antwoorden: "om zeker te zijn" of "voor de volledigheid" (zonder het verschil tussen oude en nieuwe metingen).

## Wat er achter de getallen zit (voor de docent)

- De metingen zijn gemaakt als `20 + 70 e^(−0,024 t) − 5 (1 − e^(−0,15 t)) e^(−0,012 t)` plus een kleine toevallige afwijking tot ongeveer 0,7 graden, afgerond op een halve graad. Het model is een exponentiële afname, benaderd met stapjes van een minuut, en past daar bijna perfect bij (0,57 graden met factor = 0,027). Een model dat nooit een afwijking heeft, bestaat niet; dat is wat de leerlingen moeten zien.
- De metingen laten toevallig zien dat het model, met een stijve factor, in het begin iets te hoog en later iets te laag zit (zie de afwijkingen bij factor = 0,028: eerst +0,7, later tot −2,0). Dat is een patroon in de afwijkingen: het zegt dat het model iets mist. In deze les komt dat alleen voor bij het glas (opdracht 4).
- De glas-metingen zijn gemaakt met factor = 0,040 en kleine toevallige afwijkingen. Daarom ligt de beste factor (0,039) zo dicht bij 0,040.
