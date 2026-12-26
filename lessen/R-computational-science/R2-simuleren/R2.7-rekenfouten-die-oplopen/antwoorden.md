# Antwoorden R2.7: Afrondingsfouten die oplopen

Alle uitkomsten zijn nagerekend met Python 3.15.

## Exit-ticket

1. (T1) Schrijf de regel die de afwijking van `som` ten opzichte van 100000.0 uitrekent. Doel 1. Goed: `abs(som - 100000.0)`. Veelgemaakte fouten: `som - 100000.0` zonder `abs` (kan negatief zijn), of `som == 100000.0` (een vergelijking, geen afwijking).
2. (T2) Waarom draait `while t < 0.8` met tijdstap 0,1 negen keer? Doel 2. Goed: de som wordt elke ronde afgerond, en na 8 ronden is `t` 0.7999999999999999, kleiner dan 0,8. Veelgemaakte fouten: "kommagetallen zijn onnauwkeurig" (het oplopen ontbreekt), of "acht keer, want 0,8 gedeeld door 0,1" (rekent op papier).
3. (T2) Herschrijf die lus met een stapteller. Doel 3. Goed: `for stap in range(round(0.8 / 0.1))` met `t = (stap + 1) * 0.1`. Veelgemaakte fouten: `int` in plaats van `round` (kapt af), of `while t != 0.8` (de lus stopt dan niet).

## Opdracht 1

**a.** (T1) Na ronde 8 is `t` 0.7999999999999999. Dat is kleiner dan 0.8, dus er komt een negende ronde. Na ronde 9 is `t < 0.8` niet meer waar. De lus draait **9** keer (op papier 8).

**b.** (T1) Na ronde 9 is `t` 0.8999999999999999, kleiner dan 0.9, dus er komt een tiende ronde. De lus draait **10** keer (op papier 9).

**c.** (T1) Na ronde 5 is `t` precies 0.5, dus de lus draait **5** keer, zoals op papier. Het gaat dus soms goed, maar je weet niet van tevoren wanneer.

## Opdracht 2

**a.** (T1) De afwijking is niet nul: `som` is 9.99999999999998 en de afwijking is ongeveer 1.95e-14. Wie 0 voorspelt, rekent met getallen op papier.

**b.** (T1)

| aantal stappen | som | afwijking |
| --- | --- | --- |
| 100 | 9.99999999999998 | 1.9539925233402755e-14 |
| 10 000 | 1000.0000000001588 | 1.588205122970976e-10 |
| 1 000 000 | 100000.00000133288 | 1.3328826753422618e-06 |

**c.** (T2) Van 100 naar 10 000 stappen gaat de afwijking van 2e-14 naar 1,6e-10: ongeveer 8000 keer zo groot. Van 10 000 naar 1 000 000 gaat hij van 1,6e-10 naar 1,3e-6: ongeveer 8400 keer zo groot.

**d.** (T2) Ongeveer. 100 keer zoveel stappen is twee keer tien keer zoveel, dus volgens de regel twee keer honderd keer zoveel fout: 10 000 keer. Hier is het 8000 tot 8400 keer. De regel is een ruwe vuistregel: de factor schommelt.

**e.** (T2) Voorspelling ongeveer 1e-2: 100 keer zoveel stappen geeft ongeveer 10 000 keer zoveel fout, en 1,3e-6 keer 10 000 is ongeveer 1e-2. Uitkomst: `som` is 9999999.98112945, de afwijking is 0.0188... (1,9e-2). Het programma doet er een paar seconden over.

## Opdracht 3

**a.** (T2) Uitvoer:

```text
0.8 9 verwacht 8
0.9 10 verwacht 9
1.0 11 verwacht 10
1.1 12 verwacht 11
```

Alleen deze vier grenzen gaan fout; bij de andere zestien klopt het toevallig. Daarom zie je de fout niet als je maar een paar grenzen test.

**b.** (T1) Er wordt niets geprint.

**c.** (T2) `round(grens / 0.1)` geeft altijd het juiste hele getal, ook als `grens / 0.1` net onder of boven dat getal uitkomt (bijvoorbeeld 2.9999999999999996 bij 0.3). Met hele getallen tel je zonder afrondfout.

**d.** (I) Na ronde 10 is `t` 0.9999999999999999 en na ronde 11 is het 1.0999999999999999: `t` slaat 1.0 over. Dus `t != 1.0` blijft waar en zonder noodrem stopt de lus nooit. Met de noodrem stopt hij na 20 ronden. Een `while t != grens` is dus gevaarlijk met kommagetallen.

## Opdracht 4

**a.** (T1) De lus doet **11** ronden. De bal valt 5,39 m (Python laat 5.3900000000000015 zien).

**b.** (T2) Met `for` en `round(1.0 / dt)` doet de lus 10 ronden en valt de bal 4,41 m (4.410000000000001).

**c.** (T1) 4,41 m: dat is de afstand uit R1.3 bij 10 stappen.

**d.** (T1) 5,39 − 4,41 = 0,98 m, bijna 1 meter. Dat is 0,98 / 4,41, ongeveer 22% van de afstand van b, door één ronde te veel. Ook 4,41 is niet de echte 4,9 m van een vrije val, want de tijdstap van 0,1 seconde geeft zelf een fout (R1.3). Dat is een ander soort fout dan een afrondfout; deze les behandelt hem niet.

## Opdracht 5 (extra)

**a.** (T1) `sum([0.1] * 10)` geeft 1.0 op Python 3.12 en nieuwer, en 0.9999999999999999 op 3.11 en ouder: vanaf 3.12 vangt `sum` de afrondfouten op. `math.fsum` geeft op elke versie 1.0. De lus geeft op elke versie 0.9999999999999999. `fsum` rekent de fouten onderweg weg, de gewone lus niet.

**b.** (T1) Je verwacht 10000000000001000.0. Python print `1e+16`: elke stap van 1.0 is verloren.

**c.** (T2) Een kommagetal bewaart ongeveer 16 cijfers. Bij 10 000 000 000 000 000 is het kleinste stapje al 2, dus 1.0 erbij wordt teruggerond naar hetzelfde getal. In een simulatie verdwijnen zulke kleine stapjes, en lijkt het resultaat stil te staan.

**d.** (T1) `2.0 ** 53 + 1.0 == 2.0 ** 53` is `True` en `2.0 ** 52 + 1.0 == 2.0 ** 52` is `False`. Vanaf 2⁵³ (9007199254740992) gaat een stap van 1.0 verloren.

**e.** (I) Boven 2⁵³ zijn alle 53 cijfers nodig voor het grote getal. Er is geen cijfer meer over voor een eentje op de laatste plaats, dus de 1.0 valt weg bij het afronden.

## Opdracht 6

Uitvoer:

```text
0.5 2 2
0.25 4 4
0.2 5 5
0.1 11 10
0.05 20 20
0.02 50 50
0.01 100 100
0.001 1000 1000
```

**a.** (T1) Alleen bij dt = 0,1: 11 ronden in plaats van 10.

**b.** (I) Een half en een kwart zijn precies een kaart van C4.3. De computer bewaart ze precies, dus er is geen afrondfout die kan oplopen. Dat 0,2 hier goed gaat, is toeval: vijf keer 0.2 optellen geeft precies 1.0.

**c.** (T1) Nee: bij dt = 0,01 is `t` na de lus 1.0000000000000007.

**d.** (I) Groter: 7e-16, tegen 1,1e-16 na 10 stappen van 0,1. Toch klopt het aantal ronden, want `t` komt net boven 1.0 uit in plaats van eronder. Meer stappen maken de fout groter, maar of je een ronde te veel krijgt, hangt af van de kant waar de fout op valt.

## Opdracht 7 (extra)

(I) Van 1 tot en met 30 gaat het fout bij n = 6, 7, 10, 13, 14, 15, 19, 22, 23, 24, 26, 27, 28, 29 en 30. Een simpele regel is er niet. Een goed antwoord zegt dat het afhangt van de kant waar de opgetelde afrondfout uitkomt: net onder 1.0 geeft een ronde te veel.

```python
for n in range(1, 31):
    t = 0.0
    ronden = 0
    while t < 1.0:
        t = t + 1 / n
        ronden = ronden + 1
    if ronden != n:
        print(n, ronden)
```
