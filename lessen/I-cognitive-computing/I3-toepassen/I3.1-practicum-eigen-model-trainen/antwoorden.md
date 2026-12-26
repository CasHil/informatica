# Antwoorden I3.1: Practicum: je eigen AI-model trainen

Alle uitvoer is gemeten met Python en de bestanden `voorbeelden.txt` (zes tekeningen) en `test_voorbeeld.txt` (twaalf tekeningen). De tekeningen van leerlingen verschillen, dus hun scores ook.

## De oplossing van `voorspel` (stap 3, T1)

```python
def voorspel(gewichten, bias, pixels):
    som = bias
    for i in range(AANTAL):
        som = som + gewichten[i] * pixels[i]
    return 1 / (1 + math.exp(-som))
```

Het hele werkende programma staat in [`leer_compleet.py`](uitwerking/leer_compleet.py). Wil je het draaien, zet het dan in dezelfde map als `voorbeelden.txt`. Zonder de lus (de leerlingversie) is `som` alleen de bias; het model geeft voor elke tekening hetzelfde getal terug. Op de zes startvoorbeelden scoort het dan 3 van 6 (50%), op `test_voorbeeld.txt` 6 van 12 (50%). Dat is wat je op het scherm ziet als `voorspel` nog niet klopt.

Veelgemaakte fouten:

- De lus staat buiten de functie of `return` staat in de lus: dan komt er maar één vakje in `som` of de functie stopt na het eerste vakje.
- `pixels[i]` weggelaten: `som = som + gewichten[i]` telt alle gewichten op, ook van witte vakjes. De score is laag en verandert nauwelijks.
- `range(25)` in plaats van `range(AANTAL)`: werkt, maar doet het alleen voor een raster van 5 bij 5.

## Deel 1: stap 4 (T1)

Met `voorbeelden.txt` (zes tekeningen) en `RONDES = 200`, `LEERSNELHEID = 0.1`:

```text
trainingsdata: 6 voorbeelden, letters ['L', 'T']
ronde   1: gemiddelde fout 0.433
ronde  50: gemiddelde fout 0.010
ronde 100: gemiddelde fout 0.005
ronde 150: gemiddelde fout 0.003
ronde 200: gemiddelde fout 0.002
gewichten per vakje:
    0.29   0.84   0.84   0.84   0.84
   -0.89   0.24   0.84   0.24   0.00
   -0.89   0.00   0.84   0.00   0.00
   -0.89  -0.25   0.84   0.00   0.00
   -0.89  -0.89  -0.33  -0.89  -0.56
bias: -0.05
trainingsdata: 6 van 6 goed (100%)
```

| | antwoord |
| --- | --- |
| Gemiddelde fout in de laatste ronde | 0,002 (onder de 0,01) |
| Score op de trainingsdata | 6 van 6, 100% |
| Hoogste gewicht | 0,84, in de bovenste rij (vakje 2 tot en met 5) en in de middelste kolom |
| Laagste gewicht | -0,89, in de linkerkolom (rij 2 tot en met 5) en in de onderste rij (vakje 1, 2 en 4) |

Met meer eigen tekeningen verandert het raster een beetje. Nakijken per tweetal: het hoogste gewicht zit meestal op een plek die bij veel T's zwart is en bij weinig of geen L's; bij het laagste gewicht is het omgekeerd. Dat zegt of het model het patroon vond.

Mijlpaal 1: minstens zes voorbeelden per letter, vier van de leerling zelf, geen foutmelding. Mijlpaal 2: `voorspel` is zelf geschreven; 100% op de trainingsdata. Is het minder dan 100%, dan kan het kloppen: twee tekeningen die op elkaar lijken maar een andere letter hebben (een T met een heel korte balk lijkt op een kruis), het model heeft dan te weinig om ze te scheiden. Het tweetal moet de tekeningen laten zien.

## Deel 2

**Stap 6** (T1), met `test_voorbeeld.txt` als `test.txt` en het model van de zes startvoorbeelden:

```text
trainingsdata: 6 van 6 goed (100%)
  fout: dit was een L, het model zegt T (zekerheid 0.67)
    .....
    ..#..
    ..#..
    ..#..
    ..###
testdata: 11 van 12 goed (92%)
```

| | antwoord |
| --- | --- |
| Score op eigen trainingsdata | 100% |
| Score op de testdata (tekeningen van het andere tweetal) | 92% (11 van 12) met het reservebestand; met tekeningen van een ander tweetal vaak tussen 70% en 100% |
| Welke gaat fout? | Een L die in de middelste kolom staat, niet in de linkerkolom |

**Stap 7** (I). Voor de fout hierboven: de vakjes in de middelste kolom (kolom 3) hebben een positief gewicht (0,84), want elke T uit de trainingsdata had daar een stam. Het model tekent geen vorm: het telt zwarte vakjes. Een L in de middelste kolom lijkt voor het model op een T. Het had dit niet kunnen weten omdat alle L's in de trainingsdata links stonden: er was geen voorbeeld waarin een L ergens anders stond. Een goed leerlingantwoord noemt de plek van het vakje en het woord "voorbeelden" of "nooit gezien".

**Stap 8** (T2). Op het reservebestand veranderde de score niet door `LEERSNELHEID` (0,01, 0,1, 0,5) of `RONDES` (2, 20, 200, 2000): steeds 6 van 6 op de trainingsdata en 11 van 12 op de testdata. Dat is het belangrijkste resultaat: het gaat niet om de instelling maar om de voorbeelden. Met vier extra tekeningen (twee L's in de middelste kolom en twee verschoven T's) werd het 12 van 12. Let op: een van die L's is dezelfde tekening als de fout in de test. Dan is de test niet meer eerlijk, want het model heeft het antwoord al gezien. Goed om in de klas te bespreken. Een eerlijke test gebruikt tekeningen die het model niet zag.

Een tweetal dat `LEERSNELHEID` op 0.5 zet of `RONDES` op 20 ziet soms wel een andere score; de uitkomst hangt van de eigen tekeningen af. Reken het goed als het tweetal meet en een eerlijke zin schrijft.

## Een verwarringstabel (vwo, T2)

```python
def verwarring(gewichten, bias, voorbeelden, letters):
    tel = {}
    for pixels, letter in voorbeelden:
        p = voorspel(gewichten, bias, pixels)
        gok = letters[1] if p > 0.5 else letters[0]
        sleutel = (letter, gok)
        if sleutel not in tel:
            tel[sleutel] = 0
        tel[sleutel] = tel[sleutel] + 1
    print("            model zegt L   model zegt T")
    for echt in letters:
        print(f"het was {echt}  {tel.get((echt, letters[0]), 0):8d} {tel.get((echt, letters[1]), 0):14d}")
```

Uitvoer met `test_voorbeeld.txt`:

```text
            model zegt L   model zegt T
het was L         5              1
het was T         0              6
```

De enige fout is een L die voor een T werd aangezien. Het model herkent T's beter dan L's: dat past bij trainingsdata waarin alle L's links stonden.

## Twee andere letters (T2)

O en X: de verschillen zijn groter (een O heeft een ring van zwarte vakjes, een X twee diagonalen), dus de score is meestal hoger. Het model heeft nog steeds geen idee van vorm: een O die verschoven staat, is voor het model een andere tekening. Eigen antwoord; kijk of het tweetal meet en een reden noemt.

## Fop je model (extra)

**a.** (T2) Bijvoorbeeld een kleine T linksonder: twee lege regels, dan `###..`, `.#...` en `.#...`. Het model van de zes startvoorbeelden zegt dan L.

**b.** (I) De zwarte vakjes liggen waar het model negatieve gewichten heeft, links en onderaan. Het model telt zwarte vakjes per plek en kent de vorm niet.

**c.** (I) Alleen als er van elke plek en grootte voorbeelden zijn. Zelfs dan is het niet zeker: een model met één neuron geeft elk vakje maar één gewicht, voor alle plekken van de T samen.

## Reflectieformulier

1. (R, doel 1) Tekeningen van T en L, elk met de letter erboven. Beide letters moeten erin: het model leert door te vergelijken; heeft het alleen T's, dan is "altijd T" al 100% goed en leert het niets. Veelgemaakt: "zodat er genoeg tekeningen zijn" (telt alleen aantal, niet de letters), of alleen de eigen tekeningen noemen en de letters vergeten.
2. (I, doel 2) Het model is overfit op de eigen tekeningen (de trainingsdata); op andermans tekeningen (testdata) zie je hoe goed het ook nieuwe voorbeelden aankan. Een goed antwoord noemt "nieuwe voorbeelden" of "testdata" en een reden voor het verschil, zoals te weinig of te gelijke tekeningen. Is het verschil klein, dan is "geen overfit, want beide scores zijn hoog" goed. Veelgemaakt: "het model is slecht" of "het model rekent fout" (de leerling zoekt de fout in de code in plaats van in de voorbeelden), of "de buren tekenen slecht".
3. (I, doel 3) Een vakje met een hoog positief gewicht dat bij de fout hoort, of een vakje dat alleen in de trainingsdata zwart was. Een antwoord met rij en kolom is sterk. Veelgemaakt: "het model is dom" zonder vakje, of het gewicht noemen zonder te zeggen waarom het bij de fout hoort.
4. Eigen antwoord (geen label).

## Wisbordvragen

Voorkennis (R): B. Traceervraag (T1): `som` is 3 (2 keer 1 plus 3 keer 0 plus 1 keer 1); veelgemaakt: 6 (alle gewichten opgeteld, `pixels[i]` vergeten). Controle 1 (T1): A (het gewicht gaat omhoog: min 0,1 keer min 0,9 keer 1 is plus 0,09); veelgemaakt: B (omlaag), C (blijft gelijk) of D (wordt nul). Controle 2 (T2): C; veelgemaakt: A (perfect), B (rekent fout) of D (buren tekenen slecht).
