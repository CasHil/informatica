# Antwoorden G1.5: Heuristieken: snel een oplossing die goed genoeg is

Alle getallen zijn met Python nagerekend (`rondes.py`). Sommen met de afstandstabel (op één decimaal afgerond) kunnen 0,1 tot 0,2 afwijken van de exacte lengte; reken dat goed.

## Opdracht 1

Geen vast antwoord. De beste van alle 20 160 rondes is A, C, G, E, B, F, I, H, D (terug naar A), met lengte 21,8. Leerlingen vinden meestal 22 tot 26; wie lijnen laat kruisen, zit vaak boven de 28. Vraag naar de regel die ze volgden ("steeds het dichtstbij", "geen kruisingen").

## Opdracht 2

**a.** Tent 2,25; slaapzak 2,33; kookset 2,50; eten 2,67; waterfles 3,00; regenjas 4,00; camera 5,00; boek 1,50.

**b.** Op volgorde: camera, regenjas, waterfles, eten en kookset. De slaapzak past daarna niet meer (12 kilo), de tent niet (13) en het boek niet (11).

**c.** 9 kilo en 5 + 4 + 6 + 8 + 5 = 28 punten.

**d.** 28 ÷ 30 ≈ 0,93: 93% van het beste.

Veelgemaakte fout: stoppen bij het eerste voorwerp dat niet past. De regel loopt door tot het laatste voorwerp; hier past daarna toevallig niets meer.

## Opdracht 3

**a.** E, G, B, F, I, H, D, A, C (terug naar E). Per stap: G 1,0; B 3,2; F 2,2; I 3,0; H 3,2; D 1,0; A 3,2; C 1,0.

**b.** Exact 22,7; met de tabel 22,8 (de terugweg C naar E is 5,0). Allebei goed.

**c.** (22,7 − 21,8) ÷ 21,8 ≈ 0,04: ongeveer 4% langer. Met de tabelsom 5%; ook goed.

**d.** Exact 30,5; met de tabel 30,6.

**e.** (30,5 − 21,8) ÷ 21,8 ≈ 0,40: ongeveer 40% langer. Dezelfde regel geeft vanaf een andere stad een heel andere uitkomst: de regel geeft geen garantie.

## Opdracht 4

**a.**

| Uitkomst | Antwoord |
| --- | --- |
| rugzak, 24 van 30 | 24 ÷ 30 = 0,80: 80% van het beste |
| route, 28,3 tegenover 21,8 | (28,3 − 21,8) ÷ 21,8 ≈ 0,30: 30% langer dan het beste |

Bij de rugzak zijn meer punten beter, dus "van het beste". Bij de route is korter beter, dus "langer dan". Veelgemaakte fout: (30 − 24) ÷ 24 = 25%. Die leerling deelt door de uitkomst in plaats van door het beste.

**b.** Vergelijk met de beste route die je kent. Probeer meer regels, meer beginsteden of meer verbeterstappen, en neem de kortste. Dan kun je zeggen: "minstens zo goed als dit".

## Opdracht 5

**a.** H, D, A, C, G, E, I, F, B (terug naar H).

**b.** 28,2 (exact 28,18).

**c.** H, D, A, C, G, E, F, I, B (terug naar H), lengte 28,1 (exact 28,08).

**d.** Nee, er kruist niets meer.

**e.** (28,1 − 21,8) ÷ 21,8 ≈ 0,29: 29% langer.

**f.** Een route zonder kruisingen hoeft niet de beste te zijn. "Geen kruisingen meer" betekent alleen dat deze verbeterstap niets meer oplevert. Een andere beginstad of een andere soort ruil kan nog beter zijn.

Ruilt een leerling eerst het andere kruisende paar (E–I en F–B), dan is de tussenroute H, D, A, C, B, I, F, E, G (terug naar H), lengte 30,4. Na het weghalen van de kruising tussen C–B en G–H komt dezelfde eindroute uit: H, D, A, C, G, E, F, I, B (terug naar H), lengte 28,1. Dat is goed, zolang er geen kruising overblijft en de lengtes kloppen.

## Opdracht 6 (vwo)

**a.** Per kilo: X 1,67; Y en Z 1,6. De regel neemt X (6 kilo). Y past er daarna niet meer bij (11 kilo). Uitkomst: alleen X, 10 punten.

**b.** Y en Z: 10 kilo, 16 punten.

**c.** 10 ÷ 16 ≈ 0,63: ongeveer 63% van het beste. Een heuristiek kan dus ver naast het beste zitten, zonder dat je dat aan de regel ziet.

**d.** 10⁶ ÷ 10⁹ = 0,001 seconde. De regel is n × n, polynomiaal: haalbaar.

**e.** 3,1 × 10²³ ÷ 10⁹ = 3,1 × 10¹⁴ seconden. Gedeeld door 3 × 10⁷ is dat ongeveer 10⁷ jaar: ruim tien miljoen jaar.

## Klaar? (slide 17)

(I) Bijvoorbeeld: maximaal 10 kg, A weegt 1 kg en is 3 punten, B weegt 10 kg en is 20 punten. De regel punten per kilo pakt A, daarna past B niet meer. Dat is 3 van de 20 punten.

## Opdracht 7

**a.** Verwacht uit de les: 28,3, 21,8 en 30 procent. Het programma print `gulzig: ACBFIHDGE 28.3`, `beste:  ACGEBFIHD 21.8` en `de gulzige route is 30 procent langer`. Dat klopt met de les.

**b.** Bijvoorbeeld:

```python
for begin in steden:
    route = gulzige_route(begin)
    print(begin, round(lengte(route), 1))
```

Uitvoer: A 28.3, B 21.8, C 21.8, D 21.8, E 22.7, F 21.8, G 21.8, H 30.5, I 21.8. De kortste is 21,8, vanaf B, C, D, F, G of I.

**c.** Bij zes van de negen beginsteden.

**d.** Maak de gulzige route vanaf elke stad en neem de kortste. Dat is n keer zoveel werk: bij 20 steden 20 × 380 = 7600 afstanden, nog steeds weinig. Het blijft een heuristiek: een garantie krijg je er niet mee.

**e.** (extra) Er zijn meer oplossingen. Bijvoorbeeld `"E": [4, 4]`. De beste ronde is dan 22,0. De gulzige rondes zijn dan 25,7 tot 30,1: ook de kortste, vanaf H, is ongeveer 17% te lang. Controleer een andere oplossing door het programma te draaien: elke beginstad moet langer zijn dan de beste.

## Exit-ticket

1. Naar I, op 3,2 (doel 1). Wie D kiest, vergeet dat D al bezocht is. Wie F of B kiest, kijkt niet naar de kleinste afstand.
2. 34 ÷ 40 = 0,85: 85% van het beste (doel 2). Veelgemaakte antwoorden: 6 of 15% (rekent met het verschil) en 118% (deelt andersom).
3. De route wordt korter. Je stopt als geen enkele ruil de route nog korter maakt (doel 3). Dat betekent niet dat de route de beste is.
