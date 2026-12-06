# Antwoorden D2.1: Code lezen

Alle programma's zijn uitgevoerd met Python 3.11 en 3.13.

## Ontdekken

**a.** Eigen antwoord. De meeste leerlingen schrijven 9: het programma lijkt op "het grootste zoeken" uit D1.14.

**b.**

| ronde | `g` | `g > t`? | `t` na deze ronde |
| --- | --- | --- | --- |
| start | | | 0 |
| 1 | 4 | ja | 4 |
| 2 | 7 | ja | 7 |
| 3 | 2 | nee | 8 |
| 4 | 9 | ja | 9 |
| 5 | 5 | nee | 10 |

**c.** `10`.

**d.** Voorbeeld van een goed antwoord: "De eerste keer zag ik een lus met `if g > t` en dacht ik: dit zoekt het grootste. De `else` heb ik niet gelezen. De tweede keer heb ik elke regel uitgevoerd." In ronde 3 en ronde 5 draait de `else`, en die telt 1 bij `t` op.

## Opdracht 1

**a.** Het programma begint op regel 10 (de regels 1 tot en met 8 zijn de definitie). In `g` gaat een lijst van zes getallen.

**b.**

| ronde | `x` | `x < p`? | `k` | `p` na deze ronde |
| --- | --- | --- | --- | --- |
| start | | | 0 | 3 |
| 1 | 3 | nee | 0 | 3 |
| 2 | 5 | nee | 0 | 5 |
| 3 | 4 | ja | 1 | 4 |
| 4 | 8 | nee | 1 | 8 |
| 5 | 6 | ja | 2 | 6 |
| 6 | 7 | nee | 2 | 7 |

**c.** `2`.

**d.** De functie telt hoe vaak een getal lager is dan het getal ervoor. (`p` is steeds het vorige getal, `k` telt de dalingen.)

**e.** Bijvoorbeeld `tel_dalingen`, `vorige` en `aantal`. Met een context mag ook: `tel_koudere_dagen(temperaturen)`.

Veelgemaakte fouten:

- Uitvoer 0: elke `x` is vergeleken met 3, het eerste getal. `p = x` staat buiten de `if` en draait dus elke ronde.
- Uitvoer 3: de stijgingen zijn geteld (`<` gelezen als `>`).
- Bij d: "hij zoekt het kleinste getal" (het patroon herkend, niet gelezen) of "hij loopt door de lijst en verhoogt k" (de regels naverteld).

## Opdracht 2

**a.**

| ronde | `saldo < 100`? | `weken % 2 == 0`? | `saldo` na deze ronde | `weken` na deze ronde |
| --- | --- | --- | --- | --- |
| start | | | 40 | 0 |
| 1 | ja | ja (0) | 65 | 1 |
| 2 | ja | nee (1) | 75 | 2 |
| 3 | ja | ja (2) | 100 | 3 |
| 4 | nee | | | |

De vierde regel heeft alleen een "nee": de voorwaarde is niet meer waar (100 is niet kleiner dan 100) en de lus stopt.

**b.** `3 100`.

**c.** Het programma telt hoeveel weken je moet sparen om van 40 euro op minstens 100 euro te komen, als je afwisselend 25 en 10 euro per week spaart.

**d.** De `else` met `saldo = saldo + 10`: in de oneven weken komt er 10 euro bij. Met 25 euro per week was het saldo na drie weken 115.

## Opdracht 3

**a.** Regel 14, waar `klas` zijn waarde krijgt. De regels 1 tot en met 12 zijn twee definities.

**b.**

| naam | wat gaat erin? | wat komt eruit? |
| --- | --- | --- |
| `is_geslaagd` | een lijst met cijfers | `True` of `False` |
| `toon` | een naam (tekst) en `True` of `False` | niets; de functie zet een zin op het scherm |

**c.** `is_geslaagd`. Python rekent eerst de argumenten uit: de binnenste aanroep gaat voor. Daarna krijgt `toon` de naam en de uitkomst.

**d.**

```text
Sam is geslaagd
Noor is gezakt
```

Sam heeft één onvoldoende (5.2): 1 is kleiner dan of gelijk aan 1, dus `True`. Noor heeft er twee (5.0 en 4.8): `False`.

**e.** Ja. Alleen 5.4 is lager dan 5.5. Een 5.5 is geen onvoldoende, want `5.5 < 5.5` is `False`. Yara heeft dus één onvoldoende.

**f.** Je bent geslaagd als je hoogstens één cijfer lager dan 5,5 hebt.

Veelgemaakte fout bij b: bij `is_geslaagd` "het aantal onvoldoendes" als uitkomst noemen. De functie telt ze wel, maar geeft het antwoord op een vraag terug: `onvoldoendes <= 1` is een vergelijking, en die levert `True` of `False` (D1.5).

## Opdracht 4

**a.**

| ronde | `t` | `t != v`? | `r` | `v` na deze ronde |
| --- | --- | --- | --- | --- |
| start | | | `""` | `""` |
| 1 | `a` | ja | `"a"` | `a` |
| 2 | `a` | nee | `"a"` | `a` |
| 3 | `b` | ja | `"ab"` | `b` |
| 4 | `b` | nee | `"ab"` | `b` |
| 5 | `a` | ja | `"aba"` | `a` |

De functie geeft `"aba"` terug.

**b.** `"kofiezep"`. De tweede f en de tweede e vallen weg.

**c.** De functie maakt van elk rijtje gelijke tekens achter elkaar één teken. (`v` is het vorige teken; een teken komt alleen in `r` als het anders is dan het vorige.)

**d.** Bijvoorbeeld `m("aabba")` geeft `"aba"`: de letter a staat er nog twee keer in. Of `m("aba")` geeft `"aba"`. De functie kijkt alleen naar het teken direct ervoor.

**e.** Bijvoorbeeld `zonder_herhaling`, `resultaat` en `vorige`.

## Opdracht 5

**a.** Functie `a`:

| ronde | `x` | `x % 2 == 0`? | `n` |
| --- | --- | --- | --- |
| start | | | 0 |
| 1 | 3 | nee | 0 |
| 2 | 8 | ja | 1 |
| 3 | 6 | ja | 2 |
| 4 | 5 | nee | 2 |

Functie `b`:

| ronde | `x` | `x % 2 == 1`? | `n` |
| --- | --- | --- | --- |
| start | | | 4 |
| 1 | 3 | ja | 3 |
| 2 | 8 | nee | 3 |
| 3 | 6 | nee | 3 |
| 4 | 5 | ja | 2 |

Allebei geven ze 2 terug.

**b.** `a` telt de even getallen. `b` begint bij het aantal getallen en haalt er voor elk oneven getal één af. Wat overblijft, is ook het aantal even getallen.

**c.** Ja. Een heel getal is even of oneven: de rest bij delen door 2 is 0 of 1. (Dat geldt in Python ook voor negatieve getallen: `-3 % 2` is `1`.) Elk getal dat `a` niet telt, haalt `b` eraf. Bij een lege lijst geven beide 0.

**d.** Nee. `2.5 % 2` is `0.5`: dat is geen 0 en geen 1. `a([2.5])` geeft 0, `b([2.5])` geeft 1. De twee functies doen alleen hetzelfde zolang de lijst hele getallen bevat.

**e.** Eigen antwoord met een reden. De meeste lezers kiezen `a`: de teller begint bij 0 en telt wat je zoekt, het patroon uit D1.14. Bij `b` moet je eerst bedenken waarom er iets af gaat.

## Opdracht 6

Eigen werk. Let bij het nabespreken op twee dingen: heeft de buur een spoortabel gemaakt, en zegt de naam wat de functie doet (niet hoe)?

## Controlevragen op de slides

| Slide | Vraag | Antwoord |
| --- | --- | --- |
| 2 | Wat print het programma met `totaal`? | A: 10 |
| 3, 4 | Het raadsel | 10 |
| 8 | Volgorde van de woorden | C: hallo, start, klaar |
| 11 | `f([5, 5, 8])` | B: 1 |
| 12 | Uitvoer van het programma met `g` | 2 |
| 13 | Wat doet `g`? | D: telt de getallen die lager zijn dan het vorige |

Bij slide 7: het programma print `Te betalen: 50` (20 + 35 = 55, en 55 is minstens 50, dus er gaat 5 af).

## Exit-ticket

1. Regel 8. De regels 1 tot en met 6 zijn de definitie van `p`.
2. `42`. Alleen 12 en 30 zijn groter dan 10. De 10 zelf telt niet mee.
3. De functie telt alle getallen groter dan 10 bij elkaar op.

Veelgemaakte fouten: 52 (de 10 meegeteld), 2 (geteld hoe vaak in plaats van opgeteld), "regel 1" bij vraag 1, en bij vraag 3 een zin die de regels navertelt ("hij loopt door de lijst en telt x bij s op").
