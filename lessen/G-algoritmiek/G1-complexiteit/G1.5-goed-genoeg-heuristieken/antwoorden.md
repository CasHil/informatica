# Antwoorden G1.5: Goed genoeg

Alle getallen zijn met Python nagerekend (`rondes.py`). Sommen met de afstandstabel (op één decimaal afgerond) kunnen 0,1 tot 0,2 afwijken van de exacte lengte; laat dat goed gaan.

## Opdracht 1

(T2) Geen vast antwoord. De beste ronde van alle 20 160 is A, C, G, E, B, F, I, H, D (terug naar A) met lengte 21,8 (tabel: 21,8). Leerlingen vinden meestal 22 tot 26. Wie in kruisende lijnen eindigt, zit boven de 28. Het gaat om wat ze deden: vraag naar de regel ("steeds het dichtstbij", "geen kruisingen").

## Opdracht 2

**2a.** (T1) Tent 2,25; slaapzak 2,33; kookset 2,5; eten 2,67; waterfles 3; regenjas 4; camera 5; boek 1,5.

**2b.** (T1) Op volgorde: camera (1 kg), regenjas (samen 2), waterfles (4), eten (7), kookset (9). Slaapzak past niet meer (12 kg), tent niet (13), boek niet (11). Samen 9 kg en 5 + 4 + 6 + 8 + 5 = 28 punten.

**2c.** (T1) 28 gedeeld door 30 is 0,93: 93% van het beste.

Veelgemaakte fouten: een leerling stopt bij het eerste voorwerp dat niet past (de slaapzak), terwijl een volgend voorwerp misschien nog wel past; hier is dat niet zo, maar de regel is "ga door tot het laatste voorwerp". Een leerling telt een gewicht verkeerd op en komt boven de 10 kilo.

## Opdracht 3

**3a.** (T1) E, G, B, F, I, H, D, A, C (terug naar E). Per stap: G (1,0), B (3,2), F (2,2), I (3,0), H (3,2), D (1,0), A (3,2), C (1,0).

**3b.** (T1) Exact 22,7. Met de tabel 22,8 (de terugweg C naar E is 5,0). Beide goed.

**3c.** (T1) (22,7 min 21,8) gedeeld door 21,8 is ongeveer 0,04: ongeveer 4% langer (met de tabelsom 5%, dat is ook goed).

**3d.** (T2) H, D, A, C, B, F, I, E, G, terug naar H: exact 30,5 (tabelsom 30,6). (30,5 min 21,8) gedeeld door 21,8 is ongeveer 0,40: ongeveer 40% langer. Zelfde regel, andere beginstad, heel andere uitkomst: de regel geeft geen garantie.

## Opdracht 4

| | Antwoord |
| --- | --- |
| a (T1) | 24 gedeeld door 30 is 0,80: 80% van het beste |
| b (T1) | 28 gedeeld door 30 is 0,93: 93% van het beste |
| c (T1) | (28,3 min 21,8) gedeeld door 21,8 is 0,30: 30% langer dan het beste |
| d (T1) | (30,5 min 21,8) gedeeld door 21,8 is 0,40: 40% langer dan het beste |

Bij a en b gaat het om een maximum (meer punten is beter), dus "van het beste"; bij c en d om een minimum (korter is beter), dus "langer dan". Fout: 30 min 24 gedeeld door 24 (25%): dat rekent met de verkeerde noemer.

**4b.** (I) Je weet het beste niet. Je vergelijkt met de beste die je kent: probeer meer regels, meer beginsteden of meer verbeterstappen en neem de kortste, en zeg dan "minstens zo goed als dit". (Vwo: er bestaan ook ondergrenzen waarmee je kunt bewijzen dat je route hooguit een bepaald percentage van het beste af zit, maar dat valt buiten deze les.)

## Opdracht 5

**5a.** (T1) De route H, D, A, C, G, E, I, F, B (terug naar H). Lengte 28,2 (exact 28,18).

**5b.** (T1) E–I en F–B kruisen. Na de ruil: H, D, A, C, G, E, F, I, B (terug naar H), lengte 28,1 (exact 28,08). Er is geen kruising meer.

**5c.** (I) Nee. 28,1 gedeeld door 21,8 is 1,29: 29% langer dan de beste. "Geen kruisingen meer" betekent dat de verbeterstap stopt, niet dat de route de beste is: deze route zit vast op een goede maar niet de beste oplossing. Een andere beginstad, of een andere soort ruil, kan meer opleveren (opdracht 7).

Als een leerling eerst het andere kruisende paar ruilt, komt hij op een andere tussenroute en een iets andere eindlengte. Dat is goed, zolang er geen kruising overblijft en hij de lengtes klopt.

## Opdracht 6 (vwo)

**6a.** (I) Per kilo: X 1,67, Y 1,6, Z 1,6. De regel neemt X (6 kg, 10 punten); Y past er niet meer bij (11 kg). Uitkomst 10 punten. De beste rugzak is Y en Z (10 kg, 16 punten). 10 gedeeld door 16 is 0,625: ongeveer 63% van het beste. Een heuristiek kan dus ver bij de beste vandaan zitten, zonder dat je het in de regel ziet.

**6b.** (T2) 1000 × 1000 = 10⁶ afstanden, gedeeld door 10⁹ per seconde: 0,001 seconde. Polynomiaal (n × n): haalbaar.

**6c.** (T2) 3,1 × 10²³ gedeeld door 10⁹ is 3,1 × 10¹⁴ seconden; gedeeld door 3 × 10⁷ is ongeveer 10⁷ jaar: ruim tien miljoen jaar. De gulzige regel bij 25 steden: 25 × 25 = 625 afstanden.

## Opdracht 7 (huiswerk)

**7a.** (T1) gulzig ACBFIHDGE, 28,3; beste ACGEBFIHD, 21,8; "de gulzige route is 30 procent langer".

**7b.** (T2) Voorbeeld van de lus onderaan het programma:

```python
for begin in steden:
    route = gulzige_route(begin)
    print(begin, round(lengte(route), 1))
```

De lengtes per beginstad: A 28,3; B 21,8; C 21,8; D 21,8; E 22,7; F 21,8; G 21,8; H 30,5; I 21,8. De kortste is 21,8 (zes beginsteden).

**7c.** (I) Zes van de negen beginsteden geven de beste ronde, A en H zijn de slechtste. Idee: loop de gulzige regel vanaf elke stad en neem de kortste. Dat is n keer zoveel werk (hier 9 keer, bij 20 steden 20 × 380 = 7600 afstanden), nog steeds klein. Het blijft een heuristiek: een garantie krijg je er niet door.

## Exit-ticket

1. (T1) Naar D, op 1,0 (doel 1). Veelgemaakt antwoord: naar B (4,5) of F (3,6): de leerling kijkt niet naar de kleinste afstand.
2. (T1) 24 gedeeld door 30 is 0,80: 80% van het beste (doel 2). Veelgemaakte antwoorden: 6, 20% of 25% (rekent met het verschil) en 125% (deelt andersom).
3. (R) De route wordt korter, en je stopt als geen ruil de route nog korter maakt (doel 3). Twee kruisende kanten zijn altijd langer dan de twee kanten die je ervoor in de plaats zet. Het zegt niet dat de route de beste is. Veelgemaakte antwoorden: "de route wordt de beste".

## Controlemomenten in het deck (voor de docent)

- Moment 1 (slide 7): vanuit F zijn B (2,2) al bezocht; van de rest is I (3,0) het dichtst: antwoord B.
- Moment 2 (slide 9): 19 × 20 = 380, ongeveer 400: antwoord A.
- Moment 3 (slide 11): (28,3 min 21,8) gedeeld door 21,8 = 0,30: antwoord D.
- Moment 4 (slide 13): de route wordt korter: antwoord A.
- Moment 5 (slide 16): 28 gedeeld door 30 = 0,93: antwoord C.
