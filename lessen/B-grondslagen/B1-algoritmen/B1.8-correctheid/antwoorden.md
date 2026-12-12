# Antwoorden B1.8: Correctheid, klopt het altijd?

## Opdracht 1

(T1) Eén mogelijke tabel (andere lijsten van dezelfde soort zijn goed):

| | soort | invoer | verwacht | vangt versie |
| --- | --- | --- | --- | --- |
| 1 | gewoon, al op volgorde | [2, 5, 9] | True | |
| 2 | gewoon, door elkaar | [9, 2, 5] | False | |
| 3 | leeg | [] | True | D |
| 4 | één getal | [7] | True | |
| 5 | met dubbele getallen, op volgorde | [4, 4, 7] | True | C |
| 6 | alleen het laatste paar staat verkeerd | [1, 3, 2] | False | A |

**a.** (T1) Rij 6. Versie A loopt tot `range(len(lijst) - 2)`, dus het laatste paar wordt nooit vergeleken. Bij [1, 3, 2] geeft A `True`, het hoort `False` te zijn. Ook [5, 2] vangt A: bij twee getallen draait de lus nul keer en geeft A dus `True`.

**b.** (T1) Rij 5. Versie C gebruikt `>=` in plaats van `>`, dus twee gelijke buren tellen als fout. [4, 4, 7] geeft `False`, het hoort `True` te zijn.

**c.** (T1) Rij 3. Versie D begint met `lijst[0]`, en een lege lijst heeft geen plek 0: `IndexError`.

**d.** (I) Nee. Alle zes soorten slagen, maar er zijn oneindig veel lijsten. Je weet het pas zeker met een redenering (bijvoorbeeld: de lus vergelijkt elk buurpaar en stopt bij het eerste dat niet goed is).

## Opdracht 2

**a.** (T1) Tegenvoorbeeld [250]: verwacht 250, gekregen 100. Elke lijst met alleen getallen van 100 of hoger faalt. De fout zit in de startwaarde.

**b.** (T2) Tegenvoorbeeld [5, 3, 1]: verwacht plek 2, gekregen plek 1. Het laatste getal wordt nooit bekeken (`range(1, len(lijst) - 1)`). Elke lijst waarvan het kleinste getal achteraan staat, faalt.

**c.** (I) Geen tegenvoorbeeld te vinden, en de functie klopt ook. Maar "ik vind er geen" is geen bewijs. Een redenering is dat wel: `aantal` groeit met 1 precies als het bekeken getal groter is dan `grens`; na elk bekeken getal is `aantal` het aantal grotere getallen onder de bekeken getallen. Na het laatste getal zijn alle getallen bekeken. Dat is weer een zin die na elke ronde waar blijft.

## Opdracht 3

**a.** (T1)

| na ronde | de hele rij | vooraan | de k kleinste, op volgorde? |
| --- | --- | --- | --- |
| 0 | 8 5 2 6 9 3 | (niets) | ja |
| 1 | 2 5 8 6 9 3 | 2 | ja |
| 2 | 2 3 8 6 9 5 | 2 3 | ja |
| 3 | 2 3 5 6 9 8 | 2 3 5 | ja |
| 4 | 2 3 5 6 9 8 | 2 3 5 6 | ja (er was niets te wisselen: 6 stond al goed) |
| 5 | 2 3 5 6 8 9 | 2 3 5 6 8 | ja |

Na ronde 5 staan de 5 kleinste vooraan, dus het laatste getal (9) is het grootste. Gesorteerd.

**b.** (T2) Havo: 1. nul, niets is niets. 2. kleinste; kleiner of gelijk; achter. 3. n − 1 (vijf bij zes getallen); grootste; n − 1. Vwo: dezelfde drie stappen in eigen woorden: begin (nul vooraan klopt), stap (de kleinste van de rest is niet kleiner dan wat vooraan staat, dus hij sluit aan; nu staan er k + 1 vooraan), einde (n − 1 vooraan, het laatste is het grootste, en het stopt na n − 1 rondes).

## Opdracht 4

**a.** (T2)

| na ronde | rij |
| --- | --- |
| 0 | 5 3 4 1 2 |
| 1 | 1 3 4 5 2 |
| 2 | 3 1 4 5 2 |
| 3 | 3 4 1 5 2 |
| 4 | 3 4 5 1 2 |

Na ronde 1 klopt de zin (1 vooraan). In ronde 2 zoekt de functie de kleinste in de hele lijst: dat is weer de 1 op plek 0. Die wisselt met plek 1. Vooraan staat nu 3 1; het hadden 1 2 moeten zijn. De zin klopt voor het eerst niet meer in ronde 2. Eindresultaat: 3 4 5 1 2, niet gesorteerd.

**b.** (T2) `sorteer_fout([1, 2, 3])` geeft [2, 1, 3]: faalt. `sorteer_fout([2, 1])` geeft [1, 2]: slaagt. De randlijst "al gesorteerd" vangt de fout. Een lijst van twee getallen heeft maar één ronde, en ronde 1 zoekt de kleinste vanaf plek 0, dus daar gaat het nog goed. Pas in ronde 2 gaat het mis.

## Opdracht 5

**a.** (T1)

| na ronde | rij |
| --- | --- |
| 0 | 7 2 9 4 1 |
| 1 | 2 7 9 4 1 |
| 2 | 2 7 9 4 1 |
| 3 | 2 4 7 9 1 |
| 4 | 1 2 4 7 9 |

**b.** (I) Nee. Na ronde 1 moet de zin zeggen: de kleinste staat vooraan, dus 1. Maar vooraan staat 2; de 1 staat helemaal achteraan. Een zin die wel klopt: na ronde k staan de eerste k + 1 getallen van de oorspronkelijke rij op volgorde (na ronde 3: 2 4 7 9, de eerste vier getallen 7 2 9 4 op volgorde).

**c.** (I) Vóór ronde 1 is het deel van één getal altijd op volgorde. In ronde k schuif je het nieuwe getal naar de goede plek in een deel dat al op volgorde is, dus het deel wordt een getal langer en blijft op volgorde. Na de laatste ronde is dat deel de hele rij.

**d.** (I) Het kleinste bedrag onder de 10 cent is 6: het algoritme geeft 4 + 1 + 1 (drie munten), het kan met 3 + 3 (twee munten). `munten.py` drukt af: `munten 4, 3, 1: fout bij 6`. Verderop gaat het weer mis, bijvoorbeeld bij 10 (4 + 4 + 1 + 1 tegenover 4 + 3 + 3). Voor de euromunten drukt het programma `euromunten, fouten tot en met 1000: []` af: geen enkele fout. Dat is geen bewijs: je hebt 1000 bedragen getest, niet alle. Het is wel een sterk argument, omdat je hier alle invoer tot een grens hebt getest. Een bewijs voor alle bedragen vraagt een redenering over de munten zelf (dat valt buiten deze les).

## Opdracht 6

**a.** (T2) De zin blijft waar: `laag = midden` gooit niets weg wat het doel kan bevatten (midden zelf blijft meedoen). Maar het programma stopt niet altijd: bij zoeken naar 99 in de lijst van B1.3 blijven `laag` = 13 en `hoog` = 14 bestaan, midden is 13, en `laag` wordt weer 13.

**b.** (I) Bij de goede versie valt `midden` zelf af (`laag = midden + 1` of `hoog = midden - 1`), dus er blijft minstens één plek minder over. Bij de foute versie blijft `midden` meedoen: als `hoog` = `laag` + 1 is midden gelijk aan `laag`, en `laag = midden` verandert niets.

**c.** (T1) (1) Als het stopt, is het antwoord goed (de zin blijft waar). (2) Het stopt altijd (het aantal plekken wordt elke ronde kleiner). De foute versie voldoet niet aan (2).

## Opdracht 7

**a.** (T1) Bijvoorbeeld:

```python
assert plaats_sorteer([3, 1, 3]) == [1, 3, 3]
assert plaats_sorteer([4, 4, 7]) == [4, 4, 7]
assert plaats_sorteer([5, 5, 5]) == [5, 5, 5]
```

Elk van de drie geeft een `AssertionError` met de oorspronkelijke functie (de uitvoer is [1, 3, 0], [4, 0, 7] en [5, 0, 0]). Het programma stopt bij de eerste `assert` die faalt: test ze dus één voor één, of zet de andere twee tijdelijk achter een `#`.

**b.** (T2) Eén mogelijke oplossing:

```python
def plaats_sorteer(lijst):
    uitkomst = [0] * len(lijst)
    for i in range(len(lijst)):
        plek = 0
        for j in range(len(lijst)):
            if lijst[j] < lijst[i] or (lijst[j] == lijst[i] and j < i):
                plek = plek + 1
        uitkomst[plek] = lijst[i]
    return uitkomst
```

Elk getal krijgt nu een eigen plek: gelijke getallen worden op volgorde van voorkomen geteld.

Ook goed, en korter: laat de oorspronkelijke functie staan en zet vóór `uitkomst[plek] = getal` de regels `while uitkomst[plek] != 0:` en `plek = plek + 1` (is de plek bezet, schuif dan één op). Vraag de leerling die dit inlevert waarom het ook klopt als er een 0 in de lijst zelf staat: een 0 "bezet" zijn plek niet, maar de plekken die leeg blijven, staan al op 0. Dat is een redenering, geen test.

**c.** (I) Uitvoer: `aantal fouten: 0`. (Nagelopen: alle lijsten tot en met lengte 6 met getallen 1 tot en met 5 geven de juiste uitvoer.) Dit is geen bewijs: 10 000 lijsten zijn niet alle lijsten, en de lijsten waren kort. Het is wel een sterke test, omdat dubbele getallen er vaak in zitten. Een bewijs is een redenering: elk getal krijgt een unieke plek van 0 tot n − 1, en de plekken zijn op volgorde van grootte.

## Opdracht 8

**a.** (R)

| zin | preconditie | postconditie |
| --- | --- | --- |
| `binair_zoeken`: de lijst is gesorteerd | ✓ | |
| `binair_zoeken`: de uitkomst is de plek van het doel, of −1 als het doel er niet in staat | | ✓ |
| `grootste_getal(lijst)`: de lijst heeft minstens één getal | ✓ | |
| `grootste_getal(lijst)`: de uitkomst staat in de lijst en geen getal in de lijst is groter | | ✓ |

De preconditie gaat over de invoer, vóór het algoritme; de postconditie over de uitkomst, erna.

**b.** (T2) `grootste_getal([])` geeft `IndexError: list index out of range`, want `lijst[0]` bestaat niet. De preconditie "de lijst heeft minstens één getal" is geschonden. De fout zit bij degene die de functie aanroept: de functie belooft alleen iets als de preconditie klopt. Een goede programmeur controleert de preconditie of zegt in een opmerking dat de lijst niet leeg mag zijn. De functie zelf is niet fout.

**c.** (T2) Bijvoorbeeld:

```python
assert lijst == sorted(lijst)
uitkomst = binair_zoeken(lijst, doel)
assert (uitkomst == -1 and doel not in lijst) or (uitkomst != -1 and lijst[uitkomst] == doel)
```

Met de gegeven lijst en doel 27 slagen beide (de uitkomst is 4). Ook goed: de postconditie in twee `assert`-regels, of met `if`. Veelgemaakte fout: `assert uitkomst == 4`. Dat is een test voor één doel, geen postconditie. Een tweede fout: de preconditie na de aanroep controleren; dan is het te laat.

**d.** (I) De uitkomsten: 35 geeft −1, 9 geeft 1, 21 geeft 2, 42 geeft 3, 4 geeft −1, 27 geeft −1 en 13 geeft −1. Voor 9, 21 en 42 is het antwoord goed (de plek in de lijst), voor 35, 4, 27 en 13 niet: de lijst bevat die getallen wel, maar het programma geeft −1. Een geschonden preconditie leidt dus niet altijd tot een fout: bij 9, 21 en 42 heeft het programma geluk. Een test die slaagt op zo'n lijst zegt niets, want de postconditie is alleen beloofd als de preconditie klopt. Daarom test je binair zoeken met gesorteerde lijsten, en controleer je (of documenteer je) de preconditie apart.

## Exit-ticket

1. (R, doel 2) Niet zeker. Je weet alleen dat het klopt voor die 50 lijsten. Eén tegenvoorbeeld is genoeg om te zeggen dat het fout is. Veelgemaakte fout: "ja, bijna zeker" of "ja, want 50 is veel" (veel tests tellen als bewijs).
2. (R, doel 1) Bijvoorbeeld: leeg, één getal, dubbele getallen, al gesorteerd, omgekeerd, allemaal gelijk (drie van de zes). Veelgemaakte fouten: "een hele lange lijst" of "grote getallen" (dat is geen soort van de zes).
3. (T1, doel 3) 1 en 3. Ronde 1: de 1 wisselt met de 8, de rij wordt 1 3 6 8. Ronde 2: de 3 stond al goed, de rij blijft 1 3 6 8. Vooraan 1 en 3, want na ronde 2 staan de 2 kleinste vooraan. Veelgemaakte fouten: 8 en 3 (de eerste twee van de beginrij), alleen 1 (de stand na ronde 1) en 1, 3 en 6 (een ronde te veel).
4. (R, doel 1) De lijst is gesorteerd. Zonder die voorwaarde mag het programma een verkeerde uitkomst geven, bijvoorbeeld −1 terwijl het doel er wel in staat. Veelgemaakte fouten: "het doel zit in de lijst" (dat is geen voorwaarde: het programma mag −1 geven), "het programma stopt" (een eis uit B1.1) en "dan is het programma kapot" (de fout zit bij wie hem met een niet-gesorteerde lijst aanroept).
