# Antwoorden E1.5: Van Python-code naar machinecode

## Opdracht 1

**a.** (T1)

```text
LAAD #9
AFTREK #4
BEWAAR 0
LAAD 0
TEL #1
BEWAAR 1
TOON 1
```

Het verschil tussen `LAAD 0` (de inhoud van cel 0) en `LAAD #0` (het getal 0) is de kern van deze opdracht.

**b.** (T1) **6**: x wordt 5, y wordt 6.

Veelgemaakte fouten: `TOON 0` (dan 5); `TEL #4` in plaats van `AFTREK #4` (dan 14); `LAAD #0` in plaats van `LAAD 0` (dan 1); `LAAD 9` zonder `#` (A krijgt de inhoud van de lege cel 9, dan -3).

**c.** (T1)

```text
LAAD #6
TEL #2
BEWAAR 0
LAAD 0
AFTREK #3
BEWAAR 1
TOON 1
```

**d.** (T1) **5**: p wordt 8, q wordt 5.

**e.** (T2)

```python
punten = 25
bonus = punten + 10
print(bonus)
```

Het programma laat 35 zien. `punten = 25` staat niet op het vertaalblad; de leerling moet het afleiden uit `LAAD #25` en `BEWAAR 0`.

## Opdracht 2

**a.** (T1)

| programma | aantal regels | hoe vaak het draait | interpreter | compiler |
| --- | --- | --- | --- | --- |
| A | 5 | 1 keer | 5 | 5 |
| B | 5 | 10 keer | 50 | 5 |
| C | 20 | 50 keer | 1000 | 20 |

De interpreter vertaalt aantal regels × aantal keer; de compiler één keer.

**b.** (T1) Het meest bij C (1000 tegen 20). Niets bij A: allebei 5.

**c.** (T2) Interpreter: 10 × 20 = 200. Compiler: ook 10 × 20 = 200, want na elke aanpassing vertaalt hij alles opnieuw.

**d.** (T2) Met een interpreter zie je de eerste uitvoer meteen. Bij de compiler wacht je na elke aanpassing eerst op het vertalen. (Echte compilers vertalen vaak alleen wat veranderd is; wie dat opmerkt, verdient een compliment.)

## Opdracht 3

(T2) Het gaat om de reden. Verwachte keuzes:

| nr | situatie | keuze | reden (voorbeeld) |
| --- | --- | --- | --- |
| 1 | Weer-app voor twee miljoen telefoons | compiler | Draait heel vaak, gebruikers hebben geen vertaler; vertaal per soort processor en deel het resultaat uit |
| 2 | Stukje Python in de Shell | interpreter | Je wilt meteen zien of het werkt, het draait één keer en alleen bij jou |
| 3 | Programma in een auto | compiler | Draait heel vaak op één bekende processor, verandert niet |
| 4 | Scriptje dat één keer draait | interpreter | Vooraf vertalen levert niets op |

Veelgemaakte fouten: "compiler, want die is sneller" zonder te zeggen waarom dat hier telt; bij 2 en 4 een compiler kiezen omdat "echte programmeurs dat doen".

## Opdracht 4

**a.** (T2) `LOAD_FAST x` lijkt op `LAAD a`: de waarde uit de cel van x halen. `BINARY_OP +` lijkt op `TEL`. Verschil: `TEL` heeft zijn getal of cel bij zich, `BINARY_OP +` telt twee waarden op die eerder geladen zijn. Wie erbij zet dat `LOAD_CONST 1` op `LAAD #1` lijkt, heeft het ook goed.

**b.** (I) Voordeel: dezelfde bytecode werkt op elke soort processor; alleen de interpreter moet per processor gemaakt worden. Nadeel: de interpreter moet de bytecode nog uitvoeren, en dat is trager dan machinecode die de processor zelf kent.

**c.** (I) Python vertaalt eerst de hele tekst naar bytecode. Door het vergeten haakje lukt dat niet, dus er wordt niets uitgevoerd. `pritn("drie")` is wel te vertalen: het is een naam met haakjes. Of die naam bestaat, blijkt pas als die regel wordt uitgevoerd, dus na "een" en "twee".

**d.** (I) Je kunt meteen beginnen zonder alles vooraf te vertalen (interpreter), en de stukken die vaak draaien worden toch snelle machinecode (compiler).

## Opdracht 5

Uitvoer van `dis.dis(stap)` met Python 3.11 en 3.12:

```text
  3           0 RESUME                   0

  4           2 LOAD_FAST                0 (a)
              4 LOAD_CONST               1 (1)
              6 BINARY_OP                0 (+)
             10 STORE_FAST               1 (b)

  5          12 LOAD_FAST                1 (b)
             14 RETURN_VALUE
```

Python 3.13 laat de kolom met posities weg. Vanaf 3.14 heten twee instructies anders: `LOAD_FAST_BORROW` in plaats van `LOAD_FAST` en `LOAD_SMALL_INT 1` in plaats van `LOAD_CONST 1`. Dat is hetzelfde idee.

**a.** (T1) Ja: `LOAD_FAST a`, `LOAD_CONST 1` en `BINARY_OP +` voor `a + 1`, daarna `STORE_FAST b`, en voor `return b` nog `LOAD_FAST b` en `RETURN_VALUE`. Erbij staan regelnummers, `RESUME` en de namen tussen haakjes.

**b.** (T2) De eerste keer alleen `SyntaxError: '(' was never closed`; er wordt niets geprint, ook "een" niet. De tweede keer, met het haakje erbij, eerst "een" en dan `NameError: name 'pritn' is not defined. Did you mean: 'print'?`; "drie" komt niet. Dat past bij 4c.

## Opdracht 6

**a.** (I) Ja. Regels die nooit aan de beurt komen, vertaalt de interpreter niet en de compiler wel. Voorbeeld:

```python
x = 1
if x > 5:
    print("groot")
print("klaar")
```

De interpreter vertaalt regel 1, 2 en 4: drie regels. De compiler vertaalt er vier. Met meer regels onder de `if` wordt het verschil groter.

**b.** (I) De interpreter. Hij vertaalt de regel in de lus elke ronde opnieuw, dus 100 keer. De compiler vertaalt elke regel één keer: samen twee. Dit geldt voor de interpreter van deze les; Python maakt daarom eerst bytecode.

## Exit-ticket

1. (T1) Doel 1. De processor kent alleen machinecode, dus Python moet eerst vertaald worden. Wie alleen "Python is een andere taal" schrijft, noemt machinecode niet.
2. (T1) Doel 2. Bijvoorbeeld: de compiler vertaalt alles vooraf, de interpreter tijdens het draaien; bij een compiler zie je vertaalfouten voordat er iets draait; de interpreter vertaalt bij elke keer draaien opnieuw.
3. (R) Doel 3. Bytecode. Wie "machinecode" schrijft, ziet de interpreter als tussenstap nog niet.
4. Eigen antwoord.
