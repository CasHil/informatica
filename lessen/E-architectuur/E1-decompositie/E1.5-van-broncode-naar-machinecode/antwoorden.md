# Antwoorden E1.5: Van broncode naar machinecode

## Opdracht 1

**a.** (T1) `x = 9 - 4`, `y = x + 1`, `print(y)` met x in cel 0 en y in cel 1:

```
LAAD #9
AFTREK #4
BEWAAR 0
LAAD 0
TEL #1
BEWAAR 1
TOON 1
```

`TOON 1` laat **6** zien (x is 5, y is 6).

Veelgemaakte fouten: `TOON 0` in plaats van `TOON 1` (dan staat er 5); `TEL #4` in plaats van `AFTREK #4` (dan komt er 14); `LAAD #0` bij de tweede regel in plaats van `LAAD 0` (het getal 0 in plaats van de inhoud van cel 0: dan staat er 1); `LAAD 9` zonder `#` (A krijgt dan de inhoud van cel 9, en die is leeg: er staat 1). Het verschil tussen `LAAD 0` en `LAAD #0` is de kern van deze opdracht.

**b.** (T1) `p = 6 + 2`, `q = p - 3`, `print(q)` met p in cel 0 en q in cel 1:

```
LAAD #6
TEL #2
BEWAAR 0
LAAD 0
AFTREK #3
BEWAAR 1
TOON 1
```

Het programma laat **5** zien (p is 8, q is 5).

**c.** (T2)

```python
punten = 25
bonus = punten + 10
print(bonus)
```

Het programma laat **35** zien. De eerste twee kaartjes (`LAAD #25`, `BEWAAR 0`) zijn `punten = 25`: dat patroon staat niet op het vertaalblad, de leerling moet het afleiden.

## Opdracht 2

**a.** (T1)

| Programma | Aantal regels | Hoe vaak draait het | Interpreter | Compiler |
| --- | --- | --- | --- | --- |
| A | 5 | 1 keer | 5 | 5 |
| B | 5 | 10 keer | 50 | 5 |
| C | 20 | 50 keer | 1000 | 20 |

De interpreter vertaalt bij elke keer draaien alle regels opnieuw (aantal regels maal aantal keren). De compiler vertaalt één keer.

**b.** (T1) De compiler wint het meest bij C (1000 tegen 20). Bij A wint hij niets: één keer draaien betekent dat beide 5 regels vertalen.

**c.** (T2) Interpreter: 10 × 20 = 200 regels. Compiler: na elke aanpassing alles opnieuw vertalen, dus ook 10 × 20 = 200 regels. Bij het ontwikkelen is er dus geen winst voor de compiler: je vertaalt toch steeds opnieuw. De interpreter is dan fijner, omdat je direct ziet wat er gebeurt; bij de compiler moet je elke keer eerst wachten tot het vertalen klaar is. (Echte compilers vertalen vaak alleen het stuk dat veranderd is; wie dat opmerkt, krijgt een extra compliment. Voor dit antwoord is de aanname "alles opnieuw" bedoeld.)

## Opdracht 3

(T2) Het gaat om de reden, niet om één goed antwoord. Verwachte keuzes:

| | Situatie | Kies | Reden (voorbeeld) |
| --- | --- | --- | --- |
| a | Een weer-app voor twee miljoen telefoons | Compiler | Draait heel vaak, gebruikers hebben geen vertaler, per soort processor vertalen en het resultaat uitdelen |
| b | Een stukje Python in de Shell | Interpreter | Je wilt direct zien of het werkt, het draait één keer en jij bent de enige gebruiker |
| c | Een programma in de computer van een auto | Compiler | Draait heel vaak op één bekende processor, snel en zonder vertaler aan boord, wordt niet aangepast |
| d | Een scriptje dat je één keer draait | Interpreter | Eén keer draaien: vooraf vertalen levert niets op en je past het zo nodig meteen aan |

Veelgemaakte fouten: "compiler, want die is sneller" zonder te zeggen waarom het hier telt; bij b en d een compiler kiezen omdat "echte programmeurs dat doen".

## Opdracht 4

**a.** (T2) `LOAD_FAST x` lijkt op `LAAD a` (de waarde uit de cel van x naar A halen). `BINARY_OP +` lijkt op `TEL` (twee dingen bij elkaar optellen). Het verschil: `TEL a` of `TEL #n` heeft zijn getal of cel bij de instructie, `BINARY_OP +` telt twee waarden op die eerder geladen zijn. `LOAD_CONST 1` lijkt op `LAAD #1`; wie dat erbij zet, heeft het ook goed.

**b.** (I) Voordeel: dezelfde bytecode werkt op elke soort processor, alleen de interpreter hoeft per processor gemaakt te worden. Nadeel: de interpreter moet de bytecode nog uitvoeren, dat is trager dan machinecode die de processor direct begrijpt. Ook goed: bytecode is makkelijker te maken dan machinecode voor elke soort processor.

**c.** (I) Python vertaalt eerst de hele tekst naar bytecode. Een vergeten haakje maakt vertalen onmogelijk, dus het programma start niet en "een" en "twee" verschijnen niet. `pritn("drie")` is wel te vertalen: het is een naam met haakjes erachter. Of die naam bestaat, ziet Python pas als de regel wordt uitgevoerd, dus eerst "een" en "twee", dan de `NameError`.

**d.** (I) Je hoeft niet alles vooraf te vertalen en kunt snel starten (voordeel van de interpreter), terwijl de stukken die vaak draaien toch snelle machinecode worden (voordeel van de compiler).

## Opdracht 5

Voorbeelduitvoer van `dis.dis(stap)` met Python 3.11 of 3.12 (3.13 wijkt iets af):

```
  2           0 RESUME                   0

  3           2 LOAD_FAST                0 (a)
              4 LOAD_CONST               1 (1)
              6 BINARY_OP                0 (+)
             10 STORE_FAST               1 (b)

  4          12 LOAD_FAST                1 (b)
             14 RETURN_VALUE
```

**a.** (T1) Ja, de vier instructies van `b = a + 1` staan er, plus `LOAD_FAST b` en `RETURN_VALUE` voor `return b`. Erbij staan regelnummers, een positie, `RESUME` en de namen tussen haakjes. Dat laatste is extra informatie, het is geen extra instructie voor de processor.

**b.** (T2) Met het vergeten haakje: alleen `SyntaxError: '(' was never closed`, er wordt niets uitgevoerd. Met `pritn("drie")`: eerst "een" en "twee" en dan `NameError: name 'pritn' is not defined. Did you mean: 'print'?` (de suggestie staat in Python 3.10 en nieuwer). Dit past bij het antwoord op 4c.

## Exit-ticket

1. (T1) Doel 1. De processor kent alleen machinecode (zijn eigen instructies). Python is geen machinecode, dus het moet vertaald worden. Veelgemaakte fout: "Python is een andere taal" zonder machinecode te noemen; dan heeft de leerling doel 1 nog niet goed.
2. (T1) Doel 2. Eén van: de compiler vertaalt alles vooraf, de interpreter tijdens het draaien; bij een compiler zie je (vertaal)fouten voordat er iets draait; een compiler levert machinecode die je zonder vertaler kunt verspreiden; de interpreter vertaalt bij elke keer draaien opnieuw. Veelgemaakte fout: "de interpreter is sneller" of "de compiler zoekt fouten" zonder te zeggen wanneer er vertaald wordt.
3. (R) Doel 3. Bytecode. Veelgemaakte fout: "machinecode" (dan ziet de leerling de interpreter als tussenstap nog niet).
4. Open vraag: sorteer de briefjes na de les.
