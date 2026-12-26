# Antwoorden D2.1: Code lezen en de uitvoer voorspellen

Alle programma's zijn uitgevoerd met Python 3.11, 3.13 en 3.15.

## Opdracht 1

**a.** Eigen antwoord. De meeste leerlingen schrijven 9: het programma lijkt op "het grootste zoeken" uit D1.14.

**b.** (T1)

| ronde | `g` | `g > t`? | `t` na deze ronde |
| --- | --- | --- | --- |
| start | | | 0 |
| 1 | 4 | ja | 4 |
| 2 | 7 | ja | 7 |
| 3 | 2 | nee | 8 |
| 4 | 9 | ja | 9 |
| 5 | 5 | nee | 10 |

**c.** (T1) `10`.

**d.** Voorbeeld van een goed antwoord: "De eerste keer zag ik een lus met `if g > t` en dacht ik: dit zoekt het grootste. De `else` heb ik niet gelezen. De tweede keer heb ik elke regel uitgevoerd." In ronde 3 en ronde 5 draait de `else`, en die telt 1 bij `t` op.

## Opdracht 2

**a.** (T1) Het programma begint op regel 10 (de regels 1 tot en met 8 zijn de definitie). In `g` gaat een lijst van zes getallen.

**b.** (T1)

| ronde | `x` | `x < p`? | `k` | `p` na deze ronde |
| --- | --- | --- | --- | --- |
| start | | | 0 | 3 |
| 1 | 3 | nee | 0 | 3 |
| 2 | 5 | nee | 0 | 5 |
| 3 | 4 | ja | 1 | 4 |
| 4 | 8 | nee | 1 | 8 |
| 5 | 6 | ja | 2 | 6 |
| 6 | 7 | nee | 2 | 7 |

**c.** (T1) `2`.

**d.** (T1) De functie telt hoe vaak een getal lager is dan het getal ervoor. (`p` is steeds het vorige getal, `k` telt de dalingen.)

**e.** (T1) Bijvoorbeeld `tel_dalingen`, `vorige` en `aantal`. Met een context mag ook: `tel_koudere_dagen(temperaturen)`.

Veelgemaakte fouten:

- Uitvoer 0: elke `x` is vergeleken met 3, het eerste getal. `p = x` staat buiten de `if` en draait dus elke ronde.
- Uitvoer 3: de stijgingen zijn geteld (`<` gelezen als `>`).
- Bij d: "hij zoekt het kleinste getal" (het patroon herkend, niet gelezen) of "hij loopt door de lijst en verhoogt k" (de regels naverteld).

## Opdracht 3

**a.** (T1)

| ronde | `saldo < 100`? | `weken % 2 == 0`? | `saldo` na deze ronde | `weken` na deze ronde |
| --- | --- | --- | --- | --- |
| start | | | 40 | 0 |
| 1 | ja | ja (0) | 65 | 1 |
| 2 | ja | nee (1) | 75 | 2 |
| 3 | ja | ja (2) | 100 | 3 |
| 4 | nee | | | |

De vierde regel heeft alleen een "nee": de voorwaarde is niet meer waar (100 is niet kleiner dan 100) en de lus stopt.

**b.** (T1) `3 100`. Wie `2 100` schrijft, is midden in ronde 3 gestopt.

**c.** (T2) Het programma telt hoeveel weken je moet sparen om van 40 euro op minstens 100 euro te komen, als je afwisselend 25 en 10 euro per week spaart.

**d.** (I) De `else` met `saldo = saldo + 10`: in de oneven weken komt er 10 euro bij. Met 25 euro per week was het saldo na drie weken 115.

## Opdracht 4

**a.** (T1) Regel 14, waar `klas` zijn waarde krijgt. De regels 1 tot en met 12 zijn twee definities.

**b.** (T1)

| naam | wat gaat erin? | wat komt eruit? |
| --- | --- | --- |
| `is_geslaagd` | een lijst met cijfers | `True` of `False` |
| `toon` | een naam (tekst) en `True` of `False` | niets; de functie zet een zin op het scherm |

**c.** (T1) `is_geslaagd`. Python rekent eerst de argumenten uit: de binnenste aanroep gaat voor. Daarna krijgt `toon` de naam en de uitkomst.

**d.** (T1)

```text
Sam is geslaagd
Noor is gezakt
```

Sam heeft één onvoldoende (5.2): 1 is kleiner dan of gelijk aan 1, dus `True`. Noor heeft er twee (5.0 en 4.8): `False`.

**e.** (T2) Ja. Alleen 5.4 is lager dan 5.5. Een 5.5 is geen onvoldoende, want `5.5 < 5.5` is `False`. Yara heeft dus één onvoldoende.

**f.** (T2) Je bent geslaagd als je hoogstens één cijfer lager dan 5,5 hebt.

Veelgemaakte fout bij b: bij `is_geslaagd` "het aantal onvoldoendes" als uitkomst noemen. De functie telt ze wel, maar geeft het antwoord op een vraag terug: `onvoldoendes <= 1` is een vergelijking, en die levert `True` of `False` (D1.5).

## Opdracht 5

**a.** (T2)

| ronde | `t` | `t != v`? | `r` | `v` na deze ronde |
| --- | --- | --- | --- | --- |
| start | | | `""` | `""` |
| 1 | `a` | ja | `"a"` | `a` |
| 2 | `a` | nee | `"a"` | `a` |
| 3 | `b` | ja | `"ab"` | `b` |
| 4 | `b` | nee | `"ab"` | `b` |
| 5 | `a` | ja | `"aba"` | `a` |

De functie geeft `"aba"` terug.

**b.** (T2) `"kofiezep"`. De tweede f en de tweede e vallen weg.

**c.** (T2) De functie maakt van elk rijtje gelijke tekens achter elkaar één teken. (`v` is het vorige teken; een teken komt alleen in `r` als het anders is dan het vorige.)

**d.** (I) Klopt wel: `m("boom")` geeft `"bom"`. Klopt niet: `m("aba")` geeft `"aba"`, de letter a staat er nog twee keer in. De zin klopt alleen als gelijke letters in het woord naast elkaar staan, want de functie kijkt alleen naar het teken direct ervoor.

**e.** (T2) Bijvoorbeeld `zonder_herhaling`, `resultaat` en `vorige`.

## Opdracht 6

**a.** (T2)

| ronde | `x` | `n` in `a` | `n` in `b` |
| --- | --- | --- | --- |
| start | | 0 | 4 |
| 1 | 3 | 0 | 3 |
| 2 | 8 | 1 | 3 |
| 3 | 6 | 2 | 3 |
| 4 | 5 | 2 | 2 |

Allebei geven ze 2 terug. `a` telt er 1 bij als `x % 2 == 0` (bij 8 en 6), `b` haalt er 1 af als `x % 2 == 1` (bij 3 en 5).

**b.** (T2) `a` telt de even getallen. `b` begint bij het aantal getallen en haalt er voor elk oneven getal één af. Wat overblijft, is ook het aantal even getallen.

**c.** (I) Ja. Een heel getal is even of oneven: de rest bij delen door 2 is 0 of 1. (Dat geldt in Python ook voor negatieve getallen: `-3 % 2` is `1`.) Elk getal dat `a` niet telt, haalt `b` eraf. Bij een lege lijst geven beide 0.

**d.** (I) Nee. `2.5 % 2` is `0.5`: dat is geen 0 en geen 1. `a([2.5])` geeft 0, `b([2.5])` geeft 1. De twee functies doen alleen hetzelfde zolang de lijst hele getallen bevat.

**e.** (I) Eigen antwoord met een reden. De meeste lezers kiezen `a`: de teller begint bij 0 en telt wat je zoekt, het patroon uit D1.14. Bij `b` moet je eerst bedenken waarom er iets af gaat.

## Opdracht 7

(I) Eigen werk. Let bij het nabespreken op twee dingen: heeft de buur een spoortabel gemaakt, en zegt de naam wat de functie doet (niet hoe)?

Een functie zet de buur op het verkeerde been als hij op iets bekends lijkt, maar één regel anders doet. Voorbeelden: een `else` die ook iets verandert, een regel die net buiten de `if` staat, of `>=` waar je `>` verwacht.

## Controlevragen op de slides

| Slide | Vraag | Antwoord |
| --- | --- | --- |
| 2 | Wat print het programma met `totaal`? | A: 10 |
| 4, 5 | Het raadsel | 10 |
| 9 | Volgorde van de woorden | C: hallo, start, klaar |
| 12 | `f([5, 5, 8])` | B: 1 |
| 13 | Uitvoer van het programma met `g` | 2 |
| 14 | Wat doet `g`? | D: telt de getallen die lager zijn dan het vorige |

Bij slide 8: het programma print `Te betalen: 50` (20 + 35 = 55, en 55 is minstens 50, dus er gaat 5 af).

## Exit-ticket

1. (T1, doel 1) Regel 8. De regels 1 tot en met 6 zijn de definitie van `p`. Veelgemaakte fout: "regel 1" (van boven naar beneden gelezen) of regel 1 tot en met 6 (de `def`-regels als begin gezien).
2. (T1, doel 2) `42`. Alleen 12 en 30 zijn groter dan 10. De 10 zelf telt niet mee. Veelgemaakte fouten: 52 (de 10 meegeteld, `>` gelezen als groter of gelijk) en 2 (geteld hoe vaak in plaats van opgeteld).
3. (T2, doel 3) De functie telt alle getallen groter dan 10 bij elkaar op. Veelgemaakte fout: een zin die de regels navertelt ("hij loopt door de lijst en telt x bij s op"). Dat zegt hoe, niet wat.
4. Wat snap je nog niet? Geen label. Gebruik deze antwoorden voor de start van D2.2.
