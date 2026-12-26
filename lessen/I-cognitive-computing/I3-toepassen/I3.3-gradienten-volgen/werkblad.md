# Werkblad I3.3: Gradiënten: hoe een AI-model zichzelf verbetert

Naam: ............................................  Klas: ..............

## Opdracht 1: zoek het dal in de mist

De fout hangt af van één knop *a*. De andere knop, *b*, staat vast op 2,7. Je ziet de kromme van de fout niet. De docent meet voor de klas: bij elke *a* krijg je de fout bij *a* en bij *a* + 0,01, en de helling. Het doel is een fout onder 2,5, met zo weinig mogelijk metingen.

**a.** Vul na elke meting de tabel in. Kies dan je volgende *a* en schrijf erbij waarom.

| meting | a | fout bij a | fout bij a + 0,01 | helling | waarom deze volgende a? |
| --- | --- | --- | --- | --- | --- |
| 1 | 0,00 | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

**b.** Hoeveel metingen had de klas nodig? ........

Alle waarden van 0 tot 2 in stapjes van 0,01 proberen kost 201 metingen.

**c.** Schrijf in één zin hoe je kiest hoe ver je stapt.

.............................................................................................

## Opdracht 2: zet drie stappen na elkaar

> **Recept voor één stap.**
>
> - helling = (fout bij a + 0,01 min fout bij a) gedeeld door 0,01
> - stap = min stapgrootte maal helling
> - nieuwe a = a plus stap

De stapgrootte is 0,002. Rond de nieuwe *a* af op twee decimalen. Rij 1 is al ingevuld. Vul rij 2 en 3 in.

| a | fout bij a | fout bij a + 0,01 | helling | stap | nieuwe a |
| --- | --- | --- | --- | --- | --- |
| 1,50 | 131,12 | 134,38 | 326 | −0,652 | 0,85 |
| 0,85 | 6,45 | 7,06 | | | |
| 0,73 | 2,28 | 2,41 | | | |

## Opdracht 3: vergelijk twee stapgroottes

Je staat op *a* = 0,20. De fout is daar 54,16. Bij *a* = 0,21 is de fout 52,12.

**a.** Bereken de helling. ........

**b.** Neem stapgrootte 0,002. Bereken de nieuwe *a*. ........

De fout is daar 3,99. Is dat beter of slechter dan 54,16? ........

**c.** Neem nu stapgrootte 0,01. Bereken de nieuwe *a*. ........

De fout is daar 482,89. Is dat beter of slechter dan 54,16? ........

**d.** Leg in één zin uit wat er misgaat bij stapgrootte 0,01.

.............................................................................................

## Opdracht 4: zet een stap met twee knoppen

Je begint bij *a* = 0 en *b* = 0. De fout is daar 299,00. Er zijn nog twee metingen gedaan:

- fout bij *a* = 0,01 en *b* = 0: 294,20
- fout bij *a* = 0 en *b* = 0,01: 298,06

De stapgrootte is 0,002.

**a.** Bereken de helling van *a* en de helling van *b*.

Helling van *a*: ........  Helling van *b*: ........

**b.** Bereken de nieuwe *a* en de nieuwe *b*, op twee decimalen.

Nieuwe *a*: ........  Nieuwe *b*: ........

**c.** De fout bij de nieuwe *a* en *b* is 19,85. Hoeveel is de fout gedaald?

.............................................................................................

**d.** Welke knop heeft de steilste helling? Verklaar dat. Tip: *a* wordt vermenigvuldigd met de uren, *b* niet.

.............................................................................................

## Opdracht 5: bereken de helling met een formule (verdieping)

Eén leerling oefent 3 uur en haalt een 4. Het model heeft *a* = 1 en *b* = 2, dus het voorspelt 1 · 3 + 2 = 5. De fout van dit ene voorbeeld is (voorspeld min echt) in het kwadraat.

**a.** Bereken de fout bij *a* = 1 en bij *a* = 1,01, met *b* = 2. Bereken daarmee de helling van *a*.

fout bij 1: ........  fout bij 1,01: ........  helling: ........

**b.** Bereken nu 2 maal (voorspeld min echt) maal uren, met de getallen van dit voorbeeld. Vergelijk de uitkomst met de helling uit a.

.............................................................................................

**c.** Doe hetzelfde voor *b*. Meet de helling met de fout bij *b* = 2,01 en vergelijk die met 2 maal (voorspeld min echt) maal 1.

.............................................................................................

**d.** In het practicum met de T en de L stelde je een gewicht bij met: gewicht min leersnelheid maal fout maal invoer. Welke berekening uit deze opdracht lijkt daarop? Leg uit waarom je in dat practicum niets hoefde te meten.

.............................................................................................

## Opdracht 6: laat Python dalen

Maak een bestand `daal.py` met deze code, of vraag de docent om het bestand.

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

**a.** Voorspel eerst rond welke *a*, *b* en fout het programma uitkomt. Voer het daarna uit en vergelijk ze met de beste lijn die je eerder vond (lijn door de acht punten): *a* = 0,70, *b* = 2,71, fout 2,15.

**b.** Verander `0.002` in `0.0005` en daarna in `0.005`. Wat gebeurt er met de fout? Verklaar dat met wat je in opdracht 3 zag.

**c.** Hoeveel rondes zijn nodig voordat de fout onder 2,3 komt, met stapgrootte 0,002? Pas `daal` aan: test na elke ronde `fout(a, b)`. Komt de fout onder 2,3, print dan `ronde + 1` en stop.

**d.** (verdieping) Elke ronde roept `fout` drie keer aan. Hoeveel aanroepen kost deze methode tot de fout onder 2,3 is? De methode met toevalsstappen van eerder had 200 aanroepen nodig voor een fout van 2,16. Wat valt je op bij twee knoppen?

**e.** (verdieping) Een netwerk heeft 9 knoppen met elk 7 standen. Hoeveel lijnen kost het om alles te proberen (elke combinatie van standen is één lijn)? Hoeveel aanroepen kost deze methode bij 9 knoppen en 1000 rondes?

**f.** (verdieping) Hoeveel aanroepen per ronde kost deze methode bij een miljoen knoppen? Waarom is dat voor een echt netwerk nog steeds te veel?
