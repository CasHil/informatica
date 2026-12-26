# Werkblad K1.1: AND, OR en NOT: rekenen met waar en onwaar

Naam: ............................................  Klas: ..............

**Dit leer je.** Je rekent met 1 en 0 en zet alle mogelijkheden in een tabel.

1 betekent aan (waar), 0 betekent uit (onwaar). Zet de standen altijd in deze volgorde: 00, 01, 10, 11.

## Opdracht 1: wanneer brandt de lamp?

Je docent probeert alle standen van de schakelaars. Vul per doos in wat de lamp doet, en schrijf de regel op.

**Doos 1**

| A | B | lamp |
| --- | --- | --- |
| 0 | 0 | |
| 0 | 1 | |
| 1 | 0 | |
| 1 | 1 | |

De lamp brandt als ......................................................................

**Doos 2**

| A | B | lamp |
| --- | --- | --- |
| 0 | 0 | |
| 0 | 1 | |
| 1 | 0 | |
| 1 | 1 | |

De lamp brandt als ......................................................................

**Doos 3**

| A | lamp |
| --- | --- |
| 0 | |
| 1 | |

De lamp brandt als ......................................................................

## Opdracht 2: een tabel met een tussenkolom

> **Zo maak je een tabel.** Reken eerst het deel uit dat voorgaat, in een eigen kolom. Gebruik die kolom daarna voor de rest.

**a.** Vul samen met je docent de tabel van `A OR NOT B` in.

| A | B | NOT B | A OR NOT B |
| --- | --- | --- | --- |
| 0 | 0 | | |
| 0 | 1 | | |
| 1 | 0 | | |
| 1 | 1 | | |

**b.** Vul nu alleen de tabel van `NOT (A OR B)` in. Zet zelf de kop boven de tussenkolom.

| A | B | | NOT (A OR B) |
| --- | --- | --- | --- |
| 0 | 0 | | |
| 0 | 1 | | |
| 1 | 0 | | |
| 1 | 1 | | |

## Opdracht 3: reken de formule uit

> **Voorrang.** Eerst haakjes, dan NOT, dan AND, dan OR.

Schrijf elke tussenstap op, zoals op de dia 'Reken van binnen naar buiten': één regel per stap.

**a.** `A AND NOT B` met A = 1 en B = 1

................................................................

**b.** `A OR B AND NOT B` met A = 1 en B = 1

................................................................

**c.** `NOT (A AND B)` met A = 1 en B = 0

................................................................

**d.** `NOT (NOT A AND B)` met A = 0 en B = 1

................................................................

## Opdracht 4: tabellen met meer tussenkolommen

**a.** Vul de tabel van `NOT A AND NOT B` in.

| A | B | NOT A | NOT B | NOT A AND NOT B |
| --- | --- | --- | --- | --- |
| 0 | 0 | | | |
| 0 | 1 | | | |
| 1 | 0 | | | |
| 1 | 1 | | | |

**b.** Vergelijk de laatste kolom met de laatste kolom van opdracht 2b. Wat valt je op?

................................................................

**c.** Vul de tabel van `(A OR B) AND NOT (A AND B)` in.

| A | B | A OR B | A AND B | NOT (A AND B) | uitkomst |
| --- | --- | --- | --- | --- | --- |
| 0 | 0 | | | | |
| 0 | 1 | | | | |
| 1 | 0 | | | | |
| 1 | 1 | | | | |

**d.** Wanneer is de uitkomst 1? Zeg het in één zin, zonder AND, OR en NOT.

................................................................

## Opdracht 5: van zin naar formule

A betekent "het is warm" en B betekent "het raam is open".

**a.** De ventilator gaat aan als het warm is en het raam niet open is. Schrijf de formule op.

formule: ................................

**b.** De verwarming gaat aan als het niet warm is en het raam ook niet open is. Schrijf de formule op.

formule: ................................

**c.** Vul de tabel in.

| A | B | ventilator | verwarming |
| --- | --- | --- | --- |
| 0 | 0 | | |
| 0 | 1 | | |
| 1 | 0 | | |
| 1 | 1 | | |

**d.** (vwo) Je krijgt een gratis ijsje als je een kaartje hebt (A) of een pas (B), maar niet allebei. Schrijf de formule op.

formule: ................................

## Opdracht 6: een tabel in Python

```python
for a in [False, True]:
    for b in [False, True]:
        print(a, b, a and not b)
```

**a.** Wat print dit programma? Schrijf eerst je voorspelling op. Voer het daarna uit en controleer.

```
.....................................
.....................................
.....................................
.....................................
```

**b.** Welke kolom uit opdracht 5c print het programma in de laatste kolom?

................................................................

**c.** Verander de laatste regel zo dat het programma de tabel van `not (a or b)` print. Controleer je uitkomst met opdracht 2b.

## Opdracht 7: hoeveel tabellen zijn er? (extra)

Een tabel met twee variabelen heeft vier rijen. In de laatste kolom staat in elke rij een 0 of een 1.

**a.** Hoeveel verschillende laatste kolommen zijn er mogelijk?

................................................................

**b.** Schrijf drie van die kolommen op die je vandaag hebt gemaakt, met de formule erbij.

................................................................

**c.** Kun je de kolom 0 1 1 0 maken met alleen AND, OR en NOT? Bij welke opdracht zag je dat?

................................................................

**d.** Bedenk een vaste manier om bij élke kolom een formule te maken. Test hem op 1 0 0 1.

................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Kijk alleen naar de rijen waar de lamp brandt. Wat staat er bij A en B?
- **Opdracht 2, hint 1.** Bij a: vul eerst de kolom `NOT B` in. Kijk dan naar A en die kolom.
- **Opdracht 2, hint 2.** Bij b: welk deel reken je volgens de voorrang het eerst? Dat krijgt een eigen kolom.
- **Opdracht 3, hint 1.** Schrijf eerst de formule over met 1 en 0 in plaats van A en B.
- **Opdracht 3, hint 2.** Zijn er haakjes? Begin daar. Zo niet, reken dan eerst elke NOT uit.
- **Opdracht 4, hint 1.** Vul één kolom tegelijk in, van links naar rechts.
- **Opdracht 4, hint 2.** Bij c: voor `uitkomst` kijk je naar de kolommen `A OR B` en `NOT (A AND B)`.
- **Opdracht 5, hint 1.** Welke woorden in de zin doen hetzelfde als AND en NOT?
- **Opdracht 5, hint 2.** Bij d: eerst "een kaartje of een pas". Haal daarna het geval "allebei" weg.
- **Opdracht 6, hint 1.** Schrijf voor elke ronde op wat `a` en `b` zijn. Reken dan `a and not b` uit.
- **Opdracht 7, hint 1.** Bij a: hoeveel keuzes heb je per rij, en hoeveel rijen zijn er?
- **Opdracht 7, hint 2.** Bij d: maak eerst een formule die alleen in rij 4 een 1 geeft. Doe dat daarna voor rij 1.
