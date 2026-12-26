# Werkblad E1.5: Van Python-code naar machinecode

Naam: ............................................  Klas: ..............

**Dit leer je.** Je ontdekt hoe jouw Python-code verandert in opdrachten die de processor kan uitvoeren.

Je gebruikt de kleine machine van de les over hoe een processor je programma uitvoert, met twee nieuwe dingen: een `#` voor een getal betekent het getal zelf, en `TOON` laat een cel op het scherm zien. Een opdracht van de machine heet hier een kaartje.

| kaartje | wat de machine doet |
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

**b.** Bij welk programma bespaart de compiler het meeste vertaalwerk? En bij welk niets?

Het meeste: ........ Niets: ........

**c.** Je schrijft een programma van 20 regels. Je past het 10 keer aan en draait het na elke aanpassing één keer. De compiler vertaalt na elke aanpassing alle regels opnieuw. Hoeveel regels worden er in totaal vertaald met een interpreter? En met een compiler?

Interpreter: ........ Compiler: ........

**d.** Bij c vertalen ze evenveel regels. Toch werk je liever met een interpreter zolang je programma nog niet af is. Waarom? Denk aan het moment waarop je de eerste uitvoer ziet.

..............................................................................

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

..............................................................................

**b.** Python maakt bytecode, geen machinecode voor jouw processor. Welk voordeel heeft dat, als er veel soorten processors zijn? En welk nadeel? Bedenk wat er met de bytecode nog moet gebeuren.

Voordeel: ..................................................................

Nadeel: ....................................................................

**c.** Een bestand met `print("een")`, `print("twee")` en `print("drie"` geeft alleen een `SyntaxError`. Een bestand met `print("een")`, `print("twee")` en `pritn("drie")` laat eerst "een" en "twee" zien en geeft dan een `NameError`. Leg dat verschil uit.

..............................................................................

**d.** Sommige systemen vertalen de stukken die vaak draaien pas tijdens het draaien naar machinecode. Dat heet *just-in-time*. Welk voordeel van de interpreter en welk voordeel van de compiler combineert dat?

..............................................................................

## Opdracht 5: probeer het zelf in Python

Zonder Python: schrijf bij b alleen je voorspellingen op.

**a.** Typ dit programma over en voer het uit. Staan de vier opdrachten van opdracht 4 erin? Wat staat er nog meer? (De namen kunnen per Python-versie iets verschillen.) Schrijf twee dingen op die er extra staan.

..............................................................................

```python
import dis

def stap(a):
    b = a + 1
    return b

dis.dis(stap)
```

**b.** Maak een bestand met `print("een")`, `pritn("twee")` en `print("drie"` (zonder laatste haakje). Er zitten twee fouten in. Voorspel welke fout Python meldt, en of je "een" ziet. Voer het daarna uit. Verbeter die fout, voorspel opnieuw en voer het weer uit.

Eerste voorspelling: ......................................................

Eerste keer: ..............................................................

Tweede voorspelling: .....................................................

Tweede keer: ..............................................................

## Opdracht 6: kan de compiler ook meer werk hebben? (extra)

Deze interpreter vertaalt een regel pas als die aan de beurt is, en elke keer opnieuw. De compiler vertaalt alle regels één keer vooraf. Het programma draait maar één keer.

**a.** Bestaat er een programma waarbij de interpreter minder regels vertaalt dan de compiler? Schrijf zo'n programma op, of leg uit waarom het niet kan.

..............................................................................

**b.** Een programma van twee regels heeft een lus die 100 rondes draait. Wie vertaalt nu vaker? Leg uit.

..............................................................................

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Zoek in het vertaalblad de rij die op jouw regel lijkt.
- **Opdracht 1, hint 2.** De eerste regel van c is een plus met twee getallen. Die begint met `LAAD #6`.
- **Opdracht 1, hint 3.** Bij e: `LAAD #25` en `BEWAAR 0` horen samen. Welke regel Python zet een getal in een variabele?
- **Opdracht 2, hint 1.** Wie vertaalt elke keer opnieuw, en wie maar één keer?
- **Opdracht 2, hint 2.** Programma B: de interpreter vertaalt 5 regels, en dat 10 keer.
- **Opdracht 3, hint 1.** Kijk naar het kader. Welke vraag geeft bij deze situatie de doorslag?
- **Opdracht 4, hint 1.** Bij a: wat doet `LOAD_FAST x` met de waarde van `x`?
- **Opdracht 4, hint 2.** Bij c: welke fout zie je al aan de tekst, zonder iets uit te voeren?
- **Opdracht 5, hint 1.** Zoek in de uitvoer eerst de namen in hoofdletters.
- **Opdracht 6, hint 1.** Wordt bij elk programma elke regel uitgevoerd?
- **Opdracht 6, hint 2.** Kijk naar de regels uit eerdere lessen die bepalen of iets wel of niet draait.
