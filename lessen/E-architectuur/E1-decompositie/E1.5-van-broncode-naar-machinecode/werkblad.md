# Werkblad E1.5: Van broncode naar machinecode

Naam: ............................................  Klas: ..............

De kleine machine heeft zes instructies:

| Instructie | Wat de machine doet |
| --- | --- |
| `LAAD n` | zet het getal n in het rekenvakje |
| `HAAL a` | zet de inhoud van vakje a in het rekenvakje |
| `TEL n` | tel n op bij het rekenvakje |
| `AFTREK n` | trek n af van het rekenvakje |
| `BEWAAR a` | zet het rekenvakje in vakje a |
| `TOON a` | laat de inhoud van vakje a op het scherm zien |

Het vertaalblad:

| Python | Kaartjes |
| --- | --- |
| `x = n + m` (twee getallen) | LAAD n, TEL m, BEWAAR (vakje van x) |
| `x = n - m` | LAAD n, AFTREK m, BEWAAR (vakje van x) |
| `y = x + n` (variabele plus getal) | HAAL (vakje van x), TEL n, BEWAAR (vakje van y) |
| `y = x - n` | HAAL (vakje van x), AFTREK n, BEWAAR (vakje van y) |
| `print(x)` | TOON (vakje van x) |

## Opdracht 1: vertalen en uitvoeren

**a.** We doen dit samen. Het programma:

```python
x = 9 - 4
y = x + 1
print(y)
```

`x` is vakje 0 en `y` is vakje 1. Schrijf de kaartjes op en voer ze uit.

Kaartjes: ..............................................................................

Wat laat `TOON 1` zien? ........

**b.** Doe het zelf. Het programma:

```python
p = 6 + 2
q = p - 3
print(q)
```

`p` is vakje 0 en `q` is vakje 1.

Kaartjes: ..............................................................................

Wat laat het programma zien? ........

**c.** (extra) Hier zijn kaartjes. Schrijf het Python-programma dat erbij hoort. Vakje 0 heet `punten` en vakje 1 heet `bonus`.

```
LAAD 25
BEWAAR 0
HAAL 0
TEL 10
BEWAAR 1
TOON 1
```

Python: ..............................................................................

Wat laat het programma zien? ........

## Opdracht 2: hoeveel vertaalwerk?

Een **interpreter** vertaalt elke regel opnieuw, elke keer dat het programma draait. Een **compiler** vertaalt alle regels één keer vooraf.

**a.** Vul in: hoeveel regels worden er in totaal vertaald?

| Programma | Aantal regels | Hoe vaak draait het | Interpreter | Compiler |
| --- | --- | --- | --- | --- |
| A | 5 | 1 keer | | |
| B | 5 | 10 keer | | |
| C | 20 | 50 keer | | |

**b.** Bij welk programma wint de compiler het meest? Bij welk wint hij niets?

**c.** Je schrijft een programma van 20 regels. Je past het 10 keer aan en draait het na elke aanpassing één keer. Met een compiler vertaal je na elke aanpassing alle regels opnieuw. Hoeveel regels worden er in totaal vertaald, met een interpreter en met een compiler? Wat zegt dit over welke van de twee fijn is bij het ontwikkelen?

## Opdracht 3: welke vertaalwijze past?

Kies bij elke situatie interpreter of compiler en schrijf één reden op. Gebruik de drie vragen van slide 15: hoe vaak draait het, wie draait het, voor welke processor.

| | Situatie | Kies | Reden |
| --- | --- | --- | --- |
| a | Een weer-app die twee miljoen mensen op hun telefoon installeren | | |
| b | Je probeert een stukje Python uit in de Shell | | |
| c | Een programma dat draait op de computer in een auto en nooit wordt aangepast | | |
| d | Een scriptje dat je één keer draait om bestandsnamen te veranderen | | |

## Opdracht 4: bytecode (vwo, havo extra)

Python vertaalt `def plus_een(x): return x + 1` naar deze bytecode (ingekort):

```
LOAD_FAST x
LOAD_CONST 1
BINARY_OP +
RETURN_VALUE
```

**a.** Welke instructie van de kleine machine lijkt het meest op `LOAD_FAST x`? En op `BINARY_OP +`?

**b.** Waarom vertaalt Python niet meteen naar de machinecode van jouw processor? Noem een voordeel van bytecode en een nadeel.

**c.** Een bestand met `print("een")`, `print("twee")` en `print("drie"` geeft alleen een `SyntaxError`. Een bestand met `print("een")`, `print("twee")` en `pritn("drie")` laat eerst "een" en "twee" zien en geeft dan een `NameError`. Leg uit waarom het verschil zo is, met wat je nu weet over vertalen.

**d.** Sommige systemen vertalen de vaak gebruikte stukken van een programma pas tijdens het draaien naar machinecode (just-in-time). Welk voordeel van de interpreter en welk voordeel van de compiler probeert dit te combineren?

## Opdracht 5: probeer het zelf (huiswerk, computer nodig)

**a.** Typ dit in en draai het. Vergelijk wat je ziet met de bytecode op de slide.

```python
import dis

def stap(a):
    b = a + 1
    return b

dis.dis(stap)
```

Verschijnen de vier instructies van de slide? Wat staat er nog meer?

**b.** Maak een bestand met `print("een")`, `print("twee")` en `print("drie"`. Draai het. Maak er daarna `pritn("drie")` van en draai opnieuw. Wat gebeurt er, en past dat bij wat je bij opdracht 4c hebt opgeschreven?
