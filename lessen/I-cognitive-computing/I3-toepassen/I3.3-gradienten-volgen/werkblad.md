# Werkblad I3.3: Gradiënten volgen

Naam: ............................................  Klas: ..............

**Hulpkaart.** Zit je vast? Vraag jezelf: Wat moet ik doen? Klopt mijn aanpak tot nu toe? Heb ik mijn antwoord gecontroleerd? Wat doe ik de volgende keer anders?

## Opdracht 1: dalen in de mist

De fout hangt af van één knop *a* (de andere knop *b* staat vast op 2,7). Je ziet de kromme niet. Elke meting geeft de fout bij *a* en bij *a* + 0,01. Doel: een fout onder 2,5, met zo weinig mogelijk metingen.

**a.** Wat is je volgende *a*, nadat je de helling hebt gezien? Schrijf de reden erbij.

| meting | a | fout bij a | fout bij a + 0,01 | helling | waarom deze volgende a? |
| --- | --- | --- | --- | --- | --- |
| 1 | 0,00 | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

**b.** Hoeveel metingen had de klas nodig? ........ Alle waarden van 0 tot 2 in stapjes van 0,01 zouden 201 metingen kosten.

**c.** Schrijf in één zin hoe je kiest hoe ver je gaat:

.............................................................................................

## Opdracht 2: drie stappen na elkaar (samen)

Recept per stap:

- helling = (fout bij a + 0,01 min fout bij a) gedeeld door 0,01
- stap = min stapgrootte maal helling
- nieuwe a = a plus stap

Stapgrootte 0,002. Rond a af op twee decimalen.

| a | fout bij a | fout bij a + 0,01 | helling | stap | nieuwe a |
| --- | --- | --- | --- | --- | --- |
| 1,50 | 131,12 | 134,38 | 326 | −0,652 | 0,85 |
| 0,85 | 6,45 | 7,06 | | | |
| 0,73 | 2,28 | 2,41 | | | |

## Opdracht 3: de stapgrootte

Je staat op *a* = 0,20. De fout is 54,16 en de fout bij 0,21 is 52,12.

**a.** Wat is de helling? ........

**b.** Neem stapgrootte 0,002. Wat is de nieuwe *a*? ........ De fout daar is 3,99. Is dat beter of slechter dan 54,16? ........

**c.** Neem nu stapgrootte 0,01. Wat is de nieuwe *a*? ........ De fout daar is 482,89. Is dat beter of slechter? ........

**d.** Leg in één zin uit wat er misgaat bij 0,01.

.............................................................................................

## Opdracht 4: twee knoppen

Begin bij *a* = 0 en *b* = 0. De fout is 299,00. Er zijn twee metingen gedaan:

- fout bij *a* = 0,01 en *b* = 0: 294,20
- fout bij *a* = 0 en *b* = 0,01: 298,06

Stapgrootte 0,002.

**a.** Helling van *a*: ........  Helling van *b*: ........

**b.** Nieuwe *a*: ........  Nieuwe *b*: ........ (twee decimalen)

**c.** De fout bij de nieuwe *a* en *b* is 19,85. Hoeveel is de fout gedaald?

.............................................................................................

**d.** Welke knop heeft de steilste helling? Verklaar dat met wat je weet over de punten (hoge uren geven grotere verschillen).

.............................................................................................

## Opdracht 5 (verdieping): de helling uit een formule

Eén leerling oefent 3 uur en haalt een 4. Het model is *a* = 1 en *b* = 2, dus het voorspelt 1 · 3 + 2 = 5. De fout van dit ene voorbeeld is (voorspeld min echt) in het kwadraat.

**a.** Bereken de fout bij *a* = 1 en bij *a* = 1,01 (en *b* = 2). Wat is de helling van *a*, gemeten?

fout bij 1: ........  fout bij 1,01: ........  helling: ........

**b.** Bereken nu 2 maal (voorspeld min echt) maal uren, met de getallen van dit voorbeeld. Wat valt je op?

.............................................................................................

**c.** (Huiswerk) Doe a en b ook voor *b*: meet de helling bij *b* = 2,01 en vergelijk met 2 maal (voorspeld min echt) maal 1.

.............................................................................................

**d.** (Huiswerk) In I3.1 stelde je een gewicht bij met: gewicht min leersnelheid maal fout maal invoer. Welk getal uit deze opdracht lijkt daarop, en waarom hoefde je in I3.1 niets te meten?

.............................................................................................

## Opdracht 6: Python (huiswerk)

Maak een bestand `daal.py` en voer het uit.

```python
UREN = [1, 2, 3, 4, 5, 6, 7, 8]
CIJFERS = [3.5, 4.5, 4.0, 6.0, 6.5, 6.0, 8.0, 8.5]


def fout(a, b):
    totaal = 0
    for i in range(len(UREN)):
        verschil = a * UREN[i] + b - CIJFERS[i]
        totaal = totaal + verschil * verschil
    return totaal


def daal(stap, rondes):
    a = 0
    b = 0
    h = 0.001
    for ronde in range(rondes):
        f = fout(a, b)
        helling_a = (fout(a + h, b) - f) / h
        helling_b = (fout(a, b + h) - f) / h
        a = a - stap * helling_a
        b = b - stap * helling_b
    return a, b


a, b = daal(0.002, 1000)
print(round(a, 3), round(b, 3), round(fout(a, b), 3))
```

**a (uitleggen).** Voer het uit. Wat zijn *a*, *b* en de fout? Vergelijk met de beste lijn uit I2.2.

**b (uitleggen).** Verander `0.002` in `0.0005` en in `0.005`. Wat gebeurt er met de fout? Verklaar dat met slide 12.

**c (schrijven).** Hoeveel rondes zijn nodig voordat de fout onder 2,3 komt (stapgrootte 0,002)? Pas `daal` aan: laat `daal` na elke ronde `fout(a, b)` testen en stop met `print(ronde + 1)` als de fout onder 2,3 komt.

**d (uitleggen).** (Verdieping) Elke ronde roept `fout` drie keer aan. Hoeveel aanroepen kost deze methode tot de fout onder 2,3 is? De toevalslus van I2.4 deed er 200 voor een fout van 2,16. Wat valt je op bij twee knoppen?

**e (uitleggen).** (Verdieping) Een netwerk met 9 knoppen, elk met 7 standen: hoeveel lijnen kost alles proberen? Hoeveel aanroepen kost deze methode bij 9 knoppen en 1000 rondes? Welke methode kies je bij een miljoen knoppen, en waarom komt er toch een andere methode bij (zie slide 16)?
