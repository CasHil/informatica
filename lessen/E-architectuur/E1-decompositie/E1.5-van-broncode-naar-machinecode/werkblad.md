# Werkblad E1.5: Van Python-code naar machinecode

Naam: ............................................  Klas: ..............

Je gebruikt de kleine machine van de les over ophalen en uitvoeren, met twee dingen nieuw: een `#` voor een getal betekent het getal zelf, en `TOON` laat een cel op het scherm zien. Een opdracht van de machine heet hier een kaartje.

| opdracht | wat de machine doet |
| --- | --- |
| `LAAD a` | zet de inhoud van cel a in A |
| `LAAD #n` | zet het getal n zelf in A |
| `TEL a` of `TEL #n` | telt de inhoud van cel a, of het getal n, bij A op |
| `AFTREK a` of `AFTREK #n` | trekt de inhoud van cel a, of het getal n, van A af |
| `BEWAAR a` | zet A in cel a |
| `TOON a` | laat de inhoud van cel a op het scherm zien |

**Het vertaalblad**

| Python | kaartjes |
| --- | --- |
| `x = n + m` (twee getallen) | LAAD #n, TEL #m, BEWAAR (cel van x) |
| `x = n - m` | LAAD #n, AFTREK #m, BEWAAR (cel van x) |
| `y = x + n` (variabele plus getal) | LAAD (cel van x), TEL #n, BEWAAR (cel van y) |
| `y = x - n` | LAAD (cel van x), AFTREK #n, BEWAAR (cel van y) |
| `print(x)` | TOON (cel van x) |

## Opdracht 1: vertalen en uitvoeren

**a.** `x` is cel 0 en `y` is cel 1. Vertaal dit programma naar kaartjes.

```python
x = 9 - 4
y = x + 1
print(y)
```

Kaartjes: ..............................................................................

**b.** Voer de kaartjes uit. Wat laat `TOON 1` zien? ........

**c.** `p` is cel 0 en `q` is cel 1. Vertaal dit programma naar kaartjes.

```python
p = 6 + 2
q = p - 3
print(q)
```

Kaartjes: ..............................................................................

**d.** Wat laat het programma zien? ........

**e.** (extra) Cel 0 heet `punten` en cel 1 heet `bonus`. Schrijf het Python-programma bij deze kaartjes.

```text
LAAD #25
BEWAAR 0
LAAD 0
TEL #10
BEWAAR 1
TOON 1
```

Python: ..............................................................................

## Opdracht 2: hoeveel vertaalwerk?

Een **interpreter** vertaalt alle regels opnieuw, elke keer dat het programma draait. Een **compiler** vertaalt alle regels één keer vooraf.

**a.** Hoeveel regels worden er in totaal vertaald? Vul de tabel in.

| programma | aantal regels | hoe vaak het draait | interpreter | compiler |
| --- | --- | --- | --- | --- |
| A | 5 | 1 keer | | |
| B | 5 | 10 keer | | |
| C | 20 | 50 keer | | |

**b.** Bij welk programma wint de compiler het meest? En bij welk wint hij niets?

**c.** Je schrijft een programma van 20 regels. Je past het 10 keer aan en draait het na elke aanpassing één keer. De compiler vertaalt na elke aanpassing alle regels opnieuw. Hoeveel regels worden er in totaal vertaald met een interpreter? En met een compiler?

**d.** Welke van de twee is dus fijn terwijl je nog aan een programma werkt? Leg uit.

## Opdracht 3: welke vertaalwijze past?

> **Drie vragen.** Hoe vaak draait het? Wie draait het? Voor welke processor?

Kies bij elke situatie interpreter of compiler. Schrijf er één reden bij.

| nr | situatie | keuze | reden |
| --- | --- | --- | --- |
| 1 | Een weer-app die twee miljoen mensen op hun telefoon zetten | | |
| 2 | Je probeert een stukje Python uit in de Shell | | |
| 3 | Een programma in de computer van een auto, dat nooit meer verandert | | |
| 4 | Een scriptje dat je één keer draait om bestandsnamen te veranderen | | |

## Opdracht 4: bytecode (vwo)

**Bytecode** is een tussenstap: eenvoudiger dan Python, maar nog geen machinecode. Python vertaalt `def plus_een(x): return x + 1` naar deze bytecode (ingekort):

```text
LOAD_FAST x
LOAD_CONST 1
BINARY_OP +
RETURN_VALUE
```

**a.** Welke opdracht van de kleine machine lijkt het meest op `LOAD_FAST x`? En welke op `BINARY_OP +`?

**b.** Waarom vertaalt Python niet meteen naar de machinecode van jouw processor? Noem een voordeel en een nadeel van bytecode.

**c.** Een bestand met `print("een")`, `print("twee")` en `print("drie"` geeft alleen een `SyntaxError`. Een bestand met `print("een")`, `print("twee")` en `pritn("drie")` laat eerst "een" en "twee" zien en geeft dan een `NameError`. Leg dat verschil uit.

**d.** Sommige systemen vertalen de stukken die vaak draaien pas tijdens het draaien naar machinecode. Dat heet *just-in-time*. Welk voordeel van de interpreter en welk voordeel van de compiler combineert dat?

## Opdracht 5: probeer het zelf in Python

**a.** Typ dit programma over en voer het uit. Staan de vier opdrachten van opdracht 4 erin? Wat staat er nog meer? (De namen kunnen per Python-versie iets verschillen.)

```python
import dis

def stap(a):
    b = a + 1
    return b

dis.dis(stap)
```

**b.** Maak een bestand met `print("een")`, `print("twee")` en `print("drie"`. Schrijf eerst je voorspelling op: wat zie je als je het uitvoert? Voer het daarna uit. Maak van de laatste regel `pritn("drie")` en voer het opnieuw uit. Wat zie je nu?
