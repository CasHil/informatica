# Werkblad K3.3: Lussen en geheugen in machinetaal

Naam: ............................................  Klas: ..............

**Dit leer je.** Je laat de machine iets herhalen en zorgt dat hij op tijd stopt.

Je werkt met dezelfde machine als in de vorige lessen: twintig cellen (0 tot en met 19), A en de teller beginnen op 0. De instructiekaart staat op de achterkant.

**Het productprogramma** rekent aantal × getal uit. Opdracht 1, 3 en 4 gebruiken het.

| cel | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 12 | 13 | 14 | 15 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| **getal** | 113 | 700 | 314 | 413 | 112 | 215 | 412 | 500 | 0 | 0 | 2 | 1 | 4 |
| **woorden** | `LAAD 13` | `TEL #0` | `AFTREK 14` | `BEWAAR 13` | `LAAD 12` | `TEL 15` | `BEWAAR 12` | `SPRING 0` | `STOP` | | | | |
| **naam** | | | | | | | | | | uitkomst | aantal | een | getal |

Cel 9, 10, 11 en 16 tot en met 19 zijn leeg (0).

## Opdracht 1: voer de lus uit

Heb je de tabel al op een blaadje? Begin dan bij b.

Werk samen met je buur. In cel 1 staat `TEL #0`: die telt 0 op, dus er gebeurt niets.

**a.** Voer het programma uit van cel 0 tot en met cel 7, en dan weer van voren. Doe vier rondes en vul de tabel in.

| na ronde | aantal (cel 13) | uitkomst (cel 12) |
| --- | --- | --- |
| 0 (begin) | 2 | 0 |
| 1 | | |
| 2 | | |
| 3 | | |
| 4 | | |

**b.** Na welke ronde had de machine moeten stoppen? Waaraan zie je dat?

.................................................................................................

**c.** Wat moet cel 1 doen? Schrijf het in gewone woorden.

.................................................................................................

## Opdracht 2: tel 3 + 2 + 1 op

> **Nieuw: SPRING0.** Is A nul, dan wordt de teller n. Anders gaat de machine gewoon naar de volgende cel. A verandert niet. Let op: `SPRING 0` (met spatie) springt altijd naar cel 0; `SPRING0` (zonder spatie) is de nieuwe instructie.
>
> | getal | instructie |
> | --- | --- |
> | 10nn | `SPRING0 n` |
>
> Dus 1008 is `SPRING0 8`: opcode 10, operand 08.

Cel 12 is de som (begint op 0), cel 13 is n (begint op 3) en cel 14 is een (1). De lus heeft vier delen: test, werk, aftellen en terug. Werk en aftellen mogen ook andersom staan.

**a.** Vul de lege cellen in: eerst de instructie in woorden, dan het getal.

| cel | woorden | getal | deel |
| --- | --- | --- | --- |
| 0 | `LAAD 13` | 113 | test |
| 1 | | | test |
| 2 | | | werk |
| 3 | | | werk |
| 4 | | | aftellen |
| 5 | | | aftellen |
| 6 | | | aftellen |
| 7 | | | terug |
| 8 | `STOP` | 0 | |

**b.** Wat staat er na afloop in cel 12? ........

**c.** In cel 2 staat geen `LAAD`. Leg uit waarom dat niet nodig is.

.................................................................................................

## Opdracht 3: reken 7 × 3 uit (basis)

Gebruik het productprogramma, maar nu met `SPRING0 8` (1008) in cel 1. Het aantal (cel 13) is 3 en het getal (cel 15) is 7.

**a.** Vul de tabel in.

| na ronde | aantal | uitkomst |
| --- | --- | --- |
| 0 (begin) | 3 | 0 |
| 1 | | |
| 2 | | |
| 3 | | |

**b.** Hoeveel instructies voert de machine uit, `STOP` meegeteld? Een ronde is 8 instructies; de laatste keer gaat sneller.

.................................................................................................

**c.** Het aantal is aan het begin 0. Wat wordt de uitkomst? En hoeveel instructies voert de machine dan uit?

.................................................................................................

## Opdracht 4: zoek twee fouten

Het productprogramma staat er weer, met `SPRING0 8` in cel 1, aantal 2 en getal 4. Er is één ding veranderd.

**a.** In cel 3 staat 411 in plaats van 413. Vul de tabel in.

| welke instructie is 411? | wat staat er in cel 13 na ronde 1? | uitkomst na 4 rondes | stopt de machine? |
| --- | --- | --- | --- |
| | | | |

**b.** In cel 6 staat 407 in plaats van 412. Vul de tabel in.

| welke instructie is 407? | wat staat er in cel 7 na ronde 1? | wat gebeurt er als de teller bij cel 7 komt? |
| --- | --- | --- |
| | | |

## Opdracht 5: deel door steeds af te trekken (verdieping)

12 gedeeld door 4: trek steeds 4 af tot er 0 over is, en tel hoe vaak dat lukt. Cel 12 is de uitkomst (0), cel 13 is wat er nog over is (12), cel 14 is de deler (4) en cel 15 is een (1).

**a.** Vul cel 2 tot en met 6 in.

| cel | woorden | getal |
| --- | --- | --- |
| 0 | `LAAD 13` | 113 |
| 1 | `SPRING0 8` | 1008 |
| 2 | | |
| 3 | | |
| 4 | | |
| 5 | | |
| 6 | | |
| 7 | `SPRING 0` | 500 |
| 8 | `STOP` | 0 |

**b.** Leg je programma naast het productprogramma. Wat valt je op?

.................................................................................................

**c.** Wat staat er na afloop in cel 12? En hoeveel instructies voert de machine uit?

.................................................................................................

**d.** Cel 13 bevat nu 13 in plaats van 12. Wat staat er in cel 13 na ronde 1, 2, 3, 4 en 5? Stopt de machine?

.................................................................................................

**e.** `SPRING0` springt alleen bij nul. Bedenk een andere sprong die het programma bij 13 gedeeld door 4 laat stoppen. Beschrijf hem in één zin en geef hem een opcode die nog vrij is.

.................................................................................................

## Opdracht 6: de machine in Python

Hiervoor heb je een computer met Python nodig. Je docent geeft je `machine.py`: de machine van vorige les, met `SPRING0` erbij. Onderaan staat het productprogramma als `PRODUCT`. Zo draai je het in een eigen bestand:

```python
from machine import draai, PRODUCT

m = draai(PRODUCT, {12: 0, 13: 2, 14: 1, 15: 4}, spoor=True)
print(m.cellen[12], m.stappen)   # uitkomst en aantal instructies
```

**a.** Het aantal (cel 13) wordt 6 en het getal (cel 15) wordt 7. Voorspel de uitkomst en het aantal instructies. Controleer het daarna in Python.

.................................................................................................

**b.** Schrijf je programma van opdracht 5 als tekst in een variabele `DEEL`. Draai het met `{12: 0, 13: 12, 14: 4, 15: 1}`. Klopt je antwoord op 5c?

.................................................................................................

**c.** Zet cel 13 op 13 en draai `DEEL` opnieuw, nu met `spoor=False`. Welke melding krijg je? En wat zegt die over je programma?

.................................................................................................

## Opdracht 7: tel een rij cellen op met één TEL (extra)

Cel 13 is een (1), cel 14 is de som (0) en cel 15 is het aantal (4). Cel 16 tot en met 19 bevatten 3, 5, 7 en 9.

**a.** Schrijf een lus die de vier getallen optelt in cel 14. Gebruik maar één `TEL` met een celnummer. `TEL #1` mag ook.

.................................................................................................

.................................................................................................

**b.** Wat staat er na afloop in de cel van je `TEL`-instructie? Leg uit waarom.

.................................................................................................

## De instructiekaart

| getal | instructie | wat gebeurt er |
| --- | --- | --- |
| 0 | `STOP` | de machine houdt op |
| 1nn | `LAAD n` | A wordt de inhoud van cel n |
| 2nn | `TEL n` | A wordt A plus de inhoud van cel n |
| 3nn | `AFTREK n` | A wordt A min de inhoud van cel n |
| 4nn | `BEWAAR n` | cel n krijgt de inhoud van A |
| 5nn | `SPRING n` | de teller wordt n |
| 6ww | `LAAD #w` | A wordt het getal w |
| 7ww | `TEL #w` | A wordt A plus het getal w |
| 8ww | `AFTREK #w` | A wordt A min het getal w |
| 9nn | `TOON n` | de inhoud van cel n komt op het scherm |
| 10nn | `SPRING0 n` | als A nul is: de teller wordt n |

nn is een celnummer en ww een getal, allebei met twee cijfers. Een lege cel bevat 0, en dat is `STOP`.

## Hints

Probeer het eerst zelf. Lees daarna één hint tegelijk.

- **Opdracht 1, hint 1.** Schrijf na elke instructie op wat er in A staat.
- **Opdracht 1, hint 2.** Let bij elke `BEWAAR` op welke cel verandert. Met die waarde begin je de volgende ronde.
- **Opdracht 2, hint 1.** Kijk naar het productprogramma. Welke regels doen de test?
- **Opdracht 2, hint 2.** Wat staat er na de test in A? Welke nieuwe waarde kun je daar meteen mee maken?
- **Opdracht 3, hint 1.** Elke ronde komt het getal één keer bij de uitkomst.
- **Opdracht 3, hint 2.** Kijk bij c naar de eerste twee instructies. Wat staat er dan in A?
- **Opdracht 4, hint 1.** Zoek de opcode op de kaart. Welke cel krijgt nu een nieuwe waarde?
- **Opdracht 4, hint 2.** Loop ronde 1 na. Schrijf op wat er in die cel komt.
- **Opdracht 5, hint 1.** Wat gebeurt er elke ronde met wat er over is? En met de uitkomst?
- **Opdracht 5, hint 2.** Na de test staat in A wat er over is. Wat moet daar deze ronde mee gebeuren, en waar blijft het?
- **Opdracht 6, hint 1.** Elke ronde heeft 8 instructies. Hoeveel rondes zijn er?
- **Opdracht 6, hint 2.** Begin met `DEEL = """` en zet elke instructie op een eigen regel.
- **Opdracht 7, hint 1.** Een instructie is ook een getal. Welk getal is `TEL 16`, en `TEL 17`?
- **Opdracht 7, hint 2.** Wat kun je allemaal met een getal in een cel doen, ook als het een instructie is?
- **Opdracht 7, hint 3.** Begin met de test, net als bij opdracht 2, en regel daarna het aftellen.
